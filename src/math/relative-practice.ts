import { parseRelatifNumber, parseRelatifPrompt } from '@/tpm/libre-parse'
import { fmt } from './column-arith'
import { noWorksheetValues, valuesInRange, type NumberRange } from './difficulty'
import { int, pick, shuffle, type Rng } from './rng'
import { countingLineAnswer, type CountingActivity } from './counting'
import type { Difficulty, MathItem } from './types'

export const RELATIVE_LINE = 'relatifs-droite'
export const READ_TEMPERATURE = 'relatifs-temperature'
export const TEMPERATURE_VARIATION = 'relatifs-variation-temperature'
export const RELATIVE_ADD_LINE = 'relatifs-deplacements'
export const RELATIVE_SUBTRACT_LINE = 'relatifs-soustraction-droite'
export const RELATIVE_AXIS_LIMIT = 50
export const RELATIVE_MISSING_PRODUCT = 'relatifs-facteur-diviseur-manquant'

export function formatRelative(value: number): string {
  const magnitude = fmt(Math.abs(value))
  return magnitude === '0' ? '0' : `(${value < 0 ? '−' : '+'}${magnitude})`
}

type RelativeOperator = '+' | '−' | '×' | '÷'

export function relativeCalculation(op: RelativeOperator, a: number, b: number, result: number): MathItem {
  return { layout: 'inline', prompt: `${formatRelative(a)} ${op} ${formatRelative(b)} =`, answer: formatRelative(result) }
}

export function normalizeSavedRelativeItem(item: MathItem, type: string): MathItem {
  if (type === RELATIVE_LINE && item.numberLine) {
    const { start, step, target, intervals, labelAt } = item.numberLine
    const second = Array.from({ length: intervals - 1 }, (_, i) => i + 1).find(index => index !== target && index !== labelAt)
    if (second != null) return { ...item, numberLine: undefined, ...relativeLineItem(start, step, [target, second], 0, intervals, labelAt) }
  }
  if (type === 'relatifs-terme-manquant' && item.layout === 'text' && item.a != null && item.b != null) {
    return { ...item, ...relativeMissingTerm(item.op === '−' ? '−' : '+', item.a, item.b) }
  }
  if (type === 'relatifs-comparer' && item.layout === 'compare') return { ...item, relativeComparison: true }
  if (!['relatifs-add', 'relatifs-addition', 'relatifs-soustraction', 'relatifs-mul'].includes(type)) return item
  const calculation = parseRelatifPrompt(item.prompt ?? '')
  const result = parseRelatifNumber(item.answer)
  if (!calculation || result == null) return item
  const { op, a, b } = calculation
  return { ...item, ...relativeCalculation(op, a, b, result) }
}

function relativeLineItem(start: number, step: number, blanks: number[], slopePercent: number, intervals = 10, labelAt = intervals): MathItem {
  const counting: CountingActivity = {
    kind: 'line', form: 'arrow', start, step, graduations: intervals + 1,
    known: [0, labelAt], blanks: blanks.slice().sort((a, b) => a - b), slope: 0, slopePercent,
  }
  return { layout: 'counting-activity', counting, answer: countingLineAnswer(counting) }
}

export function relativeDisplacement(start: number, operand: number, operation: '+' | '−' = '+'): MathItem {
  const end = operation === '+' ? start + operand : start - operand
  const first = Math.max(-RELATIVE_AXIS_LIMIT, Math.floor(Math.min(0, start, end) / 5) * 5 - 5)
  const last = Math.min(RELATIVE_AXIS_LIMIT, Math.ceil(Math.max(0, start, end) / 5) * 5 + 5)
  const intervals = last - first
  return {
    layout: 'text', a: start, b: operand, op: operation,
    numberLine: { start: first, step: 1, intervals, target: end - first, labelAt: intervals, signed: true, from: start - first },
    prompt: `${formatRelative(start)} ${operation} ${formatRelative(operand)} =`,
    answer: formatRelative(end),
  }
}

export function readTemperature(value: number): MathItem {
  return { layout: 'text', relativeTemperature: { start: value }, hideItemNumber: true, answer: `${formatRelative(value)} °C` }
}

export function temperatureChange(start: number, end: number): MathItem {
  return {
    layout: 'text', relativeTemperature: { start, end }, hideItemNumber: true,
    answer: `${formatRelative(end)} − ${formatRelative(start)} = ${formatRelative(end - start)} °C`,
  }
}

export function relativeOpposite(value: number): MathItem {
  return { layout: 'inline', a: value, prompt: `L’opposé de ${formatRelative(value)} est`, answer: formatRelative(-value) }
}

export function relativeMissingTerm(op: RelativeOperator, first: number, result: number): MathItem {
  const operand = op === '+' ? result - first : op === '−' ? first - result
    : op === '×' ? result / first : first / result
  return {
    layout: 'inline', op, a: first, b: operand, result, missing: 'b', labels: ['relatif'],
    prompt: `${formatRelative(first)} ${op} □ = ${formatRelative(result)}`,
    answer: formatRelative(operand),
  }
}

export function relativePractice(type: string, rng: Rng, index: number, difficulty: Difficulty, range?: NumberRange): MathItem | undefined {
  const limit = difficulty === 'facile' ? 9 : difficulty === 'moyen' ? 15 : 19
  const magnitude = () => int(rng, Math.ceil(range?.min ?? 1), Math.floor(range?.max ?? 10))
  const signed = () => magnitude() * (rng() < 0.5 ? -1 : 1)
  switch (type) {
    case RELATIVE_LINE: {
      if (range) {
        const step = Math.max(1, magnitude())
        const zero = int(rng, 3, 7)
        const blanks = [zero - 1, zero + 1]
        if (range.min === 0 && index % 2 === 0) blanks.push(zero)
        else if (step * 2 <= range.max && index % 2 === 0) blanks.push(zero + 2)
        return relativeLineItem(-zero * step, step, blanks, index % 3 === 0 ? 0 : int(rng, 1, 5))
      }
      const step = difficulty === 'facile' ? 1 : pick(rng, difficulty === 'moyen' ? [1, 2] : [2, 5, 10])
      const zeroTick = int(rng, 3, 7)
      const negative = int(rng, 1, zeroTick - 1)
      const positive = int(rng, zeroTick + 1, 9)
      const blanks = [negative, positive]
      if (index % 2 === 0) {
        const available = Array.from({ length: 9 }, (_, i) => i + 1).filter(position => !blanks.includes(position))
        blanks.push(index % 4 === 0 ? zeroTick : shuffle(rng, available)[0]!)
      }
      return relativeLineItem(-zeroTick * step, step, blanks, index % 3 === 0 ? 0 : int(rng, 1, 5))
    }
    case READ_TEMPERATURE:
      if (range) return readTemperature(magnitude() * (index % 2 === 0 ? -1 : 1))
      return readTemperature(index % 5 === 4 ? 0 : int(rng, 1, limit) * (index % 2 === 0 ? -1 : 1))
    case RELATIVE_ADD_LINE:
    case RELATIVE_SUBTRACT_LINE: {
      const op = type === RELATIVE_ADD_LINE ? '+' : '−'
      for (let attempt = 0; attempt < 24; attempt++) {
        const start = signed()
        const operand = signed()
        const end = op === '+' ? start + operand : start - operand
        if (Math.abs(end) <= RELATIVE_AXIS_LIMIT &&
            valuesInRange(range, [Math.abs(start), Math.abs(operand)], [Math.abs(end)])) {
          return relativeDisplacement(start, operand, op)
        }
      }
      const start = signed()
      return relativeDisplacement(start, op === '+' ? -start : start, op)
    }
    case TEMPERATURE_VARIATION: {
      if (range) return temperatureChange(signed(), signed())
      const min = difficulty === 'facile' ? 1 : -limit
      const start = index % 2 === 0 ? int(rng, -limit, -1) : int(rng, 1, limit)
      const end = index % 2 === 0 ? int(rng, min, limit) : int(rng, -limit, difficulty === 'facile' ? -1 : limit)
      return temperatureChange(start, end)
    }
    case 'relatifs-oppose':
      return relativeOpposite(index % 5 === 4 ? 0 : int(rng, 1, limit) * (index % 2 === 0 ? 1 : -1))
    case RELATIVE_MISSING_PRODUCT: {
      const op = index % 2 === 0 ? '×' : '÷'
      const lower = Math.max(1, Math.ceil(range?.min ?? 1))
      const upper = Math.floor(range?.max ?? 10)
      if (lower > upper) return noWorksheetValues()
      for (let attempt = 0; attempt < 32; attempt++) {
        const last = attempt === 31
        const first = (last ? lower : int(rng, lower, upper)) * (rng() < .5 ? -1 : 1)
        const operand = (last ? lower : int(rng, lower, upper)) * (rng() < .5 ? -1 : 1)
        const result = op === '×' ? first * operand : first / operand
        if (Number.isSafeInteger(result) && valuesInRange(range, [Math.abs(first), Math.abs(operand)], [Math.abs(result)])) {
          return relativeMissingTerm(op, first, result)
        }
      }
      return noWorksheetValues()
    }
    case 'relatifs-terme-manquant':
      if (range) {
        const op = index % 2 === 0 ? '+' : '−'
        const first = signed(), operand = signed()
        const result = op === '+' ? first + operand : first - operand
        return relativeMissingTerm(op, first, range.resultMax != null && Math.abs(result) > range.resultMax ? 0 : result)
      }
      return relativeMissingTerm(index % 2 === 0 ? '+' : '−', int(rng, -limit, limit), int(rng, -limit, limit))
  }
}
