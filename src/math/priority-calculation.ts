import { displayCalculation, parseCalculation, type Calculation, type CalculationOperator, type CalculationValue, type OpeningGroup } from './grouped-calculation'
import { freeDecimalPlaces, noWorksheetValues, pickWithPlaces, type NumberRange } from './difficulty'
import { priorityCalculationTemplates, priorityCalculationVariant } from './priority-calculation-templates'
import { addRationals, divideRationals, multiplyRationals, raiseRational, rational, subtractRationals, writeRational, type Rational } from './rational-calculation'
import { int, pick, shuffle, type Rng } from './rng'
import type { MathItem } from './types'

export const PRIORITY_VALUE_MIN = 1
export const PRIORITY_VALUE_MAX = 10
export const PRIORITY_REWRITE = 'priorites-parentheses-inutiles'
export const PRIORITY_PLACE_GROUPS = 'priorites-placer-parentheses'
export const PRIORITY_PLACE_OPERATORS = 'priorites-placer-signes'

export function priorityPlacementDefaults(variant?: string) {
  return variant === 'accolades' ? { count: 6, columns: 1 } : { count: 8, columns: 2 }
}

export type PriorityCalculationMode = 'calculate' | 'rewrite' | 'place-groups'

const operations = {
  '+': addRationals, '−': subtractRationals, '×': multiplyRationals, '÷': divideRationals,
} as const

function precedence(op: CalculationOperator) {
  return op === '×' || op === '÷' ? 2 : 1
}

export function formatCalculationDecimal(value: Rational): string {
  if (value.d === 1) return writeRational(value)
  for (let places = 1; places <= 9; places++) {
    if (10 ** places % value.d === 0) return (value.n / value.d).toFixed(places).replace('.', ',')
  }
  return writeRational(value)
}

function safeOperation(op: CalculationOperator, left: Rational, right: Rational): Rational {
  const limit = op === '+' || op === '−'
    ? Math.max(Math.abs(left.n * right.d) + Math.abs(right.n * left.d), left.d * right.d)
    : op === '×' ? Math.max(Math.abs(left.n * right.n), left.d * right.d)
      : Math.max(Math.abs(left.n * right.d), Math.abs(left.d * right.n))
  if (!Number.isSafeInteger(limit)) throw new RangeError('Valeur hors précision')
  return operations[op](left, right)
}

function nextStep(node: Exclude<Calculation, CalculationValue>): { expression: Calculation; priority: number } {
  if (node.kind === 'group') {
    if (node.child.kind === 'value') return { expression: node.child, priority: -10 }
    const step = nextStep(node.child)
    return { expression: { ...node, child: step.expression }, priority: step.priority - 10 }
  }
  if (node.kind === 'power') {
    if (node.base.kind !== 'value') {
      const step = nextStep(node.base)
      return { expression: { ...node, base: step.expression }, priority: step.priority }
    }
    const { n, d } = node.base.value
    if (!Number.isSafeInteger(Math.max(Math.abs(n), d) ** node.exponent)) throw new RangeError('Valeur hors précision')
    return { expression: { kind: 'value', value: raiseRational(node.base.value, node.exponent) }, priority: 0 }
  }
  if (node.left.kind === 'value' && node.right.kind === 'value') {
    return { expression: { kind: 'value', value: safeOperation(node.op, node.left.value, node.right.value) }, priority: 3 - precedence(node.op) }
  }
  const left = node.left.kind === 'value' ? undefined : nextStep(node.left)
  const right = node.right.kind === 'value' ? undefined : nextStep(node.right)
  if (left && (!right || left.priority <= right.priority)) {
    return { expression: { ...node, left: left.expression }, priority: left.priority }
  }
  return { expression: { ...node, right: right!.expression }, priority: right!.priority }
}

function needsGroup(child: Calculation, parent?: CalculationOperator | 'power', right = false): boolean {
  if (!parent) return false
  if (parent === 'power') return child.kind === 'operation' || child.kind === 'power'
  if (child.kind !== 'operation') return false
  const inner = precedence(child.op)
  return inner < precedence(parent) || (inner === precedence(parent) && right && (parent === '−' || parent === '÷'))
}

function removeExtraGroups(node: Calculation, parent?: CalculationOperator | 'power', right = false): Calculation {
  switch (node.kind) {
    case 'value': return node
    case 'group': {
      const child = removeExtraGroups(node.child)
      return needsGroup(child, parent, right) ? { ...node, child } : child
    }
    case 'power': return { ...node, base: removeExtraGroups(node.base, 'power') }
    case 'operation': return {
      ...node, left: removeExtraGroups(node.left, node.op), right: removeExtraGroups(node.right, node.op, true),
    }
  }
}

function tidyGroups(node: Calculation): { expression: Calculation; depth: number } {
  switch (node.kind) {
    case 'value': return { expression: node, depth: 0 }
    case 'group': {
      const child = tidyGroups(node.child)
      const delimiters: readonly OpeningGroup[] = ['(', '[', '{']
      return { expression: { ...node, opening: delimiters[child.depth]!, child: child.expression }, depth: child.depth + 1 }
    }
    case 'power': {
      const base = tidyGroups(node.base)
      return { expression: { ...node, base: base.expression }, depth: base.depth }
    }
    case 'operation': {
      const left = tidyGroups(node.left), right = tidyGroups(node.right)
      return { expression: { ...node, left: left.expression, right: right.expression }, depth: Math.max(left.depth, right.depth) }
    }
  }
}

const symbolValues = Object.fromEntries([...('abcdefghi' + 'pqr')].map(key => [
  key, { kind: 'value', value: rational(1), display: key } satisfies CalculationValue,
]))

function hasExtraGroups(pattern: string) {
  const original = parseCalculation(pattern, symbolValues)
  return displayCalculation(original) !== displayCalculation(removeExtraGroups(original))
}

const rewriteTemplates = Object.fromEntries(Object.entries(priorityCalculationTemplates).map(([variant, patterns]) => [
  variant, patterns.map((pattern, index) => hasExtraGroups(pattern) ? pattern
    : index % 2 === 0 ? `(h × i) + ${pattern}` : `${pattern} − (h ÷ i)`),
])) as typeof priorityCalculationTemplates

const nestedPlacementPatterns = [
  'a × {b + [c + (d + e) × f] × g}', 'a − {b − [c − (d − e)]}',
  'a × {b − [c + (d − e) × f] × g}', 'a × {b + c × [d − e × (f + g)]}',
  '{a − [b − (c − d)]} × e', 'a × {b − [c − (d + e)]} + f',
  '{a + [b + c × (d − e)] ÷ f} × g', 'a − {b − c × [d − (e − f)]}',
].flatMap(pattern => ['+', '−', '×', '÷'].map(op => `${pattern} ${op} h`))

const placementTemplates = {
  parentheses: priorityCalculationTemplates.parentheses.filter(pattern => !hasExtraGroups(pattern)),
  crochets: priorityCalculationTemplates.crochets.filter(pattern => !hasExtraGroups(pattern)),
  accolades: [...priorityCalculationTemplates.accolades.filter(pattern => !hasExtraGroups(pattern)), ...nestedPlacementPatterns],
}

function valuesFor(pattern: string, rng: Rng, range: NumberRange) {
  const keys = [...new Set(pattern.match(/[a-ip-r]/g))]
  const numberKeys = keys.filter(key => !'pqr'.includes(key))
  const places = range.decimals ? freeDecimalPlaces(range.places) : 0
  const decimalKey = places && numberKeys.length ? pick(rng, numberKeys) : undefined
  const hasInteger = Math.ceil(range.min) <= Math.floor(range.max)
  const draw = (precision: number) => {
    const scale = 10 ** precision
    return rational(Math.round(pickWithPlaces(rng, range.min, range.max, precision) * scale), scale)
  }
  const value = (n: Rational, display?: string): CalculationValue => ({ kind: 'value', value: n, display })
  return Object.fromEntries(keys.map(key => {
    if ('pqr'.includes(key)) {
      const numerator = draw(hasInteger ? 0 : places)
      const denominator = hasInteger && range.max >= 2
        ? rational(int(rng, Math.max(2, Math.ceil(range.min)), Math.floor(range.max))) : draw(hasInteger ? 0 : places)
      const result = divideRationals(numerator, denominator)
      return [key, value(result, hasInteger ? `${numerator.n}/${denominator.n}` : writeRational(result))]
    }
    return [key, value(draw(key === decimalKey || !hasInteger ? places : 0))]
  }))
}

export function solveCalculation(node: Calculation, format: typeof writeRational) {
  const steps = [displayCalculation(node, format)]
  let expression = node
  while (expression.kind !== 'value') {
    expression = nextStep(expression).expression
    const step = displayCalculation(expression, format)
    if (steps.at(-1) !== step) steps.push(step)
  }
  return { steps, answer: format(expression.value), value: expression.value }
}

function makeItem(pattern: string, rng: Rng, range: NumberRange, mode: PriorityCalculationMode): MathItem | undefined {
  const format = range.decimals ? formatCalculationDecimal : writeRational
  for (let attempt = 0; attempt < (mode === 'place-groups' ? 20 : 5); attempt++) {
    try {
      const values = valuesFor(pattern, rng, range)
      const node = parseCalculation(pattern, values)
      const expression = displayCalculation(node, format)
      if (mode === 'rewrite') {
        const answer = displayCalculation(tidyGroups(removeExtraGroups(node)).expression, format)
        return { layout: 'inline', prompt: expression, answer, priorityResponse: 'rewrite' }
      }
      const solved = solveCalculation(node, format)
      if (mode === 'calculate') return {
        layout: 'algebra', prompt: expression, answer: solved.answer, development: solved.steps, algebraAnswerBelow: true,
      }
      const ungrouped = pattern.replace(/[()[\]{}]/g, '')
      const ordinary = solveCalculation(parseCalculation(ungrouped, values), format)
      if (ordinary.value.n === solved.value.n && ordinary.value.d === solved.value.d) continue
      return { layout: 'inline', prompt: `${displayCalculation(parseCalculation(ungrouped, values), format)} = ${solved.answer}`,
        answer: `${expression} = ${solved.answer}`, priorityResponse: 'insert-groups' }
    } catch (error) {
      if (!(error instanceof RangeError)) throw error
    }
  }
}

export function priorityCalculationItems(mode: PriorityCalculationMode, count: number, rng: Rng, range: NumberRange, variant?: string): MathItem[] {
  const selected = priorityCalculationVariant(variant)
  const bank = mode === 'rewrite' ? rewriteTemplates : mode === 'place-groups' ? placementTemplates : priorityCalculationTemplates
  const patterns = shuffle(rng, bank[selected])
  // Distribuer au moins un modèle de chaque famille sur les fiches usuelles.
  if (mode === 'calculate' && count >= 3) {
    const start = new Set([patterns.find(pattern => /[p-r]/.test(pattern)), patterns.find(pattern => /[²³]/.test(pattern))])
    patterns.sort((a, b) => Number(start.has(b)) - Number(start.has(a)))
  }
  const items: MathItem[] = []
  for (const pattern of patterns) {
    if (items.length >= count) break
    const item = makeItem(pattern, rng, range, mode)
    if (item) items.push(item)
  }
  return items.length ? items : [noWorksheetValues()]
}
