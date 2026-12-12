import { completionBank, transformationBank, type Completion, type Transformation } from './bank'

const emphasis = [
  ['Lina', 'imprime', 'le programme'], ['les monitrices', 'préparent', 'la sortie', true],
  ['l’agent', 'vérifie', 'les billets', false, true], ['Amir', 'apporte', 'la trousse de secours'],
  ['Emma', 'range', 'la salle'], ['le gardien', 'ouvre', 'la grande porte'],
  ['les bénévoles', 'distribuent', 'les plans', true, true], ['Nora', 'dessine', 'le nouveau parcours'],
  ['Zoé', 'lave', 'les pinceaux', false, true], ['les enfants', 'choisissent', 'le jeu', true],
  ['Alex', 'achète', 'le pain'], ['Mina', 'complète', 'le formulaire'],
  ['l’équipe', 'contrôle', 'les horaires', false, true], ['Ilyas', 'retrouve', 'la clé'],
  ['Léa', 'réserve', 'la grande table'], ['le libraire', 'commande', 'ces romans', false, true],
  ['les voisines', 'arrosent', 'les fleurs', true, true], ['le cuisinier', 'prépare', 'la soupe du jour'],
  ['Anna', 'fait', 'le premier dessin'], ['l’enseignante', 'annonce', 'les résultats', false, true],
  ['Maya', 'signe', 'l’autorisation'], ['Élias', 'lit', 'le message'],
  ['les collègues', 'déplacent', 'les chaises', true, true], ['la responsable', 'compte', 'les places', false, true],
  ['Nina', 'prend', 'le bus de neuf heures'],
] as const

const focus = transformationBank({
  subtheme: 'i1', topic: 'gram-pronoms', slug: 'mise-en-relief', level: 'A2', book: 'A2-B1', pages: '142–143', file: 'a2-sentences',
  label: 'Mettre un mot en valeur avec c’est… qui ou c’est… que',
  objective: 'Mettre en valeur celui qui fait l’action ou ce que l’on fait, puis choisir qui ou que.',
}, 'Mettez en valeur les mots indiqués.\nCommencez par « C’est » ou « Ce sont ».\nExemple\nLéo joue le refrain. → C’est Léo qui joue le refrain. → C’est le refrain que Léo joue.',
emphasis.flatMap(([subject, verb, object, pluralSubject, pluralObject]): Transformation[] => {
  const prompt = `${subject[0]!.toUpperCase()}${subject.slice(1)} ${verb} ${object}.`
  const link = /^[aeiouyéèêà]/iu.test(subject) ? 'qu’' : 'que '
  return [
    [prompt, `Mettez en valeur « ${subject} ».`, `${pluralSubject ? 'Ce sont' : 'C’est'} ${subject} qui ${verb} ${object}.`,
      '« Qui » suit la personne ou le groupe qui fait l’action.'],
    [prompt + '\nChangez le début de la phrase.', `Mettez en valeur « ${object} ».`, `${pluralObject ? 'Ce sont' : 'C’est'} ${object} ${link}${subject} ${verb}.`,
      '« Que » suit ce que la personne choisit, prépare ou fait. Devant une voyelle, écrivez « qu’ ».'],
  ]
}))

const spokenMessages = [
  ['Lina', 'Je prends le bus demain.', 'qu’elle prend le bus demain', 'Le bus passe à six heures ?', 'si le bus passe à six heures'],
  ['Amir', 'Je prépare le café.', 'qu’il prépare le café', 'Où sont les tasses ?', 'où sont les tasses'],
  ['Nora', 'Je termine le dossier.', 'qu’elle termine le dossier', 'Quand ferme le bureau ?', 'quand le bureau ferme'],
  ['Léo', 'Je cherche la clé.', 'qu’il cherche la clé', 'Est-ce que la porte est ouverte ?', 'si la porte est ouverte'],
  ['Maya', 'Je travaille demain.', 'qu’elle travaille demain', 'À quelle heure commence la réunion ?', 'à quelle heure la réunion commence'],
  ['Sami', 'J’attends la livraison.', 'qu’il attend la livraison', 'Le colis est lourd ?', 'si le colis est lourd'],
  ['Mina', 'Je range les chaises.', 'qu’elle range les chaises', 'Où est l’armoire ?', 'où est l’armoire'],
  ['Théo', 'Je pars vendredi.', 'qu’il part vendredi', 'Comment va Zoé ?', 'comment Zoé va'],
  ['Zoé', 'Je lis la nouvelle affiche.', 'qu’elle lit la nouvelle affiche', 'Est-ce que le concert est gratuit ?', 'si le concert est gratuit'],
  ['Élias', 'Je peux déplacer le rendez-vous.', 'qu’il peut déplacer le rendez-vous', 'Le médecin est libre jeudi ?', 'si le médecin est libre jeudi'],
  ['Emma', 'J’ai un billet pour le musée.', 'qu’elle a un billet pour le musée', 'Quel bus va au musée ?', 'quel bus va au musée'],
  ['Malik', 'Je garde le numéro de la salle.', 'qu’il garde le numéro de la salle', 'Combien de places reste-t-il ?', 'combien de places il reste'],
  ['Jade', 'Je monte au troisième étage.', 'qu’elle monte au troisième étage', 'L’ascenseur fonctionne ?', 'si l’ascenseur fonctionne'],
  ['Nina', 'Je vends mon vélo.', 'qu’elle vend son vélo', 'Qu’est-ce que le client préfère ?', 'ce que le client préfère'],
  ['Marc', 'Je compte les participants.', 'qu’il compte les participants', 'Qui arrive en premier ?', 'qui arrive en premier'],
  ['Sarah', 'Je visite l’atelier aujourd’hui.', 'qu’elle visite l’atelier aujourd’hui', 'Qu’est-ce qui se passe dans le hall ?', 'ce qui se passe dans le hall'],
  ['Ilyas', 'J’apporte mon sac de sport.', 'qu’il apporte son sac de sport', 'Le cours a lieu dehors ?', 'si le cours a lieu dehors'],
  ['Dina', 'Je montre ma carte à l’entrée.', 'qu’elle montre sa carte à l’entrée', 'Où les élèves attendent-ils ?', 'où les élèves attendent'],
  ['Hugo', 'Je suis au marché.', 'qu’il est au marché', 'Quels fruits sont en promotion ?', 'quels fruits sont en promotion'],
  ['Manon', 'Je prête ma règle à Jade.', 'qu’elle prête sa règle à Jade', 'Qu’est-ce que Jade dessine ?', 'ce que Jade dessine'],
  ['Luc', 'Je réserve deux places.', 'qu’il réserve deux places', 'Est-ce qu’il reste des places au premier rang ?', 's’il reste des places au premier rang'],
  ['Léa', 'Je marche jusqu’à la gare.', 'qu’elle marche jusqu’à la gare', 'Pourquoi le train est-il en retard ?', 'pourquoi le train est en retard'],
  ['Noé', 'Je ferme la fenêtre.', 'qu’il ferme la fenêtre', 'Est-ce qu’il fait froid dehors ?', 's’il fait froid dehors'],
  ['Anna', 'Je note l’heure du départ.', 'qu’elle note l’heure du départ', 'D’où part la navette ?', 'd’où part la navette'],
  ['Jules', 'J’aide mon voisin.', 'qu’il aide son voisin', 'Qu’est-ce que son frère répare ?', 'ce que son frère répare'],
] as const

const reportedSpeech = transformationBank({
  subtheme: 'j7', topic: 'gram-faits', slug: 'discours-rapporte-present', level: 'A2', book: 'A2-B1', pages: '156–157', file: 'a2-sentences',
  label: 'Rapporter une parole ou une question au présent',
  objective: 'Rapporter au présent une information avec que ou une question avec si, ce que, ce qui et les mots interrogatifs.',
}, 'Rapportez ce que la personne dit ou demande.\nCommencez avec les mots indiqués.\nExemple\nLina demande : « Tu viens ? » → Lina demande si tu viens.',
spokenMessages.flatMap(([person, words, report, question, indirect]): Transformation[] => [
  [`${person} dit : « ${words} »`, `Commencez par « ${person} dit que » ou « ${person} dit qu’ ».`, `${person} dit ${report}.`,
    'Après « dit », employez « que » ou « qu’ ». Adaptez les pronoms à la personne dont vous parlez.'],
  [`${person} demande : « ${question} »`, `Commencez par « ${person} demande ».`, `${person} demande ${indirect}.`,
    /^(si |s’)/u.test(indirect) ? 'Pour une question qui attend oui ou non, employez « si » ou « s’ ».'
      : 'Gardez le mot qui introduit la question. « Qu’est-ce que » devient « ce que » et « qu’est-ce qui » devient « ce qui ».'],
]))

const stages = [
  ['Le train', 'partir', 'de la gare', false],
  ['Mina', 'imprimer', 'un plan', false],
  ['Les élèves', 'entrer', 'dans la salle', true],
  ['Le gardien', 'ouvrir', 'le portail', false],
  ['Les techniciennes', 'régler', 'les micros', true],
  ['Nora', 'servir', 'la soupe', false],
  ['Les clients', 'payer', 'à la caisse', true],
  ['Amir', 'prendre', 'le bus', false],
  ['Les bénévoles', 'ranger', 'la salle', true],
  ['L’orchestre', 'jouer', 'le premier morceau', false],
  ['Maya', 'allumer', 'le projecteur', false],
  ['Les amis', 'monter', 'dans le train', true],
  ['La secrétaire', 'appeler', 'un candidat', false],
  ['Les enfants', 'traverser', 'la rue', true],
  ['Le sportif', 'boire', 'un verre d’eau', false],
  ['Lina', 'enlever', 'son manteau', false],
  ['Les ouvriers', 'installer', 'les barrières', true],
] as const

const phaseOfAction = completionBank({
  subtheme: 'j1', topic: 'gram-action', slug: 'phases-action', level: 'A2', book: 'A2-B1', pages: '222–223', file: 'a2-sentences',
  label: 'Dire si une action va commencer, se fait ou vient de finir',
  objective: 'Choisir entre être sur le point de, être en train de et venir de selon le moment de l’action.',
}, 'Lisez l’indice.\nRepérez quand l’action se passe.\nExemple\nLa porte ouvre dans un instant. Le gardien est sur le point d’ouvrir la porte.',
stages.flatMap(([subject, verb, rest, plural]): Completion[] => {
  const de = /^[aeiouyéèêà]/iu.test(verb) ? 'd’' : 'de '
  const be = plural ? 'sont' : 'est'
  const come = plural ? 'viennent' : 'vient'
  const expressions = [`${be} sur le point ${de}${verb}`, `${be} en train ${de}${verb}`, `${come} ${de}${verb}`] as const
  return [
    [`Ça commence dans un instant.\n${subject} ___ ${rest}.`, expressions[0], '« Sur le point de » indique que l’action va commencer tout de suite.', [expressions[1], expressions[2]]],
    [`L’action a commencé. Elle continue maintenant.\n${subject} ___ ${rest}.`, expressions[1], '« En train de » indique une action en cours.', [expressions[0], expressions[2]]],
    [`L’action est finie depuis quelques secondes.\n${subject} ___ ${rest}.`, expressions[2], '« Venir de » indique que l’action s’est terminée tout récemment.', [expressions[0], expressions[1]]],
  ]
}))

export const progressiveA2Sentences = [focus, reportedSpeech, phaseOfAction]
