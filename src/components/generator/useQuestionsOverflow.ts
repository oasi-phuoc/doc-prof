import { useEffect, useState, type RefObject } from 'react'
import type { InstitutionalHeader } from '@/components/math/PrintDocumentChrome'
import type { ExerciseBlock, PreviewMode, WorksheetPage } from '@/math/types'
import type { A5WorksheetPair } from './sheet-format'
import type { AlgebraPageMetrics } from '@/math/worksheet-math-pagination'
import { mathOverflowLimit, measureAlgebraPages, worksheetPanelOverflows } from './worksheet-overflow'

type OverflowDeps = {
  previewFrameRef: RefObject<HTMLDivElement | null>
  previewWorksheets: WorksheetPage[]
  pageIndex: number
  sheetIndex: number
  mode: PreviewMode
  seed: number
  activeBlock: ExerciseBlock
  extraBlocks: ExerciseBlock[] | undefined
  evalMode: boolean
  institutional: InstitutionalHeader
  physicalSheets?: readonly A5WorksheetPair[] | null
  onMathOverflow?: (configIndex: number, limit: number) => void
  onAlgebraMeasured?: (configIndex: number, metrics: AlgebraPageMetrics) => void
}

/**
 * Observe la fiche A4 et signale si le contenu déborde
 * (grille, corps, pied chevauché).
 */
export function useQuestionsOverflow({
  previewFrameRef,
  previewWorksheets,
  pageIndex,
  sheetIndex,
  mode,
  seed,
  activeBlock,
  extraBlocks,
  evalMode,
  institutional,
  physicalSheets,
  onMathOverflow,
  onAlgebraMeasured,
}: OverflowDeps): boolean {
  const [questionsOverflow, setQuestionsOverflow] = useState(false)

  useEffect(() => {
    const frame = previewFrameRef.current
    if (!frame) return
    const stage = frame.closest('.sheet-stage') ?? frame

    const measure = () => {
      const panels = Array.from(stage.querySelectorAll<HTMLElement>('.a5-half, .worksheet-sheet:not(.is-a5-double)'))
      const metrics = onAlgebraMeasured && measureAlgebraPages(panels, pageIndex)
      if (metrics) onAlgebraMeasured(pageIndex, metrics)
      let overflow = false
      let mathLimit = Infinity
      for (const panel of panels) {
        if (!worksheetPanelOverflows(panel)) continue
        const canMeasure = panel.dataset.algebraFlow === 'true' && metrics
        const limit = !canMeasure && onMathOverflow && mathOverflowLimit(panel)
        if (typeof limit !== 'number') overflow = true
        else mathLimit = Math.min(mathLimit, limit)
      }
      if (mathLimit !== Infinity) onMathOverflow?.(pageIndex, mathLimit)
      setQuestionsOverflow(overflow)
    }

    let pendingFrame: number | undefined
    const scheduleMeasurement = () => {
      if (pendingFrame !== undefined) return
      pendingFrame = requestAnimationFrame(() => {
        pendingFrame = undefined
        measure()
      })
    }
    const observer = new ResizeObserver(scheduleMeasurement)
    stage.querySelectorAll('.worksheet-sheet, .sheet-body, .exercise-grid, .exercise-block').forEach((node) => observer.observe(node))
    scheduleMeasurement()
    return () => {
      if (pendingFrame !== undefined) cancelAnimationFrame(pendingFrame)
      observer.disconnect()
    }
  }, [
    previewFrameRef,
    previewWorksheets,
    pageIndex,
    sheetIndex,
    mode,
    seed,
    activeBlock.count,
    activeBlock.columns,
    activeBlock.exerciseType,
    activeBlock.coordLibre,
    activeBlock.coordCols,
    activeBlock.coordRows,
    activeBlock.coordAxis,
    activeBlock.coordRange,
    activeBlock.coordCellMm,
    activeBlock.coordUnitSquares,
    activeBlock.coordOriginCol,
    activeBlock.coordOriginRow,
    activeBlock.coordMarks,
    extraBlocks,
    evalMode,
    institutional,
    physicalSheets,
    onMathOverflow,
    onAlgebraMeasured,
  ])

  return questionsOverflow
}
