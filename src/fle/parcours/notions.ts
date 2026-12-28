// Une seule correction pour les questions courtes et l’entraînement de la notion.
export const profiles = [
  ['Inès', 'elle', 'grande', 'longs', 'bouclés', 'ines'],
  ['Léo', 'il', 'petit', 'courts', 'bouclés', 'leo'],
  ['Marc', 'il', 'grand', 'courts', 'bruns', 'marc'],
  ['Nina', 'elle', 'petite', 'mi-longs', 'lisses', 'nina'],
  ['Rosa', 'elle', 'petite', 'courts', 'gris', 'rosa'],
  ['Jean', 'il', 'grand', 'courts', 'gris', 'jean'],
  ['Ana', 'elle', 'grande', 'longs', 'noirs', 'ana'],
  ['Emma', 'elle', 'grande', 'courts', 'bouclés', 'emma'],
  ['Paul', 'il', 'petit', 'courts', 'bouclés', 'paul'],
  ['Mila', 'elle', 'petite', 'attachés', 'bouclés', 'mila'],
] as const
export const days = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche']
export const months = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre']
export const cities = ['Sion', 'Genève', 'Lausanne', 'Fribourg', 'Berne', 'Bâle', 'Neuchâtel', 'Zurich', 'Lucerne', 'Lugano']
export const weather = ['il pleut', 'il y a du soleil', 'il y a du vent', 'il neige', 'il y a du brouillard',
  'il y a de l’orage', 'il y a des nuages', 'il y a une averse', 'le ciel est couvert', 'il y a des éclairs']
export const hours = ['huit heures', 'dix heures', 'deux heures et demie', 'cinq heures dix', 'huit heures quinze',
  'neuf heures quarante-cinq', 'une heure', 'six heures vingt', 'sept heures trente', 'douze heures']
export const times = ['8 h 00', '10 h 00', '2 h 30', '5 h 10', '8 h 15', '9 h 45', '1 h 00', '6 h 20', '7 h 30', '12 h 00']
export const gestures = [
  ['Je lève', 'le', 'bras'], ['Je ferme', 'la', 'main'], ['Je montre', 'le', 'dos'],
  ['Je tends', 'la', 'jambe'], ['Je plie', 'le', 'genou'], ['Je pose', 'le', 'pied'],
  ['Je tourne', 'la', 'tête'], ['Je montre', 'le', 'cou'], ['Je hausse', 'l’', 'épaule'],
  ['Je rentre', 'le', 'ventre'], ['Je plie', 'le', 'coude'], ['Je tourne', 'le', 'poignet'],
  ['Je lève', 'le', 'doigt'], ['Je montre', 'la', 'cheville'], ['J’ouvre', 'les', 'yeux'],
  ['Je montre', 'le', 'nez'], ['J’ouvre', 'la', 'bouche'], ['Je montre', 'l’', 'oreille'],
  ['Je gonfle', 'la', 'joue'], ['Je baisse', 'le', 'menton'],
] as const
export const gesture = (i: number) => {
  const [start, article, word] = gestures[i]!
  return [start, article + (article === 'l’' ? '' : ' ') + word] as const
}

const range = Array.from({ length: 10 }, (_, i) => i)
const calendar = [
  ...range.map(i => ['Le cours commence … ' + (i + 2) + ' ' + months[i] + '.', 'le', 'en', 'à', 'Pour une date précise, utilise « le ».']),
  ...months.map(month => ['Le stage commence … ' + month + '.', 'en', 'le', 'au', 'Devant le mois seul, utilise « en ».']),
  ...days.map((day, i) => ['Après ' + day + ', c’est …', days[(i + 1) % 7]!, day, days[(i + 6) % 7]!, 'Suis l’ordre des jours de la semaine.']),
  ...months.map((month, i) => ['Après ' + month + ', c’est …', months[(i + 1) % 12]!, month, months[(i + 11) % 12]!, 'Suis l’ordre des mois de l’année.']),
  ...['été', 'automne', 'hiver', 'printemps'].map(season => [
    'Je pars … ' + season + '.', ...(season === 'printemps' ? ['au', 'en'] : ['en', 'au']), 'le', 'On dit « au printemps » et « en » pour les autres saisons.']),
  ...range.slice(0, 5).map(i => ['Ce centre a ouvert … ' + (2020 + i) + '.', 'en', 'le', 'à', 'Devant une année seule, utilise « en ».']),
]
const clock = [
  ...times.map((h, i) => [h + ' se lit …', hours[i]!, hours[(i + 1) % 10]!, hours[(i + 2) % 10]!, 'Lisez les heures, puis les minutes.']),
  ...range.map(i => ['La grande aiguille est sur le ' + (i + 1) + '. Je lis … minutes.', String((i+1)*5), String((i+2)*5), String(i*5), 'Compte de 5 en 5 depuis le 12.']),
  ...range.map(i => ['Le cours commence … ' + times[i] + '.', 'à', 'en', 'le', 'Pour donner l’heure du cours, utilise « à ».']),
  ...range.map(i => [(i + 2) + ' h 15 se dit ' + (i + 2) + ' heures …', 'et quart', 'et demie', 'moins le quart', 'Un quart d’heure dure 15 minutes.']),
  ...range.map(i => [(i + 2) + ' h 30 se dit ' + (i + 2) + ' heures …', 'et demie', 'et quart', 'moins cinq', 'Une demi-heure dure 30 minutes.']),
]
const portrait = [
  ...profiles.map(([name, pronoun, size]) => [name + ' mesure ' + (size.startsWith('grand') ? '1,95 m' : '1,50 m') + '. ' + (pronoun === 'elle' ? 'Elle' : 'Il') + ' est …',
    size, pronoun === 'elle' ? size.slice(0, -1) : size + 'e', size + 's', 'Avec « elle », on dit « grande » ou « petite ». Avec « il », « grand » ou « petit ».']),
  ...profiles.map(([name, , , length]) => ['Sur ce portrait, ' + name + ' a les cheveux …', length, length.slice(0,-1), length.slice(0,-1) + 'e', 'Cheveux est au pluriel. Ajoute un s.']),
  ...profiles.map(([name, , , , hair]) => [name + ' a les cheveux ' + hair + ' et les épaules …', 'larges', 'large', 'largement', 'L’adjectif « larges » décrit les deux épaules.']),
  ...profiles.map(([name, , , , hair]) => [name + ' … les cheveux ' + hair + '.', 'a', 'est', 'ont', 'Pour les cheveux, on utilise « avoir ».']),
  ...profiles.map(([name]) => [name + ' … mince.', 'est', 'a', 'sont', 'Pour décrire la silhouette, on utilise « être ».']),
]
const body = [
  ...gestures.map(([action, article, word]) => [action + ' … ' + word + '.', article,
    ...['le', 'la', 'les'].filter(a => a !== article).slice(0,2), 'On dit « ' + article + (article === 'l’' ? '' : ' ') + word + ' ».']),
  ...gestures.map(([, article, word]) => ['Sur le dessin, je montre … ' + word + '.', article,
    ...['la', 'les', 'le'].filter(a => a !== article).slice(0,2), 'Je choisis le mot qui va avec « ' + word + ' ».']),
  ...['mains', 'jambes', 'genoux', 'pieds', 'bras', 'épaules', 'coudes', 'oreilles', 'yeux', 'doigts'].map(part =>
    ['Je montre … deux ' + part + '.', 'les', 'le', 'la', 'Avec « deux », utilise « les ».']),
]
const forecast = cities.flatMap((city, i) => [
  ['À ' + city + ', il … ' + (i + 5) + ' degrés.', 'fait', 'a', 'est', 'On donne la température avec « il fait ».'],
  ['Ce soir, à ' + city + ', il … du vent.', 'y a', 'fait', 'est', 'On dit « il y a du vent ».'],
  ['À ' + city + ', il … ce matin.', 'pleut', 'pluie', 'pluvieux', 'On dit « il pleut ».'],
  ['À ' + city + ', le ciel … couvert.', 'est', 'a', 'fait', 'On dit « le ciel est couvert ».'],
  ['Cet hiver, à ' + city + ', il … souvent.', 'neige', 'neiger', 'neigeux', 'On dit « il neige ».'],
])

function series(sheet: string, subthemeId: string, topic: string, label: string, questions: string[][]) {
  return { sheet, subthemeId, topic, label, level: 'A1', objective: label, questions }
}
export const additionalPractice = [
  series('a1-l21-1', 'description-physique', 'gram-decrire', 'Décrire la taille, les épaules et les cheveux', portrait),
  series('a1-l22-1', 'e2', 'gram-temps', 'Donner une date', calendar),
  series('a1-l22-2', 'e2', 'gram-temps', 'Lire et dire l’heure', clock),
  series('a1-l23-1', 'g2', 'gram-aliments', 'Nommer les parties du corps', body),
  series('a1-l24-1', 'f4', 'gram-decrire', 'Dire le temps qu’il fait', forecast),
]
