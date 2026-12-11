import { COMPARISON_PORTRAIT_LIMIT, comparisonTypes as c, COMPARISON_TOPIC, portraitComparisonInstruction, REPLACEMENT_DIGITS } from './comparison'
import { countingTypes as n, FRENCH_COUNTING_INSTRUCTION, MATCHING_PAIRS_DEFAULT, MATCHING_PAIRS_MAX,
  NUMBER_LINE_COUNTING_VARIANTS, NUMBER_WRITING_INSTRUCTIONS } from './counting'
import { NUMBER_SEQUENCES_TOPIC } from './numeracy-workshop'
import { measurementTypes as g, MEASUREMENT_TOPIC } from './measurement-pictures'
import { beeMazeInstruction, blackjackInstruction, feederInstruction, pictureMathTypes as p } from './arithmetic-pictures'
import { keyDoorInstruction } from './key-doors'
import type { ExerciseType } from './types'

function practice(id: string, topic: string, label: string, instruction: string, count: number, cap = count, columns = 1): ExerciseType {
  return { id, topic, label, description: instruction, instruction, visual: 'texte',
    preferredCount: count, maxCount: cap, preferredColumns: columns, supportsNumberRange: false }
}

export const comparisonPractices = [
  practice(c.symbol, COMPARISON_TOPIC, 'Quel symbole ?', 'Compare les deux nombres. Écris <, = ou > sur le trait.', 12, 18, 3),
  practice(c.girls, COMPARISON_TOPIC, 'Comparaison en images', portraitComparisonInstruction(c.girls), COMPARISON_PORTRAIT_LIMIT, COMPARISON_PORTRAIT_LIMIT, 3),
  practice(c.boys, COMPARISON_TOPIC, 'Comparaison en images · Le plus petit', portraitComparisonInstruction(c.boys), COMPARISON_PORTRAIT_LIMIT, COMPARISON_PORTRAIT_LIMIT, 3),
  practice(c.parcels, COMPARISON_TOPIC, 'Comparer des paquets',
    'Lis le nombre sur chaque paquet. Dans chaque case, entoure le paquet qui contient le plus d’objets.', 9, 18, 3),
  practice(c.ascending, COMPARISON_TOPIC, 'Ordonner les nombres · Du plus petit au plus grand',
    'Lis les nombres. Recopie-les dans les cases, du plus petit au plus grand.', 3, 5),
  practice(c.descending, COMPARISON_TOPIC, 'Ordonner les nombres · Du plus grand au plus petit',
    'Lis les nombres. Recopie-les dans les cases, du plus grand au plus petit.', 3, 5),
  practice(c.digits, COMPARISON_TOPIC, 'Replacer les chiffres',
    `Dans chaque série, place les chiffres ${REPLACEMENT_DIGITS.join(', ')} dans les cases vides. Utilise chaque chiffre une fois. Les nombres vont du plus petit au plus grand.`, 5, 6),
  practice(c.tickets, COMPARISON_TOPIC, 'Les billets de tombola',
    'Les billets portent les nombres de 1 à 100. Écris un nombre sur chaque billet vide. Les nombres doivent aller du plus petit au plus grand.', 3, 5),
  practice(c.bricks, COMPARISON_TOPIC, 'Entourer les briques',
    'Lis la phrase au-dessus de chaque mur. Entoure toutes les briques qui conviennent.', 3, 4),
  practice(c.bags, COMPARISON_TOPIC, 'Les sacs de noix',
    'Le nombre indique combien de noix contient chaque sac. Lis la phrase. Colorie tous les sacs qui conviennent.', 3, 4),
  practice(c.lotto, COMPARISON_TOPIC, 'Loto particulier',
    'Lis les nombres proposés. Pour chaque carte, écris les nombres dans les cases qui conviennent. Écris les autres dans la dernière case.', 1),
  practice(g.dough, COMPARISON_TOPIC, 'Bonne pâte',
    'Sur chaque balance, le plateau de la forme la plus lourde descend. Observe les balances et réponds.', 2, 6),
  practice(g.seesaw, COMPARISON_TOPIC, 'Les balançoires',
    'Regarde les balançoires. La personne la plus lourde est en bas. Qui fait monter les deux autres ?', 1),
  practice(g.weights, COMPARISON_TOPIC, 'Les balances',
    'Lis les indices. Classe les formes de la plus lourde à la plus légère. Écris le rang sous chaque forme.', 1),
]

export const countingPractices = [
  practice(n.dots, 'nombres', 'Les nombres à relier', 'Commence par le plus petit nombre. Relie les points dans l’ordre. Relie le dernier point au premier.', 1, 3),
  practice(n.bubbles, NUMBER_SEQUENCES_TOPIC, 'Complète les bulles', NUMBER_LINE_COUNTING_VARIANTS.bulles.instruction, 4, 6),
  practice(n.arrow, NUMBER_SEQUENCES_TOPIC, 'La bonne place', 'Lis les nombres sur la droite. Compte les graduations une par une. Écris dans la case le nombre indiqué par la flèche.', 6, 7),
  practice(n.decimalArrow, 'decimaux', 'La bonne place', 'Lis les repères et compte les graduations. Écris dans la case le nombre décimal indiqué par la flèche.', 2, 7),
  practice(n.interval, NUMBER_SEQUENCES_TOPIC, 'L’écart entre les graduations', NUMBER_LINE_COUNTING_VARIANTS.ecart.instruction, 4, 6),
  practice(n.french, 'nombres', 'Compter en français', FRENCH_COUNTING_INSTRUCTION, 1),
  practice(n.matching, 'nombres', 'Relier le même nombre', 'Lis les cases. Relie les deux cases qui montrent le même nombre.', MATCHING_PAIRS_DEFAULT, MATCHING_PAIRS_MAX),
  practice(n.write, 'nombres', 'Écrire les nombres', NUMBER_WRITING_INSTRUCTIONS.ecrire, 8, 12),
  practice(n.choice, 'nombres', 'Entourer le bon nombre et compléter',
    'Quand les dizaines et les unités sont données, entoure le bon nombre. Quand un nombre est déjà entouré, écris ses dizaines et ses unités.', 8, 12),
  practice(n.tiles, 'nombres', 'Les carrelages',
    'Un groupe de 10 catelles fait une dizaine. Lis chaque phrase. Écris les dizaines et les unités, ou écris le nombre total de catelles.', 6, 8),
]

export const legacyPyramidBricksPractice = practice(p.bricks, 'addition', 'Les pyramides à trous',
  'Chaque brique est posée sur deux autres briques. Additionne les nombres des deux briques du dessous pour trouver celui du dessus. Complète les cases vides.', 6, 9, 3)

export const legacyAdditionMazePractice = practice(p.maze, 'addition', 'Les labyrinthes d’addition',
  'Pars de la flèche. Additionne les nombres des cases de ton chemin. Avance en haut, en bas, à gauche ou à droite. Ne passe jamais deux fois par la même case. Arrive à la sortie avec le total indiqué.', 3, 3)

export const legacyTwentyCardsPractice = practice(p.twenty, 'addition', 'Les cartes qui font 20',
  'Additionne les nombres des trois cartes. Complète la carte vide pour que les quatre cartes donnent 20.', 8, 12, 4)

export const additionPicturePractices = [
  practice(p.bee, 'addition', 'L’abeille et la ruche',
    beeMazeInstruction(), 1),
  practice(p.pyramid, 'addition', 'Les pyramides',
    'Regarde la pyramide complétée. Additionne les deux nombres d’en bas pour remplir la case juste au-dessus.', 12, 12),
  practice(p.thirty, 'addition', 'Black Jack', blackjackInstruction(), 9, 12, 3),
  practice(p.birds, 'addition', 'Les mangeoires',
    feederInstruction(), 1),
]
export const subtractionPicturePractices = [
  practice(p.paths, 'soustraction', 'La biche et la renarde',
    'Lisez le nombre dans chaque bulle. Calculez les soustractions. Coloriez le chemin jusqu’au petit en suivant les cases qui donnent ce nombre. Utilisez deux couleurs différentes.', 1),
  practice(p.keys, 'soustraction', 'Les clés et les portes',
    keyDoorInstruction(3), 1),
  practice(p.pirates, 'soustraction', 'Le coffre des pirates',
    'Regardez les quatre nombres du coffre. Effectuez les calculs sur les parchemins. Entourez les noms des deux pirates qui obtiennent ces quatre nombres, dans n’importe quel ordre.', 1),
]
export const subtractionBlackjackPractice = practice(p.blackjackSubtract, 'soustraction', 'Black Jack', blackjackInstruction(undefined, true), 9, 12, 3)
export const decompositionPractices = {
  addition: [
    practice(p.addBridge, 'addition', 'Décomposer · Passer par la dizaine',
      'Regarde l’exemple. Coupe le nombre ajouté en deux. Ajoute d’abord ce qui manque pour atteindre la dizaine. Ajoute ensuite le reste. Complète les traits.', 6, 8),
    practice(p.addRound, 'addition', 'Décomposer · Ajouter 10 puis enlever',
      'Regarde l’exemple. Ajoute 10. Enlève ce que tu as ajouté en trop. Complète les traits.', 6, 8),
  ],
  subtraction: practice(p.subBridge, 'soustraction', 'Décomposer · Échanger une dizaine',
    'Regarde l’exemple. Sépare une dizaine du nombre de départ. Enlève les unités à cette dizaine. Complète les traits.', 6, 8),
  subtractionRound: practice(p.subRound, 'soustraction', 'Soustraire 10 puis ajouter',
    'Soustrayez 10. Ajoutez ce que vous avez enlevé en trop. Complétez les traits.', 6, 8),
}
export const legacyMultiplicationPicturePractices = [
  practice(p.eggs, 'multiplication', 'Œufs par 4, 5 ou 6', 'Compte les boîtes. Compte les œufs dans une boîte. Écris la multiplication et le nombre total d’œufs. Tu peux utiliser la calculatrice.', 3, 4),
  practice(p.counters, 'multiplication', 'Les groupes de jetons', 'Compte les groupes. Compte les jetons dans un groupe. Écris la multiplication et le nombre total de jetons. Tu peux utiliser la calculatrice.', 3, 4),
  practice(p.patio, 'multiplication', 'Pavés de bonnes intentions', 'Regarde les pavés autour du parasol. Trouve combien il y a de lignes et de colonnes. Calcule le nombre total de pavés. Tu peux utiliser la calculatrice.', 2, 3, 2),
]
export const MULTIPLICATION_PICTURE_QUESTION_LIMIT = 6

export function isMultiplicationPicturePractice(type: string) {
  return type === p.multiplicationImages || type === p.grids || type === p.dessertTrays || type === p.chocolate
}

export const multiplicationPicturePractices = [
  practice(p.multiplicationImages, 'multiplication', 'Multiplication en image',
    'Compte les groupes, puis les objets dans un groupe. Écris la multiplication et le total.', 3, MULTIPLICATION_PICTURE_QUESTION_LIMIT),
  practice(p.grids, 'multiplication', 'Quadrillages et pavés',
    'Compte les lignes et les colonnes. Écris la multiplication et le nombre total de cases, même si certaines sont cachées.', 4, MULTIPLICATION_PICTURE_QUESTION_LIMIT, 2),
  practice(p.dessertTrays, 'multiplication', 'Petits gâteaux',
    'Les pièces visibles représentent une rangée. Comptez-les et multipliez par le nombre de rangées indiqué. Écrivez le calcul et le total.', 2, MULTIPLICATION_PICTURE_QUESTION_LIMIT),
  practice(p.chocolate, 'multiplication', 'Les plaques de chocolat', 'Compte les plaques. Calcule le nombre de carrés d’une plaque, puis le nombre total de carrés.',
    2, MULTIPLICATION_PICTURE_QUESTION_LIMIT),
  practice(p.productPyramid, 'multiplication', 'Les pyramides',
    'Regardez la pyramide complétée. Multipliez les deux nombres du dessous pour remplir la case juste au-dessus.', 9, 12),
]
export const measurementPractices = [
  practice(g.paper, 'aires', 'L’air de rien',
    'Regarde les deux formes vertes. Quelle forme utilise le plus de papier ? Si elles utilisent autant de papier, écris-le. Explique ta réponse.', 1),
  practice(g.paint, 'aires', 'Les peintures',
    'Regarde les six tableaux. Cherche le tableau où il y a moins de rouge que de blanc. Écris son numéro.', 1),
  practice(g.petanque, MEASUREMENT_TOPIC, 'La pétanque', 'Le petit point rouge est le cochonnet. Compare les longueurs des ficelles avec ta règle. La boule la plus proche gagne. Quelle boule a gagné ?', 1),
  practice(g.beach, MEASUREMENT_TOPIC, 'La plage', 'Mesure chaque distance entre les deux points noirs. Écris les lettres dans l’ordre, de l’enfant le plus proche du rivage au plus éloigné.', 1),
  practice(g.liquid, MEASUREMENT_TOPIC, 'Tous ces récipients', 'Les quatre récipients sont identiques. Entoure celui qui contient le moins d’eau. Classe ensuite les récipients du plus rempli au moins rempli.', 1),
]


const picturePractices = [
  ...comparisonPractices, ...countingPractices, ...measurementPractices,
  ...additionPicturePractices, legacyAdditionMazePractice, legacyPyramidBricksPractice, ...subtractionPicturePractices, subtractionBlackjackPractice, ...multiplicationPicturePractices,
  ...legacyMultiplicationPicturePractices,
  ...decompositionPractices.addition, decompositionPractices.subtraction, decompositionPractices.subtractionRound,
]
const picturePracticeById = new Map([...picturePractices, legacyTwentyCardsPractice].map((type) => [type.id, type]))
const a5Capacity: Readonly<Record<string, number>> = {
  [c.symbol]: 15, [c.girls]: COMPARISON_PORTRAIT_LIMIT, [c.boys]: COMPARISON_PORTRAIT_LIMIT, [c.parcels]: 18, [c.ascending]: 4, [c.descending]: 4,
  [c.digits]: 5, [c.tickets]: 4, [c.bricks]: 3, [c.bags]: 3,
  [g.dough]: 6,
  [n.dots]: 1, [n.bubbles]: 5, [n.arrow]: 5, [n.interval]: 5, [n.write]: 10, [n.choice]: 8, [n.tiles]: 6,
  [p.pyramid]: 9, [p.productPyramid]: 9, [p.bricks]: 9, [p.thirty]: 12, [p.blackjackSubtract]: 12, [p.twenty]: 12, [p.maze]: 3,
  [p.addBridge]: 8, [p.addRound]: 8, [p.subBridge]: 8, [p.subRound]: 8, [p.eggs]: 4, [p.counters]: 4,
  [p.multiplicationImages]: 2, [p.grids]: 4, [p.patio]: 3, [p.dessertTrays]: 2, [p.chocolate]: 2,
}

export function picturePracticeCapacity(exerciseType: string, a5: boolean): number | undefined {
  if (exerciseType === p.multiplicationImages && !a5) return 3
  if (exerciseType === p.dessertTrays && !a5) return 4
  const type = picturePracticeById.get(exerciseType)
  return type && (a5 ? a5Capacity[exerciseType] ?? 1 : exerciseType === n.dots ? 2 : exerciseType === n.arrow ? 6 : type.maxCount)
}
