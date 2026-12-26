import type { SoutienLevelFilter, SoutienPhraseLevel } from './phrases-data'

export const SOUTIEN_LEVEL_FILTERS: ReadonlyArray<{ id: SoutienLevelFilter; label: string }> = [
  { id: 'all', label: 'Tous' },
  { id: 'a1', label: 'A1' },
  { id: 'a2', label: 'A2' },
  { id: 'b1', label: 'B1' },
]

/** Filtre par niveau ; `all` / `undefined` → tout. */
export function filterSoutienLevel<T extends { level: SoutienPhraseLevel }>(
  rows: readonly T[],
  level: SoutienLevelFilter | undefined,
): T[] {
  if (!level || level === 'all') return [...rows]
  return rows.filter((r) => r.level === level)
}

/** Filtre par son travaillé. */
export function filterSoutienSon<T extends { son: string }>(
  rows: readonly T[],
  son: string | undefined,
): T[] {
  if (!son) return [...rows]
  return rows.filter((r) => r.son === son)
}
