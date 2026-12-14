import { useId, useLayoutEffect, useRef } from 'react'

export type OperationProgress = { value?: number; max?: number; label: string; finished?: boolean }

export function OperationProgressDialog({ title, progressLabel, progress, onCancel }: {
  title: string
  progressLabel: string
  progress: OperationProgress | null
  onCancel: () => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const active = progress !== null
  useLayoutEffect(() => {
    const dialog = ref.current
    if (active && !dialog?.open) dialog?.showModal()
    if (!active && dialog?.open) dialog.close()
  }, [active])
  return <dialog ref={ref} className="operation-progress-dialog no-print" aria-labelledby={titleId}
    onCancel={event => { event.preventDefault(); onCancel() }}>
    <h2 id={titleId}>{title}</h2>
    <p role="status">{progress?.label}</p>
    {!progress?.finished && <progress aria-label={progressLabel} max={progress?.max ?? 100} value={progress?.value} />}
    <button type="button" className="button" onClick={onCancel}>
      {progress?.finished ? 'Fermer' : 'Annuler'}
    </button>
  </dialog>
}
