import type { LogistiqueUnit } from '../approved-banks'
import type { LogistiqueDocumentQuestion, LogistiqueExerciseTable, LogistiqueQuestionAssessment } from '../tables'
import { formatPointsLabel } from '@/math/points'

export type Verification = Extract<LogistiqueUnit, { kind: 'verification' }>
type Calculation = Extract<LogistiqueUnit, { kind: 'maths' }>

export const deuxDiplomes = ['AFP', 'CFC'] as const

export type CritereHistorique = readonly [points: number, label: string]

export type BaremeHistoriqueOuvert = {
  bloom: LogistiqueQuestionAssessment['bloom']
  lignes: number
  criteres: readonly CritereHistorique[]
  reponsesNumerotees?: { exemples: readonly string[]; ordonnees: boolean }
}
export type CorrectionHistoriqueOuverte = { answer?: string; normal?: string; falc?: string }

export function evaluerReponseOuverte(bloom: BaremeHistoriqueOuvert['bloom'], lignes: number,
  ...criteres: CritereHistorique[]): BaremeHistoriqueOuvert {
  return { bloom, lignes, criteres }
}

export function nommerPourBareme(terme: string): BaremeHistoriqueOuvert {
  return evaluerReponseOuverte('memoriser', 1, [0.5, terme])
}

export function citerPourBareme(nombre: number, elements: string, lignes = nombre): BaremeHistoriqueOuvert {
  return evaluerReponseOuverte('memoriser', lignes, [nombre / 2, `${elements}, 0,5 point par élément distinct`])
}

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

export function evaluerQuestionsOuvertesHistoriques(units: readonly LogistiqueUnit[], theme: string,
  baremes: Readonly<Partial<Record<number, BaremeHistoriqueOuvert>>>,
  corrections: Readonly<Partial<Record<number, CorrectionHistoriqueOuverte>>>): LogistiqueUnit[] {
  return units.map((unit) => {
    if (unit.kind !== 'verification' || !unit.module.startsWith(theme) || !unit.revision.startsWith('ancienne-banque-') ||
      unit.assessment || !unit.wording) return unit
    const reference = Number(unit.id.match(/-pdf-(\d+)-v\d+$/)?.[1])
    const bareme = baremes[reference]
    if (!bareme) return unit
    const correction = corrections[reference]
    const wording = { normal: correction?.normal ?? unit.wording.normal, falc: correction?.falc ?? unit.wording.falc }
    const response = bareme.reponsesNumerotees ? {
      numberedAnswers: bareme.reponsesNumerotees.exemples, orderedAnswers: bareme.reponsesNumerotees.ordonnees,
      shortAnswers: true as const,
    } : { responseLineCount: bareme.lignes }
    const revised: Verification = { ...unit, prompt: wording.normal, wording, answer: correction?.answer ?? unit.answer, ...response }
    return questionEvaluee(revised, bareme.bloom, ...bareme.criteres)
  })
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
