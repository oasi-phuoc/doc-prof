import { mathGlossaryCompletionBank } from './glossary-banks'
import { geometryStoryItems, isGeometryStoryProblem } from './geometry-story-problems'
import { FRACTION_OPERATIONS, fractionComparisonItems, fractionOperationItems } from './fraction-exercises'
import { measurementPictures } from './measurement-pictures'
import { isMentalArithmetic, mentalArithmeticSettings, SUBTRACTION_MENTAL, pictureMathItems, type PictureMathSettings } from './arithmetic-pictures'
import { countingItems } from './counting'
import { comparisonItems, decimalComparisonItems } from './comparison'
import { COMMON_NUMBER_LISTS, commonNumberListItems, positiveDivisors, recognizeMultipleItem } from './common-number-lists'
/** Tirage des items maths purs (nombres, opérations, fractions…) — extrait de generate.ts. */
import { SUBTRACTION_IMAGES, subtractionObjectItems } from './subtraction-objects'
import {
  generateSystemAddition,
  generateSystemSubstitution,
} from './algebra'
import {
  columnAddPair,
  calcBound,
  MULTIPLICATION_TABLE_RANGE,
  columnDivPair,
  columnMulPair,
  columnSubPair,
  distinctRangeValues,
  noWorksheetValues,
  valuesInRange,
  nombreBound,
  pairAdd,
  pairDiv,
  pairMul,
  pairSub,
  pickInRange,
  roundToPlaces,
  upperBound,
  type NumberRange,
} from './difficulty'
import { numberToFrench } from '@/francais/french-numbers'
import { generateDecomposeItem } from './decompose'
import { SUBTRACTION_TABLE, isOperationTable, additionTableVariant, generateOpTableItem } from './op-table'
import { generatePerimetreComposeItems } from './perimetre-compose'
import { generateLengthConversionBatch, tryGenerateConversion } from './conversions'
import { tryGenerateConversionPractice } from './conversion-practice'
import { tryGenerateTpmItems } from '@/tpm/items'
import { figureConstructionItems, type FigureCompletionVariant, type TargetShape } from './figure-construction'
import { powerNotation } from './power-practice'
import { FIGURE_PROPERTIES, schoolFigureChoices, schoolNamingFigures, tryGenerateFigure } from './figures-school'
import { tryGenerateShapeProperties } from './shape-properties'
import { generateFractionDecimals, generateFractionFigures } from './fraction-shapes'
import { tryGenerateGeometryPractice } from './geometry-practice'
import { PERIMETER_CIRCLE, PERIMETER_CIRCLE_RADIUS, PERIMETER_FIGURES, PERIMETER_MISSING, perimeterFigureItems, tryGenerateMesure } from './mesures'
import { makeWordProblem } from './problems'
import { CONNECT_NUMBERS, numberDrawingItems } from './number-reading'
import { COUNT_COLLECTIONS, countingCollectionItems, type CountingCollectionTemplate } from './counting-collections'
import { lineArithmeticItems, type LineArithmeticSettings } from './line-arithmetic'
import { illustratedArithmeticItems, PICTURE_ADDITIONS, PICTURE_ADDITION_MAX_TOTAL, type DiceOutcome } from './illustrated-arithmetic'
import { isProblemStudyType, problemStudyItems } from './problem-study'
import { tryGenerateTcmCfrItems } from '@/tcm-cfr/items'
import { tryGenerateTcmCscItems } from '@/tcm-csc/items'
import { generateRandomDecimalColumns, tryGenerateFreeArithmetic } from './free-arithmetic'
import { tryGenerateSpatialPractice } from './spatial-practice'
import { TOWN_MAP, townMapItems } from './town-map'
import { PARK_PERIMETER, parkPerimeterItems } from './park-perimeter'
import { tryGenerateSpatialReasoning } from './spatial-reasoning'
import { reperagePracticeItems } from './reperage-practice'
import { tryGenerateFunctionPractice } from './function-practice'
import { tryGenerateExpressionPractice } from './expression-practice'
import { tryGenerateGeometryMeasurement } from './geometry-measurement'
import { tryGenerateGeometryConstructions } from './geometry-constructions'
import { tryGenerateMeasurementPractice } from './measurement-practice'
import { tryGenerateGuidedPractice } from './guided-practice'
import { tryGenerateFundamentalPractice } from './fundamental-practice'
import { tryGenerateMathFoundations } from './foundations-practice'
import { tryGenerateNumberRepresentations } from './number-representations'
import { relativeCalculation, relativePractice } from './relative-practice'
import { availableDigitPlaces, digitPositionItem } from './digit-positions'
import { generateCountIcons } from '@/math/count-icons'
import { int, pick, shuffle, type Rng } from './rng'
import { boundsItem, DECIMAL_TENTH_BOUNDS, DECIMAL_UNIT_BOUNDS } from './number-intervals'
import type {
  Difficulty,
  ExerciseBlock,
  Figure,
  MathItem,
} from './types'
import {
  ADDITION_COLUMN, decimalColumnDefaults, DECIMAL_DIVISION_COLUMN_RANGE, LEGACY_ADDITION_COLUMN, SUBTRACTION_COLUMN, LEGACY_SUBTRACTION_COLUMN, isDecimalColumnDivision, isSchoolColumn, usesRandomColumnDecimals,
  columnItem,
  divisionColumnItem,
  fmt,
  fmtOperand,
  frac,
  gcd,
  inlineOp,
  lcm,
  normalizeColumnLayouts,
  normalizeDivisionLayouts,
  rangeInt,
  roundTo,
  simplify,
  twoDigitMulItem,
} from './column-arith'

const PICTURE_ADDITION_PAIRS = Array.from({ length: PICTURE_ADDITION_MAX_TOTAL - 1 }, (_, a) =>
  Array.from({ length: PICTURE_ADDITION_MAX_TOTAL - a - 1 }, (_, b) => [a + 1, b + 1] as const)).flat()

function generatePictureAdditions(count: number, rng: Rng, range?: NumberRange): MathItem[] {
  const objects = shuffle(rng, ['apple', 'cup', 'book'] as const)
  const pairs = range ? PICTURE_ADDITION_PAIRS.filter(([a, b]) => a >= range.min && a <= range.max &&
    b >= (range.secondMin ?? range.min) && b <= (range.secondMax ?? range.max) &&
    a + b <= (range.resultMax ?? Infinity)) : PICTURE_ADDITION_PAIRS
  if (!pairs.length) return [noWorksheetValues()]
  return shuffle(rng, pairs).slice(0, count).map(([a, b], index) => ({
    ...inlineOp('+', a, b, a + b),
    additionObject: objects[index % objects.length]!,
  }))
}

function equivalentFractionItem(rng: Rng, reducing: boolean): MathItem {
  const n = int(rng, 1, 6)
  const d = int(rng, n + 1, 9)
  const k = int(rng, 2, 5)
  const missNum = rng() < 0.5
  const [leftN, leftD, rightN, rightD] = reducing ? [n * k, d * k, n, d] : [n, d, n * k, d * k]
  return {
    layout: 'inline',
    prompt: missNum ? `${frac(leftN, leftD)} = □/${rightD}` : `${frac(leftN, leftD)} = ${rightN}/□`,
    answer: String(missNum ? rightN : rightD),
  }
}

export function generateItems(
  configuredType: string,
  count: number,
  rng: Rng,
  difficulty: Difficulty,
  range?: NumberRange,
  shapes?: Figure[],
  worksheetSeed?: number,
  orderAscending?: boolean,
  coordOptions?: { coordRange?: number; coordUnitSquares?: 1 | 2; countingFrenchCase?: number; countingCollectionTemplate?: CountingCollectionTemplate; realMap?: import('./types').RealMapSettings; diceOutcome?: DiceOutcome; bubbleCount?: number; bubbleTarget?: number; fishingRodCount?: number; propertyShapes?: string[]; targetShape?: TargetShape; figureCompletionVariant?: FigureCompletionVariant } &
    Pick<ExerciseBlock, 'geometryWorkshopVariant' | 'chainLoopCount' | 'countingCollectionQuantities' | 'numberDrawingMode' | 'numberDrawingTemplateId' | 'additionColumnVariant' | 'additionTableVariant' | 'repeatedAdditionCardCount' | 'parkPerimeterScene' | 'townMapScene' | 'townMapQuestionCount' | 'townMapQuestionTypes' | 'solidPlanPiles'> & LineArithmeticSettings & PictureMathSettings,
): MathItem[] {
  const typeId = isSchoolColumn(configuredType) && coordOptions?.additionColumnVariant === 'a-poser'
    ? configuredType === ADDITION_COLUMN ? LEGACY_ADDITION_COLUMN : LEGACY_SUBTRACTION_COLUMN
    : configuredType
  if (isGeometryStoryProblem(typeId)) return geometryStoryItems(typeId, count, rng, coordOptions?.geometryWorkshopVariant)
  if (typeId === PERIMETER_FIGURES || typeId === PERIMETER_MISSING) {
    return perimeterFigureItems(rng, count, difficulty, coordOptions?.numeracyVariant, range, typeId === PERIMETER_MISSING)
  }
  if (typeId === 'perimetres-composees') return generatePerimetreComposeItems(rng, count, difficulty, range)
  if (typeId === PERIMETER_CIRCLE) {
    const missing = coordOptions?.numeracyVariant === 'rayon'
    const source = missing ? PERIMETER_CIRCLE_RADIUS : PERIMETER_CIRCLE
    return Array.from({ length: count }, () => tryGenerateMesure(source, rng, difficulty, range)!)
  }
  if (typeId === COMMON_NUMBER_LISTS) return commonNumberListItems(coordOptions?.numeracyVariant, count, rng, range)
  if (isOperationTable(typeId)) {
    const op = typeId === SUBTRACTION_TABLE ? '−' : '+'
    const variant = additionTableVariant(coordOptions?.additionTableVariant)
    return Array.from({ length: count }, () => generateOpTableItem(op, variant, rng, difficulty, range))
  }
  const line = lineArithmeticItems(typeId, count, rng, difficulty, range, coordOptions)
  if (line) return line
  const illustratedArithmetic = illustratedArithmeticItems(typeId, count, rng, coordOptions?.diceOutcome, coordOptions?.bubbleCount,
    coordOptions?.bubbleTarget, coordOptions?.fishingRodCount, coordOptions?.chainLoopCount, range)
  if (illustratedArithmetic) return illustratedArithmetic
  const constructionsForShape = figureConstructionItems(typeId, count, rng, coordOptions?.targetShape, coordOptions?.figureCompletionVariant)
  if (constructionsForShape) return constructionsForShape
  if (typeId === FIGURE_PROPERTIES) {
    const choices = shuffle(rng, schoolFigureChoices(typeId))
    return Array.from({ length: count }, (_, index) => ({ ...choices[index % choices.length]!.item }))
  }
  if (typeId === 'puissances-calcul') {
    const options: MathItem[] = []
    const limit = Math.min(Number.MAX_SAFE_INTEGER, range?.resultMax ?? Infinity)
    const baseMax = Math.min(999, range?.max ?? 10)
    const exponentMax = Math.min(15, range?.secondMax ?? 4)
    for (let exponent = Math.max(1, Math.ceil(range?.secondMin ?? 1)); exponent <= exponentMax; exponent++) {
      for (let base = Math.max(1, Math.ceil(range?.min ?? 1)); base <= baseMax; base++) {
        const result = base ** exponent
        if (result > limit) break
        options.push({ layout: 'inline', prompt: `${powerNotation(base, exponent)} =`, answer: String(result) })
      }
    }
    if (!options.length) return [noWorksheetValues()]
    const series = shuffle(rng, options)
    return Array.from({ length: count }, (_, index) => ({ ...series[index % series.length]! }))
  }
  if (typeId === 'figures-nommer') return schoolNamingFigures(count, rng)
  if (typeId === CONNECT_NUMBERS) return numberDrawingItems(count, rng, coordOptions?.numberDrawingMode, coordOptions?.numberDrawingTemplateId, range)
  if (typeId === COUNT_COLLECTIONS) {
    const collections = countingCollectionItems(count, rng, coordOptions?.countingCollectionTemplate,
      coordOptions?.countingCollectionQuantities, range)
    return collections.length ? collections : [{
      ...noWorksheetValues(), prompt: 'Aucune collection ne correspond à ces valeurs. Modifiez la plage pour cette variante.',
    }]
  }
  if (isProblemStudyType(typeId)) return problemStudyItems(typeId, count, rng)
  const measurement = measurementPictures(typeId, count, rng)
  if (measurement) return measurement
  const pictureType = isMentalArithmetic(typeId)
    ? mentalArithmeticSettings(typeId, coordOptions?.additionMentalVariant).pictureType ?? typeId : typeId
  const pictureMath = pictureMathItems(pictureType, count, rng, difficulty, coordOptions, range)
  if (pictureMath) return pictureMath
  const counting = countingItems(typeId, count, rng, coordOptions?.countingFrenchCase, range)
  if (counting) return counting
  const comparison = comparisonItems(typeId, count, rng, undefined, undefined, undefined, difficulty, range?.resultMax === undefined ? undefined : range)
  if (comparison) return comparison
  if (typeId === SUBTRACTION_IMAGES) return subtractionObjectItems(rng, count)
  if (typeId === PICTURE_ADDITIONS) return generatePictureAdditions(count, rng, range)
  const tpm = tryGenerateTpmItems(typeId, count, rng)
  if (tpm) return tpm
  const tcmCsc = tryGenerateTcmCscItems(typeId, count, rng, worksheetSeed)
  if (tcmCsc) return tcmCsc
  const tcmCfr = tryGenerateTcmCfrItems(typeId, count, rng, worksheetSeed, orderAscending, coordOptions)
  if (tcmCfr) return tcmCfr
  if (typeId === 'fractions-colorier' || typeId === 'fractions-lire-figure') {
    return generateFractionFigures(rng, count, typeId === 'fractions-colorier' ? 'color' : 'read')
  }
  if (typeId === 'fractions-vers-decimal') return generateFractionDecimals(rng, count)
  if (typeId === 'fractions-comparer') return fractionComparisonItems(count, rng, range)
  if (Object.hasOwn(FRACTION_OPERATIONS, typeId)) {
    return fractionOperationItems(FRACTION_OPERATIONS[typeId as keyof typeof FRACTION_OPERATIONS], count, rng, coordOptions?.numeracyVariant, range)
  }
  if (typeId === 'decimaux-comparer') return decimalComparisonItems(count, rng, range)
  const decimalDefaults = isDecimalColumnDivision(typeId) ? DECIMAL_DIVISION_COLUMN_RANGE : decimalColumnDefaults(typeId)
  const arithmeticRange = range ?? decimalDefaults
  const freeArithmetic = arithmeticRange?.decimals && usesRandomColumnDecimals(typeId)
    ? generateRandomDecimalColumns(typeId, rng, count, arithmeticRange)
    : arithmeticRange &&
      tryGenerateFreeArithmetic(typeId, rng, count, arithmeticRange)
  if (freeArithmetic) return normalizeDivisionLayouts(normalizeColumnLayouts(freeArithmetic))
  if (typeId === TOWN_MAP) return townMapItems(rng, difficulty, coordOptions?.townMapScene, coordOptions?.townMapQuestionCount, coordOptions?.townMapQuestionTypes)
  if (typeId === PARK_PERIMETER) return parkPerimeterItems(rng, difficulty, coordOptions?.numeracyVariant, coordOptions?.parkPerimeterScene, range)
  const definitions = mathGlossaryCompletionBank(typeId)
  if (definitions) {
    return shuffle(rng, [...definitions]).slice(0, count).map(({ id, term, definition }) => ({
      layout: 'glossary', glossary: { sourceId: id, term, definition, figure: '', completeTerm: true }, answer: term,
    }))
  }
  const spatial = reperagePracticeItems(typeId, count, rng, difficulty) ??
    tryGenerateSpatialReasoning(typeId, rng, count, difficulty, coordOptions?.geometryWorkshopVariant, coordOptions?.numeracyVariant, coordOptions?.solidPlanPiles) ??
    tryGenerateSpatialPractice(typeId, rng, count, difficulty)
  if (spatial) return spatial
  const functionPractice = tryGenerateFunctionPractice(typeId, rng, count, difficulty, coordOptions?.numeracyVariant)
  if (functionPractice) return functionPractice
  const expressions = tryGenerateExpressionPractice(typeId, count, rng, difficulty)
  if (expressions) return expressions
  const conversions = tryGenerateConversionPractice(typeId, rng, count, difficulty, range)
  if (conversions) return conversions
  const geometryMeasurement = tryGenerateGeometryMeasurement(typeId, rng, count)
  if (geometryMeasurement) return geometryMeasurement
  const constructions = tryGenerateGeometryConstructions(typeId, rng, count)
  if (constructions) return constructions
  const measurements = tryGenerateMeasurementPractice(typeId, rng, count, difficulty)
  if (measurements) return measurements
  const guidedPractice = tryGenerateGuidedPractice(typeId, rng, count, difficulty, coordOptions?.realMap, coordOptions?.numeracyVariant)
  if (guidedPractice) return guidedPractice
  const fundamentalPractice = tryGenerateFundamentalPractice(typeId, rng, count, difficulty)
  if (fundamentalPractice) return fundamentalPractice
  const foundations = tryGenerateMathFoundations(typeId, rng, count, difficulty, range)
  if (foundations) return foundations
  const geometryPractice = tryGenerateGeometryPractice(typeId, rng, count)
  if (geometryPractice) return geometryPractice
  const shapeProperties = tryGenerateShapeProperties(typeId, rng, count, difficulty, coordOptions?.propertyShapes)
  if (shapeProperties) return shapeProperties
  const numberRepresentations = tryGenerateNumberRepresentations(typeId, rng, count, difficulty, range, coordOptions?.repeatedAdditionCardCount)
  if (numberRepresentations) return numberRepresentations
  if (typeId === 'conversions-longueur' && count >= 2) {
    // Lot unique (pas deux fois mm→cm) ; Q5–Q6 en décimal si count ≥ 5.
    return generateLengthConversionBatch(rng, count, range, difficulty)
  }
  if (typeId === 'fractions-equivalentes') {
    const reducingFirst = rng() < 0.5
    return shuffle(rng, Array.from({ length: count }, (_, i) =>
      equivalentFractionItem(rng, i % 2 === 0 ? reducingFirst : !reducingFirst),
    ))
  }
  const items: MathItem[] = []
  for (let i = 0; i < count; i++) {
    items.push(generateOne(typeId, rng, i, difficulty, range, shapes, coordOptions?.numeracyVariant))
  }
  return normalizeDivisionLayouts(normalizeColumnLayouts(items))
}

function generateOne(
  typeId: string,
  rng: Rng,
  index: number,
  difficulty: Difficulty,
  range?: NumberRange,
  shapes?: Figure[],
  variant?: string,
): MathItem {
  const routed =
    relativePractice(typeId, rng, index, difficulty, range) ??
    tryGenerateFigure(typeId, index) ??
    tryGenerateConversion(typeId, rng, difficulty, range) ??
    tryGenerateMesure(typeId, rng, difficulty, range, shapes)
  if (routed) return routed
  const max = upperBound(difficulty, range)
  const nMax = range ? range.max : nombreBound(difficulty)
  if (range && (typeId === 'addition-comparer' || typeId === 'soustraction-comparer')) {
    const arithmetic = typeId === 'addition-comparer' ? 'addition-ligne' : 'soustraction-ligne'
    const [first, second] = tryGenerateFreeArithmetic(arithmetic, rng, 2, range) ?? []
    if (first?.result === undefined || second?.result === undefined) return noWorksheetValues()
    const expression = (item: MathItem) => `${fmtOperand(item.a!, item.freeOperandPlaces?.[0])} ${item.op} ${fmtOperand(item.b!, item.freeOperandPlaces?.[1])}`
    return { layout: 'compare', left: expression(first), right: expression(second),
      answer: first.result < second.result ? '<' : first.result > second.result ? '>' : '=' }
  }
  switch (typeId) {
    case 'nombres-chiffres': {
      const n = range ? rangeInt(rng, range, 0, 999_999) : int(rng, 0, nMax)
      return { layout: 'text', prompt: numberToFrench(n), answer: String(n) }
    }
    case 'nombres-lettres': {
      const n = range ? rangeInt(rng, range, 0, 999_999) : int(rng, 0, nMax)
      return { layout: 'text', prompt: String(n), answer: numberToFrench(n) }
    }
    case 'nombres-compter-formes': {
      return generateCountIcons(rng)
    }
    case 'tpm-comparer':
    case 'tpm-suite':
    case 'tpm-operations':
    case 'tpm-quatre-ops':
    case 'tpm-add-sub-col-3':
    case 'tpm-add-sub-col-4':
    case 'tpm-decompose-99':
    case 'tpm-grandes-suites':
    case 'tpm-decompose-9999':
    case 'tpm-mul-div-col':
    case 'tpm-rect-peri-aire':
    case 'tpm-para-peri-aire':
    case 'tpm-tri-peri-aire':
    case 'tpm-rhombus-peri-aire':
    case 'tpm-trap-peri-aire':
    case 'tpm-circle-peri-aire':
    case 'tpm-suites-6':
    case 'tpm-ranger':
    case 'tpm-dec-add-sub':
    case 'tpm-mul-mixte':
    case 'tpm-div-mixte':
    case 'tpm-frac-color':
    case 'tpm-frac-read':
    case 'tpm-ops-decimales':
    case 'tpm-puissances-mixte':
    case 'tpm-priorite-ops':
    case 'tpm-relatifs-ops':
    case 'tpm-fractions-mixte':
    case 'tpm-expressions-reduire':
    case 'tpm-expressions-evaluer':
    case 'tpm-equations':
    case 'tpm-conversions-mixte':
    case 'tpm-proportion-kg': {
      // Lot complet généré dans generateItems ; repli unitaire.
      const [item] = tryGenerateTpmItems(typeId, 1, rng) ?? []
      return item ?? { layout: 'inline', prompt: 'Calculez 1 + 1 =', answer: '2' }
    }
    case 'nombres-position': {
      const n = range ? rangeInt(rng, range, 10, 9999) : int(rng, Math.max(10, nMax / 10), nMax - 1)
      return digitPositionItem(n, shuffle(rng, availableDigitPlaces(n)).slice(0, 2))
    }
    case 'nombres-decompose': {
      const lo = Math.max(11, nMax / 10)
      const hi = nMax - 1
      let n = range ? rangeInt(rng, range, 11, 9999) : int(rng, lo, hi)
      for (let guard = 0; guard < 20 && n % 10 === 0; guard++) {
        n = range ? rangeInt(rng, range, 11, 9999) : int(rng, lo, hi)
      }
      const nDigits = String(n).split('')
      const placeParts = nDigits.map((d, i) => String(Number(d) * 10 ** (nDigits.length - 1 - i)))
      const labels = ['milliers', 'centaines', 'dizaines', 'unités'].slice(4 - nDigits.length)
      return {
        layout: 'place-value',
        prompt: n.toLocaleString('fr-CH'),
        labels,
        placeParts,
        answer: placeParts.join(' + '),
      }
    }
    case 'nombres-comparer': {
      const a = range ? pickInRange(rng, range) : int(rng, 0, max)
      let b = range ? pickInRange(rng, range) : int(rng, 0, max)
      if (index % 5 === 0) b = a
      const answer = a < b ? '<' : a > b ? '>' : '='
      const places = range?.decimals ? range.places : undefined
      return { layout: 'compare', left: fmtOperand(a, places), right: fmtOperand(b, places), answer }
    }
    case 'nombres-encadrer-10':
    case 'nombres-encadrer-100': {
      const unit = typeId === 'nombres-encadrer-10' ? 10 : 100
      const min = range ? Math.ceil(range.min) : 1
      const hi = range ? Math.max(min, Math.floor(max)) : max - 1
      let n = int(rng, min, hi)
      for (let guard = 0; guard < 40 && n % unit === 0; guard++) n = int(rng, min, hi)
      if (n % unit === 0) n += n < hi ? 1 : -1
      return boundsItem(n, unit)
    }
    case DECIMAL_UNIT_BOUNDS:
    case DECIMAL_TENTH_BOUNDS: {
      const whole = int(rng, 0, calcBound(difficulty) - 1)
      const tenths = int(rng, 0, 9)
      const hundredths = int(rng, typeId === DECIMAL_TENTH_BOUNDS || tenths === 0 ? 1 : 0, 9)
      return boundsItem(whole + (tenths * 10 + hundredths) / 100, typeId === DECIMAL_UNIT_BOUNDS ? 1 : 0.1)
    }
    case 'nombres-pair': {
      const n = range ? rangeInt(rng, range, 0, 999_999) : int(rng, 0, max)
      return {
        layout: 'select',
        prompt: String(n),
        options: ['pair', 'impair'],
        answer: n % 2 === 0 ? 'pair' : 'impair',
      }
    }
    case 'nombres-ranger': {
      const pool = range?.resultMax !== undefined
        ? distinctRangeValues(rng, 5, range.min, range.max, range.decimals ? range.places : 0)
        : range
        ? (() => {
            const values: number[] = []
            for (let guard = 0; guard < 60 && values.length < 5; guard++) {
              const v = pickInRange(rng, range)
              if (!values.includes(v) || guard > 40) values.push(v)
            }
            return values
          })()
        : Array.from({ length: 5 }, (_, i) => int(rng, i * max / 5, (i + 1) * max / 5 - 1))
      if (pool.length < 2) return noWorksheetValues()
      const numbers = shuffle(rng, pool)
      const ascending = rng() < 0.5
      const ordered = [...numbers].sort((a, b) => (ascending ? a - b : b - a))
      return {
        layout: 'order',
        sequence: numbers.map(fmt),
        placeParts: ordered.map(fmt),
        orderOp: ascending ? '<' : '>',
        prompt: ascending ? 'Du plus petit au plus grand :' : 'Du plus grand au plus petit :',
        answer: ordered.map(fmt).join(ascending ? ' < ' : ' > '),
      }
    }
    case 'nombres-suite': {
      const stepMax = difficulty === 'facile' ? 5 : difficulty === 'moyen' ? 9 : 15
      const step = range?.decimals ? int(rng, 1, 9) / 10 : int(rng, 2, stepMax)
      const start = range ? pickInRange(rng, range) : int(rng, 1, difficulty === 'facile' ? 30 : 80)
      const length = 8
      const seq = Array.from({ length }, (_, k) => roundToPlaces(start + k * step, 2))
      const blankCount = 3
      const indexes = shuffle(
        rng,
        Array.from({ length }, (_, k) => k),
      ).slice(0, blankCount)
      const blanks = [...indexes].sort((a, b) => a - b)
      return {
        layout: 'sequence',
        sequence: seq.map((n, k) => (blanks.includes(k) ? '□' : fmt(n))),
        blankIndexes: blanks,
        answer: blanks.map((k) => fmt(seq[k]!)).join(' ; '),
      }
    }
    case 'addition-ligne': {
      const p = pairAdd(rng, difficulty, range)
      return inlineOp('+', p.a, p.b, p.result)
    }
    case 'addition-trou': {
      const p = pairAdd(rng, difficulty, range)
      return inlineOp('+', p.a, p.b, p.result, pick(rng, ['a', 'b'] as const))
    }
    case 'addition-colonne':
    case 'addition-colonne-poser': {
      const p = columnAddPair(rng, difficulty, range)
      return columnItem('+', p.a, p.b, p.result, typeId.endsWith('poser'))
    }
    case 'addition-decompose':
      return generateDecomposeItem('+', rng, difficulty, range)
    case 'addition-tableau-entetes':
      return generateOpTableItem('+', 'headers', rng, difficulty, range)
    case 'addition-tableau-melange':
      return generateOpTableItem('+', 'mixed', rng, difficulty, range)
    case 'addition-comparer': {
      const p = pairAdd(rng, difficulty, range)
      const q = pairAdd(rng, difficulty, range)
      const left = p.result
      const right = q.result
      return {
        layout: 'compare',
        left: `${fmt(p.a)} + ${fmt(p.b)}`,
        right: `${fmt(q.a)} + ${fmt(q.b)}`,
        answer: left < right ? '<' : left > right ? '>' : '=',
      }
    }
    case 'soustraction-ligne': {
      const p = pairSub(rng, difficulty, range)
      return inlineOp('−', p.a, p.b, p.result)
    }
    case 'soustraction-trou': {
      const p = pairSub(rng, difficulty, range)
      return inlineOp('−', p.a, p.b, p.result, pick(rng, ['a', 'b'] as const))
    }
    case SUBTRACTION_COLUMN:
    case LEGACY_SUBTRACTION_COLUMN: {
      const p = columnSubPair(rng, difficulty, range)
      return columnItem('−', p.a, p.b, p.result, typeId.endsWith('poser'))
    }
    case SUBTRACTION_MENTAL:
      return generateDecomposeItem('−', rng, difficulty, range)
    case 'soustraction-tableau-entetes':
      return generateOpTableItem('−', 'headers', rng, difficulty, range)
    case 'soustraction-tableau-melange':
      return generateOpTableItem('−', 'mixed', rng, difficulty, range)
    case 'soustraction-comparer': {
      const p = pairSub(rng, difficulty, range)
      const q = pairSub(rng, difficulty, range)
      const left = p.result
      const right = q.result
      return {
        layout: 'compare',
        left: `${fmt(p.a)} − ${fmt(p.b)}`,
        right: `${fmt(q.a)} − ${fmt(q.b)}`,
        answer: left < right ? '<' : left > right ? '>' : '=',
      }
    }
    case 'estimation-dizaine':
    case 'estimation-centaine': {
      const step = typeId === 'estimation-dizaine' ? 10 : 100
      const available = range?.resultMax == null ? max
        : Math.min(max, Math.floor(range.resultMax / step) * step + step / 2 - 1)
      if (range && Math.ceil(range.min) > Math.floor(available)) return noWorksheetValues()
      const draw = () => range ? pickInRange(rng, { ...range, max: available }) : int(rng, 1, max - 1)
      let n = draw()
      for (let guard = 0; guard < 20 && n % step === 0; guard++) n = draw()
      return { layout: 'inline', prompt: `${fmt(n)} ≈`, answer: String(roundTo(n, step)) }
    }
    case 'estimation-somme':
    case 'estimation-difference': {
      const addition = typeId === 'estimation-somme'
      const pair = addition ? pairAdd : pairSub
      for (let attempt = 0; attempt < 48; attempt++) {
        const { a, b } = range && attempt === 47 ? { a: Math.ceil(range.min), b: Math.ceil(range.min) } : pair(rng, difficulty, range)
        const result = roundTo(a, 10) + (addition ? 1 : -1) * roundTo(b, 10)
        if (valuesInRange(range, [a, b], [result])) return {
          layout: 'inline', prompt: `${fmt(a)} ${addition ? '+' : '−'} ${fmt(b)} ≈`, answer: String(result),
        }
      }
      return noWorksheetValues()
    }
    case 'multiplication-ligne': {
      const p = pairMul(rng, difficulty, range ?? MULTIPLICATION_TABLE_RANGE)
      return inlineOp('×', p.a, p.b, p.result)
    }
    case 'multiplication-trou': {
      const p = pairMul(rng, difficulty, range ?? MULTIPLICATION_TABLE_RANGE)
      return inlineOp('×', p.a, p.b, p.result, pick(rng, ['a', 'b'] as const))
    }
    case 'multiplication-colonne':
    case 'multiplication-colonne-poser': {
      const p = columnMulPair(rng, difficulty, range)
      return columnItem('×', p.a, p.b, p.result, typeId.endsWith('poser'))
    }
    case 'multiplication-2chiffres':
    case 'multiplication-2chiffres-poser': {
      const limit = calcBound(difficulty)
      let b = int(rng, 12, difficulty === 'facile' ? 29 : 99)
      while (b % 10 === 0) b = int(rng, 12, difficulty === 'facile' ? 29 : 99)
      const a = range ? Math.max(range.decimals ? 0.1 : 1, pickInRange(rng, range))
        : int(rng, difficulty === 'facile' ? 2 : 10, Math.floor(limit / b))
      return twoDigitMulItem(a, b, typeId.endsWith('poser'))
    }
    case 'division-ligne': {
      const p = pairDiv(rng, difficulty, range)
      return inlineOp('÷', p.a, p.b, p.result)
    }
    case 'division-trou': {
      const p = pairDiv(rng, difficulty, range)
      return inlineOp('÷', p.a, p.b, p.result, pick(rng, ['a', 'b'] as const))
    }
    case 'division-colonne':
    case 'division-colonne-poser': {
      if (range) {
        const p = columnDivPair(rng, range)
        return divisionColumnItem(p.a, p.b, typeId.endsWith('poser'))
      }
      const divisor = int(rng, 2, difficulty === 'avance' ? 12 : 9)
      const remainder = int(rng, 0, divisor - 1)
      const upper = Math.floor((calcBound(difficulty) - remainder) / divisor)
      const quotient = int(
        rng,
        Math.max(4, Math.floor(upper / 10)),
        upper,
      )
      const dividend = divisor * quotient + remainder
      return divisionColumnItem(dividend, divisor, typeId.endsWith('poser'), 0)
    }
    case 'problemes-addition':
      return makeWordProblem(rng, difficulty, 'addition', range)
    case 'problemes-soustraction':
      return makeWordProblem(rng, difficulty, 'soustraction', range)
    case 'problemes-add-sub':
      return makeWordProblem(rng, difficulty, 'add-sub', range)
    case 'problemes-multiplication':
      return makeWordProblem(rng, difficulty, 'multiplication', range)
    case 'problemes-division':
      return makeWordProblem(rng, difficulty, 'division', range)
    case 'problemes-melange':
      return makeWordProblem(rng, difficulty, 'melange', range)
    case 'multiples-reconnaitre': {
      const low = range ? Math.max(2, Math.ceil(range.min)) : 2
      const high = range ? Math.floor(range.max) : 9
      if (high < low) return noWorksheetValues()
      const base = int(rng, low, high)
      const yes = rng() < 0.5
      const n = range
        ? (() => {
            let v = rangeInt(rng, range, base, 999_999)
            for (let guard = 0; guard < 30 && (v % base === 0) !== yes; guard++) v = rangeInt(rng, range, base, 999_999)
            return v
          })()
        : yes
          ? base * int(rng, 2, 12)
          : base * int(rng, 2, 12) + int(rng, 1, base - 1)
      return recognizeMultipleItem(n, base, variant)
    }
    case 'multiples-diviseurs': {
      const min = range ? Math.max(1, Math.ceil(range.min)) : 1
      const max = range ? Math.floor(Math.min(range.max, range.resultMax ?? Infinity, 999_999)) : 48
      if (max < min) return noWorksheetValues()
      const n = range ? int(rng, min, max) : pick(rng, [12, 18, 20, 24, 30, 36, 42, 48])
      return { layout: 'text', prompt: `Quels sont les diviseurs de ${n} ?`, answer: positiveDivisors(n).join(' ; ') }
    }
    case 'multiples-ppcm':
    case 'multiples-pgcd': {
      if (range) {
        const min = Math.max(1, Math.ceil(range.min))
        const max = Math.min(999_999, Math.floor(range.max))
        if (max < min) return noWorksheetValues()
        const divisor = typeId === 'multiples-pgcd'
        for (let attempt = 0; attempt < 96; attempt++) {
          const a = attempt === 95 ? min : int(rng, min, max)
          const b = attempt === 95 ? min : int(rng, min, max)
          const result = divisor ? gcd(a, b) : lcm(a, b)
          if (valuesInRange(range, [a, b], [result])) return { layout: 'inline',
            prompt: `${divisor ? 'PGDC' : 'PPMC'}(${a} ; ${b}) =`, answer: String(result) }
        }
        return noWorksheetValues()
      }
      if (typeId === 'multiples-ppcm') {
        const k1 = int(rng, 2, difficulty === 'facile' ? 8 : difficulty === 'moyen' ? 16 : 28)
        let k2 = int(rng, 2, difficulty === 'facile' ? 8 : difficulty === 'moyen' ? 16 : 28)
        while (k2 === k1) k2 = int(rng, 2, difficulty === 'facile' ? 8 : difficulty === 'moyen' ? 16 : 28)
        const upper = Math.floor(calcBound(difficulty) / lcm(k1, k2))
        const g = int(rng, Math.min(difficulty === 'facile' ? 1 : difficulty === 'moyen' ? 2 : 4, upper),
          Math.min(difficulty === 'facile' ? 4 : difficulty === 'moyen' ? 12 : 24, upper))
        return { layout: 'inline', prompt: `PPMC(${g * k1} ; ${g * k2}) =`, answer: String(lcm(g * k1, g * k2)) }
      }
      const gMin = difficulty === 'facile' ? 2 : difficulty === 'moyen' ? 4 : 8
      const gMax = difficulty === 'facile' ? 8 : difficulty === 'moyen' ? 24 : 48
      const fMin = difficulty === 'facile' ? 2 : 3
      const fMax = difficulty === 'facile' ? 9 : difficulty === 'moyen' ? 18 : 30
      const k1 = int(rng, fMin, fMax)
      let k2 = int(rng, fMin, fMax)
      while (k2 === k1) k2 = int(rng, fMin, fMax)
      const upper = Math.floor(calcBound(difficulty) / Math.max(k1, k2))
      const g = int(rng, Math.min(gMin, upper), Math.min(gMax, upper))
      const a = g * k1
      const b = g * k2
      return { layout: 'inline', prompt: `PGDC(${a} ; ${b}) =`, answer: String(gcd(a, b)) }
    }
    case 'fractions-identifier': {
      const n = int(rng, 1, 9)
      const d = int(rng, n + 1, 12)
      const ask = rng() < 0.5 ? 'numérateur' : 'dénominateur'
      return { layout: 'inline', prompt: `Le ${ask} de ${frac(n, d)} est`, answer: ask === 'numérateur' ? String(n) : String(d) }
    }
    case 'fractions-simplifier': {
      const k = int(rng, 2, 6)
      const n = int(rng, 1, 8) * k
      const d = int(rng, 2, 9) * k
      const [sn, sd] = simplify(n, d)
      return { layout: 'inline', prompt: `${frac(n, d)} =`, answer: frac(sn, sd) }
    }
    case 'decimaux-mul-ligne': {
      const factors = [
        { label: '0,5', div: 2 },
        { label: '0,25', div: 4 },
        { label: '0,2', div: 5 },
        { label: '0,125', div: 8 },
        { label: '0,1', div: 10 },
        { label: '0,01', div: 100 },
        { label: '0,001', div: 1000 },
      ] as const
      const pickF = pick(rng, factors.filter(({ div }) => range || div * 2 <= max))
      const k = range ? rangeInt(rng, range, 1, 100_000) : int(rng, 2, Math.floor(max / pickF.div))
      const n = k * pickF.div
      return {
        layout: 'inline',
        prompt: `${fmt(n)} × ${pickF.label} =`,
        answer: fmt(k),
      }
    }
    case 'decimaux-div-ligne': {
      const factors = [
        { label: '0,5', mul: 2 },
        { label: '0,25', mul: 4 },
        { label: '0,2', mul: 5 },
        { label: '0,125', mul: 8 },
        { label: '0,1', mul: 10 },
        { label: '0,01', mul: 100 },
        { label: '0,001', mul: 1000 },
      ] as const
      const pickF = pick(rng, factors.filter(({ mul }) => range || mul <= max))
      const n = range ? pickInRange(rng, range) : int(rng, 1, Math.floor(max / pickF.mul))
      const result = roundToPlaces(n * pickF.mul, 3)
      return {
        layout: 'inline',
        prompt: `${fmt(n)} ÷ ${pickF.label} =`,
        answer: fmt(result),
      }
    }
    case 'proportion-notion': {
      const pairs = [
        ['1/2', '50 %'],
        ['1/4', '25 %'],
        ['3/4', '75 %'],
        ['1/5', '20 %'],
        ['1/10', '10 %'],
      ] as const
      const pair = pick(rng, pairs)
      const askPct = variant === 'versPourcentage'
      return { layout: 'inline', prompt: askPct ? `${pair[0]} =` : `${pair[1]} =`, answer: askPct ? pair[1] : pair[0] }
    }
    case 'proportion-de': {
      const eligible = [10, 20, 25, 50].filter(pct => range?.resultMax == null || Math.ceil(range.min) * pct / 100 <= range.resultMax)
      if (eligible.length === 0) return noWorksheetValues()
      const pct = pick(rng, eligible)
      const n = range ? pickInRange(rng, { ...range, max: Math.min(range.max, (range.resultMax ?? Infinity) * 100 / pct) })
        : pct === 25 ? int(rng, 2, 8) * 4 : int(rng, 2, 12) * 10
      return { layout: 'inline', prompt: `${pct} % de ${fmt(n)} =`, answer: fmt(roundToPlaces((pct * n) / 100, 4)) }
    }
    case 'proportion-var': {
      const choices = [10, 20, 25].flatMap(pct => [true, false].map(up => ({ pct, up, rate: 1 + (up ? pct : -pct) / 100 })))
        .filter(({ rate }) => range?.resultMax == null || Math.ceil(range.min) * rate <= range.resultMax)
      if (!choices.length) return noWorksheetValues()
      const { pct, up, rate } = pick(rng, choices)
      const n = range ? pickInRange(rng, { ...range, max: Math.min(range.max, (range.resultMax ?? Infinity) / rate) }) : int(rng, 2, 12) * 10
      const result = roundToPlaces(n * rate, 4)
      return {
        layout: 'inline',
        prompt: up ? `${fmt(n)} augmenté de ${pct} % =` : `${fmt(n)} diminué de ${pct} % =`,
        answer: fmt(result),
      }
    }
    case 'proportion-problemes': {
      const eligible = [10, 20, 25, 50].filter(pct => range?.resultMax == null || Math.ceil(range.min) * (1 - pct / 100) <= range.resultMax)
      if (!eligible.length) return noWorksheetValues()
      const pct = pick(rng, eligible)
      const n = range ? pickInRange(rng, { ...range, max: Math.min(range.max, (range.resultMax ?? Infinity) / (1 - pct / 100)) })
        : int(rng, 4, 12) * 10
      const result = fmt(roundToPlaces(n - (pct * n) / 100, 4))
      return {
        layout: 'text',
        prompt: `Un article coûte ${fmt(n)} CHF. Pendant les soldes, il est réduit de ${pct} %. Quel est le nouveau prix ?`,
        calcAnswer: `${fmt(n)} − (${fmt(n)} × ${pct} ÷ 100)`,
        responseAnswer: `${result} CHF`,
        answer: `${result} CHF`,
      }
    }
    case 'relatifs-comparer': {
      const signed = () => (range ? pickInRange(rng, range) * (rng() < 0.5 ? -1 : 1) : int(rng, -20, 20))
      const a = signed()
      let b = signed()
      if (index % 5 === 0) b = a
      return { layout: 'compare', relativeComparison: true, left: fmt(a), right: fmt(b), answer: a < b ? '<' : a > b ? '>' : '=' }
    }
    case 'relatifs-add':
    case 'relatifs-addition':
    case 'relatifs-soustraction': {
      const limit = typeId === 'relatifs-add' || difficulty === 'facile' ? 15 : difficulty === 'moyen' ? 30 : 60
      const signed = () => (range ? pickInRange(rng, range) * (rng() < 0.5 ? -1 : 1) : int(rng, -limit, limit))
      for (let attempt = 0; attempt < 48; attempt++) {
        const a = signed()
        const last = attempt === 47
        const drawn = last ? a : signed()
        const op = typeId === 'relatifs-addition' || typeId === 'relatifs-add' && !last && rng() < 0.5 ? '+' : '−'
        const b = last && op === '+' ? -a : drawn
        const result = roundToPlaces(op === '+' ? a + b : a - b, 4)
        if (valuesInRange(range, [Math.abs(a), Math.abs(b)], [Math.abs(result)])) return relativeCalculation(op, a, b, result)
      }
      return noWorksheetValues()
    }
    case 'relatifs-mul': {
      if (range) {
        for (let attempt = 0; attempt < 96; attempt++) {
          const a = (attempt === 95 ? Math.ceil(range.min) : pickInRange(rng, range)) * (rng() < 0.5 ? -1 : 1)
          const b = (attempt === 95 ? Math.ceil(range.min) : pickInRange(rng, range)) * (rng() < 0.5 ? -1 : 1)
          const prod = a * b
          if (attempt !== 95 && rng() > .6 && b !== 0 && valuesInRange(range, [Math.abs(prod), Math.abs(b)], [Math.abs(a)])) {
            return relativeCalculation('÷', prod, b, a)
          }
          if (valuesInRange(range, [Math.abs(a), Math.abs(b)], [Math.abs(prod)])) return relativeCalculation('×', a, b, prod)
        }
        return noWorksheetValues()
      }
      const a = int(rng, -9, 9) || 2
      const b = int(rng, -9, 9) || 3
      const mul = rng() < 0.6
      const result = mul ? a * b : a / b
      if (!mul && a % b !== 0) {
        const bb = pick(rng, [-4, -3, -2, 2, 3, 4])
        const aa = bb * int(rng, -6, 6) || bb * 2
        return relativeCalculation('÷', aa, bb, aa / bb)
      }
      return relativeCalculation(mul ? '×' : '÷', a, b, result)
    }
    case 'puissances-10': {
      const min = range ? Math.ceil(range.min) : 1
      const max = range ? Math.min(15, Math.floor(range.max), Math.floor(Math.log10(range.resultMax ?? Infinity))) : 4
      if (max < min) return noWorksheetValues()
      const p = int(rng, min, max)
      const exponent = String(p).replace(/\d/g, digit => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(digit)]!)
      return { layout: 'inline', prompt: `10${exponent} =`, answer: fmt(10 ** p) }
    }
    case 'puissances-racine': {
      const min = range ? Math.ceil(Math.sqrt(range.min)) : 2
      const max = range ? Math.floor(Math.min(Math.sqrt(range.max), range.resultMax ?? Infinity)) : 12
      if (max < min) return noWorksheetValues()
      const a = int(rng, min, max)
      return { layout: 'inline', prompt: `√${a * a} =`, answer: String(a) }
    }
    case 'puissances-priorite': {
      const min = Math.ceil(range?.min ?? 0)
      for (let attempt = 0; attempt < 48; attempt++) {
        const operands = range ? [0, 1, 2].map(() => attempt === 47 ? min : pickInRange(rng, range))
          : [int(rng, 2, 6), int(rng, 2, 5), int(rng, 2, 4)]
        const [a, b, c] = operands as [number, number, number]
        const result = a + b * c
        if (valuesInRange(range, operands, [result])) return { layout: 'inline', prompt: `${a} + ${b} × ${c} =`, answer: String(result) }
      }
      return noWorksheetValues()
    }
    case 'expressions-substituer': {
      const n = int(rng, 2, 6)
      const k = int(rng, 1, 9)
      const x = int(rng, 2, 8)
      return { layout: 'inline', prompt: `Calculez ${n}x + ${k} pour x = ${x}`, answer: String(n * x + k) }
    }
    case 'expressions-reduire': {
      const a = int(rng, 2, 8)
      const b = int(rng, 2, 8)
      return { layout: 'inline', prompt: `Réduisez : ${a}x + ${b}x`, answer: `${a + b}x` }
    }
    case 'expressions-developper': {
      const n = int(rng, 2, 8)
      const k = int(rng, 1, 9)
      return { layout: 'inline', prompt: `Développez : ${n}(x + ${k})`, answer: `${n}x + ${n * k}` }
    }
    case 'expressions-factoriser': {
      const n = int(rng, 2, 6)
      const a = n * int(rng, 2, 6)
      const b = n * int(rng, 1, 6)
      return { layout: 'inline', prompt: `Factorisez : ${a}x + ${b}`, answer: `${n}(${a / n}x + ${b / n})` }
    }
    case 'equations-simple': {
      const x = int(rng, 2, 20)
      const b = int(rng, 2, 15)
      return { layout: 'inline', prompt: `x + ${b} = ${x + b}    x =`, answer: String(x) }
    }
    case 'equations-deux-cotes': {
      const x = int(rng, 2, 12)
      const a = int(rng, 3, 6)
      const c = int(rng, 1, a - 1)
      const b = int(rng, 1, 10)
      const d = a * x + b - c * x
      return { layout: 'inline', prompt: `${a}x + ${b} = ${c}x + ${d}    x =`, answer: String(x) }
    }
    case 'equations-fractions': {
      const x = int(rng, 2, 16)
      if (x % 2 !== 0) {
        const xx = x + 1
        return { layout: 'inline', prompt: `x/2 = ${xx / 2}    x =`, answer: String(xx) }
      }
      return { layout: 'inline', prompt: `x/2 = ${x / 2}    x =`, answer: String(x) }
    }
    case 'equations-systeme':
      return generateSystemSubstitution(rng)
    case 'equations-systeme-add':
      return generateSystemAddition(rng)
    case 'reperage-lire': {
      const x = int(rng, -4, 5)
      const y = int(rng, -4, 5)
      return {
        layout: 'coord',
        prompt: 'Écrivez les coordonnées du point A.',
        point: { x, y, label: 'A' },
        answer: `(${x} ; ${y})`,
      }
    }
    default:
      return { layout: 'inline', prompt: 'Calculez 1 + 1 =', answer: '2' }
  }
}
