import type { ExerciseBlock, ExerciseType, Topic } from '@/math/types'
import { theoryStudyTitle } from '@/francais/theory-study'
import { santeSequenceActivities } from './sequences'
import { santeAnatomyLevels, santeDefinitionFormatFor, santePracticeActivities } from './pratique-catalogue'
import type { AnatomyTopic } from './anatomie'
import type { SanteActivity, SanteLevel } from './types'
import { bodyGameBank } from './jeu-corps'
import { bodyWritingBank } from './production-corps'
import { santeOralActivities, santeOralType } from './oral'
import { santeReadingActivities, santeReadingBank, santeReadingType } from './reading'
import { santeIllustratedActivities } from './illustrated-theory'
import { santeWritingActivities, santeWritingBank, santeWritingType } from './writing'
import { legacySanteEditoTypes, santeReusedListeningActivities } from './reused-listening'
import { SANTE_DISEASES_THEORY, SANTE_DISEASES_TOPIC } from './maladies'
import { isSanteOrderType, santeOrderModels } from './phrases'
import { dentalOralId, dentalReadingId, fixedSanteThemeLevels, isPharmacyOralId, pharmacyReadingIds } from './soins-topics'
import type { TcfCompetence } from '@/tcf/types'

export const SANTE_DOMAIN = 'santé' as const
export const SANTE_BODY_LISTEN_TYPE = 'sante-corps-co-a1'
export const SANTE_BODY_STAND_TYPE = 'sante-corps-co-a2'
export const isBodyListening = (type: string) => type === SANTE_BODY_LISTEN_TYPE || type === SANTE_BODY_STAND_TYPE
export const SANTE_PAIN_TOPIC = 'sante-douleurs'
export const SANTE_PAIN_FORM_TYPE = 'sante-douleurs-mal-preposition-a1'
export const SANTE_PAIN_COMPREHENSION_TYPE = 'sante-douleurs-mal-comprendre-a1'
export const SANTE_PAIN_LISTENING_TYPE = 'sante-douleurs-mal-ecouter-a1'
export const SANTE_PAIN_SITUATION_LISTENING_TYPE = 'sante-douleurs-mal-ecouter-situations-a1'

export function santeAnatomyListeningTopic(block: Pick<ExerciseBlock, 'exerciseType' | 'santeListeningTrack'>): AnatomyTopic | undefined {
  if (block.exerciseType === SANTE_BODY_LISTEN_TYPE && block.santeListeningTrack === 'phrases') return 'corps'
  const practice = santePracticeForType(block.exerciseType)
  return practice?.kind === 'ecouter' ? practice.anatomy : undefined
}

export function santePainChoiceFormat(block: Pick<ExerciseBlock, 'exerciseType' | 'santePainComprehensionFormat'>) {
  return block.santePainComprehensionFormat ?? (block.exerciseType === SANTE_PAIN_COMPREHENSION_TYPE ? 'images' : 'texte')
}

export const SANTE_SKILL_ORDER = ['CO', 'CE', 'PE', 'PO'] as const
const skillLabels: Record<TcfCompetence, string> = {
  CO: 'Compréhension orale', CE: 'Compréhension écrite', PE: 'Production écrite', PO: 'Production orale',
}
export const SANTE_TOPICS: Topic[] = [
  { id: 'sante-corps', label: 'Parties du corps', domain: SANTE_DOMAIN },
  { id: 'sante-visage', label: 'Parties du visage', domain: SANTE_DOMAIN },
  { id: SANTE_PAIN_TOPIC, label: 'Blessures et douleurs', domain: SANTE_DOMAIN },
  { id: SANTE_DISEASES_TOPIC, label: 'Maladies et symptômes', domain: SANTE_DOMAIN },
  { id: 'sante-organes', label: 'Organes et tissus', domain: SANTE_DOMAIN },
  { id: 'sante-specialistes', label: 'Spécialistes de la santé', domain: SANTE_DOMAIN },
  { id: 'sante-soins', label: 'Chez le médecin', domain: SANTE_DOMAIN },
  { id: 'sante-dentiste', label: 'Chez le dentiste', domain: SANTE_DOMAIN },
  { id: 'sante-pharmacie', label: 'À la pharmacie', domain: SANTE_DOMAIN },
  { id: 'sante-hygiene', label: 'Hygiène corporelle', domain: SANTE_DOMAIN },
  { id: 'sante-alimentation', label: 'Habitudes alimentaires', domain: SANTE_DOMAIN },
  { id: 'sante-sante-mentale', label: 'Santé mentale', domain: SANTE_DOMAIN },
  { id: 'sante-bien-etre', label: 'Bien-être et mal-être', domain: SANTE_DOMAIN },
  { id: 'sante-stress', label: 'Gestion du stress', domain: SANTE_DOMAIN },
]

export const santeThemeDisplayLevels: Readonly<Partial<Record<string, SanteLevel>>> = {
  ...fixedSanteThemeLevels,
  'sante-hygiene': 'A2',
  'sante-alimentation': 'A2',
  'sante-sante-mentale': 'B1',
  'sante-bien-etre': 'B1',
  'sante-stress': 'B1',
}

const activities: SanteActivity[] = [
  { id: 'douleurs-theorie-a1', topic: 'douleurs', label: 'Dire où j’ai mal', level: 'A1' },
  { id: 'douleurs-theorie-a2', topic: 'douleurs', label: 'Je raconte une chute', level: 'A2' },
  { id: SANTE_DISEASES_THEORY.slice('sante-'.length), topic: 'maladies', label: 'Maladies et symptômes illustrés', level: 'A1' },
  ...santePracticeActivities,
  ...Object.keys(santeOrderModels).map((topic): SanteActivity => ({
    id: `${topic.slice('sante-'.length)}-ordre-${topic === 'sante-organes' ? 'a2' : 'a1'}`, topic: topic.slice('sante-'.length),
    label: 'Remettre les mots dans l’ordre', level: topic === 'sante-organes' ? 'A2' : 'A1',
  })),
  { id: 'corps-ce-a1', topic: 'corps', label: 'Compréhension écrite', level: 'A1', exercise: bodyGameBank.A1[0],
    instruction: 'Lisez le texte. Répondez aux questions.' },
  { id: 'corps-pe-a1', topic: 'corps', label: 'Production écrite', level: 'A1', exercise: bodyWritingBank.A1[0] },
  {
    id: 'douleurs-co-ventre-a1', topic: 'douleurs', label: 'Compréhension orale', level: 'A1',
    sourceId: 'tcf-delf-actif-a1-030-02', instruction: 'Écoutez la conversation. Répondez aux questions.',
  },
  { id: 'specialistes-deplacements-theorie-a1', topic: 'specialistes', label: 'Aller à un endroit ou voir une personne', level: 'A1' },
  { id: 'specialistes-theorie-a1', topic: 'specialistes', label: 'Les professionnels de la santé', level: 'A1' },
  {
    id: 'specialistes-co-cabinet-a1', topic: 'specialistes', label: 'CO — Les professionnels du cabinet', level: 'A1',
    sourceId: 'gram-co-medecin-piste147', grammarCoSource: 'medecin',
    instruction: 'Écoutez le message du cabinet. Répondez aux questions.',
  },
  { id: 'dentiste-theorie-a1', topic: 'dentiste', label: 'Chez le dentiste', level: 'A1' },
  { id: 'soins-theorie-a1', topic: 'soins', label: 'Prendre rendez-vous', level: 'A1' },
  { id: 'soins-deplacements-theorie-a1', topic: 'soins', label: 'Aller dans un lieu ou chez une personne', level: 'A1' },
  { id: 'soins-vocabulaire-a1', topic: 'soins', label: 'Vocabulaire — Le cabinet médical', level: 'A1' },
  { id: 'pharmacie-vocabulaire-a1', topic: 'pharmacie', label: 'Vocabulaire — À la pharmacie', level: 'A1' },
  {
    id: 'pharmacie-ce-adresse-a1', topic: 'pharmacie', label: 'CE — La pharmacie déménage', level: 'A1',
    sourceId: 'delf-a1v-ce-032', questionIndexes: [0, 1, 5, 7], instruction: 'Lisez l’annonce. Répondez aux questions.',
  },
  {
    id: 'soins-co-rendez-vous-a1', topic: 'soins', label: 'CO — Le rendez-vous est déplacé', level: 'A1',
    sourceId: 'tcf-delf-actif-a1-008-01', instruction: 'Écoutez le message. Répondez aux questions.',
  },
  {
    id: 'pharmacie-co-accueil-a1', topic: 'pharmacie', label: 'CO — Demander à la pharmacie', level: 'A1',
    sourceId: 'tcf-delf-actif-a1-048-01', instruction: 'Écoutez la conversation. Répondez aux questions.',
  },
  {
    id: 'pharmacie-co-garde-a1', topic: 'pharmacie', label: 'CO — La pharmacie de garde', level: 'A1',
    sourceId: 'tcf-ss-a1-s54-co-4', instruction: 'Écoutez le message. Répondez aux questions.',
  },
  {
    id: 'pharmacie-pe-echange-a1', topic: 'pharmacie', label: 'PE — Un échange à la pharmacie', level: 'A1',
    sourceId: 'tcf-a1-tpa-pe-3', instruction: 'Lisez le dialogue à la pharmacie. Écrivez les réponses qui manquent.',
  },
  {
    id: 'soins-po-rendez-vous-a1', topic: 'soins', label: 'PO — Appeler le cabinet', level: 'A1',
    sourceId: 'tcf-a0a1-po-img-prendre-rendez-vous', instruction: 'Décrivez les images. Jouez l’appel à deux.',
  },
  {
    id: 'dentiste-co-a1', topic: 'dentiste', label: 'Compréhension orale', level: 'A1',
    sourceId: 'tcf-reussir-delf-a1-15-01', instruction: 'Écoutez le dialogue. Répondez aux questions.',
  },
  {
    id: 'dentiste-co-dent-cassee-a1', topic: 'dentiste', label: 'Compréhension orale', level: 'A1',
    sourceId: 'tcf-ss-a1-s57-co-3', questionIndexes: [0, 1, 2, 3],
    instruction: 'Écoutez l’appel. Répondez aux questions.',
  },
  {
    id: 'dentiste-co-rappel-a1', topic: 'dentiste', label: 'Compréhension orale', level: 'A1',
    sourceId: 'tcf-ss-a1-s54-co-3', questionIndexes: [1, 2, 3, 4],
    instruction: 'Écoutez le rappel du cabinet. Répondez aux questions.',
  },
  {
    id: 'soins-co-dentiste-a2', topic: 'soins', label: 'CO — Le dentiste annule un rendez-vous', level: 'A2',
    sourceId: 'tcf-a2j-s1-co-3', instruction: 'Écoutez le message. Répondez aux questions.',
  },
  {
    id: 'soins-po-consultation-a2', topic: 'soins', label: 'PO — La consultation', level: 'A2',
    sourceId: 'tcf-a1a2-po-img-medecin', instruction: 'Décrivez l’image. Jouez la consultation à deux.',
  },
  ...santeSequenceActivities.filter((activity) => activity.id !== 'corps-theorie-a2' &&
    !(activity.topic === 'maladies' && activity.theory)).map((activity): SanteActivity =>
    activity.id === 'corps-co-a1' ? { ...activity, label: 'Compréhension orale' }
      : activity.id === 'soins-theorie-a2' ? { ...activity, id: 'pharmacie-theorie-a1', topic: 'pharmacie', level: 'A1' }
        : activity,
  ),
  ...santeReusedListeningActivities,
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
    id !== 'sante-douleurs-theorie-a2' && id !== 'sante-maladies-genre-a1' && id !== 'sante-soins-co-dentiste-a2' &&
    !(activity.topic === 'specialistes' && id !== 'sante-specialistes-deplacements-theorie-a1' && isSanteTheoryType(id)) &&
    !santeIllustratedActivities.some(theory => theory.id === activity.id) &&
    (!id.includes('-po-') || id === santeOralType(topic)) &&
    (!id.includes('-ce-') || !santeReadingType(topic) || id === santeReadingType(topic)) &&
    (!id.includes('-pe-') || !santeWritingType(topic) || id === santeWritingType(topic)) &&
    !(topic === SANTE_PAIN_TOPIC && activity.practice && activity.level === 'A2'))
  const rank = ([id, activity]: [string, SanteActivity]) => {
    if (topic === 'sante-specialistes' || topic === 'sante-dentiste') {
      if (isSanteTheoryType(id)) return -3
      if (activity.practice?.kind === 'vocabulaire') return -2
    }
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
  label: isSanteTheoryType(id) ? theoryStudyTitle(activity.label) : skill ? skillLabels[skill] : isSanteOrderType(id) || activity.practice?.kind === 'phrases' || activity.practice?.kind === 'mal-image' ||
    id === SANTE_PAIN_COMPREHENSION_TYPE || id === SANTE_PAIN_LISTENING_TYPE || id === SANTE_PAIN_SITUATION_LISTENING_TYPE ||
    activity.practice?.kind === 'mal-nombre' || id === SANTE_BODY_LISTEN_TYPE || id === santeOralType(activity.topic) ||
    id === 'sante-corps-ce-a1' || id === 'sante-corps-pe-a1'
    ? activity.label : `${['bien-etre', 'stress'].includes(activity.topic)
      ? activity.label.replace(/^(PO|CO) — /, '') : activity.label} (${activity.level})`,
  description: activity.label,
  instruction: activity.instruction ?? '',
  visual: 'texte',
  preferredColumns: 1,
  preferredCount: skill === 'CE' || isSanteOrderType(id) ? 8 : undefined,
  })
})

export function normalizeLegacySanteBlock<T extends ExerciseBlock>(block: T): T {
  const editoType = legacySanteEditoTypes.get(block.exerciseType)
  if (editoType) return { ...block, exerciseType: editoType }
  if (block.topic === 'sante-soins') {
    const documentId = block.santeBodyTextId ?? block.tcfExercise?.id ?? ''
    if (block.exerciseType.startsWith('sante-soins-dentiste-')) {
      return { ...block, topic: 'sante-dentiste', exerciseType: block.exerciseType.replace('sante-soins-dentiste-', 'sante-dentiste-') }
    }
    const dentalReading = block.exerciseType === dentalReadingId || documentId === dentalReadingId
    const dentalWriting = documentId === 'sante-soins-pe-appeler-dentiste' || documentId === `ss-pe-${dentalReadingId}`
    const dentalOral = documentId === dentalOralId
    if (dentalReading || dentalWriting || dentalOral || block.exerciseType === 'sante-soins-co-dentiste-a2') {
      const topic = 'sante-dentiste'
      const exerciseType = dentalReading ? santeReadingType(topic)! : dentalWriting ? santeWritingType(topic)!
        : dentalOral ? santeOralType(topic)! : block.exerciseType
      return { ...block, topic, exerciseType, santeBodyTextId: documentId || (dentalReading ? dentalReadingId : undefined) }
    }
    const pharmacyReading = block.exerciseType === 'sante-soins-ce-adresse-a1' || pharmacyReadingIds.has(documentId)
    const pharmacyWriting = block.exerciseType === 'sante-soins-pe-pharmacie-a1' || documentId === 'tcf-a1-tpa-pe-3' ||
      (documentId.startsWith('ss-pe-') && pharmacyReadingIds.has(documentId.slice('ss-pe-'.length)))
    const pharmacyOral = isPharmacyOralId(documentId)
    if (pharmacyWriting || pharmacyReading || pharmacyOral || block.exerciseType === 'sante-soins-theorie-a2') {
      const topic = 'sante-pharmacie'
      const exerciseType = pharmacyWriting ? santeWritingType(topic)! : pharmacyReading ? santeReadingType(topic)!
        : pharmacyOral ? santeOralType(topic)! : 'sante-pharmacie-theorie-a1'
      const santeBodyTextId = documentId || (pharmacyWriting ? 'tcf-a1-tpa-pe-3' : pharmacyReading ? 'delf-a1v-ce-032' : undefined)
      return { ...block, topic, exerciseType, santeBodyTextId }
    }
  }
  if (/^sante-maladies-theorie-(a1|a2|b1)$/.test(block.exerciseType)) {
    return { ...block, exerciseType: SANTE_DISEASES_THEORY, count: 1, columns: 1, libreItems: undefined, libreInstruction: undefined }
  }
  if (santeActivityForType(block.exerciseType)?.practice?.kind === 'definition' && block.santeDefinitionFormat) {
    const format = santeDefinitionFormatFor(block.santeDefinitionFormat)
    if (format !== block.santeDefinitionFormat) {
      return { ...block, santeDefinitionFormat: format, libreItems: undefined, libreInstruction: undefined }
    }
  }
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
    const oldInstructions = [
      'Cochez « à la », « au », « à l’ » ou « aux » dans la phrase.',
      'Complétez les phrases avec « à la », « au », « à l’ » ou « aux ».',
    ]
    return {
      ...block, exerciseType: SANTE_PAIN_FORM_TYPE, columns: block.columns === 2 ? 2 : 1,
      santePainFormat: block.santePainFormat ?? (painForm[1] ? 'qcm' : undefined),
      libreInstruction: oldInstructions.includes(block.libreInstruction ?? '') ? undefined : block.libreInstruction,
    }
  }
  if (/^sante-douleurs-(mal-.+|vocabulaire)-a2$/.test(block.exerciseType) && santeActivityByType.get(block.exerciseType)?.practice) {
    return normalizeLegacySanteBlock({ ...block, exerciseType: block.exerciseType.replace(/-a2$/, '-a1') })
  }
  if (block.exerciseType === SANTE_PAIN_LISTENING_TYPE && block.columns !== 1) {
    return { ...block, columns: 1 }
  }
  if (/^sante-corps-ecouter-a[12]$/.test(block.exerciseType)) {
    return { ...block, exerciseType: SANTE_BODY_LISTEN_TYPE, santeListeningTrack: 'phrases' }
  }
  if (block.exerciseType === SANTE_BODY_STAND_TYPE) {
    return { ...block, exerciseType: SANTE_BODY_LISTEN_TYPE, santeListeningTrack: 'stand' }
  }
  const type = santeAnatomyType(block.exerciseType)
  if (type !== block.exerciseType) {
    return { ...block, exerciseType: type,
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
