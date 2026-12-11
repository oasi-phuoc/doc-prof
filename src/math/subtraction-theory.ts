import type { SubtractionObjectGroup } from './subtraction-objects'
import type { MathTheoryLesson } from './theory-lessons'
import type { MathItem } from './types'

export type SubtractionTheoryExample = {
  label: string
  text: string
  calculation: string
  objects?: SubtractionObjectGroup
  column?: readonly [number, number]
}

export type SubtractionTheoryDetails = {
  numeral: string
  objectives: readonly [string, string]
  recall: string
  context: string
  objects?: SubtractionObjectGroup
  column?: readonly [number, number]
  examples: readonly [SubtractionTheoryExample, SubtractionTheoryExample]
  warning: string
  takeaway: string
}

type SubtractionTheory = {
  id: string
  lesson: MathTheoryLesson & { subtraction: SubtractionTheoryDetails }
}

export const SUBTRACTION_DECOMPOSITION_THEORY = 'math-theorie-soustraction-decomposition'

export const subtractionTheories: readonly SubtractionTheory[] = [
  {
    id: 'math-theorie-soustraction',
    lesson: {
      title: 'La soustraction jusqu’à 10',
      goal: 'Soustraire, c’est enlever une quantité.',
      visualAlt: 'Cinq pommes au départ. Deux pommes sont barrées.',
      words: [
        ['5', 'Nombre au départ', 'given'],
        ['−', 'Moins'],
        ['2', 'Nombre à enlever', 'step'],
        ['3', 'Nombre qui reste', 'result'],
      ],
      steps: ['Je compte 5 pommes au départ.', 'Je barre les 2 pommes données.', 'Je compte les 3 pommes qui restent.'],
      example: '5 − 2 = 3',
      subtraction: {
        numeral: 'I',
        objectives: ['Enlever des objets.', 'Compter les objets qui restent.'],
        recall: 'Je sais compter de 0 à 10. Zéro veut dire qu’il ne reste aucun objet.',
        context: 'Inès a 5 pommes. Elle donne 2 pommes à Samir. Combien de pommes lui reste-t-il ?',
        objects: { object: 'pomme', start: 5, removed: 2 },
        examples: [
          { label: 'Enlever une partie', text: 'Il y a 4 cahiers. On en range 1.', calculation: '4 − 1 = 3', objects: { object: 'cahier', start: 4, removed: 1 } },
          { label: 'Tout enlever', text: 'Il y a 3 tasses. On les range toutes.', calculation: '3 − 3 = 0', objects: { object: 'tasse', start: 3, removed: 3 } },
        ],
        warning: 'On lit − « moins ». Pour trouver le résultat, compte seulement les objets qui restent.',
        takeaway: 'Je pars d’une quantité. J’en enlève une partie. Je compte ce qui reste.',
      },
    },
  },
  {
    id: SUBTRACTION_DECOMPOSITION_THEORY,
    lesson: {
      title: 'Décomposer pour soustraire',
      goal: 'Je sépare les dizaines et les unités pour calculer de tête.',
      jumps: { start: 54, moves: [-20, -3] },
      visualAlt: 'Sur la droite des nombres, on recule de 20 de 54 à 34, puis de 3 de 34 à 31.',
      words: [
        ['54', 'Nombre au départ', 'given'],
        ['−', 'Moins'],
        ['23', 'Nombre à enlever', 'step'],
        ['31', 'Différence', 'result'],
      ],
      steps: ['Je décompose 54 en 50 et 4, puis 23 en 20 et 3.', 'J’enlève les dizaines. 50 − 20 = 30.', 'J’enlève les unités. 4 − 3 = 1.', 'Je réunis les dizaines et les unités qui restent. 30 + 1 = 31.'],
      example: '54 − 23 = 50 − 20 + 4 − 3 = 31',
      subtraction: {
        numeral: 'II',
        objectives: ['Séparer un nombre en dizaines et unités.', 'Soustraire les dizaines et les unités.'],
        recall: 'Je recule de 20 sur la droite. J’arrive à 34. Je recule encore de 3. Il reste 31 vis.',
        context: 'Un atelier a 54 vis. On utilise 23 vis. Combien de vis reste-t-il ?',
        examples: [
          { label: 'Les unités suffisent', text: 'Enlève 20 à 60, puis 2 à 8. Réunis 40 et 6.', calculation: '68 − 22 = 40 + 6 = 46' },
          { label: 'Les unités ne suffisent pas', text: 'Il reste 50 après les dizaines. Avec 3 unités, il en manque 5 pour en enlever 8. Retire ces 5 à 50.', calculation: '73 − 28 = 50 − 5 = 45' },
        ],
        warning: 'Dans 73 − 28, garde l’ordre 3 − 8 pour les unités. Le manque de 5 unités réduit le résultat des dizaines.',
        takeaway: 'Je sépare les dizaines et les unités. Je garde l’ordre de la soustraction.',
      },
    },
  },
  {
    id: 'math-theorie-soustraction-trous',
    lesson: {
      title: 'Compléter une soustraction à trou',
      goal: 'La place du trou aide à choisir le calcul.',
      visualAlt: '',
      words: [
        ['8', 'Nombre au départ', 'given'],
        ['−', 'Moins'],
        ['□', 'Nombre à enlever, à trouver', 'step'],
        ['5', 'Nombre qui reste', 'result'],
      ],
      steps: ['Je lis le calcul et je repère où se trouve le trou.', 'Je trouve la quantité enlevée avec une soustraction. Je retrouve le nombre au départ avec une addition.', 'Je remplace le trou et je vérifie le calcul.'],
      example: '8 − □ = 5 → 8 − 5 = 3 → 8 − 3 = 5',
      subtraction: {
        numeral: 'III',
        objectives: ['Trouver la quantité enlevée.', 'Retrouver la quantité de départ.'],
        recall: 'Le signe = dit que les deux côtés ont la même valeur. Si 5 + 3 = 8, alors 8 − 3 = 5 et 8 − 5 = 3.',
        context: 'Il y a 8 cahiers sur la table. À la fin, il en reste 5. Combien de cahiers a-t-on rangés ?',
        objects: { object: 'cahier', start: 8, removed: 3 },
        examples: [
          { label: 'Trou à la deuxième place', text: 'J’enlève ce qui reste à la quantité de départ.', calculation: '9 − □ = 4 → 9 − 4 = 5' },
          { label: 'Trou au début', text: 'Je réunis la quantité enlevée et ce qui reste.', calculation: '□ − 3 = 6 → 6 + 3 = 9' },
        ],
        warning: 'Repère le trou avant de calculer. Dans □ − 3 = 6, le nombre cherché est le nombre au départ.',
        takeaway: 'Je trouve le nombre, je le mets dans le trou, puis je vérifie l’égalité.',
      },
    },
  },
  {
    id: 'math-theorie-soustraction-colonnes',
    lesson: {
      title: 'Poser une soustraction',
      goal: 'J’aligne les chiffres et je commence par les unités.',
      visualAlt: 'Soustraction de 17 à 42 avec échange d’une dizaine.',
      words: [
        ['42', 'Nombre au départ', 'given'],
        ['−', 'Moins'],
        ['17', 'Nombre à enlever', 'step'],
        ['25', 'Différence', 'result'],
      ],
      steps: [
        'Je pose 42 en haut. Je pose 17 dessous. J’aligne les unités et les dizaines.',
        'J’écris le signe − à gauche. Je trace un trait sous les nombres.',
        'Je commence par les unités. 2 unités ne suffisent pas pour en enlever 7.',
        'Je change 1 dizaine en 10 unités. Il reste 3 dizaines. J’ai maintenant 12 unités.',
        'Je calcule 12 − 7 = 5. J’écris 5 dans les unités.',
        'Je calcule 3 − 1 = 2. J’écris 2 dans les dizaines. Je lis 25.',
      ],
      example: '42 − 17 = 25',
      subtraction: {
        numeral: 'IV',
        objectives: ['Aligner les chiffres dans les bonnes colonnes.', 'Faire un échange si nécessaire.'],
        recall: 'D veut dire dizaines et U veut dire unités. 42 vaut 4 dizaines et 2 unités, ou 3 dizaines et 12 unités.',
        context: 'Il y a 42 cartons au dépôt. On en expédie 17. Combien de cartons restent au dépôt ?',
        column: [42, 17],
        examples: [
          { label: 'Sans échange', text: '6 − 3 = 3 unités. 5 − 2 = 3 dizaines.', calculation: '56 − 23 = 33', column: [56, 23] },
          { label: 'Avec un échange', text: '42 devient 3 dizaines et 12 unités. Je calcule 12 − 7, puis 3 − 1.', calculation: '42 − 17 = 25', column: [42, 17] },
          { label: 'Avec un zéro dans les dizaines', text: 'Je change 1 centaine en 10 dizaines. Je change 1 de ces dizaines en 10 unités. J’ai 2 centaines, 9 dizaines et 12 unités.', calculation: '302 − 178 = 124', column: [302, 178] },
        ],
        warning: 'Après un échange, je barre le chiffre de départ. J’écris le nouveau chiffre au-dessus.',
        takeaway: 'J’aligne les chiffres. Je commence par les unités. Je vérifie avec 25 + 17 = 42.',
      },
    },
  },
]

export function subtractionTheoryForType(type: string) {
  return subtractionTheories.find(({ id }) => id === type)
}

type SavedTheory = NonNullable<MathItem['mathTheory']>

export function updateSavedSubtractionTheory(type: string, saved: SavedTheory): SavedTheory {
  const current = subtractionTheoryForType(type)?.lesson
  if (!current || !saved.subtraction) return saved
  const mergeJumps = type === SUBTRACTION_DECOMPOSITION_THEORY && !saved.jumps
  if (!mergeJumps && current.subtraction.numeral === saved.subtraction.numeral) return saved
  const recall = mergeJumps && saved.subtraction.recall === 'Une dizaine vaut 10 unités. Par exemple, 54 = 50 + 4.'
    ? current.subtraction.recall : saved.subtraction.recall
  return {
    ...saved,
    ...(mergeJumps ? { jumps: current.jumps, visualAlt: current.visualAlt } : {}),
    subtraction: { ...saved.subtraction, recall, numeral: current.subtraction.numeral },
  }
}
