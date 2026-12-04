import { LOGISTIQUE_PQ_DOMAIN } from '@/logistique/domains'
import type { ExerciseType, Topic } from '@/math/types'
import { distributionSubjects } from './distribution'
import { gestionSubjects } from './gestion'
import { preparationSubjects } from './preparation-commandes'
import { receptionSubjects } from './reception'
import type { InterviewSubject } from './types'

const topic = 'logistique-pq-entretien'
const methodId = 'logistique-pq-entretien-methode'

export const LOGISTIQUE_PQ_TOPICS: Topic[] = [
  { id: topic, label: 'Entretien', domain: LOGISTIQUE_PQ_DOMAIN },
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
export const LOGISTIQUE_PQ_EXERCISE_TYPES: ExerciseType[] = [
  exerciseType(
    logistiquePqMethod,
    'Préparer l’entretien professionnel du TPP de logistique CFC, orientation Stockage.',
    'L’entretien dure 7,5 minutes après chaque situation de travail. Choisissez un sujet principal et présentez ce que vous avez fait en cinq points. Les experts peuvent ensuite vous poser des questions sur d’autres sujets du même poste. Répondez à voix haute.',
  ),
  ...logistiquePqPosts.flatMap(({ label, subjects }) => subjects.map((subject) =>
    exerciseType(
      subject,
      label,
      'Répondez à voix haute à partir de votre travail pratique. Justifiez vos choix, expliquez vos contrôles et proposez une amélioration.',
    ),
  )),
]

const questionsByType = new Map([logistiquePqMethod, ...logistiquePqPosts.flatMap(({ subjects }) => subjects)]
  .map(({ id, questions }) => [id, questions]))

export function logistiquePqQuestions(type: string) {
  return questionsByType.get(type) ?? logistiquePqMethod.questions
}
