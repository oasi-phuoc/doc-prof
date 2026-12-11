import { COLUMN_MULTIPLICATION_GRID_DIGITS, columnGridColumns, columnItem, decimalColumnDefaults, divisionColumnItem, freeDivisionColumnItem, isColumnMultiplication, isDecimalAddSubColumn, isDecimalColumnDivision, isDecimalColumnDivisor, isDecimalColumnMultiplication,
  MAX_DECIMAL_COLUMN_DIGITS, normalizeColumnLayouts, normalizeDivisionLayouts, resizeColumnGrids, twoDigitMulItem, usesRandomColumnDecimals } from '@/math/column-arith'
import { roundToPlaces } from '@/math/difficulty'
import type { MathItem } from '@/math/types'
import { ADDITION_CARRY_TYPE, SUBTRACTION_EXCHANGE_TYPE, subtractionExchangeItem } from '@/math/guided-practice'
import { recalcTpmLibreItem } from '@/tpm/libre-recalc'
import { isTestColumnType } from './profiles'

function fitsDecimals(number: number, places: number): boolean {
  const scaled = number * 10 ** places
  return Math.abs(scaled - Math.round(scaled)) < 1e-7
}

export function updateColumnCalculation(item: MathItem, exerciseType: string, a: number, b: number):
  { item: MathItem } | { error: string } {
  const op = item.op
  if (!op || !Number.isFinite(a) || !Number.isFinite(b) || a < 0 || b < 0) {
    return { error: 'Saisissez deux nombres positifs ou nuls.' }
  }
  if (op === '−' && a < b) return { error: 'Le premier nombre doit être au moins égal au second.' }
  if (op === '÷' && b === 0) return { error: 'Le diviseur doit être différent de zéro.' }
  if (exerciseType === ADDITION_CARRY_TYPE || exerciseType === SUBTRACTION_EXCHANGE_TYPE) {
    const addition = exerciseType === ADDITION_CARRY_TYPE
    const unitsRequireExchange = addition ? a % 10 + b % 10 >= 10 : a % 10 < b % 10
    if (!Number.isInteger(a) || !Number.isInteger(b) || a < 10 || a > (addition ? 99 : 999) ||
      b < 10 || b > 99 || !unitsRequireExchange) {
      return { error: addition ? 'Choisissez deux entiers à deux chiffres avec une retenue aux unités.'
        : 'Choisissez une soustraction avec un échange aux unités et un second nombre à deux chiffres.' }
    }
    const built = addition ? columnItem('+', a, b, a + b, false)
      : subtractionExchangeItem(a, b, item.subtractionExchange?.guided ?? false)
    return { item: { ...item, ...built } }
  }
  const twoDigits = exerciseType.startsWith('multiplication-2chiffres')
  const test = isTestColumnType(exerciseType)
  const empty = item.layout === 'column-empty' || Boolean(item.blankOperands)
  const columnMultiplication = isColumnMultiplication(exerciseType)
  const decimalDivision = isDecimalColumnDivision(exerciseType)
  if (decimalDivision && !isDecimalColumnDivisor(b)) return { error: 'Saisissez un diviseur entier entre 1 et 9.' }
  const decimalBounds = decimalDivision || Boolean(decimalColumnDefaults(exerciseType))
  const decimalColumnProduct = isDecimalColumnMultiplication(exerciseType)
  const adjustableWidth = columnMultiplication || isDecimalAddSubColumn(exerciseType)
  const randomDecimals = decimalBounds || usesRandomColumnDecimals(exerciseType) && item.freeOperandPlaces?.some(places => places > 0)
  let precision = item.freeOperandPlaces
  if (randomDecimals) {
    const first = (decimalBounds && a === item.a ? precision?.[0] : undefined) ?? [0, 1, 2, 3].find(places => fitsDecimals(a, places))
    const second = decimalDivision ? 0 : (decimalBounds && b === item.b ? precision?.[1] : undefined) ?? [0, 1, 2, 3].find(places => fitsDecimals(b, places))
    if (op === '÷' && second !== 0) return { error: 'Saisissez un diviseur entier.' }
    if (first === undefined || second === undefined) return { error: 'Saisissez au plus trois décimales par nombre.' }
    if (!decimalBounds && !first && !second) return { error: 'Utilisez au moins un nombre décimal.' }
    if ((decimalColumnProduct || columnMultiplication && !twoDigits) && (second > 2 || Math.round(b * 10 ** second) > 99)) {
      return { error: 'Choisissez un second facteur de 9,9 au plus avec une décimale, ou de 0,99 au plus avec deux décimales.' }
    }
    precision = [first, second]
  }
  if (!test && precision) {
    const [pa, pb] = precision
    if (!fitsDecimals(a, pa) || !fitsDecimals(b, pb)) {
      return { error: `Saisissez au plus ${pa} décimale(s) pour le premier nombre et ${pb} pour le second.` }
    }
    if (columnMultiplication && (b >= (twoDigits ? 100 : 10) || twoDigits && b < 10)) {
      return { error: twoDigits ? 'Saisissez un second facteur dont la partie entière a deux chiffres.'
        : 'Saisissez un second facteur inférieur à 10.' }
    }
    const result = op === '+' ? a + b : op === '−' ? a - b : op === '×' ? a * b : a / b
    const places = op === '×' ? pa + pb : Math.max(pa, pb)
    const quotientPlaces = op === '÷'
      ? Array.from({ length: 7 }, (_, i) => i).find(i => fitsDecimals(result, i)) : 0
    if (quotientPlaces === undefined) return { error: 'Choisissez une division dont le quotient est exact avec au plus six décimales.' }
    const resultPlaces = op === '÷' ? quotientPlaces : places
    const width = pa || pb ? MAX_DECIMAL_COLUMN_DIGITS : COLUMN_MULTIPLICATION_GRID_DIGITS
    if (![[a, pa], [b, pb], [result, resultPlaces]].every(([value, decimals]) => value! * 10 ** decimals! < 10 ** width)) {
      return { error: `Le calcul dépasse la grille de ${width} chiffres.` }
    }
    const next = op === '÷' ? freeDivisionColumnItem(a, b, empty, precision, quotientPlaces)
      : columnItem(op, a, b, roundToPlaces(result, places), empty, precision, twoDigits || decimalColumnProduct || columnMultiplication && randomDecimals)
    if (randomDecimals && op === '÷' && !empty) next.prompt = undefined
    const built = adjustableWidth ? resizeColumnGrids([next], columnGridColumns(item.digitsA?.length, exerciseType))[0]
      : (op === '÷' ? normalizeDivisionLayouts([item, next]) : normalizeColumnLayouts([item, next]))[1]
    return { item: { ...item, ...built, libreError: undefined } }
  }
  const decimalMultiplication = exerciseType === 'tpm-mul-mixte' && !Number.isInteger(item.b)
  const maxDigitsB = op === '×' && !twoDigits && !['tpm-mul-mixte', 'tcm-cfr-ex09', 'tcm-cfr-ex10'].includes(exerciseType) ? 9 : 99
  if ((op === '×' || op === '÷') && ((!Number.isInteger(b) && !decimalMultiplication) || b > maxDigitsB || (twoDigits && b < 10))) {
    return { error: twoDigits ? 'Saisissez un multiplicateur à deux chiffres.' : `Saisissez un entier entre ${op === '÷' ? 1 : 0} et ${maxDigitsB}.` }
  }
  const decimal = exerciseType.startsWith('decimaux-') || exerciseType === 'tpm-dec-add-sub' || decimalMultiplication || Boolean(item.decimalPlaces &&
    (op !== '÷' || !Number.isInteger(item.a ?? item.dividend)))
  const places = decimal ? 3 : 0
  if (!fitsDecimals(a, places) || !fitsDecimals(b, places)) {
    return { error: decimal ? 'Saisissez au plus trois décimales.' : 'Saisissez un nombre entier.' }
  }
  const result = op === '+' ? a + b : op === '−' ? a - b : op === '×' ? a * b : a / b
  if (!Number.isFinite(result)) return { error: 'Le résultat dépasse la capacité de la grille.' }
  if (op === '÷' && decimal && !fitsDecimals(result, places)) {
    return { error: 'Choisissez une division dont le quotient est exact avec au plus trois décimales.' }
  }
  if (test) {
    const width = op === '÷' ? 4 : exerciseType.startsWith('tcm-csc') ? 5 : 7
    const digits = (number: number) => String(Number(number.toFixed(6))).replace('.', '').length
    if (Math.max(digits(a), digits(b), digits(op === '÷' && !decimal ? Math.floor(result) : result)) > width) {
      return { error: `Le calcul dépasse la grille de ${width} chiffres.` }
    }
    if (op === '÷' && exerciseType === 'tpm-mul-div-col' && !Number.isInteger(result)) {
      return { error: 'Choisissez une division entière sans reste.' }
    }
    const next = recalcTpmLibreItem({ ...item, a, b }, exerciseType)
    return next.libreError ? { error: next.libreError } : { item: next }
  }
  const built = op === '÷' ? divisionColumnItem(a, b, empty, decimal ? undefined : 0)
    : columnMultiplication ? columnItem('×', a, b, result, empty, [places, 0], twoDigits)
      : twoDigits ? twoDigitMulItem(a, b, empty)
      : columnItem(op, a, b, result, empty)
  if (Math.max(built.digitsA?.length ?? 0, built.digitsResult?.length ?? 0) > COLUMN_MULTIPLICATION_GRID_DIGITS) {
    return { error: 'Le calcul dépasse les neuf colonnes de la grille.' }
  }
  const resultGrid = columnMultiplication ? resizeColumnGrids([built], item.digitsA?.length)[0] : built
  return { item: { ...item, ...resultGrid, libreError: undefined } }
}
