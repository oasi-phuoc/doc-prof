import type { AlgebraBatch } from './algebra'
import { freeDecimalPlaces, noWorksheetValues, pickWithPlaces, type NumberRange } from './difficulty'
import { displayCalculation, parseCalculation, type CalculationValue } from './grouped-calculation'
import { formatCalculationDecimal, solveCalculation } from './priority-calculation'
import { rational, writeRational } from './rational-calculation'
import { int, shuffle, type Rng } from './rng'
import type { MathItem } from './types'

export const expressionEvaluationTypes = {
  'expressions-substituer': 1, 'expressions-evaluer-2var': 2, 'expressions-evaluer-3var': 3,
} as const
type EvaluationType = keyof typeof expressionEvaluationTypes

export const expressionEvaluationVariants = {
  mixte: 'Mixte', relatifs: 'Nombres relatifs', fractions: 'Fractions', puissances: 'Puissances',
} as const

export function isExpressionEvaluation(id: string): id is EvaluationType {
  return Object.hasOwn(expressionEvaluationTypes, id)
}

export function expressionEvaluationVariant(variant?: string): keyof typeof expressionEvaluationVariants {
  if (variant === 'relatifs' || variant === 'fractions' || variant === 'puissances') return variant
  return variant === 'priorites' ? 'puissances' : 'mixte'
}

// u et v deviennent y et z lorsque l’exercice utilise plusieurs variables.
// a–e sont des constantes, p et q des fractions et ? une opération.
const forms = {
  relatifs: [
    'x + u ? v', '(x + u) ? v', 'x − u ? v', '(x − u) ? v', 'x × u ? v', '(x ÷ u) ? v',
    'x ? (u + v)', 'x ? (u − v)', 'x ? (u × v)', 'u − (x ? v)', 'v + (u ? x)',
    'a × x + (u ? v)', 'a × (x + u) ? v', 'a × [x − (u ? v)]', 'x − a × (u ? v)',
    '(x ? u) × (v − a)', '(x + a) × [u − (v ? a)]', 'v − [a × (x ? u)]', 'x × (u + a) ? v',
    '(x − u) × v ? a', 'a − [v + (x ? u)]', '(x ? a) × (u + v − a)', '(x + u) ÷ a ? v',
    'v × [a + (x ? u)]', 'u + [a − (x ? v)]', 'x × u − v ? a', 'u − x × (v ? a)',
  ],
  fractions: [
    'p × x + (u ? v)', '(p + x) ? (u − v)', '(x − p) × (u ? v)', 'x × (u ? v) + p',
    '(x + u) ? v + p', '(x ? u) × (p + v)', 'v × [p − (x ? u)]', 'p − [x × (u ? v)]',
    'x × p ? (u + v)', 'p ÷ (x ? u) + v', 'x ? [u + (p × v)]', '(p + u) × x ? v',
    'p × (x + u) ? (q + v)', '(x ? p) × u − v', 'p × (u − v) ? x', '(x − u) ? (v × p)',
    'v − p × (x ? u)', '(x + p) ÷ (u ? v)', 'p × [(x − u) ? v]', 'u × (x ? p) + v',
    '[x + p × (u ? v)] ÷ q', '(p + q) × (x ? u) − v', 'p × x − q × (u ? v)',
    'p ? [x − (u × v)]', 'x ÷ [(p + u) ? v]', 'v × [(x + p) ? u]', 'p × u + x ? v',
  ],
  puissances: [
    'x² + u ? v', 'x³ − u ? v', '(x + u)² ? v', '(x − u)³ ? v', 'x² ? (u + v)',
    'x³ ? (u − v)', 'x ? (u + v)²', 'x ? (u − v)³', '(x ? u)² + v', '(x ? v)³ − (u + a)',
    'a × x² + (u ? v)', 'v × (x² ? u)', 'u − (x³ ? v)', 'x² × (u ? v) + a',
    'x × [u + (v ? a)²]', '[a + (x ? u)²] × v', 'a − [x × (u ? v)²]', 'x² + [(u ? v) × a]',
    '(x + a)² × (u ? v)', '(x ? a)³ × (u − v)', '[(x + u)² ? v] − a',
    'a × [(x − u)³ ? v]', '(x ? u) × (v + a)²', 'x³ ? u² − v',
    '[(x ? a)² + u] × v', 'u ? [(x − a)² × v]', 'x² × u ? (v − a)',
  ],
  mixte: [
    'p × x² + (u ? v)', 'p × x³ − (u ? v)', 'p × (x + u)² ? v', 'p × (x − u)³ ? v',
    'x² ? (u × p + v)', 'x³ ? (u × p − v)', 'p × x ? (u + v)²', 'p × x ? (u − v)³',
    '(x ? u)² + p × v', '(x ? v)³ − p × u', 'p × x² − (u ? v)', 'v × (x² ? u) + p',
    'u − (x³ ? v) × p', 'p × x² × (u ? v) + a', 'x × [u + p × (v ? a)²]',
    '[p + (x ? u)²] × v', 'p − [x × (u ? v)²]', 'x² + [p × (u ? v)]',
    '(x + p)² × (u ? v)', '(x ? p)³ × (u − v)', '[(x + u)² ? v] − p',
    'p × [(x − u)³ ? v]', '(x ? u) × (v + p)²', 'x³ ? u² − p × v',
    '[(x ? p)² + u] × v', 'u ? [(x − p)² × v]', 'x² × u ? (v − p)', 'p × [(x + u)² ? v]',
  ],
} as const

const operators = ['+', '−', '×', '÷'] as const

export const evaluationTemplates = Object.fromEntries(Object.entries(forms).map(([variant, family]) => [
  variant, [...new Set(family.flatMap(pattern => operators.map(operator => pattern.replace('?', operator))))],
])) as Record<keyof typeof expressionEvaluationVariants, string[]>

export function generateExpressionEvaluation(type: EvaluationType, count: number, rng: Rng, variant?: string,
  range: NumberRange = { min: 1, max: 10, decimals: false }): AlgebraBatch {
  const arity = expressionEvaluationTypes[type]
  const selected = expressionEvaluationVariant(variant)
  const places = range.decimals ? freeDecimalPlaces(range.places) : 0
  const scale = 10 ** places
  const draw = (precision: number) => pickWithPlaces(rng, range.min, range.max, precision)
  const decimal = range.decimals && places > 0
  const integersAvailable = Math.ceil(range.min) <= Math.floor(range.max)
  const constantPlaces = integersAvailable ? 0 : places
  const format = decimal ? formatCalculationDecimal : writeRational
  const instruction = 'Remplacez les lettres par les valeurs données, puis calculez.'

  const givens = ['x', 'y', 'z'].slice(0, arity).map((letter, index) => {
    const negative = index === 0 ? selected === 'relatifs' || selected === 'mixte' || rng() < .5 : rng() < .5
    return { letter, value: (negative ? -1 : 1) * draw(index === 0 ? places : constantPlaces) }
  })
  const value = (n: number, display?: string): CalculationValue => ({
    kind: 'value', value: rational(Math.round(n * scale), scale), display,
  })
  const symbols = givens.map(({ letter, value: number }) => value(number, letter))
  const patterns = shuffle(rng, evaluationTemplates[selected])
  const items: MathItem[] = []
  const relative = selected === 'relatifs' || selected === 'mixte'
  for (const pattern of patterns) {
    if (items.length >= count) break
    const grouped = pattern.match(/\[[^\]]*\]|\([^()]*\)/g)?.join('') ?? ''
    for (let attempt = 0; attempt < 5; attempt++) {
      const a = draw(constantPlaces), b = draw(constantPlaces)
      const makeFraction = () => {
        const start = Math.max(1, Math.ceil(range.min))
        const end = Math.floor(range.max)
        if (start > end) {
          const n = range.max ? draw(constantPlaces) : 0
          return value(n)
        }
        const denominator = int(rng, Math.min(end, Math.max(2, start)), end)
        const numerator = int(rng, start, end)
        return { kind: 'value', value: rational(numerator, denominator), display: `${numerator}/${denominator}` } satisfies CalculationValue
      }
      try {
        const node = parseCalculation(pattern, {
          x: symbols[0]!, u: symbols[1] ?? value(relative && !grouped.includes('u') ? -a : a), v: symbols[2] ?? value(b),
          a: value(relative && !grouped.includes('a') && rng() < .5 ? -draw(constantPlaces) : draw(constantPlaces)),
          p: makeFraction(), q: makeFraction(),
        })
        const answer = solveCalculation(node, format).answer
        items.push({ layout: 'algebra', prompt: displayCalculation(node, format), answer, algebraAnswerBelow: true, schoolGivens: givens })
        break
      } catch (error) {
        if (!(error instanceof RangeError)) throw error
      }
    }
  }
  return { instruction, givens, items: items.length ? items : [noWorksheetValues()] }
}
