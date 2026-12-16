import type { CompositeScene } from './types'

type Point = readonly [number, number]
type Edge = { from: Point; to: Point; horizontal: boolean; units: number }

const directions: readonly Point[] = [[1, 0], [0, 1], [-1, 0], [0, -1]]
const key = ([x, y]: Point) => x + ',' + y

// Identify silhouettes up to translation, reflection and rotation.
function canonical(cells: Point[]): { key: string; cells: Point[] } {
  const orientations = [1, -1].flatMap(sx => [1, -1].flatMap(sy => [false, true].map(swap => {
    const points: Point[] = cells.map(([x, y]) => swap ? [sx * y, sy * x] : [sx * x, sy * y])
    const left = Math.min(...points.map(([x]) => x))
    const top = Math.min(...points.map(([, y]) => y))
    const normalized: Point[] = points.map(([x, y]) => [x - left, y - top])
    return { key: normalized.map(key).sort().join(' '), cells: normalized }
  })))
  orientations.sort((a, b) => a.key.localeCompare(b.key))
  return orientations[0]!
}

function traceBoundary(cells: Point[]): Edge[] {
  const occupied = new Set(cells.map(key))
  const boundary = new Map<string, Point>()
  for (const [x, y] of cells) {
    const corners: Point[] = [[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]]
    const neighbors: Point[] = [[x, y - 1], [x + 1, y], [x, y + 1], [x - 1, y]]
    for (let side = 0; side < 4; side++) {
      if (occupied.has(key(neighbors[side]!))) continue
      const start = key(corners[side]!)
      if (boundary.has(start)) return [] // A contact at a single vertex is ambiguous.
      boundary.set(start, corners[(side + 1) % 4]!)
    }
  }
  const start: Point = [Math.min(...cells.filter(([, y]) => y === 0).map(([x]) => x)), 0]
  const walk: Point[] = [start]
  while (walk.length <= boundary.size) {
    const next = boundary.get(key(walk.at(-1)!))!
    if (key(next) === key(start)) break
    walk.push(next)
  }
  if (walk.length !== boundary.size) return [] // A hole needs a separate diagram and instruction.
  const vertices = walk.filter(([x, y], i) => {
    const previous = walk[(i + walk.length - 1) % walk.length]!
    const next = walk[(i + 1) % walk.length]!
    return !(previous[0] === x && next[0] === x || previous[1] === y && next[1] === y)
  })
  return vertices.map((from, i) => {
    const to = vertices[(i + 1) % vertices.length]!
    return { from, to, horizontal: from[1] === to[1], units: Math.abs(to[0] - from[0]) + Math.abs(to[1] - from[1]) }
  })
}

function silhouettes() {
  let previous = new Map<string, Point[]>([['0,0', [[0, 0]]]])
  const pool: Edge[][] = []
  for (let size = 2; size <= 7; size++) {
    const next = new Map<string, Point[]>()
    for (const cells of previous.values()) {
      const occupied = new Set(cells.map(key))
      for (const [x, y] of cells) for (const [dx, dy] of directions) {
        const neighbor: Point = [x + dx, y + dy]
        if (occupied.has(key(neighbor))) continue
        const shape = canonical([...cells, neighbor])
        next.set(shape.key, shape.cells)
      }
    }
    previous = next
    if (size >= 5) for (const cells of next.values()) {
      const edges = traceBoundary(cells)
      if (edges.length >= 6) pool.push(edges)
    }
  }
  return pool
}

const newContourCount = 113
export const compositeContourBank = silhouettes().slice(0, newContourCount).map((edges, index) => {
  const far = Math.max(...edges.map(edge => edge.from[1]))
  const longest = (y: number) => edges.filter(edge => edge.horizontal && edge.from[1] === y)
    .sort((a, b) => b.units - a.units)[0]!
  const mode = index % 7
  const arcEdges = mode < 3 ? [] : mode === 6 ? [longest(0), longest(far)] : [longest(mode === 5 ? far : 0)]
  const quarter = mode === 4
  const name = ['Contour à compter', 'Contour avec pas différents', 'Contour à déduire',
    'Demi-cercle supérieur', 'Quart de cercle', 'Demi-cercle inférieur', 'Deux demi-cercles'][mode]!
  return { edges, arcEdges, quarter, mode, name: name + ' · ' + (index + 1) }
})

const fmt = (n: number) => String(Math.round(n * 1000) / 1000).replace('.', ',')

export function buildCompositeContour(index: number, horizontalStep: number, verticalStep: number) {
  const { edges, arcEdges, quarter, mode } = compositeContourBank[index]!
  if (mode === 0) verticalStep = horizontalStep
  const columns = Math.max(...edges.map(edge => edge.from[0]))
  const rows = Math.max(...edges.map(edge => edge.from[1]))
  const cell = Math.min(34, 172 / columns, 115 / rows)
  const point = ([x, y]: Point) => [130 + (x - columns / 2) * cell, 95 + (y - rows / 2) * cell] as const
  const scene: CompositeScene = { outline: '', labels: [], helpers: [] }
  let horizontalUnits = 0
  let verticalUnits = 0
  const arcs: number[] = []
  const commands = edges.map(edge => {
    const [x, y] = point(edge.from)
    const [endX, endY] = point(edge.to)
    const sign = Math.sign(endX - x || endY - y)
    if (arcEdges.includes(edge)) {
      const diameter = edge.units * horizontalStep
      if (quarter) {
        // Cut a right isosceles triangle out of the top edge, then replace it
        // with a quarter-circle. Its two radii have length d / √2.
        arcs.push(diameter / Math.SQRT2 / 2)
        scene.helpers!.push({ d: `M ${x} ${y} H ${endX}`, dashed: true })
      } else {
        arcs.push(diameter / 2)
        scene.helpers!.push({ d: `M ${x} ${y} H ${endX}`, dashed: true })
      }
    } else if (edge.horizontal) horizontalUnits += edge.units
    else verticalUnits += edge.units
    for (let step = 1; step < edge.units; step++) {
      const tickX = x + (edge.horizontal ? sign * step * cell : 0)
      const tickY = y + (edge.horizontal ? 0 : sign * step * cell)
      scene.helpers!.push({ d: `M ${tickX - (edge.horizontal ? 0 : 3)} ${tickY - (edge.horizontal ? 3 : 0)} ${edge.horizontal ? 'v' : 'h'} 6` })
    }
    return arcEdges.includes(edge)
      ? `A ${edge.units * cell / (quarter ? Math.SQRT2 : 2)} ${edge.units * cell / (quarter ? Math.SQRT2 : 2)} 0 0 1 ${endX} ${endY}`
      : `L ${endX} ${endY}`
  })
  scene.outline = `M ${point(edges[0]!.from).join(' ')} ${commands.join(' ')} Z`
  const given = mode === 0 ? `Chaque pas mesure ${fmt(horizontalStep)} cm.`
    : mode === 2 ? `La figure mesure ${fmt(columns * horizontalStep)} cm de large et ${fmt(rows * verticalStep)} cm de haut. Déduisez la longueur de chaque pas.`
      : `Un pas horizontal mesure ${fmt(horizontalStep)} cm. Un pas vertical mesure ${fmt(verticalStep)} cm.`
  const arcPrompt = quarter ? ` L’arc est un quart de cercle. Son rayon vaut la corde divisée par √2.`
    : arcs.length ? ' Chaque trait pointillé indique le diamètre d’un demi-cercle.' : ''
  const prompt = given + arcPrompt + (arcs.length ? ' Prenez π = 3,14.' : '')
  const straight = horizontalUnits * horizontalStep + verticalUnits * verticalStep
  const calc = [
    horizontalUnits ? `${horizontalUnits} × ${fmt(horizontalStep)}` : '',
    verticalUnits ? `${verticalUnits} × ${fmt(verticalStep)}` : '',
    ...arcs.map(radius => quarter ? `3,14 × (${fmt(radius * 2 * Math.SQRT2)} ÷ √2) ÷ 2` : `3,14 × ${fmt(radius)}`),
  ].filter(Boolean).join(' + ')
  return { scene, calc, value: straight + 3.14 * arcs.reduce((sum, part) => sum + part, 0), usesPi: arcs.length > 0, prompt }
}
