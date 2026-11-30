import type { LogistiqueUnit } from '../approved-banks'

export type LogistiquePromptReview = Readonly<Partial<Record<string, readonly string[]>>>

export function reviewLogistiquePrompts(units: readonly LogistiqueUnit[], review: LogistiquePromptReview,
  questionReview?: LogistiquePromptReview): LogistiqueUnit[] {
  return units.map(unit => {
    const lines = review[unit.id]
    if (!lines || !('prompt' in unit) || unit.wording) return unit
    const updated = { ...unit, wording: { normal: unit.prompt, falc: lines.join('\n') } }
    const questionLines = questionReview?.[unit.id]
    if (!questionLines) return updated
    if (unit.table?.questions?.length !== questionLines.length) {
      throw new Error(`Sous-questions FALC incompatibles avec le tableau de ${unit.id}`)
    }
    const questions = unit.table.questions.map((question, index) => question.wording ? question : {
      ...question, wording: { normal: question.prompt, falc: questionLines[index]! },
    })
    return { ...updated, table: { ...unit.table, questions } }
  })
}
