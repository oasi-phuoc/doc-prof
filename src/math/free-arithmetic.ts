import { columnItem, decimalColumnDefaults, divisionColumnItem, freeDivisionColumnItem, inlineOp, isColumnDivision, isColumnMultiplication, isDecimalColumnDivision, isDecimalColumnMultiplication, MAX_DECIMAL_COLUMN_DIVISOR } from './column-arith'
import { boundedDifference, freeDecimalPlaces, MAX_FREE_DECIMAL_PLACES, noWorksheetValues, type NumberRange } from './difficulty'
import { int, pick, shuffle, type Rng } from './rng'
import type { ArithOp, MathItem } from './types'

export function freeArithmeticType(typeId: string): ArithOp | undefined {
  const ordinary = /^(addition|soustraction|multiplication|division)-(?:ligne|trou|colonne(?:-poser)?|2chiffres(?:-poser)?)$/.exec(typeId)
  if (ordinary) return ({ addition: '+', soustraction: '−', multiplication: '×', division: '÷' } as const)[ordinary[1] as 'addition']
  const decimal = /^decimaux-(add|sub|mul|div)-(?:ligne|colonne(?:-poser)?)$/.exec(typeId)
  return decimal ? ({ add: '+', sub: '−', mul: '×', div: '÷' } as const)[decimal[1] as 'add'] : undefined
}

function decimalDivisorCore(value: number): number {
  while (value % 2 === 0) value /= 2
  while (value % 5 === 0) value /= 5
  return value
}

function integerDivisions(type: string, rng: Rng, count: number, aMin: number, aMax: number,
  bMin: number, bMax: number, quotientMax: number, inColumns: boolean): MathItem[] {
  if (inColumns) {
    const minimum = Math.max(bMin, Math.floor(aMin / (quotientMax + 1)) + 1)
    if (minimum > bMax) return [noWorksheetValues()]
    return Array.from({ length: count }, () => {
      const b = int(rng, minimum, bMax)
      const a = int(rng, aMin, Math.min(aMax, (quotientMax + 1) * b - 1))
      return divisionColumnItem(a, b, type.endsWith('-poser'), 0)
    })
  }
  if (aMin > 0 && quotientMax === 0) return [noWorksheetValues()]
  const minDivisor = Math.max(bMin, quotientMax === 0 ? bMin : Math.ceil(aMin / quotientMax))
  const maxDivisor = aMin === 0 ? bMax : Math.min(bMax, aMax)
  const bounds = (b: number) => [Math.ceil(aMin / b), Math.min(quotientMax, Math.floor(aMax / b))] as const
  let fallback: number | undefined
  const findFirstDivisor = () => {
    // Si l’intervalle de quotients est vide, il le reste tant que sa borne basse ne diminue pas.
    for (let b = minDivisor; b <= maxDivisor;) {
      const [lo, hi] = bounds(b)
      if (lo <= hi) return b
      if (lo <= 1) break
      b = Math.max(b + 1, Math.ceil(aMin / (lo - 1)))
    }
  }
  if (minDivisor > maxDivisor) return [noWorksheetValues()]
  const items: MathItem[] = []
  for (let i = 0; i < count; i++) {
    let b = int(rng, minDivisor, maxDivisor)
    let [lo, hi] = bounds(b)
    for (let attempt = 0; lo > hi && attempt < 24; attempt++) {
      b = int(rng, minDivisor, maxDivisor)
      ;[lo, hi] = bounds(b)
    }
    if (lo > hi) {
      fallback ??= findFirstDivisor()
      if (fallback === undefined) return [noWorksheetValues()]
      b = fallback
      ;[lo, hi] = bounds(b)
    }
    const quotient = int(rng, lo, hi)
    const missing = type.endsWith('-trou') ? quotient === 0 ? 'a' : pick(rng, ['a', 'b'] as const) : 'result'
    items.push(inlineOp('÷', quotient * b, b, quotient, missing))
  }
  return items
}

const columnDecimalPrecisions: [number, number][] = [0, 1, 2, 3].flatMap(left =>
  [0, 1, 2, 3].filter(right => left || right).map((right): [number, number] => [left, right]))
const dividendPrecisions: [number, number][] = [[1, 0], [2, 0], [3, 0]]

export function generateRandomDecimalColumns(type: string, rng: Rng, count: number, range: NumberRange): MathItem[] {
  const division = isColumnDivision(type)
  const defaults = decimalColumnDefaults(type)
  const multiplication = isDecimalColumnMultiplication(type)
  const singleDigitProduct = isColumnMultiplication(type) && !type.includes('-2chiffres')
  const within = (places: readonly number[], min = 0, max = MAX_FREE_DECIMAL_PLACES) =>
    places.filter(value => value >= freeDecimalPlaces(min) && value <= freeDecimalPlaces(max))
  const precisions = defaults ? within(multiplication ? [0, 3] : [0, 1, 2, 3],
    range.minPlaces ?? defaults.minPlaces, range.places ?? defaults.places).flatMap(left =>
    within(multiplication ? [1, 2] : [0, 1, 2, 3], range.secondMinPlaces ?? defaults.secondMinPlaces,
      range.secondPlaces ?? defaults.secondPlaces).map((right): [number, number] => [left, right]))
    : division ? dividendPrecisions : columnDecimalPrecisions.filter(([, right]) => !singleDigitProduct || right <= 2)
  const items: MathItem[] = []
  for (let index = 0; index < count; index++) {
    let item: MathItem | undefined
    for (const [places, secondPlaces] of shuffle(rng, precisions)) {
      const candidates = tryGenerateFreeArithmetic(type, rng, defaults ? 1 : 6, { ...range, places, secondPlaces }) ?? []
      item = candidates.find(({ a, b }) => a !== undefined && b !== undefined &&
        (defaults || (!places || Math.round(a * 10 ** places) % 10 !== 0) &&
          (!secondPlaces || Math.round(b * 10 ** secondPlaces) % 10 !== 0)))
      if (item) break
    }
    if (!item) return [noWorksheetValues()]
    items.push(division && !item.blankOperands ? { ...item, prompt: undefined } : item)
  }
  return items
}

export function tryGenerateFreeArithmetic(
  typeId: string, rng: Rng, count: number, range: NumberRange,
): MathItem[] | undefined {
  const op = freeArithmeticType(typeId)
  if (!op) return undefined
  const decimalDivision = isDecimalColumnDivision(typeId)
  const pa = range.decimals ? range.places ?? 1 : 0
  const pb = range.decimals && !decimalDivision ? range.secondPlaces ?? 1 : 0
  const sa = 10 ** pa
  const sb = 10 ** pb
  const limit = range.resultMax ?? Infinity
  const columnMultiplication = isColumnMultiplication(typeId)
  const decimalMultiplication = isDecimalColumnMultiplication(typeId)
  const twoDigits = typeId.includes('-2chiffres')
  const compactProduct = decimalMultiplication || columnMultiplication && !twoDigits
  const multiplierLimit = compactProduct ? Math.min(10 * sb - 1, 99) : twoDigits ? 100 * sb - 1 : Infinity
  const loA = Math.max(0, Math.ceil(range.min * sa - 1e-9))
  const loB = Math.max(twoDigits ? 10 * sb : op === '÷' ? 1 : 0, Math.ceil((range.secondMin ?? range.min) * sb - 1e-9))
  const hiA = Math.floor(Math.min(range.max, op === '+' ? limit - loB / sb : op === '×' && loB ? limit / (loB / sb) : Infinity) * sa + 1e-9)
  const hiB = Math.min(decimalDivision ? MAX_DECIMAL_COLUMN_DIVISOR : multiplierLimit, Math.floor((range.secondMax ?? range.max) * sb + 1e-9))
  const firstMin = op === '−' ? Math.max(loA, Math.ceil(loB * sa / sb)) : loA
  const empty = typeId.endsWith('-poser')
  const inColumns = typeId.includes('-colonne') || twoDigits
  if (hiA < firstMin || hiB < loB || !Number.isSafeInteger(hiA) || !Number.isSafeInteger(hiB) ||
      (op === '×' && !Number.isSafeInteger(Math.min(hiA * hiB, limit * sa * sb)))) return [noWorksheetValues()]

  if (range.resultMax !== undefined && op === '÷' && pa === 0 && pb === 0) {
    return integerDivisions(typeId, rng, count, loA, hiA, loB, hiB, Math.floor(limit), inColumns)
  }

  const items: MathItem[] = []
  const common = Math.max(sa, sb)
  const stepA = common / sa
  const stepB = common / sb
  for (let i = 0; i < count; i++) {
    let aUnits = int(rng, firstMin, hiA)
    const aValue = aUnits / sa
    const maxB = op === '+' ? limit - aValue : op === '×' && aUnits ? limit / aValue : op === '−' ? aValue : Infinity
    let bUnits = int(rng, loB, Math.min(hiB, Math.floor(maxB * sb + 1e-9)))
    if (op === '−' && limit < range.max) {
      const pair = boundedDifference(rng, [loA * stepA, hiA * stepA, stepA], [loB * stepB, hiB * stepB, stepB],
        Math.floor(limit * common + 1e-9))
      if (!pair) return [noWorksheetValues()]
      aUnits = pair[0] / stepA
      bUnits = pair[1] / stepB
    }
    let divisionPlaces = 0
    if (op === '÷') {
      let exact = false
      for (let attempt = 0; attempt < 150; attempt++) {
        bUnits = attempt === 149 ? loB : int(rng, loB, hiB)
        const core = decimalDivisorCore(bUnits)
        const min = Math.ceil(loA / core)
        const max = Math.floor(Math.min(hiA, limit * bUnits * sa / sb) / core + 1e-9)
        if (min > max) continue
        aUnits = int(rng, min, max) * core
        const quotient = (aUnits / sa) / (bUnits / sb)
        const places = Array.from({ length: 7 }, (_, j) => j).find(j => {
          const units = Math.round(quotient * 10 ** j)
          return Number.isSafeInteger(units) && BigInt(aUnits) * BigInt(sb) * 10n ** BigInt(j) === BigInt(units) * BigInt(bUnits) * BigInt(sa)
        })
        if (places === undefined) continue
        divisionPlaces = places
        exact = true
        break
      }
      if (!exact) return [noWorksheetValues()]
    }
    const a = aUnits / sa
    const b = bUnits / sb
    const result = op === '+' ? (aUnits * (common / sa) + bUnits * (common / sb)) / common
      : op === '−' ? (aUnits * (common / sa) - bUnits * (common / sb)) / common
      : op === '×' ? aUnits * bUnits / (sa * sb)
      : Math.round((a / b) * 10 ** divisionPlaces) / 10 ** divisionPlaces
    const places: [number, number] = [pa, pb]
    let item: MathItem
    if (inColumns) {
      item = op === '÷' ? freeDivisionColumnItem(a, b, empty, places, divisionPlaces)
        : columnItem(op, a, b, result, empty, places, twoDigits || decimalMultiplication || columnMultiplication && range.decimals)
    } else {
      const missing = typeId.endsWith('-trou') ? pick(rng, ['a', 'b'] as const) : 'result'
      item = inlineOp(op, a, b, result, missing, places)
    }
    items.push({ ...item, freeOperandPlaces: places, ...(decimalDivision && !empty && { prompt: undefined }) })
  }
  return items
}
