import {
  grammarChosenSupport,
  grammarSkillSupports,
  grammarSupportKey,
  type GrammarSkillGroup,
  type GrammarSkillSupport,
  type GrammarSupportOptions,
} from '@/grammaire/exercises/skill-banks'
import { grammarCoStatements } from '@/grammaire/exercises/co-true-false'
import type { ExerciseBlock } from '@/math/types'
import { applyType, clearLibreContentFreeze } from './page-helpers'
import { canReplaceActivitySupport, SupportBankSelect, supportBankLabels } from './SupportBankSelect'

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

export function GrammarSupportPicker({ group, block, onChange }: {
  group: GrammarSkillGroup
  block: ExerciseBlock
  onChange: (patch: Partial<ExerciseBlock>) => void
}) {
  const options = grammarSkillSupports(group)
  const current = grammarChosenSupport(block, options)
  function chooseSupport(choice: string) {
    if (!canReplaceActivitySupport(block)) return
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
  return <SupportBankSelect label={supportBankLabels[group.skill]} value={current ?? ''} onChange={chooseSupport}
    groups={options.filter(({ supports }) => supports.length).map(({ source, supports }) => ({
      id: source.type.id,
      label: source.label,
      options: supports.map((support) => ({ value: grammarSupportKey(source, support), label: `${support.label} · ${support.level}` })),
    }))}>
    {group.skill !== 'CO' && <option value="">{block.grammarSnapshot?.editedInLibre && !current ? 'Sélection de la fiche' : 'Tirage automatique'}</option>}
    {group.skill === 'CO' && !current && <option value="" disabled>Choisir un audio</option>}
  </SupportBankSelect>
}
