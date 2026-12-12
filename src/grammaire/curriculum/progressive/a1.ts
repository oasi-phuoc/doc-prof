import { completionBank, transformationBank, type Completion, type Transformation } from './bank'

const pluralNouns = [
  ['une gourde', 'des gourdes', 'Ajoutez un s au nom.', 'theorie/detourees/remplir-une-gourde'],
  ['un cahier', 'des cahiers', 'Ajoutez un s au nom.', 'theorie/rendre-des-cahiers'],
  ['une tasse', 'des tasses', 'Ajoutez un s au nom.', 'theorie/prendre-la-tasse-bleue'],
  ['un sac', 'des sacs', 'Ajoutez un s au nom.', 'theorie/montrer-un-sac-au-comptoir'],
  ['une clé', 'des clés', 'Ajoutez un s au nom.', 'theorie/placer-la-cle-dans-la-boite'],
  ['un citron', 'des citrons', 'Ajoutez un s au nom.', 'theorie/demander-un-citron-au-marche'],
  ['une étagère', 'des étagères', 'Ajoutez un s au nom.'],
  ['une serviette', 'des serviettes', 'Ajoutez un s au nom.'],
  ['un billet', 'des billets', 'Ajoutez un s au nom.'],
  ['une enveloppe', 'des enveloppes', 'Ajoutez un s au nom.'],
  ['une affiche', 'des affiches', 'Ajoutez un s au nom.'],
  ['un tablier', 'des tabliers', 'Ajoutez un s au nom.'],
  ['un tapis', 'des tapis', 'Le nom finit déjà par s. Il garde la même forme.'],
  ['un nez', 'des nez', 'Le nom finit déjà par z. Il garde la même forme.'],
  ['une voix', 'des voix', 'Le nom finit déjà par x. Il garde la même forme.'],
  ['un repas', 'des repas', 'Le nom finit déjà par s. Il garde la même forme.'],
  ['un autobus', 'des autobus', 'Le nom finit déjà par s. Il garde la même forme.'],
  ['un pinceau', 'des pinceaux', 'Ajoutez un x à « pinceau ».'],
  ['un rouleau', 'des rouleaux', 'Ajoutez un x à « rouleau ».'],
  ['un seau', 'des seaux', 'Ajoutez un x à « seau ».'],
  ['un jeu', 'des jeux', 'Le pluriel de « jeu » s’écrit avec un x.'],
  ['un animal', 'des animaux', 'Dans « animal », al devient aux.'],
  ['un cheval', 'des chevaux', 'Dans « cheval », al devient aux.'],
  ['un festival', 'des festivals', '« Festival » prend un s. Il garde la fin al.'],
  ['un pneu', 'des pneus', '« Pneu » prend un s au pluriel.'],
] as const

const plural = transformationBank({
  subtheme: 'g1', topic: 'gram-aliments', slug: 'pluriel-noms', level: 'A1', book: 'A1', pages: '34–35', file: 'a1',
  label: 'Écrire les noms au singulier et au pluriel',
  objective: 'Changer le nombre du nom et de son article. Repérer les pluriels en s, en x et les noms qui ne changent pas.',
}, 'Regardez si vous devez écrire un seul nom ou plusieurs.\nÉcrivez l’article et le nom.\nExemple\nUn ballon → des ballons.',
pluralNouns.flatMap(([single, multiple, rule, image]): Transformation[] => [
  [single, 'Écrivez ce groupe de mots au pluriel.', multiple, `Au pluriel, écrivez « des ». ${rule}`, image],
  [multiple, 'Écrivez ce groupe de mots au singulier.', single, `Pour une seule personne ou chose, écrivez « ${single} ».`],
]))

const ranks = [
  'premier', 'deuxième', 'troisième', 'quatrième', 'cinquième', 'sixième', 'septième',
  'huitième', 'neuvième', 'dixième', 'onzième', 'douzième', 'treizième', 'quatorzième',
  'quinzième', 'seizième', 'dix-septième', 'dix-huitième', 'dix-neuvième', 'vingtième',
  'vingt et unième', 'vingt-deuxième', 'vingt-troisième', 'vingt-quatrième', 'vingt-cinquième',
] as const

const ordinals = completionBank({
  subtheme: 'e5', topic: 'gram-temps', slug: 'nombres-ordinaux', level: 'A1', book: 'A1', pages: '74–75', file: 'a1',
  label: 'Lire un rang et l’écrire en lettres',
  objective: 'Distinguer un nombre qui compte et un nombre qui indique une place.',
}, 'Repérez la place indiquée en chiffres.\nCherchez le mot qui donne cette place.\nExemple\n3e place → troisième place.',
ranks.flatMap((answer, index): Completion[] => {
  const rank = index + 1
  const neighbours: [string, string] = [ranks[index === 0 ? 1 : index - 1]!, ranks[(index + 2) % ranks.length]!]
  return [
    [`Étage indiqué sur le plan — ${rank === 1 ? '1er' : `${rank}e`}\nLe logement est au ___ étage.`,
      answer, `Pour l’étage ${rank}, dites « ${answer} étage ».`, neighbours],
    [`Rang de l’équipe — ${rank === 1 ? '1re' : `${rank}e`}\nL’équipe arrive à la ___ place.`,
      rank === 1 ? 'première' : answer, rank === 1 ? 'Avec « place », dites « première ».' : `Pour le rang ${rank}, dites « ${answer} place ».`,
      rank === 1 ? ['deuxième', 'troisième'] : neighbours.map(rank => rank === 'premier' ? 'première' : rank) as [string, string]],
  ]
}))

const possessions = [
  ['un carnet', 'de carnet', 'le carnet de Lina'], ['une gourde', 'de gourde', 'la gourde du club'],
  ['des billets', 'de billets', 'les billets du spectacle'], ['un parapluie', 'de parapluie', 'le parapluie de Sami'],
  ['une écharpe', 'd’écharpe', 'l’écharpe bleue'], ['un casque', 'de casque', 'le casque de vélo de Nora'],
  ['des crayons', 'de crayons', 'les crayons de couleur du cours'], ['une clé', 'de clé', 'la clé du garage'],
  ['un badge', 'de badge', 'le badge de la bibliothèque'], ['des gants', 'de gants', 'les gants de jardinage'],
  ['une boîte', 'de boîte', 'la boîte du jeu'], ['une idée', 'd’idée', 'l’idée de Milou'],
  ['des adresses', 'd’adresses', 'les adresses des ateliers'], ['une imprimante', 'd’imprimante', 'l’imprimante du bureau'],
  ['du fromage', 'de fromage', 'le fromage de la recette'], ['de la confiture', 'de confiture', 'la confiture de ma tante'],
  ['de l’eau', 'd’eau', 'l’eau du robinet'], ['du poivre', 'de poivre', 'le poivre du cuisinier'],
  ['de la farine', 'de farine', 'la farine du boulanger'], ['du jus', 'de jus', 'le jus de la cantine'],
  ['une feuille', 'de feuille', 'la feuille d’inscription'], ['un écran', 'd’écran', 'l’écran de la salle'],
  ['des affiches', 'd’affiches', 'les affiches du concert'], ['un abonnement', 'd’abonnement', 'l’abonnement au journal'],
  ['un appareil photo', 'd’appareil photo', 'l’appareil photo de la classe'],
] as const

const negativeArticles = transformationBank({
  subtheme: 'g2', topic: 'gram-aliments', slug: 'articles-negation', level: 'A1', book: 'A1', pages: '52–53 et 80–81', file: 'a1',
  label: 'Choisir entre pas de et pas le, la, l’ ou les',
  objective: 'Mettre une phrase avec avoir à la forme négative et choisir l’article selon le sens.',
}, 'Réécrivez la phrase avec « n’ai pas ».\nExemple\nJ’ai un feutre → Je n’ai pas de feutre.', possessions.flatMap(([general, absent, precise]): Transformation[] => [
  [`J’ai ${general}.`, 'Dites que vous n’en avez pas du tout.', `Je n’ai pas ${absent}.`,
    `Pour dire qu’il n’y en a pas du tout, écrivez « pas ${absent} ».`],
  [`J’ai ${precise}.`, 'Dites que vous n’avez pas cette chose précise.', `Je n’ai pas ${precise}.`,
    `On parle d’une chose précise. Gardez l’article dans « ${precise} ».`],
]))

const completedActions = [
  ['je', 'ai', 'rangé la table'], ['tu', 'as', 'fermé la fenêtre'], ['il', 'a', 'préparé le repas'],
  ['elle', 'a', 'lavé les verres'], ['nous', 'avons', 'terminé le travail'], ['vous', 'avez', 'pris le train'],
  ['ils', 'ont', 'ouvert la salle'], ['elles', 'ont', 'lu le message'], ['Sami', 'a', 'écrit son nom'],
  ['Nora', 'a', 'envoyé la lettre'], ['Les élèves', 'ont', 'rendu les livres'], ['Lina', 'a', 'fait les exercices'],
  ['Le facteur', 'a', 'déposé le colis'], ['Ma voisine', 'a', 'arrosé les plantes'], ['Les bénévoles', 'ont', 'servi le repas'],
  ['je', 'suis', 'rentré à midi'], ['tu', 'es', 'entrée dans la salle'], ['il', 'est', 'parti à pied'],
  ['elle', 'est', 'descendue au rez-de-chaussée'], ['nous', 'sommes', 'montés au deuxième étage'],
  ['vous', 'êtes', 'revenues lundi'], ['ils', 'sont', 'arrivés à temps'], ['elles', 'sont', 'sorties du bus'],
  ['Amir', 'est', 'resté à la bibliothèque'], ['Mina', 'est', 'allée à la piscine'],
] as const

const alternativeActions = [
  'découpé le papier', 'pris le bus', 'réparé la chaise', 'coupé le pain', 'regardé la vidéo',
  'rendu les clés', 'nettoyé le bureau', 'reçu une invitation', 'oublié son cahier', 'acheté les billets',
  'préparé les affiches', 'vérifié la date', 'sonné trois fois', 'fermé la porte', 'apporté des chaises',
  'sorti avant huit heures', 'retournée à la maison', 'monté dans le bus', 'revenue après le cours',
  'passés par le hall', 'parties en avance', 'restés dans la salle', 'allées au marché',
  'arrivé à la gare', 'entrée dans le magasin',
] as const

const pastQuestionsAndNegation = transformationBank({
  subtheme: 'pc-idee', topic: 'gram-passe', slug: 'questions-negation', level: 'A1', book: 'A1', pages: '134–135', file: 'a1',
  label: 'Poser une question ou dire non au passé composé',
  objective: 'Utiliser est-ce que et placer ne… pas autour de l’auxiliaire être ou avoir.',
}, 'Lisez la phrase.\nSuivez la consigne sous la phrase.\nExemple\nTu as sonné → Est-ce que tu as sonné ? → Tu n’as pas sonné.',
completedActions.flatMap(([subject, auxiliary, rest], index): Transformation[] => {
  const capital = subject[0]!.toUpperCase() + subject.slice(1)
  const affirmative = subject === 'je' && auxiliary === 'ai' ? 'j’ai' : `${subject} ${auxiliary}`
  const prompt = `${affirmative[0]!.toUpperCase()}${affirmative.slice(1)} ${rest}.`
  const questionStart = /^([aeiouéèêà]|ils$|elles$)/iu.test(subject) ? 'Est-ce qu’' : 'Est-ce que '
  const lowerArticle = subject.replace(/^(Ma|Mon|Mes|Le|La|Les) /u, value => value.toLowerCase())
  const negation = /^[aeiouéèêà]/iu.test(auxiliary) ? 'n’' : 'ne '
  const otherAction = alternativeActions[index]!
  return [
    [prompt, 'Transformez la phrase en question avec « est-ce que ».', `${questionStart}${affirmative.replace(subject, lowerArticle)} ${rest} ?`,
      'Ajoutez « est-ce que » devant la phrase. Devant une voyelle, « que » devient « qu’ ».'],
    [`${prompt.slice(0, -(rest.length + 1))}${otherAction}.`,
      'Mettez la phrase à la forme négative avec « ne… pas ».', `${capital} ${negation}${auxiliary} pas ${otherAction}.`,
      `Placez « ${negation.trim()} » avant « ${auxiliary} » et « pas » juste après.`],
  ]
}))

const opinions = [
  ['Le billet', 'Il', 'cher', 'cher', 'Le billet coûte 65 francs.'],
  ['La soupe', 'Elle', 'bonne', 'bon', 'Vous goûtez la soupe.'],
  ['La montée', 'Elle', 'difficile', 'difficile', 'Vous montez un chemin très raide.'],
  ['Le trajet', 'Il', 'long', 'long', 'Le trajet dure plus de trois heures.'],
  ['La fête', 'Elle', 'amusante', 'amusant', 'Vous jouez avec des amis à la fête.'],
  ['Le jardin', 'Il', 'agréable', 'agréable', 'Vous passez un bon moment dans le jardin.'],
  ['La salle', 'Elle', 'lumineuse', 'lumineux', 'Le soleil entre dans la salle.'],
  ['Le spectacle', 'Il', 'drôle', 'drôle', 'Le spectacle fait rire toute la classe.'],
  ['La tâche', 'Elle', 'simple', 'simple', 'Vous comprenez vite comment ranger le matériel.'],
  ['La musique', 'Elle', 'reposante', 'reposant', 'Vous écoutez de la musique pour vous détendre.'],
  ['La route', 'Elle', 'dangereuse', 'dangereux', 'La route est glissante.'],
  ['Le vestiaire', 'Il', 'propre', 'propre', 'Vous entrez après le nettoyage du vestiaire.'],
  ['La pièce', 'Elle', 'froide', 'froid', 'Il fait neuf degrés dans la pièce.'],
  ['Le documentaire', 'Il', 'intéressant', 'intéressant', 'Le film vous apprend à reconnaître trois oiseaux.'],
  ['La balade', 'Elle', 'fatigante', 'fatigant', 'Vous marchez pendant cinq heures.'],
  ['La trousse', 'Elle', 'pratique', 'pratique', 'Tous vos crayons entrent dans la trousse.'],
  ['Le couloir', 'Il', 'bruyant', 'bruyant', 'Tout le monde parle en même temps dans le couloir.'],
  ['La rue', 'Elle', 'tranquille', 'tranquille', 'Vous vous promenez dans une rue sans circulation.'],
  ['Le paquet', 'Il', 'lourd', 'lourd', 'Vous soulevez un paquet de vingt kilos.'],
  ['La nappe', 'Elle', 'sèche', 'sec', 'La nappe a fini de sécher.'],
  ['Le jeu', 'Il', 'rapide', 'rapide', 'La partie dure seulement deux minutes.'],
  ['La salle d’attente', 'Elle', 'pleine', 'plein', 'Toutes les chaises de la salle sont occupées.'],
  ['La maison', 'Elle', 'jolie', 'joli', 'Vous aimez les couleurs de la maison.'],
  ['Le chemin', 'Il', 'étroit', 'étroit', 'Une seule personne peut passer sur le chemin.'],
  ['La boisson', 'Elle', 'sucrée', 'sucré', 'Vous goûtez une boisson avec beaucoup de sucre.'],
] as const

const comments = transformationBank({
  subtheme: 'f5', topic: 'gram-decrire', slug: 'commentaire-adjectif', level: 'A1', book: 'A1', pages: '66–69', file: 'a1',
  label: 'Donner un avis avec c’est ou décrire avec il est et elle est',
  objective: 'Employer un adjectif au masculin dans un commentaire général et l’accorder quand un pronom reprend un nom.',
}, 'Lisez la situation.\nÉcrivez la phrase demandée.\nExemple\nLa promenade est agréable. → Elle est agréable. → C’est agréable.',
opinions.flatMap(([noun, pronoun, adjective, general, context]): Transformation[] => [
  [`${context}\nMot proposé — ${general}`, 'Donnez votre avis. Commencez par « C’est ».', `C’est ${general}.`,
    'Dans un avis général avec « c’est », l’adjectif reste au masculin singulier.'],
  [`${noun} est ${adjective}.`, `Remplacez « ${noun} » par « ${pronoun} ».`, `${pronoun} est ${adjective}.`,
    `« ${pronoun} » reprend « ${noun} ». Gardez l’accord de l’adjectif.`],
]))

export const progressiveA1 = [plural, ordinals, negativeArticles, pastQuestionsAndNegation, comments]
