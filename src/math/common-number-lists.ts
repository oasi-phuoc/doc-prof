import { gcd, lcm } from './column-arith'
import { noWorksheetValues, type NumberRange } from './difficulty'
import { shuffle, type Rng } from './rng'
import type { MathItem } from './types'

export const COMMON_NUMBER_LISTS = 'multiples-listes-communes'
export const COMMON_NUMBER_EQUATION = /^(PGDC|PPMC)\s*(\(.+\))\s*=\s*$/u
export const COMMON_NUMBER_MAX = 100
export const COMMON_MULTIPLE_MAX_BOXES = 12
export type CommonNumberListKind = 'multiples' | 'diviseurs'

export function positiveDivisors(number: number): number[] {
  const small: number[] = []
  const large: number[] = []
  for (let factor = 1; factor * factor <= number; factor++) {
    if (number % factor !== 0) continue
    small.push(factor)
    if (factor * factor !== number) large.push(number / factor)
  }
  return [...small, ...large.reverse()]
}

export function multipleBoxCount(a: number, b: number): number {
  return Math.max(4, Math.max(a, b) / gcd(a, b))
}

export function commonNumberRows(kind: CommonNumberListKind, a: number, b: number): [number[], number[]] {
  if (kind === 'diviseurs') return [positiveDivisors(a), positiveDivisors(b)]
  const count = multipleBoxCount(a, b)
  const multiples = (number: number) => Array.from({ length: count }, (_, index) => number * (index + 1))
  return [multiples(a), multiples(b)]
}

export function commonNumberListItem(kind: CommonNumberListKind, a: number, b: number): MathItem {
  const answer = kind === 'diviseurs' ? gcd(a, b) : lcm(a, b)
  return { layout: 'text', a, b, answer: String(answer), commonNumberLists: kind }
}

export function commonNumberListItems(variant: string | undefined, count: number, rng: Rng, range?: NumberRange): MathItem[] {
  const kind = variant === 'diviseurs' ? 'diviseurs' : 'multiples'
  const min = Math.max(1, Math.ceil(range?.min ?? 2))
  const max = Math.min(COMMON_NUMBER_MAX, Math.floor(range?.max ?? (kind === 'diviseurs' ? 36 : 16)))
  const boxes = range ? COMMON_MULTIPLE_MAX_BOXES : 6
  const resultMax = range ? range.resultMax ?? Infinity : 100
  const pairs: [number, number][] = []
  for (let a = min; a <= max; a++) {
    for (let b = min === max ? a : a + 1; b <= max; b++) {
      const commonDivisor = gcd(a, b)
      const result = kind === 'diviseurs' ? commonDivisor : a * (b / commonDivisor)
      if (result > resultMax || kind === 'multiples' && b / commonDivisor > boxes) continue
      pairs.push([a, b])
    }
  }
  if (!pairs.length) return [noWorksheetValues()]
  const ordered = shuffle(rng, pairs)
  return Array.from({ length: count }, (_, index) => {
    const [a, b] = ordered[index % ordered.length]!
    return commonNumberListItem(kind, a, b)
  })
}

export function recognizeMultipleItem(multiple: number, divisor: number, variant?: string): MathItem {
  const prompt = variant === 'diviseurs'
    ? `${divisor} est un diviseur de ${multiple}.`
    : `${multiple} est un multiple de ${divisor}.`
  return { layout: 'select', prompt, options: ['Vrai', 'Faux'], answer: multiple % divisor === 0 ? 'Vrai' : 'Faux' }
}
