import type { Difficulty, MathItem } from './types'
import type { Rng } from './rng'
import { int, shuffle } from './rng'

export type { Difficulty }

export type NumberRange = {
  min: number
  max: number
  decimals: boolean
  minPlaces?: number
  places?: number
  secondMinPlaces?: number
  secondPlaces?: number
  secondMin?: number
  secondMax?: number
  resultMax?: number
}

export const MULTIPLICATION_TABLE_RANGE = { min: 1, max: 12, decimals: false, resultMax: 144 } as const
export const isTableMultiplication = (type: string) => type === 'multiplication-ligne' || type === 'multiplication-trou'
const tableFactors = Array.from({ length: MULTIPLICATION_TABLE_RANGE.max }, (_, i) => i + 1)
export const multiplicationTableProducts = tableFactors.flatMap(left =>
  tableFactors.map(right => ({ left, right, total: left * right })))

export const MAX_FREE_DECIMAL_PLACES = 3

export const noWorksheetValues = (): MathItem => ({ layout: 'text',
  prompt: 'Aucun calcul ne correspond à ces valeurs. Élargissez la plage dans les paramètres de l’exercice.', answer: '', noPoints: true, hideItemNumber: true })

export function valuesInRange(range: NumberRange | undefined, operands: readonly number[], results: readonly number[]): boolean {
  return !range || operands.every((value, index) => index === 1 && operands.length === 2
    ? value >= (range.secondMin ?? range.min) && value <= (range.secondMax ?? range.max)
    : value >= range.min && value <= range.max) &&
    (range.resultMax == null || results.every(value => value <= range.resultMax!))
}

export function freeDecimalPlaces(value: number | undefined): number {
  return value != null && Number.isFinite(value)
    ? Math.min(MAX_FREE_DECIMAL_PLACES, Math.max(0, Math.trunc(value)))
    : 1
}

export function numberRangeFrom(config: {
  numberLibre?: boolean
  numberMin?: number
  numberMax?: number
  numberDecimals?: boolean
  numberDecimalPlaces?: number
  numberSecondDecimalPlaces?: number
}): NumberRange | undefined {
  if (!config.numberLibre) return undefined
  let min = Number(config.numberMin)
  let max = Number(config.numberMax)
  if (!Number.isFinite(min)) min = 1
  if (!Number.isFinite(max)) max = 100
  if (max < min) {
    const swap = min
    min = max
    max = swap
  }
  return {
    min,
    max,
    decimals: !!config.numberDecimals,
    places: freeDecimalPlaces(config.numberDecimalPlaces),
    secondPlaces: freeDecimalPlaces(config.numberSecondDecimalPlaces),
  }
}

export function roundToPlaces(n: number, places: number): number {
  const factor = 10 ** Math.max(0, places)
  return Math.round(n * factor) / factor
}

/** Tire deux opérandes sur leurs grilles entières, avec 0 ≤ a − b ≤ maximum. */
export function boundedDifference(rng: Rng, [minA, maxA, stepA]: readonly [number, number, number],
  [minB, maxB, stepB]: readonly [number, number, number], maximum: number): [number, number] | undefined {
  const sample = (min: number, max: number, step: number) => {
    const first = Math.ceil(min / step)
    const last = Math.floor(max / step)
    return last < first ? undefined : int(rng, first, last) * step
  }
  if (stepA <= stepB) {
    const b = sample(Math.max(minB, minA - maximum), Math.min(maxB, maxA), stepB)
    if (b === undefined) return
    const a = sample(Math.max(minA, b), Math.min(maxA, b + maximum), stepA)
    return a === undefined ? undefined : [a, b]
  }
  const a = sample(Math.max(minA, minB), Math.min(maxA, maxB + maximum), stepA)
  if (a === undefined) return
  const b = sample(Math.max(minB, a - maximum), Math.min(maxB, a), stepB)
  return b === undefined ? undefined : [a, b]
}

export function distinctRangeValues(rng: Rng, count: number, min: number, max: number, places = 0): number[] {
  const scale = 10 ** places
  const first = Math.ceil(min * scale - 1e-9)
  const last = Math.floor(max * scale + 1e-9)
  const size = Math.max(0, Math.min(count, last - first + 1))
  const chosen = new Set<number>()
  for (let i = 0; i < size; i++) {
    const end = last - size + i + 1
    const value = int(rng, first, end)
    chosen.add(chosen.has(value) ? end : value)
  }
  return shuffle(rng, [...chosen]).map(value => value / scale)
}

/** Nombre dans [min, max] avec exactement `places` chiffres après la virgule (0 = entier). */
export function pickWithPlaces(rng: Rng, min: number, max: number, places: number): number {
  const p = Math.max(0, places)
  const factor = 10 ** p
  const lo = Math.ceil(min * factor - 1e-9)
  const hi = Math.floor(max * factor + 1e-9)
  if (hi < lo) return roundToPlaces(min, p)
  if (p === 0) return int(rng, lo, hi)
  // Dernier chiffre non nul → exactement `p` décimales (évite 14,0 ou 1,50).
  for (let attempt = 0; attempt < 40; attempt++) {
    const scaled = int(rng, lo, hi)
    if (scaled % 10 !== 0) return scaled / factor
  }
  return (lo % 10 === 0 && lo < hi ? lo + 1 : lo) / factor
}

export function pickInRange(rng: Rng, range: NumberRange): number {
  if (range.decimals) {
    const places = range.places ?? 1
    const scale = 10 ** places
    const min = Math.ceil(range.min * scale - 1e-9)
    const max = Math.floor(range.max * scale + 1e-9)
    if (max >= min) {
      const sampled = int(rng, min, max)
      if (places === 0 || sampled % 10 !== 0) return sampled / scale
      if (sampled < max) return (sampled + 1) / scale
      if (sampled > min) return (sampled - 1) / scale
    }
    return roundToPlaces(range.min, places)
  }
  const lo = Math.ceil(range.min)
  const hi = Math.floor(range.max)
  if (hi < lo) return range.min
  return int(rng, lo, hi)
}

/** Places pour +/− : 0–3 chacun, au moins un des deux > 0. */
function pickAddSubPlaces(rng: Rng): [number, number] {
  let pa = int(rng, 0, 3)
  let pb = int(rng, 0, 3)
  if (pa === 0 && pb === 0) {
    if (rng() < 0.5) pa = int(rng, 1, 3)
    else pb = int(rng, 1, 3)
  }
  return [pa, pb]
}

export const DIFFICULTY_OPTIONS: Array<{ value: Difficulty; label: string }> = [
  { value: 'facile', label: 'Facile' },
  { value: 'moyen', label: 'Moyen' },
  { value: 'avance', label: 'Avancé' },
]

export function upperBound(difficulty: Difficulty, range?: NumberRange): number {
  if (range) return range.max
  return calcBound(difficulty)
}

/** Borne supérieure pour les opérandes des calculs simples (+ −). */
export function calcBound(difficulty: Difficulty): number {
  if (difficulty === 'facile') return 100
  if (difficulty === 'moyen') return 1000
  return 10_000
}

/** Bornes pour les calculs posés en colonnes. */
export function columnBounds(difficulty: Difficulty): { min: number; max: number } {
  if (difficulty === 'facile') return { min: 10, max: 99 }
  if (difficulty === 'moyen') return { min: 100, max: 999 }
  return { min: 1000, max: 9999 }
}

export function mulBound(difficulty: Difficulty): number {
  if (difficulty === 'facile') return 10
  if (difficulty === 'moyen') return 12
  return 25
}

export function divQuotientBound(difficulty: Difficulty): { qMax: number; dMax: number } {
  if (difficulty === 'facile') return { qMax: 12, dMax: 9 }
  if (difficulty === 'moyen') return { qMax: 50, dMax: 12 }
  return { qMax: 200, dMax: 25 }
}

export function nombreBound(difficulty: Difficulty): number {
  return calcBound(difficulty)
}

export function pairAdd(
  rng: Rng,
  difficulty: Difficulty,
  range?: NumberRange,
): { a: number; b: number; result: number } {
  if (range) {
    if (range.decimals) return columnAddPair(rng, difficulty, range)
    const a = pickInRange(rng, range)
    const b = pickInRange(rng, range)
    return { a, b, result: a + b }
  }
  const max = calcBound(difficulty)
  const a = int(rng, 1, max - 1)
  const b = int(rng, 1, max - a)
  return { a, b, result: a + b }
}

/** Deux nombres de l’intervalle dont la différence est positive. */
function positiveSubPair(rng: Rng, min: number, max: number): { a: number; b: number; result: number } {
  const lo = Math.ceil(min)
  const hi = Math.floor(max)
  if (!Number.isFinite(lo) || !Number.isFinite(hi) || hi < lo) return { a: 1, b: 0, result: 1 }
  if (hi === lo) return { a: hi, b: hi, result: 0 }
  for (let attempt = 0; attempt < 24; attempt++) {
    const x = int(rng, lo, hi)
    const y = int(rng, lo, hi)
    const a = Math.max(x, y)
    const b = Math.min(x, y)
    if (a > b) return { a, b, result: a - b }
  }
  return { a: hi, b: lo, result: hi - lo }
}

export function pairSub(
  rng: Rng,
  difficulty: Difficulty,
  range?: NumberRange,
): { a: number; b: number; result: number } {
  if (range) {
    if (range.decimals) return columnSubPair(rng, difficulty, range)
    return positiveSubPair(rng, range.min, range.max)
  }
  const max = calcBound(difficulty)
  const a = int(rng, 2, max)
  const b = int(rng, 1, a - 1)
  return { a, b, result: a - b }
}

export function pairMul(
  rng: Rng,
  difficulty: Difficulty,
  range?: NumberRange,
): { a: number; b: number; result: number } {
  if (range) {
    if (range.decimals) {
      const pa = int(rng, 1, 2)
      const a = pickWithPlaces(rng, Math.max(range.min, 0.1), range.max, pa)
      const b = pickWithPlaces(rng, Math.max(range.min, 0.1), range.max, 1)
      return { a, b, result: roundToPlaces(a * b, pa + 1) }
    }
    const a = Math.max(1, pickInRange(rng, range))
    const b = Math.max(1, pickInRange(rng, range))
    return { a, b, result: a * b }
  }
  const max = mulBound(difficulty)
  const b = int(rng, 2, difficulty === 'avance' ? max : Math.min(max, 12))
  const a = int(rng, 2, Math.floor(calcBound(difficulty) / b))
  return { a, b, result: a * b }
}

export function pairDiv(
  rng: Rng,
  difficulty: Difficulty,
  range?: NumberRange,
): { a: number; b: number; result: number } {
  if (range) {
    if (range.decimals) return columnDivPair(rng, range)
    return intDivInRange(rng, range, 12)
  }
  const { qMax, dMax } = divQuotientBound(difficulty)
  const b = int(rng, 2, dMax)
  const result = int(rng, 2, Math.min(qMax, Math.floor(calcBound(difficulty) / b)))
  return { a: result * b, b, result }
}

export function columnAddPair(
  rng: Rng,
  difficulty: Difficulty,
  range?: NumberRange,
): { a: number; b: number; result: number } {
  if (range) {
    if (range.decimals) {
      const [pa, pb] = range.places === undefined ? pickAddSubPlaces(rng) : [range.places, range.secondPlaces ?? range.places]
      const a = pickWithPlaces(rng, range.min, range.max, pa)
      const b = pickWithPlaces(rng, range.min, range.max, pb)
      const places = Math.max(pa, pb)
      return { a, b, result: roundToPlaces(a + b, places) }
    }
    const lo = Math.max(1, Math.ceil(range.min))
    const hi = Math.max(lo, Math.floor(range.max))
    const a = int(rng, lo, hi)
    const b = int(rng, lo, hi)
    return { a, b, result: a + b }
  }
  const { min, max } = columnBounds(difficulty)
  const limit = calcBound(difficulty)
  const a = int(rng, min, Math.min(max, limit - min))
  const b = int(rng, min, Math.min(max, limit - a))
  return { a, b, result: a + b }
}

export function columnSubPair(
  rng: Rng,
  difficulty: Difficulty,
  range?: NumberRange,
): { a: number; b: number; result: number } {
  if (range) {
    if (range.decimals) {
      if (range.places !== undefined) {
        const pa = range.places
        const pb = range.secondPlaces ?? pa
        const precision = Math.max(pa, pb)
        const scale = 10 ** precision
        const pair = boundedDifference(rng,
          [Math.ceil(range.min * scale - 1e-9), Math.floor(range.max * scale + 1e-9), 10 ** (precision - pa)],
          [Math.ceil(range.min * scale - 1e-9), Math.floor(range.max * scale + 1e-9), 10 ** (precision - pb)],
          Math.floor((range.resultMax ?? range.max) * scale))
        if (pair) return { a: pair[0] / scale, b: pair[1] / scale, result: (pair[0] - pair[1]) / scale }
      }
      const [pa, pb] = pickAddSubPlaces(rng)
      let a = pickWithPlaces(rng, range.min, range.max, pa)
      let b = pickWithPlaces(rng, range.min, range.max, pb)
      if (b > a) {
        const t = a
        a = b
        b = t
      }
      if (b >= a) {
        const step = 10 ** -Math.max(pa, pb, 1)
        b = roundToPlaces(Math.max(range.min, a - step), Math.max(pb, 1))
        if (b >= a) b = roundToPlaces(Math.max(range.min, a - step), Math.max(pa, pb, 1))
      }
      const places = Math.max(pa, pb, 1)
      const result = roundToPlaces(a - b, places)
      if (result < 0) return { a: b, b: a, result: roundToPlaces(b - a, places) }
      return { a, b, result }
    }
    const lo = Math.max(1, Math.ceil(range.min))
    const hi = Math.max(lo + 1, Math.floor(range.max))
    let a = int(rng, lo, hi)
    let b = int(rng, lo, hi)
    if (b >= a) {
      const t = a
      a = Math.max(a, b)
      b = Math.min(t, b)
      if (b >= a) b = Math.max(lo, a - 1)
    }
    if (a - b < 0) return { a: b, b: a, result: b - a }
    return { a, b, result: a - b }
  }
  const { min, max } = columnBounds(difficulty)
  let a = int(rng, min, max)
  let b = int(rng, min, max)
  if (b >= a) {
    const t = a
    a = Math.max(a, b)
    b = Math.min(t, b)
    if (b >= a) b = Math.max(1, a - 1)
  }
  return { a, b, result: a - b }
}

/**
 * Multiplication en colonnes.
 * Avec décimales : les deux facteurs sont décimaux ;
 * le 2ᵉ est toujours dans [1,1 ; 9,9] à 1 décimale ;
 * le 1ᵉ a 1, 2 ou 3 décimales.
 */
export function columnMulPair(
  rng: Rng,
  difficulty: Difficulty,
  range?: NumberRange,
): { a: number; b: number; result: number } {
  if (range) {
    if (range.decimals) {
      const placesA = int(rng, 1, 3)
      const aMin = Math.max(range.min, 10 ** -placesA)
      const a = pickWithPlaces(rng, aMin, range.max, placesA)
      const b = pickWithPlaces(rng, 1.1, 9.9, 1)
      return { a, b, result: roundToPlaces(a * b, placesA + 1) }
    }
    const a = Math.max(1, pickInRange(rng, range))
    const bMax = Math.min(9, Math.max(2, Math.floor(range.max)))
    const b = int(rng, 2, Math.max(2, bMax))
    return { a, b, result: a * b }
  }
  const b = int(rng, 2, 9)
  const a = int(rng, 10, Math.floor(calcBound(difficulty) / b))
  return { a, b, result: a * b }
}

/**
 * Dividende à exactement `places` décimales, diviseur entier, quotient exact
 * (dividende mis à l’échelle divisible par le diviseur).
 */
function decimalDivExact(
  rng: Rng,
  min: number,
  max: number,
  bMax = 9,
): { a: number; b: number; result: number } {
  const places = int(rng, 1, 3)
  const factor = 10 ** places
  const bHi = Math.min(9, Math.max(2, Math.floor(bMax)))
  const lo = Math.max(1, Math.ceil(min * factor - 1e-9))
  const hi = Math.max(lo, Math.floor(max * factor + 1e-9))

  for (let attempt = 0; attempt < 60; attempt++) {
    const b = int(rng, 2, bHi)
    const minMult = Math.ceil(lo / b)
    const maxMult = Math.floor(hi / b)
    if (maxMult < minMult) continue
    const mult = int(rng, minMult, maxMult)
    const scaled = mult * b
    // Dernier chiffre non nul → exactement `places` décimales sur le dividende.
    if (scaled < lo || scaled > hi || scaled % 10 === 0) continue
    const a = scaled / factor
    const result = mult / factor
    return { a, b, result }
  }

  // Repli déterministe : construire un dividende exact.
  const b = int(rng, 2, bHi)
  const placesF = places
  const factorF = 10 ** placesF
  let mult = Math.max(1, Math.round(((min + max) / 2) * factorF / b))
  let scaled = mult * b
  if (scaled % 10 === 0) {
    mult += 1
    scaled = mult * b
    if (scaled % 10 === 0) {
      mult += 1
      scaled = mult * b
    }
  }
  const a = scaled / factorF
  return { a, b, result: mult / factorF }
}

/**
 * Division en colonnes pour valeurs libres.
 * Avec décimales : diviseur entier ; dividende à 1, 2 ou 3 décimales (exact).
 * Sans : quotient entier exact (reste 0) dans la plage.
 */
export function columnDivPair(
  rng: Rng,
  range: NumberRange,
): { a: number; b: number; result: number } {
  if (range.decimals) {
    return decimalDivExact(rng, range.min, range.max, Math.min(9, range.max))
  }
  return intDivInRange(rng, range, 9)
}

/** Division entière exacte : le dividende reste dans la plage libre ; diviseur 2…bMax. */
function intDivInRange(
  rng: Rng,
  range: NumberRange,
  bMax: number,
): { a: number; b: number; result: number } {
  const lo = Math.max(2, Math.ceil(range.min))
  const hi = Math.max(lo, Math.floor(range.max))
  const bHi = Math.max(2, Math.min(bMax, Math.floor(hi / 2)))
  for (let attempt = 0; attempt < 40; attempt++) {
    const b = int(rng, 2, bHi)
    const qMin = Math.max(1, Math.ceil(lo / b))
    const qMax = Math.floor(hi / b)
    if (qMax < qMin) continue
    const result = int(rng, qMin, qMax)
    return { a: result * b, b, result }
  }
  const b = 2
  const result = Math.max(1, Math.floor(hi / b))
  return { a: result * b, b, result }
}

/** Tirage +/− décimal hors valeurs libres (thème Décimaux). */
export function decimalAddPair(
  rng: Rng,
  maxInt = 40,
): { a: number; b: number; result: number } {
  const [pa, pb] = pickAddSubPlaces(rng)
  const a = pickWithPlaces(rng, 10 ** -Math.max(pa, 1), maxInt, pa)
  const b = pickWithPlaces(rng, 10 ** -Math.max(pb, 1), maxInt, pb)
  const places = Math.max(pa, pb)
  return { a, b, result: roundToPlaces(a + b, places) }
}

export function decimalSubPair(
  rng: Rng,
  maxInt = 40,
): { a: number; b: number; result: number } {
  const [pa, pb] = pickAddSubPlaces(rng)
  let a = pickWithPlaces(rng, 10 ** -Math.max(pa, 1), maxInt, pa)
  let b = pickWithPlaces(rng, 10 ** -Math.max(pb, 1), maxInt, pb)
  if (b > a) {
    const t = a
    a = b
    b = t
  }
  if (b >= a) {
    const step = 10 ** -Math.max(pa, pb, 1)
    b = roundToPlaces(Math.max(step, a - step), Math.max(pb, 1))
  }
  const places = Math.max(pa, pb, 1)
  const result = roundToPlaces(a - b, places)
  if (result < 0) return { a: b, b: a, result: roundToPlaces(b - a, places) }
  return { a, b, result }
}

/** × décimal : a à 1–3 décimales, b ∈ [1,1 ; 9,9] à 1 décimale. */
export function decimalMulPair(
  rng: Rng,
  maxInt = 20,
): { a: number; b: number; result: number } {
  const placesA = int(rng, 1, 3)
  const a = pickWithPlaces(rng, 10 ** -placesA, maxInt, placesA)
  const b = pickWithPlaces(rng, 1.1, 9.9, 1)
  return { a, b, result: roundToPlaces(a * b, placesA + 1) }
}

/** ÷ décimal : diviseur entier, dividende à 1–3 décimales (exact). */
export function decimalDivPair(
  rng: Rng,
  maxDividend = 40,
): { a: number; b: number; result: number } {
  return decimalDivExact(rng, 10 ** -3, maxDividend, 9)
}
