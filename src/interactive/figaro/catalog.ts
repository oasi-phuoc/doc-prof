import type { ClockFace } from '@/components/ReadingClock'
import type { Question as Original } from '../domain/types'
import type { AccessAccount } from '@/access'
import { allows, type Subject } from './policy'
import { exactExpression } from '../domain/exact-math'
export { labels, type Subject } from './policy'

// Zero denotes journals created before pedagogical annotations were versioned.
export const currentSupport = 3
export type SupportVersion = 0 | 1 | 2 | typeof currentSupport

type Item = [prompt: string, choices: string[], correct: number, explanation: string, hint: string]
export type Chapter = {
  domain: Subject
  topic: string
  name: string
  units: { id: string; name: string; items: Item[] }[]
  context?: string
}

export type Question = {
  clock?: ClockFace
  group?: string
  delayed?: boolean
  audio?: string
  audioParts?: string[]
  maxListens?: number
  transcript?: string
  images?: string[]
  choiceImages?: (string | undefined)[]
  origin?: { id: string; source: Original['source'] }
  context?: string
  figure?: Original['figure']
  fractionFigure?: Original['fractionFigure']
  numberSequence?: Original['numberSequence']
  unit: string
  prompt: string
  choices: string[]
  correct: number
  explanation: string
  hint: string
}

export function permitted(chapter: Chapter, account: AccessAccount | null, domains: readonly string[]) {
  return allows({ account, domains }, chapter) &&
    (chapter.domain !== 'logistique-pq' || Boolean(chapter.context && chapter.units.length === 1))
}

export function questionsFor(chapter: Chapter, ids: string[]): Question[] {
  return chapter.units.filter(unit => ids.includes(unit.id)).flatMap(unit =>
    unit.items.map(([prompt, choices, correct, explanation, hint]) =>
      ({ unit: unit.name, prompt, choices, correct, explanation, hint })))
}

const fold = (s: string) => s.trim().normalize('NFC').toLocaleLowerCase('fr').replace(/\s+/g, ' ')
function key(text: string) {
  const value = exactExpression(text)
  return value ? value.numerator + '/' + value.denominator : fold(text)
}

export function invalidQuestion(q: Question, existing: Question[], combat = true) {
  if (!q.prompt.trim()) return 'Écrivez une question.'
  if (existing.some(other => fold(other.prompt) === fold(q.prompt))) return 'Cette question figure déjà dans le jeu.'
  if (q.choices.length < 2 || q.choices.length > 6 || q.choices.some((c, i) => !c.trim() && !q.choiceImages?.[i])) {
    return 'Complétez les propositions ou retirez les champs en trop.'
  }
  const keys = q.choices.map((text, i) => q.choiceImages?.[i] ?? key(text))
  if (new Set(keys).size !== q.choices.length) return 'Deux propositions sont identiques ou équivalentes.'
  if (!Number.isInteger(q.correct) || q.correct < 0 || q.correct >= q.choices.length) return 'Cochez la bonne réponse.'
  if (combat && (!q.hint.trim() || !q.explanation.trim())) return 'Ajoutez un indice et une explication.'
  return ''
}
