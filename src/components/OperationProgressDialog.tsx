import { useId, useLayoutEffect, useRef } from 'react'
import { LoadingScreen } from './LoadingScreen'

export type OperationProgress = { value?: number; max?: number; label: string; finished?: boolean }

export function OperationProgressDialog({ title, progressLabel, progress, onCancel, animated }: {
  animated?: boolean
  title: string
  progressLabel: string
  progress: OperationProgress | null
  onCancel?: () => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const active = progress !== null
  useLayoutEffect(() => {
    const dialog = ref.current
    if (active && !dialog?.open) dialog?.showModal()
    if (!active && dialog?.open) dialog.close()
  }, [active])
  if (animated) {
    const percent = progress?.value === undefined ? undefined
      : Math.round(100 * progress.value / (progress.max || 100))
    return <dialog ref={ref} className="operation-progress-dialog export-loading no-print" aria-label={title}
      onCancel={event => { event.preventDefault(); onCancel?.() }}>
      {progress && <LoadingScreen variant="panel" title={title} description={progress.label}
        progressLabel={progressLabel} progress={percent}>
        {onCancel && <button className="button" type="button" onClick={onCancel}>Annuler</button>}
      </LoadingScreen>}
    </dialog>
  }
  return <dialog ref={ref} className="operation-progress-dialog no-print" aria-labelledby={titleId}
    onCancel={event => { event.preventDefault(); onCancel?.() }}>
    <h2 id={titleId}>{title}</h2>
    <p role="status">{progress?.label}</p>
    {!progress?.finished && <progress aria-label={progressLabel} max={progress?.max ?? 100} value={progress?.value} />}
    {onCancel && <button type="button" className="button" onClick={onCancel}>
      {progress?.finished ? 'Fermer' : 'Annuler'}
    </button>}
  </dialog>
}
