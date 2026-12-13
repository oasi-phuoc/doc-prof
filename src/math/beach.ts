import { int, shuffle, type Rng } from './rng'
import { BEACH_LANDSCAPE_COUNT } from './beach-landscapes'
import type { MathItem } from './types'

export const BEACH = 'grandeurs-plage'
export const BEACH_INSTRUCTION = 'Mesurez chaque distance entre les deux points noirs.'
export const BEACH_MIN_SWIMMERS = 4
export const BEACH_DEFAULT_SWIMMERS = 5
export const BEACH_MAX_SWIMMERS = 8
export const BEACH_SWIMMER_IMAGES = 10
export const BEACH_GROUPS = { nageuses: 'Nageuses', nageurs: 'Nageurs', mixte: 'Groupe mixte' } as const
export type BeachGroup = keyof typeof BEACH_GROUPS

type Swimmer = { picture: number; distance: number; offset: number }
export type BeachBoard = {
  kind: 'beach'
  beach: number
  descending: boolean
  swimmerCount: number
  swimmers: Swimmer[]
  group?: BeachGroup
  shoreRight?: boolean
}

const women = Array.from({ length: BEACH_SWIMMER_IMAGES }, (_, i) => i + 1)
const men = women.map(picture => picture + BEACH_SWIMMER_IMAGES)
export const beachPortraits = [...women, ...men]

export function beachPortrait(picture: number) {
  const male = picture > BEACH_SWIMMER_IMAGES
  const number = male ? picture - BEACH_SWIMMER_IMAGES : picture
  const stem = male ? 'nageur' : 'nageuse'
  return { file: `${stem}-${String(number).padStart(2, '0')}.webp`, label: `${male ? 'Nageur' : 'Nageuse'} ${number}` }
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

export function beachWithGroup(board: BeachBoard, group: BeachGroup): BeachBoard {
  const poolAt = (index: number) => group === 'nageurs' || group === 'mixte' && index % 2 === 1 ? men : women
  const assigned = new Set(board.swimmers.flatMap(({ picture }, i) => poolAt(i).includes(picture) ? [picture] : []))
  const swimmers = board.swimmers.map((swimmer, index) => {
    const pool = poolAt(index)
    const picture = pool.includes(swimmer.picture) ? swimmer.picture : pool.find(id => !assigned.has(id))!
    assigned.add(picture)
    return { ...swimmer, picture }
  })
  return { ...board, group, swimmers }
}

export function drawBeach(count: number, rng: Rng, group: BeachGroup = 'mixte', previousBeach?: number): MathItem {
  const first = shuffle(rng, group === 'nageurs' ? men : women)
  const second = group === 'mixte' ? shuffle(rng, men) : []
  const pictures = group === 'mixte' ? first.flatMap((picture, i) => [picture, second[i]!]) : first
  const distances = shuffle(rng, [12, 17, 22, 27, 32, 38, 44, 50].map(distance => distance + int(rng, 0, 2)))
  const landscapes = Array.from({ length: BEACH_LANDSCAPE_COUNT }, (_, i) => i + 1).filter(beach => beach !== previousBeach)
  const beach = landscapes[int(rng, 0, landscapes.length - 1)]!
  return beachItem({ kind: 'beach', beach, group, descending: int(rng, 0, 1) === 1,
    swimmerCount: beachSwimmerCount(count), swimmers: distances.map((distance, i) => ({ picture: pictures[i]!, distance, offset: int(rng, -1, 1) })),
    shoreRight: int(rng, 0, 1) === 1 })
}
