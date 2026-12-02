import { useId } from 'react'
import {
  grammarChosenSupport,
  grammarSkillSupports,
  grammarSupportKey,
  type GrammarSkill,
  type GrammarSkillGroup,
  type GrammarSkillSupport,
  type GrammarSupportOptions,
} from '@/grammaire/exercises/skill-banks'
import { grammarCoStatements } from '@/grammaire/exercises/co-true-false'
import type { ExerciseBlock } from '@/math/types'
import { hasLockedItems } from './libre/flat-items'
import { applyType, clearLibreContentFreeze } from './page-helpers'

const labels: Record<GrammarSkill, string> = {
  CO: 'Audio',
  CE: 'Texte',
  PE: 'Sujet écrit',
  PO: 'Sujet oral',
}

export function grammarSupportChange(block: ExerciseBlock, source: GrammarSupportOptions['source'], support?: GrammarSkillSupport): Partial<ExerciseBlock> {
  const patch = {
    ...(source.type.id === block.exerciseType ? clearLibreContentFreeze() : applyType(source.type, block)),
    grammarSnapshot: undefined,
    grammarSupportId: undefined,
    grammarPageBreakAfterQuestionIds: undefined,
    tcfFormModes: undefined,
    tcfPageBreakAfter: undefined,
    tcfQuestionPageBreakBefore: undefined,
  }
  if (support?.kind === 'audio') {
    const statements = block.grammarCoFormat === 'true-false' ? grammarCoStatements(support.entry.exercise).length : 0
    return { ...patch, grammarCoLevel: support.level, grammarCoAudioId: support.id,
      grammarCoFormat: statements ? 'true-false' : 'questions',
      count: Math.max(1, statements || support.entry.exercise.questions.length) }
  }
  if (support?.kind === 'graded') {
    const bank = support.bank
    const grammarPresentation = source.type.id === block.exerciseType && block.grammarPresentation &&
      bank.presentations.includes(block.grammarPresentation) ? block.grammarPresentation : bank.presentations[0]!
    return { ...patch, grammarSupportId: support.id, grammarActivityId: bank.activityId, grammarLevel: bank.level,
      grammarBankRevision: bank.revision, grammarPresentation, grammarPreview: undefined,
      grammarDocumentCount: grammarPresentation === 'document-set' ? 1 : undefined, count: 1 }
  }
  if (support?.kind === 'communication') return { ...patch, grammarSupportId: support.id, count: 1 }
  return patch
}

export function canChangeGrammarSupport(block: ExerciseBlock): boolean {
  // The shared page updater checks locks when the support is replaced.
  return hasLockedItems(block) || !(block.libreItems?.length || block.a5RightLibre || block.grammarSnapshot?.editedInLibre ||
    block.tcfExercise || Object.keys(block.grammarScenarioExercises ?? {}).length) ||
    window.confirm('Changer de support remplacera les modifications manuelles de cet exercice. Continuer ?')
}

export function GrammarSupportPicker({ group, block, label = labels[group.skill], onChange }: {
  group: GrammarSkillGroup
  block: ExerciseBlock
  label?: string
  onChange: (patch: Partial<ExerciseBlock>) => void
}) {
  const options = grammarSkillSupports(group)
  const current = grammarChosenSupport(block, options)
  const labelId = useId()
  function chooseSupport(choice: string) {
    if (!canChangeGrammarSupport(block)) return
    if (!choice) {
      const origin = options.find(({ source }) => source.type.id === block.exerciseType)
      if (origin) onChange(grammarSupportChange(block, origin.source))
      return
    }
    for (const { source, supports } of options) {
      const support = supports.find(candidate => grammarSupportKey(source, candidate) === choice)
      if (support) {
        onChange(grammarSupportChange(block, source, support))
        return
      }
    }
  }
  return <div className="select-shell">
    <span id={labelId}>{label}</span>
    <div className="select-box">
      <select className="select-control" aria-labelledby={labelId} value={current ?? ''} onChange={event => chooseSupport(event.currentTarget.value)}>
        {group.skill !== 'CO' && <option value="">{block.grammarSnapshot?.editedInLibre && !current ? 'Sélection de la fiche' : 'Tirage automatique'}</option>}
        {group.skill === 'CO' && !current && <option value="" disabled>Choisir un audio</option>}
        {options.map(({ source, supports }) => <optgroup key={source.type.id} label={source.label}>
          {supports.map(support => {
            const key = grammarSupportKey(source, support)
            return <option value={key} key={key}>{support.label} · {support.level}</option>
          })}
        </optgroup>)}
      </select>
      <span className="select-caret" aria-hidden />
    </div>
  </div>
}
