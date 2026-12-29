import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { OperationProgressDialog, type OperationProgress } from '@/components/OperationProgressDialog'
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
  reuseCurrentDraws?: boolean
  apply: () => void
}

type Checkpoint = () => Promise<void> | undefined
export type StartWorksheetGeneration = (prepare: (checkpoint: Checkpoint) =>
  WorksheetGenerationRequest | undefined | Promise<WorksheetGenerationRequest | undefined>) => Promise<void>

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

const GENERATION_SLICE_MS = 12

function generationProgressStore() {
  let current: OperationProgress | null = null
  const listeners = new Set<() => void>()
  return {
    getSnapshot: () => current,
    subscribe(listener: () => void) {
      listeners.add(listener)
      return () => { listeners.delete(listener) }
    },
    publish(progress: OperationProgress | null) {
      current = progress
      for (const listener of listeners) listener()
    },
  }
}

function GenerationProgress({ store, cancel }: { store: ReturnType<typeof generationProgressStore>; cancel: () => void }) {
  const progress = useSyncExternalStore(store.subscribe, store.getSnapshot)
  return <OperationProgressDialog title="Génération de la fiche" progressLabel="Progression de la génération"
    progress={progress} onCancel={cancel} />
}

function waitForProgressPaint(): Promise<void> {
  return new Promise(resolve => {
    if (document.hidden) {
      setTimeout(resolve, 0)
      return
    }
    // The fallback also runs if the tab goes into the background before the next frame.
    const fallback = setTimeout(() => { cancelAnimationFrame(frame); resolve() }, 60)
    const frame = requestAnimationFrame(() => {
      clearTimeout(fallback)
      setTimeout(resolve, 0)
    })
  })
}

export function useWorksheetGeneration(sheetFormat: SheetFormat, layout: Layout, currentPoints: number,
  caches: Record<'main' | 'left' | 'right', WorksheetBuildCache>) {
  const task = useRef<AbortController | null>(null)
  const prepared = useRef<Prepared | undefined>(undefined)
  const [progress] = useState(generationProgressStore)
  useEffect(() => () => {
    task.current?.abort()
    task.current = null
  }, [])

  const generate: StartWorksheetGeneration = async prepare => {
    if (task.current) return
    const controller = new AbortController()
    task.current = controller
    const { signal } = controller
    progress.publish({ label: 'Préparation de la fiche…' })
    let sliceStarted = performance.now()
    const checkpoint: Checkpoint = () => {
      signal.throwIfAborted()
      if (performance.now() - sliceStarted < GENERATION_SLICE_MS) return
      return new Promise<void>(resolve => setTimeout(resolve, 0)).then(() => {
        signal.throwIfAborted()
        sliceStarted = performance.now()
      })
    }
    try {
      await waitForProgressPaint()
      signal.throwIfAborted()
      sliceStarted = performance.now()
      const request = await prepare(checkpoint)
      signal.throwIfAborted()
      if (!request?.pages.length) return
      const { pages, seed } = request
      const points = request.points ?? currentPoints
      const a5 = isA5DoubleFormat(sheetFormat) && !pages.some(page => page.domain === LOGISTIQUE_PQ_DOMAIN)
      const nextLayout = { a5, measureFle:layout.measureFle, hideChrome: layout.hideChrome, fontScale: layout.fontScale,
        evaluation: request.evaluation ?? layout.evaluation }
      const total = pages.length * (a5 ? 3 : 1)
      let done = 0
      const workingCache = (cache: WorksheetBuildCache) => request.reuseCurrentDraws ? { ...cache } : worksheetBuildCache()
      const nextCaches = { main: workingCache(caches.main), left: workingCache(caches.left), right: workingCache(caches.right) }
      const label = 'Génération de la fiche…'
      progress.publish({ label, max: total, value: done })
      const build = async (source: PageConfig[], cache: WorksheetBuildCache, sharedCache?: WorksheetBuildCache) => {
        const steps = worksheetBuildSteps(source, seed, points, nextLayout, cache, sharedCache)
        let step = steps.next()
        while (!step.done) {
          done++
          const pause = checkpoint()
          if (pause) {
            progress.publish({ label, max: total, value: done })
            await pause
          }
          step = steps.next()
        }
        return step.value
      }
      const sheets = await build(pages, nextCaches.main)
      const left = a5 ? await build(pages.map(page => pageForA5Half(page, 'left')), nextCaches.left) : undefined
      const right = a5 ? await build(pages.map(page => pageForA5Half(page, 'right')), nextCaches.right, nextCaches.left) : undefined
      signal.throwIfAborted()
      for (const half of ['main', 'left', 'right'] as const) Object.assign(caches[half], nextCaches[half])
      prepared.current = { pages, seed, points, layout: nextLayout, sheets, left, right }
      request.apply()
    } catch (error) {
      if (!signal.aborted) progress.publish({
        label: error instanceof Error ? error.message : 'La fiche n’a pas pu être générée.',
        finished: true,
      })
    } finally {
      if (task.current === controller) {
        task.current = null
        if (!progress.getSnapshot()?.finished) progress.publish(null)
      }
    }
  }

  function cancel() {
    task.current?.abort()
    task.current = null
    progress.publish(null)
  }

  return { generate, dialog: <GenerationProgress store={progress} cancel={cancel} />, prepared: prepared.current }
}

export function matchesGeneration(prepared: Prepared | undefined, pages: PageConfig[], seed: number, points: number, layout: Layout):
  prepared is Prepared {
  return Boolean(prepared && prepared.pages === pages && prepared.seed === seed && prepared.points === points &&
    prepared.layout.measureFle===layout.measureFle && prepared.layout.a5 === layout.a5 && prepared.layout.hideChrome === layout.hideChrome &&
    prepared.layout.fontScale === layout.fontScale && prepared.layout.evaluation === layout.evaluation &&
    !layout.mathMaxItemsByConfig && !layout.algebraMetricsByConfig)
}
