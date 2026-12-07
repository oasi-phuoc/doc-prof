import type { MathEditorControl, MathEditorModel } from './libre-constructions'
import type { MathItem } from './types'

type Bound = MathEditorControl & { min: number; max: number; integer: boolean }

export const control = (label: string, value: number, min = 0, max = 9999, integer = true): Bound =>
  ({ label, value, min, max, integer })

export function numericQuestionModel(item: MathItem) {
  return function model(controls: Bound[], build: (values: number[], position: number) => Partial<MathItem> | string): MathEditorModel | undefined {
    if (controls.some(({ value }) => !Number.isFinite(value))) return
    return {
      controls,
      change(position, value) {
        const field = controls[position]
        if (!field || !Number.isFinite(value) || value < field.min || value > field.max ||
          field.integer && !Number.isInteger(value)) return 'Saisissez une valeur adaptée à l’exercice.'
        const next = build(controls.map((c, i) => i === position ? value : c.value), position)
        return typeof next === 'string' ? next : { ...item, ...next }
      },
    }
  }
}
