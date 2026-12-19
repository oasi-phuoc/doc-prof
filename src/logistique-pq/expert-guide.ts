import type { WorksheetDocument } from '@/math/types'

export const logistiquePqExpertDocument: WorksheetDocument = {
  kind: 'written',
  title: 'Phrases à dire au candidat',
  text: [
    '[[b]]Avant l’entretien[[/b]] · Chaque étape propose 5 questions. Choisissez quelques questions sur le travail du candidat.',
    '1. [[b]]Présentez les deux experts.[[/b]] Bonjour. Je suis [votre nom]. Je dirige cet entretien. Voici [nom du collègue]. Mon collègue vous écoute et prend des notes. Il peut aussi vous poser des questions. Nous vous évaluons ensemble.',
    '2. [[b]]Confirmez le thème.[[/b]] Quel thème choisissez-vous dans cette liste ? Vous avez choisi [thème]. Avec mes mots, vous voulez parler de [reformulation]. Est-ce bien cela ?',
    '3. [[b]]Attendez la confirmation. Expliquez la suite.[[/b]] L’entretien dure 7 minutes et 30 secondes. Vous allez parler de votre travail. Nous vous poserons des questions sur vos choix et vos idées pour améliorer le travail. Nous pourrons aussi parler d’un autre thème.',
    '4. [[b]]Commencez par la pratique.[[/b]] Pensez au travail que vous venez de faire. Qu’avez-vous fait en lien avec votre thème ? Pourquoi avez-vous fait ce choix ?',
    '5. [[b]]Posez une question à la fois.[[/b]] Qu’avez-vous remarqué pendant le travail ? Que pourriez-vous corriger ? Avec plus de temps, que feriez-vous autrement ? Quel serait le résultat ?',
    '6. [[b]]Terminez l’entretien.[[/b]] L’entretien est terminé. Merci pour vos explications.',
  ].join('\n'),
}
