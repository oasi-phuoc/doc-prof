import { shuffle, type Rng } from '@/math/rng'
import PANNEAUX from './content/ce-reglement.json'

export const TCF_REGLEMENT_TYPE = 'tcf-ce-reglement'
export const TCF_REGLEMENT_INSTRUCTION = 'Reliez chaque panneau à la phrase qui lui correspond.'
export const DEFAULT_REGLEMENT_COUNT = 6
export const MAX_REGLEMENT_COUNT = 10
export const REGLEMENT_SIGNS = PANNEAUX

export type ReglementPair = { id: string; src: string; text: string }

export function reglementCount(count?: number): number {
  return count != null && Number.isFinite(count) ? Math.max(1, Math.min(MAX_REGLEMENT_COUNT, Math.floor(count))) : DEFAULT_REGLEMENT_COUNT
}

export function reglementExercise(rng: Rng, count?: number, texts?: Record<string, string>, images?: Record<string, string>) {
  const signs = shuffle(rng, REGLEMENT_SIGNS).slice(0, reglementCount(count)).map(sign => ({
    ...sign, text: texts?.[sign.id] ?? sign.text, src: images?.[sign.id] || sign.src,
  }))
  const descriptions = shuffle(rng, signs)
  if (signs.length > 1 && descriptions.every((sign, index) => sign.id === signs[index].id)) {
    descriptions.push(descriptions.shift()!)
  }
  return { signs, descriptions }
}
