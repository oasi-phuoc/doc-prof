import { headingForSlice } from './page-break-heading'
import { isWrittenProblem } from './problem-help'
import type { MathItem, WorksheetBlock } from './types'

export function usesMathAutoPagination(domain: string | undefined): boolean {
  return domain === 'algèbre' || domain === 'géométrie'
}

type MathPaper = { a5: boolean; hideChrome: boolean; fontScale: number; maxItems?: number }

function questionHeight(item: MathItem, block: WorksheetBlock): number {
  if (item.baseTen) return 220
  if (item.problemStudy || block.problemHelp || isWrittenProblem(item)) return 235
  if (item.layout === 'count-icons') return 350
  if (item.coordScene || item.layout === 'coord' || item.spatialReasoning) return 320
  if (item.layout === 'geo' && (item.calcAnswer || item.responseAnswer)) return 310
  if (item.layout === 'segment-measure' || item.solidViews || item.translationPractice || item.exerciseImage ||
      item.measureScale || item.layout === 'symmetry-grid' || item.figureConstruction || item.geometryWorkshop ||
      item.numberLine || item.graphPractice || item.areaFigures || item.rectangleMeasures) return 215
  if (item.layout === 'geo' || item.layout === 'fraction-shape') return 145
  if (item.layout === 'column' || item.layout === 'column-empty') return 117
  if (item.layout === 'division-column') return 175
  if (item.layout === 'equation') return 265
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
  const headingHeight = 80 * Math.max(1, paper.fontScale)
  const pageHeight = () => {
    if (paper.a5) return paper.hideChrome ? 640 : 382
    return paper.hideChrome || hasEarlierPage() ? 925 : 735
  }
  const flush = () => {
    if (pending.length) append(pending)
    pending = []
    used = 0
    pendingItems = 0
  }
  for (const block of blocks) {
    const fullWidth = block.exerciseType !== 'transformations-tracer-axes' && block.items.some(item => item.layout === 'coord')
    const columns = fullWidth ? 1 : Math.max(1, Math.min(block.columns ?? 1, paper.maxItems ?? Infinity))
    const gap = Math.max(8, block.questionGapPx ?? 0)
    const answerExtra = Math.max(0, (block.answerLineHeightPx ?? 0) - 28)
    let start = 0
    while (start < block.items.length) {
      let end = start
      let sliceHeight = start === 0 ? headingHeight : 16
      while (end < block.items.length) {
        const row = block.items.slice(end, end + columns)
        if (pendingItems + end - start + row.length > (paper.maxItems ?? Infinity)) break
        const height = Math.max(...row.map(item => questionHeight(item, block))) * Math.max(1, paper.fontScale) + gap + answerExtra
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
      start = end
      if (start < block.items.length) flush()
    }
    if (block.items.length === 0) pending.push(block)
  }
  flush()
}
