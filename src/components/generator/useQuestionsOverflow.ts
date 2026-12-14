import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import type { PageConfig } from '@/math/types'
import type { AlgebraPageMetrics } from '@/math/worksheet-math-pagination'
import { mathOverflowLimit, measureAlgebraPages, worksheetPanelOverflows } from './worksheet-overflow'

type OverflowDeps = {
  activePage: PageConfig | undefined
  pageIndex: number
  sheetIndex: number
  onMathOverflow?: (configIndex: number, limit: number) => void
  onAlgebraMeasured?: (configIndex: number, metrics: AlgebraPageMetrics) => void
}

const visiblePanels = '.a5-half, .worksheet-sheet:not(.is-a5-double)'
const measuredElements = '.worksheet-sheet, .sheet-body, .exercise-grid, .exercise-block'

/** Keep the observer attached to the preview while its pages and exercises change. */
export function useQuestionsOverflow({
  activePage, pageIndex, sheetIndex, onMathOverflow, onAlgebraMeasured,
}: OverflowDeps) {
  const [questionsOverflow, setQuestionsOverflow] = useState(false)
  const current = useRef({ pageIndex, onMathOverflow, onAlgebraMeasured })
  const requestMeasurement = useRef<(() => void) | null>(null)

  useLayoutEffect(() => {
    current.current = { pageIndex, onMathOverflow, onAlgebraMeasured }
  }, [pageIndex, onMathOverflow, onAlgebraMeasured])

  useLayoutEffect(() => {
    requestMeasurement.current?.()
  }, [activePage, pageIndex, sheetIndex])

  const observePreview = useCallback((stage: HTMLDivElement | null) => {
    if (!stage) return
    let pendingFrame: number | undefined
    let targetsChanged = true
    let targets = new Set<Element>()

    const measure = () => {
      const { pageIndex, onMathOverflow, onAlgebraMeasured } = current.current
      const panels = Array.from(stage.querySelectorAll<HTMLElement>(visiblePanels))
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

    const scheduleMeasurement = () => {
      if (pendingFrame !== undefined) return
      pendingFrame = requestAnimationFrame(() => {
        pendingFrame = undefined
        if (targetsChanged) {
          targetsChanged = false
          const next = new Set(stage.querySelectorAll(measuredElements))
          for (const target of targets) if (!next.has(target)) resize.unobserve(target)
          for (const target of next) if (!targets.has(target)) resize.observe(target)
          targets = next
        }
        measure()
      })
    }

    const resize = new ResizeObserver(scheduleMeasurement)
    resize.observe(stage)
    const mutations = new MutationObserver(records => {
      targetsChanged ||= records.some(record => record.type === 'childList' || record.attributeName === 'class')
      scheduleMeasurement()
    })
    mutations.observe(stage, {
      childList: true, subtree: true, characterData: true, attributes: true,
      attributeFilter: ['class', 'style', 'hidden', 'data-worksheet-config', 'data-algebra-flow', 'data-worksheet-continuation'],
    })
    requestMeasurement.current = scheduleMeasurement
    scheduleMeasurement()

    return () => {
      requestMeasurement.current = null
      if (pendingFrame !== undefined) cancelAnimationFrame(pendingFrame)
      mutations.disconnect()
      resize.disconnect()
    }
  }, [])

  return { questionsOverflow, observePreview }
}
