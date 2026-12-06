export const ETRE_THEORY_TYPE = 'gram-m2-theorie'

export const etreTableColumns = {
  words: { label: 'Mots', headers: ['Mot', 'Sens'], defaults: [50, 50] },
  rule: { label: 'Je comprends et cartes de Je retiens', headers: ['Sujet / Qui ?', 'Verbe / Où ?', 'Information / Comment ?'], defaults: [100 / 3, 100 / 3, 100 / 3] },
  forms: { label: 'Je forme', headers: ['Personne', 'Être', 'Exemple'], defaults: [25, 25, 50] },
  summary: { label: 'Je retiens · conjugaison', headers: ['Singulier', 'Pluriel'], defaults: [50, 50] },
} as const

export type EtreTable = keyof typeof etreTableColumns

export type EtreTheoryLayout = {
  cardWidthPercent?: number
  exampleGapPx?: number
  exampleArrow?: boolean
  columnWidths?: Partial<Record<EtreTable, number[]>>
}

export const etreCardWidth = { min: 75, max: 100, initial: 100 }
export const etreExampleGap = { min: 12, max: 60, initial: 40 }

export function etreLayoutValue(value: number | undefined, { min, max, initial }: typeof etreCardWidth): number {
  return value != null && Number.isFinite(value) ? Math.max(min, Math.min(max, Math.round(value))) : initial
}

export function etreColumnWidths(table: EtreTable, layout?: EtreTheoryLayout): number[] {
  const defaults: readonly number[] = etreTableColumns[table].defaults
  const widths = layout?.columnWidths?.[table]
  if (!Array.isArray(widths) || widths.length !== defaults.length ||
    widths.some(width => !Number.isFinite(width) || width <= 0 || width >= 100)) return [...defaults]
  const total = widths.reduce((sum, width) => sum + width, 0)
  return widths.map(width => 100 * width / total)
}
