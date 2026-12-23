// La théorie et les réponses libres lisent les mêmes répliques.
export const identityExpressions: [string,string][] = [
  ['Comment vous appelez-vous ?', 'Je m’appelle Lina Wang.'],
  ['Quel est votre nom de famille ?', 'C’est Wang.'],
  ['Comment ça s’écrit ?', 'Ça s’écrit W, A, N, G.'],
  ['Quel âge avez-vous ?', 'J’ai vingt-six ans.'],
  ['Vous pouvez répéter ?', 'Oui, bien sûr.'],
  ['Enchanté !', 'Ravi de vous connaître !'],
]

export const identityQuestions: [string,string][] = [
  ...identityExpressions.filter(([question])=>question.endsWith('?')),
  ['Quelle est votre nationalité ?', 'Je suis suisse.'],
  ['Quel est votre prénom ?', 'Mon prénom est Lina.'],
  ['Quelle langue parlez-vous ?', 'Je parle français.'],
  ['Où habitez-vous ?', 'J’habite à Lausanne.'],
]

// Une forme verbale par ligne du tableau, puis d’autres personnes et formulations.
type VerbChoice = [sentence:string, verb:string, distractor:string, other:string]
export const identityVerbs: VerbChoice[] = [
  [identityExpressions[0][1], 'm’appelle', 't’appelles', 's’appelle'],
  [identityExpressions[1][0], 'est', 'es', 'sont'],
  [identityExpressions[2][0], 's’écrit', 's’écrivent', 't’écris'],
  [identityExpressions[3][1], 'ai', 'as', 'ont'],
  [identityExpressions[4][0], 'pouvez', 'peux', 'peut'],
  [identityExpressions[5][1], 'connaître', 'connais', 'connaissez'],
  ['Comment vous appelez-vous ?', 'appelez', 'appelles', 'appelle'],
  ['Quel âge avez-vous ?', 'avez', 'avons', 'ont'],
  ['Elle s’appelle Sofia.', 's’appelle', 's’appellent', 'm’appelle'],
  ['Tu peux épeler ton nom ?', 'peux', 'peut', 'pouvez'],
  ['Nous avons trente ans.', 'avons', 'ont', 'avez'],
  ['Son nom de famille est Kovalenko.', 'est', 'êtes', 'sont'],
  ['Tu t’appelles Karim ?', 't’appelles', 'm’appelle', 's’appelle'],
  ['Comment ces deux prénoms s’écrivent ?', 's’écrivent', 's’écrit', 's’écrire'],
  ['Les jumelles ont huit ans.', 'ont', 'a', 'avons'],
  ['Je suis ravi de vous connaître.', 'suis', 'es', 'êtes'],
  ['Mon prénom s’écrit avec un accent.', 's’écrit', 's’écrivent', 's’écrire'],
  ['Vous êtes enchantée de faire sa connaissance.', 'êtes', 'est', 'sont'],
]
export const identityVerbInstruction = 'Souligne la bonne forme du verbe et réécris la phrase.'
export const identityAnswerInstruction = 'Réponds aux questions.'
export const identityQuestionInstruction = 'Écris une question qui correspond à chaque réponse.'
export const identityAnswerTypeLabel = 'Réponds aux questions et trouve la question adaptée.'
