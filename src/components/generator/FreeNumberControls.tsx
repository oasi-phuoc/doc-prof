import { useState } from 'react'
import { NumberEntry } from './NumberEntry'
import { SelectBox } from './SelectBox'
import { freeDecimalPlaces, MAX_FREE_DECIMAL_PLACES } from '@/math/difficulty'
import type { ExerciseBlock } from '@/math/types'
import { worksheetValueError, worksheetValueKind, worksheetValueRange } from '@/math/worksheet-values'

type ValueFields = Pick<ExerciseBlock, 'numberMin' | 'numberMax' | 'numberDecimals' | 'numberDecimalPlaces' | 'numberSecondDecimalPlaces'>

const decimalPlaceOptions = Array.from({ length: MAX_FREE_DECIMAL_PLACES + 1 }, (_, i) => <option key={i} value={i}>{i}</option>)
const display = (value: number) => value.toLocaleString('fr-CH', { maximumFractionDigits: MAX_FREE_DECIMAL_PLACES })

export function MathValuesSettings({ block, updatePage }: {
  block: ExerciseBlock
  updatePage: (patch: Partial<ExerciseBlock>) => void
}) {
  const range = worksheetValueRange(block)!
  const kind = worksheetValueKind(block)
  const separatePrecision = kind === 'operands'
  const [edits, setEdits] = useState<ValueFields>({})
  const fields = {
    numberMin: range.min, numberMax: range.max,
    numberDecimals: range.decimals, numberDecimalPlaces: range.places, numberSecondDecimalPlaces: range.secondPlaces,
    ...edits,
  }
  const error = worksheetValueError({ ...block, ...fields })
  const change = (patch: ValueFields) => setEdits(current => ({ ...current, ...patch }))
  return <details className="phrase-settings activity-math-values">
    <summary><span>Valeurs</span><small>{display(range.min)} à {display(range.max)}</small></summary>
    <form noValidate onSubmit={event => {
      event.preventDefault()
      if (error) return
      updatePage({ ...fields, numberLibre: true })
      setEdits({})
    }}>
      <div className="number-libre-fields">
        <label className="select-shell">
          <span>Valeur minimale</span>
          <NumberEntry className="pill-input" inputMode="decimal" min={0} step="any" value={fields.numberMin}
            onChange={event => change({ numberMin: event.currentTarget.valueAsNumber })} />
        </label>
        <label className="select-shell">
          <span>Valeur maximale</span>
          <NumberEntry className="pill-input" inputMode="decimal" min={0} step="any" value={fields.numberMax}
            onChange={event => change({ numberMax: event.currentTarget.valueAsNumber })} />
        </label>
        {kind !== 'integer' && <>
          <div className="mode-toggle-block">
            <b>Décimales</b>
            <div className="mode-toggle" role="group" aria-label="Décimales">
              <button type="button" className={!fields.numberDecimals ? 'active' : ''} aria-pressed={!fields.numberDecimals}
                onClick={() => change({ numberDecimals: false })}>Sans</button>
              <button type="button" className={fields.numberDecimals ? 'active' : ''} aria-pressed={Boolean(fields.numberDecimals)}
                onClick={() => change({ numberDecimals: true })}>Avec</button>
            </div>
          </div>
          {fields.numberDecimals && <>
            <SelectBox label={separatePrecision ? 'Décimales du 1er nombre' : 'Chiffres après la virgule'}
              value={String(freeDecimalPlaces(fields.numberDecimalPlaces))}
              onChange={value => change({ numberDecimalPlaces: Number(value) })}>
              {decimalPlaceOptions}
            </SelectBox>
            {separatePrecision && <SelectBox label="Décimales du 2e nombre"
              value={String(freeDecimalPlaces(fields.numberSecondDecimalPlaces))}
              onChange={value => change({ numberSecondDecimalPlaces: Number(value) })}>
              {decimalPlaceOptions}
            </SelectBox>}
          </>}
        </>}
      </div>
      {(kind === 'operands' || kind === 'table' || kind === 'measure') &&
        <small>Les résultats sont limités à la valeur maximale.</small>}
      {error && <p role="alert" className="libre-field-error">{error}</p>}
      <button type="submit" className="button small secondary" disabled={Boolean(error)}>Appliquer les valeurs</button>
    </form>
  </details>
}
