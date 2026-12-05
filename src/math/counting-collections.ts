import { int, shuffle, type Rng } from './rng'
import type { MathItem } from './types'

export const COUNT_COLLECTIONS = 'nombres-denombrer-collections'
export const COLLECTION_ART = '/lib/images/maths/collections/'

const vocab = '/lib/images/vocabulaire/'
export const COUNT_PICTURES = {
  planet: COLLECTION_ART + 'planete-anneaux.webp',
  star: COLLECTION_ART + 'etoile-cinq-pointes.webp',
  moon: COLLECTION_ART + 'lune-croissant.webp',
  pot: COLLECTION_ART + 'pot-de-peinture.webp',
  brush: COLLECTION_ART + 'pinceau-fin.webp',
  apple: vocab + 'fruits/pomme.webp',
  tree: COLLECTION_ART + 'pommier-sans-fruit.webp',
  costume: COLLECTION_ART + 'costume-uni.webp',
  fish: vocab + 'animaux-aquatiques/poisson.webp',
  house: vocab + 'maison/maison.webp',
  girl: vocab + 'famille-personnes/fille.webp',
  boy: vocab + 'famille-personnes/garçon.webp',
  hat: vocab + 'vetements/bonnet.webp',
  mitten: '/lib/images/tcf/catalogue/quotidien/accessoires/moufle.webp',
  dolphin: vocab + 'animaux-aquatiques/dauphin.webp',
  orca: '/lib/images/tcf/catalogue/animaux/orque.webp',
  shark: vocab + 'animaux-aquatiques/requin.webp',
  seal: vocab + 'animaux-aquatiques/otarie.webp',
} as const

export type CountIcon = keyof typeof COUNT_PICTURES | 'confetti' | 'dot' | 'square' | 'triangle' | 'heart' | 'potBrush'
type Tiles = { icon: CountIcon; count: number }
export type CountPanel = {
  label: string
  contents: readonly Tiles[]
  base?: 'tree' | 'costume'
  draw?: Tiles
  count?: number
  circle?: Tiles
}
type Question = { text: string; answer: number | string }
export type CountingCase = {
  title: string
  instructions: readonly string[]
  panels: readonly CountPanel[]
  questions?: readonly Question[]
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
const costume = (label: string, count: number): CountPanel => ({ ...panel(label, 'dot', count), base: 'costume' })

export const COUNTING_CASES: readonly CountingCase[] = [
  {
    title: 'Dans l’espace',
    instructions: ['Entoure 24 planètes avec une seule corde.', 'Prends une autre corde. Entoure 19 étoiles.', 'Dessine 17 lunes.'],
    panels: [circlePanel('Planètes', 'planet', 24, 24), circlePanel('Étoiles', 'star', 19, 19), drawPanel('17 lunes', 'moon', 17)],
  },
  {
    title: 'Les confettis',
    instructions: ['Compte les confettis dans les cadres remplis. Écris le nombre sur chaque étiquette.',
      'Dessine le nombre de confettis demandé dans les cadres vides.'],
    panels: [drawPanel('18 confettis', 'confetti', 18), countPanel('Combien de confettis ?', 'confetti', 17),
      countPanel('Combien de confettis ?', 'confetti', 12), drawPanel('14 confettis', 'confetti', 14)],
  },
  {
    title: 'Les pinceaux de la classe',
    instructions: ['Chaque pot doit avoir un pinceau.', 'Compte les pots sans pinceau.',
      'Entoure les pinceaux à prendre. Mets tous ces pinceaux dans une seule corde.'],
    panels: [
      { label: 'Les pots', contents: [tiles('potBrush', 12), tiles('pot', 9)] },
      circlePanel('Les pinceaux à prendre', 'brush', 15, 9),
    ],
    questions: [{ text: 'Combien de pots sont sans pinceau ?', answer: 9 }],
  },
  {
    title: 'Une forme à la fois',
    instructions: ['Compte les formes de chaque collection.', 'Écris chaque nombre sur la ligne.'],
    panels: [countPanel('Carrés', 'square', 18), countPanel('Cœurs', 'heart', 12),
      countPanel('Triangles', 'triangle', 15), countPanel('Étoiles', 'star', 20)],
  },
  {
    title: 'Les déguisements',
    instructions: ['Lis le nombre sur l’étiquette de chaque enfant.', 'Compte les ronds sur les costumes.',
      'Relie chaque enfant au costume qui a le même nombre de ronds.'],
    panels: [costume('Costume A', 26), costume('Costume B', 22), costume('Costume C', 28), costume('Costume D', 25)],
    matching: { labels: [
      { name: 'Mina', person: 'girl', number: 25 }, { name: 'Noé', person: 'boy', number: 28 },
      { name: 'Alina', person: 'girl', number: 22 }, { name: 'Sami', person: 'boy', number: 26 },
    ], links: ['D', 'C', 'B', 'A'] },
  },
  {
    title: 'Les pommes du verger',
    instructions: ['Compte les pommes sur chaque pommier.', 'Écris le nombre au pied de chaque arbre.'],
    panels: [tree('Pommier A', 13), tree('Pommier B', 16), tree('Pommier C', 10),
      tree('Pommier D', 18), tree('Pommier E', 15), tree('Pommier F', 12)],
  },
  {
    title: 'Les poissons de l’otarie',
    instructions: ['Compte les poissons dans l’eau.', 'Le dauphin mange 31 poissons. L’orque mange 18 poissons. Le requin mange 27 poissons.',
      'Calcule le nombre de poissons qui restent pour l’otarie.'],
    panels: [panel('Les poissons dans l’eau', 'fish', 88)],
    animals: [{ icon: 'dolphin', label: 'Dauphin', count: 31 }, { icon: 'orca', label: 'Orque', count: 18 },
      { icon: 'shark', label: 'Requin', count: 27 }, { icon: 'seal', label: 'Otarie' }],
    questions: [{ text: 'L’otarie peut manger combien de poissons ?', answer: 12 }],
  },
  {
    title: 'Les dessins de la classe',
    instructions: ['Chaque élève présent fait un dessin. Chaque fille dessine un poisson. Chaque garçon dessine une maison.',
      'Laura et Mia sont deux filles de la classe. Elles sont malades. Leurs dessins manquent.',
      'Compte tous les élèves de la classe, avec Laura et Mia.'],
    panels: [{ label: 'Les dessins au mur', contents: [tiles('fish', 9), tiles('house', 8)] }],
    questions: [{ text: 'Combien y a-t-il de filles dans la classe ?', answer: 11 },
      { text: 'Combien y a-t-il de garçons dans la classe ?', answer: 8 }],
  },
  {
    title: 'Les affaires d’hiver',
    instructions: ['Compte les bonnets. Compte les moufles.', 'Compare les deux nombres.'],
    panels: [{ label: 'Sur la table', contents: [tiles('hat', 18), tiles('mitten', 21)] }],
    questions: [{ text: 'Combien de bonnets ?', answer: 18 }, { text: 'Combien de moufles ?', answer: 21 },
      { text: 'Combien y a-t-il de moufles de plus ?', answer: 3 }],
  },
  {
    title: 'Des paires de moufles',
    instructions: ['Mets les moufles par groupes de 2.', 'Une paire, c’est 2 moufles.'],
    panels: [panel('Les moufles', 'mitten', 17)],
    questions: [{ text: 'Combien de paires peux-tu faire ?', answer: 8 }, { text: 'Combien de moufles restent seules ?', answer: 1 }],
  },
  {
    title: 'Les paquets de confettis',
    instructions: ['Fais des groupes de 10 confettis.', 'Compte les groupes complets et les confettis qui restent seuls.'],
    panels: [panel('Les confettis', 'confetti', 36)],
    questions: [{ text: 'Combien de groupes de 10 ?', answer: 3 }, { text: 'Combien de confettis seuls ?', answer: 6 }],
  },
  {
    title: 'On complète la collection',
    instructions: ['Compte les étoiles dans le premier cadre.', 'Il faut 20 étoiles en tout. Dessine les étoiles qui manquent.'],
    panels: [panel('Étoiles déjà dessinées', 'star', 14), drawPanel('Étoiles à dessiner', 'star', 6)],
    questions: [{ text: 'Combien d’étoiles as-tu dessinées ?', answer: 6 }],
  },
  {
    title: 'Les deux paniers',
    instructions: ['Compte les pommes de chaque panier.', 'Écris le nombre de pommes dans les deux paniers ensemble.'],
    panels: [countPanel('Panier A', 'apple', 14), countPanel('Panier B', 'apple', 19)],
    questions: [{ text: 'Combien de pommes en tout ?', answer: 33 }],
  },
  {
    title: 'Une place par pot',
    instructions: ['Il faut une place pour chaque pot.', 'Compte les pots et les places. Trouve les places libres.'],
    panels: [panel('Pots à poser', 'pot', 16), panel('Places sur l’étagère', 'square', 23)],
    questions: [{ text: 'Combien de places restent libres ?', answer: 7 }],
  },
  {
    title: 'Des étoiles et des lunes',
    instructions: ['Associe une étoile et une lune. Fais le plus de paires possible.', 'Compte ce qui reste sans paire.'],
    panels: [panel('Étoiles', 'star', 15), panel('Lunes', 'moon', 12)],
    questions: [{ text: 'Combien de paires ?', answer: 12 }, { text: 'Combien d’étoiles sans lune ?', answer: 3 }],
  },
  {
    title: 'Le pommier le plus chargé',
    instructions: ['Compte les pommes sur les trois arbres.', 'Écris la lettre du pommier qui a le plus de pommes.'],
    panels: [tree('Pommier A', 17), tree('Pommier B', 20), tree('Pommier C', 14)],
    questions: [{ text: 'Quel pommier a le plus de pommes ?', answer: 'B' }],
  },
  {
    title: 'Une maison à décorer',
    instructions: ['Chaque maison reçoit 2 étoiles.', 'Compte les maisons. Dessine assez d’étoiles pour toutes les maisons.'],
    panels: [panel('Maisons', 'house', 8), drawPanel('Étoiles à dessiner', 'star', 16)],
    questions: [{ text: 'Combien d’étoiles faut-il ?', answer: 16 }],
  },
  {
    title: 'La réserve de peinture',
    instructions: ['Il y a 4 tables. Il faut 3 pots par table.', 'Compte les pots disponibles. Trouve le nombre de pots qui manquent.'],
    panels: [panel('Pots disponibles', 'pot', 9)],
    questions: [{ text: 'Combien de pots manquent ?', answer: 3 }],
  },
  {
    title: 'Trois bols de confettis',
    instructions: ['Compte les confettis dans chaque bol.', 'Range les bols en commençant par celui qui a le moins de confettis.'],
    panels: [countPanel('Bol A', 'confetti', 23), countPanel('Bol B', 'confetti', 16), countPanel('Bol C', 'confetti', 19)],
    questions: [{ text: 'Écris les lettres dans l’ordre.', answer: 'B, C, A' }],
  },
  {
    title: 'On prépare la fête',
    instructions: ['Il faut 1 bonnet et 2 moufles par enfant.', 'Compte les bonnets et les moufles. Prépare les tenues d’hiver complètes.'],
    panels: [panel('Bonnets', 'hat', 8), panel('Moufles', 'mitten', 12)],
    questions: [{ text: 'Pour combien d’enfants as-tu une tenue complète ?', answer: 6 }],
  },
  {
    title: 'Les planètes de deux groupes',
    instructions: ['Compte les planètes des deux groupes.', 'Déplace des planètes de A vers B. Les deux groupes doivent avoir le même nombre de planètes.'],
    panels: [panel('Groupe A', 'planet', 16), panel('Groupe B', 'planet', 10)],
    questions: [{ text: 'Combien de planètes faut-il déplacer ?', answer: 3 }],
  },
  {
    title: 'Les maisons de la rue',
    instructions: ['Compte les maisons de chaque côté de la rue.', 'Le côté où il y a le moins de maisons doit en avoir autant que l’autre côté.'],
    panels: [panel('Côté A', 'house', 13), panel('Côté B', 'house', 9), drawPanel('Maisons à ajouter', 'house', 4)],
    questions: [{ text: 'Combien de maisons faut-il ajouter ?', answer: 4 }],
  },
  {
    title: 'Les pommes à partager',
    instructions: ['Partage les pommes entre 3 enfants.', 'Donne le même nombre de pommes à chaque enfant.'],
    panels: [panel('Pommes à partager', 'apple', 24)],
    questions: [{ text: 'Combien de pommes pour chaque enfant ?', answer: 8 }],
  },
  {
    title: 'Le tableau de formes',
    instructions: ['Compte les carrés et les triangles.', 'Dessine une étoile pour chaque carré. Dessine une lune pour chaque triangle.'],
    panels: [{ label: 'Les formes', contents: [tiles('triangle', 11), tiles('square', 8)] },
      drawPanel('Étoiles à dessiner', 'star', 8), drawPanel('Lunes à dessiner', 'moon', 11)],
  },
  {
    title: 'Deux groupes de dix',
    instructions: ['Compte les étoiles et les lunes.', 'Choisis 10 étoiles et 10 lunes. Fais une corde autour de chaque groupe de 10.'],
    panels: [circlePanel('Étoiles', 'star', 14, 10), circlePanel('Lunes', 'moon', 13, 10)],
    questions: [{ text: 'Combien de formes restent en dehors des deux cordes ?', answer: 7 }],
  },
]

function varyCountingCase(entry: CountingCase, rng: Rng): CountingCase {
  const a = int(rng, 9, 16), b = int(rng, 5, 11)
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
      return { ...entry,
        instructions: [`Entoure ${planets} planètes avec une seule corde.`, `Prends une autre corde. Entoure ${stars} étoiles.`, `Dessine ${moons} lunes.`],
        panels: [circlePanel('Planètes', 'planet', planets, planets), circlePanel('Étoiles', 'star', stars, stars), drawPanel(`${moons} lunes`, 'moon', moons)] }
    }
    case 'Les confettis':
      return countPanels(unique(10, 15, 4))
    case 'Les pinceaux de la classe':
      return { ...entry, panels: [{ label: 'Les pots', contents: [tiles('potBrush', a), tiles('pot', b)] },
        circlePanel('Les pinceaux à prendre', 'brush', a + b, b)], questions: answers([b]) }
    case 'Une forme à la fois':
      return countPanels(unique(9, 16, 4))
    case 'Les déguisements': {
      const values = unique(19, 12, 4)
      const order = shuffle(rng, [0, 1, 2, 3])
      return { ...countPanels(values), matching: {
        labels: entry.matching!.labels.map((label, i) => ({ ...label, number: values[order[i]!]! })),
        links: order.map((at) => 'ABCD'[at]!),
      } }
    }
    case 'Les pommes du verger':
      return countPanels(unique(8, 12, 6))
    case 'Les poissons de l’otarie': {
      const dolphin = a + 12, orca = b + 10, shark = b + 12, left = a - 3
      return { ...countPanels([dolphin + orca + shark + left]),
        instructions: [entry.instructions[0]!, `Le dauphin mange ${dolphin} poissons. L’orque mange ${orca} poissons. Le requin mange ${shark} poissons.`, entry.instructions[2]!],
        animals: entry.animals?.map((animal, i) => i < 3 ? { ...animal, count: [dolphin, orca, shark][i] } : animal),
        questions: answers([left]) }
    }
    case 'Les dessins de la classe':
      return { ...entry, panels: [{ label: 'Les dessins au mur', contents: [tiles('fish', a), tiles('house', b)] }],
        questions: answers([a + 2, b]) }
    case 'Les affaires d’hiver':
      return { ...entry, panels: [{ label: 'Sur la table', contents: [tiles('hat', a), tiles('mitten', a + b)] }],
        questions: answers([a, a + b, b]) }
    case 'Des paires de moufles': {
      const total = a + b
      return { ...countPanels([total]), questions: answers([Math.floor(total / 2), total % 2]) }
    }
    case 'Les paquets de confettis': {
      const total = int(rng, 24, 45)
      return { ...countPanels([total]), questions: answers([Math.floor(total / 10), total % 10]) }
    }
    case 'On complète la collection': {
      const limit = a + b + 4
      return { ...countPanels([a, limit - a]), instructions: [entry.instructions[0]!, `Il faut ${limit} étoiles en tout. Dessine les étoiles qui manquent.`],
        questions: answers([limit - a]) }
    }
    case 'Les deux paniers':
      return { ...countPanels([a, b + 8]), questions: answers([a + b + 8]) }
    case 'Une place par pot':
      return { ...countPanels([a, a + b]), questions: answers([b]) }
    case 'Des étoiles et des lunes':
      return { ...countPanels([a + b, a]), questions: answers([a, b]) }
    case 'Le pommier le plus chargé':
    case 'Trois bols de confettis': {
      const values = unique(11, 14, 3)
      const order = ['A', 'B', 'C'].sort((x, y) => values['ABC'.indexOf(x)]! - values['ABC'.indexOf(y)]!)
      return { ...countPanels(values), questions: answers([entry.title === 'Trois bols de confettis' ? order.join(', ') : order[2]!]) }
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
      return { ...countPanels([a + 2 * moved, a]), questions: answers([moved]) }
    }
    case 'Les maisons de la rue':
      return { ...countPanels([a + b, a, b]), questions: answers([b]) }
    case 'Les pommes à partager': {
      const children = int(rng, 2, 4), each = int(rng, 4, 8)
      return { ...countPanels([children * each]), instructions: [`Partage les pommes entre ${children} enfants.`, entry.instructions[1]!],
        questions: answers([each]) }
    }
    case 'Le tableau de formes':
      return { ...entry, panels: [{ label: 'Les formes', contents: [tiles('triangle', a), tiles('square', b)] },
        drawPanel('Étoiles à dessiner', 'star', b), drawPanel('Lunes à dessiner', 'moon', a)] }
    case 'Deux groupes de dix':
      return { ...countPanels([a + 3, b + 8]), questions: answers([a + b - 9]) }
    default:
      return entry
  }
}

export function countingCollectionItems(count: number, rng: Rng): MathItem[] {
  const cases = count >= COUNTING_CASES.length ? COUNTING_CASES : shuffle(rng, COUNTING_CASES).slice(0, count)
  return cases.map(entry => varyCountingCase(entry, rng)).map(countingCase => ({
    layout: 'text', countingCase,
    answer: [
      ...(countingCase.questions ?? []).map(question => String(question.answer)),
      ...countingCase.panels.flatMap(panel => [panel.count, panel.draw?.count, panel.circle?.count].filter(value => value != null)),
      ...(countingCase.matching?.links ?? []),
    ].join(' · '),
  }))
}
