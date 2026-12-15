import { fmt } from './column-arith'
import { addRationals, divideRationals, multiplyRationals, raiseRational, rational, subtractRationals, writeRational, type Rational } from './rational-calculation'
import { displayCalculation, parseCalculation, type Calculation, type CalculationOperator, type CalculationValue } from './grouped-calculation'
import { int, shuffle, type Rng } from './rng'
import type { Difficulty, ExerciseType, MathItem } from './types'

export const FRACTION_PRIORITIES = 'fractions-priorites-operatoires'
const FRACTION_PRIORITY_LIMIT = 12
export const fractionPrioritiesType: ExerciseType = {
  id: FRACTION_PRIORITIES, topic: 'fractions', label: 'Priorité des opérations',
  description: 'Calculez avec des fractions, des parenthèses et parfois des puissances.',
  instruction: 'Calculez dans le bon ordre. Écrivez le résultat sous forme de fraction irréductible ou d’entier.',
  visual: 'texte', preferredCount: 10, maxCount: FRACTION_PRIORITY_LIMIT, preferredColumns: 1, supportsNumberRange: false,
}

// a–d : fractions positives, A–B : fractions négatives, I : entier et D : décimal.
const forms = [
  'a + b × c', 'a + b ÷ c', '(a − b) × c', '(a + b) × (c − d)', 'a ÷ (b + c)',
  'a × b − A', 'a ÷ b + c', 'A + B × I', '(A)² × b × c', '(a + b) ÷ c',
  'a × b − I', 'a − (b + c)', 'a ÷ b − I', 'a × b + c × d', '(D − a) × b',
  'a × b − c', '(a + b) ÷ (c − d)', 'a × b + c', 'A − I × b',
  'a − b × c', '(a)³ × b', '(a − b) × (c + d)', '(I + a) ÷ b', 'a × b − c ÷ d',
  'I − (a + b)', '(a + b) × c', '(a + b)²', '(a)² × b',
  'a × b − c × d', '(a − b) ÷ (c + d)', 'I × a − b', 'a + (b)³',
  'a ? (b + c × d)', 'a × (b ? c) − I', '(I − a) ? (b − c)', '(a ? b)² × c',
  'A × [I + (b ? c)]', '[(a + b) ? c] ÷ d', 'D ? (a × b)', '(I ? a) ÷ (b + c)',
  '(a − b)³ ? I', '(a + D) ? (b × c)', 'a ? [I − (b ÷ c)]', 'a ÷ [I ? (b × c)]',
  '(A ? B) + (c ÷ d)', '(a ? b) × (A + I)', '(a + b)² ? (c − d)',
  'a ? (b − c)²', 'a ? (b + c)³', 'I × [(a ? b) − c]',
  'D + [a × (b ? c)]', '(a × b) ? (c ÷ d)', '[a + (b ? D)] × c',
  'a × b ? (c − D)', '(I + a)² ? (b + c)', '(a ? b) × (c − I)',
  '(a ÷ b)² ? (c + D)', 'I ? (a + b × c)', 'A ? (b − c ÷ d)',
] as const

const patterns = forms.flatMap(pattern => pattern.includes('?')
  ? (['+', '−', '×', '÷'] as const).map(operator => pattern.replace('?', operator))
  : [pattern])

// Deux expressions qui ne diffèrent que par le nom des nombres ont la même structure.
export const FRACTION_PRIORITY_TEMPLATES = [...new Map(patterns.map(pattern => [
  pattern.replace(/[a-d]/g, 'f').replace(/[AB]/g, 'n'), pattern,
])).values()]

export type FractionPriorityQuestion = { expression: string; development: string[]; answer: string }
const operators: Record<CalculationOperator, (a: Rational, b: Rational) => Rational> = {
  '+': addRationals, '−': subtractRationals, '×': multiplyRationals, '÷': divideRationals,
}

function nextStep(node: Exclude<Calculation, CalculationValue>): Calculation {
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

function calculationValue(n: number, d = 1, display?: string): CalculationValue {
  return { kind: 'value', value: rational(n, d), display: display ?? (d > 1 ? `${n}/${d}` : undefined) }
}

const fallbackValues = {
  a: calculationValue(3, 4), b: calculationValue(2, 5), c: calculationValue(1, 3), d: calculationValue(2, 7),
  A: calculationValue(-1, 2), B: calculationValue(-2, 3), I: calculationValue(4), D: calculationValue(3, 10, '0,3'),
}

function expressionShape(expression: string) {
  return expression.replace(/\d+(?:[.,]\d+)?/g, 'n').replace(/\s/g, '').replaceAll('-', '−')
}

const templatesByShape = new Map(FRACTION_PRIORITY_TEMPLATES.map(pattern => [
  expressionShape(displayCalculation(parseCalculation(pattern, fallbackValues))), pattern,
]))

function makeExercise(pattern: string, rng: Rng, difficulty: Difficulty): FractionPriorityQuestion {
  const max = difficulty === 'facile' ? 6 : difficulty === 'moyen' ? 10 : 12
  function build(values: Record<string, CalculationValue>) {
    let node = parseCalculation(pattern, values)
    const expression = displayCalculation(node)
    const development: string[] = []
    while (node.kind !== 'value') {
      node = nextStep(node)
      const step = displayCalculation(node)
      if (step !== (development.at(-1) ?? expression)) development.push(step)
    }
    return { expression, development, answer: writeRational(node.value) }
  }
  for (let attempt = 0; attempt < 16; attempt++) {
    const draw = (sign = 1) => calculationValue(sign * int(rng, 1, max), int(rng, 2, max))
    const decimal = int(rng, 1, 9)
    try {
      return build({ a: draw(), b: draw(), c: draw(), d: draw(), A: draw(-1), B: draw(-1),
        I: calculationValue(int(rng, 2, max)), D: calculationValue(decimal, 10, fmt(decimal / 10)) })
    } catch (error) {
      if (!(error instanceof RangeError)) throw error
    }
  }
  return build(fallbackValues)
}

export function fractionPriorityItems(count: number, rng: Rng, level: Difficulty, templateRng: Rng = rng): MathItem[] {
  const templates = shuffle(templateRng, FRACTION_PRIORITY_TEMPLATES)
  return templates.slice(0, Math.min(count, FRACTION_PRIORITY_LIMIT)).map(pattern => {
    const fractionPriority = makeExercise(pattern, rng, level)
    return { layout: 'picture-math', worksheetPractice: { fractionPriority }, answer: fractionPriority.answer }
  })
}

export function redrawFractionPriority(item: MathItem, rng: Rng): MathItem {
  const practice = item.worksheetPractice
  const expression = practice?.fractionPriority?.expression
  const pattern = expression && templatesByShape.get(expressionShape(expression))
  if (!pattern) return item
  for (let attempt = 0; attempt < 8; attempt++) {
    const fractionPriority = makeExercise(pattern, rng, 'facile')
    if (fractionPriority.expression !== expression) {
      return { ...item, answer: fractionPriority.answer, worksheetPractice: { ...practice, fractionPriority } }
    }
  }
  return item
}
