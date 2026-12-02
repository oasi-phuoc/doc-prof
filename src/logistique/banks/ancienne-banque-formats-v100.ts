import { formatsEvalues } from './ancienne-banque-formats-evalues'
import { questionEvaluee } from './ancienne-banque-formats'
import type { LogistiqueQuestionAssessment } from '../tables'

export const { formats, notions, activite } = formatsEvalues('v100')

export function classer(ref: number, module: string, normal: string, falc: string, rows: [string, string][],
  bloom: LogistiqueQuestionAssessment['bloom'] = 'appliquer') {
  const exemples = rows.map(([question], index) => `${index + 1}. ${question}`).join('\n')
  return notions(module).lister(ref, `${normal}\n${exemples}`, `${falc}\n${exemples}`, rows.map(([, type]) => type),
    { bloom, ordered: true, note: '0,5 point par type exact à la bonne place' })
}

export function juger(ref: number, module: string, normal: string, falc: string, rows: [string, boolean][]) {
  const options = rows.map(([statement]) => statement)
  const bonnesReponses = rows.filter(([, correct]) => correct).map(([statement]) => statement)
  return questionEvaluee(formats.multiple(ref, module, normal, falc, bonnesReponses, options), 'comprendre',
    [rows.length / 2, 'les propositions correctement traitées, 0,5 point chacune'])
}

export function definirPlusieurs(ref: number, module: string, normal: string, falc: string, answers: string[]) {
  return questionEvaluee(formats.question(ref, module, normal, falc, answers.join('\n'), {
    numberedAnswers: answers, numberedLinesPerAnswer: 2, orderedAnswers: true,
  }), 'comprendre', [answers.length, '1 point par définition exacte dans l’ordre demandé'])
}
