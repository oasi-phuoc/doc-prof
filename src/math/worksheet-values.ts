import { freeDecimalPlaces, isTableMultiplication, MULTIPLICATION_TABLE_RANGE, numberRangeFrom, type NumberRange } from './difficulty'
import { freeArithmeticType } from './free-arithmetic'
import { isOperationTable } from './op-table'
import { FIND_EXTREME, NUMBER_LINE, NUMBER_SEQUENCE, SORT_NUMBERS, comparisonWorkshopVariant } from './numeracy-workshop'
import { comparisonTypes } from './comparison'
import { countingTypes } from './counting'
import { INTEGER_TRACK_RANGES } from './worksheet-practice'
import { isAreaExercise, isPerimeterExercise, isVolumeExercise } from './mesures'
import type { ExerciseBlock } from './types'

const integerTypes = new Set<string>([
  'nombres-chiffres', 'nombres-lettres', 'nombres-pair', 'nombres-decompose', 'nombres-position',
  'nombres-encadrer-10', 'nombres-encadrer-100', ...Object.values(comparisonTypes).filter(type => type !== comparisonTypes.digits && type !== comparisonTypes.lotto),
  FIND_EXTREME, SORT_NUMBERS, NUMBER_LINE,
  countingTypes.bubbles, countingTypes.arrow, countingTypes.interval, 'nombres-intercaler',
])

export type WorksheetValueFields = Pick<ExerciseBlock, 'numberMin' | 'numberMax' | 'numberResultMax' | 'numberDecimals' |
  'numberDecimalPlaces' | 'numberSecondDecimalPlaces'>

type ValueConfig = WorksheetValueFields & Pick<ExerciseBlock, 'exerciseType' | 'numberLibre' | 'numeracyVariant' | 'lineTermCount'>

export function worksheetValueKind(config: ValueConfig) {
  const { exerciseType: type } = config
  if (/^decimaux-(?:mul|div)-ligne$/.test(type)) return undefined
  if (Object.hasOwn(INTEGER_TRACK_RANGES, type)) return 'integer'
  if (freeArithmeticType(type) || /^(?:addition|soustraction)-comparer$/.test(type)) return 'operands'
  if (isOperationTable(type)) return 'table'
  if (isPerimeterExercise(type) || isAreaExercise(type) || isVolumeExercise(type)) return 'measure'
  if (/^conversions-(?:longueur|masse|aire|volume|capacite|temps)$/.test(type)) return 'conversion'
  if (integerTypes.has(type) || /^(?:ranger|extremes|encadrer-10|encadrer-100)$/.test(comparisonWorkshopVariant(type, config.numeracyVariant) ?? '')) return 'integer'
  if (['nombres-comparer', 'nombres-ranger', 'decimaux-comparer', NUMBER_SEQUENCE].includes(type)) return 'number'
}

export function worksheetHasResultMax(kind: ReturnType<typeof worksheetValueKind>) {
  return kind === 'operands' || kind === 'table' || kind === 'measure' || kind === 'conversion'
}

export function worksheetValueRange(config: ValueConfig): NumberRange | undefined {
  const kind = worksheetValueKind(config)
  if (!kind) return undefined
  const saved = numberRangeFrom(config)
  if (!saved && isTableMultiplication(config.exerciseType)) return MULTIPLICATION_TABLE_RANGE
  const defaults = INTEGER_TRACK_RANGES[config.exerciseType]
  const min = saved?.min ?? defaults?.min ?? 1
  const max = saved?.max ?? defaults?.max ?? 100
  const decimals = kind !== 'integer' && (saved?.decimals ?? config.exerciseType.startsWith('decimaux-'))
  const resultMax = config.numberLibre && worksheetHasResultMax(kind) ? config.numberResultMax ?? max : max
  return { min, max, decimals, places: saved?.places ?? 1, secondPlaces: saved?.secondPlaces ?? 1, resultMax }
}

export function worksheetValueError(config: ValueConfig): string | undefined {
  const kind = worksheetValueKind(config)
  if (!kind) return undefined
  const defaults = INTEGER_TRACK_RANGES[config.exerciseType]
  const min = config.numberMin ?? defaults?.min ?? 1
  const max = config.numberMax ?? defaults?.max ?? 100
  const decimals = kind !== 'integer' && !!config.numberDecimals
  if (!Number.isFinite(min) || !Number.isFinite(max) || min < 0 || max < min) {
    return 'Choisissez des bornes positives ou nulles, avec un minimum inférieur ou égal au maximum.'
  }
  if (defaults && Math.floor(max) - Math.ceil(min) < 2) {
    return 'Choisissez une plage d’au moins trois entiers pour tracer la droite.'
  }
  const resultMax = config.numberResultMax
  if (worksheetHasResultMax(kind) && resultMax != null && (!Number.isFinite(resultMax) || resultMax < 0)) {
    return 'Choisissez un résultat maximal positif ou nul.'
  }
  if (/^nombres-(?:chiffres|lettres|position|decompose)$/.test(config.exerciseType) && max > 9999) {
    return 'Pour cet exercice, choisissez une valeur maximale de 9 999.'
  }
  const minimumForType = config.exerciseType === 'nombres-position' ? 10 : config.exerciseType === 'nombres-decompose' ? 11 : 0
  const places = decimals ? freeDecimalPlaces(config.numberDecimalPlaces) : 0
  const second = kind === 'operands' && decimals ? freeDecimalPlaces(config.numberSecondDecimalPlaces) : places
  for (const precision of new Set([places, second])) {
    const scale = 10 ** precision
    const first = Math.max(kind === 'measure' ? 1 : minimumForType, Math.ceil(min * scale - 1e-9))
    const last = Math.floor(max * scale + 1e-9)
    if (!Number.isSafeInteger(last) || first > last) return 'La plage ne contient aucune valeur utilisable avec cette précision.'
  }
}
