import type { LogistiqueUnit } from '../approved-banks'
import type { LogistiqueDocumentQuestion, LogistiqueExerciseTable, LogistiqueQuestionAssessment } from '../tables'
import { formatPointsLabel } from '@/math/points'

export type Verification = Extract<LogistiqueUnit, { kind: 'verification' }>
type Calculation = Extract<LogistiqueUnit, { kind: 'maths' }>

export const deuxDiplomes = ['AFP', 'CFC'] as const

export type CritereHistorique = readonly [points: number, label: string]

export function etapeEvaluee(bloom: LogistiqueQuestionAssessment['bloom'], normal: string, falc: string, answer: string,
  ...bareme: CritereHistorique[]): LogistiqueDocumentQuestion {
  const criteria = bareme.map(([points, label]) => ({ points, label }))
  return {
    prompt: normal, wording: { normal, falc }, answer,
    points: criteria.reduce((total, criterion) => total + criterion.points, 0),
    assessment: { bloom, criteria },
  }
}

export function questionEvaluee<T extends Verification | Calculation>(unit: T, bloom: LogistiqueQuestionAssessment['bloom'],
  ...bareme: CritereHistorique[]): T {
  return { ...unit, assessment: {
    bloom,
    points: bareme.reduce((total, [points]) => total + points, 0),
    criteria: bareme.map(([points, label]) => `${formatPointsLabel(points)} pour ${label}`).join('\n'),
  } }
}

export function formatsBanqueHistorique(revision: `v${number}`) {
  function source(reference: number, module: string, kind: 'maths' | 'verification', normal: string, falc: string,
    approvedFor: LogistiqueUnit['approvedFor']) {
    return {
      id: `log-${module}-${kind}-pdf-${String(reference).padStart(4, '0')}-${revision}`,
      module, revision: `ancienne-banque-${revision}`, approvedFor, prompt: normal, wording: { normal, falc },
    }
  }

  function question(reference: number, module: string, normal: string, falc: string, answer: string,
    format: Partial<Pick<Verification, 'choice' | 'options' | 'table' | 'numberedAnswers' | 'orderedAnswers' |
      'responseLineCount' | 'shortAnswers' | 'numberedLinesPerAnswer' | 'theorySection' | 'photoTask' | 'visualExercise'>> = {},
    diplomas = deuxDiplomes as LogistiqueUnit['approvedFor']): Verification {
    return { ...source(reference, module, 'verification', normal, falc, diplomas), kind: 'verification', answer, ...format }
  }

  function qcm(reference: number, module: string, normal: string, falc: string, answer: string, options: string[],
    diplomas = deuxDiplomes as LogistiqueUnit['approvedFor']): Verification {
    return question(reference, module, normal, falc, answer, { options }, diplomas)
  }

  function calcul(reference: number, module: string, normal: string, falc: string, calculation: string, answer: string,
    table?: LogistiqueExerciseTable, diplomas = deuxDiplomes as LogistiqueUnit['approvedFor']): Calculation {
    return { ...source(reference, module, 'maths', normal, falc, diplomas), kind: 'maths', calculation, answer, ...(table && { table }) }
  }

  function multiple(reference: number, module: string, normal: string, falc: string, correct: string[], options: string[]): Verification {
    return question(reference, module, normal, falc, correct.join('\n'), { options, choice: { kind: 'multiple', correct } })
  }

  function classement(reference: number, module: string, objet: string, normal: string, falc: string, lignes: readonly (readonly [string, string])[]) {
    return question(reference, module, normal, falc, lignes.map(([nom, resultat]) => `${nom} → ${resultat}`).join('\n'), {
      table: { presentation: 'tableau-classement', headers: [objet, 'Réponse'], rows: lignes.map(([nom, resultat]) => [nom, { answer: resultat }]) },
    })
  }

  return { question, qcm, calcul, multiple, classement }
}
