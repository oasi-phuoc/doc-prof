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

/** Espace intérieur du bloc imprimé, sans zoom ni transformation des longueurs. */
export const ACTIVITY_MIN_WIDTH = 65
export const ACTIVITY_MAX_SPACE = 100
export type ActivityLayout = {
  width?: number
  align?: 'left' | 'center' | 'right'
  before?: number
  afterHeading?: number
}

/** Une modification groupée ne doit pas effacer les autres réglages propres à chaque exercice. */
export function mergeActivityLayout(layout: ActivityLayout | undefined, patch: ActivityLayout): ActivityLayout | undefined {
  const next = { ...layout, ...patch }
  if (next.width == null || next.width === 100) {
    delete next.width
    delete next.align
  }
  if (next.before == null) delete next.before
  if (next.afterHeading == null) delete next.afterHeading
  return Object.keys(next).length ? next : undefined
}

export function validActivityLayout(value: unknown): value is ActivityLayout {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false
  return Object.entries(value).every(([key, setting]) => {
    if (key === 'align') return ['left', 'center', 'right'].includes(setting)
    if (key === 'width') return validActivityGap(setting, 100) && setting >= ACTIVITY_MIN_WIDTH
    return (key === 'before' || key === 'afterHeading') && validActivityGap(setting, ACTIVITY_MAX_SPACE)
  })
}

export function activityLayoutStyle(layout?: ActivityLayout) {
  if (!layout || !validActivityLayout(layout)) return {}
  const spare = 100 - (layout.width ?? 100)
  const left = layout.align === 'left' ? 0 : layout.align === 'right' ? spare : spare / 2
  return {
    ...(spare && { paddingInline: `${left}% ${spare - left}%`, boxSizing: 'border-box' as const }),
    ...(layout.before != null && { paddingTop: layout.before }),
    ...(layout.afterHeading != null && { '--ex-heading-after': `${layout.afterHeading}px` }),
  }
}
