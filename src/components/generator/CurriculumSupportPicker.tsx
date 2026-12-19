import { useMemo } from 'react'
import { exerciseTypeById } from '@/math/catalog'
import { randomSeed } from '@/math/rng'
import type { Domain, ExerciseBlock } from '@/math/types'
import { SANTE_BODY_LISTEN_TYPE, SANTE_BODY_STAND_TYPE, santeActivityByType } from '@/sante/catalog'
import { santeSupportLevel } from '@/sante/levels'
import type { SanteLevel } from '@/sante/types'
import { santeExerciseForType } from '@/sante/generate'
import { BODY_GAME_TYPE, bodyGameBank } from '@/sante/jeu-corps'
import { BODY_WRITING_TYPE, bodyWritingBank } from '@/sante/production-corps'
import { santeCareOralGroups, santeOralBank, santeOralType } from '@/sante/oral'
import { santeReadingBank } from '@/sante/reading'
import { santeWritingBank } from '@/sante/writing'
import { societeSupportBank } from '@/societe/communication-bank'
import type { TcfCompetence, TcfExercise } from '@/tcf/types'
import { retainedSchoolSupport } from '@/vie-scolaire/legacy'
import { vieScolaireAudiosForType } from '@/vie-scolaire/listening'
import { schoolCommunicationBank } from '@/vie-scolaire/communication'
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
  hasTrueFalse?: boolean
  societeSupportId?: string
  bodyTrack?: typeof bodyTracks[number]
  bodyTextId?: string
  schoolSupportId?: string
  questionCount?: number
  exerciseFormat?: TcfExercise['type_exercice']
}

function supportsFor(domain: Domain, competence: TcfCompetence, currentType: string, topic: string, fleLevel?: SanteLevel, retainedId?: string): Support[] {
  if (domain === 'santé') {
    if (`sante-${santeActivityByType.get(currentType)?.topic}` !== topic) return []
    const bank = santeOralBank(currentType) ??
      (currentType !== BODY_GAME_TYPE ? santeReadingBank(currentType) : undefined) ??
      (currentType !== BODY_WRITING_TYPE ? santeWritingBank(currentType) : undefined)
    if (bank?.length) {
      return [
        { typeId: currentType, value: currentType, label: 'Tirage au sort', level: santeSupportLevel(bank[0]!.niveau) },
        ...bank.map((exercise) => ({
          typeId: currentType, value: `${currentType}:${exercise.id}`, label: exercise.scene ?? exercise.id,
          level: santeSupportLevel(exercise.niveau), bodyTextId: exercise.id,
          exerciseFormat: exercise.type_exercice === 'question_texte' && exercise.support.email
            ? 'email_reponse' : exercise.type_exercice,
          questionCount: competence === 'CE' ? exercise.questions.length : undefined,
        })),
      ]
    }
    const isBodyBank = currentType === BODY_GAME_TYPE || currentType === BODY_WRITING_TYPE
    return Array.from(santeActivityByType).flatMap(([typeId, activity]): Support[] => {
      if (`sante-${activity.topic}` !== topic) return []
      if (isBodyBank && typeId !== currentType) return []
      const exercise = santeExerciseForType(typeId)
      if (typeId === SANTE_BODY_STAND_TYPE || exercise?.competence !== competence) return []
      if (typeId === SANTE_BODY_LISTEN_TYPE) return bodyTracks.map((track) => ({
        typeId, value: `${typeId}:${track.id}`, label: track.label, level: track.id === 'stand' ? 'A2' : activity.level, bodyTrack: track,
      }))
      if (isBodyBank) {
        const bank = typeId === BODY_GAME_TYPE ? bodyGameBank : bodyWritingBank
        return [{ typeId, value: typeId, label: `Tirage au sort · ${activity.label}`, level: activity.level },
          ...(['A1', 'A2'] as const).flatMap((level) => bank[level].map(({ id, scene, type_exercice, questions }) => ({
            typeId, value: `${typeId}:${id}`, label: scene ?? activity.label, level, bodyTextId: id, exerciseFormat: type_exercice,
            questionCount: competence === 'CE' ? questions.length : undefined,
          })))]
      }
      return [{ typeId, value: typeId, label: exercise.scene ?? activity.label.replace(/^(CE|CO|PE|PO)\s*—\s*/, ''),
        level: activity.level, exerciseFormat: exercise.type_exercice }]
    })
  }
  if (domain === 'société') return societeSupportBank(currentType).map(({ exercise, level, statements, bank }, index) => ({
    typeId: currentType,
    value: index === 0 ? currentType : `${currentType}:${exercise.id}`,
    societeSupportId: index === 0 ? undefined : exercise.id,
    label: `${exercise.scene ?? exercise.id}${bank ? ` · ${bank === 'tcf' ? 'TCF' : 'Grammaire'}` : ''}`,
    level,
    hasTrueFalse: Boolean(statements?.length),
    exerciseFormat: exercise.type_exercice === 'question_texte' && exercise.support.email
      ? 'email_reponse' : exercise.type_exercice,
  }))
  if (domain === 'vie-scolaire' && competence === 'CO') {
    return vieScolaireAudiosForType(currentType, fleLevel, retainedId).map((audio) => ({
      typeId: currentType, value: `${currentType}:${audio.id}`, audioId: audio.id,
      label: audio.label, level: audio.level, hasTrueFalse: audio.statements.length > 0,
    }))
  }
  if (domain === 'vie-scolaire') {
    const kind = competence === 'CE' ? 'ce' : competence === 'PE' ? 'pe' : 'po'
    return schoolCommunicationBank(topic, kind, fleLevel, retainedId).map(({ exercise, label }) => ({
      typeId: currentType, value: `${currentType}:${exercise.id}`,
      label, level: santeSupportLevel(exercise.niveau), schoolSupportId: exercise.id, exerciseFormat: exercise.type_exercice,
    }))
  }
  return []
}

export function CurriculumSupportPicker({ domain, block, onChange, fleLevel }: {
  domain: Domain
  fleLevel?: SanteLevel
  block: ExerciseBlock
  onChange: (patch: Partial<ExerciseBlock>) => void
}) {
  const { exerciseType } = block
  const competence = domain === 'santé' ? santeExerciseForType(exerciseType)?.competence
    : domain === 'société' || domain === 'vie-scolaire'
      ? /-(ce|co|pe|po)$/.exec(exerciseType)?.[1]?.toUpperCase() as TcfCompetence | undefined : undefined
  const retainedId = retainedSchoolSupport(block)
  const options = useMemo(() => {
    if (!competence) return []
    const topic = domain === 'santé' || domain === 'vie-scolaire' ? exerciseTypeById[exerciseType]?.topic ?? block.topic : block.topic
    const supports = supportsFor(domain, competence, exerciseType, topic, fleLevel, retainedId)
    if (!fleLevel || domain !== 'santé') return supports
    // Le tirage suit le niveau FLE, même si le premier document est d'un autre niveau.
    // Dans une leçon chaque écoute a déjà sa propre entrée. Ne pas quitter la leçon en changeant de support.
    return supports.filter(option => option.typeId === exerciseType)
      .map(option => option.value === exerciseType && supports.some(other => other.bodyTextId)
      ? { ...option, level: fleLevel } : option).filter(option => option.level === fleLevel)
  }, [domain, competence, exerciseType, block.topic, fleLevel, retainedId])
  if (!competence || options.length < 2) return null
  const current = options.filter(({ typeId }) => typeId === exerciseType)
  const selected = current.find(({ audioId, bodyTrack, bodyTextId, societeSupportId, schoolSupportId }) => bodyTrack
    ? bodyTrack.id === (block.santeListeningTrack ?? 'echauffement')
    : societeSupportId === block.societeSupportId && schoolSupportId === block.schoolSupportId &&
      bodyTextId === block.santeBodyTextId && audioId === block.grammarCoAudioId) ?? current[0]
  if (!selected) return null
  const writingFormats = (domain === 'santé' || domain === 'société') && competence === 'PE' ? [
    { id: 'formulaire', label: 'Formulaires' },
    { id: 'email_reponse', label: 'Courriels' },
  ] : []
  const groups = ['A1', 'A2', 'B1'].flatMap((level) => {
    const entries = options.filter((support) => support.level === level &&
      !writingFormats.some(({ id }) => id === support.exerciseFormat))
    return entries.length ? [{ id: level, label: level, options: entries }] : []
  })
  if (domain === 'santé' && (exerciseType === santeOralType('soins') || exerciseType === santeOralType('pharmacie'))) {
    groups.splice(0, groups.length,
      { id: 'tirage', label: 'Tous les scénarios', options: options.filter(({ bodyTextId }) => !bodyTextId) },
      ...santeCareOralGroups.flatMap(({ id, label }) => {
        const entries = options.filter(({ bodyTextId }) => bodyTextId?.startsWith(`ss-po-${id}-`))
          .sort((a, b) => a.bodyTextId!.localeCompare(b.bodyTextId!))
          .map((support) => ({ ...support, label: `${support.level} · ${support.label}` }))
        return entries.length ? [{ id, label, options: entries }] : []
      }),
    )
  }
  for (const group of writingFormats) {
    const entries = options.filter(({ exerciseFormat }) => exerciseFormat === group.id)
    if (entries.length) groups.push({ ...group, options: entries.map((support) => ({
      ...support, label: `${support.label} · ${support.level}`,
    })) })
  }
  return <SupportBankSelect label={supportBankLabels[competence]} value={selected.value} groups={groups} onChange={(value) => {
    const support = options.find((option) => option.value === value)
    const type = support && exerciseTypeById[support.typeId]
    if (!support || !type || !canReplaceActivitySupport(block)) return
    const changeType = support.typeId !== exerciseType
    const track = support.bodyTrack
    onChange({
      ...(changeType ? applyType(type, block) : clearLibreContentFreeze()),
      grammarCoAudioId: support.audioId,
      grammarCoFormat: competence === 'CO' && domain !== 'santé' && support.hasTrueFalse !== false
        ? block.grammarCoFormat : undefined,
      grammarCoStatementSelection: undefined,
      societeSupportId: support.societeSupportId,
      societeCoStatements: undefined,
      tcfFormModes: undefined,
      tcfPageBreakAfter: undefined,
      tcfQuestionPageBreakBefore: undefined,
      ...(track ? { santeListeningTrack: track.id, count: track.count } : {}),
      ...(support.questionCount ? { count: support.questionCount } : {}),
      ...(support.value === exerciseType && block.santeBodyTextId ? { contentSeed: randomSeed() } : {}),
      santeBodyTextId: support.bodyTextId,
      schoolSupportId: support.schoolSupportId,
      ...(support.bodyTextId && (support.level === 'A1' || support.level === 'A2') ? { santeBodyGameLevel: support.level } : {}),
    })
  }} />
}
