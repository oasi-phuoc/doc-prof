import { useState } from 'react'
import { NumberEntry } from './NumberEntry'
import { SelectBox } from './SelectBox'
import { freeDecimalPlaces, MAX_FREE_DECIMAL_PLACES } from '@/math/difficulty'
import type { ExerciseBlock } from '@/math/types'
import { worksheetHasResultMax, worksheetValueError, worksheetValueKind, worksheetValueRange, type WorksheetValueFields } from '@/math/worksheet-values'

export type ApplyMathValues = (fields: WorksheetValueFields, all: boolean) => { applied: number; message: string }

const decimalPlaceOptions = Array.from({ length: MAX_FREE_DECIMAL_PLACES + 1 }, (_, i) => <option key={i} value={i}>{i}</option>)
const display = (value: number) => value.toLocaleString('fr-CH', { maximumFractionDigits: MAX_FREE_DECIMAL_PLACES })

export function MathValuesSettings({ block, onApply }: {
  block: ExerciseBlock
  onApply: ApplyMathValues
}) {
  const range = worksheetValueRange(block)!
  const kind = worksheetValueKind(block)
  const separateFactors = kind === 'column-multiplication'
  const allowsDecimals = kind !== 'integer' && kind !== 'bounded-activity'
  const separatePrecision = kind === 'operands'
  const [edits, setEdits] = useState<WorksheetValueFields>({})
  const [feedback, setFeedback] = useState<ReturnType<ApplyMathValues>>()
  const fields = {
    numberMin: range.min, numberMax: range.max,
    numberSecondMin: range.secondMin, numberSecondMax: range.secondMax,
    numberResultMax: block.numberResultMax ?? (!separateFactors && !block.numberLibre && range.resultMax !== range.max ? range.resultMax : undefined),
    numberDecimals: range.decimals, numberDecimalPlaces: range.places, numberSecondDecimalPlaces: range.secondPlaces,
    ...edits,
  }
  const error = worksheetValueError({ ...block, ...fields })
  const change = (patch: WorksheetValueFields) => {
    setEdits(current => ({ ...current, ...patch }))
    setFeedback(undefined)
  }
  function apply(all: boolean) {
    if (error) return
    const { numberMin, numberMax, numberSecondMin, numberSecondMax, numberResultMax, numberDecimals, numberDecimalPlaces, numberSecondDecimalPlaces } = fields
    const result = onApply({ numberMin, numberMax,
      ...(separateFactors && { numberSecondMin, numberSecondMax }),
      ...(worksheetHasResultMax(kind) && { numberResultMax }),
      ...(allowsDecimals && { numberDecimals, numberDecimalPlaces }),
      ...(separatePrecision && { numberSecondDecimalPlaces }),
    }, all)
    setFeedback(result)
    if (result.applied) setEdits({})
  }
  return <details className="phrase-settings activity-math-values">
    <summary><span>Valeurs</span><small>{display(range.min)} à {display(range.max)}
      {range.secondMin != null && range.secondMax != null && ` × ${display(range.secondMin)} à ${display(range.secondMax)}`}</small></summary>
    <form noValidate onSubmit={event => {
      event.preventDefault()
      apply(false)
    }}>
      <div className="number-libre-fields">
        <div className="worksheet-value-bounds">
          <label className="select-shell">
            <span>{separateFactors ? '1er nombre min' : 'Min'}</span>
            <NumberEntry className="pill-input" inputMode="decimal" min={0} step="any" value={fields.numberMin}
              onChange={event => change({ numberMin: event.currentTarget.valueAsNumber })} />
          </label>
          <label className="select-shell">
            <span>{separateFactors ? '1er nombre max' : 'Max'}</span>
            <NumberEntry className="pill-input" inputMode="decimal" min={0} step="any" value={fields.numberMax}
              onChange={event => change({ numberMax: event.currentTarget.valueAsNumber })} />
          </label>
        </div>
        {separateFactors && <div className="worksheet-value-bounds">
          <label className="select-shell">
            <span>2e nombre min</span>
            <NumberEntry className="pill-input" inputMode="numeric" min={0} step={1} value={fields.numberSecondMin}
              onChange={event => change({ numberSecondMin: event.currentTarget.valueAsNumber })} />
          </label>
          <label className="select-shell">
            <span>2e nombre max</span>
            <NumberEntry className="pill-input" inputMode="numeric" min={0} step={1} value={fields.numberSecondMax}
              onChange={event => change({ numberSecondMax: event.currentTarget.valueAsNumber })} />
          </label>
        </div>}
        {worksheetHasResultMax(kind) && <label className="select-shell worksheet-result-max">
          <span>Résultat max</span>
          <input className="pill-input" type="number" inputMode="decimal" min={0} step="any"
            placeholder={String(separateFactors ? fields.numberMax * (fields.numberSecondMax ?? 0) : fields.numberMax)} value={fields.numberResultMax ?? ''}
            onChange={event => change({ numberResultMax: event.currentTarget.value === '' ? undefined : event.currentTarget.valueAsNumber })} />
        </label>}
        {allowsDecimals && <>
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
            <SelectBox label={separatePrecision || separateFactors ? 'Décimales du 1er nombre' : 'Chiffres après la virgule'}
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
      {error && <p role="alert" className="libre-field-error">{error}</p>}
      <div className="worksheet-value-actions">
        <button type="submit" className="print-chip is-icon" title="Appliquer les valeurs à la fiche"
          aria-label="Appliquer les valeurs à la fiche" disabled={Boolean(error)}>
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 3H6v18h12V7zm0 0v4h4M8 13l2.5 2.5L15 11" />
          </svg>
        </button>
        <button type="button" className="print-chip is-icon" title="Appliquer les valeurs à toutes les fiches"
          aria-label="Appliquer les valeurs à toutes les fiches" disabled={Boolean(error)} onClick={() => apply(true)}>
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 5H3v16h12v-3M9 3h8l4 4v11H9zm8 0v4h4M11.5 12l2 2 4-4" />
          </svg>
        </button>
      </div>
      {feedback && <small role="status">{feedback.message}</small>}
    </form>
  </details>
}
