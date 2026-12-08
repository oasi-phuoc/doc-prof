import { inlineOp } from './column-arith'
import { shuffle, type Rng } from './rng'
import type { MathItem } from './types'

export const SUBTRACTION_IMAGES = 'soustraction-images'
export const SUBTRACTION_IMAGE_MAX_TOTAL = 10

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
