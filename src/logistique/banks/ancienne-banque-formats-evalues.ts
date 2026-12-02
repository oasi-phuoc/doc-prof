import type { LogistiqueUnit } from '../approved-banks'
import { reponsesNumerotees } from '../responses'
import type { LogistiqueDocumentQuestion, LogistiqueQuestionAssessment } from '../tables'
import { deuxDiplomes, formatsBanqueHistorique, questionEvaluee, type CritereHistorique } from './ancienne-banque-formats'

type Bloom = LogistiqueQuestionAssessment['bloom']

export function formatsEvalues(revision: `v${number}`) {
  const formats = formatsBanqueHistorique(revision)

  function notions(module: string, diplomes = deuxDiplomes as LogistiqueUnit['approvedFor']) {
    return {
      definir(ref: number, normal: string, falc: string, answer: string, critere = 'la notion exacte') {
        return questionEvaluee(formats.question(ref, module, normal, falc, answer, { responseLineCount: 2 }, diplomes),
          'memoriser', [1, critere])
      },
      expliquer(ref: number, normal: string, falc: string, answer: string, premier: string, second: string, bloom: Bloom = 'comprendre') {
        return questionEvaluee(formats.question(ref, module, normal, falc, answer, { responseLineCount: 3 }, diplomes),
          bloom, [1, premier], [1, second])
      },
      lister(ref: number, normal: string, falc: string, answers: string[], options?: {
        bloom?: Bloom; note?: string; ordered?: true; long?: true
      }) {
        return questionEvaluee(formats.question(ref, module, normal, falc, answers.join('\n'), {
          numberedAnswers: answers, orderedAnswers: options?.ordered,
          shortAnswers: !options?.long && reponsesNumerotees(answers).columns === 2 ? true : undefined,
        }, diplomes), options?.bloom ?? 'memoriser', [answers.length / 2, options?.note ?? '0,5 point par élément exact et distinct'])
      },
      choisir(ref: number, normal: string, falc: string, answer: string, autres: string[], bloom: Bloom = 'memoriser') {
        return questionEvaluee(formats.qcm(ref, module, normal, falc, answer, [answer, ...autres], diplomes), bloom, [0.5, 'la bonne réponse'])
      },
      calculer(ref: number, normal: string, falc: string, calcul: string, answer: string, ...criteres: CritereHistorique[]) {
        return questionEvaluee(formats.calcul(ref, module, normal, falc, calcul, answer, undefined, diplomes), 'appliquer',
          ...(criteres.length ? criteres : [[1, 'la démarche et les unités'], [1, 'le résultat exact avec l’unité']] as const))
      },
    }
  }

  function activite(ref: number, module: string, slug: string, titre: string, normal: string, falc: string,
    headers: [string, string], rows: [string, string][], questions: LogistiqueDocumentQuestion[],
    diplomes: LogistiqueUnit['approvedFor'] = deuxDiplomes): Extract<LogistiqueUnit, { kind: 'situation' }> {
    return {
      id: `log-${module}-cas-${slug}-pdf-${ref}-${revision}`, module, revision: `ancienne-banque-${revision}`,
      kind: 'situation', approvedFor: diplomes, prompt: normal, wording: { normal, falc }, answer: '',
      table: { presentation: 'cas-mixte', title: titre, supportOnce: true, headers, rows, questions },
    }
  }

  function classer(ref: number, module: string, normal: string, falc: string, rows: [string, string][],
    bloom: Bloom = 'appliquer', diplomes: LogistiqueUnit['approvedFor'] = deuxDiplomes) {
    const exemples = rows.map(([question], index) => `${index + 1}. ${question}`).join('\n')
    return notions(module, diplomes).lister(ref, `${normal}\n${exemples}`, `${falc}\n${exemples}`, rows.map(([, type]) => type),
      { bloom, ordered: true, note: '0,5 point par type exact à la bonne place' })
  }

  function juger(ref: number, module: string, normal: string, falc: string, rows: [string, boolean][],
    diplomes: LogistiqueUnit['approvedFor'] = deuxDiplomes) {
    const options = rows.map(([statement]) => statement)
    const bonnesReponses = rows.filter(([, correct]) => correct).map(([statement]) => statement)
    return questionEvaluee(formats.question(ref, module, normal, falc, bonnesReponses.join('\n'), {
      options, choice: { kind: 'multiple', correct: bonnesReponses },
    }, diplomes), 'comprendre',
      [rows.length / 2, 'les propositions correctement traitées, 0,5 point chacune'])
  }

  function definirPlusieurs(ref: number, module: string, normal: string, falc: string, answers: string[],
    diplomes: LogistiqueUnit['approvedFor'] = deuxDiplomes) {
    return questionEvaluee(formats.question(ref, module, normal, falc, answers.join('\n'), {
      numberedAnswers: answers, numberedLinesPerAnswer: 2, orderedAnswers: true,
    }, diplomes), 'comprendre', [answers.length, '1 point par définition exacte dans l’ordre demandé'])
  }

  return { formats, notions, activite, classer, juger, definirPlusieurs }
}
