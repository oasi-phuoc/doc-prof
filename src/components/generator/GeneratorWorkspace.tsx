import { useLayoutEffect, useRef, useState, type ComponentPropsWithoutRef, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'
import type { ActivityOptionsMenu } from './SettingsPanel'

const DEFAULT_PREVIEW_WIDTH = 100 / 3
const DEFAULT_EDITOR_WIDTH = 100 * 1.3 / 2.3
const MIN_PREVIEW_PIXELS = 340
const MAX_PREVIEW_WIDTH = 66
const MIN_EDITOR_PIXELS = 320
const MIN_OPTIONS_PIXELS = 252
const SPLITTER_PIXELS = 14

type WorkspaceProps = Omit<ComponentPropsWithoutRef<'div'>, 'children'> & {
  preview: ReactNode
  toolbar?: ReactNode
  optionsMenu: ActivityOptionsMenu | null
  children: (optionsSeparator: ReactNode) => ReactNode
}

type ResizeStart = {
  pointerId: number
  x: number
  width: number
  preference: number
  availablePixels: number
  latestWidth: number
}

function clampWidth(width: number, minimum: number, maximum: number) {
  return Math.min(maximum, Math.max(minimum, width))
}

function readWidth(key: string, fallback: number, minimum: number, maximum: number) {
  try {
    const raw = window.localStorage.getItem(key)
    if (raw !== null && Number.isFinite(Number(raw))) return clampWidth(Number(raw), minimum, maximum)
  } catch {
    // Le réglage reste disponible pendant la session.
  }
  return fallback
}

function rememberWidth(key: string, width: number) {
  try {
    window.localStorage.setItem(key, String(width))
  } catch {
    // Le réglage reste disponible pendant la session.
  }
}

function useWorkspaceWidth({ storageKey, defaultWidth, leftMin, rightMin, minShare = 0, maxShare = 100 }: {
  storageKey: string; defaultWidth: number; leftMin: number; rightMin: number; minShare?: number; maxShare?: number
}) {
  const [preference, setPreference] = useState(() => readWidth(storageKey, defaultWidth, minShare, maxShare))
  const [availablePixels, setAvailablePixels] = useState(0)
  const container = useRef<HTMLDivElement>(null)
  const drag = useRef<ResizeStart | null>(null)
  const maximumWidth = availablePixels > 0
    ? clampWidth(100 * (availablePixels - rightMin) / availablePixels, 0, maxShare)
    : maxShare
  const minimumWidth = availablePixels > 0
    ? clampWidth(100 * leftMin / availablePixels, minShare, maximumWidth)
    : minShare
  const width = clampWidth(preference, minimumWidth, maximumWidth)

  useLayoutEffect(() => {
    const element = container.current
    if (!element) return
    const measure = () => setAvailablePixels(Math.max(0, element.clientWidth - SPLITTER_PIXELS))
    const observer = new ResizeObserver(measure)
    observer.observe(element)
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
    rememberWidth(storageKey, start.latestWidth)
  }

  function resizeWithKeys(event: KeyboardEvent<HTMLDivElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey) return
    const widths = { ArrowLeft: width - 1, ArrowRight: width + 1, Home: defaultWidth, End: maximumWidth }
    const next = widths[event.key as keyof typeof widths]
    if (typeof next !== 'number') return
    event.preventDefault()
    const nextPreference = event.key === 'Home' ? defaultWidth : resizePreference(next, width, preference)
    setPreference(nextPreference)
    rememberWidth(storageKey, nextPreference)
  }

  return { container, width, separatorProps: {
    'aria-valuemin': Math.round(minimumWidth),
    'aria-valuemax': Math.round(maximumWidth),
    'aria-valuenow': Math.round(width),
    'aria-valuetext': `${Math.round(width)} %`,
    onPointerDown: startResize,
    onPointerMove: moveDivider,
    onPointerUp(event: PointerEvent<HTMLDivElement>) {
      moveDivider(event)
      finishResize(event)
    },
    onPointerCancel: finishResize,
    onLostPointerCapture: finishResize,
    onKeyDown: resizeWithKeys,
  } }
}

export function GeneratorWorkspace({ preview, toolbar, optionsMenu, children, ...props }: WorkspaceProps) {
  const minSettingsPixels = optionsMenu ? MIN_EDITOR_PIXELS + SPLITTER_PIXELS + MIN_OPTIONS_PIXELS : 0
  const previewSplit = useWorkspaceWidth({
    storageKey: 'generator:preview-width', defaultWidth: DEFAULT_PREVIEW_WIDTH, leftMin: MIN_PREVIEW_PIXELS,
    rightMin: minSettingsPixels, minShare: DEFAULT_PREVIEW_WIDTH, maxShare: MAX_PREVIEW_WIDTH,
  })
  const editorSplit = useWorkspaceWidth({
    storageKey: 'generator:editor-width', defaultWidth: DEFAULT_EDITOR_WIDTH, leftMin: MIN_EDITOR_PIXELS, rightMin: MIN_OPTIONS_PIXELS,
  })
  const optionsSeparator = <div className="workspace-splitter no-print" role="separator" tabIndex={0}
    aria-label="Largeur des paramètres de l’activité" aria-controls="activity-editor activity-options-panel" aria-orientation="vertical"
    title="Redimensionner les panneaux de réglages" {...editorSplit.separatorProps} />

  return (
    <div {...props} ref={previewSplit.container} className="workspace generator-workspace"
      data-activity-options={optionsMenu ?? undefined}
      style={{
        '--workspace-splitter-size': `${SPLITTER_PIXELS}px`,
        '--worksheet-preview-share': previewSplit.width / 100,
        '--activity-editor-share': editorSplit.width / 100,
        '--activity-editor-min-width': `${MIN_EDITOR_PIXELS}px`,
        '--activity-options-min-width': `${MIN_OPTIONS_PIXELS}px`,
        '--workspace-settings-min-width': `${minSettingsPixels}px`,
      } as CSSProperties}>
      {toolbar}
      {preview}
      <div className="workspace-splitter no-print" role="separator" tabIndex={0}
        aria-label="Largeur de l’aperçu de la fiche" aria-controls="activity-preview" aria-orientation="vertical"
        title="Redimensionner l’aperçu de la fiche" {...previewSplit.separatorProps} />
      <div ref={editorSplit.container} className="workspace-activity-panes">{children(optionsSeparator)}</div>
    </div>
  )
}
