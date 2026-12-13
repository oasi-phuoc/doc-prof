import { LOGISTIQUE_PQ_DOMAIN } from '@/logistique/domains'
import type { ExerciseType, Topic, WorksheetDocument } from '@/math/types'
import { distributionSubjects } from './distribution'
import { logistiquePqExpertDocument, logistiquePqExpertGuide } from './expert-guide'
import { gestionSubjects } from './gestion'
import { preparationSubjects } from './preparation-commandes'
import { receptionSubjects } from './reception'
import type { InterviewSubject } from './types'
import { LOGISTIQUE_PQ_SITUATIONS_TOPIC, workInterviewTask, workSituationTasks, workTaskDocuments } from './work-situations'

const topic = 'logistique-pq-entretien'
const methodId = 'logistique-pq-entretien-methode'

export const LOGISTIQUE_PQ_TOPICS: Topic[] = [
  { id: topic, label: 'Entretien', domain: LOGISTIQUE_PQ_DOMAIN },
  { id: LOGISTIQUE_PQ_SITUATIONS_TOPIC, label: 'Situations de travail', domain: LOGISTIQUE_PQ_DOMAIN },
]

const method: InterviewSubject = {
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

export const logistiquePqPosts = posts.map(({ number, label, subjects }) => ({
  id: number,
  label: `${number} · ${label}`,
  subjects: subjects.map((subject, index) => ({
    ...subject,
    id: `${topic}-${subject.id}`,
    label: `${number}.${index + 1} ${subject.label}`,
  })),
}))

function exerciseType(subject: InterviewSubject, description: string, instruction: string): ExerciseType {
  return {
    id: subject.id,
    topic,
    label: subject.label,
    description,
    instruction,
    visual: 'texte',
    preferredColumns: 1,
    preferredCount: subject.questions.length,
    maxCount: subject.questions.length,
    supportsNumberRange: false,
  }
}

export const logistiquePqMethod = { ...method, id: methodId }

export const logistiquePqMethodDocument: WorksheetDocument = {
  kind: 'written',
  title: 'Déroulement de l’entretien',
  text: [
    '1. [[b]]Accueil.[[/b]] Après la pratique, les deux experts vous accueillent. « Bonjour. Nous allons parler de votre travail. L’entretien dure 7,5 minutes. »',
    '2. [[b]]Rôles des experts.[[/b]] Pour la simulation, l’expert 1 mène l’échange. L’expert 2 écoute, prend des notes et peut poser des questions. Les deux évaluent l’entretien.',
    '3. [[b]]Confirmation du choix.[[/b]] Vous annoncez votre sujet. L’expert reprend votre choix. « Vous avez choisi le contrôle détaillé, c’est bien cela ? » Vous confirmez.',
    '4. [[b]]Échange sur la pratique.[[/b]] Expliquez votre travail en cinq points à l’aide des questions 1 à 5. Les experts vous posent des questions ouvertes et peuvent aborder d’autres sujets de la même situation.',
    '5. [[b]]Clôture.[[/b]] L’expert annonce la fin de l’entretien et vous remercie.',
  ].join('\n'),
}

const workSituations = posts.map(({ number, label }) => {
  const tasks = [...workSituationTasks[number], workInterviewTask]
  return {
    type: {
      id: `${LOGISTIQUE_PQ_SITUATIONS_TOPIC}-${number.toLowerCase()}`,
      topic: LOGISTIQUE_PQ_SITUATIONS_TOPIC,
      label: `STA ${number} · ${label}`,
      description: 'Étapes du travail pratique prescrit pour le CFC Logistique, orientation Stockage.',
      instruction: 'Réalisez les tâches dans l’ordre indiqué.',
      visual: 'texte',
      preferredColumns: 1,
      preferredCount: 1,
      maxCount: 1,
      supportsNumberRange: false,
    } satisfies ExerciseType,
    document: {
      kind: 'written',
      title: 'Tâches à réaliser',
      text: tasks.map(({ summary }, index) => `${index + 1}. ${summary}`).join('\n'),
    } satisfies WorksheetDocument,
    details: workTaskDocuments(tasks),
  }
})

export const logistiquePqStandaloneDocuments = new Map<string, WorksheetDocument>([
  [logistiquePqExpertGuide.id, logistiquePqExpertDocument],
  ...workSituations.map(({ type, document }): [string, WorksheetDocument] => [type.id, document]),
])

export const logistiquePqWorkDetails = new Map(workSituations.map(({ type, details }) => [type.id, details]))

export const LOGISTIQUE_PQ_EXERCISE_TYPES: ExerciseType[] = [
  exerciseType(
    logistiquePqMethod,
    'Préparer l’entretien professionnel du TPP de logistique CFC, orientation Stockage.',
    'Entraînez-vous à voix haute. Les questions communes s’appliquent aux quatre postes.',
  ),
  logistiquePqExpertGuide,
  ...logistiquePqPosts.flatMap(({ label, subjects }) => subjects.map((subject) =>
    exerciseType(
      subject,
      label,
      'Répondez à voix haute à partir de votre travail pratique. Justifiez vos choix, expliquez vos contrôles et proposez une amélioration.',
    ),
  )),
  ...workSituations.map(({ type }) => type),
]

const questionsByType = new Map([logistiquePqMethod, ...logistiquePqPosts.flatMap(({ subjects }) => subjects)]
  .map(({ id, questions }) => [id, questions]))

export function logistiquePqQuestions(type: string) {
  return questionsByType.get(type) ?? logistiquePqMethod.questions
}
