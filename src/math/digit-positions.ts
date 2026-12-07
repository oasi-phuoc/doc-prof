import { parseFrNumber } from '@/tpm/libre-parse'
import { createRng, shuffle } from './rng'
import type { MathItem } from './types'

const DIGIT_PLACES = [0, 1, 2, 3] as const
export type DigitPlace = typeof DIGIT_PLACES[number]
export const DIGIT_PLACE_LABELS = ['unité', 'dizaine', 'centaine', 'millier'] as const

export function availableDigitPlaces(number: number) {
  return DIGIT_PLACES.slice(0, String(number).length)
}

export function digitPositionItem(number: number, places: readonly DigitPlace[]): MathItem {
  const digits = places.map(place => String(Math.floor(number / 10 ** place) % 10))
  return {
    layout: 'place-value',
    prompt: number.toLocaleString('fr-CH'),
    digitPlaces: places,
    placeParts: digits,
    answer: digits.join(' · '),
  }
}

export function normalizeDigitPositionItem(item: MathItem): MathItem {
  if (item.digitPlaces) return item
  const legacy = /^Dans (.+?), le chiffre des (unités|dizaines|centaines|milliers) est$/u.exec(item.prompt ?? '')
  if (!legacy) return item
  const number = parseFrNumber(legacy[1]!)
  if (number === null || !Number.isInteger(number) || number < 0 || number > 9999) return item
  const places = availableDigitPlaces(number)
  const first = places.find(place => `${DIGIT_PLACE_LABELS[place]}s` === legacy[2])
  if (first === undefined) return item
  const other = shuffle(createRng(number + first + 1), places.filter(place => place !== first)).slice(0, 1)
  return { ...item, ...digitPositionItem(number, [first, ...other]) }
}
