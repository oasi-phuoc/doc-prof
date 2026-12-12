import { illustratedReading, type Document } from './bank'

const news = [
  ['Le retard du bus', 'theorie/retard-du-bus-puis-marche', 'Le bus a du retard.', 'le bus a du retard', 'L’arrêt est-il desservi ?', 'l’arrêt est desservi'],
  ['Les objets trouvés', 'theorie/montrer-son-sac-aux-objets-trouves', 'Le sac est à l’accueil.', 'le sac est à l’accueil', 'Le sac est-il encore là ?', 'le sac est encore là'],
  ['À la poste', 'theorie/entrer-a-la-poste-avec-une-lettre', 'Le guichet ferme à dix-huit heures.', 'le guichet ferme à dix-huit heures', 'Le guichet est-il ouvert ?', 'le guichet est ouvert'],
  ['La route', 'theorie/fermer-la-route-avec-une-barriere', 'La route est fermée.', 'la route est fermée', 'La route est-elle accessible à pied ?', 'la route est accessible à pied'],
  ['La salle de cours', 'theorie/indiquer-la-grande-salle', 'Le cours se déroule dans la grande salle.', 'le cours se déroule dans la grande salle', 'La grande salle est-elle libre ?', 'la grande salle est libre'],
  ['À la gare', 'theorie/attendre-a-deux-devant-la-gare', 'Le train part du quai deux.', 'le train part du quai deux', 'Le train part-il bientôt ?', 'le train part bientôt'],
  ['L’itinéraire', 'theorie/plan-de-deux-lignes-de-bus', 'Les deux bus s’arrêtent à la gare.', 'les deux bus s’arrêtent à la gare', 'Le bus va-t-il au centre ?', 'le bus va au centre'],
  ['Au marché', 'theorie/arriver-au-marche', 'Le marché ouvre tôt.', 'le marché ouvre tôt', 'Le marché a-t-il lieu demain ?', 'le marché a lieu demain'],
  ['Le départ', 'theorie/annoncer-son-depart', 'L’équipe part à huit heures.', 'l’équipe part à huit heures', 'L’équipe revient-elle ce soir ?', 'l’équipe revient ce soir'],
  ['Le vélo', 'theorie/laver-le-velo', 'Le vélo est prêt.', 'le vélo est prêt', 'Le frein fonctionne-t-il ?', 'le frein fonctionne'],
] as const

const reporting = illustratedReading({
  topic: 'gram-faits', subtheme: 'j7', level: 'B1', title: 'Rapporter une annonce et une question',
  objective: 'Passer du discours direct au discours indirect avec que ou si.',
  reference: 'Extension B1 originale inspirée des dialogues et des questions de La grammaire au quotidien A2, fiches 7–9.',
}, news.flatMap(([title, image, statement, words, question, indirect]): Document[] => {
  const declaration = `L’accueil annonce : « ${statement} »`
  const query = `Samira demande : « ${question} »`
  return [
    [title, image, declaration,
      ['Quel signe entoure les paroles exactes ?', 'Les guillemets', declaration, 'Les guillemets signalent les paroles au discours direct.', 'Les parenthèses', 'Le point d’interrogation'],
      ['Quel mot relie « annonce » à la phrase quand on rapporte les paroles ?', 'que', 'annonce', 'On rapporte une affirmation avec « que ».', 'si', 'où'],
      ['Écrivez l’annonce sans guillemets. Commencez par « L’accueil annonce que ».', `L’accueil annonce que ${words}.`, declaration,
        'Le verbe introducteur est au présent. Le temps de la phrase rapportée reste le même ici.']],
    [title, image, query,
      ['À la question directe, peut-on répondre « oui » ou « non » ?', 'Oui', question, 'C’est une question fermée.', 'Non'],
      ['Quel mot introduit cette question quand on la rapporte ?', 'si', question, 'Une question fermée au discours indirect commence ici par « si ».', 'que', 'pourquoi'],
      ['Rapportez la question. Commencez par « Samira demande si ».', `Samira demande si ${indirect}.`, query,
        'Remettez le sujet avant le verbe. La phrase rapportée se termine par un point.']],
  ]
}))

const decisions = [
  ['Le bus a du retard', 'theorie/retard-du-bus-puis-marche', 'Le bus a du retard', 'je pars à pied', 'la gare est loin', 'je préfère marcher'],
  ['La sortie à vélo', 'theorie/partir-a-velo-malgre-la-pluie', 'La piste est libre', 'je pars à vélo', 'la route est mouillée', 'je sors à vélo'],
  ['Une place à l’abri', 'theorie/attendre-sous-labri-de-bus', 'Il pleut', 'j’attends sous l’abri', 'le vent souffle fort', 'je reste à l’arrêt'],
  ['Un sac pour le trajet', 'theorie/sac-gris-moins-lourd', 'Le sac gris est léger', 'je prends le sac gris', 'le sac vert est plus joli', 'je choisis le sac gris'],
  ['Un repas partagé', 'theorie/prevoir-de-cuisiner-ensemble', 'Il reste des légumes', 'je prépare une soupe', 'nous avons peu de temps', 'nous cuisinons ensemble'],
  ['Le chemin vers le marché', 'theorie/trajet-vers-le-marche', 'Le marché est près de chez moi', 'j’y vais à pied', 'le ciel est gris', 'je vais au marché à pied'],
  ['Une salle de cours', 'theorie/observer-une-salle-de-cours-claire', 'La salle est claire', 'je propose cette salle', 'la salle est petite', 'je recommande de rester ici'],
  ['Les cahiers', 'theorie/ranger-ses-cahiers-en-fin-de-cours', 'Le cours est terminé', 'je range mes cahiers', 'le bus part bientôt', 'je prends le temps de ranger'],
  ['Le rendez-vous', 'theorie/consulter-son-agenda-avant-de-partir', 'Mon rendez-vous approche', 'je regarde l’heure', 'je connais déjà l’heure', 'je la vérifie'],
  ['La place sur le banc', 'theorie/rester-sur-le-banc', 'Je suis fatigué', 'je m’assois sur le banc', 'il fait froid', 'je reste dehors quelques minutes'],
] as const

const linking = illustratedReading({
  topic: 'gram-argumenter', subtheme: 'k2', level: 'A2', title: 'Relier une raison, une conséquence et un contraste',
  objective: 'Employer donc, parce que et pourtant dans une décision expliquée.',
  reference: 'La grammaire au quotidien A2, fiche 52 (p. 250–254). Situations originales.',
}, decisions.flatMap(([title, image, reason, result, obstacle, maintained]): Document[] => {
  const consequence = `${reason}, donc ${result}.`
  const opposition = `${obstacle}, pourtant ${maintained}.`
  const lowerStart = reason[0]!.toLowerCase() + reason.slice(1)
  const causal = lowerStart.startsWith('il ') ? `parce qu’${lowerStart}` : `parce que ${lowerStart}`
  return [
    [title, image, consequence,
      ['Quel mot introduit la conséquence ?', 'donc', consequence, 'La conséquence est ce que la personne fait à cause de la situation.', 'pourtant', 'parce que'],
      ['Recopiez la raison. Arrêtez-vous à la virgule.', reason, reason, 'La raison indique pourquoi la personne fait ce choix.'],
      ['Placez la conséquence en premier. Reliez les deux idées avec « parce que ».', `${result[0]!.toUpperCase() + result.slice(1)} ${causal}.`, consequence,
        '« Parce que » introduit la raison.']],
    [title, image, opposition,
      ['Quel mot annonce le contraste ?', 'pourtant', opposition, 'La décision est surprenante si on pense au premier fait.', 'donc', 'parce que'],
      ['Recopiez la décision prise malgré la situation.', maintained, maintained, 'La décision se trouve après « pourtant ».'],
      ['Complétez en écrivant la phrase entière avec « mais » à la place de « pourtant ».', `${obstacle}, mais ${maintained}.`, opposition,
        '« Mais » peut aussi relier ces deux idées opposées.']],
  ]
}))

const notices = [
  ['Le trajet à pied', 'theorie/trajet-vers-le-marche', 'Je pars plus tôt', 'arriver au marché avant neuf heures', 'tu ne veux pas rater l’ouverture', 'le bus a du retard'],
  ['Le cours', 'theorie/detourees/parler-en-francais', 'Je lis la consigne deux fois', 'bien comprendre la tâche', 'tu veux éviter une erreur', 'la consigne est longue'],
  ['Le sac', 'theorie/montrer-un-sac-au-comptoir', 'Je vérifie mon sac', 'retrouver mon billet', 'tu veux montrer ton billet', 'le départ est proche'],
  ['Les pommes', 'theorie/peser-les-pommes-au-marche', 'Je pèse les pommes', 'préparer un kilo de fruits', 'tu veux suivre une recette', 'la recette demande un kilo de pommes'],
  ['La gare', 'theorie/attendre-a-deux-devant-la-gare', 'Nous venons en avance', 'trouver le bon quai', 'vous voulez éviter de courir', 'la gare est grande'],
  ['Le courrier', 'theorie/entrer-a-la-poste-avec-une-lettre', 'Je vais au guichet', 'poster une lettre', 'tu veux envoyer un courrier', 'la boîte est pleine'],
  ['Le repas', 'theorie/preparer-le-repas-de-ce-soir', 'Nous préparons de la soupe', 'accueillir nos invités', 'vous aimez cuisiner ensemble', 'des amis viennent ce soir'],
  ['L’agenda', 'theorie/consulter-son-agenda-avant-de-partir', 'Je consulte mon agenda', 'vérifier l’heure du rendez-vous', 'tu as besoin de connaître l’heure', 'le rendez-vous approche'],
  ['Le vélo', 'theorie/laver-le-velo', 'Je nettoie mon vélo', 'enlever la boue', 'tu veux garder ton vélo propre', 'le vélo est sale'],
  ['La salle', 'theorie/ranger-ses-cahiers-en-fin-de-cours', 'Je range mes cahiers', 'libérer la table', 'tu veux aider à ranger', 'le cours est terminé'],
] as const

const purpose = illustratedReading({
  topic: 'gram-exprimer', subtheme: 'k5', level: 'A2', title: 'Distinguer le but et la raison d’une action',
  objective: 'Répondre à « Pourquoi ? » avec pour suivi d’un infinitif ou avec parce que.',
  reference: 'La grammaire au quotidien A2, fiches 10 (p. 50–53) et 52. Situations originales.',
}, notices.flatMap(([title, image, action, goal, stance, cause]): Document[] => {
  const goalText = `${action} pour ${goal}.`
  const causeText = `${action} parce que ${cause}.`
  return [
    [title, image, goalText,
      ['Quelle partie dit ce que la personne cherche à faire ?', goal, goal, 'Le but est l’objectif visé par la personne.', action],
      ['Quel mot introduit ce but ?', 'pour', goalText, '« Pour » introduit le but quand le verbe qui suit est à l’infinitif.', 'parce que', 'donc'],
      ['Recopiez le verbe à l’infinitif qui vient après « pour ».', goal.split(' ')[goal.startsWith('bien ') ? 1 : 0]!, goal,
        'Le verbe à l’infinitif nomme l’action à faire.']],
    [title, image, `— ${causeText}\n— ${stance[0]!.toUpperCase() + stance.slice(1)}.`,
      ['Recopiez la raison qui suit « parce que ».', cause, cause, 'La raison explique pourquoi l’action a lieu.'],
      ['Quels mots relient l’action et sa raison ?', 'parce que', causeText, '« Parce que » introduit une proposition qui donne une raison.', 'pour', 'pourtant'],
      [`Dans « ${goalText} », quel groupe de mots indique cette fois le but ?`, `pour ${goal}`, action, 'Le but indique ce que la personne veut obtenir.']],
  ]
}))

export const discourseDecks = [reporting, linking, purpose]
