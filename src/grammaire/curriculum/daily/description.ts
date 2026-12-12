import { illustratedReading, type Document } from './bank'

const objects = [
  ['La collection de sacs', 'theorie/trois-sacs-trois-poids', 'sac', 'sacs', 'léger', 'légers', 'lourd', 'lourds', 'masculin'],
  ['Les valises', 'theorie/trois-valises-trois-prix', 'valise', 'valises', 'petite', 'petites', 'grande', 'grandes', 'féminin'],
  ['Les salles', 'theorie/observer-une-salle-de-cours-claire', 'salle', 'salles', 'claire', 'claires', 'sombre', 'sombres', 'féminin'],
  ['Les livres', 'theorie/comparer-deux-piles-de-livres', 'livre', 'livres', 'épais', 'épais', 'mince', 'minces', 'masculin'],
  ['Les pommes', 'theorie/prendre-quelques-pommes', 'pomme', 'pommes', 'verte', 'vertes', 'rouge', 'rouges', 'féminin'],
  ['Les citrons', 'theorie/demander-un-citron-au-marche', 'citron', 'citrons', 'jaune', 'jaunes', 'vert', 'verts', 'masculin'],
  ['Les tasses', 'theorie/prendre-la-tasse-bleue', 'tasse', 'tasses', 'bleue', 'bleues', 'blanche', 'blanches', 'féminin'],
  ['Les cahiers', 'theorie/rendre-des-cahiers', 'cahier', 'cahiers', 'neuf', 'neufs', 'usé', 'usés', 'masculin'],
  ['Les billets', 'theorie/montrer-son-billet-au-controleur', 'billet', 'billets', 'blanc', 'blancs', 'jaune', 'jaunes', 'masculin'],
  ['Les clés', 'theorie/montrer-sa-cle-aux-objets-trouves', 'clé', 'clés', 'petite', 'petites', 'grande', 'grandes', 'féminin'],
] as const

const exclamation = illustratedReading({
  topic: 'gram-exclamation', subtheme: 'c4', level: 'A1', title: 'Réagir avec quel ou comme',
  objective: 'Mettre « quel » au bon genre et nombre ou commencer par « comme ».',
  reference: 'Prolongement original des transformations sur « quel » dans La grammaire au quotidien A1, fiche 7, et A2, fiche 23.',
}, objects.flatMap(([title, image, noun, plural, adj, , , pluralOpposite, gender]): Document[] => {
  const feminine = gender === 'féminin'
  const singularArticle = feminine ? 'Cette' : 'Ce'
  const singular = `${singularArticle} ${noun} est ${adj}.`
  const many = `Ces ${plural} sont ${pluralOpposite}.`
  const which = feminine ? 'Quelle' : 'Quel'
  const manyWhich = feminine ? 'Quelles' : 'Quels'
  return [
    [title, image, `${singular}\nLa personne est surprise.`,
      ['Quel signe place-t-on à la fin d’une exclamation ?', '!', singular, 'Le point d’exclamation marque la réaction.', '?', '.'],
      [`Complétez « … ${noun} ! »`, which, noun, '« Quel » s’accorde avec le nom.', feminine ? 'Quel' : 'Quelle', manyWhich],
      ['Réécrivez l’observation en commençant par « Comme ».', `Comme ${singularArticle.toLowerCase()} ${noun} est ${adj} !`, singular,
        'Une exclamation avec « comme » garde le sujet et le verbe.']],
    [title, image, `${many}\nLa personne est étonnée.`,
      [`Complétez « … ${plural} ! »`, manyWhich, plural, 'Le nom au pluriel demande « quels » ou « quelles ».', feminine ? 'Quels' : 'Quelles', which],
      ['Écrivez l’adjectif de la remarque.', pluralOpposite, many, 'L’adjectif indique une caractéristique.'],
      ['Réécrivez la remarque en commençant par « Comme ».', `Comme ces ${plural} sont ${pluralOpposite} !`, many, 'Le groupe sujet et le verbe restent au pluriel.']],
  ]
}))

const adjectives = illustratedReading({
  topic: 'gram-decrire', subtheme: 'f7', level: 'A2', title: 'Accorder l’adjectif dans un inventaire',
  objective: 'Faire l’accord entre le groupe nominal et l’adjectif. Employer tout, toute, tous et toutes.',
  reference: 'La grammaire au quotidien A1, fiches 26–27 et A2, fiches 11–13 (p. 54–66). Inventaires originaux.',
}, objects.flatMap(([title, image, noun, plural, adj, pluralAdj, opposite, pluralOpposite, gender]): Document[] => {
  const feminine = gender === 'féminin'
  const article = feminine ? 'La' : 'Le'
  const all = feminine ? 'Toutes' : 'Tous'
  const single = `${article} ${noun} est ${adj}.`
  const several = `Les ${plural} sont ${pluralOpposite}.`
  return [
    [title, image, `Je fais l’inventaire.\n${single}`,
      [`Le mot « ${noun} » est de quel genre ?`, gender, single, `L’article « ${article.toLowerCase()} » aide à reconnaître le genre.`, feminine ? 'masculin' : 'féminin'],
      ['Recopiez l’adjectif.', adj, single, 'L’adjectif décrit l’objet.'],
      ['Réécrivez la phrase au pluriel. Commencez par « Les ».', `Les ${plural} sont ${pluralAdj}.`, single, 'Le nom, le verbe et l’adjectif s’accordent au pluriel.']],
    [title, image, `Je regarde les objets ensemble.\n${several}`,
      [`Complétez « … les ${plural} ». Utilisez « tous » ou « toutes ».`, all, several, 'Le mot s’accorde avec le nom au pluriel.', feminine ? 'Tous' : 'Toutes'],
      ['Dites la même chose pour un seul objet. Commencez par « Le » ou « La ».', `${article} ${noun} est ${opposite}.`, several, 'Au singulier, le verbe est « est ». Vérifiez aussi le nom et l’adjectif.'],
      ['Écrivez la phrase du document en disant que cela concerne tous les objets.', `${all} les ${plural} sont ${pluralOpposite}.`, several,
        'Gardez les accords du groupe au pluriel.']],
  ]
}))

const advice = [
  ['Après le travail', 'theorie/conseiller-a-un-collegue-de-se-reposer', 'Je suis fatigué.', 'te reposer', 'faire une courte pause', 'vous reposer'],
  ['À l’arrêt', 'theorie/attendre-sous-labri-de-bus', 'J’attends sous la pluie.', 'te mettre sous l’abri', 'attendre sous l’abri', 'vous mettre sous l’abri'],
  ['Les clés', 'theorie/montrer-sa-cle-aux-objets-trouves', 'J’ai perdu mes clés.', 'rappeler l’accueil', 'demander aux objets trouvés', 'rappeler l’accueil'],
  ['Pour partir', 'theorie/consulter-son-agenda-avant-de-partir', 'J’oublie l’heure du rendez-vous.', 'noter l’heure dans ton agenda', 'mettre un rappel', 'noter l’heure dans votre agenda'],
  ['À la gare', 'theorie/attendre-seule-devant-la-gare', 'Mon train a du retard.', 'regarder les annonces', 'vérifier le prochain départ', 'regarder les annonces'],
  ['Le vélo', 'theorie/laver-le-velo', 'Mon vélo est plein de boue.', 'nettoyer ton vélo', 'rincer les roues', 'nettoyer votre vélo'],
  ['Le marché', 'theorie/peser-les-pommes-au-marche', 'Je veux des fruits pour une tarte.', 'choisir des pommes fermes', 'demander au vendeur', 'choisir des pommes fermes'],
  ['La classe', 'theorie/ranger-ses-cahiers-en-fin-de-cours', 'Je retrouve mal mes notes.', 'classer tes cahiers', 'mettre des étiquettes', 'classer vos cahiers'],
  ['Avant le repas', 'theorie/preparer-le-repas-de-ce-soir', 'Je ne connais pas cette recette.', 'lire les étapes', 'préparer les ingrédients', 'lire les étapes'],
  ['Après la marche', 'theorie/detourees/remplir-une-gourde', 'J’ai soif après la marche.', 'remplir ta gourde', 'boire un verre d’eau', 'remplir votre gourde'],
] as const

const advising = illustratedReading({
  topic: 'gram-conseiller', subtheme: 'f10', level: 'A2', title: 'Répondre à un problème avec un conseil',
  objective: 'Donner un conseil avec « devoir » ou suggérer une possibilité avec « pouvoir ».',
  reference: 'La grammaire au quotidien A2, fiche 26 (p. 117–120). Dialogues originaux.',
}, advice.flatMap(([title, image, issue, action, option, formal]): Document[] => {
  const tip = `— Tu devrais ${action}.`
  const choice = `— Vous pourriez ${option}.`
  return [
    [title, image, `— ${issue}\n${tip}`,
      ['Le deuxième message donne quoi ?', 'Un conseil', tip, 'Le conditionnel « tu devrais » permet de conseiller.', 'Un ordre', 'Une salutation'],
      ['Recopiez le groupe de mots après « devrais ».', action, action, 'Le groupe commence par un infinitif.'],
      ['Donnez le même conseil en commençant par « Vous devriez ».', `Vous devriez ${formal}.`, tip, 'Adaptez le verbe et les pronoms à « vous ».']],
    [title, image, `— ${issue}\n${choice}`,
      ['Quels mots introduisent la suggestion ?', 'Vous pourriez', choice, 'Le conditionnel « pourriez » présente une possibilité.', 'Vous devez', 'Vous pouvez'],
      ['Que propose la personne ? Recopiez les mots après « pourriez ».', option, option, 'L’infinitif indique l’action suggérée.'],
      ['Donnez la même suggestion à un ami. Commencez par « Tu pourrais ».', `Tu pourrais ${option}.`, choice, 'On emploie « pourrais » avec « tu ».']],
  ]
}))

const foods = [
  ['À table', 'theorie/verser-de-la-soupe-dans-un-bol', 'la soupe', 'de la soupe', 'de soupe', 'le goût de la soupe'],
  ['La boulangerie', 'theorie/couper-une-tranche-de-pain', 'le pain', 'du pain', 'de pain', 'le goût du pain'],
  ['Les courses', 'theorie/prendre-quelques-pommes', 'les pommes', 'des pommes', 'de pommes', 'le goût des pommes'],
  ['Le citron', 'theorie/demander-un-citron-au-marche', 'le citron', 'du citron', 'de citron', 'le goût du citron'],
  ['La pause', 'theorie/detourees/demander-un-verre-deau', 'l’eau', 'de l’eau', 'd’eau', 'le goût de l’eau'],
  ['À la cuisine', 'theorie/commencer-a-preparer-le-repas', 'le riz', 'du riz', 'de riz', 'le goût du riz'],
  ['Le déjeuner', 'theorie/preparer-le-repas-de-ce-soir', 'la salade', 'de la salade', 'de salade', 'le goût de la salade'],
  ['Le pique-nique', 'theorie/porter-le-pain-sur-la-terrasse', 'le fromage', 'du fromage', 'de fromage', 'le goût du fromage'],
  ['Le marché', 'theorie/arriver-au-marche', 'les fraises', 'des fraises', 'de fraises', 'le goût des fraises'],
  ['Le petit déjeuner', 'theorie/manger-une-tranche-de-pain', 'la confiture', 'de la confiture', 'de confiture', 'le goût de la confiture'],
] as const

const partitives = illustratedReading({
  topic: 'gram-aliments', subtheme: 'g6', level: 'A2', title: 'Distinguer quantité et article contracté au repas',
  objective: 'Reconnaître une quantité et distinguer une forme identique introduite par « de ».',
  reference: 'La grammaire au quotidien A1, fiches 37–38 et A2, fiches 33–34. Situations originales.',
}, foods.flatMap(([title, image, food, use, none, taste]): Document[] => {
  const quantity = `Je prends ${use}.`
  const description = `Je reconnais ${taste}.`
  const negative = `Je ne prends pas ${none}.`
  const from = taste.slice('le goût '.length)
  return [
    [title, image, `${quantity}\n${description}`,
      [`Repérez « ${use} » dans la première phrase. Quel est son rôle ?`, 'Indiquer une quantité sans la préciser', quantity, 'Cette phrase dit ce que la personne prend.', 'Dire d’où vient le goût'],
      [`Repérez « ${from} » dans la deuxième phrase. Quel est son rôle ?`, 'Préciser de quel aliment vient le goût', description, `La deuxième phrase relie « goût » à « ${food} ».`, 'Donner la quantité prise'],
      ['Réécrivez la première phrase avec « Je ne prends pas ».', negative, quantity, 'Après « ne prends pas », la quantité devient « de » ou « d’ ».']],
    [title, image, `Au repas, il manque un aliment.\n${negative}\n${description}`,
      ['Recopiez les mots après « pas ».', none, negative, 'Ici, « de » ou « d’ » suit la négation.'],
      ['Quelle phrase indique une absence ?', negative, negative, 'Les mots « ne » et « pas » marquent la négation.', description],
      ['Réécrivez la phrase avec « Je prends ».', quantity, negative, 'À l’affirmatif, choisissez « du », « de la », « de l’ » ou « des ».']],
  ]
}))

export const descriptionDecks = [exclamation, adjectives, advising, partitives]
