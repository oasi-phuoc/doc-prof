import type { LogistiqueUnit } from '../approved-banks'
import type { LogistiqueExerciseTable } from '../tables'

export type Verification = Extract<LogistiqueUnit, { kind: 'verification' }>
type Calculation = Extract<LogistiqueUnit, { kind: 'maths' }>

function source(reference: number, module: string, kind: 'maths' | 'verification', normal: string, falc: string,
  approvedFor: LogistiqueUnit['approvedFor']) {
  return {
    id: `log-${module}-${kind}-pdf-${String(reference).padStart(4, '0')}-v080`,
    module, revision: 'ancienne-banque-v080', approvedFor, prompt: normal, wording: { normal, falc },
  }
}

export const deuxDiplomes = ['AFP', 'CFC'] as const

export function question(reference: number, module: string, normal: string, falc: string, answer: string,
  format: Partial<Pick<Verification, 'choice' | 'options' | 'table' | 'numberedAnswers' | 'orderedAnswers' | 'theorySection' | 'photoTask'>> = {},
  diplomas = deuxDiplomes as LogistiqueUnit['approvedFor']): Verification {
  return { ...source(reference, module, 'verification', normal, falc, diplomas), kind: 'verification', answer, ...format }
}

export function qcm(reference: number, module: string, normal: string, falc: string, answer: string, options: string[],
  diplomas = deuxDiplomes as LogistiqueUnit['approvedFor']): Verification {
  return question(reference, module, normal, falc, answer, { options }, diplomas)
}

export function calcul(reference: number, module: string, normal: string, falc: string, calculation: string, answer: string,
  table?: LogistiqueExerciseTable, diplomas = deuxDiplomes as LogistiqueUnit['approvedFor']): Calculation {
  return { ...source(reference, module, 'maths', normal, falc, diplomas), kind: 'maths', calculation, answer, ...(table && { table }) }
}

export function multiple(reference: number, module: string, normal: string, falc: string, correct: string[], options: string[]): Verification {
  return question(reference, module, normal, falc, correct.join('\n'), { options, choice: { kind: 'multiple', correct } })
}

export function classement(reference: number, module: string, objet: string, normal: string, falc: string, lignes: string[][]) {
  return question(reference, module, normal, falc, lignes.map(([nom, resultat]) => `${nom} → ${resultat}`).join('\n'), {
    table: { presentation: 'tableau-classement', headers: [objet, 'Réponse'], rows: lignes.map(([nom, resultat]) => [nom!, { answer: resultat! }]) },
  })
}
