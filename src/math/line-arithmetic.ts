import { fmt, fmtOperand, inlineOp } from './column-arith'
import { boundedDifference, calcBound, noWorksheetValues, roundToPlaces, type NumberRange } from './difficulty'
import { tryGenerateFreeArithmetic } from './free-arithmetic'
import { int, type Rng } from './rng'
import type { Difficulty, MathItem } from './types'

export const isConfigurableArithmeticLine = (type: string) => type === 'addition-ligne' || type === 'soustraction-ligne'
export const comparisonOperations = (type: string) =>
  type === 'addition-comparer' || type === 'soustraction-comparer'

export type LineTermCount = 2 | 3 | 4 | 5
export type LineArithmeticSettings = { lineTermCount?: LineTermCount; lineRoundPair?: boolean }

export function lineArithmeticItem(op: '+' | '−', terms: number[], places?: number[]): MathItem {
  const result = roundToPlaces(terms.reduce((total, term, i) => i === 0 || op === '+' ? total + term : total - term, 0), 6)
  if (terms.length === 2) {
    const pair: [number, number] | undefined = places && [places[0]!, places[1]!]
    return { ...inlineOp(op, terms[0]!, terms[1]!, result, 'result', pair), freeOperandPlaces: pair }
  }
  const prompt = terms.map((term, i) => places ? fmtOperand(term, places[i]) : fmt(term)).join(` ${op} `)
  return { layout: 'inline', op, lineOperands: terms, result, prompt: `${prompt} = □`, answer: fmt(result) }
}

function wholeTen(rng: Rng, low: number, high: number, ten: number) {
  const first = Math.max(1, Math.ceil(low / ten))
  const last = Math.floor(high / ten)
  return last >= first ? int(rng, first, last) * ten : undefined
}

export function lineArithmeticItems(type: string, count: number, rng: Rng, difficulty: Difficulty,
  range?: NumberRange, settings?: LineArithmeticSettings): MathItem[] | undefined {
  if (!isConfigurableArithmeticLine(type)) return undefined
  const size = Math.max(2, Math.min(5, Math.trunc(settings?.lineTermCount ?? 2)))
  const preferRound = settings?.lineRoundPair !== false
  if (size === 2 && !preferRound) return undefined
  const subtract = type === 'soustraction-ligne'
  const places = range?.decimals
    ? Array.from({ length: size }, (_, i) => (i === 0 ? range.places : range.secondPlaces) ?? 1)
    : undefined
  const scale = 10 ** Math.max(...(places ?? [0]))
  const steps = Array.from({ length: size }, (_, i) => scale / 10 ** (places?.[i] ?? 0))
  const firstMin = range?.min ?? 1
  const firstMax = range?.max ?? calcBound(difficulty)
  const mins = steps.map((step, i) => Math.max(0, Math.ceil((i ? range?.secondMin ?? firstMin : firstMin) * scale / step - 1e-9)) * step)
  const maxes = steps.map((step, i) => Math.floor((i ? range?.secondMax ?? firstMax : firstMax) * scale / step + 1e-9) * step)
  const tailMin = mins.slice(2).reduce((sum, min) => sum + min, 0)
  const sumLimit = (range?.resultMax ?? (range ? Infinity : calcBound(difficulty))) * scale
  if (maxes.some((max, i) => !Number.isSafeInteger(max) || max < mins[i]!) ||
      (subtract ? maxes[0]! < mins[1]! + tailMin : sumLimit < mins[0]! + mins[1]! + tailMin)) {
    if (size === 2 && range?.decimals) return tryGenerateFreeArithmetic(type, rng, count, range)
    return [noWorksheetValues()]
  }
  const sample = (low: number, high: number, step: number) => int(rng, Math.ceil(low / step), Math.floor(high / step)) * step
  if (subtract && range?.resultMax !== undefined && range.resultMax < range.max) {
    const [minA, minB] = mins as [number, number]
    const [maxA, maxB] = maxes as [number, number]
    const [stepA, stepB] = steps as [number, number]
    const tailMax = (size - 2) * maxB
    const limit = Math.floor(sumLimit + 1e-9)
    const items: MathItem[] = []
    for (let i = 0; i < count; i++) {
      const rounded = preferRound ? wholeTen(rng, Math.max(tailMin, minA - maxB),
        Math.min(maxA - minB, tailMax + limit), 10 * scale) : undefined
      const roundStep = Math.max(stepA, stepB)
      const roundLow = rounded === undefined ? Infinity : Math.max(minA, rounded + minB)
      const roundHigh = rounded === undefined ? -Infinity : Math.min(maxA, rounded + maxB)
      const terms: number[] = []
      let remaining: number
      if (rounded !== undefined && Math.ceil(roundLow / roundStep) <= Math.floor(roundHigh / roundStep)) {
        const a = sample(roundLow, roundHigh, roundStep)
        terms.push(a, a - rounded)
        remaining = sample(Math.max(tailMin, rounded - limit), Math.min(tailMax, rounded), stepB)
      } else {
        const pair = boundedDifference(rng, [minA, maxA, stepA], [minB + tailMin, maxB + tailMax, stepB], limit)
        if (!pair) return [noWorksheetValues()]
        terms.push(pair[0])
        remaining = pair[1]
      }
      while (terms.length < size) {
        const rest = size - terms.length - 1
        const value = sample(Math.max(minB, remaining - rest * maxB), Math.min(maxB, remaining - rest * minB), stepB)
        terms.push(value)
        remaining -= value
      }
      items.push(lineArithmeticItem('−', terms.map(value => value / scale), places))
    }
    return items
  }
  return Array.from({ length: count }, () => {
    const [minA, minB] = mins as [number, number]
    const [maxA, maxB] = maxes as [number, number]
    const step = Math.max(steps[0]!, steps[1]!)
    const round = preferRound ? wholeTen(rng, subtract ? Math.max(tailMin, minA - maxB) : minA + minB,
      subtract ? maxA - minB : Math.min(maxA + maxB, sumLimit - tailMin), 10 * scale) : undefined
    const lowA = subtract ? Math.max(minA, minB + tailMin) : minA
    let a = sample(lowA, subtract ? maxA : Math.min(maxA, sumLimit - minB - tailMin), steps[0]!)
    let b = sample(minB, Math.min(maxB, (subtract ? a : sumLimit - a) - tailMin), steps[1]!)
    if (round != null) {
      const low = Math.max(minA, subtract ? round + minB : round - maxB)
      const high = Math.min(maxA, subtract ? round + maxB : round - minB)
      if (Math.ceil(low / step) <= Math.floor(high / step)) {
        a = sample(low, high, step)
        b = subtract ? a - round : round - a
      }
    }
    const terms = [a, b]
    let left = subtract ? a - b : sumLimit - a - b
    let reserved = tailMin
    for (let i = 2; i < size; i++) {
      reserved -= mins[i]!
      const term = sample(mins[i]!, Math.min(maxes[i]!, left - reserved), steps[i]!)
      terms.push(term)
      left -= term
    }
    return lineArithmeticItem(subtract ? '−' : '+', terms.map(term => term / scale), places)
  })
}
