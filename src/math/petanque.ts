import { int, shuffle, type Rng } from './rng'
import type { MathItem } from './types'

export const PETANQUE = 'grandeurs-petanque'
export const PETANQUE_INSTRUCTION = 'Mesurez la distance des boules au point rouge.'
export const PETANQUE_MIN_BALLS = 2
export const PETANQUE_DEFAULT_BALLS = 5
export const PETANQUE_MAX_BALLS = 8

type Position = { x: number; y: number }
type Slot = Position & { order: number; hue: number }
export type PetanqueBoard = {
  kind: 'petanque'
  targetOffset: Position
  ballCount: number
  slots: Slot[]
}

const center = { x: 50, y: 50 }
const radians = (degrees: number) => degrees * Math.PI / 180
const distance = (a: Position, b: Position) => Math.hypot(a.x - b.x, a.y - b.y)
const hues = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330]

export function petanqueBallCount(value: number) {
  // Les anciennes fiches comptaient le terrain entier comme une question.
  return value === 1 || !Number.isFinite(value) ? PETANQUE_DEFAULT_BALLS
    : Math.max(PETANQUE_MIN_BALLS, Math.min(PETANQUE_MAX_BALLS, Math.trunc(value)))
}

export function petanqueBalls({ slots, ballCount }: PetanqueBoard) {
  return slots.slice(0, ballCount).map((slot, index) => ({ ...slot, index }))
    .sort((a, b) => a.order - b.order)
    .map((ball, i) => ({ ...ball, label: 'ABCDEFGH'[i]! }))
}

export function petanqueAnswers(board: PetanqueBoard) {
  const balls = petanqueBalls(board).sort((a, b) => distance(a, center) - distance(b, center))
  return [balls[0]!.label, balls.at(-1)!.label] as const
}

export function petanqueItem(board: PetanqueBoard, previous?: MathItem): MathItem {
  const [closest, farthest] = petanqueAnswers(board)
  return { ...previous, layout: 'measurement-picture', measurement: board, hideItemNumber: true,
    answer: `Plus proche · ${closest}. Plus éloignée · ${farthest}.` }
}

export function drawPetanque(count: number, rng: Rng, previous?: PetanqueBoard): MathItem {
  const targetAngle = radians(int(rng, 0, 359))
  const targetRadius = int(rng, 50, 75)
  const targetOffset = { x: targetRadius * Math.cos(targetAngle), y: targetRadius * Math.sin(targetAngle) }
  const phase = int(rng, 0, 359)
  // Les quatre premières positions entourent le point, même si certaines boules sont masquées.
  const directions = [...shuffle(rng, [0, 2, 4, 6]), ...shuffle(rng, [1, 3, 5, 7])]
  const order = shuffle(rng, directions)
  const lastColors = new Set(previous && petanqueBalls(previous).map(ball => ball.hue))
  const colors = shuffle(rng, hues).sort((a, b) => Number(lastColors.has(a)) - Number(lastColors.has(b)))
  const ballCount = petanqueBallCount(count)
  const makeSlots = (radii: number[], jitter: number) => directions.map((direction, index) => {
    const angle = radians(phase + direction * 45 + int(rng, -jitter, jitter))
    const radius = radii[direction]!
    return {
      x: Math.round(center.x + radius * Math.cos(angle)), y: Math.round(center.y + radius * Math.sin(angle)),
      order: order[index]!, hue: colors[index]!,
    }
  })
  for (let attempt = 0; attempt < 24; attempt++) {
    const slots = makeSlots(shuffle(rng, [21, 24, 28, 32, 36, 40, 44, 48]), 8)
    if (validPetanqueSlots(slots)) return petanqueItem({ kind: 'petanque', targetOffset, ballCount, slots })
  }
  const slots = makeSlots([21, 39, 24, 43, 28, 47, 32, 35], 0)
  return petanqueItem({ kind: 'petanque', targetOffset, ballCount, slots })
}

export function validPetanqueSlots(slots: readonly Position[]) {
  const radii = slots.map(slot => distance(slot, center))
  return radii.every(radius => radius >= 12) && slots.every((point, i) => slots.slice(i + 1).every((other, j) =>
    distance(point, other) >= 18 && Math.abs(radii[i]! - radii[i + j + 1]!) >= 1.5))
}
