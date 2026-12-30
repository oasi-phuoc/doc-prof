import type { Question as Original } from '../domain/types'
import type { AccessAccount } from '@/access'
import { allows, type Subject } from './policy'
import { exactExpression } from '../domain/exact-math'
export { labels, type Subject } from './policy'

type Item = [prompt: string, choices: string[], correct: number, explanation: string, hint: string]
export type Chapter = {
  domain: Subject
  topic: string
  name: string
  units: { id: string; name: string; items: Item[] }[]
  context?: string
}

export type Question = {
  group?: string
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
  if (q.choices.length < 2 || q.choices.length > 6 || q.choices.some(c => !c.trim())) {
    return 'Complétez les propositions ou retirez les champs en trop.'
  }
  if (new Set(q.choices.map(key)).size !== q.choices.length) return 'Deux propositions sont identiques ou équivalentes.'
  if (!Number.isInteger(q.correct) || !q.choices[q.correct]) return 'Cochez la bonne réponse.'
  if (combat && (!q.hint.trim() || !q.explanation.trim())) return 'Ajoutez un indice et une explication.'
  return ''
}
