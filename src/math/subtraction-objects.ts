import { inlineOp } from './column-arith'
import { int, shuffle, type Rng } from './rng'
import type { MathItem } from './types'

export const SUBTRACTION_IMAGES = 'soustraction-images'
export const SHEEP_PEN_SUBTRACTION = 'soustraction-images-enclos'
export const SUBTRACTION_IMAGE_MAX_TOTAL = 10
export const SHEEP_PEN_MAX_DOGS = 3

export function sheepPenItems(rng: Rng, count: number): MathItem[] {
  const minSheep = 4
  const pairs = Array.from({ length: SUBTRACTION_IMAGE_MAX_TOTAL - minSheep + 1 }, (_, i) => i + minSheep).flatMap(start =>
    Array.from({ length: start }, (_, i) => ({ start, eaten: i + 1 })))
  return shuffle(rng, pairs).slice(0, count).map(({ start, eaten }) => ({
    ...inlineOp('−', start, eaten, start - eaten),
    illustratedArithmetic: { kind: 'sheep-pen', dogs: int(rng, 1, SHEEP_PEN_MAX_DOGS), seed: int(rng, 1, 9999) },
    hideItemNumber: true,
  }))
}

export const subtractionObjects = {
  pomme: { src: '/lib/images/vocabulaire/fruits/pomme.webp', singular: 'pomme', plural: 'pommes' },
  cahier: { src: '/lib/images/vocabulaire/ecole-bureau/cahier.webp', singular: 'cahier', plural: 'cahiers' },
  tasse: { src: '/lib/images/vocabulaire/cuisine/tasse.webp', singular: 'tasse', plural: 'tasses' },
} as const

export type SubtractionObjectGroup = {
  object: keyof typeof subtractionObjects
  start: number
  removed: number
}

export function subtractionObjectItems(rng: Rng, count: number): MathItem[] {
  const objects = shuffle(rng, ['pomme', 'cahier', 'tasse'] as const)
  const pairs = Array.from({ length: SUBTRACTION_IMAGE_MAX_TOTAL + 1 }, (_, start) => start).flatMap((start) =>
    Array.from({ length: start + 1 }, (_, removed) => ({ start, removed })))
  return shuffle(rng, pairs).slice(0, count).map(({ start, removed }, index) => ({
    ...inlineOp('−', start, removed, start - removed),
    subtractionObjects: { object: objects[index % objects.length]!, start, removed },
  }))
}
