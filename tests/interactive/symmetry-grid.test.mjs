import assert from 'node:assert/strict'
import test from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

// Tout axe envoie le premier côté sur un côté de même longueur, parcouru à l’envers.
// Vérifier les distances et le sens de chaque sommet permet aussi de détecter un axe oblique.
function reflectionCount(points) {
  const n = points.length
  const sub = ([x, y], [u, v]) => [x - u, y - v]
  const dot = ([x, y], [u, v]) => x * u + y * v
  const cross = ([x, y], [u, v]) => x * v - y * u
  const edge = sub(points[1], points[0])
  return points.filter((start, j) => {
    const other = sub(points[(j + n - 1) % n], start)
    if (dot(edge, edge) !== dot(other, other)) return false
    return points.every((point, i) => {
      const a = sub(point, points[0]), b = sub(points[(j + n - i) % n], start)
      return dot(edge, a) === dot(other, b) && cross(edge, a) === -cross(other, b)
    })
  }).length
}

function checkContour(points, name) {
  const n = points.length
  assert.equal(new Set(points.map(String)).size, n, name)
  for (const axis of [0, 1]) {
    const values = points.map(p => p[axis])
    assert(values.every(v => Number.isInteger(v) && v > 0 && v < 16), name)
    assert.equal(Math.min(...values) + Math.max(...values), 16, name)
  }
  const side = ([x,y], [u,v], [a,b]) => (u-x)*(b-y) - (v-y)*(a-x)
  const separate = (a, b, c, d) => side(a,b,c) * side(a,b,d) > 0
  for (let i = 0; i < n; i++) {
    const a = points[i], b = points[(i+1)%n]
    assert.notEqual(side(a, b, points[(i+2)%n]), 0, name)
    for (let j = i+2; j < n; j++) {
      if (!i && j === n-1) continue
      const c = points[j], d = points[(j+1)%n]
      const gap = [0,1].some(k => Math.max(a[k], b[k]) < Math.min(c[k], d[k]) || Math.max(c[k], d[k]) < Math.min(a[k], b[k]))
      assert(gap || separate(a,b,c,d) || separate(c,d,a,b), name)
    }
  }
}

const server = await createServer({ optimizeDeps: { noDiscovery: true }, server: { middlewareMode: true, watch: null, hmr: false, ws: false }, appType: 'custom' })
try {
  const { symmetryGridFigures } = await server.ssrLoadModule('/src/math/symmetry-grid-figures.ts')
  const { symmetryGridPanel } = await server.ssrLoadModule('/src/math/symmetry-grid.ts')
  await test('Isométrie · 100 contours distincts et tous les axes exacts dans les quatre orientations', () => {
    assert.equal(symmetryGridFigures.length, 100)
    assert.equal(new Set(symmetryGridFigures.map(f => f.label)).size, 100)
    const seen = new Set()
    const counts = [0, 0, 0, 0, 0]
    for (const [shape, { label, points }] of symmetryGridFigures.entries()) {
      checkContour(points, label)
      const count = reflectionCount(points)
      counts[count]++
      const equivalents = new Set()
      for (let turn = 0; turn < 4; turn++) {
        const panel = symmetryGridPanel(shape, turn)
        assert.equal(panel.grid, 16)
        const path = panel.paths[0]
        assert(path.flat().every(v => Number.isInteger(v * 16 / 100)), label)
        assert.equal(panel.solution.length, count, label)
        const key = ps => ps.map(String).sort().join(';')
        for (const ps of [path, path.map(([x, y]) => [100 - x, y])]) {
          assert(!seen.has(key(ps)), label)
          equivalents.add(key(ps))
        }
        assert.equal(new Set(panel.solution.map(key)).size, count, label)
        for (const [[x1,y1],[x2,y2]] of panel.solution) {
          const dx = x2-x1, dy = y2-y1
          const reflected = path.map(([x,y]) => {
            const t = 2 * ((x-x1)*dy - (y-y1)*dx) / (dx*dx + dy*dy)
            return [x - dy*t, y + dx*t]
          })
          assert.equal(key(reflected), key(path), label)
        }
      }
      for (const key of equivalents) seen.add(key)
    }
    assert.deepEqual(counts, [32, 48, 12, 0, 8])
  })

  await test('Isométrie · tirage, édition et correction des quadrillages indépendants', async () => {
    const { createRng } = await server.ssrLoadModule('/src/math/rng.ts')
    const { SYMMETRY_WORKSHOP, geometryWorkshopItems } = await server.ssrLoadModule('/src/math/geometry-workshop.ts')
    const { geometryValueEditor } = await server.ssrLoadModule('/src/math/libre-geometry-values.ts')
    const { GeometryWorkshopView } = await server.ssrLoadModule('/src/components/item-view/geometry-workshop.tsx')
    const make = (seed, count = 12) => geometryWorkshopItems(SYMMETRY_WORKSHOP, count, createRng(seed), 'tracer').items
    const items = make(741)
    assert.deepEqual(items, make(741))
    assert.notDeepEqual(items, make(742))
    const panel = item => item.geometryWorkshop.panels[0]
    for (const count of [1, 9, 12, 14, 24, 100]) {
      const panels = make(812, count).map(panel)
      assert.equal(panels.length, count)
      assert.equal(new Set(panels.map(p => p.shape)).size, count)
      if (count >= 4) assert.deepEqual(new Set(panels.map(p => p.solution.length)), new Set([0, 1, 2, 4]))
    }
    const edit = geometryValueEditor(items[0], SYMMETRY_WORKSHOP)
    assert.equal(edit.controls[0].options.length, 100)
    const index = symmetryGridFigures.findIndex(({ label }) => label === 'Carotte')
    const changed = edit.change(0, index)
    const rotated = geometryValueEditor(changed, SYMMETRY_WORKSHOP).change(1, 1)
    const before = panel(changed), after = panel(rotated)
    assert.deepEqual(after.paths[0], before.paths[0].map(([x,y]) => [100-y, x]))
    assert.deepEqual(after.solution[0], before.solution[0].map(([x,y]) => [100-y, x]))
    assert.equal(rotated.answer, '1 axe de symétrie')
    const render = mode => items.map(({ geometryWorkshop }, i) =>
      renderToStaticMarkup(createElement(GeometryWorkshopView, { workshop: geometryWorkshop, mode, questionNumber: i+1 }))).join('')
    const student = render('student'), answers = render('answers')
    assert.equal(student.match(/<polygon /g).length, 12)
    assert.doesNotMatch(student, /<polyline |Aucun axe|[124] axes?/)
    assert.match(student, /Figure 12 sur un quadrillage/)
    assert.equal(answers.match(/<polyline /g).length, items.flatMap(item => panel(item).solution).length)
    assert.match(answers, /Aucun axe/)
    const { buildWorksheets } = await server.ssrLoadModule('/src/math/generate.ts')
    const page = { domain: 'géométrie', topic: 'transformations', exerciseType: SYMMETRY_WORKSHOP, count: 1,
      columns: 1, difficulty: 'moyen', geometryWorkshopVariant: 'tracer' }
    const restore = saved => buildWorksheets([{ ...page, libreItems: [saved] }], 754)[0].items
    assert.deepEqual(panel(restore(rotated)[0]), panel(rotated))
    const legacy = restore({ ...items[0], geometryWorkshop: { columns: 3, variant: 'tracer', panels: Array(9).fill({ grid: 10 }) } })
    assert.equal(legacy.length, 9)
    assert(legacy.every(item => panel(item).grid === 16))
    assert.equal(new Set(legacy.map(item => panel(item).shape)).size, 9)
    const visual = geometryWorkshopItems(SYMMETRY_WORKSHOP, 12, createRng(42), 'voir').items
    assert(visual.every(item => !panel(item).grid && typeof panel(item).choice === 'boolean'))
  })
} finally {
  await server.close()
}
