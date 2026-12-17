import { LOGISTIQUE_PQ_DOMAIN } from '@/logistique/domains'
import type { ExerciseBlock, ExerciseType, Topic, WorksheetDocument } from '@/math/types'
import { distributionSubjects } from './distribution'
import { logistiquePqExpertDocument } from './expert-guide'
import { gestionSubjects } from './gestion'
import { preparationSubjects } from './preparation-commandes'
import { receptionSubjects } from './reception'
import { method } from './method'
import type { InterviewSubject } from './types'
import { LOGISTIQUE_PQ_SITUATIONS_TOPIC, workInterviewTask, workSituationTasks, workTaskDocuments } from './work-situations'

const legacyInterviewTopic = 'logistique-pq-entretien'

const previousThemes = new Map([
  ['identification-dechargement', 'dechargement-controle-global'],
  ['controle-sommaire-palettes', 'dechargement-controle-global'],
  ['mise-en-stock', 'entreposage-gestion-stock'],
  ['inventaire', 'controle-stocks-inventaire'],
  ['preparation-groupee', 'planification-preparation-groupee'],
  ['emballage-etiquetage', 'emballage-expedition-etiquetage'],
  ['demandes-clients', 'demandes-commandes-clients'],
  ['preparation-expedition', 'controle-expedition-palettes'],
  ['regroupement-chargement', 'arrimage-chargement'],
  ['gestion-dechets', 'elimination-marchandises'],
])

// Guide ASFL SVBL, procédure de qualification CFC « Stockage », § 3.1, p. 3–5.
const posts = [
  { number: 'I', label: 'Réception des marchandises', subjects: receptionSubjects },
  { number: 'II', label: 'Gestion des marchandises', subjects: gestionSubjects },
  { number: 'III', label: 'Préparation de commandes', subjects: preparationSubjects },
  { number: 'IV', label: 'Distribution des marchandises', subjects: distributionSubjects },
] as const

export const LOGISTIQUE_PQ_TOPICS: Topic[] = posts.map(({ number, label }) => ({
  id: `logistique-pq-sta-${number.toLowerCase()}`,
  label: `STA ${number} · ${label}`,
  domain: LOGISTIQUE_PQ_DOMAIN,
}))

const interviewIntroduction: WorksheetDocument = {
  kind: 'written',
  actions: workInterviewTask.actions,
  pqSteps: workInterviewTask.steps[0],
  title: 'Déroulement de l’entretien',
  text: [
    '1. [[b]]Choisissez[[/b]] un thème dans la liste de votre situation de travail.',
    '2. [[b]]Expliquez[[/b]] ce que vous avez fait et pourquoi. Faites le lien avec une autre tâche du métier.',
    '3. [[b]]Répondez[[/b]] aux questions des experts. Ils peuvent aussi parler d’un autre thème de la liste.',
    'L’entretien a lieu après la pratique. Il dure 7 min 30 s.',
  ].join('\n'),
}

function referenceType(id: string, topic: string, label: string, instruction: string): ExerciseType {
  return {
    id, topic, label, description: label, instruction, visual: 'texte',
    preferredColumns: 1, preferredCount: 1, maxCount: 1, supportsNumberRange: false,
  }
}

const stations = posts.map(({ number, label, subjects }, index) => {
  const topic = LOGISTIQUE_PQ_TOPICS[index]!.id
  const all: InterviewSubject = {
    id: 'toutes', label: 'Toutes les tâches pratiques', focus: '',
    questions: subjects.filter(subject => subject.practical).flatMap(subject => subject.questions),
  }
  const choices = [all, ...subjects, method]
  const interview: ExerciseType = {
    ...referenceType(`${topic}-entretien`, topic, 'Entretien professionnel',
      'Lisez chaque exemple. Expliquez votre travail à voix haute.'),
    preferredCount: all.questions.length,
    maxCount: all.questions.length,
  }
  const practicalTasks = workSituationTasks[number]
  const practical = practicalTasks.map((task) => {
    const type = referenceType(`${topic}-${task.id}`, topic, task.title, task.summary)
    const [document, ...details] = workTaskDocuments([task])
    return { type, document: document!, details }
  })

  // Les fiches complètes de l’ancien catalogue restent disponibles à l’identique lors de leur réouverture.
  const legacyWork = {
    type: referenceType(`${LOGISTIQUE_PQ_SITUATIONS_TOPIC}-${number.toLowerCase()}`, topic,
      `STA ${number} · ${label}`, 'Réalisez les tâches dans l’ordre indiqué.'),
    document: {
      kind: 'written',
      title: 'Tâches à réaliser',
      text: [...practicalTasks, workInterviewTask].map(({ summary }, i) => `${i + 1}. ${summary}`).join('\n'),
    } satisfies WorksheetDocument,
    details: workTaskDocuments([...practicalTasks, workInterviewTask]),
  }

  const documents: WorksheetDocument[] = [
    interviewIntroduction,
    {
      kind: 'written',
      title: 'Thèmes principaux',
      interviewThemes: subjects.map(({ label, focus }) => ({ label, focus })),
      text: `Guide ASFL SVBL · Procédure de qualification CFC, orientation Stockage, § 3.1, p. ${index === 0 ? 3 : index === 3 ? 5 : 4}.`,
    },
    { ...logistiquePqExpertDocument, title: 'Guide de l’expert' },
  ]

  return { interview, subjects: choices, practical, documents, legacyWork }
})

export const LOGISTIQUE_PQ_EXERCISE_TYPES = stations.flatMap(({ practical, interview }) =>
  [...practical.map(({ type }) => type), interview])

const referenceExercises = stations.flatMap(({ practical, legacyWork }) => [...practical, legacyWork])
const legacyTypes = new Map(stations.map(({ legacyWork: { type } }) => [type.id, type]))
const interviews = new Map(stations.map(station => [station.interview.id, station]))

export const logistiquePqStandaloneDocuments = new Map(referenceExercises.map(({ type, document }) => [type.id, document]))
export const logistiquePqWorkDetails = new Map(referenceExercises.map(({ type, details }) => [type.id, details]))

export const logistiquePqInterviewDocuments = new Map(stations.map(({ interview, documents }) => [interview.id, documents]))

export function logistiquePqExerciseType(id: string): ExerciseType | undefined {
  return LOGISTIQUE_PQ_EXERCISE_TYPES.find(type => type.id === id) ?? legacyTypes.get(id)
}

export function logistiquePqInterviewSubjects(type: string) {
  return interviews.get(type)?.subjects
}

export function logistiquePqInterviewSubject(type: string, subject?: string) {
  const subjects = logistiquePqInterviewSubjects(type)
  const selected = subject && (previousThemes.get(subject) ?? subject)
  return subjects?.find(({ id }) => id === selected) ?? subjects?.[0] ?? method
}

export function normalizeLogistiquePqBlock<T extends ExerciseBlock>(block: T): T {
  const { exerciseType } = block
  const legacyWork = legacyTypes.get(exerciseType)
  if (legacyWork) return { ...block, topic: legacyWork.topic }

  const legacy = exerciseType.startsWith(`${legacyInterviewTopic}-`)
  if (!legacy && !interviews.has(exerciseType)) return block
  const saved = legacy ? exerciseType.slice(legacyInterviewTopic.length + 1) : block.logistiquePqInterviewSubject
  const subjectId = saved === 'guide-expert' ? method.id : saved && (previousThemes.get(saved) ?? saved)
  const station = legacy ? stations.find(({ subjects }) => subjects.some(({ id }) => id === subjectId))
    : interviews.get(exerciseType)
  if (!station) return block
  const subject = logistiquePqInterviewSubject(station.interview.id, subjectId)
  const count = saved === 'guide-expert' ? method.questions.length
    : block.libreItems?.length ? block.count : Math.min(block.count ?? subject.questions.length, subject.questions.length)
  if (!legacy && saved === subjectId && count === block.count) return block
  return {
    ...block, topic: station.interview.topic, exerciseType: station.interview.id,
    logistiquePqInterviewSubject: subjectId, count,
  }
}
