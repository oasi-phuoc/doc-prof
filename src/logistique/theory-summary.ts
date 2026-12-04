import type { LogistiqueUnit } from './approved-banks'

export type LogistiqueTheorySummary = {
  sourceRevision: string
  paragraphs: Readonly<Partial<Record<number, string>>>
  illustrations: readonly number[]
}

export function rewriteLogistiqueSummaries(
  units: readonly LogistiqueUnit[],
  summaries: Readonly<Record<string, LogistiqueTheorySummary>>,
): LogistiqueUnit[] {
  return units.map((unit) => {
    if (unit.kind !== 'theorie') return unit
    const summary = summaries[unit.id]
    if (!summary || unit.revision !== summary.sourceRevision) return unit

    const summaryBlocks = unit.blocks.flatMap<(typeof unit.blocks)[number]>((block, index) => {
      if (block.kind === 'paragraph') {
        return [{ ...block, text: summary.paragraphs[index] ?? block.text }]
      }
      if (block.kind === 'image' || block.kind === 'image-row') {
        return summary.illustrations.includes(index) ? [block] : []
      }
      return [block]
    })
    return { ...unit, summaryBlocks }
  })
}
