import type { ExerciseType, Topic } from '@/math/types'

export const TCM_CSC_DOMAIN = 'tcm-csc' as const

export const TCM_CSC_TOPICS: Topic[] = [
  { id: 'tcm-csc-info', label: 'Informations', domain: 'tcm-csc' },
  { id: 'tcm-csc-test', label: 'Test CSC', domain: 'tcm-csc' },
]

/** Les identifiants des types restent stables dans les fiches enregistrées. */
export const TCM_CSC_PAGE_GROUPS = [
  [3], [1, 2], [18, 8], [12, 13], [4, 5], [6, 25, 7], [9, 16],
  [10], [11], [14, 15], [17], [19], [20], [22, 23], [24],
] as const

const sheetOrder: readonly number[] = TCM_CSC_PAGE_GROUPS.flat()

export function cscSheetNumber(typeNumber: number): number {
  const index = sheetOrder.indexOf(typeNumber)
  return index === -1 ? typeNumber : index + 1
}

/** Plafond du champ Questions quand il compte des éléments d’un seul dessin. */
export function cscQuestionLimit(typeId: string): number | undefined {
  if (typeId === 'tcm-csc-ex03') return 12
  if (typeId === 'tcm-csc-ex14') return 6
  if (typeId === 'tcm-csc-ex15') return 5
  if (typeId === 'tcm-csc-ex17') return 9
  if (typeId === 'tcm-csc-ex19' || typeId === 'tcm-csc-ex20') return 15
  return undefined
}
const exercise = (number: number, label: string, instruction: string, columns = 1): ExerciseType => ({
  id: `tcm-csc-ex${String(number).padStart(2, '0')}`, topic: 'tcm-csc-test', label: `${cscSheetNumber(number)} — ${label}`,
  description: instruction, instruction, visual: 'texte', preferredColumns: columns,
})
const problemInstruction = 'Écrivez le calcul et le résultat dans la grille.'

export const TCM_CSC_EXERCISE_TYPES: ExerciseType[] = [
  {
    id: 'tcm-csc-consignes',
    topic: 'tcm-csc-info',
    label: 'Consignes du test',
    description: 'Page d’informations et consignes du test TCM CSC.',
    instruction: 'Lisez les consignes avant de commencer le test.',
    visual: 'texte',
    preferredColumns: 1,
  },
  exercise(3, 'Entourer les nombres', 'Entourez les nombres que vous entendez.'),
  exercise(1, 'Nombres entendus', 'Écrivez le nombre que vous entendez.'),
  exercise(2, 'Calculs entendus', 'Écrivez le calcul et son résultat.'),
  exercise(18, 'Compter les formes', ''),
  exercise(8, 'Décomposer les nombres', 'Décomposez les nombres en centaines, dizaines et unités.\nExemple : 243 = 200 + 40 + 3'),
  exercise(12, 'Reproduire une figure', 'Reproduisez la même figure sur le quadrillage de droite.'),
  exercise(13, 'Agrandir une figure', 'Reproduisez la figure sur le grand quadrillage de droite.'),
  exercise(4, 'Suites avec indication', 'Complétez les suites de nombres.'),
  exercise(5, 'Suites sans aide', 'Complétez les suites de nombres.'),
  exercise(6, 'Ranger du plus petit au plus grand', 'Écrivez les nombres du plus petit au plus grand.'),
  exercise(25, 'Ranger du plus grand au plus petit', 'Écrivez les nombres du plus grand au plus petit.'),
  exercise(7, 'Comparer de 0 à 100', 'Comparez les nombres et écrivez <, > ou =.', 2),
  exercise(9, 'Nommer les signes', 'Écrivez le nom de chaque signe.'),
  exercise(16, 'Suites graphiques', 'Cochez la forme qui continue la suite.'),
  exercise(10, 'Additions et soustractions posées', 'Calculez les additions et les soustractions.', 2),
  exercise(11, 'Poser les opérations', 'Posez les nombres dans les grilles, puis calculez.', 2),
  exercise(14, 'Comparer des longueurs', ''),
  exercise(15, 'Relier des points', 'Avec la règle, reliez les points.'),
  exercise(17, 'Nommer les formes', 'Écrivez le nom de chaque forme géométrique.'),
  exercise(19, 'Lire les coordonnées', 'Écrivez les coordonnées de chaque forme.'),
  exercise(20, 'Placer les formes', 'Dessinez chaque forme à l’emplacement indiqué.'),
  // L’identifiant historique ex21 n’est pas utilisé.
  exercise(22, 'Problème à une opération', problemInstruction),
  exercise(23, 'Problème à une opération', problemInstruction),
  exercise(24, 'Problème à deux opérations', problemInstruction),
]
