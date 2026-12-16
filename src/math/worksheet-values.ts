import { freeDecimalPlaces, isTableMultiplication, MAX_FREE_DECIMAL_PLACES, MULTIPLICATION_TABLE_RANGE, numberRangeFrom, type NumberRange } from './difficulty'
import { freeArithmeticType } from './free-arithmetic'
import { COLUMN_MULTIPLICATION_GRID_DIGITS, DECIMAL_DIVISION_COLUMN_RANGE, decimalColumnDefaults, hasTwoDigitMultiplier, isColumnDivision, isColumnMultiplication, isDecimalColumnDivision, isDecimalColumnDivisor, isDecimalColumnMultiplication, MAX_DECIMAL_COLUMN_DIGITS, MAX_DECIMAL_COLUMN_MULTIPLIER, usesRandomColumnDecimals } from './column-arith'
import { FRACTION_VALUE_TYPES } from './fraction-exercises'
import { isGeometryStoryProblem } from './geometry-story-problems'
import { isGroupedProblem } from './grouped-problems'
import { isOperationTable } from './op-table'
import { DECIMAL_NUMBER_LINE, FIND_EXTREME, NUMBER_LINE, NUMBER_SEQUENCE, SORT_NUMBERS, comparisonWorkshopVariant } from './numeracy-workshop'
import { comparisonTypes } from './comparison'
import { countingTypes } from './counting'
import { COUNT_COLLECTIONS, COUNTING_COLLECTION_MAX, COUNTING_COLLECTION_RANGE } from './counting-collections'
import { DIVISION_PICTURE_DEFAULT_MIN, DIVISION_PICTURE_MAX_TOTAL, divisionPictureStyle, ILLUSTRATED_DIVISION } from './illustrated-division'
import { CROSSED_DIVISIONS, CROSSED_NUMBERS, INTEGER_TRACK_RANGES } from './worksheet-practice'
import { isAreaExercise, isPerimeterExercise, isVolumeExercise, PERIMETER_DEFAULT_RANGE } from './mesures'
import { PARK_PERIMETER } from './park-perimeter'
import { HIDDEN_PERIMETERS } from './measurement-workshop'
import { geometryPractice } from './geometry-curriculum-practice'
import { CHOCOLATE_BAR_MIN_SIDE, CHOCOLATE_PORTION_MAX, DESSERT_TRAY_MAX_COLUMNS, DESSERT_TRAY_MAX_ROWS, pictureMathTypes } from './arithmetic-pictures'
import { FISHING_ADDITION, FISHING_DIVISION, FISHING_MULTIPLICATION, HUNT_DIVIDEND_MAX, HUNT_DIVISOR_MAX, MISSING_NUMBER_TYPES, PICTURE_ADDITIONS, PICTURE_ADDITION_MAX_TOTAL } from './illustrated-arithmetic'
import { mentalTypes } from './mental-practice'
import { DIVISION_MOSAIC, PRODUCT_MOSAIC } from './product-mosaic'
import { REPEATED_ADDITION } from './number-representations'
import { COMMON_NUMBER_LISTS, COMMON_NUMBER_MAX } from './common-number-lists'
import { CONNECT_NUMBERS } from './number-reading'
import { hasPythagorasValues, PYTHAGORAS_CHECK, PYTHAGORAS_GRID } from './pythagoras'
import { hasConversionPracticeValues } from './conversion-practice'
import { REDUCTION_EXERCISE } from './reduction-practice'
import { isExpressionEvaluation } from './evaluate-expressions'
import { PRIORITIES_EXERCISE } from './power-practice'
import { PRIORITY_PLACE_GROUPS, PRIORITY_REWRITE, PRIORITY_VALUE_MAX, PRIORITY_VALUE_MIN } from './priority-calculation'
import { READ_TEMPERATURE, RELATIVE_ADD_LINE, RELATIVE_AXIS_LIMIT, RELATIVE_LINE, RELATIVE_MISSING_PRODUCT, RELATIVE_SUBTRACT_LINE } from './relative-practice'
import type { ExerciseBlock } from './types'

const integerTypes = new Set<string>([
  'nombres-chiffres', 'nombres-lettres', 'nombres-pair', 'nombres-decompose', 'nombres-position',
  'nombres-encadrer-10', 'nombres-encadrer-100', ...Object.values(comparisonTypes).filter(type => type !== comparisonTypes.digits && type !== comparisonTypes.lotto),
  'multiples-reconnaitre', 'relatifs-comparer',
  FIND_EXTREME, SORT_NUMBERS, NUMBER_LINE,
  COUNT_COLLECTIONS, CONNECT_NUMBERS,
  countingTypes.matching, countingTypes.write, countingTypes.choice, countingTypes.tiles,
  countingTypes.bubbles, countingTypes.arrow, countingTypes.interval, 'nombres-intercaler',
])

const relativeCalculationValues = new Set([
  RELATIVE_ADD_LINE, RELATIVE_SUBTRACT_LINE, RELATIVE_MISSING_PRODUCT, 'relatifs-add', 'relatifs-addition', 'relatifs-soustraction',
  'relatifs-mul', 'relatifs-comparer', 'relatifs-terme-manquant',
])
const relativeReadingValues = new Set([RELATIVE_LINE, READ_TEMPERATURE, 'relatifs-variation-temperature'])
const perimeterLengthActivities = new Set([PARK_PERIMETER, HIDDEN_PERIMETERS, geometryPractice.sharedPerimeter, 'perimetres-composees'])

const activityBounds: Readonly<Partial<Record<string, readonly [number, number]>>> = {
  [PICTURE_ADDITIONS]: [1, PICTURE_ADDITION_MAX_TOTAL - 1],
  'estimation-dizaine': [1, 100], 'estimation-centaine': [1, 100],
  'estimation-somme': [1, 100], 'estimation-difference': [1, 100],
  [PYTHAGORAS_GRID]: [2, 9],
  'addition-decompose': [1, 100], 'soustraction-decompose': [1, 100],
  'addition-nombres-prioritaires': [2, 23], 'decimaux-nombres-prioritaires': [0, 1],
  [REPEATED_ADDITION]: [1, 12],
  [FISHING_ADDITION]: [0, 100], [FISHING_MULTIPLICATION]: [2, 90],
  [FISHING_DIVISION]: [4, HUNT_DIVIDEND_MAX],
  [pictureMathTypes.pyramid]: [0, 25], [pictureMathTypes.productPyramid]: [1, 5],
  [pictureMathTypes.multiplicationImages]: [1, 12], [pictureMathTypes.grids]: [2, 12],
  [pictureMathTypes.dessertTrays]: [1, DESSERT_TRAY_MAX_ROWS], [pictureMathTypes.chocolate]: [1, 12],
  [pictureMathTypes.chocolateDivision]: [2 * CHOCOLATE_BAR_MIN_SIDE ** 2, DIVISION_PICTURE_MAX_TOTAL],
  [MISSING_NUMBER_TYPES.multiplication]: [1, 12], [MISSING_NUMBER_TYPES.division]: [1, 100],
  [mentalTypes.butterfly]: [1, 12], [mentalTypes.closestProducts]: [1, 12], [mentalTypes.closestQuotients]: [4, 999],
  [mentalTypes.ladybugs]: [4, 144],
  [CROSSED_NUMBERS]: [2, 12], [CROSSED_DIVISIONS]: [2, 999], [PRODUCT_MOSAIC]: [1, 12], [DIVISION_MOSAIC]: [2, 144],
  'problemes-addition': [0, 100], 'problemes-soustraction': [0, 100],
  'problemes-add-sub': [0, 100], 'problemes-multiplication': [0, 100],
  'problemes-division': [0, 100], 'problemes-melange': [0, 100],
  'multiples-diviseurs': [1, 50],
  [COMMON_NUMBER_LISTS]: [1, COMMON_NUMBER_MAX],
  'multiples-pgcd': [2, 100], 'multiples-ppcm': [2, 100],
  'proportion-problemes': [1, 120], 'proportion-de': [1, 120], 'proportion-var': [1, 120],
  'puissances-calcul': [1, 10], 'puissances-10': [1, 4], 'puissances-racine': [4, 144],
  ...Object.fromEntries([...relativeCalculationValues, ...relativeReadingValues].map(type => [type, [1, 10] as const])),
  'expressions-evaluer-avances': [0, 100], 'expressions-produits': [0, 20],
  'expressions-developper': [0, 20], 'expressions-factoriser': [0, 100],
  'expressions-distribuer': [0, 20], 'expressions-double-distribuer': [0, 20],
  'expressions-identites': [0, 20], 'expressions-factoriser-litteral': [0, 100],
  'equations-simple': [0, 100], 'equations-deux-cotes': [0, 100], 'equations-fractions': [0, 100],
}

export type WorksheetValueFields = Pick<ExerciseBlock, 'numberMin' | 'numberMax' | 'numberSecondMin' | 'numberSecondMax' |
  'numberResultMax' | 'numberDecimals' |
  'numberDecimalPlacesMin' | 'numberDecimalPlaces' | 'numberSecondDecimalPlacesMin' | 'numberSecondDecimalPlaces'>

type ValueConfig = WorksheetValueFields & Pick<ExerciseBlock, 'exerciseType' | 'numberLibre' | 'numeracyVariant' | 'lineTermCount'>

const binaryProductActivities = new Set<string>([pictureMathTypes.multiplicationImages, pictureMathTypes.grids,
  pictureMathTypes.dessertTrays, FISHING_MULTIPLICATION, PRODUCT_MOSAIC, mentalTypes.butterfly,
  mentalTypes.closestProducts, MISSING_NUMBER_TYPES.multiplication])

export function worksheetOperandOperation(type: string): '+' | '−' | '×' | '÷' | '^' | undefined {
  if (type === 'puissances-calcul') return '^'
  const op = freeArithmeticType(type)
  if (op === '+' || op === '−') return op
  if (type === 'addition-comparer' || type === PICTURE_ADDITIONS) return '+'
  if (type === 'soustraction-comparer') return '−'
  if (op === '×' || binaryProductActivities.has(type)) return '×'
  if (op === '÷' || type === MISSING_NUMBER_TYPES.division || type === ILLUSTRATED_DIVISION ||
    type === FISHING_DIVISION || type === pictureMathTypes.chocolateDivision || type === mentalTypes.closestQuotients ||
    type === DIVISION_MOSAIC || type === mentalTypes.ladybugs) return '÷'
}

export function worksheetValueKind(config: ValueConfig) {
  const { exerciseType: type } = config
  if (isGeometryStoryProblem(type)) return 'geometry-story'
  if (FRACTION_VALUE_TYPES.has(type)) return 'fractions'
  if (isGroupedProblem(type) && type !== 'problemes-horaires') return 'problem'
  if (type === PRIORITIES_EXERCISE || type === PRIORITY_REWRITE || type === PRIORITY_PLACE_GROUPS) return 'priority'
  if (type === REDUCTION_EXERCISE) return 'reduction'
  if (isExpressionEvaluation(type)) return 'evaluation'
  if (Object.hasOwn(INTEGER_TRACK_RANGES, type)) return 'integer'
  if (isColumnMultiplication(type)) return 'column-multiplication'
  if (relativeReadingValues.has(type) || type === 'relatifs-comparer') return 'integer'
  if (type === ILLUSTRATED_DIVISION || Object.hasOwn(activityBounds, type)) return 'bounded-activity'
  if (freeArithmeticType(type) || /^(?:addition|soustraction)-comparer$/.test(type)) return 'operands'
  if (isOperationTable(type)) return 'table'
  if (type === PYTHAGORAS_CHECK) return 'number'
  if (perimeterLengthActivities.has(type)) return 'perimeter-lengths'
  if (isPerimeterExercise(type) || isAreaExercise(type) || isVolumeExercise(type) || hasPythagorasValues(type)) return 'measure'
  if (/^conversions-(?:longueur|masse|aire|volume|capacite|temps)$/.test(type) || hasConversionPracticeValues(type)) return 'conversion'
  if (integerTypes.has(type) || /^(?:ranger|extremes|encadrer-10|encadrer-100)$/.test(comparisonWorkshopVariant(type, config.numeracyVariant) ?? '')) return 'integer'
  if (['nombres-comparer', 'nombres-ranger', 'decimaux-comparer', DECIMAL_NUMBER_LINE, countingTypes.decimalArrow, NUMBER_SEQUENCE].includes(type)) return 'number'
}

export function worksheetAllowsDecimals(config: ValueConfig): boolean {
  const kind = worksheetValueKind(config)
  return kind != null && kind !== 'integer' && kind !== 'bounded-activity' && kind !== 'geometry-story' && kind !== 'fractions' &&
    !(freeArithmeticType(config.exerciseType) && !config.exerciseType.startsWith('decimaux-')) &&
    !/^(?:addition|soustraction)-comparer$/.test(config.exerciseType)
}

export function compatibleWorksheetValues(source: ValueConfig, target: ValueConfig): boolean {
  const kind = worksheetValueKind(source)
  return kind != null && kind === worksheetValueKind(target) &&
    worksheetAllowsDecimals(source) === worksheetAllowsDecimals(target) &&
    worksheetOperandOperation(source.exerciseType) === worksheetOperandOperation(target.exerciseType) &&
    Boolean(decimalColumnDefaults(source.exerciseType)) === Boolean(decimalColumnDefaults(target.exerciseType)) &&
    isDecimalColumnDivision(source.exerciseType) === isDecimalColumnDivision(target.exerciseType) &&
    (source.exerciseType === target.exerciseType || kind === 'operands' && Boolean(freeArithmeticType(target.exerciseType)))
}

export function worksheetHasResultMax(kind: ReturnType<typeof worksheetValueKind>) {
  return kind === 'operands' || kind === 'column-multiplication' || kind === 'bounded-activity' ||
    kind === 'table' || kind === 'measure' || kind === 'conversion'
}

function columnMultiplicationRange(config: ValueConfig) {
  const twoDigits = hasTwoDigitMultiplier(config.exerciseType)
  const min = config.numberMin ?? 11
  const max = config.numberMax ?? 999
  const secondMin = config.numberSecondMin ?? (twoDigits ? 11 : 2)
  const secondMax = config.numberSecondMax ?? (twoDigits ? 99 : 9)
  return {
    min, max, secondMin, secondMax, decimals: false,
    places: 0, secondPlaces: 0,
    resultMax: config.numberResultMax,
  }
}

function divisionPictureRange(config: ValueConfig) {
  const { capacityMin, capacityMax } = divisionPictureStyle(config.numeracyVariant)
  return {
    min: config.numberMin ?? DIVISION_PICTURE_DEFAULT_MIN,
    max: config.numberMax ?? DIVISION_PICTURE_MAX_TOTAL,
    secondMin: config.numberSecondMin ?? capacityMin,
    secondMax: config.numberSecondMax ?? capacityMax,
    decimals: false,
    resultMax: config.numberResultMax,
  }
}

export function worksheetValueRange(config: ValueConfig, includeActivityDefaults = true): NumberRange | undefined {
  const kind = worksheetValueKind(config)
  if (!kind) return undefined
  if (kind === 'fractions') {
    if (!config.numberLibre && !includeActivityDefaults) return undefined
    return { min: config.numberMin ?? 1, max: config.numberMax ?? 11, decimals: false,
      secondMin: config.numberSecondMin ?? 2, secondMax: config.numberSecondMax ?? 12 }
  }
  if (kind === 'geometry-story') {
    if (!config.numberLibre && !includeActivityDefaults) return undefined
    return { min: config.numberMin ?? 1, max: config.numberMax ?? 30, decimals: false }
  }
  if (kind === 'problem') {
    if (!includeActivityDefaults && !config.numberLibre) return undefined
    return { min: config.numberMin ?? 0, max: config.numberMax ?? 100, decimals: config.numberDecimals ?? true, places: freeDecimalPlaces(config.numberDecimalPlaces ?? 2) }
  }
  if (kind === 'priority') return {
    min: config.numberMin ?? PRIORITY_VALUE_MIN, max: config.numberMax ?? PRIORITY_VALUE_MAX,
    decimals: config.numberDecimals ?? config.numeracyVariant === 'decimaux',
    places: freeDecimalPlaces(config.numberDecimalPlaces),
  }
  if (kind === 'evaluation' || kind === 'reduction') return {
    min: config.numberMin ?? 1, max: config.numberMax ?? (kind === 'reduction' ? 20 : 10),
    decimals: config.numberDecimals ?? config.numeracyVariant === 'decimaux', places: freeDecimalPlaces(config.numberDecimalPlaces),
  }
  if (kind === 'column-multiplication') return columnMultiplicationRange(config)
  const type = config.exerciseType
  if (kind === 'perimeter-lengths' || isPerimeterExercise(type)) return !config.numberLibre && config.numberMin == null &&
    config.numberMax == null && config.numberDecimals == null && config.numberDecimalPlaces == null && config.numberResultMax == null
    ? PERIMETER_DEFAULT_RANGE : {
    min: config.numberMin ?? PERIMETER_DEFAULT_RANGE.min,
    max: config.numberMax ?? PERIMETER_DEFAULT_RANGE.max,
    decimals: config.numberDecimals ?? PERIMETER_DEFAULT_RANGE.decimals,
    places: freeDecimalPlaces(config.numberDecimalPlaces ?? PERIMETER_DEFAULT_RANGE.places),
    resultMax: kind === 'measure' ? config.numberResultMax : undefined,
  }
  if (type === 'puissances-calcul') return {
    min: config.numberMin ?? 1, max: config.numberMax ?? 10, decimals: false,
    secondMin: config.numberSecondMin ?? 1, secondMax: config.numberSecondMax ?? 4, resultMax: config.numberResultMax,
  }
  if (relativeReadingValues.has(type) || relativeCalculationValues.has(type)) {
    if (!config.numberLibre && !includeActivityDefaults && relativeReadingValues.has(type)) return undefined
    return { min: config.numberMin ?? 1, max: config.numberMax ?? 10, decimals: false, resultMax: config.numberResultMax }
  }
  if (isDecimalColumnDivision(type)) {
    const defaults = DECIMAL_DIVISION_COLUMN_RANGE
    return {
      min: config.numberMin ?? defaults.min, max: config.numberMax ?? defaults.max,
      decimals: config.numberDecimals ?? defaults.decimals, resultMax: config.numberResultMax,
      places: freeDecimalPlaces(config.numberDecimalPlaces ?? defaults.places), secondPlaces: 0,
      secondMin: isDecimalColumnDivisor(config.numberSecondMin) ? config.numberSecondMin : defaults.secondMin,
      secondMax: isDecimalColumnDivisor(config.numberSecondMax) ? config.numberSecondMax : defaults.secondMax,
    }
  }
  const columnDefaults = decimalColumnDefaults(type)
  if (columnDefaults) {
    const multiplication = isDecimalColumnMultiplication(type)
    const firstMax = multiplication && config.numberDecimalPlacesMin === undefined ? undefined : config.numberDecimalPlaces
    const secondMax = multiplication && config.numberSecondDecimalPlacesMin === undefined ? undefined : config.numberSecondDecimalPlaces
    return {
      ...columnDefaults,
      min: config.numberMin ?? columnDefaults.min, max: config.numberMax ?? columnDefaults.max,
      secondMin: config.numberSecondMin ?? columnDefaults.secondMin ?? columnDefaults.min,
      secondMax: config.numberSecondMax ?? columnDefaults.secondMax ?? columnDefaults.max,
      decimals: config.numberDecimals ?? columnDefaults.decimals, resultMax: config.numberResultMax,
      minPlaces: config.numberDecimalPlacesMin ?? columnDefaults.minPlaces, places: firstMax ?? columnDefaults.places,
      secondMinPlaces: config.numberSecondDecimalPlacesMin ?? columnDefaults.secondMinPlaces,
      secondPlaces: secondMax ?? columnDefaults.secondPlaces,
    }
  }
  if (!includeActivityDefaults && !config.numberLibre && config.numberResultMax == null &&
      (type === DECIMAL_NUMBER_LINE || type === countingTypes.decimalArrow ||
        hasPythagorasValues(type) || hasConversionPracticeValues(type) ||
        [countingTypes.matching, countingTypes.write, countingTypes.choice, countingTypes.tiles].some(id => id === type) ||
        /^decimaux-(?:mul|div)-ligne$/.test(type))) return undefined
  if (type === ILLUSTRATED_DIVISION) return divisionPictureRange(config.numberLibre || config.numberResultMax != null ? config : {
    exerciseType: type, numeracyVariant: config.numeracyVariant,
  })
  if (type === COUNT_COLLECTIONS) return config.numberLibre ? {
    ...COUNTING_COLLECTION_RANGE,
    min: config.numberMin ?? COUNTING_COLLECTION_RANGE.min,
    max: config.numberMax ?? COUNTING_COLLECTION_RANGE.max,
  } : COUNTING_COLLECTION_RANGE
  const operation = worksheetOperandOperation(type)
  const independent = config.numberSecondMin != null || config.numberSecondMax != null
  if (kind === 'bounded-activity') {
    if (!config.numberLibre && !includeActivityDefaults && config.numberResultMax == null) return undefined
    const [defaultMin, defaultMax] = activityBounds[type]!
    const min = config.numberMin ?? defaultMin
    const max = config.numberMax ?? defaultMax
    const isQuotientActivity = type === FISHING_DIVISION || type === mentalTypes.closestQuotients || type === DIVISION_MOSAIC || type === mentalTypes.ladybugs
    const secondMin = isQuotientActivity ? 2 : type === pictureMathTypes.chocolateDivision ? 1 : min
    const secondMax = type === FISHING_DIVISION ? HUNT_DIVISOR_MAX : type === pictureMathTypes.chocolateDivision ? CHOCOLATE_PORTION_MAX
      : type === pictureMathTypes.dessertTrays ? DESSERT_TRAY_MAX_COLUMNS
      : isQuotientActivity ? 12
      : type === MISSING_NUMBER_TYPES.division ? 10 : max
    return { min, max, decimals: false, resultMax: config.numberResultMax,
      ...(operation && (includeActivityDefaults || independent || isQuotientActivity || type === pictureMathTypes.chocolateDivision) &&
        { secondMin: config.numberSecondMin ?? secondMin, secondMax: config.numberSecondMax ?? secondMax }) }
  }
  const decimalValues = type === 'decimaux-comparer' || type === DECIMAL_NUMBER_LINE || type === countingTypes.decimalArrow
  const saved = numberRangeFrom(decimalValues ? {
    ...config, numberDecimals: config.numberDecimals ?? true, numberDecimalPlaces: config.numberDecimalPlaces ?? 2,
  } : config)
  if (!saved && isTableMultiplication(config.exerciseType)) return { ...MULTIPLICATION_TABLE_RANGE, resultMax: config.numberResultMax }
  const defaults = INTEGER_TRACK_RANGES[config.exerciseType]
  const min = saved?.min ?? defaults?.min ?? 1
  const max = saved?.max ?? defaults?.max ?? 100
  const decimals = worksheetAllowsDecimals(config) && (saved?.decimals ?? config.exerciseType.startsWith('decimaux-'))
  const columnDecimals = usesRandomColumnDecimals(type)
  const integerDivisor = isColumnDivision(type)
  const secondMin = config.numberSecondMin ?? (integerDivisor ? 2 : min)
  const secondMax = config.numberSecondMax ?? (integerDivisor ? 12 : operation === '÷' && !saved ? 12 : max)
  const resultMax = worksheetHasResultMax(kind) ? config.numberResultMax : max
  return { min, max, decimals, places: hasPythagorasValues(type) ? Math.min(1, saved?.places ?? 1)
    : columnDecimals ? 3 : saved?.places ?? (decimalValues ? 2 : 1),
    secondPlaces: integerDivisor ? 0 : columnDecimals ? 3 : saved?.secondPlaces ?? 1, resultMax,
    ...(operation && { secondMin, secondMax }) }
}

export function worksheetValueError(config: ValueConfig): string | undefined {
  const kind = worksheetValueKind(config)
  if (!kind) return undefined
  if (kind === 'fractions') {
    const { min, max, secondMin = 2, secondMax = 12 } = worksheetValueRange(config)!
    if (![min, max, secondMin, secondMax].every(Number.isInteger) || min < 1 || max > 11 ||
      min > max || secondMin < 2 || secondMax > 12 || secondMin > secondMax || min >= secondMax) {
      return 'Choisissez un numérateur de 1 à 11 et un dénominateur de 2 à 12, avec au moins une fraction possible.'
    }
    return undefined
  }
  if (kind === 'priority') {
    const { min, max, decimals, places } = worksheetValueRange(config)!
    if (!Number.isFinite(min) || !Number.isFinite(max) || min < PRIORITY_VALUE_MIN || max > PRIORITY_VALUE_MAX || min > max) {
      return 'Choisissez des bornes entre 1 et 10, du minimum au maximum.'
    }
    const scale = 10 ** (decimals ? places ?? 1 : 0)
    if (Math.ceil(min * scale - 1e-9) > Math.floor(max * scale + 1e-9)) {
      return 'La plage ne contient aucune valeur utilisable avec cette précision.'
    }
    return undefined
  }
  if (kind === 'problem') {
    const { numberMin = 0, numberMax = Number.MAX_SAFE_INTEGER / 1000 } = config
    if (!Number.isFinite(numberMin) || !Number.isFinite(numberMax) || numberMin < 0 || numberMax < numberMin) {
      return 'Choisissez des bornes positives ou nulles, avec un minimum inférieur ou égal au maximum.'
    }
    const count = config.numberDecimals === false ? 0 : freeDecimalPlaces(config.numberDecimalPlaces ?? 2)
    const scale = count && config.exerciseType === 'problemes-argent' ? 20 : 10 ** count
    const first = Math.ceil(numberMin * scale - 1e-9)
    const last = Math.floor(numberMax * scale + 1e-9)
    if (!Number.isSafeInteger(last) || first > last) return 'La plage ne contient aucune valeur utilisable avec cette précision.'
    return undefined
  }
  if (config.exerciseType === pictureMathTypes.chocolateDivision) {
    const low = config.numberSecondMin ?? 1
    const high = config.numberSecondMax ?? CHOCOLATE_PORTION_MAX
    if (!Number.isInteger(low) || !Number.isInteger(high) || low < 1 || low > high || high > CHOCOLATE_PORTION_MAX) {
      return `Choisissez des portions entre 1 et ${CHOCOLATE_PORTION_MAX} carrés.`
    }
  }
  if (config.exerciseType === ILLUSTRATED_DIVISION) {
    const { min, max, secondMin, secondMax, resultMax } = divisionPictureRange(config)
    const { capacityMin, capacityMax } = divisionPictureStyle(config.numeracyVariant)
    const valid = (low: number, high: number, lowerLimit: number, upperLimit: number) =>
      Number.isInteger(low) && Number.isInteger(high) && low >= lowerLimit && high <= upperLimit && low <= high
    if (!valid(min, max, 1, DIVISION_PICTURE_MAX_TOTAL)) return `Choisissez un total entre 1 et ${DIVISION_PICTURE_MAX_TOTAL} et des bornes dans l’ordre.`
    if (!valid(secondMin, secondMax, capacityMin, capacityMax)) return `Choisissez une capacité entre ${capacityMin} et ${capacityMax} et des bornes dans l’ordre.`
    if (resultMax != null && (!Number.isInteger(resultMax) || resultMax < 0)) return 'Choisissez un résultat maximal entier et positif ou nul.'
    return undefined
  }
  if ([RELATIVE_ADD_LINE, RELATIVE_SUBTRACT_LINE, READ_TEMPERATURE, 'relatifs-variation-temperature', RELATIVE_LINE].includes(config.exerciseType) &&
      (config.numberMax ?? 10) > RELATIVE_AXIS_LIMIT) {
    return `Choisissez un maximum de ${RELATIVE_AXIS_LIMIT} pour que les graduations restent lisibles.`
  }
  if (config.exerciseType === COUNT_COLLECTIONS) {
    const low = config.numberMin ?? COUNTING_COLLECTION_RANGE.min
    const high = config.numberMax ?? COUNTING_COLLECTION_RANGE.max
    if (!Number.isInteger(low) || !Number.isInteger(high) || low < 1 || high > COUNTING_COLLECTION_MAX || low > high) {
      return `Choisissez deux nombres entiers entre 1 et ${COUNTING_COLLECTION_MAX}, avec un minimum inférieur ou égal au maximum.`
    }
    return undefined
  }
  if (config.exerciseType === CONNECT_NUMBERS &&
      (!Number.isInteger(config.numberMin ?? 1) || !Number.isInteger(config.numberMax ?? 100) ||
        (config.numberMin ?? 1) < 1 || (config.numberMax ?? 100) > 100)) {
    return 'Choisissez deux nombres entiers entre 1 et 100.'
  }
  const decimalDivision = isDecimalColumnDivision(config.exerciseType)
  if (decimalDivision && [config.numberSecondMin, config.numberSecondMax].some(value => value !== undefined && !isDecimalColumnDivisor(value))) {
    return 'Choisissez un diviseur entier entre 1 et 9.'
  }
  const variableRange = decimalColumnDefaults(config.exerciseType) ? worksheetValueRange(config) : undefined
  if (variableRange?.decimals) {
    const { minPlaces = 0, places = 3, secondMinPlaces = 0, secondPlaces = 3 } = variableRange
    if (isDecimalColumnMultiplication(config.exerciseType) &&
      (![minPlaces, places].every(value => value === 0 || value === 3) ||
        ![secondMinPlaces, secondPlaces].every(value => value === 1 || value === 2))) {
      return 'Choisissez 0 ou 3 décimales pour le premier facteur et 1 ou 2 pour le second.'
    }
    if ([[minPlaces, places], [secondMinPlaces, secondPlaces]].some(([low, high]) =>
      !Number.isInteger(low) || !Number.isInteger(high) || low! < 0 || low! > high! || high! > MAX_FREE_DECIMAL_PLACES)) {
      return 'Choisissez des bornes de décimales entre 0 et 3, du minimum au maximum.'
    }
  }
  const defaults = INTEGER_TRACK_RANGES[config.exerciseType]
  const columnRange = kind === 'column-multiplication' ? columnMultiplicationRange(config) : undefined
  const activityRange = activityBounds[config.exerciseType]
  const min = columnRange?.min ?? config.numberMin ?? activityRange?.[0] ?? defaults?.min ?? 1
  const max = columnRange?.max ?? config.numberMax ?? activityRange?.[1] ?? defaults?.max ?? (kind === 'evaluation' ? 10 : kind === 'reduction' ? 20 : 100)
  const decimals = variableRange?.decimals ?? (worksheetAllowsDecimals(config) && (config.numberDecimals ?? decimalDivision))
  if (!Number.isFinite(min) || !Number.isFinite(max) || min < 0 || max < min) {
    return 'Choisissez des bornes positives ou nulles, avec un minimum inférieur ou égal au maximum.'
  }
  if (defaults && Math.floor(max) - Math.ceil(min) < 2) {
    return 'Choisissez une plage d’au moins trois entiers pour tracer la droite.'
  }
  if (kind === 'reduction' && max < 10 ** -(decimals ? freeDecimalPlaces(config.numberDecimalPlaces) : 0)) {
    return 'Choisissez une plage qui contient au moins un coefficient positif.'
  }
  const resultMax = config.numberResultMax
  if (worksheetHasResultMax(kind) && resultMax != null && (!Number.isFinite(resultMax) || resultMax < 0)) {
    return 'Choisissez un résultat maximal positif ou nul.'
  }
  if (/^nombres-(?:chiffres|lettres|position|decompose)$/.test(config.exerciseType) && max > 9999) {
    return 'Pour cet exercice, choisissez une valeur maximale de 9 999.'
  }
  const minimumForType = config.exerciseType === 'nombres-position' ? 10 : config.exerciseType === 'nombres-decompose' ? 11 : 0
  const columnDecimals = usesRandomColumnDecimals(config.exerciseType)
  const integerDivisor = isColumnDivision(config.exerciseType) || decimalDivision
  const places = decimals ? variableRange?.places ?? (columnDecimals ? 3 : freeDecimalPlaces(config.numberDecimalPlaces)) : 0
  const second = integerDivisor || !decimals ? 0 : variableRange?.secondPlaces ?? columnRange?.secondPlaces ?? (columnDecimals ? places : decimals && (kind === 'operands' || columnRange)
    ? freeDecimalPlaces(config.numberSecondDecimalPlaces) : places)
  if (columnRange) {
    const { secondMin, secondMax } = columnRange
    const twoDigits = hasTwoDigitMultiplier(config.exerciseType)
    const upper = decimals && !twoDigits ? MAX_DECIMAL_COLUMN_MULTIPLIER : (twoDigits ? 100 : 10) - 10 ** -second
    if (!Number.isFinite(secondMin) || !Number.isFinite(secondMax) || secondMin > secondMax ||
        secondMin < (twoDigits ? 10 : 0) || secondMax > upper || second === 0 && (!Number.isInteger(secondMin) || !Number.isInteger(secondMax))) {
      return `Choisissez des bornes entre ${twoDigits ? 10 : 0} et ${upper.toString().replace('.', ',')} pour le second facteur.`
    }
    const digits = second || places ? MAX_DECIMAL_COLUMN_DIGITS : COLUMN_MULTIPLICATION_GRID_DIGITS
    const largestScaled = Math.max(max * 10 ** places, secondMax * 10 ** second,
      Math.min(columnRange.resultMax ?? Infinity, max * secondMax) * 10 ** (places + second))
    if (largestScaled >= 10 ** digits) {
      return `Le calcul dépasse la grille de ${digits} chiffres.`
    }
  }
  const operation = worksheetOperandOperation(config.exerciseType)
  const range = operation && worksheetValueRange({ ...config, numberLibre: true })
  const secondMin = (variableRange ?? range)?.secondMin ?? min
  const secondMax = (variableRange ?? range)?.secondMax ?? max
  if (operation === '^') {
    if (![min, max, secondMin, secondMax].every(Number.isSafeInteger) || min < 1 || max > 999) {
      return 'Choisissez des bases entières entre 1 et 999 et des exposants entiers.'
    }
    if (secondMin < 1 || secondMax > 15 || secondMin > secondMax) return 'Choisissez des exposants de 1 à 15, du minimum au maximum.'
    if (!Number.isSafeInteger(max ** secondMax) && resultMax == null) return 'Réduisez la base ou l’exposant pour obtenir des résultats exacts.'
    if (resultMax != null && min ** secondMin > resultMax) return 'Le résultat maximal est trop petit pour ces puissances.'
  }
  if (operation && !columnRange && (!Number.isFinite(secondMin) || !Number.isFinite(secondMax) || secondMin < 0 || secondMax < secondMin)) {
    return `Choisissez des bornes positives ou nulles et dans l’ordre pour ${operation === '÷' ? 'le diviseur' : 'le deuxième nombre'}.`
  }
  if (integerDivisor && (!Number.isInteger(secondMin) || !Number.isInteger(secondMax) || secondMin < 1)) {
    return 'Choisissez des bornes entières et positives pour le diviseur.'
  }
  const checkedRanges: [number, number, number, number][] = [[min, max, places, kind === 'measure' || kind === 'perimeter-lengths' ? 1 : minimumForType]]
  if (operation || variableRange || second !== places) checkedRanges.push([secondMin, secondMax, second, operation === '÷' ? 1 : minimumForType])
  for (const [low, high, precision, minimum] of checkedRanges) {
    const scale = 10 ** precision
    const first = Math.max(minimum, Math.ceil(low * scale - 1e-9))
    const last = Math.floor(high * scale + 1e-9)
    if (!Number.isSafeInteger(last) || first > last) return 'La plage ne contient aucune valeur utilisable avec cette précision.'
  }
}
