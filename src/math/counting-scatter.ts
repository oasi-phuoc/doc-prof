import { shuffle, type Rng } from './rng'

type Position = { x: number; y: number }

export type CountingScatterLayout = {
  columns: number
  rows: number
  positions: readonly Position[]
  symbolWidth: number
  symbolHeight?: number
}

const SYMBOL_WIDTH = 0.64
const GAP = 0.06
const CANDIDATE_COUNT = 80

function nearestDistance(candidate: Position, positions: readonly Position[], separation: Position) {
  let nearest = Infinity
  for (const point of positions) {
    const dx = Math.abs(point.x - candidate.x)
    const dy = Math.abs(point.y - candidate.y)
    if (dx < separation.x && dy < separation.y) return 0
    nearest = Math.min(nearest, dx * dx + dy * dy)
  }
  return nearest
}

function staggeredPositions(count: number, columns: number, rows: number, separation: Position, rng: Rng): Position[] {
  // Limiter chaque décalage garantit l’écart même entre deux cases voisines.
  const offsetX = (1 - separation.x) / 2
  const offsetY = (1 - separation.y) / 2
  const cells = Array.from({ length: columns * rows }, (_, index) => index)
  return shuffle(rng, cells).slice(0, count).map(index => {
    const row = Math.floor(index / columns)
    const column = index % columns
    const staggerX = row % 2 === 0 ? -.5 : .5
    const staggerY = column % 2 === 0 ? -.5 : .5
    return {
      x: column + .5 + offsetX * (staggerX + rng() - .5),
      y: row + .5 + offsetY * (staggerY + rng() - .5),
    }
  })
}

export function scatterCountingObjects(count: number, widthRatio: number, rng: Rng, symbolHeight = SYMBOL_WIDTH): CountingScatterLayout {
  const columns = Math.max(1, Math.ceil(Math.sqrt(count * widthRatio)))
  const rows = Math.max(1, Math.ceil(count / columns))
  return scatterCountingObjectsInArea(count, columns, rows, rng, symbolHeight)
}

export function staggerCountingObjects(count: number, columns: number, rng: Rng): CountingScatterLayout {
  const rows = Math.ceil(count / columns)
  const symbolWidth = .88
  const symbolHeight = .9
  const positions = staggeredPositions(count, columns, rows, { x: symbolWidth + GAP, y: symbolHeight + GAP }, rng)
  return { columns, rows, symbolWidth, symbolHeight, positions }
}

export function scatterCountingObjectsInArea(count: number, columns: number, rows: number, rng: Rng, symbolHeight = SYMBOL_WIDTH): CountingScatterLayout {
  for (const scale of [1, .9, .8, .68]) {
    const width = SYMBOL_WIDTH * scale
    const height = symbolHeight * scale
    const positions = findCountingPositions(count, { x: columns, y: rows }, { x: width + GAP, y: height + GAP }, rng)
    if (positions) return { columns, rows, symbolWidth: width, ...(height !== width && { symbolHeight: height }), positions }
  }
  const width = SYMBOL_WIDTH * .68
  const height = symbolHeight * .68
  const positions = staggeredPositions(count, columns, rows, { x: width + GAP, y: height + GAP }, rng)
  return { columns, rows, symbolWidth: width, ...(height !== width && { symbolHeight: height }), positions }
}

export function findCountingPositions(count: number, bounds: Position, separation: Position, rng: Rng,
  inside?: (point: Position) => boolean): Position[] | undefined {
  const positions: Position[] = []
  for (let index = 0; index < count; index++) {
    let chosen: Position | undefined
    let distance = 0
    for (let attempt = 0; attempt < CANDIDATE_COUNT; attempt++) {
      const candidate = {
        x: separation.x / 2 + rng() * (bounds.x - separation.x),
        y: separation.y / 2 + rng() * (bounds.y - separation.y),
      }
      if (inside && !inside(candidate)) continue
      const score = nearestDistance(candidate, positions, separation)
      if (score > distance) {
        distance = score
        chosen = candidate
      }
    }
    if (!chosen) return undefined
    positions.push(chosen)
  }
  return positions
}
