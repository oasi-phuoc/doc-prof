import { useId, type ReactNode } from 'react'
import type { ExerciseBlock } from '@/math/types'
import type { TcfCompetence } from '@/tcf/types'
import { hasLockedItems } from './libre/flat-items'

export const supportBankLabels: Record<TcfCompetence, string> = {
  CE: 'Texte de la banque',
  CO: 'Audio principal de la banque',
  PE: 'Sujet de production écrite',
  PO: 'Scénario de production orale',
}

export function canReplaceActivitySupport(block: ExerciseBlock): boolean {
  // Le changement de support passe ensuite par le contrôle des verrous de la fiche.
  return hasLockedItems(block) || !(block.libreItems?.length || block.a5RightLibre || block.grammarSnapshot?.editedInLibre ||
    block.tcfExercise || Object.keys(block.grammarScenarioExercises ?? {}).length) ||
    window.confirm('Changer de support remplacera les modifications manuelles de cet exercice. Continuer ?')
}

export function SupportBankSelect({ label, value, groups, children, onChange }: {
  label: string
  value: string
  groups: readonly { id: string; label: string; options: readonly { value: string; label: string }[] }[]
  children?: ReactNode
  onChange: (value: string) => void
}) {
  const labelId = useId()
  return <div className="select-shell">
    <span id={labelId}>{label}</span>
    <div className="select-box">
      <select className="select-control" aria-labelledby={labelId} value={value}
        onChange={(event) => onChange(event.currentTarget.value)}>
        {children}
        {groups.map(({ id, label, options }) => <optgroup key={id} label={label}>
          {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
        </optgroup>)}
      </select>
      <span className="select-caret" aria-hidden />
    </div>
  </div>
}
