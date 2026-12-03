import type { ExerciseBlock, ExerciseType, Topic } from '@/math/types'
import { santeSequenceActivities } from './sequences'
import { santeAnatomyLevels, santePracticeActivities } from './pratique-catalogue'
import type { AnatomyTopic } from './anatomie'
import type { SanteActivity, SanteLevel } from './types'
import { bodyGameBank } from './jeu-corps'
import { bodyWritingBank } from './production-corps'
import { santeOralActivities, santeOralType } from './oral'
import { santeReadingActivities, santeReadingBank, santeReadingType } from './reading'
import { santeIllustratedActivities } from './illustrated-theory'
import { santeWritingActivities, santeWritingBank, santeWritingType } from './writing'
import type { TcfCompetence } from '@/tcf/types'

export const SANTE_DOMAIN = 'santé' as const
export const SANTE_BODY_LISTEN_TYPE = 'sante-corps-co-a1'
export const SANTE_PAIN_TOPIC = 'sante-douleurs'
export const SANTE_PAIN_FORM_TYPE = 'sante-douleurs-mal-preposition-a1'
export const SANTE_PAIN_COMPREHENSION_TYPE = 'sante-douleurs-mal-comprendre-a1'
export const SANTE_PAIN_LISTENING_TYPE = 'sante-douleurs-mal-ecouter-a1'
export const SANTE_PAIN_SITUATION_LISTENING_TYPE = 'sante-douleurs-mal-ecouter-situations-a1'
export const SANTE_SKILL_ORDER = ['CO', 'CE', 'PE', 'PO'] as const
const skillLabels: Record<TcfCompetence, string> = {
  CO: 'Compréhension orale', CE: 'Compréhension écrite', PE: 'Production écrite', PO: 'Production orale',
}
export const SANTE_TOPICS: Topic[] = [
  { id: 'sante-corps', label: 'Parties du corps', domain: SANTE_DOMAIN },
  { id: 'sante-visage', label: 'Parties du visage', domain: SANTE_DOMAIN },
  { id: SANTE_PAIN_TOPIC, label: 'Blessures et douleurs', domain: SANTE_DOMAIN },
  { id: 'sante-organes', label: 'Organes et tissus', domain: SANTE_DOMAIN },
  { id: 'sante-maladies', label: 'Maladies, virus et symptômes', domain: SANTE_DOMAIN },
  { id: 'sante-specialistes', label: 'Spécialistes de la santé', domain: SANTE_DOMAIN },
  { id: 'sante-soins', label: 'Chez le médecin et à la pharmacie', domain: SANTE_DOMAIN },
  { id: 'sante-hygiene', label: 'Hygiène corporelle', domain: SANTE_DOMAIN },
  { id: 'sante-alimentation', label: 'Alimentation et habitudes alimentaires', domain: SANTE_DOMAIN },
  { id: 'sante-sante-mentale', label: 'Santé mentale', domain: SANTE_DOMAIN },
  { id: 'sante-bien-etre', label: 'Bien-être et mal-être', domain: SANTE_DOMAIN },
  { id: 'sante-stress', label: 'Gestion du stress', domain: SANTE_DOMAIN },
]

const activities: SanteActivity[] = [
  { id: 'douleurs-theorie-a1', topic: 'douleurs', label: 'Théorie — Dire où j’ai mal', level: 'A1' },
  { id: 'douleurs-theorie-a2', topic: 'douleurs', label: 'Théorie — Je raconte une chute', level: 'A2' },
  ...santePracticeActivities,
  { id: 'corps-ce-a1', topic: 'corps', label: 'Compréhension écrite', level: 'A1', exercise: bodyGameBank.A1[0],
    instruction: 'Lisez le texte. Répondez aux questions.' },
  { id: 'corps-pe-a1', topic: 'corps', label: 'Production écrite', level: 'A1', exercise: bodyWritingBank.A1[0] },
  {
    id: 'douleurs-co-ventre-a1', topic: 'douleurs', label: 'Compréhension orale', level: 'A1',
    sourceId: 'tcf-delf-actif-a1-030-02', instruction: 'Écoutez la conversation. Répondez aux questions.',
  },
  { id: 'specialistes-theorie-a1', topic: 'specialistes', label: 'Théorie — Les professionnels de la santé', level: 'A1' },
  {
    id: 'specialistes-co-cabinet-a1', topic: 'specialistes', label: 'CO — Les professionnels du cabinet', level: 'A1',
    sourceId: 'gram-co-medecin-piste147', grammarCoSource: 'medecin',
    instruction: 'Écoutez le message du cabinet. Répondez aux questions.',
  },
  { id: 'soins-theorie-a1', topic: 'soins', label: 'Théorie — Prendre rendez-vous', level: 'A1' },
  { id: 'soins-vocabulaire-a1', topic: 'soins', label: 'Vocabulaire — Le cabinet et la pharmacie', level: 'A1' },
  {
    id: 'soins-ce-adresse-a1', topic: 'soins', label: 'CE — La pharmacie déménage', level: 'A1',
    sourceId: 'delf-a1v-ce-032', questionIndexes: [0, 1, 5, 7], instruction: 'Lisez l’annonce. Répondez aux questions.',
  },
  {
    id: 'soins-co-rendez-vous-a1', topic: 'soins', label: 'CO — Le rendez-vous est déplacé', level: 'A1',
    sourceId: 'tcf-delf-actif-a1-008-01', instruction: 'Écoutez le message. Répondez aux questions.',
  },
  {
    id: 'soins-pe-pharmacie-a1', topic: 'soins', label: 'PE — Un échange à la pharmacie', level: 'A1',
    sourceId: 'tcf-a1-tpa-pe-3', instruction: 'Lisez le dialogue à la pharmacie. Écrivez les réponses qui manquent.',
  },
  {
    id: 'soins-po-rendez-vous-a1', topic: 'soins', label: 'PO — Appeler le cabinet', level: 'A1',
    sourceId: 'tcf-a0a1-po-img-prendre-rendez-vous', instruction: 'Décrivez les images. Jouez l’appel à deux.',
  },
  {
    id: 'soins-co-dentiste-a2', topic: 'soins', label: 'CO — Le dentiste annule un rendez-vous', level: 'A2',
    sourceId: 'tcf-a2j-s1-co-3', instruction: 'Écoutez le message. Répondez aux questions.',
  },
  {
    id: 'soins-po-consultation-a2', topic: 'soins', label: 'PO — La consultation', level: 'A2',
    sourceId: 'tcf-a1a2-po-img-medecin', instruction: 'Décrivez l’image. Jouez la consultation à deux.',
  },
  ...santeSequenceActivities.filter((activity) => activity.id !== 'corps-theorie-a2').map((activity) =>
    activity.id === 'corps-co-a1' ? { ...activity, label: 'Compréhension orale' } : activity,
  ),
  ...santeIllustratedActivities,
  ...santeOralActivities,
  ...santeReadingActivities,
  ...santeWritingActivities,
]

export const santeActivityByType = new Map(
  activities.map((activity) => [`sante-${activity.id}`, activity]),
)

function santeAnatomyType(typeId: string): string {
  const match = /^sante-(corps|visage|organes)-([a-z-]+)-a[12]$/.exec(typeId)
  if (!match || santeActivityByType.has(typeId)) return typeId
  const topic = match[1] as AnatomyTopic
  const kind = topic === 'corps' && match[2] === 'vocabulaire' ? 'theorie'
    : match[2] === 'phrases-orale' ? 'phrases'
    : match[2] === 'reperes-qcm' ? 'reperes'
    : match[2]?.startsWith('definition-') ? 'definition' : match[2]
  const current = `sante-${topic}-${kind}-${santeAnatomyLevels[topic].toLowerCase()}`
  return santeActivityByType.get(current)?.practice ? current : typeId
}

export function santeActivityForType(typeId: string): SanteActivity | undefined {
  return santeActivityByType.get(santeAnatomyType(typeId))
}

export function isSanteTheoryType(typeId: string): boolean {
  return /-theorie-(?:a1|a2|b1)$/.test(typeId) && santeActivityByType.has(typeId) && !santeActivityByType.get(typeId)?.practice
}

export function isSanteExerciseType(typeId: string): boolean {
  const activity = santeActivityByType.get(typeId)
  return Boolean(activity?.exercise || activity?.sourceId)
}

const menuActivities = SANTE_TOPICS.flatMap(({ id: topic }) => {
  const entries = [...santeActivityByType].filter(([id, activity]) => `sante-${activity.topic}` === topic &&
    !santeIllustratedActivities.some(theory => theory.id === activity.id) &&
    (!id.includes('-po-') || id === santeOralType(topic)) &&
    (!id.includes('-ce-') || !santeReadingType(topic) || id === santeReadingType(topic)) &&
    (!id.includes('-pe-') || !santeWritingType(topic) || id === santeWritingType(topic)) &&
    !(topic === SANTE_PAIN_TOPIC && activity.practice && activity.level === 'A2'))
  const rank = ([id]: [string, SanteActivity]) => {
    const skill = santeActivityCompetence(id)
    return skill ? SANTE_SKILL_ORDER.indexOf(skill) : -1
  }
  return entries.sort((left, right) => rank(left) - rank(right))
})

export const SANTE_EXERCISE_TYPES: ExerciseType[] = menuActivities.map(([id, activity]) => {
  const skill = santeActivityCompetence(id)
  return ({
  id,
  topic: `sante-${activity.topic}`,
  label: skill ? skillLabels[skill] : activity.practice?.kind === 'phrases' || activity.practice?.kind === 'mal-image' ||
    id === SANTE_PAIN_COMPREHENSION_TYPE || id === SANTE_PAIN_LISTENING_TYPE || id === SANTE_PAIN_SITUATION_LISTENING_TYPE ||
    activity.practice?.kind === 'mal-nombre' || id === SANTE_BODY_LISTEN_TYPE || id === santeOralType(activity.topic) ||
    id === 'sante-corps-ce-a1' || id === 'sante-corps-pe-a1'
    ? activity.label : `${['bien-etre', 'stress'].includes(activity.topic)
      ? activity.label.replace(/^(PO|CO) — /, '') : activity.label} (${activity.level})`,
  description: activity.label,
  instruction: activity.instruction ?? '',
  visual: 'texte',
  preferredColumns: 1,
  preferredCount: skill === 'CE' ? 8 : undefined,
  })
})

export function normalizeLegacySanteBlock<T extends ExerciseBlock>(block: T): T {
  const oralType = block.exerciseType.includes('-po-') ? santeOralType(block.topic) : undefined
  if (oralType && oralType !== block.exerciseType) return { ...block, exerciseType: oralType }
  const readingType = block.exerciseType.includes('-ce-') ? santeReadingType(block.topic) : undefined
  if (readingType && readingType !== block.exerciseType) {
    const former = santeActivityByType.get(block.exerciseType)
    const bank = santeReadingBank(readingType)
    const matched = bank?.find(document => document.id === block.exerciseType || document.id === former?.sourceId)
    return { ...block, exerciseType: readingType, santeBodyTextId: block.santeBodyTextId ?? matched?.id }
  }
  const writingType = block.exerciseType.includes('-pe-') ? santeWritingType(block.topic) : undefined
  if (writingType && writingType !== block.exerciseType) {
    const former = santeActivityByType.get(block.exerciseType)
    const matched = santeWritingBank(writingType)?.find(document => document.id === former?.exercise?.id)
    return { ...block, exerciseType: writingType, santeBodyTextId: block.santeBodyTextId ?? matched?.id }
  }
  const painForm = /^sante-douleurs-mal-preposition-(qcm-)?a[12]$/.exec(block.exerciseType)
  if (painForm) {
    return {
      ...block, exerciseType: SANTE_PAIN_FORM_TYPE,
      santePainFormat: block.santePainFormat ?? (painForm[1] ? 'qcm' : undefined),
      libreInstruction: block.libreInstruction === 'Cochez « à la », « au », « à l’ » ou « aux » dans la phrase.'
        ? undefined : block.libreInstruction,
    }
  }
  if (/^sante-douleurs-mal-.+-a2$/.test(block.exerciseType) && santeActivityByType.get(block.exerciseType)?.practice) {
    return { ...block, exerciseType: block.exerciseType.replace(/-a2$/, '-a1') }
  }
  if (/^sante-corps-ecouter-a[12]$/.test(block.exerciseType)) {
    return { ...block, exerciseType: SANTE_BODY_LISTEN_TYPE, santeListeningTrack: 'phrases' }
  }
  if (block.exerciseType === 'sante-corps-co-a2') {
    return { ...block, exerciseType: SANTE_BODY_LISTEN_TYPE, santeListeningTrack: 'stand' }
  }
  const type = santeAnatomyType(block.exerciseType)
  if (type !== block.exerciseType) {
    const format = /-(definition-qcm|definition-images)-a[12]$/.exec(block.exerciseType)?.[1]
    return { ...block, exerciseType: type,
      ...(!block.santeDefinitionFormat && (format === 'definition-qcm' || format === 'definition-images')
        ? { santeDefinitionFormat: format } : {}),
      ...(!block.santeDiagramFormat && /-reperes-qcm-a[12]$/.test(block.exerciseType) ? { santeDiagramFormat: 'qcm' } : {}),
    }
  }
  if (block.exerciseType !== 'sante-placeholder') return block
  return {
    ...block,
    topic: 'sante-soins',
    exerciseType: 'sante-soins-theorie-a1',
    count: 1,
    columns: 1,
  }
}

export function santePracticeForType(typeId: string) {
  return santeActivityForType(typeId)?.practice
}

export function santeLevelsForTopic(topic: string): SanteLevel[] {
  const anatomyLevel = santeAnatomyLevels[topic.slice(6) as AnatomyTopic]
  if (anatomyLevel) return [anatomyLevel]
  const levels = activities.filter((activity) => `sante-${activity.topic}` === topic).map((activity) => activity.level)
  return Array.from(new Set(levels)).sort()
}

export function santeActivityLevel(type: string): SanteLevel | undefined {
  return santeActivityForType(type)?.level
}

export function santeActivityCompetence(type: string): TcfCompetence | undefined {
  const activity = santeActivityForType(type)
  if (activity?.exercise) return activity.exercise.competence
  if (activity?.practice?.kind === 'ecouter') return 'CO'
  const competence = /-(ce|co|pe|po)-/.exec(type)?.[1]?.toUpperCase() ?? /^(CE|CO|PE|PO) —/.exec(activity?.label ?? '')?.[1]
  return competence as TcfCompetence | undefined
}
