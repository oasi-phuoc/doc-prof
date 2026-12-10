import { shuffle, type Rng } from './rng'
import type { MathItem } from './types'

export const READ_PROBLEM = 'problemes-lire'
export const UNDERSTAND_PROBLEM = 'problemes-comprendre'

export function isProblemStudyType(type: string): boolean {
  return type === READ_PROBLEM || type === UNDERSTAND_PROBLEM
}

export type ProblemChoiceFormat = 'texte' | 'images'
type QuantityPicture = { src: string; singular: string; plural: string }

export function problemObjectImage(src: string) {
  return src.replace(/^\/lib\/images\/vocabulaire\/[^/]+\//u, '/lib/images/maths/collections/comprendre-probleme/')
}

export type ProblemStudy =
  | { kind: 'recognise' }
  | { kind: 'choose'; picture: QuantityPicture; quantities: [number, number] }

const problemTexts = [
  'Lina ramasse 3 tulipes et 2 roses. Combien a-t-elle de fleurs en tout ?',
  'Le bus a 8 passagers. Deux descendent. Combien reste-t-il de passagers ?',
  'Amir range 4 livres sur une étagère et 5 sur une autre. Combien de livres range-t-il ?',
  'Mila a 10 autocollants. Elle en donne 3. Combien lui en reste-t-il ?',
  'Il y a 3 tables. On pose 2 assiettes sur chaque table. Combien faut-il d’assiettes ?',
  'Une boîte contient 12 feutres. On les partage entre 4 élèves. Combien chacun reçoit-il de feutres ?',
  'Le cahier coûte 4 francs. Noé paie avec 10 francs. Combien lui rend-on ?',
  'Le cours commence à 9 heures et finit à 11 heures. Combien d’heures dure le cours ?',
  'La classe compte 8 filles et 7 garçons. Combien y a-t-il d’élèves en tout ?',
  'Aya a 9 cartes. Malo en a 6. Combien Aya a-t-elle de cartes de plus que Malo ?',
  'Une boîte a 6 places. J’y mets 4 œufs. Combien de places restent libres ?',
  'Leïla veut lire 12 pages. Elle a déjà lu 8 pages. Combien de pages doit-elle encore lire ?',
  'Le train parcourt 7 kilomètres, puis encore 5. Combien de kilomètres parcourt-il ?',
  'Dans chaque sac, il y a 3 pommes. Combien y a-t-il de pommes dans 4 sacs ?',
  'Un pot contient 9 pinceaux, dont 5 sont fins. Combien ne sont pas fins ?',
  'Hana a 4 gommes. Emma en a 3 de plus. Combien Emma a-t-elle de gommes ?',
  'Sol a 15 billes. Il donne 3 billes à chacun de ses 2 amis. Combien lui en reste-t-il ?',
  'Une corde mesure 10 mètres. On coupe 4 mètres. Quelle longueur reste ?',
  'Le thermomètre indique 5 degrés le matin et 8 à midi. De combien de degrés la température est-elle montée ?',
  'La table a 4 places. Nous sommes 7. Combien de places faut-il ajouter ?',
  'Nina achète 2 bouteilles à 3 francs chacune. Combien paie-t-elle ?',
  'Lucas a 12 cartes. Il fait des groupes de 3 cartes. Combien de groupes fait-il ?',
  'Une salle a 10 chaises. Cinq chaises sont occupées. Combien sont libres ?',
  'Le lundi, Jade reçoit 4 photos. Le mardi, elle en reçoit 5. Combien de photos reçoit-elle ces deux jours ?',
  'À la pause, il y a 5 pains pour 8 personnes. Chacun veut un pain. Combien de pains manquent ?',
]

const robePrompt = 'Jeanne porte une robe rouge. De quelle couleur est sa robe ?'
const applePrompt = 'Écris le mot « pomme » en lettres majuscules.'

export function readProblemPrompt(prompt?: string) {
  if (prompt === 'Observe cette robe. De quelle couleur est-elle ?') return robePrompt
  if (prompt === 'Écris le mot « pomme » à côté de l’image.') return applePrompt
  return prompt
}

const otherTexts = [
  { prompt: 'Julie se promène dans la forêt. Elle voit 4 oiseaux. Où se promène Julie ?' },
  { prompt: 'Ali entre dans un café. Il y voit 2 amis. Est-il content de les voir ?' },
  { prompt: 'Noé prépare 3 sandwichs. Il les met dans un sac.' },
  { prompt: robePrompt },
  { prompt: 'Anna rentre de l’école à 16 heures. De quel endroit revient-elle ?' },
  { prompt: 'Nora a 3 chats. Comment s’appellent ses chats ?' },
  { prompt: 'Pour ton dessin, prends une feuille et 2 crayons de couleur.' },
  { prompt: 'Le bus 5 va à la gare. Le bus 8 va à la piscine. Où va le bus 5 ?' },
  { prompt: 'Mila reçoit 4 invitations. Quelle invitation lui plaît le plus ?' },
  { prompt: 'Le magasin ouvre à 8 heures. Écris son heure d’ouverture.' },
  { prompt: 'Le cheval a 4 pattes. Que mange un cheval ?' },
  { prompt: 'Léo a 9 ans. Quelle est sa couleur préférée ?' },
  { prompt: 'Lina voit 2 papillons dans le jardin. Elle les regarde partir.' },
  { prompt: 'Entoure le nom de l’objet qui sert quand il pleut. Une règle, un parapluie ou une gomme ?' },
  { prompt: 'Camille est plus grande que Tom. Qui est le plus grand ?' },
  { prompt: 'Sur la table, il y a 5 pommes et 3 bananes. Quels fruits sont sur la table ?' },
  { prompt: 'Lina a 2 chemises et 4 pulls. Quel vêtement porte-t-elle aujourd’hui ?' },
  { prompt: applePrompt },
  { prompt: 'Maya trouve 6 coquillages à la plage. Où a-t-elle trouvé les coquillages ?' },
  { prompt: 'Jules mange son goûter à 4 heures. Que mange-t-il ?' },
  { prompt: 'Dans la boîte, il y a 3 crayons rouges. De quelle couleur sont les crayons ?' },
  { prompt: 'Raconte ce que tu aimes faire après l’école.' },
  { prompt: 'Le film dure 2 heures. Quel est son titre ?' },
  { prompt: 'Une poule pond un œuf. Quel animal pond cet œuf ?' },
  { prompt: 'Il y a 4 cahiers bleus et un livre vert dans le sac. Quel objet est vert ?' },
]

const objects = {
  eggs: ['aliments/œuf', 'œuf', 'œufs'],
  apples: ['fruits/pomme', 'pomme', 'pommes'],
  pears: ['fruits/poire', 'poire', 'poires'],
  marbles: ['loisirs/bille', 'bille', 'billes'],
  pencils: ['ecole-bureau/crayon', 'crayon', 'crayons'],
  notebooks: ['ecole-bureau/cahier', 'cahier', 'cahiers'],
  erasers: ['ecole-bureau/gomme', 'gomme', 'gommes'],
  books: ['ecole-bureau/livre', 'livre', 'livres'],
  cups: ['cuisine/tasse', 'tasse', 'tasses'],
  tops: ['loisirs/toupie', 'toupie', 'toupies'],
  cookies: ['desserts/biscuit', 'biscuit', 'biscuits'],
  coins: ['argent-administration/pièce-de-monnaie', 'pièce', 'pièces'],
  tulips: ['plantes/tulipe', 'tulipe', 'tulipes'],
  cars: ['transports/voiture', 'voiture', 'voitures'],
  balls: ['sports/ballon', 'ballon', 'ballons'],
  carrots: ['legumes/carotte', 'carotte', 'carottes'],
  oranges: ['fruits/orange', 'orange', 'oranges'],
  buttons: ['vetements/bouton', 'bouton', 'boutons'],
  cubes: ['formes/cube', 'cube', 'cubes'],
  sweets: ['desserts/bonbon', 'bonbon', 'bonbons'],
  muffins: ['desserts/muffin', 'muffin', 'muffins'],
  croissants: ['aliments/croissant', 'croissant', 'croissants'],
  tomatoes: ['legumes/tomate', 'tomate', 'tomates'],
  hens: ['animaux-ferme-compagnie/poule', 'poule', 'poules'],
  bottles: ['boissons/bouteille-deau', 'bouteille', 'bouteilles'],
} as const

function problem(prompt: string, object: keyof typeof objects, total: number, distractor: number, prefix: string, wrongObject?: string) {
  const [path, singular, plural] = objects[object]
  const phrase = (quantity: number) => `${prefix} ${quantity} ${quantity === 1 ? singular : plural}.`
  return {
    prompt,
    picture: { src: problemObjectImage(`/lib/images/vocabulaire/${path}.webp`), singular, plural },
    total,
    distractor,
    answer: phrase(total),
    wrongAnswer: wrongObject ? `${prefix} ${total} ${wrongObject}.` : phrase(distractor),
  }
}

const choiceProblems = [
  problem('Il y a 6 œufs dans la boîte. Quatre se cassent. Combien reste-t-il d’œufs entiers ?', 'eggs', 2, 10, 'Il reste', 'boîtes'),
  problem('Sur l’arbre, il y a 7 poires. Ana en cueille 3. Combien de poires restent sur l’arbre ?', 'pears', 4, 10, 'Il reste', 'arbres'),
  problem('Il y a 3 pommes sur la table. Ilyas en apporte 2. Combien y a-t-il de pommes maintenant ?', 'apples', 5, 1, 'Il y a'),
  problem('Mina a 8 billes. Elle en perd 3 pendant la pause. Combien lui en reste-t-il ?', 'marbles', 5, 11, 'Il lui reste'),
  problem('Il y a 4 crayons rouges et 3 crayons bleus dans la trousse. Combien y a-t-il de crayons ?', 'pencils', 7, 1, 'Il y a'),
  problem('Amin met 3 cahiers dans un sac et 2 dans un autre. Combien de cahiers a-t-il rangés ?', 'notebooks', 5, 1, 'Il a rangé', 'sacs'),
  problem('Il y a 9 gommes. La maîtresse en distribue 4. Combien en reste-t-il ?', 'erasers', 5, 4, 'Il reste'),
  problem('Aya a 2 livres. Elle en emprunte encore 4. Combien de livres a-t-elle maintenant ?', 'books', 6, 2, 'Elle a'),
  problem('Six tasses sont sur la table. Samir en range 3. Combien de tasses restent sur la table ?', 'cups', 3, 9, 'Il reste'),
  problem('Tom a 4 toupies. Lina lui en donne 2. Combien a-t-il de toupies maintenant ?', 'tops', 6, 2, 'Il a'),
  problem('Il y a 8 biscuits dans le paquet. On en mange 5. Combien en reste-t-il ?', 'cookies', 3, 5, 'Il reste', 'paquets'),
  problem('Nora met 3 pièces dans sa tirelire. Elle en ajoute 5. Combien y a-t-il de pièces ?', 'coins', 8, 2, 'Il y a'),
  problem('Le bouquet contient 5 tulipes jaunes et 2 tulipes rouges. Combien y a-t-il de tulipes ?', 'tulips', 7, 3, 'Il y a', 'bouquets'),
  problem('Il y a 6 voitures blanches et 4 rouges sur le parking. Combien y a-t-il de voitures ?', 'cars', 10, 2, 'Il y a'),
  problem('Il y a 7 ballons. Deux s’envolent. Combien de ballons restent au sol ?', 'balls', 5, 9, 'Il reste'),
  problem('Malik achète 4 carottes au marché, puis 4 à l’épicerie. Combien a-t-il de carottes ?', 'carrots', 8, 4, 'Il a'),
  problem('Il y a 9 oranges dans un panier. Jade en prend 2. Combien d’oranges restent dans le panier ?', 'oranges', 7, 2, 'Il reste', 'paniers'),
  problem('On coud 3 boutons sur chaque veste. Il y a 2 vestes. Combien de boutons faut-il ?', 'buttons', 6, 5, 'Il faut'),
  problem('Omar construit une tour avec 5 cubes. Il enlève 4 cubes. Combien en reste-t-il ?', 'cubes', 1, 9, 'Il reste'),
  problem('Yara reçoit 9 bonbons. Elle en donne 6 à son ami. Combien lui en reste-t-il ?', 'sweets', 3, 9, 'Il lui reste'),
  problem('Noé prépare 5 muffins. Sa sœur en apporte 3. Combien ont-ils de muffins ?', 'muffins', 8, 2, 'Ils ont'),
  problem('Il y a 10 croissants. On en vend 3. Combien de croissants reste-t-il ?', 'croissants', 7, 3, 'Il reste'),
  problem('Eva prend 6 tomates. Elle en ajoute 3 pour la salade. Combien a-t-elle de tomates ?', 'tomatoes', 9, 3, 'Elle a'),
  problem('Il y a 8 poules dans la cour. Trois rentrent dans le poulailler. Combien de poules restent dehors ?', 'hens', 5, 11, 'Il reste'),
  problem('On pose 3 bouteilles sur chacune des 3 tables. Combien de bouteilles pose-t-on ?', 'bottles', 9, 6, 'On pose', 'tables'),
]

export const PROBLEM_READING_COUNT = problemTexts.length + otherTexts.length
export const PROBLEM_CHOICE_COUNT = choiceProblems.length

export const READ_PROBLEM_INSTRUCTION = 'Lis chaque texte. Coche la case si un calcul permet de répondre à la question.'
export const UNDERSTAND_PROBLEM_INSTRUCTION = 'Lis le problème. Coche la bonne réponse.'

export function problemStudyItems(type: string, count: number, rng: Rng): MathItem[] {
  if (type === READ_PROBLEM) {
    const size = Math.min(count, PROBLEM_READING_COUNT)
    const problemCount = Math.floor(size / 2) + (size % 2 && rng() < 0.5 ? 1 : 0)
    const problems = shuffle(rng, problemTexts).slice(0, problemCount).map((prompt): MathItem => ({
      layout: 'text', prompt, answer: 'Problème mathématique', problemStudy: { kind: 'recognise' },
    }))
    const others = shuffle(rng, otherTexts).slice(0, size - problemCount).map(({ prompt }): MathItem => ({
      layout: 'text', prompt, answer: 'Autre texte', problemStudy: { kind: 'recognise' },
    }))
    return shuffle(rng, [...problems, ...others])
  }
  return shuffle(rng, choiceProblems).slice(0, count).map(({ prompt, answer, wrongAnswer, picture, total, distractor }) => {
    const firstCorrect = rng() < 0.5
    return {
      layout: 'select', prompt, answer,
      options: firstCorrect ? [answer, wrongAnswer] : [wrongAnswer, answer],
      problemStudy: { kind: 'choose', picture, quantities: firstCorrect ? [total, distractor] : [distractor, total] },
    }
  })
}
