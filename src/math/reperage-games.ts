import { int, pick, shuffle, type Rng } from './rng'
import type { MathItem } from './types'

export const GRID_TRAILS = 'reperage-parcours-fleches'
export const SNACK_TABLE = 'reperage-gouter'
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
  const [dx, dy] = [start[0] - x, start[1] - y]
  if (!dx && !dy) return 'Choisissez un départ et une arrivée différents.'
  const back: Arrow[] = [...Array<Arrow>(Math.abs(dx)).fill(dx < 0 ? '←' : '→'), ...Array<Arrow>(Math.abs(dy)).fill(dy < 0 ? '↑' : '↓')]
  return { layout: 'text', trail: { ...exercise, start, steps, cells, back },
    answer: board ? `Colonne ${start[0] + 1}, ligne ${start[1] + 1}.` : back.join(' ') }
}

function pirateTrail(rng: Rng): Trail {
  const width = 16
  const height = 8
  const length = int(rng, 20, 25)
  const climb = int(rng, 7, height)
  const backtrack = int(rng, 2, 4)
  const forward = length - climb - backtrack
  const first = int(rng, backtrack + 1, forward - 2)
  const mirrored = rng() < .5
  const across: Arrow = mirrored ? '←' : '→'
  const reverse: Arrow = mirrored ? '→' : '←'
  const inset = int(rng, 0, Math.min(width - first, width - forward + backtrack))
  const start: Point = [mirrored ? width - inset : inset, height]
  const rise = [int(rng, 1, 2), int(rng, 1, 2), int(rng, 1, 2)]
  const lastRise = climb - rise.reduce((total, part) => total + part, 0)
  const steps: Arrow[] = [
    ...Array<Arrow>(rise[0]!).fill('↑'), ...Array<Arrow>(first).fill(across),
    ...Array<Arrow>(rise[1]!).fill('↑'), ...Array<Arrow>(backtrack).fill(reverse),
    ...Array<Arrow>(rise[2]!).fill('↑'), ...Array<Arrow>(forward - first).fill(across),
    ...Array<Arrow>(lastRise).fill('↑'),
  ]
  const path = updateTrail({ variant: 'pirate', width, height, start, steps: [], cells: [], back: [] }, start, steps)
  if (typeof path === 'string' || !path.trail) throw new Error('Le parcours du pirate sort du quadrillage.')
  return path.trail
}

function trail(variant: Trail['variant'], rng: Rng): Trail {
  if (variant === 'pirate') return pirateTrail(rng)
  const width = 10
  const height = 10
  const start: Point = [int(rng,1,8),int(rng,1,8)]
  const cells = [start]
  const steps: Arrow[] = []
  let cell = start
  const limitX = width - 1
  const limitY = height - 1
  for (let i=0;i<18;i++) {
    const directions = arrows.map(arrow => ({ arrow, point: [cell[0]+vectors[arrow][0],cell[1]+vectors[arrow][1]] as Point }))
      .filter(({ point:[x,y] }) => x >= 0 && x <= limitX && y >= 0 && y <= limitY)
    const unseen = directions.filter(({point}) => !cells.some(([x,y]) => point[0] === x && point[1] === y))
    const possible = unseen.length ? unseen : directions.filter(({point}) => point[0] !== start[0] || point[1] !== start[1])
    const {arrow,point} = pick(rng,possible)
    steps.push(arrow)
    cells.push(point)
    cell = point
  }
  const [dx,dy] = [start[0]-cell[0],start[1]-cell[1]]
  const back: Arrow[] = [...Array<Arrow>(Math.abs(dx)).fill(dx < 0 ? '←' : '→'), ...Array<Arrow>(Math.abs(dy)).fill(dy < 0 ? '↑' : '↓')]
  return { variant, start, steps, cells, back, width, height }
}

const girls = ['Alina','Aya','Clara','Inès','Laura','Mina','Nora','Sara','Yasmin','Zoé','Éva','Lina','Sofia','Dina']
const boys = ['Ali','Arthur','Denis','Elias','Gabriel','Ilyas','Karim','Léo','Noé','Omar','Sami','Théo','Yanis','Adam']
const snackNames = { filles: girls, garcons: boys }
const clueTypes = ['left','right','between'] as const
export function trailItems(count: number, rng: Rng, variant?: string): MathItem[] {
  return Array.from({ length: count }, () => {
    const exercise = trail(variant === 'damier' ? 'damier' : 'pirate', rng)
    return { layout: 'text', trail: exercise,
      answer: exercise.variant === 'pirate' ? exercise.back.join(' ') : `Colonne ${exercise.start[0]+1}, ligne ${exercise.start[1]+1}.` }
  })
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
