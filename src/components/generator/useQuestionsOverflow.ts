import { useEffect, useState, type RefObject } from 'react'
import type { InstitutionalHeader } from '@/components/math/PrintDocumentChrome'
import type { ExerciseBlock, PreviewMode, WorksheetPage } from '@/math/types'
import type { A5WorksheetPair } from './sheet-format'
import { mathOverflowLimit, worksheetPanelOverflows } from './worksheet-overflow'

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
}: OverflowDeps): boolean {
  const [questionsOverflow, setQuestionsOverflow] = useState(false)

  useEffect(() => {
    const frame = previewFrameRef.current
    if (!frame) return
    const stage = frame.closest('.sheet-stage') ?? frame

    const measure = () => {
      const panels = stage.querySelectorAll<HTMLElement>('.a5-half, .worksheet-sheet:not(.is-a5-double)')
      let overflow = false
      let mathLimit = Infinity
      for (const panel of panels) {
        if (!worksheetPanelOverflows(panel)) continue
        const limit = onMathOverflow && mathOverflowLimit(panel)
        if (limit === undefined) overflow = true
        else mathLimit = Math.min(mathLimit, limit)
      }
      if (mathLimit !== Infinity) onMathOverflow?.(pageIndex, mathLimit)
      setQuestionsOverflow(overflow)
    }

    measure()
    const raf = requestAnimationFrame(measure)
    const observer = new ResizeObserver(measure)
    stage.querySelectorAll('.worksheet-sheet, .sheet-body, .exercise-grid, .exercise-block').forEach((node) => observer.observe(node))
    return () => {
      cancelAnimationFrame(raf)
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
  ])

  return questionsOverflow
}
