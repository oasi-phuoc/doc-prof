import { useEffect, useRef, useState } from 'react'
import type { OperationProgress } from '@/components/OperationProgressDialog'
import { worksheetBuildSteps } from '@/math/generate'
import { worksheetBuildCache, type WorksheetBuildCache } from '@/math/worksheet-build-cache'
import type { PageConfig, WorksheetPage } from '@/math/types'
import { LOGISTIQUE_PQ_DOMAIN } from '@/logistique/domains'
import { isA5DoubleFormat, pageForA5Half, type SheetFormat } from './sheet-format'

export type WorksheetGenerationRequest = {
  pages: PageConfig[]
  seed: number
  evaluation?: boolean
  points?: number
  apply: () => void
}

type Layout = NonNullable<Parameters<typeof worksheetBuildSteps>[3]>
type Prepared = {
  pages: PageConfig[]
  seed: number
  points: number
  layout: Layout
  sheets: WorksheetPage[]
  left?: WorksheetPage[]
  right?: WorksheetPage[]
}

export function useWorksheetGeneration(sheetFormat: SheetFormat, layout: Layout, currentPoints: number,
  caches: Record<'main' | 'left' | 'right', WorksheetBuildCache>) {
  const task = useRef<AbortController | null>(null)
  const prepared = useRef<Prepared | undefined>(undefined)
  const [progress, setProgress] = useState<OperationProgress | null>(null)
  useEffect(() => () => {
    task.current?.abort()
    task.current = null
  }, [])

  async function generate(prepare: () => WorksheetGenerationRequest | undefined) {
    if (task.current) return
    const controller = new AbortController()
    task.current = controller
    const { signal } = controller
    setProgress({ label: 'Préparation de la fiche…' })
    try {
      // Give the progress dialog a paint before drawing the first activity.
      await new Promise<void>(resolve => {
        if (document.hidden) setTimeout(resolve, 0)
        else requestAnimationFrame(() => setTimeout(resolve, 0))
      })
      signal.throwIfAborted()
      const request = prepare()
      if (!request?.pages.length) return
      const { pages, seed } = request
      const points = request.points ?? currentPoints
      const a5 = isA5DoubleFormat(sheetFormat) && !pages.some(page => page.domain === LOGISTIQUE_PQ_DOMAIN)
      const nextLayout = { a5, hideChrome: layout.hideChrome, fontScale: layout.fontScale,
        evaluation: request.evaluation ?? layout.evaluation }
      const total = pages.length * (a5 ? 3 : 1)
      let done = 0
      const nextCaches = { main: worksheetBuildCache(), left: worksheetBuildCache(), right: worksheetBuildCache() }
      const build = async (source: PageConfig[], cache: WorksheetBuildCache) => {
        const steps = worksheetBuildSteps(source, seed, points, nextLayout, cache)
        let step = steps.next()
        while (!step.done) {
          setProgress({ label: 'Génération de la fiche…', max: total, value: ++done })
          await new Promise<void>(resolve => setTimeout(resolve, 0))
          signal.throwIfAborted()
          step = steps.next()
        }
        return step.value
      }
      const sheets = await build(pages, nextCaches.main)
      const left = a5 ? await build(pages.map(page => pageForA5Half(page, 'left')), nextCaches.left) : undefined
      const right = a5 ? await build(pages.map(page => pageForA5Half(page, 'right')), nextCaches.right) : undefined
      signal.throwIfAborted()
      for (const half of ['main', 'left', 'right'] as const) Object.assign(caches[half], nextCaches[half])
      prepared.current = { pages, seed, points, layout: nextLayout, sheets, left, right }
      request.apply()
    } catch (error) {
      if (!signal.aborted) setProgress({
        label: error instanceof Error ? error.message : 'La fiche n’a pas pu être générée.',
        finished: true,
      })
    } finally {
      if (task.current === controller) {
        task.current = null
        setProgress(current => current?.finished ? current : null)
      }
    }
  }

  function cancel() {
    task.current?.abort()
    setProgress(null)
  }

  return { generate, cancel, progress, prepared: prepared.current }
}

export function matchesGeneration(prepared: Prepared | undefined, pages: PageConfig[], seed: number, points: number, layout: Layout):
  prepared is Prepared {
  return Boolean(prepared && prepared.pages === pages && prepared.seed === seed && prepared.points === points &&
    prepared.layout.a5 === layout.a5 && prepared.layout.hideChrome === layout.hideChrome &&
    prepared.layout.fontScale === layout.fontScale && prepared.layout.evaluation === layout.evaluation &&
    !layout.mathMaxItemsByConfig && !layout.algebraMetricsByConfig)
}
