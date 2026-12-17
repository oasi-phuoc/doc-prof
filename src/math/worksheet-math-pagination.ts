import { AREA_STORIES, PERIMETER_STORIES } from './geometry-story-problems'
import { ROOT_OPERATIONS } from './root-practice'
import { CHOCOLATE_BAR_MIN_SIDE, dessertTrayLayout, isPicturePyramid } from './arithmetic-pictures'
import { POWER_OPERATIONS } from './power-templates'
import { headingForSlice } from './page-break-heading'
import { MEASUREMENT_UNITS_PER_A4 } from './measurement-practice'
import { boundsSteps, INSERT_NUMBER } from './number-intervals'
import { paperMargin } from './activity-spacing'
import { worksheetBlockColumns } from './worksheet-columns'
import { problemIllustrations, problemNetDimensions } from './problem-illustrations'
import { problemActionSequence } from './problem-action-sequences'
import { problemReadingText } from './problem-statement'
import { isWrittenProblem } from './problem-help'
import { isGroupedProblem } from './grouped-problems'
import { commonNumberRows } from './common-number-lists'
import { calculationChainColumns } from './illustrated-arithmetic'
import { comparisonSelectionLayout, COMPARISON_PORTRAIT_LIMIT, isPortraitComparison } from './comparison'
import { FRACTION_NUMBER_LINE, FRACTION_TRACK_PAGE_CAPACITY, isIntegerTrackPractice, TRACK_QUESTION_EXTRA_GAP } from './worksheet-practice'
import type { MathItem, WorksheetBlock, WorksheetMargins } from './types'

export function usesMathAutoPagination(domain: string | undefined): boolean {
  return domain === 'algèbre' || domain === 'géométrie'
}

export type AlgebraPageMetrics = {
  firstBody?: number
  laterBody?: number
  blocks: Record<number, { first?: number; continued?: number; rows: Record<number, number> }>
}

type MathPaper = { a5: boolean; hideChrome: boolean; fontScale: number; maxItems?: number; metrics?: AlgebraPageMetrics; algebra?: boolean; margins?: WorksheetMargins; blockGap?: number }

function questionHeight(item: MathItem, block: WorksheetBlock, a5: boolean): number {
  if (item.selectVariant === 'measurement-unit') return a5 ? 79 : 85
  if (item.townMap) return a5 ? 365 : 530
  if (item.parkPerimeter) return a5 ? 375 : 550
  if (item.geometryStory?.source.type === PERIMETER_STORIES) return a5 ? 335 : 425
  if (item.geometryStory?.source.type === AREA_STORIES) {
    const textAndWork = item.geometryStory.parts.length > 1 ? (a5 ? 223 : 285) : (a5 ? 164 : 207)
    return textAndWork + (block.problemHelp ? (a5 ? 119 : 166) : 0)
  }
  if (item.reperageVisual) return item.reperageVisual.kind === 'axes' ? 243 : 205
  if (item.glossary?.completeTerm) return a5 ? 101 : 85
  const visualShapes = item.worksheetPractice?.visualShapes
  if (visualShapes?.kind === 'vocabulary') {
    return visualShapes.format === 'image' ? (a5 ? 104 : 119)
      : visualShapes.format === 'phrase' ? 72 : (a5 ? 113 : 134)
  }
  if (visualShapes?.kind === 'object') return a5 ? 142 : 186
  if (visualShapes) return a5 ? 168 : 211
  const pythagoras = item.worksheetPractice?.pythagoras
  if (pythagoras) {
    switch (pythagoras.kind) {
      case 'identify': return a5 ? 159 : 206
      case 'equation': return a5 ? 139 : 174
      case 'squares': return a5 ? 191 : 228
      case 'check': return a5 ? 218 : 249
      case 'grid': return a5 ? 243 : 272
      case 'length': return a5 ? 217 : 254
      case 'context': return a5 ? 214 : 231
    }
  }
  const percentage = item.worksheetPractice?.percentage
  if (percentage) {
    switch (percentage.kind) {
      case 'grid': return a5 ? 130 : 160
      case 'collection': return a5 ? 201 : 235
      case 'benchmarks': return a5 ? 116 : 132
      case 'missing': return a5 ? 145 : 170
      case 'discount': return a5 ? 170 : 195
    }
  }
  const property = item.worksheetPractice?.operationProperty
  if (property) {
    switch (property.kind) {
      case 'arrays': return (a5 ? 52 : 64) + Math.max(property.rows, property.columns) * (a5 ? 17 : 21)
      case 'split-grid': return (a5 ? 95 : 105) + property.a * (a5 ? 14 : 17)
      case 'problem': return a5 ? 155 : 172
      case 'judgment': return a5 ? 94 : 106
      default: return a5 ? 85 : 96
    }
  }
  if (block.exerciseType === POWER_OPERATIONS || block.exerciseType === ROOT_OPERATIONS) return a5 ? 117 : 143
  const power = item.worksheetPractice?.power
  if (power) {
    switch (power.kind) {
      case 'square': return a5 ? 125 : 140
      case 'cube': return a5 ? 225 : 260
      case 'notation': return a5 ? 104 : 118
      case 'missing':
      case 'root-bounds': return a5 ? 62 : 75
    }
  }
  if (item.worksheetPractice?.equalResults) return a5 ? (item.worksheetPractice.equalResults.count > 5 ? 56 : 42) : 58
  if (item.commonNumberLists && item.a != null && item.b != null) {
    const perRow = Math.max(2, Math.floor((a5 ? 6 : 12) / (block.columns || 1)))
    const rows = commonNumberRows(item.commonNumberLists, item.a, item.b)
      .reduce((height, values) => height + Math.ceil(values.length / perRow), 0)
    return 48 + rows * (a5 ? 29 : 34)
  }
  if (item.worksheetPractice?.fractionStrip) return a5 ? 108 : 125
  if (item.worksheetPractice?.decimalSurface) return a5 ? 122 : 175
  if (item.worksheetPractice?.partitions) return a5 ? 131 : 139
  if (item.worksheetPractice?.fractionTrack) return a5 ? 158 : 197
  if (item.worksheetPractice?.compactTrack) return a5 ? 63 : 82
  if (item.worksheetPractice?.arithmeticGrid) return 84 + item.worksheetPractice.arithmeticGrid.values.length * 40
  if (item.illustratedArithmetic?.kind === 'chain') {
    const loops = item.illustratedArithmetic.changes.length + 1
    const rows = Math.ceil(loops / calculationChainColumns(loops))
    return (a5 ? 72 : 98) * rows + (a5 ? 30 : 34) * (rows - 1)
  }
  if (item.pictureMath?.kind === 'paths' || item.pictureMath?.kind === 'keys') return a5 ? 370 : 545
  if (item.additionObject || item.subtractionObjects) return a5 ? 76 : 103
  if (item.repeatedAdditionCards) return a5 ? 105 : 118
  if (item.pictureMath?.kind === 'thirty') return a5 ? 108 : 130
  if (item.pictureMath?.kind === 'divide') return item.pictureMath.form === 'glaces' ? (a5 ? 187 : 220) : (a5 ? 164 : 190)
  if (item.pictureMath?.kind === 'chocolate-division') return (a5 ? 61 : 75) + (item.pictureMath.rows * 4.5 + 12) * 96 / 25.4
  if (item.pictureMath?.kind === 'multiply') {
    const { form, rows, columns, groups } = item.pictureMath
    const answerLines = a5 ? 64 : 75
    if (form === 'grids' || form === 'patio') return answerLines + (a5 ? 95 : 140)
    if (form === 'chocolate') {
      const cellSize = rows >= CHOCOLATE_BAR_MIN_SIDE && columns >= CHOCOLATE_BAR_MIN_SIDE ? 4.5 : 1.9
      return answerLines + (rows * cellSize + 14) * 96 / 25.4
    }
    if (form === 'pastries' || form === 'chocolates') return answerLines + 28 + dessertTrayLayout(columns).rows * (a5 ? 42 : 46)
    if (form === 'eggs') return answerLines + Math.ceil(groups / 4) * (a5 ? 65 : 85)
    if (form === 'counters') return answerLines + Math.ceil(groups / 4) * (a5 ? 85 : 132)
    return answerLines + Math.ceil(groups / 4) * 78
  }
  if (isPicturePyramid(block.exerciseType) && item.pictureMath?.kind === 'pyramid') {
    return item.pictureMath.rows.length * 42.2 + (item.pictureMath.example ? 40 : 15)
  }
  if (item.bagObject) return a5 ? 118 : 112
  if (item.comparison?.kind === 'parcels') return (a5 ? 50 : 65) * (block.columns === 2 ? 1.5 : 1)
  if (item.comparison?.kind === 'bricks') return 32 + comparisonSelectionLayout(item.comparison).rows.length * 28
  if (item.comparison?.kind === 'bags') return 35 + comparisonSelectionLayout(item.comparison).rows.length * (a5 ? 91 : 136)
  if (item.comparison?.kind === 'lotto') return a5 ? 400 : 600
  if (item.measurement?.kind === 'dough') return a5 ? 200 : 250
  if (item.measurement?.kind === 'weights') return a5 ? 165 : 190
  if (isPortraitComparison(block.exerciseType)) return a5 ? 96 : 108
  if (item.numberWorkshop?.kind === 'base-ten') return a5 ? 153 : 180
  if (item.numberWorkshop?.kind === 'sequence') return 38
  if (item.layout === 'encadrement' || item.numberWorkshop?.kind === 'bounds' || item.numberWorkshop?.kind === 'between') return 46
  if (item.numberWorkshop?.kind === 'classification') return 175
  if (item.numberWorkshop?.kind === 'sort') return 100
  if (item.numberWorkshop?.kind === 'extreme') return 62
  if (item.numberWorkshop?.kind === 'axis' && item.numberWorkshop.decimalScale) return a5 ? 77 : 106
  if (item.counting?.kind === 'line' && item.counting.slopePercent != null) {
    return Math.ceil((70 + item.counting.slopePercent * 4.06) * (a5 ? .92 : 1.3)) + 12
  }
  if (item.counting?.kind === 'line' && item.counting.decimalScale) {
    return item.counting.angle ? (a5 ? 151 : 216) : (a5 ? 102 : 124)
  }
  if (item.numberWorkshop) return 130
  if (item.complexProblem?.crateLabels || item.mentalPractice?.kind === 'move') return a5 ? 440 : 520
  if (item.complexProblem) return a5 ? 350 : 445
  if (item.pictureMath || item.countingCase || item.mentalPractice) return a5 ? 205 : 265
  if (item.baseTen) return 220
  if (isGroupedProblem(block.exerciseType)) {
    const lineWidth = a5 ? 56 : 82
    const level = block.problemTextLevel ?? 'a2'
    const reading = problemReadingText(item, level)
    const paragraphs = [reading.text, reading.question].filter(Boolean).join('\n').split('\n')
    const prompts = paragraphs.reduce((lines, paragraph) => lines + Math.max(1, Math.ceil(paragraph.length / lineWidth)), 0)
    const sequence = block.problemHelp && problemActionSequence(item)
    if (sequence) {
      const sceneHeight = a5 ? 112 : 172
      if (level === 'a2') return 127 + sceneHeight + prompts * 24
      const captionWidth = Math.floor((lineWidth - sequence.scenes.length + 1) / sequence.scenes.length)
      const captionLines = Math.max(...sequence.scenes.map(({ label }) => Math.ceil(label.length / captionWidth)))
      const questionLines = Math.ceil(sequence.question.length / lineWidth)
      const statementLines = sequence.statement ? Math.ceil(sequence.statement.length / lineWidth) : 0
      return 127 + sceneHeight + captionLines * 22 + (statementLines + questionLines) * 24
    }
    const pictureHeight = !block.problemHelp ? 0 : problemNetDimensions(item.prompt) ? 118
      : problemIllustrations(item).some(cue => cue.scene) ? (a5 ? 100 : 128) : 84
    return 127 + prompts * 22 + (item.menuPrices ? 144 : 0) + pictureHeight
  }
  if (item.conversionPractice?.kind === 'problem') return 235 + 25
  if (item.problemStudy || block.problemHelp || isWrittenProblem(item)) return 235
  if (item.layout === 'count-icons') return 350
  if (item.spatialReasoning?.kind === 'side' || item.spatialReasoning?.kind === 'top') return a5 ? 138 : 153
  if (item.coordScene || item.layout === 'coord' || item.spatialReasoning) return 320
  if (item.measurementWorkshop?.hiddenPerimeter) return a5 ? 410 : 675
  if (item.compositeScene && block.exerciseType === 'perimetres-composees') {
    return a5 ? 330 : item.compositeScene.labels.length ? 435 : 365
  }
  if (item.layout === 'geo' && (item.calcAnswer || item.responseAnswer)) return 310
  if (item.relativeTemperature) return item.relativeTemperature.end == null ? (a5 ? 126 : 174) : 216
  if (item.numberLine?.signed) return 104
  if (item.conversionPractice) {
    const { kind } = item.conversionPractice
    if (kind === 'scale' || kind === 'area' || kind === 'volume') return 205
    if (kind === 'ruler' || kind === 'timeline' || kind === 'table') return 134
  }
  if (item.expressionPractice) {
    if (item.expressionPractice.kind === 'rectangle') return 200
    if (item.expressionPractice.kind === 'tiles' || item.expressionPractice.kind === 'bags') return 145
    if (item.expressionPractice.kind === 'program') return 132
  }
  if (item.functionExercise) {
    const { kind } = item.functionExercise
    if (kind === 'draw') return 290
    if (kind === 'graph-image' || kind === 'graph-inverse' || kind === 'slope') return 248
    if (kind === 'table') return 104
    if (kind === 'prices') return 155
  }
  if (item.layout === 'segment-measure' || item.solidViews || item.translationPractice || item.exerciseImage ||
      item.measureScale || item.layout === 'symmetry-grid' || item.figureConstruction || item.geometryWorkshop ||
      item.numberLine || item.graphPractice || item.areaFigures || item.rectangleMeasures) return 215
  if (item.layout === 'op-table') return a5 ? 216 : 246
  if (item.layout === 'geo' || item.layout === 'fraction-shape') return 145
  if (item.layout === 'column' || item.layout === 'column-empty') {
    const partials = item.digitsPartials?.length ?? 0
    return 117 + (partials ? 10 + partials * 28 : 0) + (item.prompt ? 24 : 0)
  }
  if (item.layout === 'division-column') return Math.max(175, 55 + (item.digitsPartials?.length ?? 0) * 30)
  if (item.priorityResponse === 'rewrite') return item.prompt?.includes('/') ? 106 : 82
  if (item.layout === 'equation') return item.equationIsolate ? 200 : 265
  if (item.algebraAnswerBelow) return 205 + (item.prompt?.includes('/') ? 38 : 0)
  if (item.layout === 'algebra' || block.problemDraftGrids?.length) return 180
  if (item.layout === 'text' && (item.prompt?.length ?? 0) > 95) return 125
  if (item.layout === 'text') return 78
  return 48
}

/** Répartit les exercices courants sans couper les lignes de la grille. */
export function appendMathExercisePages(blocks: readonly WorksheetBlock[], paper: MathPaper,
  hasEarlierPage: () => boolean, append: (blocks: WorksheetBlock[]) => void) {
  let pending: WorksheetBlock[] = []
  let used = 0
  let pendingItems = 0
  let pendingFractionTracks = 0
  let pendingPortraits = 0
  const headingHeight = 80 * Math.max(1, paper.fontScale)
  const pageHeight = () => {
    const measured = hasEarlierPage() ? paper.metrics?.laterBody : paper.metrics?.firstBody
    if (measured !== undefined) return measured - 2
    const top = paper.a5 ? 8 : 12
    const bottom = paper.a5 ? 7 : 10
    const marginDelta = ((paperMargin(paper.margins?.top) ?? top) - top +
      (paperMargin(paper.margins?.bottom) ?? bottom) - bottom) * 96 / 25.4
    const estimated = paper.a5 ? (paper.hideChrome ? 640 : 382) : (paper.hideChrome || hasEarlierPage() ? 925 : 735)
    return estimated - marginDelta
  }
  const flush = () => {
    if (pending.length) append(pending)
    pending = []
    used = 0
    pendingItems = 0
    pendingFractionTracks = 0
    pendingPortraits = 0
  }
  for (const block of blocks) {
    const fractionTracks = block.exerciseType === FRACTION_NUMBER_LINE
    const portraits = isPortraitComparison(block.exerciseType)
    const fullWidth = block.exerciseType !== 'transformations-tracer-axes' && block.items.some(item => item.layout === 'coord')
    const columns = fullWidth ? 1 : Math.max(1, Math.min(worksheetBlockColumns(block), paper.maxItems ?? Infinity))
    const metrics = block.sourceBlockIndex == null ? undefined : paper.metrics?.blocks[block.sourceBlockIndex]
    const gap = Math.max(8, block.questionGapPx ?? 0) + (block.questionPaddingPx ?? 0) +
      (isIntegerTrackPractice(block.exerciseType) ? TRACK_QUESTION_EXTRA_GAP : 0)
    const answerExtra = Math.max(0, (block.answerLineHeightPx ?? 0) - 28)
    let start = 0
    while (start < block.items.length) {
      let end = start
      const workshop = block.items[0]?.numberWorkshop
      const exampleHeight = workshop?.kind === 'bounds' || workshop?.kind === 'between' ||
        boundsSteps[block.exerciseType] || block.exerciseType === INSERT_NUMBER ? 164 * Math.max(1, paper.fontScale)
        : workshop?.kind === 'group' && workshop.consecutiveNumbers ? 36 * Math.max(1, paper.fontScale) : 0
      const hasSharedValues = block.givens?.length && block.items[0]?.algebraAnswerBelow
      const valuesHeight = hasSharedValues ? 42 * Math.max(1, paper.fontScale) : 0
      const answerClearance = block.items[0]?.algebraAnswerBelow ? 26 : 0
      let sliceHeight = (start === 0 ? metrics?.first ?? headingHeight + exampleHeight + valuesHeight
        : metrics?.continued ?? 16 + valuesHeight) + answerClearance
      if (pending.length) sliceHeight += paper.blockGap ?? 0
      while (end < block.items.length) {
        const item = block.items[end]
        const example = item?.pictureMath?.kind === 'pyramid' && item.pictureMath.example
        const row = block.items.slice(end, end + (example ? 1 : columns))
        if (!paper.a5 && item?.selectVariant === 'measurement-unit' && end - start + row.length > MEASUREMENT_UNITS_PER_A4) break
        if (pendingItems + end - start + row.length > (paper.maxItems ?? Infinity)) break
        if (portraits && pendingPortraits + end - start + row.length > COMPARISON_PORTRAIT_LIMIT) break
        if (fractionTracks && pendingFractionTracks + end - start + row.length > FRACTION_TRACK_PAGE_CAPACITY) break
        const calculationClearance = paper.algebra && row.some(isWrittenProblem) ? 25
          : row.some(item => item.geometryStory) ? 8 : 0
        const height = metrics?.rows[end] ?? (Math.max(...row.map(item => questionHeight(item, block, paper.a5))) *
          Math.max(1, paper.fontScale) + gap + answerExtra + calculationClearance)
        if ((end > start || pending.length) && used + sliceHeight + height > pageHeight()) break
        sliceHeight += height
        end += row.length
      }
      if (end === start) {
        flush()
        continue
      }
      pending.push({
        ...block,
        ...headingForSlice(block, start, block.items),
        itemOffset: start,
        items: block.items.slice(start, end),
        document: start === 0 ? block.document : undefined,
        problemDraftGrids: block.problemDraftGrids?.slice(start, end),
        oralAnswerModes: block.oralAnswerModes?.slice(start, end),
      })
      used += sliceHeight
      pendingItems += end - start
      if (fractionTracks) pendingFractionTracks += end - start
      if (portraits) pendingPortraits += end - start
      start = end
      if (start < block.items.length) flush()
    }
    if (block.items.length === 0) pending.push(block)
  }
  flush()
}
