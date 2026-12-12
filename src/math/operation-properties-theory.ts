import type { MathTheoryLesson } from './theory-lessons'

const lessons = [
  {
    illustration: 'proprietes-commutativite',
    title: 'Changer l’ordre · Commutativité',
    goal: 'J’échange deux termes ou deux facteurs quand le résultat reste le même.',
    words: [
      ['Termes', 'Les nombres que j’additionne.'],
      ['Facteurs', 'Les nombres que je multiplie.'],
    ],
    operationPropertyImage: { kind: 'arrays', rows: 3, columns: 5 },
    visualAlt: 'Trois rangées de cinq pommes et cinq rangées de trois pommes.',
    steps: [
      'Dans une addition, je peux échanger les termes. 7 + 13 = 13 + 7.',
      'Dans une multiplication, je peux échanger les facteurs. Une rotation échange rangées et colonnes.',
    ],
    example: '3 × 5 = 5 × 3 = 15.',
    exampleInDiscovery: true,
  },
  {
    illustration: 'proprietes-associativite',
    title: 'Changer le regroupement · Associativité',
    goal: 'Je choisis les deux nombres à calculer d’abord.',
    words: [
      ['Regrouper', 'Mettre des nombres entre parenthèses.'],
      ['Associativité', 'Changer le regroupement en gardant le résultat.'],
    ],
    visualAlt: '',
    steps: [
      'Avec des additions, (a + b) + c = a + (b + c).',
      'Avec des multiplications, (a × b) × c = a × (b × c).',
      'Pour rapprocher deux nombres éloignés, j’utilise aussi la commutativité.',
    ],
    example: '38 + 17 + 62 = (38 + 62) + 17 = 100 + 17 = 117.\n4 × 7 × 25 = (4 × 25) × 7 = 100 × 7 = 700.',
  },
  {
    illustration: 'proprietes-distribuer',
    title: 'Développer un produit · Distributivité',
    goal: 'Je transforme un produit avec des parenthèses en somme ou en différence de produits.',
    words: [['Développer', 'Multiplier chaque terme de la parenthèse par le facteur commun.']],
    operationPropertyImage: { kind: 'split-grid', a: 3, b: 4, c: 2, subtract: false },
    visualAlt: 'Un rectangle de trois rangées séparé en quatre et deux colonnes.',
    steps: [
      'Je multiplie chacun des termes par le même facteur. a × (b + c) = a × b + a × c.',
      'Si on retire une partie, je soustrais le deuxième produit. a × (b − c) = a × b − a × c.',
      'Le facteur peut aussi être à droite. (b + c) × a = b × a + c × a.',
    ],
    example: '3 × (4 + 2) = 3 × 4 + 3 × 2 = 12 + 6 = 18.\n7 × 19 = 7 × (20 − 1) = 140 − 7 = 133.',
  },
  {
    illustration: 'proprietes-factoriser',
    title: 'Factoriser pour calculer',
    goal: 'Je transforme une somme ou une différence de produits en un seul produit.',
    words: [['Facteur commun', 'Un nombre qui multiplie chacun des termes.']],
    operationPropertyImage: { kind: 'split-grid', a: 4, b: 8, c: 3, subtract: true },
    visualAlt: 'Un rectangle de quatre rangées et huit colonnes dont trois colonnes sont barrées.',
    steps: [
      'Je repère le facteur commun. Je l’écris devant la parenthèse.',
      'Je recopie les autres facteurs et le signe + ou − dans la parenthèse.',
      'Je calcule d’abord la parenthèse, puis je multiplie.',
    ],
    example: '4 × 8 − 4 × 3 = 4 × (8 − 3) = 4 × 5 = 20.\n8 × 6 + 2 × 6 = (8 + 2) × 6 = 60.',
  },
  {
    illustration: 'proprietes-zero-un',
    title: 'Calculer avec 0 et 1',
    goal: 'J’identifie les cas où le résultat se lit immédiatement.',
    words: [
      ['Élément neutre', 'Un nombre qui laisse l’autre nombre inchangé.'],
      ['Élément absorbant', 'En multiplication, le produit vaut 0 dès qu’un facteur vaut 0.'],
    ],
    visualAlt: '',
    steps: [],
    studyExplanationTables: [{
      introduction: 'Dans ce tableau, a représente un nombre.',
      headers: ['Opération', 'Règle'],
      rows: [
        ['Addition', 'a + 0 = 0 + a = a'],
        ['Soustraction', 'a − 0 = a et a − a = 0'],
        ['Multiplication', 'a × 1 = 1 × a = a et a × 0 = 0 × a = 0'],
        ['Division', 'a ÷ 1 = a. Si a ≠ 0, alors 0 ÷ a = 0 et a ÷ a = 1.'],
      ],
    }],
    example: '146 × 1 = 146 et 146 × 0 = 0.',
  },
  {
    illustration: 'proprietes-inverses',
    title: 'Faire le chemin inverse',
    goal: 'Je retrouve un nombre de départ ou je vérifie un résultat.',
    words: [['Opérations inverses', 'Deux opérations qui permettent de revenir au nombre de départ.']],
    visualAlt: '',
    steps: [
      'Pour annuler une addition, je soustrais le même nombre. Pour annuler une soustraction, je l’ajoute.',
      'Pour annuler une multiplication par un nombre non nul, je divise par ce nombre. Pour annuler une division, je multiplie par le diviseur.',
    ],
    example: '28 + 17 = 45, donc 45 − 17 = 28.\n7 × 8 = 56, donc 56 ÷ 8 = 7.',
  },
  {
    illustration: 'proprietes-compenser',
    title: 'Conserver la différence ou le quotient',
    goal: 'Je transforme les deux nombres pour calculer plus facilement.',
    words: [['Différence', 'Résultat d’une soustraction.'], ['Quotient', 'Résultat d’une division.']],
    visualAlt: '',
    steps: [
      'Je garde la même différence en ajoutant ou en soustrayant le même nombre aux deux termes.',
      'Je garde le même quotient en multipliant ou en divisant les deux nombres par le même nombre non nul.',
    ],
    example: '83 − 47 = (83 + 3) − (47 + 3) = 86 − 50 = 36.\n240 ÷ 15 = (240 ÷ 5) ÷ (15 ÷ 5) = 48 ÷ 3 = 16.',
  },
  {
    illustration: 'proprietes-verifier',
    title: 'Choisir une propriété et vérifier',
    goal: 'Je reconnais quand une transformation conserve le résultat.',
    words: [['Contre-exemple', 'Un exemple qui suffit à montrer qu’une règle ne fonctionne pas toujours.']],
    visualAlt: '',
    steps: [
      'Dans une soustraction ou une division, échanger les nombres ou déplacer les parenthèses peut changer le résultat.',
      'Pour diviser une somme ou une différence, je peux diviser chaque terme du dividende par le même diviseur non nul.',
      'Quand la somme se trouve au diviseur, je calcule la parenthèse avant de diviser.',
    ],
    example: '(12 − 5) − 2 = 5 alors que 12 − (5 − 2) = 9.\n(24 + 12) ÷ 6 = 24 ÷ 6 + 12 ÷ 6 = 6.\n24 ÷ (2 + 4) = 4 alors que 24 ÷ 2 + 24 ÷ 4 = 18.',
  },
] satisfies MathTheoryLesson[]

const [introduction, ...continuation] = lessons
export const operationPropertiesTheory = { ...introduction!, singleStudyPage: true as const, continuation: continuation.map(lesson => ({ ...lesson, singleStudyPage: true as const })) }
