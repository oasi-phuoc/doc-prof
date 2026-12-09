import { inlineOp } from './column-arith'
import { MULTIPLICATION_TABLE_RANGE, noWorksheetValues, valuesInRange, type NumberRange } from './difficulty'
import { createRng, int, pick, shuffle, type Rng } from './rng'
import { SHEEP_PEN_SUBTRACTION, sheepPenItems } from './subtraction-objects'
import type { ArithOp, MathItem } from './types'

export const PICTURE_ADDITIONS = 'addition-images'
export const PICTURE_ADDITION_MAX_TOTAL = 10
export const BAG_ADD = 'addition-images-ii'
export const BAG_SUBTRACT = 'soustraction-images-ii'
export const BAG_MAX_START = 100
export const BAG_MAX_MOVED = 20
export const SUM_BUBBLES = 'addition-images-iii'
export const DEFAULT_BUBBLE_COUNT = 20
export const MAX_BUBBLE_COUNT = 24
export const DEFAULT_BUBBLE_TARGET = 10
export const MAX_BUBBLE_TARGET = 100
export const BUBBLE_CHARACTERS = [
  'bulles-jeune-adulte-boucles',
  'bulles-jeune-adulte-coupe-carree',
  'bulles-jeune-adulte-foulard',
  'bulles-jeune-adulte-tresses',
  'bulles-jeune-adulte-rousse',
  'bulles-jeune-adulte-blonde',
  'bulles-jeune-adulte-cheveux-longs',
  'bulles-jeune-adulte-torsades',
  'bulles-jeune-adulte-cheveux-courts',
  'bulles-jeune-adulte-chignon',
] as const
export const FISHING_ADDITION = 'addition-peche-aux-resultats'
export const FISHING_MULTIPLICATION = 'multiplication-relier-dizaines'
export const FISHING_DIVISION = 'division-grande-chasse'
export const isFishingPractice = (type: string) => type === FISHING_ADDITION || type === FISHING_MULTIPLICATION || type === FISHING_DIVISION
export const FISHING_COUNT = 10
export const MIN_FISHING_COUNT = 4
export const MAX_FISHING_COUNT = 20
export const FISHING_MAX_TOTAL = 100
export const NET_MAX_OPERAND = 99
export const HUNT_DIVIDEND_MAX = 144
export const HUNT_DIVISOR_MAX = 12
export const MAX_FISHING_DECOYS = 10
const DEFAULT_FISHING_DECOYS = 4
const DEFAULT_HUNT_DECOYS = 5
export const CALCULATION_CHAIN = 'soustraction-chaines-de-calcul'
export const SUBTRACTION_TARGETS = 'soustraction-tir-au-but'
export const DEFAULT_TARGET_COUNT = 10
export const MAX_TARGET_OPERAND = 124
const SHOOTER_COUNT = 10
export const MIN_CHAIN_LOOPS = 2
export const MAX_CHAIN_LOOPS = 12
const DEFAULT_CHAIN_LOOPS = 9
export const DICE_TOTALS = 'addition-completer-des'
export type DiceOutcome = 'wins' | 'loses'
export const MISSING_SIGNS = 'soustraction-signes-manquants'

export const MISSING_NUMBER_TYPES = {
  addition: 'addition-choisir-nombre',
  soustraction: 'soustraction-choisir-nombre',
  multiplication: 'multiplication-choisir-nombre',
  division: 'division-choisir-nombre',
} as const

/** Les anciennes fiches peuvent aussi contenir un autre objet. */
export type BagObject = 'bonbon' | 'bille' | 'pomme' | 'bouton'

const BAG_SWEETS = [
  '/lib/images/maths/collections/bonbon-individuel.webp',
  '/lib/images/maths/collections/macaron-individuel.webp',
  '/lib/images/maths/collections/morceau-de-chocolat.webp',
  ...['sucette', 'caramel', 'biscuit', 'meringue', 'madeleine', 'brownie', 'donut']
    .map(sweet => `/lib/images/vocabulaire/desserts/${sweet}.webp`),
]

export function bagSweets(start: number, count: number) {
  const rng = createRng(start)
  return [...shuffle(rng, BAG_SWEETS), ...shuffle(rng, BAG_SWEETS)].slice(0, count)
}

export function bubbleCount(value = DEFAULT_BUBBLE_COUNT) {
  return Number.isFinite(value) ? Math.max(1, Math.min(MAX_BUBBLE_COUNT, Math.trunc(value))) : DEFAULT_BUBBLE_COUNT
}

export function bubbleTarget(value = DEFAULT_BUBBLE_TARGET) {
  return Number.isFinite(value) ? Math.max(1, Math.min(MAX_BUBBLE_TARGET, Math.trunc(value))) : DEFAULT_BUBBLE_TARGET
}

export function subtractionTargetInstruction(target = DEFAULT_BUBBLE_TARGET, saved?: string) {
  const instruction = saved?.trim()
  if (!instruction || /^Entourez toutes les cibles qui donnent \d+\.$/.test(instruction) ||
    instruction === 'Effectuez les soustractions sur les cibles. Entourez celles qui donnent le résultat demandé.') {
    return `Entourez toutes les cibles qui donnent ${target}.`
  }
  const custom = instruction.replace(/\nLe résultat à trouver est \d+\.$/, '')
  return custom.match(/\d+/g)?.includes(String(target)) ? custom : `${custom}\nLe résultat à trouver est ${target}.`
}

export const isBagArithmetic = (type: string) => type === BAG_ADD || type === BAG_SUBTRACT
const choiceOperators: Readonly<Record<string, ArithOp>> = {
  [MISSING_NUMBER_TYPES.addition]: '+',
  [MISSING_NUMBER_TYPES.soustraction]: '−',
  [MISSING_NUMBER_TYPES.multiplication]: '×',
  [MISSING_NUMBER_TYPES.division]: '÷',
}

type MatchingOperation = '×' | '÷'

export type IllustratedArithmetic =
  | { kind: 'dice'; players: [number[], number[]]; blanks: number[] }
  | { kind: 'sheep-pen'; dogs: number; seed: number }
  | { kind: 'subtraction-targets'; differences: [number, number][]; target: number; player: number }
  | { kind: 'bubbles'; sums: [number, number][]; target?: number; character?: typeof BUBBLE_CHARACTERS[number] }
  | { kind: 'fishing'; sums: [number, number][]; totals: number[]; mirroredFish?: boolean[]; decoyCount?: number; operation?: MatchingOperation }
  | { kind: 'chain'; start: number; changes: number[] }
  | { kind: 'signs'; numbers: number[]; signs: string[] }
  | { kind: 'choice'; choices: number[] }

export function isIllustratedArithmetic(type: string) {
  return isBagArithmetic(type) || isFishingPractice(type) || Object.hasOwn(choiceOperators, type) ||
    [SUM_BUBBLES, DICE_TOTALS, CALCULATION_CHAIN, MISSING_SIGNS, SHEEP_PEN_SUBTRACTION, SUBTRACTION_TARGETS].includes(type)
}

export function subtractionTargetAnswer(differences: readonly [number, number][], target: number) {
  return differences.filter(([a, b]) => a - b === target).map(([a, b]) => `${a} − ${b}`).join(', ')
}

export function normalizeBagArithmetic(item: MathItem): MathItem {
  if ((item.op !== '+' && item.op !== '−') || item.a == null || item.b == null) return item
  const a = Math.max(1, Math.min(BAG_MAX_START, Math.trunc(item.a)))
  const maxMoved = item.op === '−' ? Math.min(a, BAG_MAX_MOVED) : BAG_MAX_MOVED
  const b = Math.max(1, Math.min(maxMoved, Math.trunc(item.b)))
  if (a === item.a && b === item.b && item.bagObject === 'bonbon') return item
  return { ...item, ...inlineOp(item.op, a, b, item.op === '+' ? a + b : a - b, item.missing), bagObject: 'bonbon' }
}

export function chainLoopCount(value = DEFAULT_CHAIN_LOOPS) {
  return Number.isFinite(value) ? Math.max(MIN_CHAIN_LOOPS, Math.min(MAX_CHAIN_LOOPS, Math.trunc(value))) : DEFAULT_CHAIN_LOOPS
}

export function calculationChainColumns(loops: number) {
  return Math.ceil(loops / Math.ceil(loops / 4))
}

function calculationChain(start: number, loops: number, rng: Rng, phase: number, savedChanges: readonly number[] = []) {
  let current = start
  const changes = Array.from({ length: loops - 1 }, (_, step) => {
    const subtract = current > 0 && (current >= 14 || (step + phase) % 3 !== 0)
    const change = savedChanges[step] ?? (subtract ? -int(rng, 1, Math.min(7, current)) : int(rng, 1, Math.min(7, 20 - current)))
    current += change
    return change
  })
  return { illustratedArithmetic: { kind: 'chain' as const, start, changes }, answer: String(current) }
}

export function resizeCalculationChain(item: MathItem, requestedLoops: number, rng: Rng, phase: number): MathItem {
  const chain = item.illustratedArithmetic
  const loops = chainLoopCount(requestedLoops)
  if (chain?.kind !== 'chain' || chain.changes.length === loops - 1) return item
  return { ...item, ...calculationChain(chain.start, loops, rng, phase, chain.changes) }
}

export function normalizeBubbles(item: MathItem, requestedCount?: number, generated?: IllustratedArithmetic): MathItem {
  const picture = item.illustratedArithmetic
  if (picture?.kind !== 'bubbles' || generated?.kind !== 'bubbles') return item
  const count = bubbleCount(requestedCount)
  if (picture.sums.length === count) return item
  const sums = picture.sums.slice(0, count)
  const used = new Set(sums.map(pair => pair.join('+')))
  for (const pair of generated.sums) {
    if (sums.length >= count) break
    if (!used.has(pair.join('+'))) sums.push(pair)
  }
  const target = bubbleTarget(picture.target ?? generated.target)
  if (!sums.some(([a, b]) => a + b === target)) {
    const match = generated.sums.find(([a, b]) => a + b === target)
    if (match) sums[sums.length - 1] = match
  }
  const answer = sums.filter(([a, b]) => a + b === target).map(([a, b]) => `${a} + ${b}`).join(', ')
  return { ...item, answer, illustratedArithmetic: { ...picture, sums, target } }
}

export function fishingRodCount(value = FISHING_COUNT) {
  return Number.isFinite(value) ? Math.max(MIN_FISHING_COUNT, Math.min(MAX_FISHING_COUNT, Math.trunc(value))) : FISHING_COUNT
}

export function fishingOrientations(rng: Rng, count = FISHING_COUNT) {
  return shuffle(rng, Array.from({ length: count }, (_, index) => index < count / 2))
}

export function fishingDecoyCount(value?: number, hunting = false) {
  const fallback = hunting ? DEFAULT_HUNT_DECOYS : DEFAULT_FISHING_DECOYS
  return value != null && Number.isFinite(value) ? Math.max(0, Math.min(MAX_FISHING_DECOYS, Math.trunc(value))) : fallback
}

export function fishingInstruction(requestedDecoys?: number, operation?: MatchingOperation) {
  if (operation === '÷') {
    const instruction = 'Calculez chaque division.\nReliez chaque calcul à l’animal qui porte le résultat.'
    return fishingDecoyCount(requestedDecoys, true) ? `${instruction}\nCertains animaux ne correspondent à aucun calcul.` : instruction
  }
  if (operation === '×') {
    const instruction = 'Calculez chaque multiplication. Reliez chaque filet à l’oiseau qui porte le résultat.'
    return fishingDecoyCount(requestedDecoys, true) ? `${instruction} Certains oiseaux ne correspondent à aucun filet.` : instruction
  }
  const instruction = 'Calcule chaque addition. Relie la canne au poisson qui porte le résultat.'
  return fishingDecoyCount(requestedDecoys) ? `${instruction} Certains poissons ne correspondent à aucune canne.` : instruction
}

export function fishingDecoys(totals: readonly number[], rng: Rng, requestedDecoys?: number, multiplication = false): number[] {
  const count = fishingDecoyCount(requestedDecoys, multiplication)
  if (count === 0) return []
  const used = new Set(totals)
  const step = multiplication ? 10 : 1
  const maximum = multiplication ? Math.max(...totals) + 10 * MAX_FISHING_DECOYS : Math.max(FISHING_MAX_TOTAL, ...totals)
  const unused = Array.from({ length: Math.floor(maximum / step) + 1 }, (_, value) => value * step).filter(value => !used.has(value))
  const nearby = unused.filter(value => totals.some(total => Math.abs(total - value) <= 2 * step))
  const close = new Set(nearby)
  return [...shuffle(rng, nearby), ...shuffle(rng, unused.filter(value => !close.has(value)))].slice(0, count)
}

export function matchingArithmeticTotal(a: number, b: number, operation?: MatchingOperation) {
  return operation === '×' ? a * b : operation === '÷' ? a / b : a + b
}

export function matchingArithmeticAnswer(pairs: readonly [number, number][], operation?: MatchingOperation) {
  return pairs.map(([a, b]) => `${a} ${operation ?? '+'} ${b} = ${matchingArithmeticTotal(a, b, operation)}`).join(', ')
}

export function normalizeFishingPractice(item: MathItem, requestedDecoys?: number, requestedRods?: number,
  generated?: MathItem['illustratedArithmetic']): MathItem {
  const fishing = item.illustratedArithmetic
  if (fishing?.kind !== 'fishing') return item
  const operation = fishing.operation
  const decoyCount = fishingDecoyCount(requestedDecoys ?? fishing.decoyCount, operation != null)
  const count = fishingRodCount(requestedRods)
  if (fishing.sums.length === count && fishing.totals.length === count) {
    return decoyCount === fishing.decoyCount ? item : { ...item, illustratedArithmetic: { ...fishing, decoyCount } }
  }
  const sumsByTotal = new Map<number, [number, number]>()
  const extraSums = generated?.kind === 'fishing' ? generated.sums : []
  for (const pair of [...fishing.sums, ...extraSums]) {
    const total = matchingArithmeticTotal(...pair, operation)
    if (!sumsByTotal.has(total)) sumsByTotal.set(total, pair)
  }
  for (let total = 0; !operation && sumsByTotal.size < count; total++) {
    if (!sumsByTotal.has(total)) sumsByTotal.set(total, [0, total])
  }
  const sums = [...sumsByTotal.values()].slice(0, count)
  if (operation === '÷' && sums.length < count) return noWorksheetValues()
  const possible = new Set(sums.map(([a, b]) => matchingArithmeticTotal(a, b, operation)))
  const totals = [...fishing.totals.filter(total => possible.delete(total)), ...possible]
  return { ...item, illustratedArithmetic: { ...fishing, sums, totals, decoyCount },
    answer: matchingArithmeticAnswer(sums, operation) }
}

export function bagArithmeticItems(type: string, count: number, rng: Rng): MathItem[] {
  const subtract = type === BAG_SUBTRACT
  const pairs = Array.from({ length: BAG_MAX_START }, (_, index) => index + 1)
    .flatMap(a => Array.from({ length: subtract ? Math.min(a, BAG_MAX_MOVED) : BAG_MAX_MOVED },
      (_, index) => [a, index + 1] as const))
  return shuffle(rng, pairs).slice(0, count).map(([a, b]) => ({
    ...inlineOp(subtract ? '−' : '+', a, b, subtract ? a - b : a + b),
    bagObject: 'bonbon',
  }))
}

const SIGN_ROWS = [
  [[3, 4, 7], ['+', '=']], [[6, 1, 5], ['−', '=']],
  [[4, 0, 4], ['+', '=']], [[4, 1, 3], ['−', '=']],
  [[3, 2, 4, 9], ['+', '+', '=']], [[6, 1, 1, 8], ['+', '+', '=']],
  [[8, 2, 10], ['+', '=']], [[9, 2, 7], ['−', '=']],
  [[2, 8, 6], ['=', '−']], [[7, 4, 3], ['=', '+']],
  [[14, 5, 4, 5], ['−', '−', '=']], [[7, 3, 2, 6], ['−', '+', '=']],
  [[10, 6, 4], ['=', '+']], [[5, 2, 7], ['+', '=']],
  [[7, 3, 4], ['−', '=']], [[12, 7, 5], ['=', '+']],
  [[8, 5, 2, 11], ['+', '−', '=']], [[6, 2, 3, 5], ['+', '−', '=']],
  [[11, 2, 13], ['+', '=']], [[6, 3, 9], ['+', '=']],
  [[15, 5, 10], ['−', '=']], [[16, 7, 9], ['=', '+']],
  [[12, 4, 2, 6], ['−', '−', '=']], [[7, 6, 3, 10], ['+', '−', '=']],
  [[5, 8, 3], ['=', '−']],
] satisfies [number[], string[]][]

export function illustratedArithmeticItems(type: string, count: number, rng: Rng, diceOutcome: DiceOutcome = 'wins',
  requestedBubbles?: number, requestedTarget?: number, requestedRods?: number, requestedLoops?: number,
  range?: NumberRange): MathItem[] | undefined {
  if (isBagArithmetic(type)) return bagArithmeticItems(type, count, rng)
  const op = choiceOperators[type]
  if (op) {
    const factorMax = op === '×' ? MULTIPLICATION_TABLE_RANGE.max : 10
    const pairs = op === '+' ? Array.from({ length: 11 }, (_, a) => [a, 10 - a] as const)
      : Array.from({ length: factorMax }, (_, a) => Array.from({ length: factorMax }, (_, b) => [a + 1, b + 1] as const)).flat()
    const eligible = range && (op === '×' || op === '÷') ? pairs.filter(([a, b]) => op === '×'
      ? valuesInRange(range, [a, b], [a * b]) : valuesInRange(range, [a * b, b], [a])) : pairs
    if (eligible.length === 0) return [noWorksheetValues()]
    const selected = shuffle(rng, eligible).slice(0, count)
    if (op === '+' && count > selected.length) {
      const more = [8, 9].flatMap(total => Array.from({ length: total + 1 }, (_, a) => [a, total - a] as const))
      selected.push(...shuffle(rng, more).slice(0, count - selected.length))
    }
    if (range && (op === '×' || op === '÷')) {
      const initial = selected.length
      for (let i = initial; i < count; i++) selected.push(selected[i % initial]!)
    }
    return selected.map(([a, b]) => {
      const [left, missing, result] = op === '+' ? [a, b, a + b] : op === '−'
        ? [a + b, b, a] : op === '×' ? [a, b, a * b] : [a * b, b, a]
      const offset = missing - int(rng, 0, 3)
      const first = op === '×' ? Math.max(1, Math.min(factorMax - 3, offset)) : Math.max(op === '+' ? 0 : 1, offset)
      return {
        ...inlineOp(op, left, missing, result, 'b'),
        illustratedArithmetic: { kind: 'choice', choices: Array.from({ length: 4 }, (_, i) => first + i) },
      }
    })
  }
  if (type === SHEEP_PEN_SUBTRACTION) return sheepPenItems(rng, count)
  if (type === SUBTRACTION_TARGETS) {
    const target = bubbleTarget(requestedTarget)
    const targetCount = bubbleCount(requestedBubbles ?? DEFAULT_TARGET_COUNT)
    const calculations = (result: number) => Array.from({ length: 25 }, (_, b): [number, number] => [result + b, b])
    const right = shuffle(rng, calculations(target)).slice(0, Math.ceil(targetCount / 3))
    const alternatives = [target - 3, target - 2, target - 1, target + 1, target + 2, target + 3]
      .filter(result => result >= 0 && result <= MAX_BUBBLE_TARGET)
    const wrong = shuffle(rng, alternatives.flatMap(calculations)).slice(0, targetCount - right.length)
    const differences = shuffle(rng, [...right, ...wrong])
    return [{ layout: 'text', hideItemNumber: true, answer: subtractionTargetAnswer(differences, target),
      illustratedArithmetic: { kind: 'subtraction-targets', differences, target, player: int(rng, 0, SHOOTER_COUNT - 1) } }]
  }
  if (type === DICE_TOTALS) {
    const masks = [[3], [0, 4], [1, 5], [0, 1, 3, 5], [1, 4, 5], [0, 3, 4, 5]]
    const pool = Array.from({ length: 216 }, (_, i) => [1 + i % 6, 1 + Math.floor(i / 6) % 6, 1 + Math.floor(i / 36)])
    const total = (roll: number[]) => roll.reduce((sum, die) => sum + die, 0)
    return Array.from({ length: count }, (_, index) => {
      const tina = pool[int(rng, 0, pool.length - 1)]!
      const possible = pool.filter(ali => diceOutcome === 'wins' ? total(tina) > total(ali) : total(tina) < total(ali))
      const first = possible.length ? tina : [3, 3, 3]
      const partners = possible.length ? possible : pool.filter(ali => diceOutcome === 'wins' ? total(ali) < 9 : total(ali) > 9)
      const ali = partners[int(rng, 0, partners.length - 1)]!
      const blanks = masks[index % masks.length]!
      return {
        layout: 'text', illustratedArithmetic: { kind: 'dice', players: [first, ali], blanks },
        answer: blanks.map(i => [...first, ...ali][i]).join(' · '),
      }
    })
  }
  if (type === MISSING_SIGNS) return shuffle(rng, SIGN_ROWS).slice(0, count).map(([numbers, signs]) => ({
    layout: 'text', answer: signs.join(' '), illustratedArithmetic: { kind: 'signs', numbers, signs },
  }))
  if (type === SUM_BUBBLES) {
    const target = bubbleTarget(requestedTarget)
    const good = Array.from({ length: target + 1 }, (_, a) => [a, target - a] as [number, number])
    const maxOperand = Math.max(DEFAULT_BUBBLE_TARGET, target)
    const minSum = Math.max(0, target - 4)
    const maxSum = Math.max(6, target + 4)
    const other = Array.from({ length: maxOperand + 1 }, (_, a) => {
      const low = Math.max(0, minSum - a)
      const high = Math.min(maxOperand, maxSum - a)
      return Array.from({ length: high - low + 1 }, (_, i) => [a, low + i] as [number, number])
    }).flat().filter(([a, b]) => a + b !== target)
    const total = bubbleCount(requestedBubbles)
    const correctCount = Math.min(good.length, total >= DEFAULT_BUBBLE_COUNT ? 11 : Math.ceil(total / 2))
    const correct = shuffle(rng, good).slice(0, correctCount)
    const sums = shuffle(rng, [...correct, ...shuffle(rng, other).slice(0, total - correctCount)])
    return [{
      layout: 'text', illustratedArithmetic: { kind: 'bubbles', sums, target, character: pick(rng, BUBBLE_CHARACTERS) },
      answer: correct.map(([a, b]) => `${a} + ${b}`).join(', '),
    }]
  }
  if (isFishingPractice(type)) {
    const rods = fishingRodCount(requestedRods)
    return Array.from({ length: count }, () => {
      if (type === FISHING_DIVISION) {
        const divisors = range ? HUNT_DIVIDEND_MAX : HUNT_DIVISOR_MAX
        const candidates = Array.from({ length: divisors }, (_, i) => i + 1).flatMap(b =>
          Array.from({ length: Math.floor(HUNT_DIVIDEND_MAX / b) }, (_, i): [number, number] => [b * (i + 1), b]))
          .filter(([a, b]) => range ? valuesInRange(range, [a, b], [a / b]) : a >= 4 && b >= 2)
        const pairs = new Map(shuffle(rng, candidates).map(([a, b]) => [a / b, [a, b] as [number, number]]))
        if (pairs.size < rods) return noWorksheetValues()
        const sums = [...pairs.values()].slice(0, rods)
        const totals = shuffle(rng, sums.map(([a, b]) => a / b))
        return { layout: 'text', illustratedArithmetic: { kind: 'fishing', operation: '÷', sums, totals,
          mirroredFish: fishingOrientations(rng, rods), decoyCount: DEFAULT_HUNT_DECOYS },
          answer: matchingArithmeticAnswer(sums, '÷') }
      }
      if (type === FISHING_MULTIPLICATION) {
        const independent = range?.secondMin !== undefined || range?.secondMax !== undefined
        const candidates = shuffle(rng, Array.from({ length: 9 }, (_, i) => (i + 1) * 10)
          .flatMap(tens => Array.from({ length: range ? NET_MAX_OPERAND - 1 : 11 }, (_, i): [number, number] => [tens, i + 2]))
          .flatMap(([a, b]): [number, number][] => independent && a !== b ? [[a, b], [b, a]] : [[a, b]])
          .filter(([a, b]) => valuesInRange(range, [a, b], [a * b])))
        const distinct = new Map(candidates.map(pair => [pair[0] * pair[1], pair]))
        if (distinct.size < rods) return noWorksheetValues()
        const sums = [...distinct.values()].slice(0, rods)
          .map(([a, b]): [number, number] => independent || rng() < .5 ? [a, b] : [b, a])
        const totals = shuffle(rng, sums.map(([a, b]) => a * b))
        return { layout: 'text', illustratedArithmetic: { kind: 'fishing', operation: '×', sums, totals, mirroredFish: fishingOrientations(rng, rods), decoyCount: 5 },
          answer: matchingArithmeticAnswer(sums, '×') }
      }
      const min = Math.max(0, Math.ceil(range?.min ?? 0))
      const max = Math.min(FISHING_MAX_TOTAL, Math.floor(range?.max ?? Infinity))
      const limit = Math.min(FISHING_MAX_TOTAL, 2 * max, Math.floor(range?.resultMax ?? Infinity))
      const options = Array.from({ length: Math.max(0, limit - 2 * min + 1) }, (_, i) => i + 2 * min)
      if (options.length < rods) return noWorksheetValues()
      const totals = shuffle(rng, options).slice(0, rods)
      const sums = shuffle(rng, totals.map((total): [number, number] => {
        const a = int(rng, Math.max(min, total - max), Math.min(max, total - min))
        return [a, total - a]
      }))
      return { layout: 'text', illustratedArithmetic: { kind: 'fishing', sums, totals, mirroredFish: fishingOrientations(rng, rods) },
        answer: sums.map(([a, b]) => `${a} + ${b} = ${a + b}`).join(', ') }
    })
  }
  if (type === CALCULATION_CHAIN) {
    return Array.from({ length: count }, (_, index) => ({
      layout: 'text', ...calculationChain(int(rng, 3, 12), chainLoopCount(requestedLoops), rng, index),
    }))
  }
}
