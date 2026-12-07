import { useLayoutEffect, useRef, useState, type ComponentPropsWithoutRef, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'
import type { ActivityOptionsMenu } from './SettingsPanel'

const DEFAULT_PREVIEW_WIDTH = 100 / 3
const MIN_PREVIEW_PIXELS = 340
const MAX_PREVIEW_WIDTH = 66
const MIN_EDITOR_PIXELS = 320
const MIN_OPTIONS_PIXELS = 252
const PREVIEW_WIDTH_KEY = 'generator:preview-width'

type WorkspaceProps = ComponentPropsWithoutRef<'div'> & {
  preview: ReactNode
  toolbar?: ReactNode
  optionsMenu: ActivityOptionsMenu | null
}
type ResizeStart = {
  pointerId: number
  x: number
  width: number
  preference: number
  availablePixels: number
  latestWidth: number
}

function clampWidth(width: number, minimum = DEFAULT_PREVIEW_WIDTH, maximum = MAX_PREVIEW_WIDTH) {
  return Math.min(maximum, Math.max(minimum, width))
}

function readPreviewWidth() {
  try {
    const stored = Number(window.localStorage.getItem(PREVIEW_WIDTH_KEY))
    if (Number.isFinite(stored)) return clampWidth(stored)
  } catch {
    // Le réglage reste disponible pendant la session.
  }
  return DEFAULT_PREVIEW_WIDTH
}

function rememberPreviewWidth(width: number) {
  try {
    window.localStorage.setItem(PREVIEW_WIDTH_KEY, String(width))
  } catch {
    // Le réglage reste disponible pendant la session.
  }
}

export function GeneratorWorkspace({ preview, toolbar, optionsMenu, children, ...props }: WorkspaceProps) {
  const [preference, setPreference] = useState(readPreviewWidth)
  const [availablePixels, setAvailablePixels] = useState(0)
  const workspace = useRef<HTMLDivElement>(null)
  const divider = useRef<HTMLDivElement>(null)
  const drag = useRef<ResizeStart | null>(null)
  const minSettingsPixels = optionsMenu ? MIN_EDITOR_PIXELS + MIN_OPTIONS_PIXELS : 0
  const maximumWidth = availablePixels > 0
    ? clampWidth(100 * (availablePixels - minSettingsPixels) / availablePixels, 0)
    : MAX_PREVIEW_WIDTH
  const minimumWidth = availablePixels > 0
    ? clampWidth(100 * MIN_PREVIEW_PIXELS / availablePixels, DEFAULT_PREVIEW_WIDTH, maximumWidth)
    : DEFAULT_PREVIEW_WIDTH
  const width = clampWidth(preference, minimumWidth, maximumWidth)

  useLayoutEffect(() => {
    const element = workspace.current
    const handle = divider.current
    if (!element || !handle) return
    const measure = () => setAvailablePixels(element.clientWidth - handle.offsetWidth)
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    observer.observe(handle)
    measure()
    return () => observer.disconnect()
  }, [])

  function resizePreference(requested: number, initialWidth: number, initialPreference: number) {
    const nextWidth = clampWidth(requested, minimumWidth, maximumWidth)
    return nextWidth === initialWidth ? initialPreference : nextWidth
  }

  function startResize(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0 || availablePixels <= 0) return
    const handle = event.currentTarget
    event.preventDefault()
    handle.focus({ preventScroll: true })
    handle.setPointerCapture(event.pointerId)
    drag.current = { pointerId: event.pointerId, x: event.clientX, width, preference, availablePixels, latestWidth: preference }
  }

  function moveDivider(event: PointerEvent<HTMLDivElement>) {
    const start = drag.current
    if (start?.pointerId !== event.pointerId) return
    const distance = event.clientX - start.x
    start.latestWidth = distance === 0 ? start.preference : resizePreference(
      start.width + 100 * distance / start.availablePixels, start.width, start.preference,
    )
    setPreference(start.latestWidth)
  }

  function finishResize(event: PointerEvent<HTMLDivElement>) {
    const start = drag.current
    if (start?.pointerId !== event.pointerId) return
    drag.current = null
    rememberPreviewWidth(start.latestWidth)
  }

  function resizeWithKeys(event: KeyboardEvent<HTMLDivElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey) return
    const widths = { ArrowLeft: width - 1, ArrowRight: width + 1, Home: DEFAULT_PREVIEW_WIDTH, End: maximumWidth }
    const next = widths[event.key as keyof typeof widths]
    if (typeof next !== 'number') return
    event.preventDefault()
    const nextPreference = event.key === 'Home' ? DEFAULT_PREVIEW_WIDTH : resizePreference(next, width, preference)
    setPreference(nextPreference)
    rememberPreviewWidth(nextPreference)
  }

  return (
    <div {...props} ref={workspace} className="workspace generator-workspace"
      data-activity-options={optionsMenu ?? undefined}
      style={{
        '--worksheet-preview-share': width / 100,
        '--activity-editor-min-width': `${MIN_EDITOR_PIXELS}px`,
        '--activity-options-min-width': `${MIN_OPTIONS_PIXELS}px`,
        '--workspace-settings-min-width': `${minSettingsPixels}px`,
      } as CSSProperties}>
      {toolbar}
      {preview}
      <div ref={divider} className="workspace-splitter no-print" role="separator" tabIndex={0}
        aria-label="Largeur de l’aperçu de la fiche" aria-controls="activity-preview" aria-orientation="vertical"
        aria-valuemin={Math.round(minimumWidth)} aria-valuemax={Math.round(maximumWidth)} aria-valuenow={Math.round(width)}
        aria-valuetext={`${Math.round(width)} %`} title="Redimensionner l’aperçu de la fiche"
        onPointerDown={startResize}
        onPointerMove={moveDivider}
        onPointerUp={(event) => {
          moveDivider(event)
          finishResize(event)
        }}
        onPointerCancel={finishResize}
        onLostPointerCapture={finishResize}
        onKeyDown={resizeWithKeys} />
      <div className="workspace-activity-panes">{children}</div>
    </div>
  )
}
