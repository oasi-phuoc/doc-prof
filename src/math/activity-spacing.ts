export const QUESTION_GAP_PX_MIN = 5
export const QUESTION_GAP_PX_MAX = 50
export const QUESTION_GAP_PX_DEFAULT = 12
export const COLUMN_GAP_PX_MAX = 32

/** Les fiches existantes peuvent contenir un espacement inférieur au minimum du curseur. */
export function validActivityGap(value: unknown, max: number): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0 && value <= max
}
