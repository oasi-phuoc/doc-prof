import type { GrammarBank, GrammarLevel, GrammarReadingQuestion, GrammarUnit } from './types'

type Definition = {
  subthemeId: string
  topic: string
  slug: string
  level: GrammarLevel
  title: string
  objective: string
  pages: string
}

type Question = readonly [prompt: string, answer: string, evidence: string, ...alternatives: string[]]
type Document = readonly [title: string, text: string, questions: readonly Question[]]
type Transformation = readonly [prompt: string, directive: string, answer: string, explanation: string]

function bank(def: Definition, presentation: 'document-set' | 'transform' | 'open-written', instruction: string, build: (id: string) => GrammarUnit[]): GrammarBank {
  const activityId = `gram-ex-${def.subthemeId}-curriculum-pdf-${def.slug}`
  return {
    schemaVersion: 1,
    activityId,
    subthemeId: def.subthemeId,
    topic: def.topic,
    revision: `${def.slug}-pdf-1`,
    level: def.level,
    label: def.title,
    objective: def.objective,
    editorialStatus: 'reviewed',
    review: {
      reviewer: 'Codex',
      date: '2026-11-29',
      humanReview: 'pending',
      note: `Adaptation originale des exercices des PDF, p. ${def.pages}.`,
    },
    presentations: [presentation],
    instructions: { [presentation]: instruction },
    units: build(activityId),
  }
}

function source(typeId: string, position: number) {
  return { path: 'src/grammaire/curriculum/pdf-exercise-banks.ts', typeId, position, partition: 'pdf-a1-a2' }
}

function reading(def: Definition, documents: Document[]): GrammarBank {
  return bank(def, 'document-set', 'Lisez le document.\nFaites une réponse courte ou choisissez la bonne réponse.', activityId =>
    documents.map(([title, text, definitions], position) => {
      const id = `${activityId}-${position + 1}`
      const questions: GrammarReadingQuestion[] = definitions.map(([prompt, answer, evidence, ...alternatives], index) => {
        const options = alternatives.length
          ? [answer, ...alternatives].map((text, index) => ({ id: `choix-${index + 1}`, text }))
          : undefined
        return {
          id: `${id}-q${index + 1}`,
          prompt,
          answers: [answer],
          evidence: [evidence],
          explanation: `Repère dans le document : « ${evidence} ».`,
          response: options ? 'choice' : 'short',
          ...(options ? { options } : {}),
        }
      })
      return { id, kind: 'reading', genre: 'Situation du quotidien', prompt: title, text, questions, answers: [], explanation: 'Relisez les mots qui justifient la réponse.', source: source(activityId, position) }
    }),
  )
}

function transform(def: Definition, rows: Transformation[]): GrammarBank {
  return bank(def, 'transform', 'Lisez la consigne de chaque phrase.\nRéécrivez la phrase.\nGardez les informations données.', activityId =>
    rows.map(([prompt, directive, answer, explanation], position) => ({
      id: `${activityId}-${position + 1}`,
      kind: 'transform',
      prompt,
      directive,
      answers: [answer],
      explanation,
      responseLines: 2,
      source: source(activityId, position),
    })),
  )
}

const people = ['Lina', 'Sami', 'Mina', 'Nora', 'Amir']
const moments = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi']
const places = ['à la médiathèque', 'au centre de cours', 'à la maison de quartier', 'au club de sport']

function situations<T, U>(items: readonly T[], locations: readonly U[], build: (item: T, location: U, index: number) => Document) {
  return items.flatMap((item, index) => locations.map(location => build(item, location, index)))
}

const contact = reading({
  subthemeId: 'b2', topic: 'gram-entrer-contact', slug: 'rencontre', level: 'A1',
  title: 'Lire une rencontre et repérer les salutations', objective: 'Distinguer la formule d’arrivée et la formule de départ dans un dialogue.', pages: '10–11',
}, situations([
  ['Lina', 'le matin', 'Bonjour', 'Bonne journée'],
  ['Sami', 'le soir', 'Bonsoir', 'Bonne soirée'],
  ['Mina', 'le matin', 'Bonjour', 'Au revoir'],
  ['Nora', 'à midi', 'Bonjour', 'À bientôt'],
  ['Amir', 'le soir', 'Bonsoir', 'Au revoir'],
], places, ([name, when, greeting, goodbye], place): Document => [
  `Une rencontre ${place}`,
  `${name} arrive ${place} ${when}.\n— ${greeting} !\n— ${greeting}, ça va ?\n— Très bien, merci.\nEn partant, ${name} dit : « ${goodbye} ! »`,
  [
    ['Quel est le premier mot du dialogue ?', greeting, `— ${greeting} !`, goodbye, 'Bonne nuit'],
    ['Dans la réponse à « Ça va ? », quel mot veut dire merci ?', 'merci', 'Très bien, merci.'],
    ['Que dit la personne quand elle part ?', goodbye, `${goodbye} !`, 'Bienvenue', greeting],
  ],
]))

const identity = reading({
  subthemeId: 'a1', topic: 'gram-se-presenter', slug: 'portrait-dialogue', level: 'A1',
  title: 'Associer les réponses aux informations du portrait', objective: 'Repérer le prénom, la ville et les goûts dans une présentation.', pages: '12–19',
}, situations([
  ['Sofia', 'Genève'], ['Sami', 'Lausanne'], ['Mina', 'Sion'], ['Nora', 'Fribourg'], ['Amir', 'Neuchâtel'],
], ['le cinéma', 'le vélo', 'la danse', 'la musique'], ([name, city], interest): Document => [
  `La présentation de ${name}`,
  `— Comment tu t’appelles ? Je m’appelle ${name}.\n— Tu habites où ? J’habite à ${city}.\n— Qu’est-ce que tu aimes ? J’aime ${interest}.`,
  [
    ['Quel est son prénom ?', name, `Je m’appelle ${name}.`],
    ['Dans quelle ville habite cette personne ?', city, `J’habite à ${city}.`],
    ['Quelle réponse va avec « Qu’est-ce que tu aimes ? »', `J’aime ${interest}.`, `J’aime ${interest}.`, `Je m’appelle ${name}.`, `J’habite à ${city}.`],
  ],
]))

const articles = reading({
  subthemeId: 'g2', topic: 'gram-aliments', slug: 'reprise', level: 'A1',
  title: 'Suivre un objet de sa première mention à sa reprise', objective: 'Reconnaître la première mention et la reprise du même objet.', pages: '20–27',
}, situations([
  ['un pot', 'le pot'], ['une tasse', 'la tasse'], ['des assiettes', 'les assiettes'],
  ['une boîte', 'la boîte'], ['un panier', 'le panier'],
], ['sur la table', 'sur le comptoir', 'dans une armoire', 'sur une étagère'], ([first, second], place, index): Document => {
  const introduction = `${people[index]} choisit ${first}.`
  const reprise = `Ensuite, ${people[index]} pose ${second} ${place}.`
  return [
    'Du choix au rangement', `${introduction} ${reprise}`,
    [
      ['Quels mots montrent ce que la personne choisit ?', first, introduction, second],
      ['Quels mots parlent à nouveau de l’objet choisi ?', second, reprise, first],
      ['Où est-ce que la personne le pose ?', place, reprise],
    ],
  ]
}))

const space = reading({
  subthemeId: 'e1', topic: 'gram-espace', slug: 'inventaire', level: 'A1',
  title: 'Dire ce qu’il y a et ce qui manque', objective: 'Relier présence, absence et position dans un inventaire.', pages: '58–60',
}, situations([
  ['une clé', 'un sac'], ['un verre', 'une assiette'], ['un livre', 'un cahier'],
  ['une lampe', 'une chaise'], ['un ballon', 'une raquette'],
], ['sur la table', 'près de la porte', 'sous le banc', 'dans le placard'], ([object, missing], location): Document => {
  const present = `Il y a ${object} ${location}.`
  const absent = `Il n’y a pas ${missing.replace(/^(une?|des) /u, 'de ')}.`
  return [
    'Le tour de la salle', `${present} ${absent}`,
    [
      ['Quel objet est présent ?', object, present, missing],
      ['Où est cet objet ?', location, present],
      ['Quelle phrase indique ce qui manque ?', absent, absent, present],
    ],
  ]
}))

const indreExamples = [
  { forms: ['peins', 'peint', 'peignons', 'peignez', 'peignent'], objects: ['le dessin', 'un portrait', 'le mur', 'le panneau'] },
  { forms: ['joins', 'joint', 'joignons', 'joignez', 'joignent'], objects: ['une photo au message', 'le plan au dossier', 'un justificatif au formulaire'] },
  { forms: ['crains', 'craint', 'craignons', 'craignez', 'craignent'], objects: ['le froid', 'les orages', 'les retards'] },
]
const present = transform({
  subthemeId: 're-oir', topic: 'gram-present', slug: 'indre', level: 'A2',
  title: 'Changer de sujet avec les verbes en -indre', objective: 'Observer les modifications du radical de peindre, joindre et craindre au présent.', pages: '85–87',
}, indreExamples.flatMap(({ forms: [singular, third, we, you, they], objects }) => objects.flatMap(object => [
  [`Je ${singular} ${object}.`, 'Commencez par « Nous ».', `Nous ${we} ${object}.`, `Avec nous, écrivez « ${we} ».`],
  [`Tu ${singular} ${object}.`, 'Commencez par « Vous ».', `Vous ${you} ${object}.`, `Avec vous, écrivez « ${you} ».`],
  [`Elle ${third} ${object}.`, 'Commencez par « Elles ».', `Elles ${they} ${object}.`, `Avec elles, écrivez « ${they} ».`],
  [`Nous ${we} ${object}.`, 'Commencez par « Je ».', `Je ${singular} ${object}.`, `Avec je, écrivez « ${singular} ».`],
  [`Ils ${they} ${object}.`, 'Commencez par « Il ».', `Il ${third} ${object}.`, `Avec il, écrivez « ${third} ».`],
] satisfies Transformation[])))

const rules = reading({
  subthemeId: 'modaux', topic: 'gram-present', slug: 'reglement', level: 'A1',
  title: 'Lire un règlement et distinguer les trois intentions', objective: 'Repérer une permission, une obligation et une interdiction.', pages: '96–98',
}, situations([
  ['la piscine', 'utiliser un casier', 'prendre une douche', 'courir'],
  ['la médiathèque', 'lire sur place', 'rendre les livres à temps', 'parler fort'],
  ['l’atelier', 'utiliser le matériel commun', 'ranger les outils', 'manger près du matériel'],
  ['la salle de sport', 'apporter une gourde', 'porter des chaussures propres', 'laisser un sac au milieu de la salle'],
  ['le musée', 'prendre des notes', 'laisser les grands sacs au vestiaire', 'toucher les œuvres'],
], ['Consignes du matin', 'Rappel pour les visiteurs', 'Règles de la semaine', 'Panneau à l’entrée'], ([place, permitted, required, banned], heading): Document => {
  const permission = `On peut ${permitted}.`
  const obligation = `Il faut ${required}.`
  const interdiction = `Il est interdit de ${banned}.`
  return [
    'Règles du lieu',
    `${heading}. Lieu : ${place}. ${permission} ${obligation} ${interdiction}`,
    [
      ['Qu’est-ce qu’on peut faire ?', permitted, permission, required, banned],
      ['Qu’est-ce qu’il faut faire ?', required, obligation, permitted, banned],
      ['Qu’est-ce qu’on ne peut pas faire ?', banned, interdiction, permitted, required],
    ],
  ]
}))

const routines = reading({
  subthemeId: 'pronominaux', topic: 'gram-present', slug: 'routine', level: 'A1',
  title: 'Lire une routine et remettre les actions dans leur contexte', objective: 'Comprendre les verbes pronominaux et leurs repères dans une routine.', pages: '111–119',
}, situations(people, ['6 h 30', '7 h', '7 h 30', '8 h'], (name, time): Document => [
  `Le matin de ${name}`,
  `${name} dit : « Je me lève à ${time}. Ensuite, je me prépare. Je ne me presse pas. »`,
  [
    ['À quelle heure est-ce que cette personne se lève ?', time, `Je me lève à ${time}.`],
    ['Quel verbe suit « Ensuite » ?', 'se préparer', 'Ensuite, je me prépare.', 'se lever', 'se coucher'],
    ['Quelle action est niée ?', 'se presser', 'Je ne me presse pas.', 'se lever', 'se préparer'],
  ],
]))

const kitchen = ['les pommes', 'les poires', 'les fraises', 'les tomates', 'les carottes', 'les courgettes', 'les champignons', 'les radis', 'les concombres', 'les prunes']
const imperative = transform({
  subthemeId: 'f11', topic: 'gram-conseiller', slug: 'etapes', level: 'A1',
  title: 'Transformer des étapes de recette en consignes', objective: 'Transformer une phrase à la deuxième personne en consigne affirmative.', pages: '122–123',
}, kitchen.flatMap(object => [
  [`Tu laves ${object}.`, 'Donnez la consigne avec « tu ».', `Lave ${object}.`, 'À l’impératif, le sujet n’est pas écrit. « Lave » perd le s.'],
  [`Vous coupez ${object}.`, 'Adressez la consigne à plusieurs personnes.', `Coupez ${object}.`, 'À l’impératif, on garde « coupez » et on enlève « vous ».'],
  [`Tu rinces ${object}.`, 'Donnez la consigne avec « tu ».', `Rince ${object}.`, 'L’impératif de rincer avec tu est « rince ».'],
  [`Vous égouttez ${object}.`, 'Adressez la consigne à plusieurs personnes.', `Égouttez ${object}.`, 'La terminaison -ez reste à l’impératif avec vous.'],
  [`Tu ajoutes ${object} à la salade.`, 'Donnez la consigne avec « tu ».', `Ajoute ${object} à la salade.`, 'La consigne commence par « ajoute ».'],
] satisfies Transformation[]))

const quantities = reading({
  subthemeId: 'g3', topic: 'gram-aliments', slug: 'recette-quantite', level: 'A1',
  title: 'Repérer la quantité, le partitif et le refus', objective: 'Distinguer une quantité mesurée, une quantité indéterminée et une absence.', pages: '124–128',
}, situations([
  ['du lait', 'de lait'], ['de la crème', 'de crème'], ['de l’eau', 'd’eau'],
  ['du jus de pomme', 'de jus de pomme'], ['du bouillon', 'de bouillon'],
], ['un verre', 'une tasse', 'un demi-litre', 'un litre'], ([partitive, complement], measure): Document => {
  const unknown = `— Il nous faut ${partitive}.`
  const exact = `— Je mesure ${measure} ${complement}.`
  const none = `— Pour la seconde préparation, on ne met pas ${complement}.`
  return [
    'Deux préparations', `${unknown}\n${exact}\n${none}`,
    [
      ['Quel groupe nomme le produit sans préciser de mesure ?', partitive, unknown, `${measure} ${complement}`],
      ['Quelle quantité est mesurée ?', `${measure} ${complement}`, exact],
      ['Dans quelle préparation est-ce que le produit manque ?', 'la seconde préparation', none, 'la première préparation'],
    ],
  ]
}))

const future = reading({
  subthemeId: 'futur-proche', topic: 'gram-avenir', slug: 'programme', level: 'A1',
  title: 'Lire une invitation et retrouver le programme', objective: 'Repérer aller au présent et l’infinitif dans un projet en deux étapes.', pages: '131–133',
}, situations([
  ['visiter le musée', 'prendre le bus'], ['faire une promenade', 'préparer un pique-nique'],
  ['jouer au tennis', 'réserver un terrain'], ['voir un film', 'acheter les billets'],
  ['préparer un repas', 'faire les courses'],
], moments.slice(0, 4), ([activity, preparation], day, index): Document => {
  const plan = `On va ${activity} ${day}.`
  const next = `Avant, je vais ${preparation}.`
  return [
    `Une invitation de ${people[index]}`, `Salut ! ${plan} ${next} Tu veux venir ?`,
    [
      ['Quel jour est-ce que l’activité est prévue ?', day, plan],
      ['Qu’est-ce que la personne va faire avant ?', preparation, next, activity],
      ['Quel verbe conjugué annonce un projet dans « je vais … » ?', 'vais', next, 'faire', 'avant'],
    ],
  ]
}))

const sizes = [
  ['La salle A', 'la salle B', '20', '30', '10', '12'],
  ['Le logement A', 'le logement B', '45', '55', '3', '4'],
  ['Le studio A', 'le studio B', '25', '29', '2', '3'],
  ['Le local A', 'le local B', '40', '48', '8', '9'],
  ['L’appartement A', 'l’appartement B', '60', '63', '4', '5'],
]
const comparison = reading({
  subthemeId: 'f9', topic: 'gram-decrire', slug: 'choisir-un-lieu', level: 'A2',
  title: 'Comparer deux lieux à partir de leurs caractéristiques', objective: 'Comparer une surface et une capacité et formuler un choix selon un critère.', pages: '136–138',
}, situations(sizes, ['près de la gare', 'près du parc', 'au centre du quartier', 'près de l’arrêt de bus'],
  ([first, second, areaA, areaB, seatsA, seatsB], location): Document => {
    const a = `${first} fait ${areaA} m² et accueille ${seatsA} personnes.`
    const b = `${second[0].toUpperCase()}${second.slice(1)} fait ${areaB} m² et accueille ${seatsB} personnes.`
    return [
      'Deux lieux à comparer', `Les deux lieux sont ${location}. ${a} ${b}`,
      [
        ['Quel lieu est le plus grand ?', second, b, first.toLowerCase()],
        ['Quel lieu accueille moins de personnes ?', first.toLowerCase(), a, second],
        ['Quelle capacité retenir pour le plus petit lieu ?', `${seatsA} personnes`, a, `${seatsB} personnes`],
      ],
    ]
  },
))

const past = reading({
  subthemeId: 'imparfait-ou-pc', topic: 'gram-passe', slug: 'interruptions', level: 'A2',
  title: 'Repérer le contexte et l’événement dans un récit', objective: 'Distinguer une action déjà en cours et l’événement raconté.', pages: '159–164',
}, situations([
  ['je préparais le repas', 'le téléphone a sonné', 'j’ai pris l’appel'],
  ['je travaillais dans le jardin', 'la pluie a commencé', 'je suis rentré à l’intérieur'],
  ['je lisais près de la fenêtre', 'un oiseau s’est posé dehors', 'j’ai levé les yeux'],
  ['je rangeais mon sac', 'la cloche a sonné', 'je suis parti en cours'],
  ['je cherchais mes clés', 'mon voisin a frappé', 'j’ai ouvert la porte'],
], moments.slice(0, 4), ([background, event, action], day): Document => {
  const start = `${day[0].toUpperCase()}${day.slice(1)}, ${background} quand ${event}.`
  const continuation = `Ensuite, ${action}.`
  return [
    'Ce qui se passait, puis ce qui est arrivé', `${start} ${continuation}`,
    [
      ['Quelle action était déjà en cours ?', background, start, event],
      ['Quel événement arrive pendant cette action ?', event, start, background],
      ['Quel mot introduit l’action suivante ?', 'Ensuite', continuation, 'Quand', 'Avant'],
    ],
  ]
}))

const time = reading({
  subthemeId: 'e3', topic: 'gram-temps', slug: 'reperes', level: 'A2',
  title: 'Lire un planning et distinguer trois repères de temps', objective: 'Distinguer un départ passé, une action qui continue et un événement futur.', pages: '165–168',
}, situations([
  ['le cours', 'le prochain exercice'], ['la séance', 'le prochain jeu'], ['la répétition', 'la pause'],
  ['l’atelier', 'le rangement'], ['la réunion', 'le vote'],
], ['dix', 'quinze', 'vingt', 'trente'], ([now, later], duration): Document => {
  const start = `On a commencé il y a ${duration} minutes.`
  const current = `Cela fait ${duration} minutes que ${now} est en cours.`
  const next = `Dans cinq minutes, ce sera ${later}.`
  return [
    'Les étapes de la séance', `${start} ${current} ${next}`,
    [
      ['Quelle expression situe le début dans le passé ?', 'il y a', start, 'dans', 'pendant'],
      ['Depuis combien de minutes est-ce que l’action est en cours ?', `${duration} minutes`, current],
      ['Quelle expression situe la suite dans le futur ?', 'dans cinq minutes', next, 'il y a cinq minutes'],
    ],
  ]
}))

const negationPlaces = ['dans ce jardin', 'au centre', 'dans cette salle', 'au club', 'à l’atelier', 'au parc', 'dans la cour', 'à la médiathèque', 'au café', 'dans le hall']
const negation = transform({
  subthemeId: 'a9', topic: 'gram-present', slug: 'changements', level: 'A2',
  title: 'Reformuler des situations avec plus, jamais, rien et personne', objective: 'Choisir la négation selon le sens et la placer dans la phrase.', pages: '169–172',
}, negationPlaces.flatMap(place => [
  [`Lina joue encore ${place}.`, 'L’activité a cessé. Réécrivez avec « ne … plus ».', `Lina ne joue plus ${place}.`, '« Plus » indique l’arrêt de l’activité.'],
  [`On voit parfois Sami ${place}.`, 'La rencontre n’arrive à aucun moment. Réécrivez avec « ne … jamais ».', `On ne voit jamais Sami ${place}.`, '« Jamais » concerne la fréquence.'],
  [`Mina connaît quelqu’un ${place}.`, 'Le contraire de « quelqu’un » est « personne ».', `Mina ne connaît personne ${place}.`, '« Personne » remplace « quelqu’un ».'],
  [`Nora entend quelque chose ${place}.`, 'Le contraire de « quelque chose » est « rien ».', `Nora n’entend rien ${place}.`, 'On écrit n’ devant une voyelle.'],
  [`Amir trouve encore de la place ${place}.`, 'Il n’y a plus de place libre. Réécrivez avec « ne … plus ».', `Amir ne trouve plus de place ${place}.`, 'Dans cette phrase négative, « de la place » devient « de place ».'],
] satisfies Transformation[]))

const pronounSets = [
  ['le dossier', 'le', 'à la responsable', 'lui', 'au bureau', 'des copies', 'deux'],
  ['la fiche', 'la', 'aux élèves', 'leur', 'à la salle de cours', 'des stylos', 'trois'],
  ['les invitations', 'les', 'aux voisins', 'leur', 'à la fête', 'des enveloppes', 'quatre'],
  ['l’affiche', 'la', 'à la bibliothécaire', 'lui', 'à la médiathèque', 'des livres', 'trois'],
  ['la carte', 'la', 'aux collègues', 'leur', 'au centre', 'des badges', 'deux'],
  ['le panier', 'le', 'à la vendeuse', 'lui', 'au marché', 'des pommes', 'quatre'],
  ['les clés', 'les', 'au gardien', 'lui', 'à l’accueil', 'des étiquettes', 'cinq'],
  ['le programme', 'le', 'aux visiteurs', 'leur', 'au musée', 'des dépliants', 'six'],
  ['la demande', 'la', 'au secrétaire', 'lui', 'au secrétariat', 'des formulaires', 'deux'],
  ['les notes', 'les', 'aux stagiaires', 'leur', 'à l’atelier', 'des cahiers', 'trois'],
]
const pronouns = transform({
  subthemeId: 'i7', topic: 'gram-pronoms', slug: 'bilan-complements', level: 'A2',
  title: 'Réécrire avec le, la, les, lui, leur, y ou en', objective: 'Choisir le pronom selon le complément à reprendre et conserver une quantité donnée.', pages: '181–197',
}, pronounSets.flatMap(([object, direct, person, indirect, place, items, count]) => [
  [`Je montre ${object}.`, `Remplacez « ${object} » par un pronom.`, `Je ${direct} montre.`, 'Le complément direct est repris par le, la ou les.'],
  [`Je parle ${person}.`, `Remplacez « ${person} » par un pronom.`, `Je ${indirect} parle.`, 'Avec parler à, lui reprend une personne et leur plusieurs personnes.'],
  [`Je vais ${place}.`, `Remplacez « ${place} » par un pronom.`, 'J’y vais.', 'Y reprend la destination dans cette phrase.'],
  [`J’ai ${items}.`, `Reprenez « ${items} » avec un pronom et indiquez le nombre « ${count} ».`, `J’en ai ${count}.`, 'En reprend ce dont on parle. Le nombre reste dans la phrase.'],
  [`Je ne montre pas ${object}.`, `Remplacez « ${object} » et gardez la négation.`, `Je ne ${direct} montre pas.`, 'Le pronom se place entre ne et le verbe.'],
] satisfies Transformation[]))

const invitations = bank({
  subthemeId: 'f3', topic: 'gram-demander', slug: 'invitation-questions', level: 'A2',
  title: 'Accepter une invitation et poser deux questions', objective: 'Répondre à une invitation et demander les détails manquants.', pages: '98',
}, 'open-written', 'Écrivez une réponse courte.\nAcceptez l’invitation.\nPosez deux questions sur les détails.', activityId =>
  ['un goûter', 'un pique-nique', 'un repas', 'une fête', 'une sortie', 'un atelier', 'une soirée', 'un tournoi', 'une visite', 'une rencontre']
    .flatMap(event => moments.map(day => ({ event, day })))
    .map(({ event, day }, position) => ({
      id: `${activityId}-${position + 1}`,
      kind: 'production',
      mode: 'written',
      prompt: `« Salut ! Je t’invite à ${event} ${day}. Tu peux venir ? »`,
      task: 'Dites oui à l’invitation.\nPosez deux questions. Choisissez parmi le lieu, l’heure et ce qu’il faut apporter.',
      answers: [`Salut ! Merci pour l’invitation. Je viens ${day} ! Où est le rendez-vous ? À quelle heure ?`],
      explanation: 'Réponse modèle. Toute acceptation claire accompagnée de deux questions pratiques différentes est recevable.',
      rubric: [
        { id: 'acceptation', label: 'Le message accepte l’invitation.' },
        { id: 'details', label: 'Deux informations pratiques différentes sont demandées.' },
        { id: 'registre', label: 'Le texte est compréhensible et le ton convient à un proche.' },
      ],
      writeLines: 4,
      source: source(activityId, position),
    })),
)

const leisure = reading({
  subthemeId: 'd1', topic: 'gram-activite', slug: 'programme-loisirs', level: 'A1',
  title: 'Lire un programme de loisirs et repérer les groupes de mots', objective: 'Distinguer jouer à un jeu, jouer d’un instrument et faire une activité.', pages: '103–108',
}, situations([
  ['au tennis', 'de la guitare', 'du vélo'], ['au basket', 'du piano', 'de la natation'],
  ['aux échecs', 'de la flûte', 'de la danse'], ['au badminton', 'du violon', 'du yoga'],
  ['au volley', 'de la batterie', 'de la randonnée'],
], moments.slice(0, 4), ([game, instrument, activity], day): Document => {
  const a = `Je joue ${game} ${day}.`
  const b = `Je joue ${instrument} le lendemain.`
  const c = `Le week-end, je fais ${activity}.`
  return [
    'Mes activités de la semaine', `${a} ${b} ${c}`,
    [
      ['Quels mots viennent après « jouer » pour le jeu ou le sport ?', game, a, instrument, activity],
      ['Quels mots viennent après « jouer » pour l’instrument ?', instrument, b, game, activity],
      ['Quelle activité va avec « faire » ?', activity, c, instrument, game],
    ],
  ]
}))

export const pdfExerciseBanks = [
  contact, identity, articles, space, present, rules, invitations, leisure, routines, imperative,
  quantities, future, comparison, past, time, negation, pronouns,
]
