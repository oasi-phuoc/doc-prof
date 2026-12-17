import { LOGISTIQUE_PQ_DOMAIN } from '@/logistique/domains'
import type { ExerciseBlock, ExerciseType, Topic, WorksheetDocument } from '@/math/types'
import { distributionSubjects } from './distribution'
import { logistiquePqExpertDocument } from './expert-guide'
import { gestionSubjects } from './gestion'
import { preparationSubjects } from './preparation-commandes'
import { receptionSubjects } from './reception'
import type { InterviewSubject } from './types'
import { LOGISTIQUE_PQ_SITUATIONS_TOPIC, workInterviewTask, workSituationTasks, workTaskDocuments } from './work-situations'

const legacyInterviewTopic = 'logistique-pq-entretien'

const method: Omit<InterviewSubject, 'focus'> = {
  id: 'methode',
  label: 'Méthode et questions communes',
  questions: [
    ['Quelle tâche avez-vous faite ? Avec quelle marchandise ?', 'Nommez le poste, la tâche et les marchandises.'],
    ['Quels gestes avez-vous faits ? Dans quel ordre ?', 'Dites « je ». Décrivez deux ou trois gestes dans l’ordre.'],
    ['Pourquoi avez-vous choisi cette façon de faire ?', 'Donnez une raison liée au danger, à la consigne, au matériel ou à la qualité.'],
    ['Qu’avez-vous vérifié pour savoir si votre travail était correct ?', 'Dites ce que vous avez lu, vu, compté ou comparé.'],
    ['Que feriez-vous mieux la prochaine fois ?', 'Proposez un changement possible et dites ce qu’il apporte.'],
    ['Comment avez-vous fait ce travail ?', 'Expliquez les étapes. Utilisez les mots du métier, par exemple « bon de livraison ».'],
    ['Quelle autre méthode était possible ? Pourquoi avez-vous choisi la vôtre ?', 'Comparez les deux méthodes. Parlez de la sécurité, du temps ou de la qualité.'],
    ['Quel problème pouvait arriver ?', 'Décrivez un problème possible. Expliquez son effet sur votre travail ou celui du collègue.'],
    ['Vous remarquez un problème. Que faites-vous ?', 'Protégez les personnes. Vérifiez le problème. Signalez-le. Gardez une preuve.'],
    ['Comment avez-vous choisi la première tâche ?', 'Dites ce qui est le plus urgent et pourquoi.'],
    ['Quel document ou quel chiffre vous a aidé à décider ?', 'Donnez un exemple. Dites ce qui vous a aidé à choisir.'],
    ['Un collègue reprend votre travail. Que lui dites-vous ?', 'Dites ce qui est fait, ce qui reste à faire et ce que votre collègue doit surveiller.'],
    ['Quelle autre compétence vous a aidé ? Donnez un exemple.', 'Parlez par exemple d’un calcul, d’une règle de sécurité ou d’un message à l’équipe.'],
  ],
}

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
  const interview: ExerciseType = {
    ...referenceType(`${topic}-entretien`, topic, 'Entretien professionnel',
      'Répondez à voix haute à partir de votre travail pratique.'),
    preferredCount: subjects[0]!.questions.length,
    maxCount: Math.max(method.questions.length, ...subjects.map(subject => subject.questions.length)),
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

  return { interview, subjects, practical, documents, legacyWork }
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
  const station = interviews.get(type)
  return station ? [...station.subjects, method] : undefined
}

export function logistiquePqInterviewSubject(type: string, subject?: string) {
  const station = interviews.get(type)
  return subject === method.id ? method
    : station?.subjects.find(({ id }) => id === subject) ?? station?.subjects[0] ?? method
}

export function normalizeLogistiquePqBlock<T extends ExerciseBlock>(block: T): T {
  const { exerciseType } = block
  const legacyWork = legacyTypes.get(exerciseType)
  if (legacyWork) return { ...block, topic: legacyWork.topic }

  if (!exerciseType.startsWith(`${legacyInterviewTopic}-`)) return block
  const subjectId = exerciseType.slice(legacyInterviewTopic.length + 1)
  const station = stations.find(({ subjects }) => subjects.some(({ id }) => id === subjectId))
  if (!station && subjectId !== method.id && subjectId !== 'guide-expert') return block
  const interview = (station ?? stations[0]!).interview
  return {
    ...block,
    topic: interview.topic,
    exerciseType: interview.id,
    logistiquePqInterviewSubject: station ? subjectId : method.id,
    count: subjectId === 'guide-expert' ? method.questions.length : block.count,
  }
}
