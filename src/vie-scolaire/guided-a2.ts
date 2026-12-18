import type { SchoolLesson, SchoolLevel } from './types'

type GuidedLesson = Pick<SchoolLesson, 'objective' | 'situation' | 'steps' | 'example' | 'practice' |
  'completion' | 'read' | 'speak' | 'write'> & { clues: Record<string, string>; summary: string }

// On conserve les mots, les prononciations et les illustrations du parcours.
// Chaque tâche guidée peut être distribuée séparément, sans le corrigé ni le guide.
const units: Record<string, GuidedLesson> = {
  examens: {
    objective: 'Je vérifie où et quand je passe mon examen. Je demande ma note.',
    situation: 'Vous avez reçu une convocation. L’école envoie un nouveau message. La salle change.',
    steps: [
      'Sur la convocation, entourez le jour et l’heure du début.',
      'Lisez le dernier message. Barrez l’ancien numéro de salle. Écrivez le nouveau.',
      'Après l’épreuve, demandez quand et où vous pouvez voir votre note.',
    ],
    example: 'L’oral a lieu mardi à 9 h en salle 8. Un message annonce la salle 12. Mardi, je vais en salle 12 à 9 h.',
    practice: {
      prompt: 'Le test est à 10 h en salle 5. Le dernier message dit « Rendez-vous en salle 7 ». Où allez-vous et à quelle heure ?',
      answer: 'En salle 7 à 10 h.', explanation: 'La salle change. L’heure reste la même.',
    },
    summary: 'Je regarde le dernier message. Je vérifie le jour, l’heure et la salle. Je demande ma note après l’examen.',
    clues: {
      'une convocation': 'Ce document me dit où et quand je dois venir.',
      'une épreuve': 'C’est une partie de l’examen, par exemple un oral.',
      'une pièce d’identité': 'Ce document avec ma photo indique qui je suis.',
      'une note': 'C’est le résultat de mon travail, par exemple 5 sur 6.',
      'un rattrapage': 'Je peux passer une épreuve une autre fois.',
      'un délai': 'C’est le temps que j’ai pour faire une démarche.',
    },
    completion: [
      { prompt: 'Le document avec la date et la salle de mon examen est ma ___.', answer: 'convocation', distractors: ['note', 'réponse'], explanation: 'La convocation donne le lieu et l’heure.' },
      { prompt: 'Pour prouver qui je suis, je montre ma ___.', answer: 'pièce d’identité', distractors: ['note', 'trousse'], explanation: 'La pièce d’identité porte mon nom et ma photo.' },
      { prompt: 'J’ai obtenu 5 sur 6. C’est ma ___.', answer: 'note', distractors: ['salle', 'convocation'], explanation: 'La note indique mon résultat.' },
    ],
    read: {
      title: 'Examen de français du jeudi',
      lines: ['Convocation • Jeudi à 14 h, salle 8. Prenez votre carte d’identité.', 'Changement • L’examen aura lieu en salle 12, à la même heure.', 'Résultat • Votre note sera disponible vendredi au secrétariat.'],
      questions: [
        { prompt: 'Dans quelle salle passez-vous l’examen ?', answer: 'La salle 12', options: ['La salle 8', 'La salle 12', 'La salle 14'] },
        { prompt: 'À quelle heure commence l’examen ?', answer: 'À 14 h' },
        { prompt: 'Où pouvez-vous demander votre note vendredi ?', answer: 'Au secrétariat' },
      ],
    },
    speak: {
      prompt: 'Vous avez un examen jeudi. Deux messages indiquent deux salles différentes. Votre partenaire joue le rôle du secrétaire. Demandez la bonne salle et l’heure de début.',
      model: 'Bonjour, je passe l’examen jeudi. Dans quelle salle dois-je aller ? À quelle heure commence l’examen ?',
    },
    write: {
      prompt: 'Votre note de français manque sur le site de l’école. Écrivez au secrétariat. Donnez votre nom et la date de l’examen du 8 mai. Demandez votre note.',
      model: 'Bonjour, je m’appelle Lina Ali. J’ai passé l’examen de français le 8 mai. Je ne vois pas mon résultat. Pouvez-vous me donner ma note ? Merci.',
    },
  },
  respect: {
    objective: 'Je dis ce qui se passe. J’écoute une autre idée et je propose une règle.',
    situation: 'Vous lisez un texte. Deux élèves parlent à côté de vous. Vous avez besoin de calme.',
    steps: [
      'Dites ce que vous voyez ou entendez. C’est un fait.',
      'Expliquez ce qui vous aide à travailler. Demandez aux autres ce dont ils ont besoin.',
      'Proposez une règle simple. Vérifiez si elle convient au groupe.',
    ],
    example: 'Vous parlez près de moi. J’ai besoin de calme pour lire. Pouvez-vous travailler à deux dans la salle à côté ?',
    practice: {
      prompt: 'Un élève parle pendant votre réponse. Demandez à finir votre phrase.',
      answer: 'Je voudrais finir ma phrase, s’il te plaît. Après, je t’écoute.',
      explanation: 'Je dis ce dont j’ai besoin. Je laisse aussi parler l’autre personne.',
    },
    summary: 'Je parle de la situation. Je dis ce dont j’ai besoin. Je propose une solution et j’écoute la réponse.',
    clues: {
      'un fait': 'On peut vérifier ce qui se passe.',
      'un avis': 'C’est ce que je pense.',
      'un besoin': 'C’est ce qui est nécessaire pour moi.',
      'une raison': 'Elle explique pourquoi je fais une chose.',
      'une proposition': 'C’est une idée que je donne au groupe.',
      reformuler: 'Je redis la même idée avec d’autres mots.',
    },
    completion: [
      { prompt: '« Il y a trois personnes dans la salle. » On peut les compter. C’est un ___.', answer: 'fait', distractors: ['avis', 'besoin'], explanation: 'Tout le monde peut vérifier ce nombre.' },
      { prompt: '« Je trouve ce texte difficile. » Je donne mon ___.', answer: 'avis', distractors: ['âge', 'adresse'], explanation: 'Je dis ce que je pense du texte.' },
      { prompt: 'Je redis ton idée avec mes mots. Je vais la ___.', answer: 'reformuler', distractors: ['refuser', 'cacher'], explanation: 'Le sens reste le même. Les mots changent.' },
    ],
    read: {
      title: 'Deux espaces pour travailler',
      lines: ['De 10 h à 10 h 30, la salle 4 est réservée à la lecture. Merci de garder le silence.', 'Pour travailler à deux et discuter, allez en salle 6.', 'À 10 h 30, toute la classe se retrouve en salle 4.'],
      questions: [
        { prompt: 'À 10 h, où pouvez-vous discuter à deux ?', answer: 'En salle 6', options: ['En salle 4', 'En salle 6', 'Dans la cour'] },
        { prompt: 'Que faut-il faire en salle 4 pendant la lecture ?', answer: 'Garder le silence' },
        { prompt: 'À quelle heure le groupe se retrouve-t-il ?', answer: 'À 10 h 30' },
      ],
    },
    speak: {
      prompt: 'Vous voulez lire au calme. Votre partenaire veut répéter un dialogue. Demandez-lui ce qui l’aide à travailler. Proposez un lieu pour chaque activité.',
      model: 'Tu veux lire le dialogue à voix haute ? Moi, j’ai besoin de silence. Tu peux répéter en salle 6 et je peux lire ici. Ça te va ?',
    },
    write: {
      prompt: 'Pendant le travail en groupe, plusieurs personnes parlent en même temps. Écrivez un message au groupe. Expliquez le problème. Proposez une règle et demandez leur avis.',
      model: 'Bonjour, nous parlons tous en même temps. Je ne comprends pas les idées de chacun. Je propose de parler à tour de rôle. Vous êtes d’accord ?',
    },
  },
  sortie: {
    objective: 'Je choisis une sortie qui convient à tout le groupe. Je confirme le rendez-vous.',
    situation: 'La classe a 10 francs par personne pour une sortie. Une personne se déplace en fauteuil roulant. Le groupe hésite entre une balade et le musée.',
    steps: [
      'Additionnez le prix du trajet et celui de l’entrée. Comparez le total au budget.',
      'Vérifiez que tout le monde peut entrer et circuler.',
      'Dites votre choix et donnez une raison. Indiquez le lieu et l’heure du rendez-vous.',
    ],
    example: 'Le bus coûte 4 francs. Le musée coûte 5 francs. Je choisis le musée. Il y a une rampe et la sortie coûte 9 francs.',
    practice: {
      prompt: 'Le budget est de 10 francs par personne. Le train coûte 6 francs et la visite 5 francs. Avez-vous assez d’argent ?',
      answer: 'Non, il manque 1 franc.', explanation: '6 francs et 5 francs font 11 francs. Nous avons 10 francs.',
    },
    summary: 'Je vérifie le prix et l’accès. Je propose une sortie. Je confirme le lieu et l’heure du rendez-vous.',
    clues: {
      'un budget': 'C’est l’argent que je peux dépenser.',
      'le trajet': 'C’est le chemin du départ à l’arrivée.',
      'l’accessibilité': 'Tout le monde peut entrer et circuler facilement.',
      'une autorisation': 'Ce document donne la permission de participer.',
      reporter: 'Je fixe une date plus tard.',
      justifier: 'J’explique pourquoi je fais ce choix.',
    },
    completion: [
      { prompt: 'Nous pouvons dépenser 12 francs par personne. C’est notre ___.', answer: 'budget', distractors: ['trajet', 'rendez-vous'], explanation: 'Le budget indique la somme disponible.' },
      { prompt: 'Le bus met 20 minutes pour aller au musée. C’est la durée du ___.', answer: 'trajet', distractors: ['budget', 'repas'], explanation: 'Les 20 minutes correspondent au voyage en bus.' },
      { prompt: 'Il y a un orage. Nous allons ___ la balade à la semaine prochaine.', answer: 'reporter', distractors: ['payer', 'terminer'], explanation: 'La balade aura lieu plus tard.' },
    ],
    read: {
      title: 'Vendredi au musée',
      lines: ['Rendez-vous à 8 h 30 devant l’école. Le bus part à 8 h 45.', 'Le prix de 9 francs comprend le bus et la visite. Une rampe se trouve à droite de l’entrée.', 'Prenez votre pique-nique. Retour à l’école à 15 h.'],
      questions: [
        { prompt: 'À quelle heure faut-il être devant l’école ?', answer: 'À 8 h 30', options: ['À 8 h 30', 'À 8 h 45', 'À 15 h'] },
        { prompt: 'Que paie-t-on avec les 9 francs ?', answer: 'Le bus et la visite' },
        { prompt: 'Où se trouve la rampe ?', answer: 'À droite de l’entrée' },
      ],
    },
    speak: {
      prompt: 'La sortie coûte au maximum 10 francs. Le musée coûte 9 francs. Le zoo coûte 12 francs. Votre partenaire préfère le zoo. Proposez une sortie et expliquez votre choix.',
      model: 'Tu préfères le zoo ? Il coûte 12 francs. Nous avons seulement 10 francs. Je propose le musée parce qu’il coûte 9 francs. Tu es d’accord ?',
    },
    write: {
      prompt: 'La balade de lundi est reportée à jeudi à cause de la pluie. Écrivez au groupe. Expliquez le changement. Donnez rendez-vous à 9 h devant la gare.',
      model: 'Bonjour, il va pleuvoir lundi. La balade aura lieu jeudi. Rendez-vous à 9 h devant la gare. À jeudi !',
    },
  },
}

export function schoolLessonAtLevel(lesson: SchoolLesson, level?: SchoolLevel): SchoolLesson {
  const unit = units[lesson.id]
  if (level !== 'A2' || lesson.level !== 'B1' || !unit) return lesson
  return {
    ...lesson, ...unit, level, source: 'guided-a2.ts', examplePictures: undefined,
    words: lesson.words.map(word => ({ ...word, clue: unit.clues[word.label] ?? word.clue })),
  }
}

export function guidedSummary(lesson: SchoolLesson) {
  return lesson.level === 'A2' ? units[lesson.id]?.summary : undefined
}
