import { fmt } from './column-arith'
import { addRationals, divideRationals, exponentText, multiplyRationals, raiseRational, rational, subtractRationals, writeRational, type Rational } from './rational-calculation'
import { int, shuffle, type Rng } from './rng'
import type { Difficulty, ExerciseType, MathItem } from './types'

export const FRACTION_PRIORITIES = 'fractions-priorites-operatoires'
export const fractionPrioritiesVariants = { '1': 'Série 1', '2': 'Série 2', '3': 'Série 3', '4': 'Série 4' } as const
export const fractionPrioritiesType: ExerciseType = {
  id: FRACTION_PRIORITIES, topic: 'fractions', label: 'Priorité des opérations',
  description: 'Calculez avec des fractions, des parenthèses et parfois des puissances.',
  instruction: 'Calculez dans le bon ordre. Écrivez le résultat sous forme de fraction irréductible ou d’entier.',
  visual: 'texte', preferredCount: 10, maxCount: 12, preferredColumns: 1, supportsNumberRange: false,
}

const series = [
  ['a + b × c', 'a + b ÷ c', '(a − b) × c', '(a + b) × (c − d)', 'a ÷ (b + c)', 'a × b − A', 'a ÷ b + c', 'A + B × I', '(A)² × b × c', '(a + b) ÷ c'],
  ['a × b − I', 'a − (b + c)', 'a ÷ b − I', 'a × b + c × d', '(D − a) × b', 'a × b − c', '(a + b) ÷ (c − d)', 'a × b + c', 'A − I × b', '(a − b) × c'],
  ['(a − b) × c', 'a − b × c', '(a + b) ÷ c', 'a × b + c × d', '(a)³ × b', 'a ÷ (b + c)', '(a − b) × (c + d)', '(I + a) ÷ b', 'a × b − c ÷ d', 'I − (a + b)'],
  ['a − b × c', '(a + b) × c', 'a + b ÷ c', '(a + b)²', '(a)² × b', 'a ÷ (b + c)', 'a × b − c × d', '(a − b) ÷ (c + d)', 'I × a − b', 'a + (b)³'],
] as const

type Operator = '+' | '−' | '×' | '÷'
type Node = { kind: 'value'; value: Rational; display?: string }
  | { kind: 'operation'; op: Operator; left: Node; right: Node }
  | { kind: 'power'; base: Node; exponent: number }
  | { kind: 'group'; child: Node }

export type FractionPriorityQuestion = { expression: string; development: string[]; answer: string }
const operators: Record<Operator, (a: Rational, b: Rational) => Rational> = {
  '+': addRationals, '−': subtractRationals, '×': multiplyRationals, '÷': divideRationals,
}

function parse(pattern: string, values: Record<string, Node>) {
  const tokens = [...pattern.replaceAll(' ', '')]
  let cursor = 0
  function factor(): Node {
    const token = tokens[cursor++]
    let node: Node
    if (token === '(') {
      node = { kind: 'group', child: expression() }
      cursor++
    } else node = values[token]
    const suffix = tokens[cursor]
    if (suffix === '²' || suffix === '³') {
      cursor++
      node = { kind: 'power', base: node, exponent: suffix === '²' ? 2 : 3 }
    }
    return node
  }
  function products(): Node {
    let node = factor()
    while (tokens[cursor] === '×' || tokens[cursor] === '÷') node = { kind: 'operation', op: tokens[cursor++] as Operator, left: node, right: factor() }
    return node
  }
  function expression(): Node {
    let node = products()
    while (tokens[cursor] === '+' || tokens[cursor] === '−') node = { kind: 'operation', op: tokens[cursor++] as Operator, left: node, right: products() }
    return node
  }
  return expression()
}

function display(node: Node, inline = false): string {
  switch (node.kind) {
    case 'value': {
      const value = node.display ?? writeRational(node.value)
      return inline && node.value.n < 0 ? `(${value})` : value
    }
    case 'group': return `(${display(node.child)})`
    case 'power': {
      const base = node.base.kind === 'value' && node.base.value.d !== 1 ? `(${display(node.base)})` : display(node.base, true)
      return `${base}${exponentText(node.exponent)}`
    }
    case 'operation': return `${display(node.left, true)} ${node.op} ${display(node.right, true)}`
  }
}

function nextStep(node: Exclude<Node, { kind: 'value' }>): Node {
  switch (node.kind) {
    case 'group': return node.child.kind === 'value' ? node.child : { ...node, child: nextStep(node.child) }
    case 'power': return node.base.kind === 'value' ? { kind: 'value', value: raiseRational(node.base.value, node.exponent) }
      : { ...node, base: nextStep(node.base) }
    case 'operation': {
      if (node.left.kind !== 'value') return { ...node, left: nextStep(node.left) }
      if (node.right.kind !== 'value') return { ...node, right: nextStep(node.right) }
      if (node.op === '÷') return { ...node, op: '×', right: { kind: 'value', value: divideRationals(rational(1), node.right.value) } }
      if ((node.op === '+' || node.op === '−') && node.left.value.d !== node.right.value.d) {
        const left = node.left.value, right = node.right.value
        const d = left.d * right.d
        return { ...node, left: { kind: 'value', value: { n: left.n * right.d, d } }, right: { kind: 'value', value: { n: right.n * left.d, d } } }
      }
      return { kind: 'value', value: operators[node.op](node.left.value, node.right.value) }
    }
  }
}

function makeExercise(pattern: string, rng: Rng, difficulty: Difficulty): FractionPriorityQuestion {
  const value = (n: number, d = 1, display?: string): Node => ({ kind: 'value', value: rational(n, d), display: display ?? (d > 1 ? `${n}/${d}` : undefined) })
  const max = difficulty === 'facile' ? 6 : difficulty === 'moyen' ? 10 : 12
  function build(values: Record<string, Node>) {
    let node = parse(pattern, values)
    const expression = display(node)
    const development: string[] = []
    while (node.kind !== 'value') {
      node = nextStep(node)
      const step = display(node)
      if (step !== (development.at(-1) ?? expression)) development.push(step)
    }
    return { expression, development, answer: writeRational(node.value) }
  }
  for (let attempt = 0; attempt < 16; attempt++) {
    const draw = (sign = 1) => value(sign * int(rng, 1, max), int(rng, 2, max))
    const decimal = int(rng, 1, 9)
    try {
      return build({ a: draw(), b: draw(), c: draw(), d: draw(), A: draw(-1), B: draw(-1),
        I: value(int(rng, 2, max)), D: value(decimal, 10, fmt(decimal / 10)) })
    } catch (error) {
      if (!(error instanceof RangeError)) throw error
    }
  }
  return build({ a: value(3, 4), b: value(2, 5), c: value(1, 3), d: value(2, 7), A: value(-1, 2), B: value(-2, 3), I: value(4), D: value(3, 10, '0,3') })
}

export function fractionPriorityItems(count: number, rng: Rng, level: Difficulty, variant?: string): MathItem[] {
  const selected = variant && Object.hasOwn(fractionPrioritiesVariants, variant) ? series[Number(variant) - 1] : undefined
  const patterns = selected ? [...selected] : shuffle(rng, [...new Set(series.flat())])
  return Array.from({ length: Math.min(count, 12) }, (_, index) => {
    const fractionPriority = makeExercise(patterns[index % patterns.length], rng, level)
    return { layout: 'picture-math', worksheetPractice: { fractionPriority }, answer: fractionPriority.answer }
  })
}
