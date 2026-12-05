import { FR_TEMPS_BANK } from '@/francais/vocab-banks/fr-temps'
import { blank, choice, picture } from './lecon-supports'
import type { SchoolLesson, SchoolPicture, SchoolWord } from './types'

const days = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche']
const months = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre']
const calendarWords = new Map(FR_TEMPS_BANK.find(({ id }) => id === 'v2-jours-mois-dates')?.words.map((word) => [word.label, word]))
const schedule = picture('horaires/lire-lemploi-du-temps', 'Je cherche le jour du cours.')
const calendar: SchoolPicture = {
  src: '/lib/images/grammaire/theorie/calendrier-14-mars.webp',
  alt: 'Sur un calendrier, un doigt montre le 14 mars.',
  caption: 'Le 14 mars. Je lis le numéro du jour, puis le mois.',
}

function vocabulary(label: string, clue: string, path: string): SchoolWord {
  return {
    label, clue,
    image: `/lib/images/vocabulaire/${path}.webp`,
    audioSrc: `/lib/audio/vocabulaire/${path}.mp3`,
  }
}

function calendarWord(label: string, clue: string, month?: number): SchoolWord {
  const catalogImage = calendarWords.get(label)?.imageSrc
  const monthNumber = month?.toString().padStart(2, '0')
  return {
    label, clue,
    image: monthNumber ? `/lib/images/vie-scolaire/jours-mois/mois-${monthNumber}.webp` : catalogImage,
    imageAlt: monthNumber ? `Page de calendrier avec le numéro ${month} parmi les douze mois.` : undefined,
    audioSrc: catalogImage?.replace('/images/', '/audio/').replace(/\.webp$/, '.mp3'),
  }
}

const weatherWords = [
  vocabulary('le printemps', 'La saison après l’hiver. Des fleurs commencent à pousser.', 'temps-calendrier/printemps'),
  vocabulary('l’été', 'La saison après le printemps. Il fait souvent chaud.', 'temps-calendrier/été'),
  vocabulary('l’automne', 'La saison après l’été. Les feuilles de certains arbres changent de couleur.', 'temps-calendrier/automne'),
  vocabulary('l’hiver', 'La saison après l’automne. Il fait souvent froid.', 'temps-calendrier/hiver'),
  vocabulary('la météo', 'Elle dit quel temps il fait ou quel temps il va faire.', 'meteo/meteo'),
  vocabulary('le soleil', 'Il brille dans le ciel. Il fait beau quand le ciel est dégagé.', 'meteo/soleil'),
  vocabulary('un nuage', 'Une forme blanche ou grise dans le ciel.', 'meteo/nuage'),
  vocabulary('la pluie', 'Des gouttes d’eau tombent du ciel.', 'meteo/pluie'),
  vocabulary('la neige', 'Des flocons tombent du ciel.', 'meteo/neige'),
  vocabulary('le vent', 'L’air bouge. Il peut faire voler les feuilles.', 'meteo/vent'),
  vocabulary('chaud', 'Il fait chaud. Je peux enlever mon pull.', 'meteo/chaud'),
  vocabulary('froid', 'Il fait froid. Je peux mettre un manteau.', 'meteo/froid'),
]

const seasonalPictures = weatherWords.slice(0, 4).map(({ label, clue, image }) => ({
  src: image!,
  alt: clue,
  caption: label.charAt(0).toLocaleUpperCase('fr') + label.slice(1),
}))

export const daysAndMonths: SchoolLesson = {
  id: 'jours-mois', level: 'A1', title: 'Jours et mois',
  objective: 'Je connais les jours de la semaine et les mois de l’année. Je lis et je dis une date.',
  source: 'lecons-calendrier.ts',
  situation: 'Mila voit « le 14 mars » sur une affiche. Elle cherche mars dans le calendrier, puis le numéro 14.',
  pictures: [calendar, schedule],
  steps: [
    `Une semaine a sept jours. Voici leur ordre : ${days.join(', ')}.`,
    'Aujourd’hui, c’est mardi. Hier, c’était lundi. Demain, ce sera mercredi.',
    'Une année a douze mois. Janvier est le premier mois. Après décembre, une nouvelle année commence en janvier.',
    'Pour dire une date, je dis le numéro, puis le mois : « le 14 mars ». Pour le premier jour du mois, je dis « le 1er mars ».',
    'Pour dire le mois seul, je dis « en mars ». Dans une date, les noms des jours et des mois prennent une minuscule : « vendredi 14 mars ».',
  ],
  example: {
    kind: 'table',
    headers: ['Mois 1 à 3', 'Mois 4 à 6', 'Mois 7 à 9', 'Mois 10 à 12'],
    rows: [0, 1, 2].map((index) => [months[index]!, months[index + 3]!, months[index + 6]!, months[index + 9]!]),
  },
  practice: {
    prompt: 'Sur l’affiche, tu lis « samedi 1er juin ». Quel est le jour de la semaine ? Quel est le mois ?',
    answer: 'samedi · juin',
    explanation: '« Samedi » est le jour de la semaine. « 1er » donne le numéro du jour dans le mois de juin.',
  },
  orderedVocabulary: true,
  words: [
    ...days.map((day, index) => calendarWord(day, index === 0 ? 'Premier jour de la semaine.' : `Jour après ${days[index - 1]}.`)),
    ...months.map((month, index) => calendarWord(month, index === 0 ? 'Premier mois de l’année.' : `Mois après ${months[index - 1]}.`, index + 1)),
    vocabulary('un calendrier', 'Un tableau pour trouver les dates.', 'temps-calendrier/calendrier'),
  ],
  completion: [
    blank('Aujourd’hui, c’est mardi. Demain, ce sera ___.', 'mercredi', 'lundi', 'vendredi', 'Mercredi vient juste après mardi.'),
    blank('Aujourd’hui, c’est vendredi. Hier, c’était ___.', 'jeudi', 'samedi', 'dimanche', 'Jeudi vient juste avant vendredi.'),
    blank('Le premier jour du week-end est ___.', 'samedi', 'dimanche', 'lundi', 'Le samedi vient avant le dimanche.'),
    blank('Dans une année, janvier est le premier ___.', 'mois', 'jour', 'cours', 'Une année compte douze mois.'),
    blank('Après le mois d’avril, c’est le mois de ___.', 'mai', 'mars', 'juin', 'Mai est le mois qui vient après avril.'),
    blank('La fête a lieu le 12 ___.', 'septembre', 'lundi', 'demain', 'Après le numéro du jour, on peut écrire le nom du mois.'),
  ],
  read: {
    title: 'Les dates de la classe',
    lines: ['Le 14 mars : photo de classe dans la cour.', 'Le 21 mars : sortie à la bibliothèque.', 'Le 4 avril : réunion des familles au secrétariat.'],
    questions: [
      choice('Quand a lieu la photo de classe ?', 'Le 14 mars', 'Le 21 mars', 'Le 4 avril'),
      choice('Où va la classe le 21 mars ?', 'À la bibliothèque', 'Dans la cour', 'Au secrétariat'),
      choice('En quel mois a lieu la réunion des familles ?', 'En avril', 'En mars', 'En mai'),
    ],
  },
  speak: {
    prompt: 'Demande à ton camarade la date de la photo de classe. Demande aussi le lieu.',
    model: 'La photo de classe, c’est quel jour ? C’est le 14 mars, dans la cour.',
    picture: calendar,
  },
  write: {
    prompt: 'Écris un message à un camarade. La photo de classe est le 14 mars dans la cour. Donne la date et le lieu.',
    model: 'Salut ! La photo de classe est le 14 mars. On se retrouve dans la cour.',
  },
}

export const weatherAndSeasons: SchoolLesson = {
  id: 'temps-saisons', level: 'A1', title: 'Temps et saisons',
  objective: 'Je nomme les quatre saisons. Je dis quel temps il fait et je choisis une tenue adaptée.',
  source: 'lecons-calendrier.ts',
  situation: 'Avant de partir à l’école, Sami regarde par la fenêtre. Il pleut. Il prend son imperméable.',
  pictures: seasonalPictures,
  steps: [
    'Les quatre saisons se suivent : le printemps, l’été, l’automne et l’hiver. Puis le printemps revient.',
    'En Suisse, janvier est en hiver et mai est au printemps. Août est en été et octobre est en automne.',
    'Pour parler de la météo, je dis : « Il fait beau », « Il fait froid », « Il pleut » ou « Il neige ».',
    'La météo change. Il peut pleuvoir en été et il peut faire beau en hiver.',
    'Je regarde le temps annoncé avant une sortie. S’il pleut, je peux prendre un imperméable.',
  ],
  example: {
    kind: 'table',
    headers: ['Exemple', 'Quel temps fait-il ?', 'Qu’est-ce que je prends ?'],
    rows: [
      ['Au printemps, en avril', 'Il pleut.', 'Un imperméable.'],
      ['En été, en juillet', 'Il fait chaud.', 'Une gourde et une casquette.'],
      ['En automne, en octobre', 'Il y a du vent.', 'Une veste.'],
      ['En hiver, en janvier', 'Il neige.', 'Un manteau et des gants.'],
    ],
  },
  practice: {
    prompt: 'Il neige et il fait froid. Tu vas marcher jusqu’à l’école. Qu’est-ce que tu mets sur les mains ?',
    answer: 'Des gants.',
    explanation: 'Les gants protègent les mains du froid.',
  },
  orderedVocabulary: true,
  words: weatherWords,
  completion: [
    blank('En Suisse, le mois de janvier est en ___.', 'hiver', 'été', 'automne', 'Janvier est un mois d’hiver en Suisse.'),
    blank('Après le printemps, c’est l’___.', 'été', 'hiver', 'automne', 'L’été vient juste après le printemps.'),
    blank('Des gouttes d’eau tombent du ciel. Il ___.', 'pleut', 'neige', 'gèle', 'Quand des gouttes d’eau tombent du ciel, on dit « il pleut ».'),
    blank('Des flocons blancs tombent du ciel. Il ___.', 'neige', 'pleut', 'grêle', 'Les flocons sont de la neige.'),
    blank('Les feuilles s’envolent dans la cour. Il y a du ___.', 'vent', 'soleil', 'brouillard', 'Le vent fait bouger et voler les feuilles.'),
    blank('Il fait froid. Pour protéger mes mains, je mets des ___.', 'gants', 'chaussettes', 'lunettes', 'Je porte des gants sur les mains.'),
  ],
  read: {
    title: 'La sortie de janvier',
    lines: ['Jeudi, la classe va au parc.', 'Il va faire froid. Il peut neiger.', 'Mettez un manteau et des gants. Prenez aussi une gourde.'],
    questions: [
      choice('En quel mois a lieu la sortie ?', 'En janvier', 'En juin', 'En septembre'),
      choice('Quel temps est annoncé ?', 'Du froid et peut-être de la neige', 'Du soleil et de la chaleur', 'De la pluie et de l’orage'),
      choice('Que faut-il mettre sur les mains ?', 'Des gants', 'Un bonnet', 'Une écharpe'),
    ],
  },
  speak: {
    prompt: 'Regarde l’image. Dis en quelle saison nous sommes et quel temps il fait. Conseille un vêtement à ton camarade.',
    model: 'Nous sommes en hiver. Il neige. Mets ton manteau.',
    picture: seasonalPictures[3],
  },
  write: {
    prompt: 'Écris un message pour la sortie de jeudi. Donne la météo et rappelle deux vêtements à prendre.',
    model: 'Jeudi, il fait froid. Prends ton manteau et tes gants pour la sortie.',
  },
}
