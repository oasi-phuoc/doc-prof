import { questionEvaluee, type Verification } from './ancienne-banque-formats'

const normal = 'Citez les six éléments de la règle des 6B, dans l’ordre de votre choix.'
const falc = 'Quels sont les six éléments de la règle des 6B ? Écrivez-les dans l’ordre de votre choix.'
const answers = ['Bonne marchandise', 'Bonne quantité', 'Bonne qualité', 'Bon moment', 'Bon endroit', 'Bon prix']

export const restitutionSixBV095: Verification = questionEvaluee({
  id: 'log-103-verification-source-2',
  module: '103',
  revision: '103-restitution-v095',
  kind: 'verification',
  approvedFor: ['CFC', 'AFP'],
  prompt: normal,
  wording: { normal, falc },
  answer: 'Bonne marchandise, bonne quantité, bonne qualité, bon moment, bon endroit et bon prix ou coût adapté au service.',
  numberedAnswers: answers,
  shortAnswers: true,
}, 'memoriser', [3, 'les six B distincts, à raison de 0,5 point chacun. Accepter notamment « coût adapté au service » pour « bon prix ».'])
