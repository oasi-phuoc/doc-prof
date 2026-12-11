import { int, type Rng } from '@/math/rng'
import { CSC_DEFAULT_PROBLEMS, CSC_PROBLEM_BANK } from './problem-bank'

export { CSC_DEFAULT_PROBLEMS, CSC_PROBLEM_BANK }
export type CscProblem = { templateId: string; a: number; b: number; c?: number; statement: string; result: number; answer: string; calculation: string }
const singular = (unit: string) => unit === 'vis' ? unit : unit.replace(/s$/, '')
const validQuantity = (value: number) => Number.isInteger(value) && value >= 1 && value <= 999

export function buildCscProblem(templateId: string, a: number, b: number, c?: number): CscProblem {
  const template = CSC_PROBLEM_BANK.find((entry) => entry.id === templateId)
  if (!template) throw new Error('Choisissez un problème de la banque CSC.')
  const mixed = template.operation === '+−'
  if (![a, b].every(validQuantity) || mixed && (c === undefined || !validQuantity(c))) throw new Error('Les nombres du problème doivent être des entiers de 1 à 999.')
  const removed = mixed ? c ?? 0 : template.operation === '−' ? b : 0
  const available = template.operation === '−' ? a : a + b
  if (removed > available) throw new Error('La quantité retirée ne peut pas dépasser la quantité disponible.')
  let story = template.story.replaceAll('{a}', String(a)).replaceAll('{b}', String(b))
  if (mixed) story = story.replaceAll('{c}', String(removed))
  if (a === 1 || b === 1 || removed === 1) {
    story = story.replace(new RegExp(`\\b1 ${template.unit}\\b`, 'g'), `1 ${singular(template.unit)}`)
    story = story.replaceAll('1 personne arrivent', '1 personne arrive').replaceAll('1 personne descendent', '1 personne descend').replaceAll('1 personne entrent', '1 personne entre')
    story = story.replaceAll('1 élève absents', '1 élève absent')
  }
  const result = available - removed
  const expression = mixed ? `${a} + ${b} − ${removed}` : `${a} ${template.operation} ${b}`
  return {
    templateId, a, b, ...(mixed && { c: removed }), statement: `${story}\n\n${template.question}`,
    result, answer: `${result} ${result === 1 ? singular(template.unit) : template.unit}`, calculation: `${expression} = ${result}`,
  }
}
export function rollCscProblem(templateId: string, rng: Rng): CscProblem {
  const template = CSC_PROBLEM_BANK.find((entry) => entry.id === templateId)
  if (!template) throw new Error('Choisissez un problème de la banque CSC.')
  const a = int(rng, 20, 90)
  const b = int(rng, 2, template.operation === '−' ? a - 1 : 100 - a)
  const c = template.operation === '+−' ? int(rng, 2, a + b - 1) : undefined
  return buildCscProblem(templateId, a, b, c)
}
