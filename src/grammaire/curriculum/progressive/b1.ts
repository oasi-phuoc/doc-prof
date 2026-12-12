import { transformationBank, type Transformation } from './bank'

const actions = [
  ['Les techniciens', 'installent', 'installant', 'les micros', 'portent un badge orange', 'testent le son'],
  ['Les bénévoles', 'préparent', 'préparant', 'les enveloppes', 'travaillent au premier étage', 'vérifient les adresses'],
  ['Les élèves', 'travaillent', 'travaillant', 'sur le plan', 'ont une règle', 'posent des questions'],
  ['Les voisins', 'nettoient', 'nettoyant', 'le jardin', 'portent des gants', 'trient les déchets'],
  ['Les cyclistes', 'suivent', 'suivant', 'cet itinéraire', 'passent par le pont', 'restent attentifs aux panneaux'],
  ['Les secrétaires', 'répondent', 'répondant', 'au téléphone', 'travaillent dans le hall', 'notent les messages'],
  ['Les participants', 'lisent', 'lisant', 'le programme', 'restent près de l’entrée', 'choisissent un atelier'],
  ['Les visiteurs', 'attendent', 'attendant', 'dans la cour', 'ont déjà leur billet', 'regardent les affiches'],
  ['Les peintres', 'finissent', 'finissant', 'le décor', 'portent une blouse blanche', 'écoutent la radio'],
  ['Les serveurs', 'portent', 'portant', 'les plateaux', 'passent par la grande porte', 'font attention aux marches'],
  ['Les maçons', 'construisent', 'construisant', 'le mur', 'ont un casque rouge', 'parlent du chantier'],
  ['Les élèves', 'copient', 'copiant', 'la carte', 'utilisent une feuille quadrillée', 'vérifient les noms des villes'],
  ['Les employés', 'ouvrent', 'ouvrant', 'les cartons', 'portent des gants', 'contrôlent les livraisons'],
  ['Les jardiniers', 'coupent', 'coupant', 'les branches', 'utilisent une échelle', 'dégagent le chemin'],
  ['Les jeunes', 'font', 'faisant', 'la randonnée', 'emportent de l’eau', 'apprennent à lire une carte'],
  ['Les personnes', 'conduisent', 'conduisant', 'les minibus', 'ont leur permis', 'surveillent leur vitesse'],
  ['Les promeneurs', 'marchent', 'marchant', 'au bord du lac', 'peuvent voir des oiseaux', 'profitent du calme'],
  ['Les musiciens', 'jouent', 'jouant', 'dans la cour', 'ont rendez-vous à neuf heures', 'suivent le rythme de la batterie'],
  ['Les médiatrices', 'accueillent', 'accueillant', 'les familles', 'portent une écharpe rouge', 'distribuent les programmes'],
  ['Les clients', 'paient', 'payant', 'leur facture en ligne', 'reçoivent un reçu', 'vérifient le montant'],
  ['Les couturières', 'réparent', 'réparant', 'les vestes', 'utilisent du fil noir', 'échangent des conseils'],
  ['Les enfants', 'mangent', 'mangeant', 'sous le préau', 'ont apporté leur repas', 'discutent de la sortie'],
  ['Les adultes', 'prennent', 'prenant', 'le premier bus', 'arrivent avant neuf heures', 'regardent le plan de la ville'],
  ['Les élèves', 'écrivent', 'écrivant', 'la consigne au tableau', 'travaillent par deux', 'prononcent chaque mot'],
  ['Les guides', 'expliquent', 'expliquant', 'le parcours', 'portent un gilet bleu', 'montrent les arrêts sur le plan'],
] as const

const participle = transformationBank({
  subtheme: 'j3', topic: 'gram-action', slug: 'participe-present-gerondif', level: 'B1', book: 'A2-B1', pages: '158–159', file: 'b1',
  label: 'Distinguer le participe présent et le gérondif',
  objective: 'Remplacer une description avec qui par un participe présent et employer le gérondif pour deux actions qui se passent ensemble.',
}, 'Lisez la consigne sous chaque phrase.\nExemple\nLes élèves qui dessinent → les élèves dessinant.\nLes élèves discutent pendant qu’ils dessinent. → Les élèves discutent en dessinant.',
actions.flatMap(([subject, finite, participle, object, predicate, simultaneous]): Transformation[] => {
  const gender = /^(?:Les secrétaires|Les médiatrices|Les couturières)/u.test(subject) ? 'elles' : 'ils'
  return [
    [`${subject} qui ${finite} ${object} ${predicate}.`, `Remplacez « qui ${finite} » par le participe présent.`,
      `${subject} ${participle} ${object} ${predicate}.`,
      'Le participe présent sans « en » précise de quelles personnes on parle. Sa forme ne change pas au pluriel.'],
    [`${subject} ${simultaneous} pendant qu’${gender} ${finite} ${object}.`,
      `Gardez « ${subject} ${simultaneous} ». Écrivez la deuxième action au gérondif.`,
      `${subject} ${simultaneous} en ${participle} ${object}.`,
      'Les mêmes personnes font les deux actions en même temps. Le gérondif commence par « en ».'],
  ]
}))

const goals = [
  ["Maya programme un rappel", "rendre son dossier à temps", "son équipe", "rendre le dossier à temps", "rende le dossier à temps"],
  ["Sami sort le plan", "trouver le bon chemin", "ses amis", "trouver le bon chemin", "trouvent le bon chemin"],
  ["Lina ouvre les rideaux", "mieux voir les détails", "les élèves", "mieux voir les détails", "voient mieux les détails"],
  ["Amir réserve une table", "déjeuner au restaurant", "sa famille", "pouvoir déjeuner au restaurant", "puisse déjeuner au restaurant"],
  ["Mina allume le projecteur", "voir la présentation", "le public", "voir la présentation", "voie la présentation"],
  ["Zoé recopie les consignes", "bien les comprendre", "les nouveaux élèves", "comprendre les consignes", "comprennent les consignes"],
  ["Emma branche un casque", "écouter le message", "son amie", "pouvoir écouter le message", "puisse écouter le message"],
  ["Léon laisse la fenêtre ouverte", "avoir moins chaud", "les élèves", "avoir moins chaud", "aient moins chaud"],
  ["La classe installe une banderole", "indiquer le point de départ", "les coureurs", "savoir où partir", "sachent où partir"],
  ["Les bénévoles rangent les tables", "faire de la place pour danser", "les enfants", "avoir de la place pour danser", "aient de la place pour danser"],
  ["Malia partage le lien", "accéder aux photos plus tard", "ses collègues", "retrouver les photos plus tard", "retrouvent les photos plus tard"],
  ["Jules tient la porte ouverte", "passer avec son vélo", "sa voisine", "passer avec son vélo", "passe avec son vélo"],
  ["La bibliothécaire ouvre la petite salle", "préparer le coin lecture", "les enfants", "pouvoir lire au calme", "puissent lire au calme"],
  ["Louise allume la lampe du bureau", "lire sans fatigue", "son frère", "pouvoir lire sans fatigue", "puisse lire sans fatigue"],
  ["Marc pose une étiquette sur la caisse", "reconnaître son matériel", "les membres du club", "reconnaître le matériel", "reconnaissent le matériel"],
  ["Nora installe une marche", "atteindre l’étagère", "son fils", "atteindre l’étagère", "atteigne l’étagère"],
  ["La guide imprime des plans", "préparer le trajet", "les visiteurs", "pouvoir suivre le trajet", "puissent suivre le trajet"],
  ["L’équipe prévoit une répétition", "bien connaître les étapes du spectacle", "les nouveaux", "connaître les étapes du spectacle", "connaissent les étapes du spectacle"],
  ["Les employés déplacent l’armoire", "accéder aux prises", "le réparateur", "pouvoir accéder aux prises", "puisse accéder aux prises"],
  ["Léa range la cuisine", "préparer le repas plus facilement", "son père", "préparer le repas plus facilement", "prépare le repas plus facilement"],
  ["Mina réserve un coin calme", "faire son entretien en ligne", "ses collègues", "faire leur entretien en ligne", "fassent leur entretien en ligne"],
  ["Élias découpe le pain", "faire trois sandwichs", "les enfants", "faire leurs sandwichs", "fassent leurs sandwichs"],
  ["Maya met la clé dans la boîte", "retrouver la clé demain", "son remplaçant", "retrouver la clé demain", "retrouve la clé demain"],
  ["Les parents tendent une corde", "accrocher les dessins", "les enfants", "accrocher leurs dessins", "accrochent leurs dessins"],
  ["Anna laisse un numéro dans son message", "recevoir un rappel", "le médecin", "pouvoir la rappeler", "puisse la rappeler"],
] as const

const purpose = transformationBank({
  subtheme: 'k5', topic: 'gram-exprimer', slug: 'pour-et-pour-que', level: 'B1', book: 'A2-B1', pages: '248–249 et 252–253', file: 'b1',
  label: 'Exprimer un but avec pour ou pour que',
  objective: 'Employer pour et l’infinitif avec le même sujet, puis pour que et le subjonctif avec deux sujets.',
}, 'Reliez la situation et son but.\nExemples\nSami court pour attraper son bus.\nSami ouvre la porte pour que Lina puisse sortir.',
goals.flatMap(([main, same, subject, goal, action]): Transformation[] => {
  const conjunction = /^[aeiouyéèêà]/iu.test(subject) ? 'pour qu’' : 'pour que '
  return [
    [`${main}.\nBut pour la même personne ou le même groupe — ${same}.`,
      'Faites une seule phrase. Employez « pour » et l’infinitif.', `${main} pour ${same}.`,
      'La même personne ou le même groupe fait les deux actions. Utilisez « pour » avec l’infinitif.'],
    [`${main}.\nAutre personne ou groupe — ${subject}.\nBut — ${goal}.`,
      'Faites une seule phrase. Employez « pour que » et le subjonctif.', `${main} ${conjunction}${subject} ${action}.`,
      'Les deux actions ont des sujets différents. Après « pour que », le verbe est au subjonctif.'],
  ]
}))

export const progressiveB1 = [participle, purpose]
