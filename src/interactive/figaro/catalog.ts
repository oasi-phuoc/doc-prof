import type { AccessAccount } from '@/access'
import { fullDomainAllowed, isAdditionActivity } from '@/fiches/full-access'
import { canAccessLogistiquePq } from '@/logistique/domains'
import { exactExpression } from '../domain/exact-math'

export const labels = {
  'fle-a1': 'FLE A1', 'fle-a2': 'FLE A2', 'fle-b1': 'FLE B1',
  'logistique-eva': 'Logistique EVA', 'logistique-pq': 'Logistique PQ',
  algèbre: 'Algèbre', géométrie: 'Géométrie',
  'tcf-csc': 'TCF CSC', 'tcf-cfr': 'TCF CFR', 'tcf-b1': 'TCF B1',
  'tcm-csc': 'TCM CSC', 'tcm-cfr': 'TCM CFR',
} as const

export type Subject = keyof typeof labels
type Item = [prompt: string, choices: string[], correct: number, explanation: string, hint: string]
export type Chapter = {
  domain: Subject
  topic: string
  name: string
  units: { id: string; name: string; items: Item[] }[]
  context?: string
}

export type Question = {
  unit: string
  prompt: string
  choices: string[]
  correct: number
  explanation: string
  hint: string
}

export function permitted(chapter: Chapter, account: AccessAccount | null, domains: readonly string[]) {
  const { domain, topic } = chapter
  if (!account || !Object.hasOwn(labels, domain) || !domains.includes(domain)) return false
  if (account === 'full' && (!fullDomainAllowed(domain) || isAdditionActivity({ topic }))) return false
  if (domain === 'logistique-pq') {
    return canAccessLogistiquePq(account) && !!chapter.context && chapter.units.length === 1
  }
  return true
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

export function invalidQuestion(q: Question, existing: Question[]) {
  if (!q.prompt.trim()) return 'Écrivez une question.'
  if (existing.some(other => fold(other.prompt) === fold(q.prompt))) return 'Cette question figure déjà dans le jeu.'
  if (q.choices.length < 2 || q.choices.length > 6 || q.choices.some(c => !c.trim())) {
    return 'Complétez les propositions ou retirez les champs en trop.'
  }
  if (new Set(q.choices.map(key)).size !== q.choices.length) return 'Deux propositions sont identiques ou équivalentes.'
  if (!Number.isInteger(q.correct) || !q.choices[q.correct]) return 'Cochez la bonne réponse.'
  if (!q.hint.trim() || !q.explanation.trim()) return 'Ajoutez un indice et une explication.'
  return ''
}
