import { int, pick, shuffle, type Rng } from './rng'
import type { MathItem } from './types'

export const GRID_TRAILS = 'reperage-parcours-fleches'
export const SNACK_TABLE = 'reperage-gouter'
export const DAMIER_TRAIL_INSTRUCTION = 'Mathias a suivi les flèches. Retrouvez la case de départ du jeton rouge et cochez-la.'
export const trailLimits = { columns: [6, 20], rows: [5, 14], arrows: [15, 25] } as const
export const arrows = ['↑','→','↓','←'] as const
type Arrow = typeof arrows[number]
type Point = [number,number]
const vectors: Record<Arrow, Point> = { '↑':[0,-1], '→':[1,0], '↓':[0,1], '←':[-1,0] }
export type Trail = { variant: 'pirate' | 'damier'; start: Point; steps: Arrow[]; cells: Point[]; back: Arrow[]; width: number; height: number }
export type SnackTable = { group: 'filles' | 'garcons'; seats: string[]; visible: number; clues: string[]; goal: number }

export function updateTrail(exercise: Trail, start: Point, steps: Arrow[]): MathItem | string {
  const cells = [start]
  for (const arrow of steps) {
    const [x, y] = cells.at(-1)!
    const [dx, dy] = vectors[arrow]
    cells.push([x + dx, y + dy])
  }
  const board = exercise.variant === 'damier'
  if (cells.some(([x, y]) => x < 0 || x > exercise.width - Number(board) || y < 0 || y > exercise.height - Number(board))) {
    return 'Gardez tout le parcours dans la grille.'
  }
  const [x, y] = cells.at(-1)!
  if (!board && (x === 0 || x === exercise.width || y === 0 || y === exercise.height)) {
    return 'Placez l’arrivée à l’intérieur du quadrillage.'
  }
  const [dx, dy] = [start[0] - x, start[1] - y]
  if (!dx && !dy) return 'Choisissez un départ et une arrivée différents.'
  const back: Arrow[] = [...Array<Arrow>(Math.abs(dx)).fill(dx < 0 ? '←' : '→'), ...Array<Arrow>(Math.abs(dy)).fill(dy < 0 ? '↑' : '↓')]
  return { layout: 'text', trail: { ...exercise, start, steps, cells, back }, hideItemNumber: true,
    answer: board ? `Colonne ${start[0] + 1}, ligne ${start[1] + 1}.` : back.join(' ') }
}

export function createTrailItem(variant: Trail['variant'], rng: Rng, options: { width?: number; height?: number; length?: number } = {}): MathItem {
  const pirate = variant === 'pirate'
  const { width = pirate ? 16 : 10, height = pirate ? 8 : 10, length = pirate ? 20 : 18 } = options
  const minimum = Number(pirate)
  const start: Point = [int(rng, 1, width - 2), int(rng, 1, height - 2)]
  const visited = new Set([start.join()])
  const steps: Arrow[] = []
  let cell = start
  for (let i = 0; i < length; i++) {
    const directions = arrows.map(arrow => ({
      arrow, point: [cell[0] + vectors[arrow][0], cell[1] + vectors[arrow][1]] as Point,
    })).filter(({ point: [x, y] }) => x >= minimum && x < width && y >= minimum && y < height &&
      (x !== start[0] || y !== start[1]))
    const unseen = directions.filter(({ point }) => !visited.has(point.join()))
    const { arrow, point } = pick(rng, unseen.length ? unseen : directions)
    steps.push(arrow)
    visited.add(point.join())
    cell = point
  }
  const result = updateTrail({ variant, width, height, start, steps: [], cells: [], back: [] }, start, steps)
  if (typeof result === 'string') throw new Error(result)
  return result
}

const girls = ['Alina','Aya','Clara','Inès','Laura','Mina','Nora','Sara','Yasmin','Zoé','Éva','Lina','Sofia','Dina']
const boys = ['Ali','Arthur','Denis','Elias','Gabriel','Ilyas','Karim','Léo','Noé','Omar','Sami','Théo','Yanis','Adam']
const snackNames = { filles: girls, garcons: boys }
const clueTypes = ['left','right','between'] as const
export function trailItems(count: number, rng: Rng, variant?: string): MathItem[] {
  return Array.from({ length: count }, () => createTrailItem(variant === 'damier' ? 'damier' : 'pirate', rng))
}

export function snackItem(rng: Rng, group?: string): MathItem {
  const selected = group === 'garcons' ? 'garcons' : 'filles'
  const seats = shuffle(rng, snackNames[selected]).slice(0, 7)
  const goal = 6
  const visible = int(rng, 0, goal - 1)
  const order = Array.from({ length: 7 }, (_, i) => (visible + i) % 7)
  const clues: string[] = []
  for (let i = 1; i < order.length; i++) {
    const current = seats[order[i]!]!
    const before = seats[order[i - 1]!]!
    const previous = i > 1 ? seats[order[i - 2]!] : undefined
    const variant = pick(rng, clueTypes)
    if (variant === 'between' && previous) clues.push(`${before} est entre ${previous} et ${current}.`)
    else if (variant === 'right') clues.push(`${current} dit « ${before} est à ma droite. »`)
    else clues.push(`${before} dit « ${current} est à ma gauche. »`)
  }
  const snackTable: SnackTable = { group: selected, seats, visible, clues: shuffle(rng, clues), goal }
  return { layout: 'text', snackTable, answer: seats[snackTable.goal]!, hideItemNumber: true }
}
