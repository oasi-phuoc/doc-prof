import { tcfExerciseById } from '@/tcf/loader'
import { societeB1Oral, type SocieteB1Dialogue, type SocieteB1Entretien } from './bank-oral-b1'

const dialogues: readonly SocieteB1Dialogue[] = [
  {
    id: 'observer-un-passage', titre: 'Faire examiner un passage piéton avec un voisin',
    image: '/lib/images/societe/po/b1/participer-trajet-ecole.webp',
    situation: 'Près d’un passage piéton, comparez vos observations avec celles d’un voisin. Proposez un horaire pour vérifier le problème et choisissez une information à noter sur le plan.',
    echanges: [
      ['Qu’est-ce que tu as remarqué en arrivant à vélo ?', 'Depuis le trottoir, la haie cache une partie du passage. Je propose d’observer ce point à la sortie des classes, quand beaucoup de personnes traversent.'],
      ['Je peux venir vers 16 h. Qu’est-ce qu’on doit noter ?', 'Notons le côté de la rue où la vue est bloquée et l’heure. On pourra montrer le point exact sur le plan.'],
      ['Qu’allons-nous demander au service communal ?', 'De venir observer avec nous et de vérifier si tailler cette partie de la haie améliorerait la visibilité.'],
    ],
  },
  {
    id: 'rejoindre-equipe', titre: 'Négocier une première tâche de bénévolat',
    image: '/lib/images/societe/po/b1/participer-stand-benevoles.webp',
    situation: 'Au stand de bénévoles, décrivez une compétence et une contrainte. Choisissez avec la responsable une tâche compatible et convenez de la manière de passer le relais à la fin.',
    echanges: [
      ['Merci d’être venu. Quelle tâche aimerais-tu essayer ?', 'Je peux expliquer le programme aux visiteurs, mais je ne peux pas porter de caisses. Est-ce qu’il reste une place à l’accueil ?'],
      ['Oui. Nous avons besoin de quelqu’un jusqu’à midi.', 'Je peux rester jusqu’à 11 h 45. Est-ce que je peux transmettre les questions encore ouvertes à la personne qui prendra la suite ?'],
      ['Oui. Note-les sur la feuille d’accueil.', 'D’accord. Je lui expliquerai aussi où sont les programmes et qui joindre si elle a besoin d’aide.'],
    ],
  },
  {
    id: 'installer-espace-reunion', titre: 'Vérifier l’aménagement de la salle avec l’organisatrice',
    image: '/lib/images/societe/po/b1/participer-reunion-accessible.webp',
    situation: 'Avant la séance, vous vérifiez le trajet en fauteuil de l’entrée à votre place. Indiquez un obstacle à corriger et proposez un aménagement qui préserve aussi l’accès aux autres sièges.',
    echanges: [
      ['Le passage jusqu’au premier rang vous convient-il ?', 'Il est assez large près de la porte. Par contre, une chaise dépasse au virage et je ne peux pas tourner facilement.'],
      ['Je peux retirer celle du bout de la rangée.', 'Merci. On pourrait la laisser à côté de ma place pour mon accompagnante, si cela ne bloque pas l’allée.'],
      ['Vérifions en avançant ensemble.', 'D’accord. Je vous dirai si je peux tourner et me placer sans gêner le passage du public.'],
    ],
  },
  {
    id: 'comparer-avis-plans', titre: 'Défendre une modification en comparant deux plans',
    image: '/lib/images/societe/po/b1/participer-choisir-avis.webp',
    situation: 'Dans l’exposition des projets de cour, comparez les deux plans avec une personne qui préfère l’autre option. Reformulez sa raison et trouvez une modification à proposer ensemble.',
    echanges: [
      ['Quel plan préférerais-tu présenter dans ton avis ?', 'Le premier, parce que les tables permettent de faire des ateliers. Je vois que tu préfères le second. Qu’est-ce qui est important pour toi ?'],
      ['Le chemin est plus direct pour rejoindre le jardin.', 'Je comprends : tu veux traverser sans contourner le mobilier. On pourrait mettre les tables le long du mur.'],
      ['Est-ce que cela peut marcher dans le premier plan ?', 'Demandons à l’équipe de vérifier si l’allée resterait assez large. Je vais écrire notre proposition sur la carte.'],
    ],
  },
  {
    id: 'inviter-voisin-atelier', titre: 'Inviter un voisin en tenant compte de ses horaires',
    image: '/lib/images/grammaire/communication/e2-02-un-homme-remet-une-invitation-dans-une-salle-de-quartier.webp',
    situation: 'Vous distribuez des invitations à un atelier de quartier. Expliquez à une voisine ce qu’elle pourrait apporter au groupe. Proposez-lui une façon de contribuer si elle ne peut pas venir.',
    echanges: [
      ['Merci pour l’invitation, mais je travaille à l’heure de l’atelier.', 'Je comprends. On aimerait repérer les besoins des habitants. Si tu veux, tu peux nous dire par écrit ce qui manque près de chez toi.'],
      ['Je connais surtout les besoins des familles avec des enfants.', 'C’est justement une expérience utile. Pourrais-tu nous donner un exemple précis et indiquer à quel moment le problème apparaît ?'],
      ['Je peux te l’envoyer jeudi soir.', 'Parfait. Je le transmettrai pour l’atelier avec ton accord, et tu pourras lire le résumé après la séance.'],
    ],
  },
  {
    id: 'comparer-trajets-parc', titre: 'Choisir un trajet de repérage dans le parc',
    image: '/lib/images/grammaire/communication/f3-09-deux-femmes-regardent-un-plan-a-lentree-du-parc.webp',
    situation: 'Au départ d’une marche de quartier, examinez le plan avec une autre personne. Choisissez un itinéraire qui passe par les deux accès à évaluer. Expliquez comment recueillir une observation comparable.',
    echanges: [
      ['Quels accès devons-nous regarder ?', 'Le portail du lac et celui qui donne sur la route. On pourrait commencer par le lac et revenir par l’allée centrale.'],
      ['Le second accès risque d’être fermé à notre retour.', 'Dans ce cas, commençons par celui de la route. Pour chaque portail, notons la largeur et la présence de marches.'],
      ['Comment gardera-t-on les informations ?', 'Écrivons-les sur le plan à côté du bon portail, avec l’heure de notre passage.'],
    ],
  },
  {
    id: 'proposer-un-point', titre: 'Demander d’ajouter un sujet à l’ordre du jour',
    image: '/lib/images/grammaire/communication/j7-03-une-employee-transmet-une-invitation-de-reunion.webp',
    situation: 'Au bureau de l’association, vous recevez l’invitation à l’assemblée. Un sujet manque à l’ordre du jour. Expliquez pourquoi vous voulez le proposer et préparez une formulation assez précise.',
    echanges: [
      ['Avez-vous trouvé tous les sujets qui vous intéressent ?', 'Je ne vois pas le renouvellement des jeux prêtés par l’association. Plusieurs personnes m’ont parlé de pièces perdues. Peut-on ajouter un point ?'],
      ['On peut examiner une proposition courte.', 'Je proposerais « Vérifier l’état des jeux avant de prévoir les prochains achats ». Est-ce que cette formulation vous convient ?'],
      ['Oui. Envoyez-la avant demain midi.', 'Je vais aussi ajouter deux exemples de problèmes pour expliquer la demande au comité.'],
    ],
  },
  {
    id: 'chercher-piece-scrutin', titre: 'Décrire un matériel de scrutin incomplet',
    situation: 'Vous appelez le bureau communal. Identifiez le scrutin et la pièce manquante, dites dans quel état l’enveloppe est arrivée, puis demandez quelles consignes s’appliquent et où les consulter.',
    echanges: [
      ['Pour quel scrutin avez-vous reçu le matériel ?', 'Pour le scrutin communal du 12 juin. L’enveloppe était fermée, mais je n’ai pas trouvé le bulletin. J’ai gardé les pièces reçues.'],
      ['Je vais vérifier la procédure prévue pour ce scrutin.', 'Merci. Quelles informations faut-il avoir avec moi pour la suite, et où puis-je consulter les consignes écrites ?'],
      ['Je vous indiquerai la page et le service à joindre.', 'Très bien. Je vérifierai les consignes de ce scrutin avant d’entamer la démarche.'],
    ],
  },
  {
    id: 'recueillir-avis-absents', titre: 'Intégrer l’avis des habitants qui ne peuvent venir',
    situation: 'Vous aidez à préparer une consultation. Proposez deux moyens de participer à distance. Expliquez comment intégrer ces avis à la discussion sans demander aux personnes de venir.',
    echanges: [
      ['Pourquoi voudrais-tu proposer une autre façon de répondre ?', 'Plusieurs habitants travaillent le soir. On pourrait accepter une réponse écrite ou proposer une courte permanence avant la séance.'],
      ['Comment réunir toutes les réponses ?', 'Utilisons les mêmes questions et classons les réponses écrites avec celles de la réunion, par thème.'],
      ['Comment les personnes absentes verront-elles la suite ?', 'Nous pourrions leur indiquer où lire le résumé et préciser le délai pour signaler une erreur.'],
    ],
  },
  {
    id: 'animer-deux-tours', titre: 'Redonner la parole aux personnes silencieuses',
    situation: 'Vous animez une réunion et trois personnes monopolisent le temps. Rappelez le déroulement choisi, proposez une règle de prise de parole et expliquez quand les premières personnes pourront reprendre.',
    echanges: [
      ['J’aimerais répondre tout de suite à la dernière remarque.', 'Je note votre demande. Nous avons prévu un tour court pour entendre les personnes qui n’ont pas encore parlé.'],
      ['Est-ce que je pourrai tout de même expliquer mon objection ?', 'Oui. Après ce tour, nous reprendrons les points qui appellent une réponse. Vous pourrez formuler votre objection en une minute.'],
      ['Que se passe-t-il si nous manquons de temps ?', 'Nous pourrons noter les questions ouvertes et préciser lesquelles seront reprises à la prochaine séance.'],
    ],
  },
  {
    id: 'preciser-proposition-resumee', titre: 'Corriger un résumé oral sans relancer le débat',
    situation: 'La personne qui anime la discussion résume votre idée en changeant une condition. Rectifiez la formulation avec tact. Vérifiez ensuite ce qui sera écrit dans le compte rendu.',
    echanges: [
      ['Je note que vous proposez de fermer le passage toute la journée.', 'Je voulais dire que certaines livraisons pourraient se faire tôt le matin. Le passage doit rester accessible aux piétons toute la journée.'],
      ['Donc, accès piéton en continu et un créneau pour les livraisons.', 'Oui, exactement. Pourriez-vous reprendre cette phrase dans le compte rendu pour éviter une confusion ?'],
      ['Je la relirai à la fin du point.', 'Merci. Je pourrai confirmer que le résumé reprend ma proposition.'],
    ],
  },
  {
    id: 'donner-place-don', titre: 'Réorienter un don vers une collecte appropriée',
    situation: 'Vous accueillez les dons de la semaine. Une personne apporte une veste alors que votre groupe a besoin d’autres choses. Remerciez-la, expliquez le besoin et proposez une piste pour que le don soit utile.',
    echanges: [
      ['Je vous apporte cette veste. Vous pouvez la prendre ?', 'Merci d’avoir pensé à nous. Cette semaine, nous avons assez de vestes. Pour les sorties prévues, il nous manque surtout des gourdes.'],
      ['Que puis-je faire de la veste ?', 'La collecte de vêtements du centre social aura lieu le mois prochain. Je peux vous indiquer où vérifier la date et les articles acceptés.'],
      ['Et pour les gourdes ?', 'Nous acceptons les gourdes propres et en bon état jusqu’à samedi midi.'],
    ],
  },
  {
    id: 'constater-projet-concret', titre: 'Présenter une estimation devant le groupe de budget',
    situation: 'Vous défendez un projet de table de jeux. Expliquez d’où vient l’estimation, répondez à une question sur l’accès au parc et proposez de vérifier un coût avant une décision.',
    echanges: [
      ['Pourquoi avez-vous proposé un coût de 1 600 francs ?', 'C’est le prix approximatif de la table et de sa livraison. J’ai comparé deux devis avant de déposer l’idée.'],
      ['Est-ce que le coût de la pose est déjà connu ?', 'Non, j’aimerais que le service des parcs vérifie s’il faut préparer le sol. Le devis doit rester sous la limite prévue.'],
      ['Et l’accès pour les visiteurs ?', 'L’endroit est près de l’allée. Avant de retenir la place, nous pourrions vérifier qu’elle reste accessible en fauteuil.'],
    ],
  },
  {
    id: 'choisir-prise-image', titre: 'Convenir d’une photo d’atelier avec une participante',
    situation: 'Vous documentez un atelier. Une participante accepte de montrer son objet mais souhaite rester hors des photos. Reformulez son choix et convenez d’un cadre avant de prendre l’image.',
    echanges: [
      ['Je veux bien qu’on voie ma boîte, mais je ne veux pas être sur la photo.', 'D’accord, je prendrai la boîte seule sur la table. Est-ce que je peux aussi montrer l’intérieur sans te filmer en train de l’ouvrir ?'],
      ['Oui, je peux la préparer puis me retirer.', 'Parfait. Je vérifierai le cadre avec toi avant la prise, pour que ni ton visage ni tes mains n’apparaissent.'],
      ['À quoi servira la photo ?', 'À montrer les objets réalisés dans le compte rendu de l’atelier. Je peux te montrer la photo retenue avant la publication.'],
    ],
  },
]

const entretiens: readonly SocieteB1Entretien[] = [
  {
    id: 'choisir-personne-ou-objet', titre: 'Expliquer la différence entre élection et votation',
    consigne: 'Comparez une élection du comité de votre association et un vote sur le crédit d’un projet communal. Utilisez deux exemples et expliquez l’indice qui permet de les distinguer.',
    questions: [
      ['Qu’est-ce que les membres choisissent lors de l’élection ?', 'Ils choisissent des personnes qui prendront des responsabilités au comité. La liste du scrutin contient leurs noms.'],
      ['Sur quoi porte la votation de votre exemple ?', 'Elle porte sur l’acceptation ou le refus d’un crédit pour un projet. On répond à une question sur cet objet.'],
    ],
  },
  {
    id: 'lire-chiffres-scrutin', titre: 'Expliquer deux chiffres dans un résultat fictif',
    consigne: 'Une personne confond les voix en faveur d’un projet et la participation. Expliquez les deux chiffres en partant de 600 inscrits, 300 votants et 170 oui.',
    questions: [
      ['Que dit le chiffre de 170 ?', 'Il donne le nombre de voix en faveur du projet, parmi les personnes qui ont pris part au scrutin.'],
      ['Comment expliquer le taux de participation ?', 'Trois cents personnes sur six cents inscrites ont voté. La moitié des inscrits a participé, donc le taux est de 50 %.'],
    ],
  },
  {
    id: 'expliquer-deux-procedures', titre: 'Donner un exemple d’initiative et de référendum',
    consigne: 'Expliquez deux droits politiques au niveau fédéral à l’aide de textes fictifs. Dans un cas, un groupe veut modifier la Constitution. Dans l’autre, des personnes souhaitent qu’une loi adoptée soit soumise au vote.',
    questions: [
      ['Quelle démarche concerne la modification de la Constitution ?', 'Une initiative populaire fédérale. Dans notre exemple, elle propose d’ajouter un article au texte de la Constitution.'],
      ['Quelle démarche peut concerner une loi déjà adoptée ?', 'Un référendum facultatif peut permettre de soumettre cette loi au vote. Le texte dont on parle permet de distinguer les deux cas.'],
    ],
  },
  {
    id: 'consulter-regles-locales', titre: 'Indiquer où vérifier les conditions de vote',
    consigne: 'Une personne qui vient de déménager veut savoir quelles conditions s’appliquent pour la prochaine votation locale. Expliquez quelles informations demander et vers quel service se tourner.',
    questions: [
      ['Pouvez-vous lui donner une réponse sans connaître le lieu du scrutin ?', 'Il faut savoir de quel scrutin il s’agit et quelle autorité l’organise. Les conditions locales peuvent varier.'],
      ['Où lui conseiller de vérifier ?', 'Je lui conseillerais de consulter la communication officielle du canton ou de la commune et de contacter le bureau compétent, avec le nom et la date du scrutin.'],
    ],
  },
  {
    id: 'suivre-un-projet', titre: 'Expliquer ce que devient un avis après une consultation',
    consigne: 'Vous expliquez à une personne comment son avis peut être pris en compte dans un projet. Décrivez le dépôt de l’avis, le compte rendu puis l’annonce d’une décision.',
    questions: [
      ['Comment faire pour que votre avis puisse être lu ?', 'Je précise le lieu concerné, ma proposition et une raison. J’indique mon avis avant le délai annoncé, par le canal prévu.'],
      ['Que consultez-vous ensuite ?', 'Je regarde si le compte rendu résume la proposition. Je cherche ensuite le document de décision pour savoir quels travaux seront retenus.'],
    ],
  },
  {
    id: 'rendre-rencontre-incluante', titre: 'Choisir deux adaptations pour une séance ouverte',
    consigne: 'Une réunion se tient en soirée et le texte du projet est difficile à lire. Proposez deux adaptations qui faciliteront la participation et expliquez à qui elles seront utiles.',
    questions: [
      ['Quelle adaptation peut aider les parents ou les personnes qui travaillent le soir ?', 'Un moyen de transmettre une proposition à l’avance permet de participer même sans pouvoir venir à la réunion.'],
      ['Comment améliorer l’accès au texte ?', 'On peut publier une version en français facile avec des phrases courtes et un plan simple. On peut aussi proposer un temps pour préparer une question avant la séance.'],
    ],
  },
  {
    id: 'decrire-un-engagement', titre: 'Choisir un engagement bénévole réaliste',
    consigne: 'Vous avez deux heures par mois à offrir. Comparez un rôle ponctuel d’accueil à une responsabilité régulière d’organisation. Choisissez un engagement compatible et justifiez votre choix.',
    questions: [
      ['Que demande une responsabilité d’organisation régulière ?', 'Elle peut demander de préparer plusieurs séances et de répondre à l’équipe entre les rencontres. Il faut vérifier le temps prévu.'],
      ['Quelle activité vous conviendrait avec deux heures par mois ?', 'Je choisirais un accueil sur un créneau bien défini. Je pourrais prévenir à l’avance si ma disponibilité change et transmettre les informations à la personne suivante.'],
    ],
  },
]

export function participerOral(theme: string) {
  const scenarios = societeB1Oral('participer', theme, dialogues, entretiens)
  const source = tcfExerciseById('tcf-b1-po-avis-citoyen')
  if (source?.type_exercice === 'dialogue' && source.niveau === 'A2-B1') {
    scenarios.push({ ...source, id: 'societe-participer-po-tcf-b1-po-avis-citoyen', theme })
  }
  return scenarios
}
