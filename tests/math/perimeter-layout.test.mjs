import assert from 'node:assert/strict'
import test from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

const server = await createServer({ cacheDir: '/tmp/clairfle-perimeter-layout',
  server: { middlewareMode: true, hmr: false }, appType: 'custom' })
try {
  const { GeometryFigure } = await server.ssrLoadModule('/src/components/math/GeometryFigure.tsx')
  const { CompositeFigure } = await server.ssrLoadModule('/src/components/math/CompositeFigure.tsx')
  const { editPerimeter, perimeterFigureItems, perimeterWorksheetItem } = await server.ssrLoadModule('/src/math/mesures.ts')
  const { compositeTemplateCount, compositeTemplateItem } = await server.ssrLoadModule('/src/math/perimetre-compose.ts')
  const { createRng } = await server.ssrLoadModule('/src/math/rng.ts')
  const rng = createRng(42)
  const draw = item => renderToStaticMarkup(createElement(GeometryFigure, { type: item.figure, dims: item.dims }))
  function checkLengths(item, expected) {
    const svg = draw(item)
    const points = /<polygon points="([^"]+)"/.exec(svg)[1].split(' ').map(p => p.split(',').map(Number))
    const lengths = points.map(([x, y], i) => {
      const [nx, ny] = points[(i + 1) % points.length]
      return Math.hypot(nx - x, ny - y)
    })
    assert.equal(lengths.length, expected.length)
    const scale = lengths[0] / expected[0]
    lengths.forEach((length, i) => assert(Math.abs(length - expected[i] * scale) < 1e-6, JSON.stringify(item.dims)))
    return svg
  }

  await test('Les côtés mesurés et les côtés à retrouver gardent les mêmes proportions', () => {
    for (const [variant, values, edges, angles] of [
      ['triangle', { a: 3.8, b: 5.7, c: 7.4 }, [3.8, 5.7, 7.4], 0],
      ['triangle', { a: 3, b: 4, c: 5 }, [3, 4, 5], 1],
      ['triangle', { a: 5, b: 8, c: 4 }, [5, 8, 4], 0],
      ['trapeze', { a: 4.7, top: 4.5, b: 1.2, bottom: 9.6 }, [4.7, 4.5, 1.2, 9.6], 0],
      ['trapeze', { a: 4, top: 8, b: 5, bottom: 5 }, [4, 8, 5, 5], 2],
      ['trapeze', { a: 5, top: 3, b: 5, bottom: 9 }, [5, 3, 5, 9], 0],
    ]) {
      for (const missing of [false, true]) {
        const source = perimeterFigureItems(rng, 1, 'facile', variant, undefined, missing)[0]
        const changes = { ...values }
        if (missing) {
          delete changes[source.dims.ask]
          changes.perimeter = Number(edges.reduce((a, b) => a + b).toFixed(3))
        }
        const item = editPerimeter(source, changes)
        const svg = checkLengths(item, edges)
        assert.equal((svg.match(/<polyline/g) ?? []).length, angles)
        assert.equal(svg.includes('>?</span>'), missing)
        if (missing) {
          assert.equal(item.dims[item.dims.ask], undefined)
          delete item.dims.perimeter
          checkLengths(perimeterWorksheetItem(item), edges)
        }
      }
    }
    const triangle = perimeterFigureItems(rng, 1, 'facile', 'triangle')[0]
    assert.equal(editPerimeter(triangle, { a: .1, b: .2, c: .3 }), undefined)
  })

  await test('Les figures générées conservent une échelle unique sur tous les côtés', () => {
    for (const variant of ['triangle', 'trapeze']) {
      for (const item of perimeterFigureItems(rng, 100, 'moyen', variant)) {
        const d = item.dims
        checkLengths(item, variant === 'triangle' ? [d.a, d.b, d.c] : [d.a, d.top, d.b, d.bottom])
      }
    }
  })

  await test('Les 150 figures composées ne sont pas numérotées et les largeurs sont délimitées', () => {
    assert.equal(compositeTemplateCount(), 150)
    for (let i = 0; i < compositeTemplateCount(); i++) {
      const item = compositeTemplateItem(i, rng, 'moyen')
      assert.equal(item.hideItemNumber, true)
      const scene = item.compositeScene
      const lines = scene.labels.flatMap(label => label.dimension ?? [])
      if (i >= 37 && [3, 5, 6].includes((i - 37) % 7)) assert.equal(lines.length, 1, String(i))
      const svg = renderToStaticMarkup(createElement(CompositeFigure, { scene }))
      assert.equal((svg.match(/class="composite-width"/g) ?? []).length, lines.length)
      for (const { left, right, edge, line } of lines) {
        assert(left < right && edge !== line)
        assert(svg.includes(`x1="${left}" x2="${right}" y1="${line}" y2="${line}"`))
      }
    }
  })
} finally {
  await server.close()
}
