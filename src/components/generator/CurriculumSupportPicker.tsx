import { useMemo } from 'react'
import { exerciseTypeById } from '@/math/catalog'
import type { Domain, ExerciseBlock } from '@/math/types'
import { SANTE_BODY_LISTEN_TYPE, santeActivityByType } from '@/sante/catalog'
import { santeExerciseForType } from '@/sante/generate'
import { SOCIETE_UNITS } from '@/societe/parcours'
import type { TcfCompetence } from '@/tcf/types'
import { vieScolaireAudiosForType } from '@/vie-scolaire/generate'
import { SCHOOL_LESSONS } from '@/vie-scolaire/lecons'
import { applyType, clearLibreContentFreeze } from './page-helpers'
import { canReplaceActivitySupport, SupportBankSelect, supportBankLabels } from './SupportBankSelect'

const bodyTracks = [
  { id: 'echauffement', label: 'Les gestes de l’échauffement', count: 3 },
  { id: 'stand', label: 'La visite du stand du corps', count: 3 },
  { id: 'phrases', label: 'Phrases sur les parties du corps', count: 5 },
] as const

type Support = {
  value: string
  typeId: string
  label: string
  level: string
  audioId?: string
  bodyTrack?: typeof bodyTracks[number]
}

function supportsFor(domain: Domain, competence: TcfCompetence): Support[] {
  const skill = competence.toLowerCase()
  if (domain === 'santé') {
    return Array.from(santeActivityByType).flatMap(([typeId, activity]): Support[] => {
      if (typeId === 'sante-corps-co-a2' || santeExerciseForType(typeId)?.competence !== competence) return []
      if (typeId === SANTE_BODY_LISTEN_TYPE) return bodyTracks.map((track) => ({
        typeId, value: `${typeId}:${track.id}`, label: track.label, level: track.id === 'stand' ? 'A2' : activity.level, bodyTrack: track,
      }))
      return [{ typeId, value: typeId, label: activity.label.replace(/^(CE|CO|PE|PO)\s*—\s*/, ''), level: activity.level }]
    })
  }
  if (domain === 'société') return SOCIETE_UNITS.map((unit) => {
    const typeId = `societe-${unit.id}-${skill}`
    return { typeId, value: typeId, label: competence === 'CE' ? unit.document.titre : unit.titre, level: unit.niveau }
  })
  if (domain === 'vie-scolaire') return SCHOOL_LESSONS.flatMap((lesson): Support[] => {
    const typeId = `vie-scolaire-${lesson.id}-${skill}`
    if (competence === 'CO') return vieScolaireAudiosForType(typeId).map((audio) => ({
      typeId, value: `${typeId}:${audio.id}`, audioId: audio.id, label: audio.label, level: lesson.level,
    }))
    return [{ typeId, value: typeId, label: competence === 'CE' ? lesson.read.title : lesson.title, level: lesson.level }]
  })
  return []
}

export function CurriculumSupportPicker({ domain, block, onChange }: {
  domain: Domain
  block: ExerciseBlock
  onChange: (patch: Partial<ExerciseBlock>) => void
}) {
  const { exerciseType } = block
  const competence = domain === 'santé' ? santeExerciseForType(exerciseType)?.competence
    : domain === 'société' || domain === 'vie-scolaire'
      ? /-(ce|co|pe|po)$/.exec(exerciseType)?.[1]?.toUpperCase() as TcfCompetence | undefined : undefined
  const options = useMemo(() => competence ? supportsFor(domain, competence) : [], [domain, competence])
  if (!competence || options.length < 2) return null
  const current = options.filter(({ typeId }) => typeId === exerciseType)
  const selected = current.find(({ audioId, bodyTrack }) => bodyTrack
    ? bodyTrack.id === (block.santeListeningTrack ?? 'echauffement') : audioId === block.grammarCoAudioId) ?? current[0]
  if (!selected) return null
  const groups = ['A1', 'A2', 'B1'].flatMap((level) => {
    const entries = options.filter((support) => support.level === level)
    return entries.length ? [{ id: level, label: level, options: entries }] : []
  })
  return <SupportBankSelect label={supportBankLabels[competence]} value={selected.value} groups={groups} onChange={(value) => {
    const support = options.find((option) => option.value === value)
    const type = support && exerciseTypeById[support.typeId]
    if (!support || !type || !canReplaceActivitySupport(block)) return
    const changeType = support.typeId !== exerciseType
    const track = support.bodyTrack
    onChange({
      ...(changeType ? applyType(type, block) : clearLibreContentFreeze()),
      grammarCoAudioId: support.audioId,
      grammarCoFormat: competence === 'CO' && domain !== 'santé' ? block.grammarCoFormat : undefined,
      grammarCoStatementSelection: undefined,
      societeCoStatements: undefined,
      tcfFormModes: undefined,
      tcfPageBreakAfter: undefined,
      tcfQuestionPageBreakBefore: undefined,
      ...(track ? { santeListeningTrack: track.id, count: track.count } : {}),
    })
  }} />
}
