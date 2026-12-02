import type { LogistiqueUnit } from '../approved-banks'
import { reponsesNumerotees } from '../responses'
import type { LogistiqueDocumentQuestion, LogistiqueQuestionAssessment } from '../tables'
import { deuxDiplomes, etapeEvaluee, formatsBanqueHistorique, questionEvaluee, type CritereHistorique } from './ancienne-banque-formats'

type Bloom = LogistiqueQuestionAssessment['bloom']
const { question, calcul, qcm, classement } = formatsBanqueHistorique('v098')

export function ouvrir(ref: number, module: string, bloom: Bloom, lignes: 2 | 3, normal: string, falc: string, reponse: string,
  ...criteres: CritereHistorique[]) {
  return questionEvaluee(question(ref, module, normal, falc, reponse, { responseLineCount: lignes }), bloom, ...criteres)
}

export function citer(ref: number, module: string, bloom: Bloom, normal: string, falc: string, reponses: string[], note?: string) {
  return questionEvaluee(question(ref, module, normal, falc, reponses.join('\n'), {
    numberedAnswers: reponses, shortAnswers: reponsesNumerotees(reponses).columns === 2 ? true : undefined,
  }), bloom, [reponses.length / 2, note ?? 'les réponses correctes et distinctes, 0,5 point chacune'])
}

export function choisir(ref: number, module: string, bloom: Bloom, normal: string, falc: string, reponse: string, autres: string[]) {
  return questionEvaluee(qcm(ref, module, normal, falc, reponse, [reponse, ...autres]), bloom, [0.5, 'le bon choix'])
}

export function controler(ref: number, module: string, normal: string, falc: string, lignes: [string, string][]) {
  return questionEvaluee(classement(ref, module, 'Affirmation', normal, falc, lignes), 'comprendre',
    [lignes.length / 2, 'les lignes correctement jugées et, si nécessaire, rectifiées, 0,5 point chacune'])
}

export function calculer(ref: number, module: string, normal: string, falc: string, demarche: string, resultat: string) {
  return questionEvaluee(calcul(ref, module, normal, falc, demarche, resultat), 'appliquer',
    [1, 'la démarche et les unités correctes'], [1, 'le résultat avec l’unité et l’arrondi demandés'])
}

export function rediger(bloom: Bloom, lignes: 2 | 3, normal: string, falc: string, reponse: string,
  ...criteres: CritereHistorique[]): LogistiqueDocumentQuestion {
  return { ...etapeEvaluee(bloom, normal, falc, reponse, ...criteres), responseLines: { kind: 'simple', count: lignes } }
}

export function enumerer(bloom: Bloom, normal: string, falc: string, reponses: string[], options?: {
  note?: string
  ordered?: true
  linesPerAnswer?: 2
  pointsParElement?: 0.5 | 1
  columns?: 2
}): LogistiqueDocumentQuestion {
  const pointsParElement = options?.pointsParElement ?? 0.5
  return {
    ...etapeEvaluee(bloom, normal, falc, reponses.join('\n'), [reponses.length * pointsParElement,
      options?.note ?? '0,5 point par élément correct et distinct']),
    responseLines: {
      ...reponsesNumerotees(reponses), ...(options?.columns && { columns: options.columns }),
      ordered: options?.ordered, linesPerAnswer: options?.linesPerAnswer,
    },
  }
}

export function selectionner(bloom: Bloom, normal: string, falc: string, reponse: string, autres: string[]): LogistiqueDocumentQuestion {
  return { ...etapeEvaluee(bloom, normal, falc, reponse, [0.5, reponse]), kind: 'choix', options: [...autres, reponse] }
}

export function cas(ref: number, slug: string, module: string, titre: string, normal: string, falc: string,
  headers: [string, string], rows: [string, string][], questions: LogistiqueDocumentQuestion[]): Extract<LogistiqueUnit, { kind: 'situation' }> {
  return {
    id: `log-${module}-cas-${slug}-pdf-${ref}-v098`, module, revision: 'ancienne-banque-v098', kind: 'situation',
    approvedFor: deuxDiplomes, prompt: normal, wording: { normal, falc }, answer: '',
    table: { presentation: 'cas-mixte', supportOnce: true, title: titre, headers, rows, questions },
  }
}
