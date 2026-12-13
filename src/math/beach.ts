import { int, shuffle, type Rng } from './rng'
import { BEACH_LANDSCAPE_COUNT } from './beach-landscapes'
import type { MathItem } from './types'

export const BEACH = 'grandeurs-plage'
export const BEACH_INSTRUCTION = 'Mesurez chaque distance entre les deux points noirs.'
export const BEACH_MIN_SWIMMERS = 4
export const BEACH_DEFAULT_SWIMMERS = 5
export const BEACH_MAX_SWIMMERS = 8
export const BEACH_SWIMMER_IMAGES = 10

type Swimmer = { picture: number; distance: number; offset: number }
export type BeachBoard = {
  kind: 'beach'
  beach: number
  descending: boolean
  swimmerCount: number
  swimmers: Swimmer[]
}

export function beachSwimmerCount(value: number) {
  return value === 1 || !Number.isFinite(value) ? BEACH_DEFAULT_SWIMMERS
    : Math.max(BEACH_MIN_SWIMMERS, Math.min(BEACH_MAX_SWIMMERS, Math.trunc(value)))
}

export function beachSwimmers({ swimmers, swimmerCount }: BeachBoard) {
  return swimmers.slice(0, swimmerCount).map((swimmer, index) => ({ ...swimmer,
    label: 'ABCDEFGH'[index]!, y: 10 + 80 * index / (swimmerCount - 1) + swimmer.offset,
  }))
}

export function beachRanking(board: BeachBoard) {
  return beachSwimmers(board).sort((a, b) => board.descending ? b.distance - a.distance : a.distance - b.distance)
    .map(({ label }) => label)
}

export function beachItem(board: BeachBoard, previous?: MathItem): MathItem {
  return { ...previous, layout: 'measurement-picture', measurement: board, hideItemNumber: true,
    answer: beachRanking(board).join(board.descending ? ' > ' : ' < ') }
}

export function drawBeach(count: number, rng: Rng): MathItem {
  const pictures = shuffle(rng, Array.from({ length: BEACH_SWIMMER_IMAGES }, (_, i) => i + 1))
  const distances = shuffle(rng, [12, 17, 22, 27, 32, 38, 44, 50].map(distance => distance + int(rng, 0, 2)))
  return beachItem({ kind: 'beach', beach: int(rng, 1, BEACH_LANDSCAPE_COUNT), descending: int(rng, 0, 1) === 1,
    swimmerCount: beachSwimmerCount(count), swimmers: distances.map((distance, i) => ({ picture: pictures[i]!, distance, offset: int(rng, -1, 1) })) })
}
