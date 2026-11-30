import type { LogistiqueUnit } from '../approved-banks'

export type LogistiquePromptReview = Readonly<Partial<Record<string, readonly string[]>>>

export function reviewLogistiquePrompts(units: readonly LogistiqueUnit[], review: LogistiquePromptReview): LogistiqueUnit[] {
  return units.map(unit => {
    const lines = review[unit.id]
    if (!lines || !('prompt' in unit) || unit.wording) return unit
    return { ...unit, wording: { normal: unit.prompt, falc: lines.join('\n') } }
  })
}
