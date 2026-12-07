import { shuffle, type Rng } from './rng'

type Position = { x: number; y: number }

export type CountingScatterLayout = {
  columns: number
  rows: number
  positions: readonly Position[]
  symbolWidth: number
}

const SYMBOL_WIDTH = 0.64
const SEPARATION = 0.70
const MARGIN = SEPARATION / 2
const CANDIDATE_COUNT = 80

function nearestDistance(candidate: Position, positions: readonly Position[]) {
  let nearest = Infinity
  for (const point of positions) {
    const dx = Math.abs(point.x - candidate.x)
    const dy = Math.abs(point.y - candidate.y)
    if (dx < SEPARATION && dy < SEPARATION) return 0
    nearest = Math.min(nearest, dx * dx + dy * dy)
  }
  return nearest
}

function staggeredPositions(count: number, columns: number, rows: number, rng: Rng): Position[] {
  // Limiter chaque décalage garantit l’écart même entre deux cases voisines.
  const offset = (1 - SEPARATION) / 2
  const cells = Array.from({ length: columns * rows }, (_, index) => index)
  return shuffle(rng, cells).slice(0, count).map(index => {
    const row = Math.floor(index / columns)
    const column = index % columns
    const staggerX = row % 2 === 0 ? -.5 : .5
    const staggerY = column % 2 === 0 ? -.5 : .5
    return {
      x: column + .5 + offset * (staggerX + rng() - .5),
      y: row + .5 + offset * (staggerY + rng() - .5),
    }
  })
}

export function scatterCountingObjects(count: number, widthRatio: number, rng: Rng): CountingScatterLayout {
  const columns = Math.max(1, Math.ceil(Math.sqrt(count * widthRatio)))
  const rows = Math.max(1, Math.ceil(count / columns))
  const positions: Position[] = []
  const layout = { columns, rows, symbolWidth: SYMBOL_WIDTH }

  for (let index = 0; index < count; index++) {
    let chosen: Position | undefined
    let distance = 0
    for (let attempt = 0; attempt < CANDIDATE_COUNT; attempt++) {
      const candidate = {
        x: MARGIN + rng() * (columns - 2 * MARGIN),
        y: MARGIN + rng() * (rows - 2 * MARGIN),
      }
      const score = nearestDistance(candidate, positions)
      if (score > distance) {
        distance = score
        chosen = candidate
      }
    }
    if (!chosen) return { ...layout, positions: staggeredPositions(count, columns, rows, rng) }
    positions.push(chosen)
  }
  return { ...layout, positions }
}
