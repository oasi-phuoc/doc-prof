import type { AdditionTheoryContent } from './addition-theory-content'

export const additionIntroduction = {
  title: 'L’addition jusqu’à 5',
  objectives: ['Mettre des objets ensemble.', 'Compter tous les objets.'],
  legend: ['Nombre au départ', 'Plus', 'Nombre en tout'],
  reminder: '',
  scene: {
    object: 'apple',
    left: 2,
    right: 1,
    lines: [
      {
        speaker: 'Léa', text: 'J’ai 2 pommes.',
        illustration: { file: 'lea-deux-pommes', alt: 'Léa regarde les deux pommes dans ses mains.' },
      },
      {
        speaker: 'Karim', text: 'J’ai 1 pomme.',
        illustration: { file: 'karim-une-pomme', alt: 'Karim regarde la pomme dans sa main.' },
      },
      {
        speaker: 'Léa', text: 'On les met ensemble ?',
        illustration: { file: 'lea-reunit-pommes', alt: 'Léa ajoute une pomme aux deux pommes dans l’assiette.' },
      },
      {
        speaker: 'Karim', text: '2 plus 1, ça fait 3.',
        illustration: { file: 'karim-compte-pommes', alt: 'Karim compte les trois pommes dans l’assiette.' },
      },
    ],
  },
  words: [
    { term: 'Groupe', meaning: '1 objet ou plusieurs.' },
    { term: 'Total', meaning: 'Le nombre en tout.' },
  ],
  rule: 'Une addition donne le total de 2 groupes.',
  ruleExample: '2 + 1 = 3',
  worked: ['4 + 5 = 9'],
  examples: [
    {
      context: 'Cahiers à distribuer',
      object: 'book',
      left: 2,
      right: 2,
      question: 'Combien de cahiers en tout ?',
      answer: 'Il y a 4 cahiers.',
      calculation: '2 + 2 = 4',
    },
    {
      context: 'Tasses à ranger',
      object: 'cup',
      left: 3,
      right: 2,
      question: 'Combien de tasses en tout ?',
      answer: 'Il y a 5 tasses.',
      calculation: '3 + 2 = 5',
    },
  ],
  warning: {
    wrong: '2 + 1 = 2',
    right: '2 + 1 = 3',
    explanation: 'L’ordre des groupes ne change pas le total.',
  },
  summary: ['L’addition met les 2 groupes ensemble.', 'Puis, on compte tous les objets.'],
} satisfies AdditionTheoryContent
