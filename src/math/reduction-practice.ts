import { freeDecimalPlaces, noWorksheetValues, pickInRange, type NumberRange } from './difficulty'
import { formatCalculationDecimal } from './priority-calculation'
import { addRationals as add, divideRationals as divide, multiplyRationals as multiply, raiseRational, rational, subtractRationals as subtract, type Rational } from './rational-calculation'
import { shuffle, type Rng } from './rng'
import type { MathItem } from './types'

export const REDUCTION_EXERCISE = 'expressions-reduire'
export const reductionVariants = {
  mixte: 'Opérations mixtes',
  sommes: 'Additions et soustractions',
  quotients: 'Multiplications et divisions',
  puissances: 'Puissances et racines',
} as const
export const reductionVariant = (variant?: string): keyof typeof reductionVariants =>
  variant === 'sommes' || variant === 'quotients' ? variant : variant === 'puissances' || variant === 'racines' ? 'puissances' : 'mixte'

type Term = readonly [coefficient: Rational, literal: string]
type Form = (numbers: readonly [Rational, Rational, Rational, Rational]) => { prompt: string; terms: Term[] }

function coefficientText(value: Rational) {
  return formatCalculationDecimal(value).replace('-', '−')
}

function term(value: Rational, literal: string) {
  if (!literal) return coefficientText(value)
  if (value.n === value.d) return literal
  if (value.n === -value.d) return `−${literal}`
  const coefficient = coefficientText(value)
  return `${coefficient.includes('/') ? `(${coefficient})` : coefficient}${literal}`
}

function writeTerms(terms: readonly Term[]): string {
  return terms.filter(([coefficient]) => coefficient.n !== 0).map(([coefficient, literal], index) => (
    index === 0 ? term(coefficient, literal)
      : `${coefficient.n < 0 ? '−' : '+'} ${term({ ...coefficient, n: Math.abs(coefficient.n) }, literal)}`
  )).join(' ') || '0'
}

const sums: readonly Form[] = [
  ([a, b, c, d]) => ({ prompt: `${term(a, 'x²')} + ${term(b, 'x')} − ${term(c, 'x²')} + ${term(d, 'x')}`, terms: [[subtract(a, c), 'x²'], [add(b, d), 'x']] }),
  ([a, b, c, d]) => ({ prompt: `${term(a, 'x')} + ${term(b, '')} − (${term(c, 'x')} − ${term(d, '')})`, terms: [[subtract(a, c), 'x'], [add(b, d), '']] }),
  ([a, b, c, d]) => ({ prompt: `−(${term(a, 'x²')} − ${term(b, 'x')} + ${term(c, '')}) + ${term(d, 'x')}`, terms: [[subtract(rational(0), a), 'x²'], [add(b, d), 'x'], [subtract(rational(0), c), '']] }),
  ([a, b, c, d]) => ({ prompt: `${term(a, 'xy')} + ${term(b, 'x²')} − ${term(c, 'xy')} + ${term(d, 'x²')}`, terms: [[add(b, d), 'x²'], [subtract(a, c), 'xy']] }),
  ([a, b, c, d]) => ({ prompt: `${term(a, 'x³')} − [${term(b, 'x³')} − (${term(c, 'x')} + ${term(d, '')})]`, terms: [[subtract(a, b), 'x³'], [c, 'x'], [d, '']] }),
]

const products: readonly Form[] = [
  ([a, b]) => ({ prompt: `${term(a, 'x²y')} × (${term(subtract(rational(0), b), 'xy²')})`, terms: [[subtract(rational(0), multiply(a, b)), 'x³y³']] }),
  ([a, b, c]) => ({ prompt: `${term(a, 'x³')} ÷ ${term(b, '')} × ${term(c, 'x')}`, terms: [[multiply(divide(a, b), c), 'x⁴']] }),
  ([a, b]) => ({ prompt: `(${term(a, 'x³')}) ÷ (${term(b, 'x')}), avec x ≠ 0`, terms: [[divide(a, b), 'x²']] }),
  ([a, b, c]) => ({ prompt: `${term(a, 'x')} × ${term(b, 'y')} ÷ ${term(c, '')}`, terms: [[divide(multiply(a, b), c), 'xy']] }),
  ([a, b]) => ({ prompt: `(${term(a, 'x²y')}) ÷ (${term(b, 'x²')}), avec x ≠ 0`, terms: [[divide(a, b), 'y']] }),
]

const powers: readonly Form[] = [
  ([a, b]) => ({ prompt: `${term(a, 'x')} × √8 + ${term(b, 'x')} × √18`, terms: [[add(multiply(rational(2), a), multiply(rational(3), b)), 'x√2']] }),
  ([a, b]) => ({ prompt: `(${term(a, 'x²')})² + ${term(b, 'x⁴')}`, terms: [[add(raiseRational(a, 2), b), 'x⁴']] }),
  ([a, b]) => ({ prompt: `${term(a, 'x²')} × √9 − ${term(b, 'x²')}`, terms: [[subtract(multiply(rational(3), a), b), 'x²']] }),
  ([a, b]) => ({ prompt: `${term(a, 'x')} × √3 × ${term(b, 'x')} × √12`, terms: [[multiply(rational(6), multiply(a, b)), 'x²']] }),
  ([a, b]) => ({ prompt: `${term(a, 'x²')} × x³ − ${term(b, 'x⁵')}`, terms: [[subtract(a, b), 'x⁵']] }),
]

const mixed: readonly Form[] = [
  ([a, b, c, d]) => ({ prompt: `${term(a, 'x²')} + ${term(b, 'x')} × x − √9 × ${term(c, 'x²')} + ${term(d, 'x')}`, terms: [[subtract(add(a, b), multiply(rational(3), c)), 'x²'], [d, 'x']] }),
  ([a, b, c, d]) => ({ prompt: `(${term(a, 'x')})² − ${term(b, 'x²')} + ${term(c, 'x')} ÷ ${term(d, '')}`, terms: [[subtract(raiseRational(a, 2), b), 'x²'], [divide(c, d), 'x']] }),
  ([a, b, c, d]) => ({ prompt: `${term(a, 'x')} × √4 − (${term(b, 'x')} + ${term(c, '')}) + ${term(d, '')}`, terms: [[subtract(multiply(rational(2), a), b), 'x'], [subtract(d, c), '']] }),
]

export function reductionItems(count: number, rng: Rng, variant?: string,
  range: NumberRange = { min: 1, max: 20, decimals: false }): MathItem[] {
  const selected = reductionVariant(variant)
  const order = selected === 'mixte'
    ? [...shuffle(rng, [shuffle(rng, sums)[0]!, shuffle(rng, products)[0]!, shuffle(rng, mixed)[0]!]),
      ...shuffle(rng, [...sums, ...products, ...powers, ...mixed])]
    : shuffle(rng, selected === 'sommes' ? sums : selected === 'quotients' ? products : powers)
  const places = range.decimals ? freeDecimalPlaces(range.places) : 0
  const scale = 10 ** places
  const positiveRange = { ...range, min: Math.max(range.min, 1 / scale) }
  if (positiveRange.min > range.max) return [noWorksheetValues()]
  const draw = () => rational(Math.round(pickInRange(rng, positiveRange) * scale), scale)
  return Array.from({ length: count }, (_, index) => {
    const { prompt, terms } = order[index % order.length]!([draw(), draw(), draw(), draw()])
    return { layout: 'algebra', prompt, answer: writeTerms(terms), algebraAnswerBelow: true }
  })
}
