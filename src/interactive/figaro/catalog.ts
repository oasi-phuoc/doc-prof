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

export type QuestionIssue = { field: 'prompt' | 'answer' | 'hint' | 'explanation' | number; message: string }

export function revealsAnswer(q: Question) {
  const answer = q.choices[q.correct]?.trim()
  return !!answer && !!q.hint.trim() && key(q.hint) === key(answer)
}

export function questionIssue(q: Question, existing: Question[], combat: boolean): QuestionIssue | undefined {
  if (!q.prompt.trim()) return { field: 'prompt', message: 'Écris une question.' }
  if (existing.some(other => fold(other.prompt) === fold(q.prompt))) {
    return { field: 'prompt', message: 'Cette question figure déjà dans le jeu.' }
  }
  if (q.choices.length < 2 || q.choices.length > 6) return { field:'answer', message:'Prévois de deux à six propositions.' }
  const empty = q.choices.findIndex((c, i) => !c.trim() && !q.choiceImages?.[i])
  if (empty !== -1) return { field:empty, message:'Complète la proposition ' + (empty + 1) + ' ou retire les champs en trop.' }
  const keys = q.choices.map((text, i) => q.choiceImages?.[i] ?? key(text))
  const repeated = keys.findIndex((value, i) => keys.indexOf(value) !== i)
  if (repeated !== -1) return {
    field:repeated,
    message:'Les propositions ' + (keys.indexOf(keys[repeated]) + 1) + ' et ' + (repeated + 1) + ' sont identiques ou équivalentes.',
  }
  if (!Number.isInteger(q.correct) || q.correct < 0 || q.correct >= q.choices.length) {
    return { field:'answer', message:'Coche la bonne réponse.' }
  }
  if (combat && !q.hint.trim()) return { field:'hint', message:'Ajoute un indice sans donner la réponse.' }
  if (combat && !q.explanation.trim()) return { field:'explanation', message:'Explique la bonne réponse.' }
}

export function invalidQuestion(q: Question, existing: Question[], combat = true) {
  return questionIssue(q, existing, combat)?.message ?? ''
}
