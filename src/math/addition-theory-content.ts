export type AdditionObject = 'apple' | 'cup' | 'book'

export type AdditionTheoryContent = {
  title: string
  objectives: [string, string]
  legend: [string, string, string]
  reminder: string
  scene: {
    object: AdditionObject
    left: number
    right: number
    lines: { speaker: string; text: string; illustration?: { file: string; alt: string }; counts?: number[]; column?: boolean }[]
  }
  words: [{ term: string; meaning: string }, { term: string; meaning: string }]
  rule: string
  ruleExample: string
  worked: string[]
  examples: {
    context: string
    object: AdditionObject
    left: number
    right: number
    question: string
    answer: string
    calculation: string
  }[]
  warning: { wrong: string; right: string; explanation: string }
  summary: [string, string]
}

export const additionTheoryContent = {
  decomposition: {
    title: 'Décomposer pour additionner',
    objectives: ['Séparer un nombre en 2 parties.', 'Regrouper pour trouver le total.'],
    legend: ['Dizaines', 'Unités', 'Total'],
    reminder: '10 objets font 1 groupe de 10.',
    scene: {
      object: 'book',
      left: 2,
      right: 3,
      lines: [
        { speaker: 'Amira', text: 'J’ai 2 cahiers.', counts: [2] },
        { speaker: 'Tiago', text: 'J’ai 3 cahiers.', counts: [3] },
        { speaker: 'Amira', text: 'Sépare tes 3 cahiers.', counts: [1, 2] },
        { speaker: 'Tiago', text: 'Je fais 1 et 2.', counts: [1, 2] },
      ],
    },
    words: [
      { term: 'Unité', meaning: '1 objet compté seul.' },
      { term: 'Dizaine', meaning: '1 groupe de 10 unités.' },
    ],
    rule: 'Sépare les dizaines et les unités.',
    ruleExample: '24 = 20 + 4',
    worked: [
      '24 = 20 + 4',
      '13 = 10 + 3',
      '24 + 13 = 20 + 10 + 4 + 3',
      '24 + 13 = 30 + 7 = 37',
    ],
    examples: [
      {
        context: '24 cahiers et 13 cahiers',
        object: 'book',
        left: 4,
        right: 3,
        question: 'Combien d’unités vois-tu ?',
        answer: 'Je vois 7 unités. Le total est 37.',
        calculation: '24 + 13 = 30 + 7 = 37',
      },
      {
        context: '35 tasses et 25 tasses',
        object: 'cup',
        left: 5,
        right: 5,
        question: 'Combien d’unités vois-tu ?',
        answer: 'Je vois 10 unités. Le total est 60.',
        calculation: '35 + 25 = 50 + 10 = 60',
      },
    ],
    warning: {
      wrong: '24 = 2 + 4',
      right: '24 = 20 + 4',
      explanation: 'Le 2 représente 2 dizaines.',
    },
    summary: ['Additionne les dizaines.', 'Additionne les unités, puis réunis les 2 résultats.'],
  },
  trou: {
    title: 'Compléter une addition à trou',
    objectives: ['Repérer la case vide.', 'Trouver le nombre qui manque.'],
    legend: ['Nombre connu', 'Case vide', 'Total'],
    reminder: '2 tasses et 3 tasses font 5.',
    scene: {
      object: 'cup',
      left: 2,
      right: 3,
      lines: [
        { speaker: 'Beatriz', text: 'Il faut 5 tasses.', illustration: { file: 'addition-trou-besoin', alt: 'Beatriz montre cinq doigts.' } },
        { speaker: 'Bao', text: 'On a 2 tasses.', illustration: { file: 'addition-trou-disponibles', alt: 'Bao regarde les deux tasses disponibles.' } },
        { speaker: 'Beatriz', text: 'Il en manque combien ?', illustration: { file: 'addition-trou-manque', alt: 'Beatriz se demande combien de tasses manquent.' } },
        { speaker: 'Bao', text: 'Il manque 3 tasses.', illustration: { file: 'addition-trou-solution', alt: 'Bao montre les trois tasses à ajouter.' } },
      ],
    },
    words: [
      { term: 'Case vide', meaning: 'La place du nombre manquant.' },
      { term: 'Total', meaning: 'Le nombre en tout.' },
    ],
    rule: 'Enlève le nombre connu du total.',
    ruleExample: '2 + □ = 5',
    worked: [
      '2 + □ = 5 ou □ + 2 = 5',
      'Dans les 2 cas, 5 − 2 = 3.',
      'Case à droite. 2 + 3 = 5.',
      'Case à gauche. 3 + 2 = 5.',
    ],
    examples: [
      {
        context: 'Préparer 7 cahiers',
        object: 'book',
        left: 3,
        right: 4,
        question: 'Il manque combien de cahiers ?',
        answer: 'Il manque 4 cahiers.',
        calculation: '3 + □ = 7 → 3 + 4 = 7',
      },
      {
        context: 'Préparer 6 tasses',
        object: 'cup',
        left: 2,
        right: 4,
        question: 'Il manque combien de tasses ?',
        answer: 'Il manque 2 tasses.',
        calculation: '□ + 4 = 6 → 2 + 4 = 6',
      },
    ],
    warning: {
      wrong: '2 + 5 = 5',
      right: '2 + 3 = 5',
      explanation: 'La case contient seulement le nombre manquant.',
    },
    summary: ['Pars du total. Enlève le nombre connu.', 'Vérifie en refaisant l’addition.'],
  },
  colonne: {
    title: 'L’addition en colonnes',
    objectives: ['Placer chaque chiffre dans la bonne colonne.', 'Additionner de droite à gauche, avec ou sans retenue.'],
    legend: ['Dizaines', 'Unités', 'Résultat'],
    reminder: '10 unités font 1 dizaine.',
    scene: {
      object: 'cup',
      left: 4,
      right: 3,
      lines: [
        { speaker: 'Nadia', text: 'J’ai 4 tasses.', counts: [4] },
        { speaker: 'Abdi', text: 'J’ai 3 tasses.', counts: [3] },
        { speaker: 'Nadia', text: 'Écris 3 sous 4.', column: true },
        { speaker: 'Abdi', text: '4 et 3 font 7.', counts: [7] },
      ],
    },
    words: [
      { term: 'Colonne', meaning: 'Les chiffres de même valeur sont les uns sous les autres.' },
      { term: 'Retenue', meaning: 'Le nombre que tu reportes dans la colonne de gauche.' },
    ],
    rule: 'Aligne les unités. Commence par les unités.',
    ruleExample: '27 + 15 = 42',
    worked: [
      'Pose 15 sous 27. Aligne les unités et les dizaines.',
      '7 + 5 = 12. Écris 2 dans les unités.',
      'Reporte 1 dans les dizaines.',
      '2 + 1 + 1 = 4. Le résultat est 42.',
    ],
    examples: [
      {
        context: 'Sans retenue',
        object: 'book',
        left: 4,
        right: 3,
        question: 'Combien d’unités au total ?',
        answer: 'Il y a 7 unités.',
        calculation: '24 + 13 = 37',
      },
      {
        context: 'Avec retenue',
        object: 'cup',
        left: 5,
        right: 5,
        question: 'Combien d’unités restent à droite ?',
        answer: 'Il reste 0 unité à droite.',
        calculation: '25 + 15 = 40',
      },
    ],
    warning: {
      wrong: '27 + 15 = 32',
      right: '27 + 15 = 42',
      explanation: 'Ajoute aussi la retenue.',
    },
    summary: ['Aligne les unités, les dizaines et les centaines. Commence à droite.',
      'Écris un chiffre sous le trait. Si tu as une retenue, ajoute-la dans la colonne de gauche.'],
  },
} satisfies Record<'decomposition' | 'trou' | 'colonne', AdditionTheoryContent>
