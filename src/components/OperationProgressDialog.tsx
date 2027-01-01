import { useLayoutEffect, useRef } from 'react'
import { LoadingScreen } from './LoadingScreen'

export type OperationProgress = { value?: number; max?: number; label: string; finished?: boolean }

export function OperationProgressDialog({ title, progressLabel, progress, onCancel }: {
  title: string
  progressLabel: string
  progress: OperationProgress | null
  onCancel?: () => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const active = progress !== null
  useLayoutEffect(() => {
    const dialog = ref.current
    if (active && !dialog?.open) dialog?.showModal()
    if (!active && dialog?.open) dialog.close()
  }, [active])
  const percent = progress?.value === undefined ? undefined
    : Math.round(100 * progress.value / (progress.max || 100))
  return <dialog ref={ref} className={`operation-progress-dialog no-print${progress?.finished ? '' : ' export-loading'}`}
    aria-label={title} onCancel={event => { event.preventDefault(); onCancel?.() }}>
    {progress?.finished ? <>
      <h2>{title}</h2>
      <p role="status">{progress.label}</p>
      {onCancel && <button type="button" className="button" onClick={onCancel}>Fermer</button>}
    </> : progress && <LoadingScreen variant="panel" title={title} description={progress.label}
      progressLabel={progressLabel} progress={percent}>
      {onCancel && <button type="button" className="button" onClick={onCancel}>Annuler</button>}
    </LoadingScreen>}
  </dialog>
}
