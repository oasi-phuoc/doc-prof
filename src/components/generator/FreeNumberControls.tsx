import { useState } from 'react'
import { NumberEntry } from './NumberEntry'
import { SelectBox } from './SelectBox'
import { ColumnsToggle } from './QuestionsColumnsFields'
import { freeDecimalPlaces, MAX_FREE_DECIMAL_PLACES } from '@/math/difficulty'
import { COUNT_COLLECTIONS, COUNTING_COLLECTION_MAX } from '@/math/counting-collections'
import { CHOCOLATE_PORTION_MAX, pictureMathTypes } from '@/math/arithmetic-pictures'
import { columnGridColumns, COLUMN_GRID_MAX, COLUMN_GRID_MIN, decimalColumnDefaults, hasAdjustableColumnGrid, isColumnDivision, isDecimalColumnDivision, isDecimalColumnMultiplication, MAX_DECIMAL_COLUMN_DIVISOR, usesRandomColumnDecimals } from '@/math/column-arith'
import { DIVISION_PICTURE_MAX_TOTAL, divisionPictureForm, divisionPictureStyle, ILLUSTRATED_DIVISION } from '@/math/illustrated-division'
import type { ExerciseBlock } from '@/math/types'
import { worksheetHasResultMax, worksheetOperandOperation, worksheetValueError, worksheetValueKind, worksheetValueRange, type WorksheetValueFields } from '@/math/worksheet-values'
import { CONNECT_NUMBERS } from '@/math/number-reading'
import { PRIORITY_VALUE_MAX, PRIORITY_VALUE_MIN } from '@/math/priority-calculation'
import { hasPythagorasValues } from '@/math/pythagoras'

export type ApplyMathValues = (fields: WorksheetValueFields, all: boolean) => { applied: number; message: string }

const decimalPlaceOptions = Array.from({ length: MAX_FREE_DECIMAL_PLACES + 1 }, (_, i) => <option key={i} value={i}>{i}</option>)
const columnGridChoices = Array.from({ length: COLUMN_GRID_MAX - COLUMN_GRID_MIN + 1 }, (_, i) => i + COLUMN_GRID_MIN)
const display = (value: number) => value.toLocaleString('fr-CH', { maximumFractionDigits: MAX_FREE_DECIMAL_PLACES })

export function MathValuesSettings({ block, onApply, onGridColumnsChange }: {
  block: ExerciseBlock
  onApply: ApplyMathValues
  onGridColumnsChange: (columns: number) => void
}) {
  const range = worksheetValueRange(block)!
  const precisionOptions = hasPythagorasValues(block.exerciseType) ? decimalPlaceOptions.slice(0, 2) : decimalPlaceOptions
  const kind = worksheetValueKind(block)
  const operation = worksheetOperandOperation(block.exerciseType)
  const divisionPicture = block.exerciseType === ILLUSTRATED_DIVISION
  const chocolateDivision = block.exerciseType === pictureMathTypes.chocolateDivision
  const form = divisionPictureForm(block.numeracyVariant)
  const capacity = divisionPicture ? divisionPictureStyle(form)
    : chocolateDivision ? { capacityMin: 1, capacityMax: CHOCOLATE_PORTION_MAX } : undefined
  const operands = operation === '^' ? ['Base', 'Exposant'] : divisionPicture ? {
    crayons: ['Crayons', 'Places'], glaces: ['Boules', 'Par plateau'], billes: ['Billes', 'Par lettre'],
  }[form] : chocolateDivision ? ['Carrés', 'Par fois']
    : operation === '÷' ? ['Dividende', 'Diviseur'] : ['Facteur 1', 'Facteur 2']
  const allowsDecimals = kind !== 'integer' && kind !== 'bounded-activity'
  const collection = block.exerciseType === COUNT_COLLECTIONS
  const dotDrawing = block.exerciseType === CONNECT_NUMBERS
  const inputBounds = operation === '^' ? { min: 1, max: 999, step: 1, inputMode: 'numeric' as const }
    : collection || divisionPicture || dotDrawing ? {
    min: 1, max: collection ? COUNTING_COLLECTION_MAX : dotDrawing ? 100 : DIVISION_PICTURE_MAX_TOTAL, step: 1, inputMode: 'numeric' as const,
  }
    : kind === 'priority' ? { min: PRIORITY_VALUE_MIN, max: PRIORITY_VALUE_MAX, step: 'any', inputMode: 'decimal' as const }
      : allowsDecimals ? { min: 0, step: 'any', inputMode: 'decimal' as const }
      : { min: 0, step: 1, inputMode: 'numeric' as const }
  const problem = kind === 'problem'
  const swissMoney = block.exerciseType === 'problemes-argent'
  const columnDecimals = usesRandomColumnDecimals(block.exerciseType)
  const decimalBounds = Boolean(decimalColumnDefaults(block.exerciseType))
  const decimalMultiplication = isDecimalColumnMultiplication(block.exerciseType)
  const limitedDecimalMultiplier = decimalMultiplication || kind === 'column-multiplication' && !block.exerciseType.includes('-2chiffres')
  const decimalDivision = isDecimalColumnDivision(block.exerciseType)
  const integerDivisor = isColumnDivision(block.exerciseType) || decimalDivision
  const separatePrecision = !columnDecimals && (kind === 'operands' || kind === 'column-multiplication')
  const [edits, setEdits] = useState<WorksheetValueFields>({})
  const [feedback, setFeedback] = useState<ReturnType<ApplyMathValues>>()
  const fields = {
    numberMin: problem ? block.numberMin : range.min, numberMax: problem ? block.numberMax : range.max,
    numberSecondMin: range.secondMin ?? range.min, numberSecondMax: range.secondMax ?? range.max,
    numberResultMax: block.numberResultMax,
    numberDecimals: range.decimals, numberDecimalPlaces: range.places, numberSecondDecimalPlaces: range.secondPlaces,
    numberDecimalPlacesMin: range.minPlaces, numberSecondDecimalPlacesMin: range.secondMinPlaces,
    ...edits,
  }
  const error = worksheetValueError({ ...block, ...fields })
  const secondIntegers = integerDivisor || !fields.numberDecimals || freeDecimalPlaces(fields.numberSecondDecimalPlaces) === 0
  const change = (patch: WorksheetValueFields) => {
    setEdits(current => ({ ...current, ...patch }))
    setFeedback(undefined)
  }
  function apply(all: boolean) {
    if (error) return
    const { numberMin, numberMax, numberSecondMin, numberSecondMax, numberResultMax, numberDecimals,
      numberDecimalPlacesMin, numberDecimalPlaces, numberSecondDecimalPlacesMin, numberSecondDecimalPlaces } = fields
    const result = onApply({ numberMin, numberMax,
      ...(operation && { numberSecondMin, numberSecondMax }),
      ...(worksheetHasResultMax(kind) && { numberResultMax }),
      ...(allowsDecimals && { numberDecimals, numberDecimalPlaces: swissMoney ? 2 : numberDecimalPlaces }),
      ...((separatePrecision || decimalBounds) && { numberSecondDecimalPlaces: integerDivisor ? 0 : numberSecondDecimalPlaces }),
      ...(decimalBounds && { numberDecimalPlacesMin, numberSecondDecimalPlacesMin }),
    }, all)
    setFeedback(result)
    if (result.applied) setEdits({})
  }
  const hasProblemBounds = problem && (block.numberMin != null || block.numberMax != null)
  const boundSummary = hasProblemBounds
    ? block.numberMin == null ? `≤ ${display(range.max)}`
      : block.numberMax == null ? `≥ ${display(range.min)}` : `${display(range.min)} à ${display(range.max)}`
    : undefined
  const precisionSummary = !range.decimals || !range.places ? 'Sans décimales'
    : swissMoney ? 'Pas de 0,05 CHF' : `${range.places} décimale${range.places === 1 ? '' : 's'} max.`
  const summary = problem
    ? [boundSummary, precisionSummary].filter(Boolean).join(' · ')
    : `${display(range.min)} à ${display(range.max)}`
  return <details className="phrase-settings activity-math-values">
    <summary><span>Valeurs</span><small>{operation === '^'
      ? `Base ${summary} · Exposant ${fields.numberSecondMin} à ${fields.numberSecondMax}` : operation
      ? `(${summary}) ${operation} (${display(range.secondMin ?? range.min)} à ${display(range.secondMax ?? range.max)})` : summary}</small></summary>
    <form noValidate onSubmit={event => {
      event.preventDefault()
      apply(false)
    }}>
      <div className="number-libre-fields">
        {problem ? <div className="worksheet-value-bounds">
          <label className="select-shell">
            <span>Min</span>
            <input className="pill-input" type="number" min={0} step="any" inputMode="decimal" placeholder="Selon le problème"
              value={fields.numberMin ?? ''}
              onChange={event => change({ numberMin: event.currentTarget.value === '' ? undefined : event.currentTarget.valueAsNumber })} />
          </label>
          <label className="select-shell">
            <span>Max</span>
            <input className="pill-input" type="number" min={0} step="any" inputMode="decimal" placeholder="Selon le problème"
              value={fields.numberMax ?? ''}
              onChange={event => change({ numberMax: event.currentTarget.value === '' ? undefined : event.currentTarget.valueAsNumber })} />
          </label>
        </div> : <div className="worksheet-value-bounds">
          <label className="select-shell">
            <span>{operation ? `${operands[0]} min` : 'Min'}</span>
            <NumberEntry className="pill-input" {...inputBounds} value={fields.numberMin}
              onChange={event => change({ numberMin: event.currentTarget.valueAsNumber })} />
          </label>
          <label className="select-shell">
            <span>{operation ? `${operands[0]} max` : 'Max'}</span>
            <NumberEntry className="pill-input" {...inputBounds} value={fields.numberMax}
              onChange={event => change({ numberMax: event.currentTarget.valueAsNumber })} />
          </label>
        </div>}
        {operation && <div className="worksheet-value-bounds">
          <label className="select-shell">
            <span>{operands[1]} min</span>
            <NumberEntry className="pill-input" inputMode={secondIntegers ? 'numeric' : 'decimal'}
              min={integerDivisor || operation === '^' ? 1 : capacity?.capacityMin ?? 0} max={operation === '^' ? 15 : decimalDivision ? MAX_DECIMAL_COLUMN_DIVISOR : capacity?.capacityMax}
              step={secondIntegers ? 1 : 'any'} value={fields.numberSecondMin}
              onChange={event => change({ numberSecondMin: event.currentTarget.valueAsNumber })} />
          </label>
          <label className="select-shell">
            <span>{operands[1]} max</span>
            <NumberEntry className="pill-input" inputMode={secondIntegers ? 'numeric' : 'decimal'}
              min={integerDivisor || operation === '^' ? 1 : capacity?.capacityMin ?? 0} max={operation === '^' ? 15 : decimalDivision ? MAX_DECIMAL_COLUMN_DIVISOR : capacity?.capacityMax}
              step={secondIntegers ? 1 : 'any'} value={fields.numberSecondMax}
              onChange={event => change({ numberSecondMax: event.currentTarget.valueAsNumber })} />
          </label>
        </div>}
        {worksheetHasResultMax(kind) && <label className="select-shell worksheet-result-max">
          <span>Résultat max</span>
          <input className="pill-input" type="number" inputMode="decimal" min={0} step="any"
            value={fields.numberResultMax ?? ''}
            onChange={event => change({ numberResultMax: event.currentTarget.value === '' ? undefined : event.currentTarget.valueAsNumber })} />
        </label>}
        {hasAdjustableColumnGrid(block.exerciseType) && <ColumnsToggle label="Colonnes de la grille"
          value={columnGridColumns(block.additionColumnDigits, block.exerciseType)} choices={columnGridChoices} onChange={onGridColumnsChange} />}
        <div className="worksheet-value-toolbar">
          {allowsDecimals && <div className="mode-toggle-block">
            <b>Décimales</b>
            <div className="mode-toggle" role="group" aria-label="Décimales">
              <button type="button" className={!fields.numberDecimals ? 'active' : ''} aria-pressed={!fields.numberDecimals}
                onClick={() => change({ numberDecimals: false })}>Sans</button>
              <button type="button" className={fields.numberDecimals ? 'active' : ''} aria-pressed={Boolean(fields.numberDecimals)}
                onClick={() => change({ numberDecimals: true })}>Avec</button>
            </div>
          </div>}
          <div className="worksheet-value-actions">
            <button type="submit" className="print-chip is-icon" title="Appliquer les valeurs à la fiche"
              aria-label="Appliquer les valeurs à la fiche" disabled={Boolean(error)}>
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 3h8l4 4v14H6zm8 0v4h4M9 14l2 2 4-4" />
              </svg>
            </button>
            <button type="button" className="print-chip is-icon" title="Appliquer les valeurs à toutes les fiches"
              aria-label="Appliquer les valeurs à toutes les fiches" disabled={Boolean(error)} onClick={() => apply(true)}>
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 9v12h12M6 6v12h12M9 3h8l4 4v8H9zm8 0v4h4" />
              </svg>
            </button>
          </div>
        </div>
        {swissMoney && fields.numberDecimals && <small>Montants par pas de 0,05 CHF</small>}
        {columnDecimals && !decimalBounds && fields.numberDecimals && <small>{integerDivisor
          ? 'Dividende de 1 à 3 décimales. Diviseur entier.'
          : limitedDecimalMultiplier
            ? 'Premier facteur de 0 à 3 décimales. Second facteur jusqu’à 9,9, avec deux décimales possibles sous 1.'
            : 'De 0 à 3 décimales par nombre. Au moins un nombre est décimal.'}</small>}
        {decimalBounds && fields.numberDecimals && <>
          {([
            ['1er nombre', 'numberDecimalPlacesMin', 'numberDecimalPlaces', [0, 3]],
            ['2e nombre', 'numberSecondDecimalPlacesMin', 'numberSecondDecimalPlaces', [1, 2]],
          ] as const).map(([operand, minKey, maxKey, choices]) => (
            <div className="worksheet-value-bounds" key={operand}>
              {([['min', minKey], ['max', maxKey]] as const).map(([bound, key]) => (
                <SelectBox key={key} label={`Décimales ${bound} · ${operand}`} value={String(fields[key])}
                  onChange={value => change({ [key]: Number(value) })}>
                  {decimalMultiplication ? choices.map(value => <option key={value} value={value}>{value}</option>) : decimalPlaceOptions}
                </SelectBox>
              ))}
            </div>
          ))}
          {decimalMultiplication && <small>Avec deux décimales, le second facteur est inférieur à 1.</small>}
        </>}
        {allowsDecimals && fields.numberDecimals && !swissMoney && !columnDecimals && <>
          <SelectBox label={operation ? `${operands[0]} · décimales` : separatePrecision ? 'Décimales du 1er nombre' : 'Chiffres après la virgule'}
            value={String(freeDecimalPlaces(fields.numberDecimalPlaces))}
            onChange={value => change({ numberDecimalPlaces: Number(value) })}>
            {precisionOptions}
          </SelectBox>
          {separatePrecision && !integerDivisor && <SelectBox label={operation ? `${operands[1]} · décimales` : 'Décimales du 2e nombre'}
            value={String(freeDecimalPlaces(fields.numberSecondDecimalPlaces))}
            onChange={value => change({ numberSecondDecimalPlaces: Number(value) })}>
            {decimalPlaceOptions}
          </SelectBox>}
        </>}
      </div>
      {error && <p role="alert" className="libre-field-error">{error}</p>}
      {feedback && <small role="status">{feedback.message}</small>}
    </form>
  </details>
}
