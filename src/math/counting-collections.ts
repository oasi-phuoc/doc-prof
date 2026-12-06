import { int, pick, shuffle, type Rng } from './rng'
import type { MathItem } from './types'

export const COUNT_COLLECTIONS = 'nombres-denombrer-collections'
export const COLLECTION_ART = '/lib/images/maths/collections/'

export const COUNT_PICTURES = {
  planet: COLLECTION_ART + 'planete-anneaux.webp',
  mars: COLLECTION_ART + 'mars.webp',
  mercury: COLLECTION_ART + 'mercure.webp',
  pluto: COLLECTION_ART + 'pluton.webp',
  star: COLLECTION_ART + 'etoile-cinq-pointes.webp',
  moon: COLLECTION_ART + 'lune-croissant.webp',
  pot: COLLECTION_ART + 'pot-de-peinture.webp',
  brush: COLLECTION_ART + 'pinceau-fin.webp',
  apple: COLLECTION_ART + 'pomme-du-verger.webp',
  orchardApple: COLLECTION_ART + 'pomme-du-verger.webp',
  appleBasket: COLLECTION_ART + 'panier-pommes.webp',
  fruitBasket: COLLECTION_ART + 'panier-fruits.webp',
  road: COLLECTION_ART + 'rue-vue-du-dessus.webp',
  tree: COLLECTION_ART + 'pommier-sans-fruit.webp',
  costume: COLLECTION_ART + 'costume-uni.webp',
  fish: COLLECTION_ART + 'classroom-fish-1.webp',
  house: COLLECTION_ART + 'classroom-house-1.webp',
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

type CollectionPictureSet = 'classroom-house' | 'classroom-fish' | 'winter-hat' | 'winter-mitten' |
  'pair-shoe' | 'egg-group' | 'basket-apple' | 'basket-fruit' | 'paint-pot' | 'paint-brush' | 'space-star' | 'space-moon'
type CollectionPictureVariant = `${CollectionPictureSet}-${number}`
export type CountIcon = keyof typeof COUNT_PICTURES | CollectionPictureVariant |
  'confetti' | 'confetti-diamond' | 'confetti-flower' | 'dot' | 'square' | 'triangle' | 'heart' | 'potBrush'

export function countPictureSource(icon: CountIcon) {
  if (/^(classroom|winter|pair-shoe|egg-group|basket|paint|space)-/u.test(icon)) return `${COLLECTION_ART}${icon}.webp`
  return COUNT_PICTURES[icon as keyof typeof COUNT_PICTURES]
}
type Tiles = { icon: CountIcon; count: number }
type Question = { text: string; answer: number | string }
type CircleLayout = {
  columns: number
  rows: number
  rope: { x: number; columns: number }
  positions: readonly { x: number; y: number }[]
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
  applePositions?: readonly { x: number; y: number }[]
  basket?: 'appleBasket' | 'fruitBasket'
  basketPositions?: readonly { x: number; y: number }[]
  shelf?: { columns: number; positions: readonly boolean[] }
}
export type CountingCase = {
  id?: string
  title: string
  instructions: readonly string[]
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
  { icon: 'star', plural: 'étoiles', feminine: true }, { icon: 'triangle', plural: 'triangles', feminine: false },
  { icon: 'heart', plural: 'cœurs', feminine: false },
] as const
const BASKET_FRUITS = [
  ['orange', 'oranges'], ['poire', 'poires'], ['banane', 'bananes'], ['fraise', 'fraises'], ['pêche', 'pêches'],
  ['citron', 'citrons'], ['kiwi', 'kiwis'], ['cerise', 'cerises'], ['prune', 'prunes'], ['figue', 'figues'],
] as const

const INSTRUCTION_PICTURES = new Map<string, CountIcon>([
  ['planète', 'planet'], ...SPACE_WORLDS.map(({ name, icon }) => [name.toLowerCase(), icon] as const),
  ['étoile', 'star'], ['lune', 'moon'], ['confetti', 'confetti'], ['pot', 'pot'], ['pinceau', 'brush'],
  ['pinceaux', 'brush'], ['carré', 'square'], ['cœur', 'heart'], ['triangle', 'triangle'],
  ['pomme', 'apple'], ['pommier', 'tree'], ['poisson', 'fish'], ['maison', 'house'],
  ['bonnet', 'hat'], ['moufle', 'mitten'], ['dauphin', 'dolphin'], ['orque', 'orca'],
  ['requin', 'shark'], ['otarie', 'seal'], ['chaussure', 'pair-shoe-1'], ['œuf', 'egg-group-1'],
  ...BASKET_FRUITS.map(([fruit], index): [string, CountIcon] => [fruit, `basket-fruit-${index + 1}`]),
])

export function countingInstructionParts(text: string) {
  return text.split(/(\p{L}+)/u).map(word => {
    const lower = word.toLowerCase()
    return { text: word, icon: INSTRUCTION_PICTURES.get(lower) ?? (lower.endsWith('s') ? INSTRUCTION_PICTURES.get(lower.slice(0, -1)) : undefined) }
  })
}

function pictureVariants(set: CollectionPictureSet, count: number, rng: Rng) {
  const order = shuffle(rng, Array.from({ length: 10 }, (_, index) => index + 1))
  return Array.from({ length: count }, (_, index) => tiles(`${set}-${order[index % order.length]}`, 1))
}

export const COUNTING_CASES = [
  {
    id: 'espace',
    title: 'Dans l’espace',
    instructions: ['Entoure 24 planètes avec une seule corde.', 'Prends une autre corde. Entoure 19 étoiles.', 'Dessine 17 lunes.'],
    panels: [circlePanel('Planètes', 'planet', 24, 24), circlePanel('Étoiles', 'star', 19, 19), drawPanel('17 lunes', 'moon', 17)],
  },
  {
    id: 'confettis',
    title: 'Les confettis',
    instructions: ['Compte les confettis dans les cadres remplis. Écris le nombre sur chaque étiquette.',
      'Dessine le nombre de confettis demandé dans les cadres vides.'],
    panels: [drawPanel('18 confettis', 'confetti', 18), countPanel('Combien de confettis ?', 'confetti', 17),
      countPanel('Combien de confettis ?', 'confetti', 12), drawPanel('14 confettis', 'confetti', 14),
      countPanel('Combien de confettis ?', 'confetti', 19), drawPanel('16 confettis', 'confetti', 16),
      drawPanel('11 confettis', 'confetti', 11), countPanel('Combien de confettis ?', 'confetti', 13)],
  },
  {
    id: 'pinceaux',
    title: 'Les pinceaux de la classe',
    instructions: [],
    panels: [
      { label: 'Les pots', contents: [tiles('potBrush', 12), tiles('pot', 9)],
        instructions: ['Chaque pot doit avoir un pinceau. Compte les pots sans pinceau.'],
        question: { text: 'Combien de pots sont sans pinceau ?', answer: 9 } },
      { ...circlePanel('Les pinceaux à prendre', 'brush', 14, 9), instructions: [
        'Entoure les pinceaux à prendre. Mets tous ces pinceaux dans une seule corde.',
      ] },
    ],
  },
  {
    id: 'formes',
    title: 'Une forme à la fois',
    instructions: ['Compte les formes de chaque collection.', 'Écris chaque nombre sur la ligne.'],
    panels: [countPanel('Carrés', 'square', 18), countPanel('Cœurs', 'heart', 12),
      countPanel('Triangles', 'triangle', 15), countPanel('Étoiles', 'star', 20),
      countPanel('Cœurs', 'heart', 10), countPanel('Carrés', 'square', 16),
      countPanel('Étoiles', 'star', 14), countPanel('Triangles', 'triangle', 13)],
  },
  {
    id: 'verger',
    title: 'Les pommes du verger',
    instructions: ['Compte les pommes sur chaque pommier.', 'Écris le nombre au pied de chaque arbre.'],
    panels: [tree('Pommier A', 13), tree('Pommier B', 16), tree('Pommier C', 10), tree('Pommier D', 18)],
  },
  {
    id: 'otarie',
    title: 'Les poissons de l’otarie',
    instructions: ['Compte les poissons dans l’eau.', 'Le dauphin mange 31 poissons. L’orque mange 18 poissons. Le requin mange 27 poissons.',
      'Calcule le nombre de poissons qui restent pour l’otarie.'],
    panels: [panel('Les poissons dans l’eau', 'fish', 88)],
    animals: [{ icon: 'dolphin', label: 'Dauphin', count: 31 }, { icon: 'orca', label: 'Orque', count: 18 },
      { icon: 'shark', label: 'Requin', count: 27 }, { icon: 'seal', label: 'Otarie' }],
    questions: [{ text: 'L’otarie peut manger combien de poissons ?', answer: 12 }],
  },
  {
    id: 'dessins',
    title: 'Les dessins de la classe',
    instructions: ['Chaque élève présent fait un dessin. Chaque fille dessine un poisson. Chaque garçon dessine une maison.',
      'Laura et Mia sont deux filles de la classe. Elles sont malades. Leurs dessins manquent.',
      'Compte tous les élèves de la classe, avec Laura et Mia.'],
    panels: [{ label: 'Les dessins au mur', contents: [tiles('fish', 9), tiles('house', 8)] }],
    questions: [{ text: 'Combien y a-t-il de filles dans la classe ?', answer: 11 },
      { text: 'Combien y a-t-il de garçons dans la classe ?', answer: 8 }],
  },
  {
    id: 'hiver',
    title: 'Les affaires d’hiver',
    instructions: ['Compte les bonnets. Compte les moufles.', 'Compare les deux nombres.'],
    panels: [{ label: 'Sur la table', contents: [tiles('hat', 18), tiles('mitten', 21)] }],
    questions: [{ text: 'Combien de bonnets ?', answer: 18 }, { text: 'Combien de moufles ?', answer: 21 },
      { text: 'Combien y a-t-il de moufles de plus ?', answer: 3 }],
  },
  {
    id: 'paires-de-moufles',
    title: 'Des paires de moufles',
    instructions: ['Mets les moufles par groupes de 2.', 'Une paire, c’est 2 moufles.'],
    panels: [panel('Les moufles', 'mitten', 17)],
    questions: [{ text: 'Combien de paires peux-tu faire ?', answer: 8 }, { text: 'Combien de moufles restent seules ?', answer: 1 }],
  },
  {
    id: 'paires-de-chaussures',
    title: 'Des paires de chaussures',
    instructions: ['Mets les chaussures par groupes de 2.', 'Une paire, c’est 2 chaussures.'],
    panels: [panel('Les chaussures', 'pair-shoe-1', 17)],
    questions: [{ text: 'Combien de paires peux-tu faire ?', answer: 8 }, { text: 'Combien de chaussures restent seules ?', answer: 1 }],
  },
  {
    id: 'paquets-d-oeufs',
    title: 'Les paquets d’œufs',
    instructions: ['Fais des groupes de 10 œufs.', 'Compte les groupes complets et les œufs qui restent seuls.'],
    panels: [panel('Les œufs', 'egg-group-1', 36)],
    questions: [{ text: 'Combien de groupes de 10 œufs ?', answer: 3 }, { text: 'Combien d’œufs restent seuls ?', answer: 6 }],
  },
  {
    id: 'collection-a-completer',
    title: 'On complète la collection',
    instructions: ['Compte les étoiles dans le premier cadre.', 'Il faut 20 étoiles en tout. Dessine les étoiles qui manquent.'],
    panels: [panel('Étoiles déjà dessinées', 'star', 14), drawPanel('Étoiles à dessiner', 'star', 6)],
    questions: [{ text: 'Combien d’étoiles as-tu dessinées ?', answer: 6 }],
  },
  {
    id: 'paniers',
    title: 'Les deux paniers',
    instructions: ['Compte les pommes de chaque panier.', 'Écris le nombre de pommes dans les deux paniers ensemble.'],
    panels: [countPanel('Panier A', 'apple', 14), countPanel('Panier B', 'apple', 19)],
    questions: [{ text: 'Combien de pommes en tout ?', answer: 33 }],
  },
  {
    id: 'places-des-pots',
    title: 'Une place par pot',
    instructions: ['Il faut une place pour chaque pot.', 'Compte les pots et les places. Trouve les places libres.'],
    panels: [panel('Pots à poser', 'pot', 16), panel('Places sur l’étagère', 'square', 23)],
    questions: [{ text: 'Combien de places restent libres ?', answer: 7 }],
  },
  {
    id: 'etoiles-et-lunes',
    title: 'Des étoiles et des lunes',
    instructions: ['Associe une étoile et une lune. Fais le plus de paires possible.', 'Compte ce qui reste sans paire.'],
    panels: [panel('Étoiles', 'star', 15), panel('Lunes', 'moon', 12)],
    questions: [{ text: 'Combien de paires ?', answer: 12 }, { text: 'Combien d’étoiles sans lune ?', answer: 3 }],
  },
  {
    id: 'pommier-le-plus-charge',
    title: 'Le pommier le plus chargé',
    instructions: ['Compte les pommes sur les trois arbres.', 'Écris la lettre du pommier qui a le plus de pommes.'],
    panels: [tree('Pommier A', 17), tree('Pommier B', 20), tree('Pommier C', 14)],
    questions: [{ text: 'Quel pommier a le plus de pommes ?', answer: 'B' }],
  },
  {
    id: 'maison-a-decorer',
    title: 'Une maison à décorer',
    instructions: ['Chaque maison reçoit 2 étoiles.', 'Compte les maisons. Dessine assez d’étoiles pour toutes les maisons.'],
    panels: [panel('Maisons', 'house', 8), drawPanel('Étoiles à dessiner', 'star', 16)],
    questions: [{ text: 'Combien d’étoiles faut-il ?', answer: 16 }],
  },
  {
    id: 'reserve-de-peinture',
    title: 'La réserve de peinture',
    instructions: ['Il y a 4 tables. Il faut 3 pots par table.', 'Compte les pots disponibles. Trouve le nombre de pots qui manquent.'],
    panels: [panel('Pots disponibles', 'pot', 9)],
    questions: [{ text: 'Combien de pots manquent ?', answer: 3 }],
  },
  {
    id: 'bols-de-confettis',
    title: 'Trois bols de confettis',
    instructions: ['Compte les confettis dans chaque bol.', 'Range les bols en commençant par celui qui a le moins de confettis.'],
    panels: [countPanel('Bol A', 'confetti', 23), countPanel('Bol B', 'confetti', 16), countPanel('Bol C', 'confetti', 19)],
    questions: [{ text: 'Écris les lettres dans l’ordre.', answer: 'B, C, A' }],
  },
  {
    id: 'fete',
    title: 'On prépare la fête',
    instructions: ['Il faut 1 bonnet et 2 moufles par enfant.', 'Compte les bonnets et les moufles. Prépare les tenues d’hiver complètes.'],
    panels: [panel('Bonnets', 'hat', 8), panel('Moufles', 'mitten', 12)],
    questions: [{ text: 'Pour combien d’enfants as-tu une tenue complète ?', answer: 6 }],
  },
  {
    id: 'planetes-en-groupes',
    title: 'Les planètes de deux groupes',
    instructions: ['Compte les planètes des deux groupes.', 'Déplace des planètes de A vers B. Les deux groupes doivent avoir le même nombre de planètes.'],
    panels: [panel('Groupe A', 'planet', 16), panel('Groupe B', 'planet', 10)],
    questions: [{ text: 'Combien de planètes faut-il déplacer ?', answer: 3 }],
  },
  {
    id: 'maisons-de-la-rue',
    title: 'Les maisons de la rue',
    instructions: ['Compte les maisons de chaque côté de la rue.', 'Le côté où il y a le moins de maisons doit en avoir autant que l’autre côté.'],
    panels: [panel('Côté A', 'house', 13), panel('Côté B', 'house', 9), drawPanel('Maisons à ajouter', 'house', 4)],
    questions: [{ text: 'Combien de maisons faut-il ajouter ?', answer: 4 }],
  },
  {
    id: 'pommes-a-partager',
    title: 'Les pommes à partager',
    instructions: ['Partage les pommes entre 3 enfants.', 'Donne le même nombre de pommes à chaque enfant.'],
    panels: [panel('Pommes à partager', 'apple', 24)],
    questions: [{ text: 'Combien de pommes pour chaque enfant ?', answer: 8 }],
  },
  {
    id: 'tableau-de-formes',
    title: 'Le tableau de formes',
    instructions: ['Compte les carrés et les triangles.', 'Dessine une étoile pour chaque carré. Dessine une lune pour chaque triangle.'],
    panels: [{ label: 'Les formes', contents: [tiles('triangle', 11), tiles('square', 8)] },
      drawPanel('Étoiles à dessiner', 'star', 8), drawPanel('Lunes à dessiner', 'moon', 11)],
  },
  {
    id: 'groupes-de-dix',
    title: 'Deux groupes de dix',
    instructions: ['Compte les étoiles et les lunes.', 'Choisis 10 étoiles et 10 lunes. Fais une corde autour de chaque groupe de 10.'],
    panels: [circlePanel('Étoiles', 'star', 14, 10), circlePanel('Lunes', 'moon', 13, 10)],
    questions: [{ text: 'Combien de formes restent en dehors des deux cordes ?', answer: 7 }],
  },
] as const satisfies readonly (CountingCase & { id: string })[]

export type CountingCollectionTemplate = (typeof COUNTING_CASES)[number]['id']
export const DEFAULT_COUNTING_COLLECTION_TEMPLATE = COUNTING_CASES[0].id

export function countingCollectionTemplateFor(id?: string) {
  return COUNTING_CASES.find(template => template.id === id)
}

export function countingCollectionPageSize(id?: string) {
  if (id === 'collection-a-completer') return 3
  if (id === 'pinceaux' || id === 'pommier-le-plus-charge') return 2
  return 1
}

function varyCountingCase(entry: CountingCase, rng: Rng, index: number,
  completionShape?: (typeof COMPLETION_SHAPES)[number], pairPicture?: number): CountingCase {
  const a = int(rng, 9, 16), b = int(rng, 5, 11)
  const withExtras = (target: number) => target + int(rng, 1, 5)
  const unique = (start: number, length: number, count: number) =>
    shuffle(rng, Array.from({ length }, (_, i) => i + start)).slice(0, count)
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
  switch (entry.title) {
    case 'Dans l’espace': {
      const planets = a + b, stars = a + 2, moons = b + 7
      const world = pick(rng, SPACE_WORLDS)
      return { ...entry,
        instructions: [],
        panels: [
          { ...circlePanel(world.name, world.icon, withExtras(planets), planets),
            instructions: [`Entoure ${planets} images de ${world.name} avec une seule corde.`] },
          { ...circlePanel('Étoiles', 'star', withExtras(stars), stars),
            instructions: [`Prends une autre corde. Entoure ${stars} étoiles.`] },
          { ...drawPanel(`${moons} lunes`, 'moon', moons), instructions: [`Dessine ${moons} lunes.`] },
        ] }
    }
    case 'Les confettis':
      return countPanels(unique(10, 15, 8))
    case 'Les pinceaux de la classe': {
      const [pots, brushes] = entry.panels
      return { ...entry, panels: [
        { ...pots!, contents: [tiles('potBrush', a), tiles('pot', b)], question: { ...pots!.question!, answer: b } },
        { ...brushes!, ...circlePanel(brushes!.label, 'brush', withExtras(b), b) },
      ] }
    }
    case 'Une forme à la fois':
      return { ...entry, panels: shuffle(rng, countPanels(unique(9, 16, 8)).panels) }
    case 'Les pommes du verger':
      return countPanels(unique(8, 12, 4))
    case 'Les poissons de l’otarie': {
      const dolphin = a + 12, orca = b + 10, shark = b + 12, left = a - 3
      return { ...countPanels([dolphin + orca + shark + left]),
        instructions: [entry.instructions[0]!, `Le dauphin mange ${dolphin} poissons. L’orque mange ${orca} poissons. Le requin mange ${shark} poissons.`, entry.instructions[2]!],
        animals: entry.animals?.map((animal, i) => i < 3 ? { ...animal, count: [dolphin, orca, shark][i] } : animal),
        questions: answers([left]) }
    }
    case 'Les dessins de la classe':
      return { ...entry, panels: [{ label: 'Les dessins au mur',
        contents: shuffle(rng, [...pictureVariants('classroom-fish', a, rng), ...pictureVariants('classroom-house', b, rng)]) }],
        questions: answers([a + 2, b]) }
    case 'Les affaires d’hiver':
      return { ...entry, panels: [{ label: 'Sur la table',
        contents: shuffle(rng, [...pictureVariants('winter-hat', a, rng), ...pictureVariants('winter-mitten', a + b, rng)]) }],
        questions: answers([a, a + b, b]) }
    case 'Des paires de moufles':
    case 'Des paires de chaussures': {
      const total = a + b
      const variant = pairPicture ?? int(rng, 1, 10)
      const icon: CollectionPictureVariant = entry.id === 'paires-de-moufles' ? `winter-mitten-${variant}` : `pair-shoe-${variant}`
      return { ...entry, panels: [panel(entry.panels[0]!.label, icon, total)],
        questions: answers([Math.floor(total / 2), total % 2]) }
    }
    case 'Les paquets d’œufs': {
      const size = pick(rng, [4, 6, 8, 10])
      const groups = int(rng, 2, 4)
      const singles = int(rng, 0, size - 1)
      const icon = `egg-group-${int(rng, 1, 10)}` as const
      return { ...entry,
        instructions: [`Fais des groupes de ${size} œufs.`, entry.instructions[1]!],
        panels: [panel('Les œufs', icon, groups * size + singles)],
        questions: [{ text: `Combien de groupes de ${size} œufs ?`, answer: groups },
          { text: 'Combien d’œufs restent seuls ?', answer: singles }],
      }
    }
    case 'On complète la collection': {
      const limit = a + b + 4
      const { icon, plural, feminine } = completionShape ?? pick(rng, COMPLETION_SHAPES)
      return { ...entry,
        instructions: [`Dessine les ${plural} qui manquent pour en avoir ${limit}.`],
        panels: [panel('Formes déjà dessinées', icon, a), drawPanel('Formes à dessiner', icon, limit - a)],
        questions: [{ text: `Combien de ${plural} as-tu dessiné${feminine ? 'es' : 's'} ?`, answer: limit - a }],
      }
    }
    case 'Les deux paniers': {
      const fruit = int(rng, 1, BASKET_FRUITS.length)
      const apples = a + 1, others = b + 8
      return { ...entry,
        instructions: [`Compte les pommes dans le premier panier et les ${BASKET_FRUITS[fruit - 1]![1]} dans le deuxième.`,
          'Écris le nombre de fruits dans les deux paniers ensemble.'],
        panels: [
          { ...countPanel('Panier A', 'apple', apples), basket: 'appleBasket', contents: pictureVariants('basket-apple', apples, rng) },
          { ...countPanel('Panier B', `basket-fruit-${fruit}`, others), basket: 'fruitBasket' },
        ],
        questions: [{ text: 'Combien de fruits en tout ?', answer: apples + others }],
      }
    }
    case 'Une place par pot': {
      const places = a + b
      const columns = Math.ceil(places / 3)
      const occupied = new Set(shuffle(rng, Array.from({ length: places }, (_, index) => index)).slice(0, a))
      return { ...entry,
        instructions: ['Compte les pots déjà rangés sur l’étagère. Compte les places libres.'],
        panels: [{ ...panel('L’étagère', 'pot', a), shelf: { columns,
          positions: Array.from({ length: places }, (_, index) => occupied.has(index)),
        } }],
        questions: answers([b]),
      }
    }
    case 'Des étoiles et des lunes':
      return { ...countPanels([a + b, a]), questions: answers([a, b]) }
    case 'Le pommier le plus chargé': {
      const values = unique(11, 14, 3)
      const order = ['A', 'B', 'C'].sort((x, y) => values['ABC'.indexOf(x)]! - values['ABC'.indexOf(y)]!)
      const least = index % 2 === 1
      const question = `Écris la lettre du pommier qui a le ${least ? 'moins' : 'plus'} de pommes.`
      return { ...entry, panels: countPanels(values).panels.map(panel => ({ ...panel, count: undefined })), instructions: [entry.instructions[0]!],
        questions: [{ text: question, answer: order[least ? 0 : 2]! }] }
    }
    case 'Trois bols de confettis': {
      const values = unique(11, 14, 3)
      const order = ['A', 'B', 'C'].sort((x, y) => values['ABC'.indexOf(x)]! - values['ABC'.indexOf(y)]!)
      return { ...countPanels(values), questions: answers([order.join(', ')]) }
    }
    case 'Une maison à décorer':
      return { ...countPanels([b, b * 2]), questions: answers([b * 2]) }
    case 'La réserve de peinture': {
      const tables = int(rng, 3, 5), pots = int(rng, 3, 4), missing = int(rng, 2, 5)
      return { ...countPanels([tables * pots - missing]),
        instructions: [`Il y a ${tables} tables. Il faut ${pots} pots par table.`, entry.instructions[1]!], questions: answers([missing]) }
    }
    case 'On prépare la fête':
      return { ...countPanels([b, a]), questions: answers([Math.min(b, Math.floor(a / 2))]) }
    case 'Les planètes de deux groupes': {
      const moved = int(rng, 1, 5)
      const world = pick(rng, SPACE_WORLDS)
      return { ...entry,
        instructions: [`Compte les images de ${world.name} dans les deux groupes.`,
          'Déplace des images de A vers B. Les deux groupes doivent avoir le même nombre.'],
        panels: [panel('Groupe A', world.icon, a + 2 * moved), panel('Groupe B', world.icon, a)],
        questions: [{ text: 'Combien d’images faut-il déplacer ?', answer: moved }],
      }
    }
    case 'Les maisons de la rue':
      return { ...countPanels([a + b, a, b]), instructions: [...entry.instructions,
        'Dessine les maisons qui manquent dans le cadre du bas.'], questions: answers([b]) }
    case 'Les pommes à partager': {
      const children = shuffle(rng, ['girl', 'boy', 'girl2'] as const)
      const each = int(rng, 4, 8)
      return { ...countPanels([children.length * each]), children,
        instructions: [`Partage les pommes entre ${children.length} enfants.`, entry.instructions[1]!], questions: answers([each]) }
    }
    case 'Le tableau de formes':
      return { ...entry, panels: [{ label: 'Les formes', contents: [tiles('triangle', a), tiles('square', b)] },
        drawPanel('Étoiles à dessiner', 'star', b), drawPanel('Lunes à dessiner', 'moon', a)] }
    case 'Deux groupes de dix': {
      const stars = withExtras(10), moons = withExtras(10)
      return { ...countPanels([stars, moons]), questions: answers([stars + moons - 20]) }
    }
    default:
      return entry
  }
}

// Ces rangées restent à l’intérieur du feuillage de l’illustration du pommier.
const APPLE_CANOPY = [
  { y: .15, x: [.44, .55] },
  { y: .26, x: [.33, .44, .55, .66] },
  { y: .37, x: [.25, .36, .47, .58, .69] },
  { y: .48, x: [.22, .33, .44, .55, .66, .77] },
  { y: .59, x: [.22, .33, .44, .55, .66, .77] },
  { y: .69, x: [.28, .39, .50, .61, .72] },
].flatMap(({ x, y }) => x.map(value => ({ x: value, y })))

const BASKET_INTERIOR = [
  { y: .26, x: [.35, .45, .55, .65] },
  { y: .42, x: [.20, .30, .40, .50, .60, .70, .80] },
  { y: .58, x: [.20, .30, .40, .50, .60, .70, .80] },
  { y: .74, x: [.35, .45, .55, .65] },
].flatMap(({ x, y }) => x.map(value => ({ x: value, y })))

function placePanelImages(panel: CountPanel, rng: Rng): CountPanel {
  if (panel.basket) {
    const count = panel.contents.reduce((sum, group) => sum + group.count, 0)
    const basketPositions = shuffle(rng, BASKET_INTERIOR).slice(0, count).map(({ x, y }) => ({
      x: x + (rng() - .5) * .01,
      y: y + (rng() - .5) * .01,
    }))
    return { ...panel, basketPositions }
  }
  if (panel.base === 'tree') {
    const count = panel.contents[0]?.count ?? 0
    const applePositions = shuffle(rng, APPLE_CANOPY).slice(0, count).map(({ x, y }) => ({
      x: x + (rng() - .5) * .015,
      y: y + (rng() - .5) * .015,
    }))
    return { ...panel, applePositions }
  }
  if (!panel.circle) return panel
  const target = panel.circle.count
  const remaining = panel.contents.reduce((sum, group) => sum + group.count, 0) - target
  const groupColumns = Math.ceil(Math.sqrt(target * 1.6))
  const rows = Math.ceil(target / groupColumns)
  const spareColumns = Math.ceil(remaining / rows)
  const spareOnLeft = rng() < 0.5
  const groupX = spareOnLeft ? spareColumns : 0
  const spareX = spareOnLeft ? 0 : groupColumns
  function positions(columns: number, count: number, offset: number) {
    return shuffle(rng, Array.from({ length: columns * rows }, (_, slot) => slot)).slice(0, count).map(slot => ({
      x: offset + (slot % columns) + 0.5 + (rng() - 0.5) * 0.3,
      y: Math.floor(slot / columns) + 0.5 + (rng() - 0.5) * 0.3,
    }))
  }
  return { ...panel, circleLayout: {
    columns: groupColumns + spareColumns, rows, rope: { x: groupX, columns: groupColumns },
    positions: [...positions(groupColumns, target, groupX), ...positions(spareColumns, remaining, spareX)],
  } }
}

function withPictureVariants(exercise: CountingCase, rng: Rng): CountingCase {
  const pictures: Partial<Record<CountIcon, CountIcon>> = {
    apple: exercise.panels.some(panel => panel.base === 'tree') ? 'orchardApple' : `basket-apple-${int(rng, 1, 10)}`,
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

export function countingCollectionItems(count: number, rng: Rng, templateId?: string): MathItem[] {
  const selected = countingCollectionTemplateFor(templateId)
  const cases = selected ? Array.from({ length: count }, () => selected)
    : count >= COUNTING_CASES.length ? COUNTING_CASES : shuffle(rng, COUNTING_CASES).slice(0, count)
  const completionShapes = selected?.id === 'collection-a-completer' ? shuffle(rng, COMPLETION_SHAPES) : undefined
  const pairPictures = selected?.id.startsWith('paires-de-') ? shuffle(rng, Array.from({ length: 10 }, (_, index) => index + 1)) : undefined
  const variations = cases.map((entry, index) => varyCountingCase(entry, rng, selected ? index : 0,
    completionShapes?.[index % COMPLETION_SHAPES.length], pairPictures?.[index % pairPictures.length]))
  return variations.map(entry => {
    const { panels, ...exercise } = withPictureVariants(entry, rng)
    return {
      layout: 'text', hideItemNumber: true,
      countingCase: { ...exercise, panels: panels.map(part => placePanelImages(part, rng)) },
      answer: [
        ...(exercise.questions ?? []).map(question => String(question.answer)),
        ...panels.flatMap(panel => [panel.question?.answer, panel.count, panel.draw?.count, panel.circle?.count].filter(value => value != null)),
        ...(exercise.matching?.links ?? []),
      ].join(' · '),
    }
  })
}
