import { resolveGameImageSrc } from '@/jeux/image-resolve'
import { pick, type Rng } from '@/math/rng'
import type { ExerciseType, MathItem, Topic } from '@/math/types'
import { ALICIA_DOMAIN } from './access'

export const ALICIA_VOCA_TOPIC: Topic = { id: 'alicia-voca', label: 'Voca', domain: ALICIA_DOMAIN }

export const ALICIA_VOCA_TYPE: ExerciseType = {
  id: 'alicia-voca-phrase',
  topic: ALICIA_VOCA_TOPIC.id,
  label: 'Écrire une phrase',
  description: 'Lire le mot illustré et l’utiliser dans une phrase.',
  instruction: '',
  visual: 'texte',
  preferredColumns: 1,
  preferredCount: 1,
  maxCount: 1,
  supportsNumberRange: false,
}

export type AliciaVoca = { noun: string; article: 'un' | 'une'; image: string }

const nouns = [
  ['un', 'chat'], ['un', 'chien'], ['une', 'pomme'], ['une', 'poire'],
  ['un', 'vélo'], ['un', 'livre'], ['une', 'chaise'], ['une', 'table'],
  ['un', 'sac à dos'], ['une', 'maison'], ['une', 'tasse'], ['une', 'banane'],
] as const

const illustratedWords = nouns.flatMap(([article, noun]) => {
  const image = resolveGameImageSrc(noun)
  return image ? [{ article, noun, image }] : []
})

export function aliciaVocaItems(rng: Rng): MathItem[] {
  if (!illustratedWords.length) return []
  return [{ layout: 'text', aliciaVoca: pick(rng, illustratedWords), answer: '', hideItemNumber: true }]
}
