import { hasThreeRootColumns } from './root-practice'
import type { Domain, MathItem, WorksheetBlock } from './types'
import { hasThreePowerColumns } from './power-templates'
import { isGuidedColumnType, isSingleColumnPractice } from './guided-practice'
import { isFundamentalPractice, SHAPE_PRACTICE } from './fundamental-practice'
import { BASE_TEN_EXCHANGES, isComparisonWorkshop, NUMBER_LINE, NUMBER_RIDDLES, NUMBER_SEQUENCE, NUMBER_TAGS, SORT_NUMBERS } from './numeracy-workshop'
import { fillsPictureActivityPage, isBlackjackType, pictureMathTypes } from './arithmetic-pictures'
import { CALCULATION_CHAIN, isFishingPractice, PICTURE_ADDITIONS, SUM_BUBBLES } from './illustrated-arithmetic'
import { SHEEP_PEN_SUBTRACTION, SUBTRACTION_IMAGES } from './subtraction-objects'
import { isConfigurableArithmeticLine } from './line-arithmetic'
import { READ_PROBLEM, UNDERSTAND_PROBLEM } from './problem-study'
import { comparisonTypes } from './comparison'
import { measurementTypes } from './measurement-pictures'
import { REPEATED_ADDITION } from './number-representations'
import { FRACTION_STRIPS } from './fraction-exercises'
import { isMathCardPractice, DECIMAL_EQUAL_RESULTS, FRACTION_CHOICE_TRACK, FRACTION_NUMBER_LINE, FRACTION_PARTITION, isDecimalSurfaceCalculation, isIntegerTrackPractice } from './worksheet-practice'
import { FRACTION_PRIORITIES } from './fraction-priorities'
import { NUMBER_CROSSWORDS } from './number-crosswords'
import { CLASSIFY_ANGLES } from './geometry-practice'
import { MIXED_PROPERTIES } from './shape-properties'
import { FIGURE_PROPERTIES } from './figures-school'
import { ILLUSTRATED_DIVISION } from './illustrated-division'
import { PERCENTAGE_BENCHMARKS } from './percentage-practice'
import { PROPORTION_TABLE } from './proportion-worksheet'
import { READ_TEMPERATURE, RELATIVE_LINE, TEMPERATURE_VARIATION } from './relative-practice'
import { isShapeAnswerExercise } from './visual-shapes'
import { CHOOSE_MEASUREMENT_UNIT } from './measurement-practice'
import { reperageExercises } from './reperage-practice'
import { isIsometryExercise, isometryReflectionAxis, REFLECTION_GRID_EXERCISE } from './isometry'
import { SYMMETRY_WORKSHOP } from './geometry-workshop'
import { isGeometryStoryProblem } from './geometry-story-problems'

const internalGridLayouts: ReadonlySet<MathItem['layout']> = new Set([
  'vocab-table', 'letter-grid', 'syllable-table', 'vocab-match', 'syllable-complete',
  'listen-check', 'syllable-sound', 'syllable-pronounce', 'mark-letter', 'phrase-scramble',
  'determinant-fill', 'dictee-grid', 'count-sound', 'read-phrases', 'audio-match', 'audio-order', 'word-search',
])

const fullWidthLayouts = new Set<MathItem['layout']>([
  'acm', 'card-grid', 'calligraphy', 'count-icons', 'equation', 'gattegno-chart',
  'glossary', 'metro-map', 'societe-support', 'symmetry-grid', 'theory',
])

const fixedWorksheetGrids = new Set([
  MIXED_PROPERTIES,
  'nombres-compter-jusqua-100', 'nombres-denombrer-collections', 'grandeurs-sur-la-ligne',
  'figures-completer-carres-quadrillage', 'figures-entourer', 'figures-colorier-mosaique',
  'figures-constellations', 'figures-six-sur-quadrillage', 'tcm-cfr-ex09', 'tcm-cfr-ex10', 'tcm-cfr-ex20',
])

export function isFullWidthSupport(item: MathItem) {
  return item.layout === 'tcf' && Boolean(item.tcf && item.tcf.kind !== 'qcm' && item.tcf.kind !== 'lignes')
}

// Seules les questions consécutives pouvant occuper une même ligne partagent les colonnes.
// Les supports TCF, les tableaux d’un glossaire et les paragraphes de théorie sont indépendants.
export function worksheetColumnCapacity({ exerciseType, items }: WorksheetBlock): number {
  if (/^tcm-csc-ex(?:10|11)$/.test(exerciseType) && items.every(({ op }) => op === '+' || op === '−')) {
    const additions = items.filter(({ op }) => op === '+').length
    return Math.max(additions, items.length - additions)
  }
  let consecutive = 0
  let capacity = 0
  for (const item of items) {
    if (isFullWidthSupport(item) || item.layout === 'theory' || item.logistiqueGlossaryEntry) consecutive = 0
    else capacity = Math.max(capacity, ++consecutive)
  }
  return capacity
}

export function worksheetColumnChoices(block: WorksheetBlock, domain: Domain, choices: readonly number[]): number[] {
  const { exerciseType, items } = block
  const fixedTpmGrid = domain === 'tpm' && ['tpm-mul-div-col', 'tpm-div-mixte', 'tpm-conversions-mixte', 'conversions-longueur'].includes(exerciseType)
  if (fixedWorksheetGrids.has(exerciseType) || fixedTpmGrid || block.realMapPart ||
      exerciseType.startsWith('math-glossaire-') || exerciseType === reperageExercises.missingArrow ||
      items.some(({ layout }) => layout === 'card-grid' || layout === 'calligraphy' ||
        layout === 'coord' && exerciseType !== 'transformations-tracer-axes')) return []
  const capacity = worksheetColumnCapacity(block)
  return choices.filter(columns => columns <= capacity && worksheetBlockColumns({ ...block, columns }) === columns)
}

export function worksheetBlockColumns({ columns, exerciseType, items, compactColumns }: WorksheetBlock): number {
  const count = Math.max(1, Math.min(columns ?? 1, compactColumns ? 2 : 3))
  if (exerciseType === SYMMETRY_WORKSHOP) return Math.max(1, Math.min(items.length, 3))
  if (exerciseType === REFLECTION_GRID_EXERCISE) return items.length > 1 && items.every(({ isometry }) =>
    isometryReflectionAxis(isometry?.variant, isometry?.reflectionAxis) === 'x') ? 2 : 1
  if (isGeometryStoryProblem(exerciseType)) return 1
  if (exerciseType === READ_TEMPERATURE) return 2
  if (isIsometryExercise(exerciseType) || exerciseType === RELATIVE_LINE || exerciseType === TEMPERATURE_VARIATION || exerciseType === PROPORTION_TABLE || exerciseType === PERCENTAGE_BENCHMARKS || exerciseType === CHOOSE_MEASUREMENT_UNIT ||
    isShapeAnswerExercise(exerciseType) || exerciseType === reperageExercises.positions ||
    exerciseType === NUMBER_CROSSWORDS || exerciseType === FRACTION_PRIORITIES || exerciseType === CLASSIFY_ANGLES || exerciseType === FIGURE_PROPERTIES || exerciseType === MIXED_PROPERTIES) return 1
  if (items.some(item => fullWidthLayouts.has(item.layout) ||
    item.layout === 'coord' && exerciseType !== 'transformations-tracer-axes' ||
    (item.layout === 'text' || item.layout === 'geo') && (item.calcAnswer || item.responseAnswer || item.prompt?.includes('\n')) ||
    item.logistiqueTable || item.logistiqueNarrative)) return 1

  if (hasThreePowerColumns(exerciseType) || hasThreeRootColumns(exerciseType)) return Math.min(columns ?? 3, compactColumns ? 2 : 3)
  if (isMathCardPractice(exerciseType)) return Math.min(columns ?? 2, 2)
  if (exerciseType === DECIMAL_EQUAL_RESULTS || isDecimalSurfaceCalculation(exerciseType)) return 1
  if ([FRACTION_CHOICE_TRACK, FRACTION_NUMBER_LINE, FRACTION_PARTITION, FRACTION_STRIPS, 'multiples-reconnaitre', 'decimaux-droite-graduee', 'decimaux-bonne-place'].includes(exerciseType) || isIntegerTrackPractice(exerciseType)) return 1
  if (exerciseType === NUMBER_RIDDLES || exerciseType === BASE_TEN_EXCHANGES || exerciseType === 'nombres-groupements' || exerciseType === NUMBER_TAGS) return 1
  if (exerciseType === READ_PROBLEM) return 2
  if (isComparisonWorkshop(exerciseType) && items.some(({ numberWorkshop }) => numberWorkshop?.kind === 'group' && numberWorkshop.circle)) {
    return items.length > 1 ? 2 : 1
  }
  if (exerciseType === NUMBER_LINE || exerciseType === NUMBER_SEQUENCE ||
      ['tpm-suite', 'tpm-grandes-suites', 'tpm-suites-6'].includes(exerciseType) ||
      exerciseType === SORT_NUMBERS || exerciseType === comparisonTypes.bricks || exerciseType === comparisonTypes.bags ||
      exerciseType === measurementTypes.dough) return 1
  if (fillsPictureActivityPage(exerciseType) || isFishingPractice(exerciseType) || [PICTURE_ADDITIONS, SHEEP_PEN_SUBTRACTION, SUBTRACTION_IMAGES, SUM_BUBBLES,
    CALCULATION_CHAIN, pictureMathTypes.bee, pictureMathTypes.multiplicationImages,
    pictureMathTypes.dessertTrays, pictureMathTypes.chocolate, pictureMathTypes.chocolateDivision,
    ILLUSTRATED_DIVISION, REPEATED_ADDITION].includes(exerciseType)) return 1
  if (isBlackjackType(exerciseType) &&
    items.some(item => item.pictureMath?.kind === 'thirty' && item.pictureMath.values.length === 4)) return Math.min(columns ?? 2, 2)
  if (exerciseType === UNDERSTAND_PROBLEM ||
    !isConfigurableArithmeticLine(exerciseType) && items.some(item => (item.lineOperands?.length ?? 0) > 2)) return 1
  if (isSingleColumnPractice(exerciseType) ||
    (isFundamentalPractice(exerciseType) && exerciseType !== SHAPE_PRACTICE) ||
    items.some(({ layout }) => internalGridLayouts.has(layout))) return 1
  if (isGuidedColumnType(exerciseType) || exerciseType === SHAPE_PRACTICE) return Math.min(columns ?? 2, 2)
  // Limite les formats qui doivent garder le calcul, le signe et les retenues côte à côte.
  if (compactColumns && items.some(({ layout, digitsA }) =>
    layout === 'division-column' || layout === 'op-table' || (layout === 'column' || layout === 'column-empty') && (digitsA?.length ?? 0) > 5)) return 1
  return count
}
