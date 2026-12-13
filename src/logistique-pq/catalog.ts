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
    ['Situation. De quoi parlez-vous ?', 'Nommez le poste, la tâche et les marchandises ou unités que vous avez traitées.'],
    ['Action. Qu’avez-vous fait concrètement pendant la pratique ?', 'Décrivez deux ou trois gestes dans l’ordre. Parlez à la première personne.'],
    ['Raisons. Pourquoi avez-vous choisi de faire comme ça ?', 'Donnez une raison liée au risque, à la consigne, au matériel ou à la qualité.'],
    ['Contrôles. Qu’avez-vous vérifié pour être sûr que c’était correct ?', 'Nommez un contrôle précis et dites ce que vous avez lu, observé, compté ou comparé.'],
    ['Amélioration. Que pourriez-vous faire mieux la prochaine fois ?', 'Choisissez un changement réalisable et expliquez son effet.'],
    ['Comment avez-vous procédé ?', 'Donnez les étapes essentielles et utilisez les termes du métier, par exemple EPI, support de charge, MDE ou bon de livraison.'],
    ['Pourquoi cette méthode ?', 'Comparez votre choix avec une autre méthode possible. Expliquez une conséquence sur la sécurité, le délai ou la qualité.'],
    ['Qu’est-ce qui aurait pu poser problème ?', 'Décrivez un problème plausible et son effet sur cette tâche ou sur le poste suivant.'],
    ['Que feriez-vous si vous aviez constaté un problème ?', 'Expliquez comment vous protégeriez les personnes, vérifieriez l’écart, le signaleriez et laisseriez une trace selon le cas.'],
    ['Comment avez-vous décidé quoi faire en premier ?', 'Nommez votre priorité et expliquez ce qui vous a aidé à choisir, par exemple un délai ou un risque.'],
    ['Sur quel document ou quelle donnée vous êtes-vous appuyé pour prendre une décision ?', 'Donnez un exemple précis et expliquez comment l’information a orienté votre décision.'],
    ['Que transmettriez-vous à la personne qui reprend votre travail ?', 'Précisez ce qui est terminé, ce qui reste à faire et les points que la personne doit surveiller.'],
    ['Quelle autre compétence du métier avez-vous utilisée et en quoi vous a-t-elle aidé ?', 'Faites un lien concret, par exemple avec la sécurité, la communication, le calcul ou la traçabilité.'],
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
  ...workTaskDocuments([workInterviewTask])[0]!,
  title: 'Déroulement de l’entretien',
  text: [
    '1. [[b]]Choisissez[[/b]] un thème principal lié au travail pratique que vous venez de terminer.',
    '2. [[b]]Décrivez[[/b]] votre démarche, [[b]]justifiez[[/b]] vos décisions et [[b]]reliez[[/b]]-les à d’autres compétences du plan de formation.',
    '3. [[b]]Répondez[[/b]] aux questions ouvertes des deux experts. Ils peuvent aborder certains autres thèmes selon vos réponses.',
    'L’entretien a lieu après la pratique et dure 7 min 30 s.',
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
