import type { MathItem } from './types'

export const QUESTION_GAP_PX_MIN = 5
export const QUESTION_GAP_PX_MAX = 50
export const QUESTION_GAP_PX_DEFAULT = 12
export const QUESTION_PADDING_PX_MAX = 50
export const CASE_BOARD_EXTRA_ROW_GAP = 15
export const COLUMN_GAP_PX_MAX = 50
export const COLUMN_PADDING_PX_MAX = 20
export const SHEET_MARGIN_MM_MIN = 5
export const SHEET_MARGIN_MM_MAX = 30
export const COLUMN_GRID_GAP = 50
export const ANSWER_LINE_HEIGHT_PX_MIN = 16
export const ANSWER_LINE_HEIGHT_PX_MAX = 48
export const ANSWER_LINE_WIDTH_PX_MIN = 16
export const ANSWER_LINE_WIDTH_PX_MAX = 500
export const ANSWER_LINE_WIDTH_PX_DEFAULT = 120

export function minimumColumnGap(columns: number, items: readonly MathItem[]): number {
  return columns === 2 && items.some(({ layout, numberWorkshop }) =>
    layout === 'encadrement' || numberWorkshop?.kind === 'bounds' || numberWorkshop?.kind === 'between') ? 50 : 0
}

/** Les fiches existantes peuvent contenir un espacement inférieur au minimum du curseur. */
export function validActivityGap(value: unknown, max: number): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0 && value <= max
}

export function paperMargin(value: unknown): number | undefined {
  return typeof value === 'number' && Number.isInteger(value) &&
    value >= SHEET_MARGIN_MM_MIN && value <= SHEET_MARGIN_MM_MAX ? value : undefined
}
