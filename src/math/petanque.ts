import { int, shuffle, type Rng } from './rng'
import type { MathItem } from './types'

export const PETANQUE = 'grandeurs-petanque'
export const PETANQUE_INSTRUCTION = 'Mesure la distance des boules au point rouge.'
export const PETANQUE_MIN_BALLS = 2
export const PETANQUE_DEFAULT_BALLS = 4
export const PETANQUE_MAX_BALLS = 8

type Position = { x: number; y: number }
type Slot = Position & { order: number }
export type PetanqueBoard = {
  kind: 'petanque'
  corner: number
  ballCount: number
  slots: Slot[]
}

export function petanqueBallCount(value: number) {
  // Les anciennes fiches comptaient un terrain de quatre boules comme une question.
  return value === 1 || !Number.isFinite(value) ? PETANQUE_DEFAULT_BALLS
    : Math.max(PETANQUE_MIN_BALLS, Math.min(PETANQUE_MAX_BALLS, Math.trunc(value)))
}

export function petanqueBalls({ slots, ballCount }: PetanqueBoard) {
  return slots.slice(0, ballCount).map((slot, index) => ({ ...slot, index }))
    .sort((a, b) => a.order - b.order)
    .map((ball, i) => ({ ...ball, label: 'ABCDEFGH'[i]! }))
}

export function petanqueAnswers(board: PetanqueBoard) {
  const balls = petanqueBalls(board)
  return [balls.find(ball => ball.index === 0)!.label, balls.find(ball => ball.index === 1)!.label] as const
}

export function petanqueItem(board: PetanqueBoard, previous?: MathItem): MathItem {
  const [closest, farthest] = petanqueAnswers(board)
  return { ...previous, layout: 'measurement-picture', measurement: board, hideItemNumber: true,
    answer: `Plus proche · ${closest}. Plus éloignée · ${farthest}.` }
}

export function drawPetanque(count: number, rng: Rng): MathItem {
  const placements = [[12, 12], [90, 89], ...shuffle(rng, [[32, 35], [24, 76], [62, 22], [77, 42], [50, 59], [66, 76]])]
  const order = shuffle(rng, placements.map((_, i) => i))
  const corner = int(rng, 0, 3)
  const slots = placements.map(([x, y], i) => ({ x: x! + int(rng, -3, 3), y: y! + int(rng, -3, 3), order: order[i]! }))
  return petanqueItem({ kind: 'petanque', corner, ballCount: petanqueBallCount(count), slots })
}

export function validPetanqueSlots(slots: readonly Position[]) {
  const [near, far] = slots
  // Les deux extrêmes restent valables même si le terrain change de proportions en A5.
  return near!.x < far!.x && near!.y < far!.y && slots.slice(2).every(({ x, y }) =>
    near!.x <= x && near!.y <= y && x <= far!.x && y <= far!.y) &&
    slots.every((point, i) => slots.slice(i + 1).every(other => Math.hypot(other.x - point.x, other.y - point.y) >= 13))
}
