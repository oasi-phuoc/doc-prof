import { calcBound, noWorksheetValues, pickInRange, type NumberRange } from './difficulty'
import { int, pick, shuffle, type Rng } from './rng'
import type { Difficulty, MathItem } from './types'

const LENGTH = ['mm', 'cm', 'dm', 'm', 'dam', 'hm', 'km']
const AREA = ['mm²', 'cm²', 'dm²', 'm²', 'dam²', 'hm²', 'km²']
const VOLUME = ['mm³', 'cm³', 'dm³', 'm³', 'dam³', 'hm³', 'km³']
const CAPACITY = ['mL', 'cL', 'dL', 'L']
const MASS = ['mg', 'g', 'kg']
const TIME = ['s', 'min', 'h']

function fmt(n: number): string {
  const r = Math.round(n * 1_000_000) / 1_000_000
  return String(r).replace('.', ',')
}

function item(value: number, from: string, to: string, answer: number, toUnit: string): MathItem {
  return {
    layout: 'inline',
    prompt: `${fmt(value)} ${from} =`,
    convert: { value: fmt(value), from, to },
    answer: `${fmt(answer)} ${toUnit}`,
  }
}

function stepFactor(kind: 'length' | 'area' | 'volume' | 'capacity' | 'mass' | 'time'): number {
  if (kind === 'area') return 100
  if (kind === 'volume' || kind === 'mass') return 1000
  if (kind === 'time') return 60
  return 10
}

function conversionValue(rng: Rng, difficulty: Difficulty, factor: number, towardSmaller: boolean, decimal: boolean) {
  const max = calcBound(difficulty) / (towardSmaller ? factor : 1)
  const scale = max < 2 ? 1000 : decimal ? 10 : 1
  const upper = Math.floor(max * scale)
  const slot = int(rng, Math.max(1, Math.floor(upper / 10)), upper)
  return decimal && scale > 1 && slot % scale === 0 ? (slot - 1) / scale : slot / scale
}

function convert(
  rng: Rng,
  difficulty: Difficulty,
  units: string[],
  factor: number,
  range?: NumberRange,
): MathItem {
  if (range) {
    if (range.resultMax !== undefined) return rangedConversions(rng, 1, units, factor, range)[0]!
    const fromIdx = int(rng, 0, units.length - 1)
    const neighbors = [fromIdx - 1, fromIdx + 1].filter((n) => n >= 0 && n < units.length)
    const toIdx = pick(rng, neighbors)
    const value = pickInRange(rng, range)
    const answer = toIdx < fromIdx ? value * factor : value / factor
    return item(value, units[fromIdx]!, units[toIdx]!, answer, units[toIdx]!)
  }
  if (difficulty === 'facile') {
    const fromIdx = int(rng, 1, units.length - 1)
    const toIdx = fromIdx - 1
    const value = conversionValue(rng, difficulty, factor, true, false)
    return item(value, units[fromIdx]!, units[toIdx]!, value * factor, units[toIdx]!)
  }
  if (difficulty === 'moyen') {
    const fromIdx = int(rng, 0, units.length - 2)
    const toIdx = fromIdx + 1
    const value = conversionValue(rng, difficulty, factor, false, false)
    return item(value, units[fromIdx]!, units[toIdx]!, value / factor, units[toIdx]!)
  }
  const fromIdx = int(rng, 0, units.length - 1)
  const neighbors = [fromIdx - 1, fromIdx + 1].filter((n) => n >= 0 && n < units.length)
  const toIdx = pick(rng, neighbors)
  const towardSmaller = toIdx < fromIdx
  const value = conversionValue(rng, difficulty, factor, towardSmaller, true)
  const answer = towardSmaller ? value * factor : value / factor
  return item(value, units[fromIdx]!, units[toIdx]!, answer, units[toIdx]!)
}

/** Paires adjacentes dirigées (ex. mm→cm, cm→mm) — jamais deux fois la même. */
function adjacentDirectedPairs(units: string[]): Array<[number, number]> {
  const pairs: Array<[number, number]> = []
  for (let i = 0; i < units.length; i++) {
    if (i > 0) pairs.push([i, i - 1])
    if (i < units.length - 1) pairs.push([i, i + 1])
  }
  return pairs
}

function rangedConversions(rng: Rng, count: number, units: string[], factor: number, range: NumberRange): MathItem[] {
  const slots = 10 ** (range.decimals ? range.places ?? 1 : 0)
  const ceiling = Math.floor(range.resultMax! * 1_000_000 + 1e-9) / 1_000_000
  const maxFor = (multiply: boolean) => Math.min(range.max, multiply ? ceiling / factor : ceiling * factor)
  const first = Math.ceil(range.min * slots - 1e-9)
  const pairs = shuffle(rng, adjacentDirectedPairs(units).filter(([from, to]) =>
    first <= Math.floor(maxFor(to < from) * slots + 1e-9)))
  if (!pairs.length) return [noWorksheetValues()]
  return Array.from({ length: count }, (_, i) => {
    const [from, to] = pairs[i % pairs.length]!
    const multiply = to < from
    const value = pickInRange(rng, { ...range, max: maxFor(multiply) })
    return item(value, units[from]!, units[to]!, multiply ? value * factor : value / factor, units[to]!)
  })
}

/**
 * Lot de conversions de longueur :
 * - chaque couple d’unités (from→to) est unique dans le lot ;
 * - les deux dernières questions (5 et 6 si count ≥ 5) sont en décimal.
 */
export function generateLengthConversionBatch(rng: Rng, count: number, range?: NumberRange, difficulty: Difficulty = 'moyen'): MathItem[] {
  const n = Math.max(1, count)
  const factor = stepFactor('length')
  if (range?.resultMax !== undefined) return rangedConversions(rng, n, LENGTH, factor, range)
  const pairs = shuffle(rng, adjacentDirectedPairs(LENGTH))
  const chosen = pairs.slice(0, Math.min(n, pairs.length))
  while (chosen.length < n) {
    // Repli très rare : ajouter une paire non encore utilisée si le pool est insuffisant.
    const extra = adjacentDirectedPairs(LENGTH).find(
      ([a, b]) => !chosen.some(([x, y]) => x === a && y === b),
    )
    if (!extra) break
    chosen.push(extra)
  }

  return chosen.map(([fromIdx, toIdx], index) => {
    const from = LENGTH[fromIdx]!
    const to = LENGTH[toIdx]!
    const towardSmaller = toIdx < fromIdx
    const decimal = index >= n - 2 && n >= 5
    const value = range ? pickInRange(rng, range) : conversionValue(rng, difficulty, factor, towardSmaller, decimal)
    const answer = towardSmaller ? value * factor : value / factor
    return item(value, from, to, answer, to)
  })
}

export function tryGenerateConversion(
  typeId: string,
  rng: Rng,
  difficulty: Difficulty,
  range?: NumberRange,
): MathItem | null {
  switch (typeId) {
    case 'conversions-longueur':
      return convert(rng, difficulty, LENGTH, stepFactor('length'), range)
    case 'conversions-aire':
      return convert(rng, difficulty, AREA, stepFactor('area'), range)
    case 'conversions-volume':
      return convert(rng, difficulty, VOLUME, stepFactor('volume'), range)
    case 'conversions-capacite':
      return convert(rng, difficulty, CAPACITY, stepFactor('capacity'), range)
    case 'conversions-masse':
      return convert(rng, difficulty, MASS, stepFactor('mass'), range)
    case 'conversions-temps':
      return convert(rng, difficulty, TIME, stepFactor('time'), range)
    default:
      return null
  }
}
