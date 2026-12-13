import type { WorksheetDocument } from '@/math/types'

export const logistiquePqExpertDocument: WorksheetDocument = {
  kind: 'written',
  title: 'Phrases à dire au candidat',
  text: [
    '1. [[b]]Présentez les experts et leurs rôles.[[/b]] Bonjour, je suis [votre nom]. Je vais [[b]]conduire[[/b]] l’entretien. Voici [nom de votre collègue]. Mon collègue [[b]]écoute[[/b]], [[b]]prend[[/b]] des notes et peut aussi vous [[b]]poser[[/b]] des questions. Nous [[b]]évaluons[[/b]] votre entretien ensemble.',
    '2. [[b]]Faites choisir un thème et confirmez le choix.[[/b]] Choisissez un thème parmi ceux de votre situation de travail. Vous avez [[b]]choisi[[/b]] le sujet [sujet choisi]. En d’autres mots, vous souhaitez [[b]]parler[[/b]] de [reformulation du sujet]. Est-ce bien le sujet que vous avez [[b]]choisi[[/b]] ?',
    '3. [[b]]Annoncez le déroulement après confirmation du sujet.[[/b]] L’entretien dure 7 minutes et 30 secondes. Vous allez d’abord [[b]]expliquer[[/b]] votre travail en lien avec votre sujet. Ensuite, nous vous [[b]]poserons[[/b]] des questions sur vos choix, vos observations et les améliorations possibles. Nous pourrons aborder d’autres thèmes de cette situation.',
    '4. [[b]]Ouvrez l’échange sur la pratique.[[/b]] En repensant à ce que vous avez [[b]]fait[[/b]] pendant la pratique que vous venez de terminer, que pouvez-vous nous [[b]]dire[[/b]] sur le sujet que vous avez [[b]]choisi[[/b]] ?',
    '5. [[b]]Relancez selon la réponse.[[/b]] Qu’avez-vous [[b]]remarqué[[/b]] qui pourrait être [[b]]corrigé[[/b]] ? Si vous aviez eu plus de temps pour [[b]]terminer[[/b]] votre mission, qu’auriez-vous [[b]]corrigé[[/b]] ou [[b]]amélioré[[/b]] ?',
    '6. [[b]]Clôturez l’entretien.[[/b]] L’entretien est terminé. Merci pour vos explications.',
  ].join('\n'),
}
