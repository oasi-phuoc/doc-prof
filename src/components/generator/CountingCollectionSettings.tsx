import { NumberEntry } from '@/components/generator/NumberEntry'
import { useState } from 'react'
import { mathObjectQuantityFields } from '@/math/object-quantities'
import type { CountingCollectionQuantityField } from '@/math/counting-collections'
import type { ExerciseBlock, MathItem } from '@/math/types'
import { SelectBox } from './SelectBox'

type QuantityOverrides = ExerciseBlock['countingCollectionQuantities']

function QuantityField({ field, onChange }: { field: CountingCollectionQuantityField; onChange: (value: number) => void }) {
  const [draft, setDraft] = useState<string | null>(null)
  const step = field.step ?? 1
  if (field.choices) return (
    <SelectBox label={field.label} value={String(field.value)} onChange={value => onChange(Number(value))}>
      {field.choices.map(choice => <option key={choice} value={choice}>{choice}</option>)}
    </SelectBox>
  )
  return (
    <label className="select-shell">
      <span>{field.label}</span>
      <NumberEntry
        className="pill-input"
        inputMode="numeric"
        min={field.min}
        max={field.max}
        step={step}
        value={draft ?? field.value}
        onChange={(event) => setDraft(event.currentTarget.value)}
        onKeyDown={(event) => {
          if (event.key !== 'Enter') return
          event.preventDefault()
          event.currentTarget.blur()
        }}
        onBlur={({ currentTarget }) => {
          setDraft(null)
          const entered = currentTarget.valueAsNumber
          if (!Number.isFinite(entered)) return
          const upper = Math.floor((field.max - field.min) / step)
          const steps = Math.min(upper, Math.max(0, Math.round((entered - field.min) / step)))
          const value = field.min + steps * step
          if (value !== field.value) onChange(value)
        }}
      />
    </label>
  )
}

export function CountingCollectionSettings({ items, exerciseType, firstExerciseNumber, quantities, onChange }: {
  items: readonly MathItem[]
  exerciseType: string
  firstExerciseNumber: number
  quantities: QuantityOverrides
  onChange: (quantities: QuantityOverrides) => void
}) {
  const exercises = items.flatMap((item, index) => {
    const fields = mathObjectQuantityFields(item, index, exerciseType)
    return fields.length ? [{ key: index, title: item.countingCase?.title, number: firstExerciseNumber + index, fields }] : []
  })
  if (!exercises.length) return null

  return (
    <details className="libre-theory-block">
      <summary>Quantités par question</summary>
      {exercises.map(({ key, title, number, fields }) => (
        <fieldset className="m-0 min-w-0 border-0 p-0" key={key}>
          <legend>{title ? `Exercice ${number} · ${title}` : `Question ${key + 1}`}</legend>
          {fields.map((field) => (
            <QuantityField key={field.key} field={field}
              onChange={value => onChange({ ...quantities, [field.key]: value })} />
          ))}
        </fieldset>
      ))}
      {quantities && Object.keys(quantities).length > 0 && (
        <button type="button" className="button small secondary" onClick={() => onChange(undefined)}>
          Rétablir les quantités
        </button>
      )}
    </details>
  )
}
