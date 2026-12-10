import { listFalcProblems, falcProblemTypes, isOperationWordProblem } from './falc-problems'
import { fixedProblemFormulas } from './fixed-problem-formulas'
import { illustratedProblemBank } from './illustrated-problems'
import { tryGenerateMathFoundations } from './foundations-practice'
import { withProblemDecimals } from './problem-number-source'
import { createRng, shuffle, type Rng } from './rng'
import { rollShortProblem, SHORT_PROBLEM_DISTANCES, SHORT_PROBLEM_HOURS, SHORT_PROBLEM_PRICES } from './short-problems'
import type { Difficulty, MathItem } from './types'
import { rollAlgebraProblem, wordProblemSpecs } from './word-problems'

export const groupedProblemFamilies = {
  'problemes-additions-soustractions': 'Additions et soustractions',
  'problemes-multiplications-divisions': 'Multiplications et divisions',
  'problemes-argent': 'Argent',
  'problemes-horaires': 'Heures et durées',
  'problemes-toutes-operations': 'Toutes les opérations',
} as const

type Family = keyof typeof groupedProblemFamilies
type ContextFamily = Exclude<Family, 'problemes-toutes-operations'>
type Operation = '+' | '−' | '×' | '÷'
type Entry = {
  id: string
  label: string
  family: ContextFamily
  operations: readonly Operation[]
  levels?: readonly Difficulty[]
  draw: (rng: Rng, difficulty: Difficulty) => MathItem
}

export const ALL_OPERATIONS_PROBLEMS = 'problemes-toutes-operations'
const arithmeticFamilies: readonly ContextFamily[] = ['problemes-additions-soustractions', 'problemes-multiplications-divisions']
const operations: readonly Operation[] = ['+', '−', '×', '÷']
export const problemFamilyDefaultCount = (type: string) => type === ALL_OPERATIONS_PROBLEMS ? 4 : 3
export const problemFamilyMinimumCount = (type: string, selection?: string) => type === ALL_OPERATIONS_PROBLEMS && !selection ? 4 : 1
export const isGroupedProblem = (type: string): type is Family => Object.hasOwn(groupedProblemFamilies, type)

const groupedSources = new Set([
  'problemes-addition', 'problemes-soustraction', 'problemes-add-sub', 'problemes-multiplication',
  'problemes-division', 'problemes-melange', 'problemes-lire-menu',
  SHORT_PROBLEM_HOURS, SHORT_PROBLEM_PRICES, SHORT_PROBLEM_DISTANCES,
  ...falcProblemTypes.filter(({ id }) => !isOperationWordProblem(id)).map(({ id }) => id),
])
export const isGroupedProblemSource = (type: string) => groupedSources.has(type)

const currency = /\b(?:CHF|francs?|centimes?|euros?)\b/i
const timeUnit = /\b(?:h(?:eures?)?|minutes?|min|secondes?)\b/i

const illustratedOperations = new Map(illustratedProblemBank.map(({ id, operations }) => [id, operations]))
const divisionWithRemainderTitles = new Set(['Répartir les places', 'Trier les vignettes'])

function problemOperations(item: MathItem) {
  const authored = illustratedOperations.get(item.problemTemplateId ?? '')
  if (authored) return authored
  const title = item.prompt?.split('\n', 1)[0] ?? ''
  if (divisionWithRemainderTitles.has(title)) return ['÷'] as const
  const formula = Object.hasOwn(fixedProblemFormulas, title) ? fixedProblemFormulas[title] : item.calcAnswer
  return operations.filter(operation => formula?.includes(operation))
}

export function singleProblemOperation(item: MathItem): Operation | undefined {
  const used = problemOperations(item)
  if (used.length === 1) return used[0]
}

function classify(item: MathItem) {
  const prompt = item.prompt ?? ''
  const response = item.responseAnswer ?? ''
  const question = prompt.split(/(?<=[.!?])\s+|\n/u).at(-1) ?? prompt
  const used = problemOperations(item)
  const family: ContextFamily = currency.test(response) || currency.test(question) ||
    (currency.test(prompt) && /coûte|paie|dépense|rendre|prix|argent|monnaie|billets?|pièces?/i.test(question))
    ? 'problemes-argent'
    : timeUnit.test(prompt) && (timeUnit.test(response) || /quelle heure|combien de temps|combien de minutes|durée/i.test(question))
      ? 'problemes-horaires'
      : used.some(operation => operation === '×' || operation === '÷')
        ? 'problemes-multiplications-divisions'
        : 'problemes-additions-soustractions'
  return { family, operations: used }
}

const entries: Entry[] = [
  ...wordProblemSpecs.map(spec => {
    const draw = (rng: Rng) => rollAlgebraProblem(spec.id, rng)!
    return { id: spec.id, label: spec.label, levels: spec.levels, draw, ...classify(draw(createRng(42))) }
  }),
  ...listFalcProblems().map(({ id, label, item }) => ({
    id, label, draw: () => ({ ...item }), ...classify(item),
  })),
  ...illustratedProblemBank.map(({ id, label, operations, draw }) => ({
    id, label, draw, family: classify(draw(createRng(42))).family, operations,
  })),
  ...([
    [SHORT_PROBLEM_PRICES, 'problemes-argent', ['Sandwich et jus', 'Cahier et stylo', 'Soupe et dessert']],
    [SHORT_PROBLEM_DISTANCES, 'problemes-additions-soustractions', ['De l’école à la piscine', 'De la gare au stade', 'De la maison à l’école']],
  ] as const).flatMap(([type, family, labels]) => labels.map((label, variant): Entry => ({
    id: `${type}-${variant + 1}`, label, family, operations: ['+'],
    draw: (rng, difficulty) => rollShortProblem(type, variant, difficulty, rng),
  }))),
  ...(['duration', 'arrival', 'departure'] as const).flatMap(question => ['bus', 'train', 'tram'].map((vehicle, variant): Entry => ({
    id: `${SHORT_PROBLEM_HOURS}-${question}-${variant + 1}`,
    label: `${{ duration: 'Durée du trajet', arrival: 'Heure d’arrivée', departure: 'Heure de départ' }[question]} · ${vehicle}`,
    family: 'problemes-horaires', operations: [question === 'arrival' ? '+' : '−'],
    draw: (rng, difficulty) => rollShortProblem(SHORT_PROBLEM_HOURS, variant, difficulty, rng, question),
  }))),
  {
    id: 'problemes-menu-commande', label: 'Votre commande au menu', family: 'problemes-argent', operations: ['+'],
    draw: (rng, difficulty) => tryGenerateMathFoundations('problemes-lire-menu', rng, 1, difficulty)![0]!,
  },
]

const labels = new Intl.Collator('fr-CH', { sensitivity: 'base', numeric: true })
const entriesByFamily = Object.fromEntries(Object.keys(groupedProblemFamilies).map(family => [family, entries
  .filter(entry => family === ALL_OPERATIONS_PROBLEMS || entry.family === family)
  .toSorted((a, b) => labels.compare(a.label, b.label))])) as Record<Family, Entry[]>

const operationLabels: ReadonlyArray<readonly [string, string]> = [
  ['+', 'Addition'], ['−', 'Soustraction'], ['×', 'Multiplication'], ['÷', 'Division'],
  ['+−', '+ et −'], ['+×', '+ et ×'], ['+÷', '+ et ÷'], ['−×', '− et ×'], ['−÷', '− et ÷'], ['×÷', '× et ÷'],
  ['multiple', 'Trois opérations ou plus'],
]
const filterPrefix = 'operations:'
const operationKey = (entry: Entry) => entry.operations.length > 2 ? 'multiple' : entry.operations.join('')
export const problemSelectionForOperations = (key: string) => key ? filterPrefix + key : undefined

export function groupedProblemOperationFilter(type: string, selection?: string): string {
  if (!selection || !isGroupedProblem(type)) return ''
  if (selection.startsWith(filterPrefix)) return selection.slice(filterPrefix.length)
  const entry = entriesByFamily[type].find(({ id }) => id === selection)
  return entry ? operationKey(entry) : ''
}

export function groupedProblemOperations(type: string) {
  if (!isGroupedProblem(type)) return []
  return operationLabels.flatMap(([key, label]) => {
    const count = entriesByFamily[type].filter(entry => operationKey(entry) === key).length
    return count ? [{ key, label, count }] : []
  })
}

export function groupedProblemOptions(type: string, filter = '') {
  if (!isGroupedProblem(type)) return undefined
  return entriesByFamily[type].filter(entry => !filter || operationKey(entry) === filter)
    .map(({ id, label, operations }) => ({ id, label, operations }))
}

function buildEntry(entry: Entry, rng: Rng, difficulty: Difficulty, places?: number): MathItem {
  const item = { ...entry.draw(rng, difficulty), problemTemplateId: entry.id }
  return places === undefined ? item : withProblemDecimals(item, places, rng)
}

export function groupedProblemItems(type: Family, count: number, rng: Rng, difficulty: Difficulty, selection?: string, places?: number): MathItem[] {
  const available = entriesByFamily[type]
  const chosen = selection ? available.find(entry => entry.id === selection) : undefined
  if (chosen) return Array.from({ length: count }, () => buildEntry(chosen, rng, difficulty, places))

  const operationFilter = selection?.startsWith(filterPrefix) ? selection.slice(filterPrefix.length) : ''
  const matching = operationFilter ? available.filter(entry => operationKey(entry) === operationFilter) : available
  const candidates = matching.length ? matching : available
  const eligible = candidates.filter(entry => !entry.levels || entry.levels.includes(difficulty))
  if (type === ALL_OPERATIONS_PROBLEMS && !operationFilter) {
    const order = shuffle(rng, operations)
    const byOperation = order.map(operation => {
      const matches = (entry: Entry) => arithmeticFamilies.includes(entry.family) && entry.operations.length === 1 && entry.operations[0] === operation
      const pool = eligible.filter(matches)
      return shuffle(rng, pool.length ? pool : available.filter(matches))
    })
    return Array.from({ length: count }, (_, index) => {
      const pool = byOperation[index % order.length]!
      return buildEntry(pool[Math.floor(index / order.length) % pool.length]!, rng, difficulty, places)
    })
  }
  const pool = shuffle(rng, operationFilter || !eligible.length ? candidates : eligible)
  const length = operationFilter ? Math.min(count, pool.length) : count
  return Array.from({ length }, (_, index) => buildEntry(pool[index % pool.length]!, rng, difficulty, places))
}
