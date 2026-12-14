import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import type { PageConfig } from '@/math/types'
import type { AlgebraPageMetrics } from '@/math/worksheet-math-pagination'
import { mathOverflowLimit, measureAlgebraPages, worksheetPanelOverflows } from './worksheet-overflow'

type OverflowDeps = {
  activePage: PageConfig | undefined
  pageIndex: number
  sheetIndex: number
  mathLayoutKey: object
  previewMathLimit?: number
  confirmMathPageLimit?: (configIndex: number, fitsLikeBefore: boolean) => void
  onMathOverflow?: (configIndex: number, limit: number) => void
  onAlgebraMeasured?: (configIndex: number, metrics: AlgebraPageMetrics) => void
}

const visiblePanels = '.a5-half:not([aria-hidden="true"]), .worksheet-sheet:not(.is-a5-double)'
const measuredElements = `${visiblePanels}, .sheet-body, .exercise-grid, .exercise-block, .doc-footer`

function containsMeasuredElement(node: Node) {
  return node instanceof Element && (node.matches(measuredElements) || node.querySelector(measuredElements) !== null)
}

function mathPanelSizes(panels: readonly HTMLElement[], pageIndex: number) {
  return panels.flatMap(panel => {
    if (Number(panel.dataset.worksheetConfig) !== pageIndex) return []
    const body = panel.querySelector<HTMLElement>(':scope > .sheet-body')
    if (!body?.clientHeight) return []
    return [{
      panel, width: body.clientWidth, height: body.clientHeight,
      blocks: Array.from(body.querySelectorAll<HTMLElement>(':scope > .exercise-block'), block => block.offsetHeight),
    }]
  })
}

function keepsMathPanelSizes(before: ReturnType<typeof mathPanelSizes>, after: ReturnType<typeof mathPanelSizes>) {
  return before.length === after.length && before.every((previous, index) => {
    const next = after[index]!
    return previous.panel === next.panel && previous.width === next.width && previous.height === next.height &&
      previous.blocks.length === next.blocks.length &&
      previous.blocks.every((height, block) => next.blocks[block] === height)
  })
}

/** Keep the observer attached to the preview while its pages and exercises change. */
export function useQuestionsOverflow({
  activePage, pageIndex, sheetIndex, mathLayoutKey, previewMathLimit, confirmMathPageLimit,
  onMathOverflow, onAlgebraMeasured,
}: OverflowDeps) {
  const [questionsOverflow, setQuestionsOverflow] = useState(false)
  const current = useRef({ pageIndex, mathLayoutKey, previewMathLimit, confirmMathPageLimit, onMathOverflow, onAlgebraMeasured })
  const requestMeasurement = useRef<(() => void) | null>(null)

  useLayoutEffect(() => {
    current.current = { pageIndex, mathLayoutKey, previewMathLimit, confirmMathPageLimit, onMathOverflow, onAlgebraMeasured }
  }, [pageIndex, mathLayoutKey, previewMathLimit, confirmMathPageLimit, onMathOverflow, onAlgebraMeasured])

  useLayoutEffect(() => {
    requestMeasurement.current?.()
  }, [activePage, pageIndex, sheetIndex, mathLayoutKey, previewMathLimit, confirmMathPageLimit])

  const observePreview = useCallback((stage: HTMLDivElement | null) => {
    if (!stage) return
    let pendingFrame: number | undefined
    let targetsChanged = true
    let targets = new Set<Element>()
    let panels: HTMLElement[] = []
    let layoutKey: object | undefined
    let stageWidth: number | undefined
    const dirty = new Set<HTMLElement>()
    const overflows = new Map<HTMLElement, number | undefined>()
    let lastFit: { key: object; limit: number; panels: ReturnType<typeof mathPanelSizes> } | undefined

    const markChanged = (node: Node) => {
      const element = node instanceof Element ? node : node.parentElement
      const panel = element?.closest<HTMLElement>(visiblePanels)
      if (panel && stage.contains(panel)) dirty.add(panel)
      else element?.querySelectorAll<HTMLElement>(visiblePanels).forEach(child => dirty.add(child))
    }

    const measure = () => {
      const {
        pageIndex, mathLayoutKey, previewMathLimit, confirmMathPageLimit, onMathOverflow, onAlgebraMeasured,
      } = current.current
      if (layoutKey !== mathLayoutKey) {
        layoutKey = mathLayoutKey
        panels.forEach(panel => dirty.add(panel))
      }
      for (const panel of dirty) {
        if (stage.contains(panel) && panel.matches(visiblePanels) && worksheetPanelOverflows(panel)) {
          overflows.set(panel, mathOverflowLimit(panel))
        } else {
          overflows.delete(panel)
        }
      }
      dirty.clear()

      const metrics = onAlgebraMeasured && measureAlgebraPages(panels, pageIndex)
      if (metrics) onAlgebraMeasured(pageIndex, metrics)
      let overflow = false
      let mathLimit = Infinity
      for (const [panel, cachedLimit] of overflows) {
        const canMeasure = panel.dataset.algebraFlow === 'true' && metrics
        const limit = !canMeasure && onMathOverflow && cachedLimit
        if (typeof limit !== 'number') overflow = true
        else mathLimit = Math.min(mathLimit, limit)
      }
      if (mathLimit !== Infinity) {
        lastFit = undefined
        onMathOverflow?.(pageIndex, mathLimit)
      } else if (previewMathLimit !== undefined) {
        const sizes = mathPanelSizes(panels, pageIndex)
        if (sizes.length) {
          if (confirmMathPageLimit) {
            const fitsLikeBefore = lastFit?.key === mathLayoutKey && lastFit.limit === previewMathLimit &&
              keepsMathPanelSizes(lastFit.panels, sizes)
            confirmMathPageLimit(pageIndex, fitsLikeBefore)
          }
          lastFit = { key: mathLayoutKey, limit: previewMathLimit, panels: sizes }
        }
      } else {
        lastFit = undefined
      }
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
          panels = Array.from(stage.querySelectorAll<HTMLElement>(visiblePanels))
          const present = new Set(panels)
          for (const panel of overflows.keys()) if (!present.has(panel)) overflows.delete(panel)
          for (const panel of panels) if (!targets.has(panel)) dirty.add(panel)
          targets = next
        }
        measure()
      })
    }

    const resize = new ResizeObserver(entries => {
      for (const { target, contentRect } of entries) {
        if (target !== stage) markChanged(target)
        else if (stageWidth !== contentRect.width) {
          stageWidth = contentRect.width
          markChanged(stage)
        }
      }
      if (dirty.size) scheduleMeasurement()
    })
    resize.observe(stage)
    const mutations = new MutationObserver(records => {
      for (const { type, target, addedNodes, removedNodes, attributeName } of records) {
        if (type === 'childList') {
          targetsChanged ||= Array.from(addedNodes).some(containsMeasuredElement) || Array.from(removedNodes).some(containsMeasuredElement)
          if (target === stage) addedNodes.forEach(markChanged)
          else markChanged(target)
        } else {
          if ((attributeName === 'class' || attributeName === 'aria-hidden') && target instanceof Element) {
            targetsChanged ||= targets.has(target) !== target.matches(measuredElements)
          }
          markChanged(target)
        }
      }
      if (targetsChanged || dirty.size) scheduleMeasurement()
    })
    mutations.observe(stage, {
      childList: true, subtree: true, characterData: true, attributes: true,
      attributeFilter: [
        'class', 'style', 'hidden', 'aria-hidden', 'data-worksheet-config', 'data-worksheet-questions',
        'data-algebra-flow', 'data-worksheet-continuation', 'data-question-offset', 'data-source-block-index',
      ],
    })
    const onMediaLoad = (event: Event) => {
      if (!(event.target instanceof Element)) return
      markChanged(event.target)
      if (dirty.size) scheduleMeasurement()
    }
    stage.addEventListener('load', onMediaLoad, true)
    requestMeasurement.current = scheduleMeasurement
    scheduleMeasurement()

    return () => {
      requestMeasurement.current = null
      if (pendingFrame !== undefined) cancelAnimationFrame(pendingFrame)
      stage.removeEventListener('load', onMediaLoad, true)
      mutations.disconnect()
      resize.disconnect()
    }
  }, [])

  return { questionsOverflow, observePreview }
}
