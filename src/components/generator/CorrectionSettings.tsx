import type { ExerciseBlock, WorksheetBlock } from '@/math/types'
import { defaultMarkingRule, worksheetBlockPoints } from '@/tpm/correction'
import { ActivityResetButton } from './ActivityResetButton'

export function CorrectionSettings({ block, points, update }: {
  block: WorksheetBlock
  points: number
  update: (patch: Partial<ExerciseBlock>) => void
}) {
  if (worksheetBlockPoints(block, points) <= 0) return null
  const after = block.correctionPosition === 'after'
  const placeholder = defaultMarkingRule(block, points)
  return <div className="activity-correction-settings">
    <label className="libre-field">
      <span>Consigne de correction</span>
      <textarea className="pill-input" rows={2}
        value={block.correctionInstruction ?? ''} placeholder={placeholder ?? 'Facultatif, visible uniquement sur le corrigé.'}
        onChange={event => update({ correctionInstruction: event.currentTarget.value || undefined })} />
    </label>
    <div className="activity-content-heading">
      <div className="mode-toggle" role="group" aria-label="Position de la consigne de correction">
        <button type="button" className={after ? '' : 'active'} aria-pressed={!after}
          onClick={() => update({ correctionPosition: undefined })}>À côté du titre</button>
        <button type="button" className={after ? 'active' : ''} aria-pressed={after}
          onClick={() => update({ correctionPosition: 'after' })}>Après l’exercice</button>
      </div>
      {block.correctionInstruction && <ActivityResetButton label="Rétablir la consigne de correction"
        onReset={() => update({ correctionInstruction: undefined })} />}
    </div>
  </div>
}
