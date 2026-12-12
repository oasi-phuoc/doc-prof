import { findCountingPositions, scatterCountingObjects, scatterCountingObjectsInArea, type CountingScatterLayout } from './counting-scatter'
import { distinctRangeValues, type NumberRange } from './difficulty'
import { createRng, int, pick, shuffle, type Rng } from './rng'
import outlinedFly from './media/fly-coloring/mouche-1.webp'
import type { MathItem } from './types'

export const COUNT_COLLECTIONS = 'nombres-denombrer-collections'
export const COUNTING_COLLECTION_RANGE = { min: 1, max: 25, decimals: false } as const
export const COLLECTION_ART = '/lib/images/maths/collections/'
export const APPLE_TREE_LETTERS = 'ABCDEF'
export const APPLE_TREE_MIN = 3
export const APPLE_TREE_DEFAULT = 4
export const CONFETTI_BOWL_LETTERS = 'ABCDEFGHI'
export const CONFETTI_BOWL_DEFAULT = 4
export const COUNT_TEN_GROUP_MAX = 8
export const NARROW_COUNTING_SYMBOL_HEIGHT = .36
export const COUNTING_COLLECTION_MAX = 200

export function scatterPaintPots(count: number, rng: Rng) {
  return scatterCountingObjects(count, 3.5, rng, .9)
}

export const COUNT_PICTURES = {
  planet: COLLECTION_ART + 'planete-anneaux.webp',
  mars: COLLECTION_ART + 'mars.webp',
  mercury: COLLECTION_ART + 'mercure.webp',
  pluto: COLLECTION_ART + 'pluton.webp',
  star: COLLECTION_ART + 'etoile-cinq-pointes.webp',
  moon: COLLECTION_ART + 'lune-croissant.webp',
  pot: COLLECTION_ART + 'pot-de-peinture.webp',
  brush: COLLECTION_ART + 'pinceau-fin.webp',
  potBrush: COLLECTION_ART + 'paint-pot-filled-red.webp',
  apple: COLLECTION_ART + 'pomme-du-verger.webp',
  orchardApple: COLLECTION_ART + 'pomme-du-verger.webp',
  appleBasket: COLLECTION_ART + 'panier-pommes.webp',
  fruitBasket: COLLECTION_ART + 'panier-fruits.webp',
  eggCartonFour: COLLECTION_ART + 'egg-carton-empty-4.webp',
  road: COLLECTION_ART + 'rue-vue-du-dessus.webp',
  tree: COLLECTION_ART + 'pommier-sans-fruit.webp',
  costume: COLLECTION_ART + 'costume-uni.webp',
  fish: COLLECTION_ART + 'classroom-fish-1.webp',
  house: COLLECTION_ART + 'classroom-house-1.webp',
  fly: outlinedFly,
  frog: '/lib/images/vocabulaire/animaux-sauvages/grenouille.webp',
  girl: COLLECTION_ART + 'enfant-1.webp',
  boy: COLLECTION_ART + 'enfant-2.webp',
  girl2: COLLECTION_ART + 'enfant-3.webp',
  hat: COLLECTION_ART + 'winter-hat-1.webp',
  mitten: COLLECTION_ART + 'winter-mitten-1.webp',
  dolphin: COLLECTION_ART + 'dauphin.webp',
  orca: COLLECTION_ART + 'orque.webp',
  shark: COLLECTION_ART + 'requin.webp',
  seal: COLLECTION_ART + 'otarie.webp',
} as const

type CollectionPictureSet = 'classroom-house' | 'classroom-fish' | 'winter-hat' | 'winter-mitten' | 'completion-star' |
  'pair-shoe' | 'egg-group' | 'basket-apple' | 'basket-fruit' | 'paint-pot' | 'paint-brush' | 'space-star' | 'space-moon' | 'mouton'
type CollectionPictureVariant = `${CollectionPictureSet}-${number}`
type PaintPotColor = 'red' | 'green' | 'blue'
type PaintPotPicture = `paint-pot-${'empty' | 'filled'}-${PaintPotColor}`
type ChildPortrait = `enfant-${4 | 5 | 6 | 7 | 8 | 9 | 10}`
export type CountIcon = keyof typeof COUNT_PICTURES | CollectionPictureVariant | PaintPotPicture | ChildPortrait |
  'confetti' | 'confetti-diamond' | 'confetti-flower' | 'dot' | 'square' | 'triangle' | 'heart'

const paintPotColors: Partial<Record<CountIcon, PaintPotColor>> = {
  'paint-pot-1': 'red',
  'paint-pot-2': 'red',
  'paint-pot-3': 'green',
  'paint-pot-4': 'green',
  'paint-pot-5': 'blue',
}

export function matchingPaintPots(original: CountIcon = 'pot'): { pot: PaintPotPicture; potBrush: PaintPotPicture } {
  const color = paintPotColors[original] ?? 'red'
  return { pot: `paint-pot-empty-${color}`, potBrush: `paint-pot-filled-${color}` }
}

export function countPictureSource(icon: CountIcon) {
  if (/^(classroom|winter|pair-shoe|egg-group|basket|paint|space|completion-star|enfant|mouton)-/u.test(icon)) return `${COLLECTION_ART}${icon}.webp`
  return COUNT_PICTURES[icon as keyof typeof COUNT_PICTURES]
}
type Tiles = { icon: CountIcon; count: number }
type Question = { text: string; answer: number | string }
type CircleLayout = Omit<CountingScatterLayout, 'symbolWidth'> & {
  symbolWidth?: number
  rope: { x: number; columns: number }
}
export type CountPanel = {
  label: string
  contents: readonly Tiles[]
  instructions?: readonly string[]
  question?: Question
  base?: 'tree' | 'costume'
  draw?: Tiles
  count?: number
  circle?: Tiles
  circleLayout?: CircleLayout
  scatterLayout?: CountingScatterLayout
  applePositions?: readonly { x: number; y: number }[]
  basket?: 'appleBasket' | 'fruitBasket'
  basketPositions?: readonly { x: number; y: number }[]
  fruitScale?: number
  shelf?: { columns: number; rows?: number; positions: readonly boolean[] }
}
export type CountingCollectionQuantityField = { key: string; label: string; value: number; min: number; max: number; step?: number; choices?: readonly number[] }

export type CountingCase = {
  id?: string
  quantityFields?: readonly CountingCollectionQuantityField[]
  recipes?: readonly CollectionRecipe[]
  linkedPanel?: number
  title: string
  instructions: readonly string[]
  instructionPicture?: { icon: keyof typeof COUNT_PICTURES; alt: string }
  eggCartonSize?: number
  paintTableCount?: number
  panels: readonly CountPanel[]
  questions?: readonly Question[]
  children?: readonly CountIcon[]
  pictures?: Partial<Record<CountIcon, CountIcon>>
  matching?: { labels: readonly { name: string; person: 'girl' | 'boy'; number: number }[]; links: readonly string[] }
  animals?: readonly { icon: CountIcon; label: string; count?: number }[]
}

const tiles = (icon: CountIcon, count: number): Tiles => ({ icon, count })
const panel = (label: string, icon: CountIcon, count: number): CountPanel => ({ label, contents: [tiles(icon, count)] })
const countPanel = (label: string, icon: CountIcon, count: number): CountPanel => ({ ...panel(label, icon, count), count })
const drawPanel = (label: string, icon: CountIcon, count: number): CountPanel => ({ label, contents: [], draw: tiles(icon, count) })
const circlePanel = (label: string, icon: CountIcon, count: number, drawCircle: number): CountPanel => ({
  ...panel(label, icon, count), circle: tiles(icon, drawCircle),
})
const tree = (label: string, count: number): CountPanel => ({ ...countPanel(label, 'apple', count), base: 'tree' })
const SPACE_WORLDS = [
  { icon: 'mars', name: 'Mars' }, { icon: 'mercury', name: 'Mercure' },
  { icon: 'pluto', name: 'Pluton' }, { icon: 'planet', name: 'Saturne' },
] as const
const COMPLETION_SHAPES = [
  'completion-star-1', 'completion-star-2', 'completion-star-3', 'completion-star-4', 'completion-star-5',
] as const
const BASKET_FRUITS = [
  ['orange', 'oranges'], ['poire', 'poires'], ['banane', 'bananes'], ['fraise', 'fraises'], ['pêche', 'pêches'],
  ['citron', 'citrons'], ['kiwi', 'kiwis'], ['cerise', 'cerises'], ['prune', 'prunes'], ['figue', 'figues'],
] as const

type CollectionCardKind = { label: string; icon: CountIcon }

const FORM_CARD_KINDS: readonly CollectionCardKind[] = [
  { label: 'Carrés', icon: 'square' }, { label: 'Cœurs', icon: 'heart' },
  { label: 'Triangles', icon: 'triangle' }, { label: 'Étoiles', icon: 'star' },
]

const SHARING_CHILDREN = ['girl', 'boy', 'girl2', 'enfant-4', 'enfant-5', 'enfant-6', 'enfant-7', 'enfant-8', 'enfant-9', 'enfant-10'] as const

const ORCHARD_FRUITS: readonly CollectionCardKind[] = [
  { label: 'Pommes', icon: 'orchardApple' },
  ...BASKET_FRUITS.slice(0, 9).map(([, plural], index) => ({
    label: plural[0]!.toUpperCase() + plural.slice(1),
    icon: `basket-fruit-${index + 1}` as const,
  })),
]

const INSTRUCTION_PICTURES = new Map<string, CountIcon>([
  ['planète', 'planet'], ...SPACE_WORLDS.map(({ name, icon }) => [name.toLowerCase(), icon] as const),
  ['étoile', 'star'], ['lune', 'moon'], ['confetti', 'confetti'], ['pot', 'pot'], ['pinceau', 'brush'],
  ['pinceaux', 'brush'], ['carré', 'square'], ['cœur', 'heart'], ['triangle', 'triangle'],
  ['pomme', 'apple'], ['pommier', 'tree'], ['poisson', 'fish'], ['maison', 'house'],
  ['mouche', 'fly'], ['grenouille', 'frog'],
  ['mouton', 'mouton-1'],
  ['bonnet', 'hat'], ['moufle', 'mitten'], ['dauphin', 'dolphin'], ['orque', 'orca'],
  ['requin', 'shark'], ['otarie', 'seal'], ['chaussure', 'pair-shoe-1'], ['œuf', 'egg-group-1'],
  ...BASKET_FRUITS.map(([fruit], index): [string, CountIcon] => [fruit, `basket-fruit-${index + 1}`]),
])

const COUNTING_DIRECTIVES: Record<string, string> = {
  associe: 'associez', calcule: 'calculez', choisis: 'choisissez', compare: 'comparez', compte: 'comptez',
  complète: 'complétez', déplace: 'déplacez', dessine: 'dessinez', donne: 'donnez', écris: 'écrivez',
  entoure: 'entourez', fais: 'faites', laisse: 'laissez', mets: 'mettez', partage: 'partagez', prends: 'prenez',
  prépare: 'préparez', range: 'rangez', relie: 'reliez', trace: 'tracez', trouve: 'trouvez',
}
const FORMAL_COUNTING_DIRECTIVES = new Set(Object.values(COUNTING_DIRECTIVES))
const LEGACY_COUNTING_DIRECTIVE = new RegExp(`(^|[.!?;,:]\\s+|\\b(?:puis|et)\\s+)(${Object.keys(COUNTING_DIRECTIVES).join('|')})(?=\\s|$)`, 'giu')

export function countingInstructionParts(text: string) {
  const formal = text.replace(LEGACY_COUNTING_DIRECTIVE, (match, prefix: string, verb: string) => {
    const lower = verb.toLowerCase()
    const replacement = COUNTING_DIRECTIVES[lower]
    if (!replacement) return match
    return prefix + (verb === lower ? replacement : replacement[0]!.toUpperCase() + replacement.slice(1))
  })
  return formal.split(/(\p{L}+)/u).map(word => {
    const lower = word.toLowerCase()
    return { text: word, bold: FORMAL_COUNTING_DIRECTIVES.has(lower),
      icon: INSTRUCTION_PICTURES.get(lower) ?? (lower.endsWith('s') ? INSTRUCTION_PICTURES.get(lower.slice(0, -1)) : undefined) }
  })
}

function pictureVariants(set: CollectionPictureSet, count: number, rng: Rng) {
  const order = shuffle(rng, Array.from({ length: 10 }, (_, index) => index + 1))
  return Array.from({ length: count }, (_, index) => tiles(`${set}-${order[index % order.length]}`, 1))
}

export const CONFETTI_INSTRUCTION = 'Dessinez les confettis dans les cadres vides et comptez les confettis.'

export const COUNTING_CASES = [
  {
    id: 'moutons',
    title: 'Les moutons dans le pré',
    instructions: ['Comptez les moutons dans le pré.'],
    panels: [panel('Le pré', 'mouton-1', 120)],
    questions: [{ text: 'Combien y a-t-il de moutons ?', answer: 120 }],
  },
  {
    id: 'espace',
    title: 'Dans l’espace',
    instructions: ['Entourez 24 planètes avec une seule corde.', 'Prenez une autre corde. Entourez 19 étoiles.', 'Dessinez 17 lunes.'],
    panels: [circlePanel('Planètes', 'planet', 24, 24), circlePanel('Étoiles', 'star', 19, 19), drawPanel('17 lunes', 'moon', 17)],
  },
  {
    id: 'confettis',
    title: 'Les confettis',
    instructions: [CONFETTI_INSTRUCTION],
    panels: [drawPanel('Confettis à dessiner', 'confetti', 18)],
  },
  {
    id: 'pinceaux',
    title: 'Les pinceaux de la classe',
    instructions: [],
    panels: [
      { label: 'Les pots', contents: [tiles('potBrush', 12), tiles('pot', 9)],
        instructions: ['Chaque pot doit avoir un pinceau. Comptez les pots sans pinceau.'],
        question: { text: 'Combien de pots sont sans pinceau ?', answer: 9 } },
      { ...circlePanel('Les pinceaux à prendre', 'brush', 14, 9), instructions: [
        'Entourez les pinceaux à prendre. Mettez tous ces pinceaux dans une seule corde.',
      ] },
    ],
  },
  {
    id: 'formes',
    title: 'Une forme à la fois',
    instructions: ['Comptez les formes dans chaque cadre.', 'Écrivez le nombre dans la case.'],
    panels: FORM_CARD_KINDS.map(({ label, icon }, index) => countPanel(label, icon, [18, 12, 15, 20][index]!)),
  },
  {
    id: 'verger',
    title: 'Verger',
    instructions: ['Comptez les fruits dans chaque cadre.', 'Écrivez le nombre sur chaque étiquette.'],
    panels: ORCHARD_FRUITS.slice(0, 4).map(({ label, icon }, index) => countPanel(label, icon, [13, 16, 10, 18][index]!)),
  },
  {
    id: 'otarie',
    title: 'Les poissons de l’otarie',
    instructions: ['Comptez les poissons dans l’eau.', 'Le dauphin mange 31 poissons. L’orque mange 18 poissons. Le requin mange 27 poissons.',
      'Calculez le nombre de poissons qui restent pour l’otarie.'],
    panels: [panel('Les poissons dans l’eau', 'fish', 88)],
    animals: [{ icon: 'dolphin', label: 'Dauphin', count: 31 }, { icon: 'orca', label: 'Orque', count: 18 },
      { icon: 'shark', label: 'Requin', count: 27 }, { icon: 'seal', label: 'Otarie' }],
    questions: [{ text: 'L’otarie peut manger combien de poissons ?', answer: 12 }],
  },
  {
    id: 'dessins',
    title: 'Les dessins de la classe',
    instructions: ['Dans la classe, les filles dessinent des poissons et les garçons dessinent des maisons.',
      'Laura et Mia sont malades. Leurs dessins manquent.'],
    panels: [{ label: 'Les dessins au mur', contents: [tiles('fish', 9), tiles('house', 8)] }],
    questions: [{ text: 'Combien y a-t-il de filles dans la classe ?', answer: 11 },
      { text: 'Combien y a-t-il de garçons dans la classe ?', answer: 8 }],
  },
  {
    id: 'hiver',
    title: 'Les affaires d’hiver',
    instructions: ['Comptez les bonnets. Comptez les moufles.', 'Comparez les deux nombres.'],
    panels: [{ label: 'Sur la table', contents: [tiles('hat', 18), tiles('mitten', 21)] }],
    questions: [{ text: 'Combien de bonnets ?', answer: 18 }, { text: 'Combien de moufles ?', answer: 21 },
      { text: 'Combien y a-t-il de moufles de plus ?', answer: 3 }],
  },
  {
    id: 'paires-de-moufles',
    title: 'Des paires de moufles',
    instructions: ['Mettez les moufles par groupes de 2.', 'Une paire, c’est 2 moufles.'],
    panels: [panel('Les moufles', 'mitten', 17)],
    questions: [{ text: 'Combien de paires pouvez-vous faire ?', answer: 8 }, { text: 'Combien de moufles restent seules ?', answer: 1 }],
  },
  {
    id: 'paires-de-chaussures',
    title: 'Des paires de chaussures',
    instructions: ['Mettez les chaussures par groupes de 2.', 'Une paire, c’est 2 chaussures.'],
    panels: [panel('Les chaussures', 'pair-shoe-1', 17)],
    questions: [{ text: 'Combien de paires pouvez-vous faire ?', answer: 8 }, { text: 'Combien de chaussures restent seules ?', answer: 1 }],
  },
  {
    id: 'paquets-d-oeufs',
    title: 'Les paquets d’œufs',
    instructions: ['Faites des groupes de 4 œufs.', 'Mettez chaque groupe dans une boîte.',
      'Comptez les boîtes pleines et les œufs qui restent seuls.'],
    instructionPicture: { icon: 'eggCartonFour', alt: 'Boîte vide avec 4 places' },
    panels: [panel('Les œufs', 'egg-group-1', 14)],
    questions: [{ text: 'Combien de boîtes de 4 œufs pouvez-vous remplir ?', answer: 3 }, { text: 'Combien d’œufs restent seuls ?', answer: 2 }],
  },
  {
    id: 'collection-a-completer',
    title: 'On complète la collection',
    instructions: ['Comptez les étoiles dans le premier cadre.', 'Il faut 20 étoiles en tout. Dessinez les étoiles qui manquent.'],
    panels: [panel('Étoiles déjà dessinées', 'completion-star-1', 14), drawPanel('Étoiles à dessiner', 'completion-star-1', 6)],
    questions: [{ text: 'Combien d’étoiles avez-vous dessinées ?', answer: 6 }],
  },
  {
    id: 'paniers',
    title: 'Les deux paniers',
    instructions: ['Comptez les pommes dans le premier panier et les poires dans le deuxième.',
      'Écrivez le nombre de fruits dans les deux paniers ensemble.'],
    panels: [
      { ...countPanel('Premier panier', 'apple', 14), basket: 'appleBasket' },
      { ...countPanel('Deuxième panier', 'basket-fruit-2', 19), basket: 'fruitBasket' },
    ],
    questions: [{ text: 'Combien de fruits en tout ?', answer: 33 }],
  },
  {
    id: 'places-des-pots',
    title: 'Une place par pot',
    instructions: ['Il faut une place pour chaque pot.', 'Comptez les pots et les places. Trouvez les places libres.'],
    panels: [panel('Pots à poser', 'pot', 16), panel('Places sur l’étagère', 'square', 23)],
    questions: [{ text: 'Combien de places restent libres ?', answer: 7 }],
  },
  {
    id: 'etoiles-et-lunes',
    title: 'Des étoiles et des lunes',
    instructions: ['Associez une étoile et une lune. Faites le plus de paires possible.', 'Comptez ce qui reste sans paire.'],
    panels: [panel('Étoiles', 'star', 15), panel('Lunes', 'moon', 12)],
    questions: [{ text: 'Combien de paires ?', answer: 12 }, { text: 'Combien d’étoiles sans lune ?', answer: 3 }],
  },
  {
    id: 'pommier-le-plus-charge',
    title: 'Le pommier le plus chargé',
    instructions: ['Comptez les pommes sur chaque arbre.', 'Écrivez la lettre du pommier pour chaque question.'],
    panels: [tree('Pommier A', 17), tree('Pommier B', 20), tree('Pommier C', 14)],
    questions: [{ text: 'Quel est le pommier le plus chargé ?', answer: 'B' },
      { text: 'Quel est le pommier le moins chargé ?', answer: 'C' }],
  },
  {
    id: 'maison-a-decorer',
    title: 'Une maison à décorer',
    instructions: ['Chaque maison reçoit 2 étoiles.', 'Comptez les maisons. Dessinez assez d’étoiles pour toutes les maisons.'],
    panels: [panel('Maisons', 'house', 8), drawPanel('Étoiles à dessiner', 'star', 16)],
    questions: [{ text: 'Combien d’étoiles faut-il ?', answer: 16 }],
  },
  {
    id: 'reserve-de-peinture',
    title: 'La réserve de peinture',
    instructions: ['Il y a 4 tables. Il faut 3 pots par table.', 'Comptez les pots disponibles. Trouvez le nombre de pots qui manquent.'],
    panels: [panel('Pots disponibles', 'pot', 9)],
    questions: [{ text: 'Combien de pots manquent ?', answer: 3 }],
  },
  {
    id: 'bols-de-confettis',
    title: 'Les bols de confettis',
    instructions: ['Comptez les confettis dans chaque bol.', 'Rangez les bols en commençant par celui qui a le moins de confettis.'],
    panels: [...CONFETTI_BOWL_LETTERS.slice(0, CONFETTI_BOWL_DEFAULT)]
      .map((letter, index) => panel(`Bol ${letter}`, 'confetti', [23, 16, 19, 12][index]!)),
    questions: [{ text: 'Écrivez les lettres dans l’ordre.', answer: 'D, B, C, A' }],
  },
  {
    id: 'fete',
    title: 'On prépare la fête',
    instructions: ['Il faut 1 bonnet et 2 moufles par enfant.', 'Comptez les bonnets et les moufles. Préparez les tenues d’hiver complètes.'],
    panels: [panel('Bonnets', 'hat', 8), panel('Moufles', 'mitten', 12)],
    questions: [{ text: 'Pour combien d’enfants avez-vous une tenue complète ?', answer: 6 }],
  },
  {
    id: 'planetes-en-groupes',
    title: 'Les planètes de deux groupes',
    instructions: ['Comptez les planètes des deux groupes.', 'Déplacez des planètes de A vers B. Les deux groupes doivent avoir le même nombre de planètes.'],
    panels: [panel('Groupe A', 'planet', 16), panel('Groupe B', 'planet', 10)],
    questions: [{ text: 'Combien de planètes faut-il déplacer ?', answer: 3 }],
  },
  {
    id: 'maisons-de-la-rue',
    title: 'Les maisons de la rue',
    instructions: ['Comptez les maisons de chaque côté de la rue.', 'Le côté où il y a le moins de maisons doit en avoir autant que l’autre côté.'],
    panels: [panel('Côté A', 'house', 13), panel('Côté B', 'house', 9), drawPanel('Maisons à ajouter', 'house', 4)],
    questions: [{ text: 'Combien de maisons faut-il ajouter ?', answer: 4 }],
  },
  {
    id: 'pommes-a-partager',
    title: 'Les pommes à partager',
    instructions: ['Partagez les pommes entre 3 enfants.', 'Donnez le même nombre de pommes à chaque enfant.'],
    panels: [panel('Pommes à partager', 'orchardApple', 24)],
    questions: [{ text: 'Combien de pommes pour chaque enfant ?', answer: 8 }, { text: 'Combien de pommes reste-t-il ?', answer: 0 }],
  },
  {
    id: 'tableau-de-formes',
    title: 'Le tableau de formes',
    instructions: ['Comptez les carrés et les triangles.', 'Dessinez une étoile pour chaque carré.', 'Dessinez une lune pour chaque triangle.'],
    panels: [{ label: 'Les formes', contents: [tiles('triangle', 11), tiles('square', 8)] },
      drawPanel('Étoiles à dessiner', 'star', 8), drawPanel('Lunes à dessiner', 'moon', 11)],
  },
  {
    id: 'groupes-de-dix',
    title: 'Deux groupes de dix',
    instructions: ['Comptez les étoiles et les lunes.', 'Choisissez 10 étoiles et 10 lunes. Faites une corde autour de chaque groupe de 10.'],
    panels: [circlePanel('Étoiles', 'star', 14, 10), circlePanel('Lunes', 'moon', 13, 10)],
    questions: [{ text: 'Combien de formes restent en dehors des deux cordes ?', answer: 7 }],
  },
] as const satisfies readonly (CountingCase & { id: string })[]

export type CountingCollectionTemplate = (typeof COUNTING_CASES)[number]['id']
export const DEFAULT_COUNTING_COLLECTION_TEMPLATE = COUNTING_CASES[0].id

export function countingCollectionTemplateFor(id?: string) {
  return COUNTING_CASES.find(template => template.id === id)
}

export function isCountingCollectionCardTemplate(id?: string) {
  return id === 'formes' || id === 'confettis' || id === 'verger' || id === 'tableau-de-formes' || id === 'groupes-de-dix'
}

export const COUNT_COLLECTION_SUPPORT_MAX = 2

export function isCountingCollectionSupportTemplate(id?: string): id is 'hiver' | 'paires-de-moufles' | 'paires-de-chaussures' {
  return id === 'hiver' || id === 'paires-de-moufles' || id === 'paires-de-chaussures'
}

const twoQuestionCollections = new Set([
  'paquets-d-oeufs', 'paniers', 'places-des-pots', 'etoiles-et-lunes', 'maison-a-decorer',
  'reserve-de-peinture', 'fete', 'planetes-en-groupes', 'maisons-de-la-rue', 'pommes-a-partager', 'tableau-de-formes',
])

export function countingCollectionQuestionLimit(id?: string): number | undefined {
  if (id && twoQuestionCollections.has(id)) return 2
  if (id === 'collection-a-completer') return 3
  return undefined
}

export function countingCollectionPageSize(id?: string, a5 = false) {
  if (id === 'moutons' || id === 'pommes-a-partager' || id === 'dessins' || id === 'pommier-le-plus-charge' || isCountingCollectionSupportTemplate(id)) return 1
  if (id === 'tableau-de-formes') return 2
  if (id === 'groupes-de-dix') return COUNT_TEN_GROUP_MAX
  if (isCountingCollectionCardTemplate(id)) return 8
  if (id === 'collection-a-completer') return a5 ? 2 : 3
  if (id === 'pinceaux' || id === 'places-des-pots' || id === 'maison-a-decorer' || id === 'fete') return a5 ? 1 : 2
  if (id === 'espace' || id === 'planetes-en-groupes') return 2
  const template: CountingCase | undefined = countingCollectionTemplateFor(id)
  if (!a5 && template?.panels.length === 1 && !template.animals && (template.questions?.length ?? 0) <= 2) return 2
  return 1
}

export function countingCollectionDefaultCount(id: CountingCollectionTemplate) {
  if (id === 'bols-de-confettis') return CONFETTI_BOWL_DEFAULT
  if (id === 'collection-a-completer') return 3
  if (id === 'tableau-de-formes') return 2
  if (id === 'formes' || id === 'confettis') return 8
  if (id === 'verger') return 4
  if (id === 'pommier-le-plus-charge') return APPLE_TREE_DEFAULT
  if (id === 'pinceaux' || id === 'planetes-en-groupes' || id === 'groupes-de-dix') return 2
  return 1
}

export function countingCollectionBowlCount(count: number) {
  return count < 2 ? CONFETTI_BOWL_DEFAULT : Math.min(CONFETTI_BOWL_LETTERS.length, Math.round(count))
}

export function countingCollectionAppleTreeCount(count: number, quantities?: Readonly<Record<string, number>>) {
  const value = count >= APPLE_TREE_MIN ? count : quantities?.['1:pommier-le-plus-charge:pommiers'] ?? APPLE_TREE_DEFAULT
  return Math.min(APPLE_TREE_LETTERS.length, Math.max(APPLE_TREE_MIN, Math.round(value)))
}

const eggCartonSizes = [4, 6, 8, 10, 12]
type CollectionRecipe = {
  id: CountingCollectionTemplate
  key: number
  seed: number
  index: number
  range: Pick<NumberRange, 'min' | 'max'>
  completionShape?: (typeof COMPLETION_SHAPES)[number]
  pairPicture?: number
  cardKind?: CollectionCardKind
  groupCount?: number
  linkedCount?: number
  basketApple?: CollectionPictureVariant
}

type ResolveQuantity = (field: string, label: string, fallback?: number, min?: number, max?: number, step?: number, choices?: readonly number[]) => number

function varyCountingCase(entry: CountingCase, rng: Rng, index: number, quantity: ResolveQuantity,
  range: Pick<NumberRange, 'min' | 'max'>,
  completionShape?: (typeof COMPLETION_SHAPES)[number], pairPicture?: number, cardKind?: CollectionCardKind,
  groupCount?: number): CountingCase {
  const unique = (count: number, max: number) => distinctRangeValues(rng, count, range.min, Math.min(range.max, max))
  const countPanels = (values: readonly number[]): CountingCase => ({
    ...entry, panels: entry.panels.map((part, i) => {
      const value = values[i] ?? part.count ?? part.contents[0]?.count ?? part.draw?.count ?? 0
      return { ...part,
        label: part.draw ? part.label.replace(/^\d+/u, String(value)) : part.label,
        contents: part.contents.map((group) => ({ ...group, count: value })),
        ...(part.count != null && { count: value }),
        ...(part.draw && { draw: { ...part.draw, count: value } }),
        ...(part.circle && { circle: { ...part.circle, count: Math.min(value, part.circle.count) } }),
      }
    }),
  })
  const answers = (counts: readonly (number | string)[]) =>
    entry.questions?.map((question, i) => ({ ...question, answer: counts[i] ?? question.answer }))
  switch (entry.id) {
    case 'moutons': {
      const count = quantity('moutons', 'Nombre de moutons', undefined, 1, COUNTING_COLLECTION_MAX)
      return { ...entry, panels: [{ ...entry.panels[0]!, contents: pictureVariants('mouton', count, rng) }], questions: answers([count]) }
    }
    case 'espace': {
      const world = pick(rng, SPACE_WORLDS)
      const planetTotal = quantity('planetes', `Images de ${world.name}`, undefined, 1, 40)
      const planets = quantity('planetes-a-entourer', 'Planètes à entourer', int(rng, 1, Math.max(1, planetTotal - 1)), 1, planetTotal)
      const starTotal = quantity('etoiles', 'Étoiles illustrées', undefined, 1, 40)
      const stars = quantity('etoiles-a-entourer', 'Étoiles à entourer', int(rng, 1, Math.max(1, starTotal - 1)), 1, starTotal)
      const moons = quantity('lunes', 'Lunes à dessiner', undefined, 1, 32)
      return { ...entry,
        instructions: [],
        panels: [
          { ...circlePanel(world.name, world.icon, planetTotal, planets),
            instructions: [`Entourez ${planets} image${planets === 1 ? '' : 's'} de ${world.name} avec une seule corde.`] },
          { ...circlePanel('Étoiles', 'star', starTotal, stars),
            instructions: [`Prenez une autre corde. Entourez ${stars} étoile${stars === 1 ? '' : 's'}.`] },
          { ...drawPanel(`${moons} lune${moons === 1 ? '' : 's'}`, 'moon', moons),
            instructions: [`Dessinez ${moons} lune${moons === 1 ? '' : 's'}.`] },
        ] }
    }
    case 'confettis': {
      const draw = index % 2 === 0
      const label = draw ? 'Confettis à dessiner' : 'Confettis à compter'
      const amount = quantity('collection-1', label)
      return { ...entry,
        panels: [draw ? drawPanel(label, 'confetti', amount) : countPanel(label, 'confetti', amount)],
      }
    }
    case 'pinceaux': {
      const [pots, brushes] = entry.panels
      const filled = quantity('pots-pleins', 'Pots avec pinceau', undefined, 1, 25)
      const empty = quantity('pots-vides', 'Pots sans pinceau', undefined, 1, 25)
      const available = quantity('pinceaux-disponibles', 'Pinceaux à montrer', undefined, empty, 40)
      return { ...entry, panels: [
        { ...pots!, contents: [tiles('potBrush', filled), tiles('pot', empty)], question: { ...pots!.question!, answer: empty } },
        { ...brushes!, ...circlePanel(brushes!.label, 'brush', available, empty) },
      ] }
    }
    case 'formes':
    case 'verger': {
      const { label, icon } = cardKind ?? pick(rng, entry.id === 'formes' ? FORM_CARD_KINDS : ORCHARD_FRUITS)
      const count = quantity('collection-1', label)
      return { ...entry, panels: [countPanel(label, icon, count)] }
    }
    case 'otarie': {
      const fish = quantity('poissons', 'Poissons dans l’eau', undefined, 1, 120)
      const dolphin = quantity('dauphin', 'Poissons mangés par le dauphin', int(rng, 0, Math.floor(fish / 3)), 0, fish)
      const orca = quantity('orque', 'Poissons mangés par l’orque', int(rng, 0, Math.floor((fish - dolphin) / 2)), 0, fish - dolphin)
      const shark = quantity('requin', 'Poissons mangés par le requin', int(rng, 0, Math.max(0, fish - dolphin - orca - 1)), 0, fish - dolphin - orca)
      const amounts = [dolphin, orca, shark]
      const fishAmount = (n: number) => `${n} poisson${n > 1 ? 's' : ''}`
      return { ...countPanels([fish]),
        instructions: [entry.instructions[0]!, `Le dauphin mange ${fishAmount(dolphin)}. L’orque mange ${fishAmount(orca)}. Le requin mange ${fishAmount(shark)}.`, entry.instructions[2]!],
        animals: entry.animals?.map((animal, i) => i < amounts.length ? { ...animal, count: amounts[i] } : animal),
        questions: answers([fish - dolphin - orca - shark]) }
    }
    case 'dessins': {
      const fish = quantity('poissons', 'Dessins de poissons', undefined, 1, 28)
      const houses = quantity('maisons', 'Dessins de maisons', undefined, 1, 28)
      return { ...entry, panels: [{ label: 'Les dessins au mur',
        contents: shuffle(rng, [...pictureVariants('classroom-fish', fish, rng), ...pictureVariants('classroom-house', houses, rng)]) }],
        questions: answers([fish + 2, houses])?.slice(index % 2, index % 2 + 1) }
    }
    case 'hiver': {
      const hats = quantity('bonnets', 'Bonnets', undefined, 1, 35)
      const mittens = quantity('moufles', 'Moufles', undefined, hats, 48)
      return { ...entry, panels: [{ label: 'Sur la table',
        contents: shuffle(rng, [...pictureVariants('winter-hat', hats, rng), ...pictureVariants('winter-mitten', mittens, rng)]) }],
        questions: answers([hats, mittens, mittens - hats]) }
    }
    case 'paires-de-moufles':
    case 'paires-de-chaussures': {
      const mittens = entry.id === 'paires-de-moufles'
      const total = quantity(mittens ? 'moufles' : 'chaussures', mittens ? 'Moufles' : 'Chaussures', undefined, 1, 42)
      const variant = pairPicture ?? int(rng, 1, 10)
      const icon: CollectionPictureVariant = mittens ? `winter-mitten-${variant}` : `pair-shoe-${variant}`
      return { ...entry, panels: [panel(entry.panels[0]!.label, icon, total)],
        questions: answers([Math.floor(total / 2), total % 2]) }
    }
    case 'paquets-d-oeufs': {
      const size = quantity('oeufs-par-boite', 'Œufs par boîte', pick(rng, eggCartonSizes), 4, 12, 2, eggCartonSizes)
      const total = quantity('oeufs', 'Œufs illustrés', undefined, 1, 40)
      const icon = `egg-group-${int(rng, 1, 10)}` as const
      return { ...entry,
        eggCartonSize: size,
        instructions: [`Faites des groupes de ${size} œufs.`, ...entry.instructions.slice(1)],
        instructionPicture: size === 4 ? entry.instructionPicture : undefined,
        panels: [panel('Les œufs', icon, total)],
        questions: [{ text: `Combien de boîtes de ${size} œufs pouvez-vous remplir ?`, answer: Math.floor(total / size) },
          { text: 'Combien d’œufs restent seuls ?', answer: total % size }],
      }
    }
    case 'collection-a-completer': {
      const shown = quantity('formes', 'Étoiles déjà dessinées')
      const limit = quantity('total', 'Étoiles au total', shown + int(rng, 1, 5), shown + 1, 45)
      const icon = completionShape ?? pick(rng, COMPLETION_SHAPES)
      return { ...entry,
        instructions: [`Dessinez les étoiles qui manquent pour en avoir ${limit}.`],
        panels: [panel('Étoiles déjà dessinées', icon, shown), drawPanel('Étoiles à dessiner', icon, limit - shown)],
        questions: [{ text: 'Combien d’étoiles avez-vous dessinées ?', answer: limit - shown }],
      }
    }
    case 'paniers': {
      const fruit = int(rng, 1, BASKET_FRUITS.length)
      const apples = quantity('panier-a', 'Pommes du premier panier', undefined, 1, BASKET_INTERIOR.length)
      const others = quantity('panier-b', 'Fruits du deuxième panier', undefined, 1, BASKET_INTERIOR.length)
      return { ...entry,
        instructions: [`Comptez les pommes dans le premier panier et les ${BASKET_FRUITS[fruit - 1]![1]} dans le deuxième.`,
          'Écrivez le nombre de fruits dans les deux paniers ensemble.'],
        panels: [
          { ...countPanel('Premier panier', 'apple', apples), basket: 'appleBasket' },
          { ...countPanel('Deuxième panier', `basket-fruit-${fruit}`, others), basket: 'fruitBasket' },
        ],
        questions: [{ text: 'Combien de fruits en tout ?', answer: apples + others }],
      }
    }
    case 'places-des-pots': {
      const rows = quantity('etages', 'Nombre d’étages', Math.min(4, range.max), 1, 8)
      const pots = quantity('pots', 'Pots rangés', undefined, 1, 32)
      const places = quantity('places', 'Places sur l’étagère', undefined, Math.max(pots, rows), 39)
      const columns = Math.ceil(places / rows)
      const occupied = new Set(shuffle(rng, Array.from({ length: places }, (_, index) => index)).slice(0, pots))
      return { ...entry,
        instructions: ['Comptez les pots déjà rangés sur l’étagère. Comptez les places libres.'],
        panels: [{ ...panel('L’étagère', 'pot', pots), shelf: { columns, rows,
          positions: Array.from({ length: places }, (_, index) => occupied.has(index)),
        } }],
        questions: answers([places - pots]),
      }
    }
    case 'etoiles-et-lunes': {
      const stars = quantity('etoiles', 'Étoiles', undefined, 1, 40)
      const moons = quantity('lunes', 'Lunes', undefined, 1, stars)
      return { ...countPanels([stars, moons]), questions: answers([moons, stars - moons]) }
    }
    case 'pommier-le-plus-charge': {
      const treeCount = groupCount ?? APPLE_TREE_DEFAULT
      const letters = [...APPLE_TREE_LETTERS.slice(0, treeCount)]
      const distinct = unique(treeCount, APPLE_CANOPY.length)
      const panels = letters.map((letter, i) => {
        const count = quantity(`collection-${i + 1}`, `Cadre ${i + 1} · Pommier ${letter}`, distinct[i], 1, APPLE_CANOPY.length)
        return { ...panel(`Pommier ${letter}`, 'apple', count), base: 'tree' as const }
      })
      const values = panels.map(part => part.contents[0]!.count)
      const max = Math.max(...values)
      const min = Math.min(...values)
      const most = letters.filter((_, i) => values[i] === max)
      const least = letters.filter((_, i) => values[i] === min)
      return { ...entry, panels, questions: answers([most.join(' et '), least.join(' et ')]),
        instructions: most.length > 1 || least.length > 1
          ? [entry.instructions[0]!, 'Écrivez toutes les lettres qui répondent à chaque question.'] : entry.instructions }
    }
    case 'bols-de-confettis': {
      const letters = [...CONFETTI_BOWL_LETTERS.slice(0, groupCount ?? CONFETTI_BOWL_DEFAULT)]
      const distinct = unique(letters.length, 30)
      const values = letters.map((letter, index) => quantity(`collection-${index + 1}`, `Bol ${letter}`, distinct[index]))
      const order = [...values.keys()].sort((x, y) => values[x]! - values[y]!).map(i => letters[i])
      const panels = letters.map((letter, index) => panel(`Bol ${letter}`, 'confetti', values[index]!))
      const instructions = new Set(values).size === values.length ? entry.instructions
        : [...entry.instructions, 'Si deux bols ont le même nombre, écrivez leurs lettres dans l’ordre alphabétique.']
      return { ...entry, panels, instructions, questions: answers([order.join(', ')]) }
    }
    case 'maison-a-decorer': {
      const houses = quantity('maisons', 'Maisons à décorer', undefined, 1, 25)
      return { ...countPanels([houses, houses * 2]), questions: answers([houses * 2]) }
    }
    case 'reserve-de-peinture': {
      const stockTarget = Math.max(range.min, Math.min(range.max, COUNTING_COLLECTION_RANGE.max))
      const minTables = Math.min(8, Math.max(3, Math.ceil(stockTarget / 6)))
      const tables = quantity('tables', 'Tables', int(rng, minTables, Math.max(minTables, 5)), 1, 8)
      const minPerTable = Math.min(6, Math.max(3, Math.ceil(stockTarget / tables)))
      const perTable = quantity('pots-par-table', 'Pots par table', int(rng, minPerTable, Math.max(minPerTable, 4)), 1, 6)
      const needed = tables * perTable
      const pots = quantity('pots', 'Pots disponibles', undefined, 0, needed)
      return { ...countPanels([pots]), paintTableCount: tables,
        instructions: [`Il y a ${tables} table${tables > 1 ? 's' : ''}. Il faut ${perTable} pot${perTable > 1 ? 's' : ''} par table.`, entry.instructions[1]!],
        questions: answers([needed - pots]) }
    }
    case 'fete': {
      const hats = quantity('bonnets', 'Bonnets', undefined, 1, 35)
      const mittens = quantity('moufles', 'Moufles', undefined, 1, 45)
      return { ...countPanels([hats, mittens]), questions: answers([Math.min(hats, Math.floor(mittens / 2))]) }
    }
    case 'planetes-en-groupes': {
      const world = pick(rng, SPACE_WORLDS)
      const first = quantity('groupe-a', 'Planètes du groupe A', undefined, 1, 40)
      const second = quantity('groupe-b', 'Planètes du groupe B', undefined, first % 2 === 0 ? 2 : 1, first, 2)
      return { ...entry,
        instructions: [`Comptez les images de ${world.name} dans les deux groupes.`,
          'Déplacez des images de A vers B. Les deux groupes doivent avoir le même nombre.'],
        panels: [panel('Groupe A', world.icon, first), panel('Groupe B', world.icon, second)],
        questions: [{ text: 'Combien d’images faut-il déplacer ?', answer: (first - second) / 2 }],
      }
    }
    case 'maisons-de-la-rue': {
      const first = quantity('cote-a', 'Maisons du côté A')
      const second = quantity('cote-b', 'Maisons du côté B')
      const difference = Math.abs(first - second)
      return { ...countPanels([first, second, difference]), instructions: [...entry.instructions,
        'Dessinez les maisons qui manquent dans le cadre du bas.'], questions: answers([difference]) }
    }
    case 'pommes-a-partager': {
      const childCount = quantity('enfants', 'Nombre d’enfants', 3, 2, 6, 1, [2, 3, 4, 5, 6])
      const children = shuffle(rng, SHARING_CHILDREN).slice(0, childCount)
      const apples = quantity('pommes', 'Pommes à partager', undefined, 1, 100)
      return { ...countPanels([apples]), children,
        instructions: [`Partagez les pommes entre ${childCount} enfants.`, entry.instructions[1]!, 'Laissez de côté les pommes qui restent.'],
        questions: answers([Math.floor(apples / childCount), apples % childCount]) }
    }
    case 'tableau-de-formes': {
      const triangles = quantity('triangles', 'Triangles illustrés')
      const squares = quantity('carres', 'Carrés illustrés')
      return { ...entry, panels: [{ label: 'Les formes', contents: [tiles('triangle', triangles), tiles('square', squares)] },
        drawPanel('Étoiles à dessiner', 'star', squares), drawPanel('Lunes à dessiner', 'moon', triangles)] }
    }
    case 'groupes-de-dix': {
      const groups = Array.from({ length: groupCount ?? 2 }, (_, groupIndex) => {
        const stars = groupIndex % 2 === 0
        const label = stars ? 'Étoiles' : 'Lunes'
        const key = groupIndex === 0 ? 'etoiles' : groupIndex === 1 ? 'lunes' : `groupe-${groupIndex + 1}`
        const total = quantity(key, `Groupe ${groupIndex + 1} · ${label}`, undefined, 10, 36)
        return circlePanel(label, stars ? 'star' : 'moon', total, 10)
      })
      const leftover = groups.reduce((sum, group) => sum + group.contents[0]!.count - 10, 0)
      return { ...entry, panels: groups,
        instructions: ['Dans chaque cadre, entourez 10 formes avec une corde.'],
        questions: [{ text: 'Combien de formes restent en dehors des cordes en tout ?', answer: leftover }],
      }
    }
    default:
      return entry
  }
}

// Les points délimitent l’intérieur des silhouettes et servent de repli.
const APPLE_CANOPY = [
  { y: .15, x: [.44, .55] },
  { y: .26, x: [.33, .44, .55, .66] },
  { y: .37, x: [.25, .36, .47, .58, .69] },
  { y: .48, x: [.22, .33, .44, .55, .66, .77] },
  { y: .59, x: [.22, .33, .44, .55, .66, .77] },
  { y: .69, x: [.28, .39, .50, .61, .72] },
].flatMap(({ x, y }) => x.map(value => ({ x: value, y })))

function scatterFruit(count: number, rng: Rng, basket: boolean) {
  const inside = basket
    ? ({ x, y }: { x: number; y: number }) => ((x - .5) / .35) ** 2 + ((y - .5) / .31) ** 2 <= 1
    : ({ x, y }: { x: number; y: number }) => y <= .71 && ((x - .5) / .30) ** 2 + ((y - .47) / .34) ** 2 <= 1
  const fruitWidth = basket ? .08 : .058
  const ratio = basket ? 1.85 : 1426 / 1049
  for (const scale of [1, .88, .76, .64]) {
    const width = fruitWidth * scale + .004
    const positions = findCountingPositions(count, { x: 1, y: 1 }, { x: width, y: width * ratio }, rng, inside)
    if (positions) return { positions, scale }
  }
  return { positions: shuffle(rng, basket ? BASKET_INTERIOR : APPLE_CANOPY).slice(0, count), scale: .64 }
}

const BASKET_INTERIOR = [
  { y: .26, x: [.32, .41, .50, .59, .68] },
  { y: .42, x: [.185, .275, .365, .455, .545, .635, .725, .815] },
  { y: .58, x: [.185, .275, .365, .455, .545, .635, .725, .815] },
  { y: .74, x: [.32, .41, .50, .59, .68] },
].flatMap(({ x, y }) => x.map(value => ({ x: value, y })))

export function placeCountingPanelImages(panel: CountPanel, rng: Rng): CountPanel {
  if (panel.basket) {
    const count = panel.contents.reduce((sum, group) => sum + group.count, 0)
    const { positions, scale } = scatterFruit(count, rng, true)
    return { ...panel, basketPositions: positions, fruitScale: scale }
  }
  if (panel.base === 'tree') {
    const count = panel.contents[0]?.count ?? 0
    const { positions, scale } = scatterFruit(count, rng, false)
    return { ...panel, applePositions: positions, fruitScale: scale }
  }
  if (!panel.circle) return panel
  const target = panel.circle.count
  const remaining = panel.contents.reduce((sum, group) => sum + group.count, 0) - target
  if (panel.circle.icon === 'brush') {
    const total = target + remaining
    return { ...panel, circleLayout: {
      columns: total,
      rows: 1,
      rope: { x: (panel.circleLayout ? panel.circleLayout.rope.x > 0 : rng() < .5) ? remaining : 0, columns: target },
      symbolWidth: .8,
      symbolHeight: .92,
      positions: Array.from({ length: total }, (_, index) => ({ x: index + .5, y: .5 })),
    } }
  }
  const groupColumns = Math.ceil(Math.sqrt(target * 1.6))
  const rows = Math.ceil(target / groupColumns)
  const spareColumns = Math.ceil(remaining / rows)
  const spareOnLeft = rng() < 0.5
  const groupX = spareOnLeft ? spareColumns : 0
  const spareX = spareOnLeft ? 0 : groupColumns
  const group = scatterCountingObjectsInArea(target, groupColumns, rows, rng, .46)
  const spare = remaining > 0 ? scatterCountingObjectsInArea(remaining, spareColumns, rows, rng, .46) : undefined
  return { ...panel, circleLayout: {
    columns: groupColumns + spareColumns, rows, rope: { x: groupX, columns: groupColumns },
    symbolWidth: Math.min(group.symbolWidth, spare?.symbolWidth ?? Infinity),
    symbolHeight: Math.min(group.symbolHeight ?? group.symbolWidth, spare?.symbolHeight ?? spare?.symbolWidth ?? Infinity),
    positions: [...group.positions.map(({ x, y }) => ({ x: x + groupX, y })),
      ...(spare?.positions.map(({ x, y }) => ({ x: x + spareX, y })) ?? [])],
  } }
}

function withPictureVariants(exercise: CountingCase, rng: Rng, basketApple?: CollectionPictureVariant): CountingCase {
  const pictures: Partial<Record<CountIcon, CountIcon>> = {
    apple: exercise.panels.some(panel => panel.base === 'tree') ? 'orchardApple' : basketApple ?? `basket-apple-${int(rng, 1, 10)}`,
    fish: `classroom-fish-${int(rng, 1, 10)}`, house: `classroom-house-${int(rng, 1, 10)}`,
    pot: `paint-pot-${int(rng, 1, 5)}`, brush: `paint-brush-${int(rng, 1, 5)}`,
    star: `space-star-${int(rng, 1, 5)}`, moon: `space-moon-${int(rng, 1, 5)}`,
    hat: `winter-hat-${int(rng, 1, 10)}`, mitten: `winter-mitten-${int(rng, 1, 10)}`,
    confetti: pick(rng, ['confetti', 'confetti-diamond', 'confetti-flower'] as const),
  }
  const usedIcons = new Set(exercise.panels.flatMap(panel => [
    ...panel.contents.map(group => group.icon), ...(panel.draw ? [panel.draw.icon] : []),
  ]))
  if (usedIcons.has('potBrush')) { usedIcons.add('pot'); usedIcons.add('brush') }
  return { ...exercise, pictures: Object.fromEntries(Object.entries(pictures)
    .filter(([icon]) => usedIcons.has(icon as CountIcon))) }
}

export function groupCountingCollectionSupports(items: MathItem[]): MathItem[] {
  const first = items[0]
  const exercise = first?.countingCase
  if (!exercise || !isCountingCollectionSupportTemplate(exercise.id) ||
      !items.every(item => item.countingCase?.id === exercise.id) ||
      items.length === 1 && exercise.panels.length > 1) return items

  const cases = items.slice(0, COUNT_COLLECTION_SUPPORT_MAX).map(item => item.countingCase!)
  const panels = cases.flatMap(entry => entry.panels).slice(0, COUNT_COLLECTION_SUPPORT_MAX)
  const objects = panels.flatMap(panel => panel.contents)
  const total = objects.reduce((sum, group) => sum + group.count, 0)
  const hats = objects.filter(({ icon }) => icon === 'hat' || icon.startsWith('winter-hat-'))
    .reduce((sum, group) => sum + group.count, 0)
  const shoes = exercise.id === 'paires-de-chaussures'
  const pairObject = shoes ? 'chaussures' : 'moufles'
  const questions = exercise.id === 'hiver' ? [
    { text: 'Combien de bonnets en tout ?', answer: hats },
    { text: 'Combien de moufles en tout ?', answer: total - hats },
    { text: 'Combien y a-t-il de moufles de plus ?', answer: total - 2 * hats },
  ] : [
    { text: `Combien de ${pairObject} en tout ?`, answer: total },
    { text: 'Combien de paires pouvez-vous faire ?', answer: Math.floor(total / 2) },
    { text: `Combien de ${pairObject} restent seules ?`, answer: total % 2 },
  ]
  const quantityFields = cases.flatMap((entry, index) => (entry.quantityFields ?? []).map(field => cases.length === 1 ? field : {
    ...field, label: `${shoes ? 'Tapis' : 'Table'} ${index + 1} · ${field.label}`,
  }))
  return [{ ...first, countingCase: { ...exercise, panels, questions, quantityFields,
    recipes: cases.flatMap(entry => entry.recipes ?? []) }, answer: questions.map(({ answer }) => answer).join(' · ') }]
}

export function countingCollectionItems(count: number, source: Rng, templateId?: string, quantities?: Readonly<Record<string, number>>,
  range: Pick<NumberRange, 'min' | 'max'> = COUNTING_COLLECTION_RANGE): MathItem[] {
  const rng = createRng(int(source, 1, 2 ** 31 - 2))
  const selected = countingCollectionTemplateFor(templateId)
  const groupedSupports = isCountingCollectionSupportTemplate(selected?.id)
  const shapeTable = selected?.id === 'tableau-de-formes'
  const tenGroups = selected?.id === 'groupes-de-dix'
  const appleTrees = selected?.id === 'pommier-le-plus-charge'
  const confettiBowls = selected?.id === 'bols-de-confettis'
  const linkedCards = shapeTable || tenGroups
  const questionLimit = countingCollectionQuestionLimit(selected?.id) ?? count
  const linkedCount = tenGroups ? Math.min(COUNT_TEN_GROUP_MAX, Math.max(2, count)) : Math.min(count, questionLimit)
  const countLimit = linkedCards || appleTrees || confettiBowls ? 1 : groupedSupports ? COUNT_COLLECTION_SUPPORT_MAX : questionLimit
  const groupCount = appleTrees ? countingCollectionAppleTreeCount(count, quantities)
    : confettiBowls ? countingCollectionBowlCount(count) : tenGroups ? linkedCount : undefined
  const cases = selected ? Array.from({ length: Math.min(count, countLimit) }, () => selected)
    : count >= COUNTING_CASES.length ? COUNTING_CASES : shuffle(rng, COUNTING_CASES).slice(0, count)
  const completionShapes = selected?.id === 'collection-a-completer' ? shuffle(rng, COMPLETION_SHAPES) : undefined
  const pairPicture = selected?.id.startsWith('paires-de-') ? int(rng, 1, 10) : undefined
  const cardKinds = selected?.id === 'formes' ? shuffle(rng, [...FORM_CARD_KINDS, ...FORM_CARD_KINDS])
    : selected?.id === 'verger' ? shuffle(rng, ORCHARD_FRUITS) : undefined
  const basketApple = cases.some(entry => entry.id === 'paniers') ? `basket-apple-${int(rng, 1, 10)}` as const : undefined
  const recipes = cases.map((entry, index): CollectionRecipe => ({
    id: entry.id, key: index + 1, index: selected ? index : 0, seed: int(rng, 1, 2 ** 31 - 2), range,
    completionShape: completionShapes?.[index % COMPLETION_SHAPES.length], pairPicture,
    cardKind: cardKinds?.[index % cardKinds.length], groupCount, linkedCount: linkedCards ? linkedCount : undefined,
    basketApple: entry.id === 'paniers' ? basketApple : undefined,
  }))
  const variations = recipes.map(recipe => renderCountingCollection(recipe, quantities))
  if (variations.some(items => items.length === 0)) return []
  const items = variations.flat()
  return groupedSupports ? groupCountingCollectionSupports(items) : items
}

function renderCountingCollection(recipe: CollectionRecipe, quantities?: Readonly<Record<string, number>>): MathItem[] {
  const entry = countingCollectionTemplateFor(recipe.id)
  if (!entry) return []
  const rng = createRng(recipe.seed)
  const { range, linkedCount } = recipe
  let incompatible = false
  let manual = false
  const quantityFields: CountingCollectionQuantityField[] = []
  const resolve: ResolveQuantity = (field, label, fallback, min = 1, max = 30, step = 1, choices) => {
    const key = `${recipe.key}:${recipe.id}:${field}`
    const override = quantities?.[key]
    const explicit = typeof override === 'number' && Number.isFinite(override)
    manual ||= explicit
    const upper = Math.floor((max - min) / step)
    const first = Math.max(0, Math.ceil((range.min - min) / step))
    const last = Math.min(upper, Math.floor((range.max - min) / step))
    if (!manual && fallback === undefined && first > last) incompatible = true
    const generated = fallback ?? (first <= last ? min + step * int(rng, first, last) : min)
    const requested = explicit ? override : generated
    const value = min + step * Math.min(upper, Math.max(0, Math.round((requested - min) / step)))
    quantityFields.push({ key, label, value, min, max: min + step * upper, ...(step > 1 && { step }), ...(choices && { choices }) })
    return value
  }
  const variation = { ...varyCountingCase(entry, rng, recipe.index, resolve, range,
    recipe.completionShape, recipe.pairPicture, recipe.cardKind, recipe.groupCount), quantityFields, recipes: [recipe] }
  if (incompatible) return []
  const linked = linkedCount === undefined ? [variation] : variation.panels.slice(0, linkedCount).map((part, index) => ({
    ...variation, panels: [part], linkedPanel: index,
    instructions: recipe.id === 'tableau-de-formes' ? variation.instructions.slice(0, linkedCount) : variation.instructions,
    questions: index === Math.min(linkedCount, variation.panels.length) - 1 ? variation.questions : undefined,
    quantityFields: recipe.id === 'groupes-de-dix' ? quantityFields.slice(index, index + 1)
      : index === 0 ? quantityFields : [],
  }))
  return linked.map(variation => {
    const exercise = withPictureVariants(variation, rng, recipe.basketApple)
    const wide = exercise.id === 'maisons-de-la-rue' || exercise.panels.length === 1 && !isCountingCollectionCardTemplate(exercise.id)
    const panels = exercise.panels.map(source => {
      const part = placeCountingPanelImages(source, rng)
      if (part.base || part.basket || part.circle || part.draw || part.shelf) return part
      const count = part.contents.reduce((sum, group) => sum + group.count, 0)
      if (exercise.id === 'moutons') return { ...part, scatterLayout: scatterCountingObjects(count, .83, rng, .53) }
      if (exercise.id === 'pinceaux') return { ...part, scatterLayout: scatterPaintPots(count, rng) }
      const scatterHeight = wide ? undefined : NARROW_COUNTING_SYMBOL_HEIGHT
      return count > 1 ? { ...part, scatterLayout: scatterCountingObjects(count, wide ? 3 : 1.6, rng, scatterHeight) } : part
    })
    return {
      layout: 'text', hideItemNumber: true,
      countingCase: { ...exercise, panels },
      answer: [
        ...(exercise.questions ?? []).map(question => String(question.answer)),
        ...panels.flatMap(panel => [panel.question?.answer, panel.count, panel.draw?.count, panel.circle?.count].filter(value => value != null)),
        ...(exercise.matching?.links ?? []),
      ].join(' · '),
    }
  })
}

export function changeCountingCollection(items: MathItem[], index: number, edit: { key: string; value: number } | { seed: number }) {
  const exercise = items[index]?.countingCase
  if (!exercise?.recipes?.length) return
  const recipes = exercise.recipes
  const linked = exercise.linkedPanel !== undefined
  const isRelated = (item: MathItem) => linked && item.countingCase?.linkedPanel !== undefined &&
    item.countingCase.recipes?.[0]?.key === recipes[0]?.key
  const quantities = Object.fromEntries(items.flatMap((item, position) => index === position || isRelated(item)
    ? item.countingCase?.quantityFields?.map(({ key, value }) => [key, value]) ?? [] : []))
  if ('key' in edit) quantities[edit.key] = edit.value
  const next = recipes.map((recipe, position) => 'key' in edit
    ? renderCountingCollection(recipe, quantities)
    : renderCountingCollection({ ...recipe, seed: edit.seed + position }))
  if (next.some(group => !group.length)) return
  const replacement = linked ? next.flat() : groupCountingCollectionSupports(next.flat())
  return items.map((item, position) => {
    const panel = item.countingCase?.linkedPanel
    const updated = isRelated(item) ? replacement[panel!] : position === index ? replacement[0] : undefined
    return updated ? { ...item, ...updated } : item
  })
}
