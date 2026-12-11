import { parseRelatifNumber, parseRelatifPrompt } from '@/tpm/libre-parse'
import { fmt } from './column-arith'
import { int, pick, type Rng } from './rng'
import type { Difficulty, MathItem } from './types'

export function formatRelative(value: number): string {
  const magnitude = fmt(Math.abs(value))
  return magnitude === '0' ? '0' : `(${value < 0 ? '−' : '+'}${magnitude})`
}

type RelativeOperator = '+' | '−' | '×' | '÷'

export function relativeCalculation(op: RelativeOperator, a: number, b: number, result: number): MathItem {
  return { layout: 'inline', prompt: `${formatRelative(a)} ${op} ${formatRelative(b)} =`, answer: formatRelative(result) }
}

export function normalizeSavedRelativeItem(item: MathItem, type: string): MathItem {
  if (type === 'relatifs-comparer' && item.layout === 'compare') return { ...item, relativeComparison: true }
  if (!['relatifs-add', 'relatifs-addition', 'relatifs-soustraction', 'relatifs-mul'].includes(type)) return item
  const calculation = parseRelatifPrompt(item.prompt ?? '')
  const result = parseRelatifNumber(item.answer)
  if (!calculation || result == null) return item
  const { op, a, b } = calculation
  return { ...item, ...relativeCalculation(op, a, b, result) }
}

export function relativeLineItem(start: number, step: number, target: number): MathItem {
  return {
    layout: 'text',
    numberLine: { start, step, intervals: 10, target, labelAt: 10, signed: true },
    answer: formatRelative(start + step * target),
  }
}

export function relativeDisplacement(start: number, movement: number): MathItem {
  const end = start + movement
  const first = Math.min(0, start, end) - 1
  const intervals = Math.max(8, Math.max(0, start, end) + 1 - first)
  return {
    layout: 'text', a: start, b: movement,
    numberLine: { start: first, step: 1, intervals, target: end - first, labelAt: intervals, signed: true, from: start - first },
    prompt: `${formatRelative(start)} + ${formatRelative(movement)} =`,
    answer: formatRelative(end),
  }
}

export function readTemperature(value: number): MathItem {
  return { layout: 'text', relativeTemperature: { start: value }, answer: `${formatRelative(value)} °C` }
}

export function temperatureChange(start: number, end: number): MathItem {
  return {
    layout: 'text', relativeTemperature: { start, end },
    answer: `${formatRelative(end)} − ${formatRelative(start)} = ${formatRelative(end - start)} °C`,
  }
}

export function relativeOpposite(value: number): MathItem {
  return { layout: 'inline', a: value, prompt: `L’opposé de ${formatRelative(value)} est`, answer: formatRelative(-value) }
}

export function relativeMissingTerm(op: '+' | '−', first: number, result: number): MathItem {
  return {
    layout: 'text', op, a: first, b: result,
    prompt: `${formatRelative(first)} ${op} … = ${formatRelative(result)}`,
    answer: formatRelative(op === '+' ? result - first : first - result),
  }
}

export function relativePractice(type: string, rng: Rng, index: number, difficulty: Difficulty): MathItem | undefined {
  const limit = difficulty === 'facile' ? 9 : difficulty === 'moyen' ? 15 : 19
  switch (type) {
    case 'relatifs-droite': {
      const step = difficulty === 'facile' ? 1 : pick(rng, difficulty === 'moyen' ? [1, 2] : [2, 5, 10])
      const zeroTick = int(rng, 3, 7)
      const positions = Array.from({ length: 9 }, (_, i) => i + 1).filter(position => position !== zeroTick)
      return relativeLineItem(-zeroTick * step, step, index % 5 === 4 ? zeroTick : pick(rng, positions))
    }
    case 'relatifs-temperature':
      return readTemperature(index % 5 === 4 ? 0 : int(rng, 1, limit) * (index % 2 === 0 ? -1 : 1))
    case 'relatifs-deplacements':
      return relativeDisplacement(int(rng, -5, 5), int(rng, 1, 5) * (index % 2 === 0 ? 1 : -1))
    case 'relatifs-variation-temperature': {
      const min = difficulty === 'facile' ? 1 : -limit
      const start = index % 2 === 0 ? int(rng, -limit, -1) : int(rng, 1, limit)
      const end = index % 2 === 0 ? int(rng, min, limit) : int(rng, -limit, difficulty === 'facile' ? -1 : limit)
      return temperatureChange(start, end)
    }
    case 'relatifs-oppose':
      return relativeOpposite(index % 5 === 4 ? 0 : int(rng, 1, limit) * (index % 2 === 0 ? 1 : -1))
    case 'relatifs-terme-manquant':
      return relativeMissingTerm(index % 2 === 0 ? '+' : '−', int(rng, -limit, limit), int(rng, -limit, limit))
  }
}
