import { fmt } from './column-arith'
import { int, shuffle, type Rng } from './rng'
import type { MathItem } from './types'

const number = (n: number) => fmt(n).replace('-', '−')
const appended = (text: string, n: number, suffix = '') =>
  n === 0 ? text : `${text} ${n < 0 ? '−' : '+'} ${Math.abs(n) === 1 && suffix ? '' : number(Math.abs(n))}${suffix}`
const square = (shift: number) => shift === 0 ? 'x²' : `(${appended('x', -shift)})²`
const scaled = (coefficient: number, term: string) => coefficient === 1 ? term : `${number(coefficient)} × ${term}`
const polynomial = (a: number, b: number, c: number, shift = 0) =>
  appended(appended(scaled(a, square(shift)), b + 2 * a * shift, 'x'), c - a * shift ** 2)
const factor = (r: number) => r === 0 ? 'x' : `(${appended('x', -r)})`

type Values = { a: number; b: number; c: number }
type Affine = { text: string; slope: number; offset: number }
type AffineForm = (v: Values) => Affine
const opposite: readonly AffineForm[] = [
  () => ({ text: '0', slope: 0, offset: 0 }),
  ({ a }) => ({ text: String(a), slope: 0, offset: a }),
  () => ({ text: 'x', slope: 1, offset: 0 }),
  ({ a }) => ({ text: `${a}x`, slope: a, offset: 0 }),
  ({ a }) => ({ text: `−${a}x`, slope: -a, offset: 0 }),
  ({ a, b }) => ({ text: `${a}x + ${b}`, slope: a, offset: b }),
  ({ a, b }) => ({ text: `${a}x − ${b}`, slope: a, offset: -b }),
  ({ a, b }) => ({ text: `${a} − ${b}x`, slope: -b, offset: a }),
  ({ a, b }) => ({ text: `${a}(x + ${b})`, slope: a, offset: a * b }),
  ({ a, b }) => ({ text: `${a}(x − ${b})`, slope: a, offset: -a * b }),
  ({ a, b }) => ({ text: `${a}(${b} − x)`, slope: -a, offset: a * b }),
  ({ a, b, c }) => ({ text: `${a} − (${b}x + ${c})`, slope: -b, offset: a - c }),
  ({ a, b, c }) => ({ text: `${a}(${b}x + ${c})`, slope: a * b, offset: a * c }),
  ({ a, b, c }) => ({ text: `${a} + ${b}(x − ${c})`, slope: b, offset: a - b * c }),
  ({ a, b, c }) => ({ text: `${a} − ${b}(x + ${c})`, slope: -b, offset: a - b * c }),
  ({ a, b, c }) => ({ text: `${a}x + ${b}(x + ${c})`, slope: a + b, offset: b * c }),
  ({ a, b, c }) => ({ text: `${a}x − ${b}(x − ${c})`, slope: a - b, offset: b * c }),
  ({ a, b, c }) => ({ text: `${a}(x + ${b}) − ${c}x`, slope: a - c, offset: a * b }),
  ({ a, b, c }) => ({ text: `${a}(x + ${b}) + ${c}(x − ${b})`, slope: a + c, offset: (a - c) * b }),
  ({ a, b, c }) => ({ text: `${a}[${b} − (x − ${c})]`, slope: -a, offset: a * (b + c) }),
  ({ a, b, c }) => ({ text: `(${a}x + ${a * b}) ÷ ${a} + ${c}`, slope: 1, offset: b + c }),
  ({ a, b }) => ({ text: `(${a * b} − ${a}x) ÷ ${a}`, slope: -1, offset: b }),
  ({ a, b, c }) => ({ text: `(${a * b}x + ${a * c}) ÷ ${a}`, slope: b, offset: c }),
  ({ a, b, c }) => ({ text: `(${a * b}x − ${a * c}) ÷ ${a}`, slope: b, offset: -c }),
] as const

const leftForms = [
  (a: number, b: number, c: number) => polynomial(a, b, c),
  (a: number, b: number, c: number, v: Values) => polynomial(a, b, c, v.b),
  (a: number, b: number, c: number, v: Values) => `${v.a}(${polynomial(a, b, c)})`,
  (a: number, b: number, c: number, v: Values) => `[(${polynomial(a, b + v.a, c + v.a * v.b)}) − ${v.a}(x + ${v.b})]`,
  (a: number, b: number, c: number, v: Values) => `(${polynomial(a, b, c, -v.c)}) ÷ ${v.a}`,
] as const

const expandedShapes = leftForms.flatMap((left, index) => opposite.map(right => ({ left, index, right })))

function answerItem(prompt: string, roots: number[], steps: string[]): MathItem {
  const sorted = [...new Set(roots)].sort((a, b) => a - b)
  const answer = sorted.length ? `S = {${sorted.map(number).join(' ; ')}}` : 'S = ∅'
  return { layout: 'algebra', prompt, answer, development: [...new Set([...steps, answer])] }
}

export function expandedQuadraticItems(count: number, rng: Rng, viete: boolean): MathItem[] {
  const order = shuffle(rng, expandedShapes)
  return Array.from({ length: count }, (_, i) => {
    const a = int(rng, 2, 4), b = int(rng, 2, 6), c = int(rng, 2, 7)
    const root = int(rng, -8, 8)
    const other = (i % 4 === 0 ? root : root + int(rng, 1, 7) * (rng() < .5 ? -1 : 1))
    const values = { a, b, c }
    const { left, index, right } = order[i % order.length]!
    const rhs = right(values)
    const scale = index === 2 || index === 4 ? a : 1
    const leading = viete ? 1 : c
    const sum = root + other, product = root * other
    const k = index === 2 ? 1 : scale
    const m = index === 2 ? scale : 1
    // In the multiplication case the right-hand form is scaled as well.
    const rhsText = index === 2 ? `${m}(${rhs.text})` : rhs.text
    const prompt = `${left(k * leading, k * (rhs.slope - leading * sum), k * (rhs.offset + leading * product), values)} = ${rhsText}`
    const normalized = `${polynomial(1, -sum, product)} = 0`
    const reasoning = viete ? `Somme = ${number(sum)} ; produit = ${number(product)}` : `${factor(root)} × ${factor(other)} = 0`
    return answerItem(prompt, [root, other], [normalized, reasoning])
  })
}
