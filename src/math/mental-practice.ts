import { int, pick, shuffle, type Rng } from './rng'
import { multiplicationTableProducts, noWorksheetValues, valuesInRange, type NumberRange } from './difficulty'
import type { Difficulty, MathItem, PageConfig } from './types'

export const mentalTypes = {
  sums: 'comparaison-sommes-vrai-faux',
  differences: 'estimation-differences-vrai-faux',
  closest: 'estimation-differences-proches',
  closestProducts: 'multiplication-produits-decomposer',
  closestQuotients: 'division-quotients-organises',
  squirrel: 'addition-ecureuil',
  pond: 'comparaison-nenuphars',
  move: 'problemes-demenagement',
  marbles: 'multiplication-billes-couleur',
  butterfly: 'multiplication-papillon',
  ladybugs: 'division-coccinelles',
  pastries: 'multiplication-petits-gateaux',
  chocolates: 'multiplication-boite-chocolats',
} as const

export const TRAIL_MAX_COUNT = 25
export const MIN_CLOSEST_QUESTIONS = 5
export const MAX_CLOSEST_QUESTIONS = 10
export const MAX_CLOSEST_DECOYS = 5
export const MAX_CLOSEST_GROUPS = 12
export const ORGANISED_CALCULATION_EXTRA_GAP = 25
export const MIN_BUTTERFLY_FLOWERS = 4
export const MAX_BUTTERFLY_FLOWERS = 24
export const MAX_BUTTERFLY_DECOYS = 16
export const BUTTERFLY_INSTRUCTION = 'Calculez le résultat dans chaque fleur.\nColoriez les fleurs qui correspondent à un papillon avec sa couleur.'
export const LADYBUG_INSTRUCTION = 'Trouvez le reste de chaque division.\nColoriez chaque feuille avec la couleur de la coccinelle qui porte ce reste.'
export const LADYBUG_LEAF_COUNT = 30

export function butterflyFlowerCount(value = MAX_BUTTERFLY_FLOWERS) {
  return Number.isFinite(value) ? Math.min(MAX_BUTTERFLY_FLOWERS, Math.max(MIN_BUTTERFLY_FLOWERS, Math.trunc(value))) : MAX_BUTTERFLY_FLOWERS
}

export function butterflyDecoyCount(value = 8) {
  return Number.isFinite(value) ? Math.min(MAX_BUTTERFLY_DECOYS, Math.max(0, Math.trunc(value))) : 8
}
export const PREVIOUS_ORGANISED_PRODUCTS_INSTRUCTION = 'Utilise les dizaines et les unités pour décomposer et estimer.'

export function closestQuestionCount(value = MIN_CLOSEST_QUESTIONS) {
  return Number.isFinite(value) ? Math.min(MAX_CLOSEST_QUESTIONS, Math.max(MIN_CLOSEST_QUESTIONS, Math.trunc(value))) : MIN_CLOSEST_QUESTIONS
}

export function closestDecoyCount(value = 3) {
  return Number.isFinite(value) ? Math.min(MAX_CLOSEST_DECOYS, Math.max(1, Math.trunc(value))) : 3
}

export function closestGroupCount(value?: number, type?: string) {
  const fallback = isOrganisedCalculation(type) ? 5 : 1
  return value != null && Number.isFinite(value) ? Math.min(MAX_CLOSEST_GROUPS, Math.max(1, Math.trunc(value))) : fallback
}
export const SQUIRREL_MIN = 20
export const SQUIRREL_MAX = 9999
export const SQUIRREL_MIN_SIDE = 3
export const SQUIRREL_MAX_SIDE = 8

type Statement = { text: string; correct: boolean }
type Trail = { width: number; cells: string[]; path: number[] }

export const previousSquirrelInstruction = 'Trace le chemin de l’écureuil. Avance vers un arbre voisin. À partir du troisième arbre, chaque nombre est la somme des deux précédents. Avance en haut, en bas, à gauche ou à droite.'

export function squirrelInstruction(trail?: Trail) {
  const start = trail ? ` ${trail.cells[trail.path[0]!]}` : ''
  const end = trail ? ` ${trail.cells[trail.path.at(-1)!]}` : ''
  return `Pars de l’arbre orange${start}. Rejoins le nid sur l’arbre bleu${end}. Avance en haut, en bas, à gauche ou à droite. À partir du troisième arbre, chaque nombre est la somme des deux précédents.`
}
type Product = { left: number; right: number; total: number }
type ProductMatch = { left: Product[]; right: Product[]; targets: number[] }
type ProductColors = { products: Product[]; flowers: number[] }
type Marbles = { name: string; groups: number; size: number; pattern: number }

export type MentalPractice =
  | { kind: 'truth'; calculation: string; statements: Statement[]; result: number }
  | { kind: 'closest'; calculation: string; target: number; distractor: number; distractors?: number[]; unit?: number; group?: number }
  | { kind: 'squirrel' | 'pond'; trail: Trail }
  | { kind: 'move'; limit: number; weights: number[]; trips: number[][]; total: number }
  | { kind: 'marbles'; colors: Marbles[] }
  | { kind: 'match'; productMatch: ProductMatch }
  | { kind: 'flowers'; productColors: ProductColors }
  | { kind: 'butterflies'; targets: number[]; flowers: Product[] | number[] }
  | { kind: 'ladybugs'; targets: number[]; leaves: { dividend: number; divisor: number }[] }
  | { kind: 'pastries' | 'chocolates'; rows: number; columns: number; visible: number[] }

export function isMentalTable(type: string): boolean {
  return type === mentalTypes.sums || type === mentalTypes.differences || isClosestResultPractice(type)
}

export function isClosestResultPractice(type: string): boolean {
  return type === mentalTypes.closest || isOrganisedCalculation(type)
}

export function isOrganisedCalculation(type?: string): boolean {
  return type === mentalTypes.closestProducts || type === mentalTypes.closestQuotients
}

export function isArithmeticTrail(type: string): boolean {
  return type === mentalTypes.squirrel || type === mentalTypes.pond
}

export function squirrelLimit(difficulty: Difficulty, maximum?: number): number {
  const fallback = difficulty === 'facile' ? 60 : difficulty === 'avance' ? 400 : 180
  if (maximum == null || !Number.isFinite(maximum)) return fallback
  return Math.max(SQUIRREL_MIN, Math.min(SQUIRREL_MAX, Math.trunc(maximum)))
}

function item(mentalPractice: MentalPractice, answer: string): MathItem {
  return { layout: 'picture-math', mentalPractice, answer, hideItemNumber: true }
}

function calculationStats(value: number, step: number, kind: number, correct: boolean, rng: Rng): Statement {
  const lower = Math.floor(value / step) * step
  const upper = lower + step
  if (kind === 0) {
    return { text: `est plus ${correct ? 'petit' : 'grand'} que ${upper}.`, correct }
  }
  if (kind === 1) {
    return { text: `est plus ${correct && value !== lower ? 'grand' : 'petit'} que ${value === lower ? lower + Number(correct) : lower}.`, correct }
  }
  if (kind === 2) {
    const distance = int(rng, 1, 3) * (rng() < .5 ? 1 : -1)
    return { text: `est égal à ${correct ? value : value + distance}.`, correct }
  }
  if (kind === 3) {
    const leftDistance = value - lower
    if (leftDistance === step / 2) return { text: correct ? `est à égale distance de ${lower} et de ${upper}.` : `est plus proche de ${lower} que de ${upper}.`, correct }
    const closest = (leftDistance < step / 2) === correct ? lower : upper
    return { text: `est plus proche de ${closest} que de ${closest === lower ? upper : lower}.`, correct }
  }
  if (kind === 4) {
    const digit = value % 10
    return { text: `a ${correct ? digit : (digit + int(rng, 1, 9)) % 10} comme chiffre des unités.`, correct }
  }
  const digits = String(value).length
  return { text: `s’écrit avec ${correct ? digits : digits + 1} chiffres.`, correct }
}

function truthQuestions(type: string, count: number, difficulty: Difficulty, rng: Rng): MathItem[] {
  const sums = type === mentalTypes.sums
  const max = difficulty === 'facile' ? 100 : difficulty === 'avance' ? 2500 : 900
  const step = max === 100 ? 10 : 100
  const questionTypes = shuffle(rng, [0, 1, 2, 3, 4, 5])
  const truthValues = shuffle(rng, Array.from({ length: count }, (_, index) => index % 2 === 0))
  const used = new Set<string>()
  return Array.from({ length: count }, (_, index) => {
    let calculation: string
    let result: number
    do {
      const extra = sums && index % 4 === 3 ? int(rng, 10, step * 2) : 0
      const left = int(rng, 21, sums ? max - extra - 11 : max)
      const right = int(rng, 11, sums ? max - left - extra : left - 5)
      calculation = sums ? [left, right, ...(extra ? [extra] : [])].join(' + ') : `${left} − ${right}`
      result = sums ? left + right + extra : left - right
    } while (used.has(calculation))
    used.add(calculation)
    const kind = questionTypes[index % questionTypes.length]!
    const correct = truthValues[index]!
    const statements = sums
      ? [calculationStats(result, step, kind, correct, rng),
        calculationStats(result, step, questionTypes[(index + 2) % questionTypes.length]!, !correct, rng)]
      : [calculationStats(result, step, kind, correct, rng)]
    return item({ kind: 'truth', calculation, result, statements },
      statements.map(({ correct }) => correct ? 'Vrai' : 'Faux').join(' · '))
  })
}

function closestDifferences(count: number, decoyCount: number, difficulty: Difficulty, rng: Rng, group: number): MathItem[] {
  const unit = difficulty === 'facile' ? 10 : difficulty === 'avance' ? 500 : 100
  const pool = shuffle(rng, Array.from({ length: Math.max(9, count + decoyCount) }, (_, i) => (i + 1) * unit))
  const distractors = pool.slice(0, decoyCount)
  return pool.slice(decoyCount, count + decoyCount).map(target => {
    const actual = target + int(rng, -Math.floor(unit / 2) + 1, Math.floor(unit / 2) - 1)
    const subtract = int(rng, 4, unit * 3)
    return item({ kind: 'closest', calculation: `${actual + subtract} − ${subtract}`, target,
      distractor: distractors[0]!, distractors, unit, group }, String(target))
  })
}

function closestCalculations(type: string, count: number, decoyCount: number, rng: Rng, group: number, range?: NumberRange): MathItem[] {
  const unit = 10
  const divide = type === mentalTypes.closestQuotients
  const candidates = divide ? shuffle(rng, Array.from({ length: 149 }, (_, i) => i + 6).flatMap(total =>
    Array.from({ length: 11 }, (_, i) => ({ left: total * (i + 2), right: i + 2, total })))) : products(rng)
  const round = (value: number) => Math.round(value / unit) * unit
  const byTarget = new Map<number, Product>()
  for (const product of candidates) {
    const target = round(product.total)
    if (Math.abs(product.total - target) < unit / 2 && !byTarget.has(target) &&
        valuesInRange(range, [product.left, product.right], [product.total, target])) byTarget.set(target, product)
  }
  const options = shuffle(rng, [...byTarget])
  if (options.length < count + decoyCount) return [noWorksheetValues()]
  const distractors = options.slice(count, count + decoyCount).map(([target]) => target)
  return options.slice(0, count).map(([target, { left, right }]) =>
    item({ kind: 'closest', calculation: `${left} ${divide ? '÷' : '×'} ${right}`, target, distractor: distractors[0]!, distractors, unit, group }, String(target)))
}

export function closestResultGroups(items: readonly MathItem[]) {
  const groups = new Map<number, MathItem[]>()
  for (const entry of items) {
    if (entry.mentalPractice?.kind !== 'closest') continue
    const group = entry.mentalPractice.group ?? 0
    const choices = groups.get(group)
    if (choices) choices.push(entry)
    else groups.set(group, [entry])
  }
  return groups
}

export function closestResultItems(saved: MathItem[], generated: MathItem[], count: number, requestedDecoys?: number): MathItem[] {
  const previous = closestResultGroups(saved)
  const groups = closestResultGroups(generated)
  if (!groups.size) return generated.slice(0, 1)
  return [...groups].flatMap(([group, entries]) =>
    completeClosestGroup(previous.get(group) ?? [], entries, count, requestedDecoys))
}

function completeClosestGroup(saved: MathItem[], generated: MathItem[], count: number, requestedDecoys?: number): MathItem[] {
  const questionCount = closestQuestionCount(count)
  const items = saved.slice(0, questionCount)
  const targets = new Set(items.flatMap(({ mentalPractice }) => mentalPractice?.kind === 'closest' ? [mentalPractice.target] : []))
  for (const next of generated) {
    if (items.length >= questionCount) break
    const value = next.mentalPractice
    if (value?.kind !== 'closest' || targets.has(value.target)) continue
    targets.add(value.target)
    items.push(next)
  }
  const choices = items.flatMap(({ mentalPractice }) => mentalPractice?.kind === 'closest' ? [mentalPractice] : [])
  const first = choices[0]
  if (!first) return items
  const check = choices.map(({ calculation, target }) => {
    const [left, operator, right] = calculation.split(/\s([−×÷])\s/u)
    const a = Number(left?.replace(',', '.'))
    const b = Number(right?.replace(',', '.'))
    const actual = operator === '×' ? a * b : operator === '÷' ? a / b : a - b
    return { actual, distance: Math.abs(actual - target) }
  })
  const unit = first.unit || 10
  const size = closestDecoyCount(requestedDecoys)
  const distractors = [...new Set([...(first.distractors ?? [first.distractor]),
    ...generated.flatMap(({ mentalPractice }) => mentalPractice?.kind === 'closest' ? mentalPractice.distractors ?? [] : [])])]
    .filter(value => !targets.has(value) && check.every(({ actual, distance }) => Math.abs(actual - value) > distance))
    .slice(0, size)
  const last = Math.ceil(Math.max(0, ...targets, ...check.map(({ actual, distance }) => actual + distance)) / unit)
  for (let i = 1; distractors.length < size; i++) {
    const value = (last + i) * unit
    if (!distractors.includes(value)) distractors.push(value)
  }
  return items.map(entry => entry.mentalPractice?.kind === 'closest'
    ? { ...entry, mentalPractice: { ...entry.mentalPractice, distractor: distractors[0]!, distractors } } : entry)
}

function adjacent(cell: number, width: number, height: number): number[] {
  const column = cell % width
  const row = Math.floor(cell / width)
  return [column > 0 ? cell - 1 : -1, column + 1 < width ? cell + 1 : -1,
    row > 0 ? cell - width : -1, row + 1 < height ? cell + width : -1].filter(position => position >= 0)
}

function squirrelRoute(rng: Rng, width: number, height: number): number[] {
  const fromTop = rng() < .5
  const verticalStep = fromTop ? width : -width
  const steps = shuffle(rng, [...Array<number>(width - 1).fill(1), ...Array<number>(height - 1).fill(verticalStep)])
  const path = [fromTop ? 0 : (height - 1) * width]
  for (const step of steps) path.push(path.at(-1)! + step)
  return path
}

function growing(start: number, next: number, size: number): number[] {
  const sequence = [start, next]
  while (sequence.length < size) sequence.push(sequence.at(-1)! + sequence.at(-2)!)
  return sequence
}

export function squirrelDimensions(difficulty: Difficulty, maximum?: number, columns?: number, rows?: number) {
  const limit = squirrelLimit(difficulty, maximum)
  const sideBudget = growing(1, 2, 2 * SQUIRREL_MAX_SIDE - 1).filter(number => number < limit).length + 1
  const dimension = (value: number, max: number) => Math.max(SQUIRREL_MIN_SIDE, Math.min(max, Math.trunc(value)))
  const width = dimension(columns ?? (difficulty === 'avance' ? 7 : difficulty === 'facile' ? 4 : 5),
    Math.min(SQUIRREL_MAX_SIDE, sideBudget - SQUIRREL_MIN_SIDE))
  const height = dimension(rows ?? (difficulty === 'facile' ? 4 : 5), Math.min(SQUIRREL_MAX_SIDE, sideBudget - width))
  return {
    width, height,
    maxWidth: Math.min(SQUIRREL_MAX_SIDE, sideBudget - height),
    maxHeight: Math.min(SQUIRREL_MAX_SIDE, sideBudget - width),
  }
}

function squirrel(config: PageConfig, difficulty: Difficulty, rng: Rng): MathItem {
  const { width, height } = squirrelDimensions(difficulty, config.numberMax, config.squirrelColumns, config.squirrelRows)
  const maximum = squirrelLimit(difficulty, config.numberMax)
  const length = width + height - 1
  const startingValues: number[][] = []
  for (let first = 1; first <= 20; first++) {
    for (let second = first + 1; second <= 30; second++) {
      const sequence = growing(first, second, length)
      if (sequence.at(-1)! < maximum) startingValues.push(sequence)
    }
  }
  const sequence = pick(rng, startingValues)
  const path = squirrelRoute(rng, width, height)
  const routeNumbers = new Map(path.map((cell, index) => [cell, sequence[index]!]))
  const unused = Array.from({ length: Math.min(maximum, sequence.at(-1)! + 11) }, (_, i) => i + 1)
    .filter(value => !sequence.includes(value))
  // Les autres premiers sauts dépassent le nid. Ensuite, chaque somme a une seule case.
  const wrongStarts = new Set(adjacent(path[0]!, width, height).filter(cell => cell !== path[1]))
  const cells = Array.from({ length: width * height }, (_, index) =>
    String(routeNumbers.get(index) ?? (wrongStarts.has(index) ? maximum : pick(rng, unused))))
  return item({ kind: 'squirrel', trail: { width, cells, path } }, sequence.join(' → '))
}

export function isPondValue(value: number): boolean {
  return value < 50 || value > 100
}

function pond(difficulty: Difficulty, rng: Rng): MathItem {
  const width = 5
  const height = difficulty === 'facile' ? 6 : difficulty === 'avance' ? 9 : 8
  let column = int(rng, 0, width - 1)
  const path: number[] = []
  for (let row = height - 1; row >= 0; row--) {
    path.push(row * width + column)
    if (row === height - 1 || row === 0 || rng() < .42) continue
    const next = [column - 1, column + 1].filter(position => position >= 0 && position < width &&
      adjacent(row * width + position, width, height).filter(cell => path.includes(cell)).length === 1)
    if (next.length) {
      column = pick(rng, next)
      path.push(row * width + column)
    }
  }
  const approved = new Set(path)
  for (const cell of shuffle(rng, Array.from({ length: width * height }, (_, index) => index))) {
    const row = Math.floor(cell / width)
    if (row > 0 && row < height - 1 && adjacent(cell, width, height).filter(position => approved.has(position)).length === 1 && rng() < .45) {
      approved.add(cell)
    }
  }
  const results = Array.from({ length: width * height }, (_, index) => approved.has(index)
    ? rng() < .55 ? int(rng, 11, 49) : int(rng, 101, difficulty === 'avance' ? 199 : 150)
    : index % 13 === 0 ? 50 : index % 11 === 0 ? 100 : int(rng, 51, 99))
  const cells = results.map((value, index) => {
    if (index % 3 === 0) {
      const amount = int(rng, 8, 59)
      return `${value + amount} − ${amount}`
    }
    const left = int(rng, 5, value - 5)
    return `${left} + ${value - left}`
  })
  return item({ kind: 'pond', trail: { width, cells, path } }, path.map(cell => results[cell]!).join(' → '))
}

export function optimalTrips(weights: number[], limit: number): number[][] {
  const crates = weights.map((weight, index) => ({ weight, index })).sort((a, b) => b.weight - a.weight)
  const total = weights.reduce((sum, weight) => sum + weight, 0)
  for (let count = Math.ceil(total / limit); count <= weights.length; count++) {
    const loads = Array<number>(count).fill(0)
    const trips = Array.from({ length: count }, () => [] as number[])
    function place(index: number): boolean {
      if (index === crates.length) return true
      const { weight, index: crate } = crates[index]!
      const tried = new Set<number>()
      for (let trip = 0; trip < count; trip++) {
        const load = loads[trip]!
        if (load + weight > limit || tried.has(load)) continue
        tried.add(load)
        loads[trip] = load + weight
        trips[trip]!.push(crate)
        if (place(index + 1)) return true
        trips[trip]!.pop()
        loads[trip] = load
      }
      return false
    }
    if (place(0)) return trips
  }
  return weights.map((_, index) => [index])
}

export function moving(difficulty: Difficulty, rng: Rng): MathItem {
  const limit = difficulty === 'facile' ? 100 : difficulty === 'avance' ? 250 : 200
  const weights = Array.from({ length: 7 }, () => int(rng, Math.round(limit * .16), Math.round(limit * .5)))
  const trips = optimalTrips(weights, limit)
  const total = weights.reduce((sum, weight) => sum + weight, 0)
  return item({ kind: 'move', limit, weights, trips, total }, `Il faut au minimum ${trips.length} trajets.`)
}

const colorNames = ['bleu', 'rose', 'vert', 'orange']
function marbles(difficulty: Difficulty, rng: Rng, index: number): MathItem {
  const colors = colorNames.slice(0, difficulty === 'facile' ? 3 : 4).map((name, i) => ({
    name, groups: int(rng, 2, difficulty === 'avance' ? 7 : 5),
    size: int(rng, 3, difficulty === 'facile' ? 6 : 8), pattern: (index + i) % 3,
  }))
  return item({ kind: 'marbles', colors }, colors.map(({ name, groups, size }) => `${name} : ${groups} × ${size} = ${groups * size}`).join(' · '))
}

function products(rng: Rng): Product[] {
  return shuffle(rng, multiplicationTableProducts)
}

function productsWithDifferentResults(source: Product[], count: number): Product[] {
  const found = new Set<number>()
  return source.filter(({ total }) => {
    if (found.has(total)) return false
    found.add(total)
    return true
  }).slice(0, count)
}

function differentFactorPairs(products: readonly Product[]) {
  const pairs = new Set<number>()
  const first: Product[] = []
  const reversed: Product[] = []
  for (const product of products) {
    const pair = Math.min(product.left, product.right)
    if (pairs.has(pair)) reversed.push(product)
    else first.push(product)
    pairs.add(pair)
  }
  return { first, ordered: [...first, ...reversed] }
}

export function butterflyProductsForTotal(total: number) {
  const products = differentFactorPairs(multiplicationTableProducts.filter(product => product.total === total)).ordered
  return products.length ? products : [{ left: 1, right: total, total }]
}

export function butterflyFlowerProducts(flowers: Product[] | number[]): Product[] {
  const byResult = new Map<number, { products: Product[]; used: number }>()
  return flowers.map(flower => {
    if (typeof flower !== 'number') return flower
    const choices = byResult.get(flower) ?? { products: butterflyProductsForTotal(flower), used: 0 }
    byResult.set(flower, choices)
    return choices.products[choices.used++ % choices.products.length]!
  })
}

function butterflyFlowers(config: PageConfig, rng: Rng, range?: NumberRange): MathItem {
  const count = butterflyFlowerCount(config.butterflyFlowerCount)
  const decoys = butterflyDecoyCount(config.butterflyDecoyCount)
  const candidates = products(rng).filter(({ left, right, total }) => valuesInRange(range, [left, right], [total]))
  const byResult = new Map<number, Product[]>()
  for (const product of candidates) {
    const sameResult = byResult.get(product.total) ?? []
    sameResult.push(product)
    byResult.set(product.total, sameResult)
  }
  if (byResult.size < 4 + decoys) return noWorksheetValues()
  const perTarget = Math.ceil(count / 4)
  const ranked = [...byResult].map(([total, group]) => ({ total, ...differentFactorPairs(group) })).sort((a, b) =>
    Math.min(perTarget, b.ordered.length) - Math.min(perTarget, a.ordered.length) ||
    Math.min(perTarget, b.first.length) - Math.min(perTarget, a.first.length))
  const matching = ranked.slice(0, 4)
  const targets = matching.map(({ total }) => total)
  const correct = Array.from({ length: count }, (_, index) => {
    const { ordered } = matching[index % matching.length]!
    return ordered[Math.floor(index / matching.length) % ordered.length]!
  })
  const wrong = productsWithDifferentResults(candidates.filter(({ total }) => !targets.includes(total)), decoys)
  const flowers = shuffle(rng, [...correct, ...wrong])
  return item({ kind: 'butterflies', targets, flowers }, targets.join(' · '))
}

function ladybugLeaves(rng: Rng, range?: NumberRange): MathItem {
  const max = Math.min(10_000, Math.floor(range?.max ?? 144))
  const pools = new Map<number, { dividend: number; divisor: number }[]>()
  for (let divisor = Math.max(2, Math.ceil(range?.secondMin ?? 2)); divisor <= Math.min(12, range?.secondMax ?? 12); divisor++) {
    for (let dividend = Math.max(divisor, Math.ceil(range?.min ?? 4)); dividend <= max; dividend++) {
      if (!valuesInRange(range, [dividend, divisor], [Math.floor(dividend / divisor)])) continue
      const remainder = dividend % divisor
      const leaf = { dividend, divisor }
      const pool = pools.get(remainder)
      if (pool) pool.push(leaf)
      else pools.set(remainder, [leaf])
    }
  }
  const targets = shuffle(rng, [...pools.keys()].filter(remainder => pools.get(remainder)!.length >= Math.ceil(LADYBUG_LEAF_COUNT / 4))).slice(0, 4)
  if (targets.length < 4) return noWorksheetValues()
  const leaves = shuffle(rng, targets.flatMap((target, index) => shuffle(rng, pools.get(target)!)
    .slice(0, Math.floor((LADYBUG_LEAF_COUNT + 3 - index) / 4))))
  return item({ kind: 'ladybugs', targets, leaves }, leaves.map(({ dividend, divisor }) => dividend % divisor).join(' · '))
}

function filledTray(kind: 'pastries' | 'chocolates', difficulty: Difficulty, rng: Rng): MathItem {
  const rows = int(rng, 3, difficulty === 'facile' ? 4 : 7)
  const columns = int(rng, 4, difficulty === 'facile' ? 6 : 8)
  const visible = Array.from({ length: rows * columns }, (_, i) => i).filter(i => kind === 'pastries'
    ? i < columns || i % columns === 0 || rng() < .22
    : rng() < .65)
  return item({ kind, rows, columns, visible }, `${rows} × ${columns} = ${rows * columns}`)
}

export function mentalPracticeItems(config: PageConfig, difficulty: Difficulty, rng: Rng, range?: NumberRange): MathItem[] | undefined {
  const type = config.exerciseType
  if (!Object.values<string>(mentalTypes).includes(type)) return undefined
  if (type === mentalTypes.butterfly) return [butterflyFlowers(config, rng, range)]
  if (type === mentalTypes.ladybugs) return [ladybugLeaves(rng, range)]
  const count = type === mentalTypes.squirrel ? 1 : Math.max(1, Math.min(config.count, TRAIL_MAX_COUNT))
  if (type === mentalTypes.sums || type === mentalTypes.differences) return truthQuestions(type, count, difficulty, rng)
  if (isClosestResultPractice(type)) {
    const questions = closestQuestionCount(count)
    const decoys = closestDecoyCount(config.closestDecoyCount)
    return Array.from({ length: closestGroupCount(config.closestGroupCount, type) }, (_, group) =>
      isOrganisedCalculation(type)
        ? closestCalculations(type, questions, decoys, rng, group, range)
        : closestDifferences(questions, decoys, difficulty, rng, group)).flat()
  }
  const used = new Set<string>()
  return Array.from({ length: count }, (_, index) => {
    const make = () => {
      switch (type) {
        case mentalTypes.squirrel: return squirrel(config, difficulty, rng)
        case mentalTypes.pond: return pond(difficulty, rng)
        case mentalTypes.move: return moving(difficulty, rng)
        case mentalTypes.marbles: return marbles(difficulty, rng, index)
        default: return filledTray(type === mentalTypes.pastries ? 'pastries' : 'chocolates', difficulty, rng)
      }
    }
    let result = make()
    for (let retry = 0; retry < 30 && used.has(JSON.stringify(result.mentalPractice)); retry++) result = make()
    used.add(JSON.stringify(result.mentalPractice))
    return result
  })
}
