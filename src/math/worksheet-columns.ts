import type { MathItem, WorksheetBlock } from './types'
import { isGuidedColumnType, isSingleColumnPractice } from './guided-practice'
import { isFundamentalPractice, SHAPE_PRACTICE } from './fundamental-practice'
import { BASE_TEN_EXCHANGES, isComparisonWorkshop, NUMBER_LINE, NUMBER_RIDDLES, NUMBER_SEQUENCE, NUMBER_TAGS, SORT_NUMBERS } from './numeracy-workshop'
import { pictureMathTypes } from './arithmetic-pictures'
import { CALCULATION_CHAIN, FISHING_ADDITION, MISSING_SIGNS, PICTURE_ADDITIONS, SUM_BUBBLES } from './illustrated-arithmetic'
import { SUBTRACTION_IMAGES } from './subtraction-objects'
import { isConfigurableArithmeticLine } from './line-arithmetic'
import { READ_PROBLEM, UNDERSTAND_PROBLEM } from './problem-study'
import { comparisonTypes } from './comparison'
import { measurementTypes } from './measurement-pictures'

const internalGridLayouts: ReadonlySet<MathItem['layout']> = new Set([
  'vocab-table', 'letter-grid', 'syllable-table', 'vocab-match', 'syllable-complete',
  'listen-check', 'syllable-sound', 'syllable-pronounce', 'mark-letter', 'phrase-scramble',
  'determinant-fill', 'dictee-grid', 'count-sound', 'read-phrases', 'audio-match', 'audio-order', 'word-search',
])

export function worksheetBlockColumns({ columns, exerciseType, items }: WorksheetBlock): number {
  if (exerciseType === NUMBER_RIDDLES || exerciseType === BASE_TEN_EXCHANGES || exerciseType === 'nombres-groupements' || exerciseType === NUMBER_TAGS) return 1
  if (exerciseType === READ_PROBLEM) return 2
  if (isComparisonWorkshop(exerciseType) && items.some(({ numberWorkshop }) => numberWorkshop?.kind === 'group' && numberWorkshop.circle)) {
    return items.length > 1 ? 2 : 1
  }
  if (exerciseType === NUMBER_LINE || exerciseType === NUMBER_SEQUENCE || exerciseType === MISSING_SIGNS ||
      exerciseType === SORT_NUMBERS || exerciseType === comparisonTypes.bricks || exerciseType === comparisonTypes.bags ||
      exerciseType === measurementTypes.dough) return 1
  if ([PICTURE_ADDITIONS, SUBTRACTION_IMAGES, SUM_BUBBLES, FISHING_ADDITION, CALCULATION_CHAIN,
    pictureMathTypes.bee, pictureMathTypes.paths, pictureMathTypes.keys].includes(exerciseType)) return 1
  if (exerciseType === pictureMathTypes.thirty &&
    items.some(item => item.pictureMath?.kind === 'thirty' && item.pictureMath.values.length === 4)) return Math.min(columns ?? 2, 2)
  if (exerciseType === UNDERSTAND_PROBLEM ||
    !isConfigurableArithmeticLine(exerciseType) && items.some(item => (item.lineOperands?.length ?? 0) > 2)) return 1
  if (isSingleColumnPractice(exerciseType) ||
    (isFundamentalPractice(exerciseType) && exerciseType !== SHAPE_PRACTICE) ||
    items.some(({ layout }) => internalGridLayouts.has(layout))) return 1
  if (isGuidedColumnType(exerciseType) || exerciseType === SHAPE_PRACTICE) return Math.min(columns ?? 2, 2)
  return columns ?? 1
}
