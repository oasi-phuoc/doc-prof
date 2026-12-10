import { listFalcProblems, falcProblemTypes, isOperationWordProblem } from './falc-problems'
import { fixedProblemFormulas } from './fixed-problem-formulas'
import { groupedProblemFamilies, isGroupedProblem, type GroupedProblemFamily as Family } from './grouped-problem-families'
import { additionalProblemBank, illustratedProblemBank } from './illustrated-problems'
import { tryGenerateMathFoundations } from './foundations-practice'
import { withProblemValues, type ProblemValueBounds } from './problem-number-source'
import { previousProblemLabel } from './problem-wording'
import { createRng, shuffle, type Rng } from './rng'
import { rollShortProblem, SHORT_PROBLEM_DISTANCES, SHORT_PROBLEM_HOURS, SHORT_PROBLEM_PRICES } from './short-problems'
import type { Difficulty, MathItem } from './types'
import { rollAlgebraProblem, wordProblemSpecs } from './word-problems'

export { groupedProblemFamilies, isGroupedProblem }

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

const groupedSources = new Set([
  'problemes-addition', 'problemes-soustraction', 'problemes-add-sub', 'problemes-multiplication',
  'problemes-division', 'problemes-melange', 'problemes-lire-menu',
  SHORT_PROBLEM_HOURS, SHORT_PROBLEM_PRICES, SHORT_PROBLEM_DISTANCES,
  ...falcProblemTypes.filter(({ id }) => !isOperationWordProblem(id)).map(({ id }) => id),
])
export const isGroupedProblemSource = (type: string) => groupedSources.has(type)

const currency = /\b(?:CHF|francs?|centimes?|euros?)\b/i
const timeUnit = /\b(?:h(?:eures?)?|minutes?|min|secondes?)\b/i

const illustratedOperations = new Map([...illustratedProblemBank, ...additionalProblemBank].map(({ id, operations }) => [id, operations]))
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

const operationLabels: ReadonlyArray<readonly [string, string]> = [
  ['+', 'Addition'], ['−', 'Soustraction'], ['×', 'Multiplication'], ['÷', 'Division'],
  ['+−', '+ et −'], ['+×', '+ et ×'], ['+÷', '+ et ÷'], ['−×', '− et ×'], ['−÷', '− et ÷'], ['×÷', '× et ÷'],
  ['multiple', 'Trois opérations ou plus'],
]
const filterPrefix = 'operations:'
const operationKey = (entry: Entry) => entry.operations.length > 2 ? 'multiple' : entry.operations.join('')
export const problemSelectionForOperations = (key: string) => key ? filterPrefix + key : undefined

const operationBankSize = 100
const labels = new Intl.Collator('fr-CH', { sensitivity: 'base', numeric: true })

function completeProblemBank(existing: Entry[], additions: Entry[]) {
  const counts = new Map<string, number>()
  for (const entry of existing) {
    const key = operationKey(entry)
    counts.set(key, (counts.get(key) ?? 0) + 1)
  }
  const selected = [...existing]
  for (const entry of additions) {
    const key = operationKey(entry)
    const count = counts.get(key) ?? 0
    if (count >= operationBankSize) continue
    selected.push(entry)
    counts.set(key, count + 1)
  }
  return selected
}

function entriesForFamily(family: string) {
  const matchesFamily = (entry: Entry) => family === ALL_OPERATIONS_PROBLEMS || entry.family === family
  return completeProblemBank(entries.filter(matchesFamily), additionalProblemBank.filter(matchesFamily))
    .sort((a, b) => labels.compare(previousProblemLabel(a.id, a.label), previousProblemLabel(b.id, b.label)))
}

const entriesByFamily = Object.fromEntries(Object.keys(groupedProblemFamilies).map(family => [family, entriesForFamily(family)])) as Record<Family, Entry[]>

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

function problemCandidates(type: Family, selection?: string) {
  const available = entriesByFamily[type]
  if (!selection) return available
  const matching = selection.startsWith(filterPrefix)
    ? available.filter(entry => operationKey(entry) === selection.slice(filterPrefix.length))
    : available.filter(({ id }) => id === selection)
  return matching.length ? matching : available
}

export function groupedProblemQuestionLimit(type: string, selection?: string): number | undefined {
  if (isGroupedProblem(type)) return problemCandidates(type, selection).length
}

function buildEntry(entry: Entry, rng: Rng, difficulty: Difficulty, places?: number, bounds?: ProblemValueBounds): MathItem | undefined {
  const tries = bounds ? 4 : 1
  for (let i = 0; i < tries; i++) {
    const item = { ...entry.draw(rng, difficulty), problemTemplateId: entry.id }
    if (places === undefined && !bounds) return item
    const adjusted = withProblemValues(item, places, rng, bounds)
    if (adjusted) return adjusted
  }
}

export function groupedProblemItems(type: Family, count: number, rng: Rng, difficulty: Difficulty, selection?: string, places?: number, bounds?: ProblemValueBounds): MathItem[] {
  const candidates = problemCandidates(type, selection)
  const operationFilter = selection?.startsWith(filterPrefix)
  const eligible = candidates.filter(entry => !entry.levels || entry.levels.includes(difficulty))
  let pool: Entry[]
  if (type === ALL_OPERATIONS_PROBLEMS && !operationFilter && candidates.length > 1) {
    const order = shuffle(rng, operations)
    const byOperation = order.map(operation => {
      const matches = (entry: Entry) => arithmeticFamilies.includes(entry.family) && entry.operations.length === 1 && entry.operations[0] === operation
      const pool = eligible.filter(matches)
      return shuffle(rng, pool.length ? pool : candidates.filter(matches))
    })
    pool = Array.from({ length: Math.max(...byOperation.map(entries => entries.length)) }, (_, index) =>
      byOperation.flatMap(entries => entries[index] ? [entries[index]] : [])).flat()
  } else {
    pool = shuffle(rng, operationFilter || !eligible.length ? candidates : eligible)
  }
  if (count > pool.length) {
    const used = new Set(pool)
    pool.push(...shuffle(rng, candidates.filter(entry => !used.has(entry))))
  }
  const items: MathItem[] = []
  for (const entry of pool) {
    if (items.length === count) break
    const item = buildEntry(entry, rng, difficulty, places, bounds)
    if (item) items.push(item)
  }
  return items
}
