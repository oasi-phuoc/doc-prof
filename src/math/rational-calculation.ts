import { gcd } from './column-arith'

export type Rational = { n: number; d: number }

export function rational(n: number, d = 1): Rational {
  if (d === 0) throw new RangeError('Division par zéro')
  const divisor = gcd(Math.abs(n), Math.abs(d)) || 1
  return { n: Math.sign(d) * n / divisor, d: Math.abs(d) / divisor }
}

export const addRationals = (a: Rational, b: Rational) => rational(a.n * b.d + b.n * a.d, a.d * b.d)
export const subtractRationals = (a: Rational, b: Rational) => addRationals(a, { ...b, n: -b.n })
export const multiplyRationals = (a: Rational, b: Rational) => rational(a.n * b.n, a.d * b.d)
export const divideRationals = (a: Rational, b: Rational) => rational(a.n * b.d, a.d * b.n)
export const compareRationals = (a: Rational, b: Rational) => Math.sign(a.n * b.d - b.n * a.d)
export const writeRational = ({ n, d }: Rational) => d === 1 ? String(n) : `${n}/${d}`
export const raiseRational = ({ n, d }: Rational, exponent: number) => exponent < 0
  ? rational(d ** -exponent, n ** -exponent) : rational(n ** exponent, d ** exponent)

const digits = '⁰¹²³⁴⁵⁶⁷⁸⁹'
export const exponentText = (exponent: number) => String(exponent).replace(/[-\d]/g, sign => sign === '-' ? '⁻' : digits[Number(sign)])
