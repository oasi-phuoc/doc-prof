import type { ExerciseType, WorksheetDocument } from '@/math/types'

export const logistiquePqExpertGuide: ExerciseType = {
  id: 'logistique-pq-entretien-guide-expert',
  topic: 'logistique-pq-entretien',
  label: 'Guide de l’expert',
  description: 'Phrases à dire et relances pour conduire l’entretien professionnel de 7 min 30 s.',
  instruction: 'Appuyez-vous sur ces phrases pour conduire l’entretien.',
  visual: 'texte',
  preferredColumns: 1,
  preferredCount: 1,
  maxCount: 1,
  supportsNumberRange: false,
}

export const logistiquePqExpertDocument: WorksheetDocument = {
  kind: 'written',
  title: 'Phrases à dire au candidat',
  text: [
    '1. [[b]]Présentez les experts et leurs rôles.[[/b]] Bonjour, je suis [votre nom]. Je vais [[b]]conduire[[/b]] l’entretien. Voici [nom de votre collègue]. Mon collègue [[b]]écoute[[/b]], [[b]]prend[[/b]] des notes et peut aussi vous [[b]]poser[[/b]] des questions. Nous [[b]]évaluons[[/b]] votre entretien ensemble.',
    '2. [[b]]Reformulez le sujet et demandez confirmation.[[/b]] Vous avez [[b]]choisi[[/b]] le sujet [sujet choisi]. En d’autres mots, vous souhaitez [[b]]parler[[/b]] de [reformulation du sujet]. Est-ce bien le sujet que vous avez [[b]]choisi[[/b]] ?',
    '3. [[b]]Annoncez le déroulement après confirmation du sujet.[[/b]] L’entretien dure 7 minutes et 30 secondes. Vous allez d’abord [[b]]expliquer[[/b]] votre travail en lien avec votre sujet. Ensuite, nous vous [[b]]poserons[[/b]] des questions sur vos choix, vos observations et les améliorations possibles.',
    '4. [[b]]Ouvrez l’échange sur la pratique.[[/b]] En repensant à ce que vous avez [[b]]fait[[/b]] pendant [une heure ou une heure et demie] de pratique, que pouvez-vous nous [[b]]dire[[/b]] sur le sujet que vous avez [[b]]choisi[[/b]] ?',
    '5. [[b]]Relancez selon la réponse.[[/b]] Qu’avez-vous [[b]]remarqué[[/b]] qui pourrait être [[b]]corrigé[[/b]] ? Si vous aviez eu plus de temps pour [[b]]terminer[[/b]] votre mission, qu’auriez-vous [[b]]corrigé[[/b]] ou [[b]]amélioré[[/b]] ?',
    '6. [[b]]Clôturez l’entretien.[[/b]] L’entretien est terminé. Merci pour vos explications.',
  ].join('\n'),
}
