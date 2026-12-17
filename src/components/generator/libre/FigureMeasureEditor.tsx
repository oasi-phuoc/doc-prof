import { ActivityQuestions, UnlockedQuestionsRefresh, editableItemQuestion } from '../ActivityQuestions'
import { NumberEntry } from '../NumberEntry'
import {
  areaChoices, areaInputs, editArea, editPerimeter, editVolume,
  isGroupedPerimeterExercise,
  perimeterChoices, perimeterInputs, volumeChoices, volumeInputs,
  withAreaFigure, withPerimeterFigure, withVolumeFigure, type FigureMeasureValues,
} from '@/math/mesures'
import { createRng, randomSeed } from '@/math/rng'
import type { Difficulty, MathItem } from '@/math/types'

const editors = {
  aires: { title: 'Aires', choices: areaChoices, inputs: areaInputs, edit: editArea, choose: withAreaFigure },
  perimetres: { title: 'Périmètres', choices: perimeterChoices, inputs: perimeterInputs, edit: editPerimeter, choose: withPerimeterFigure },
  volumes: { title: 'Volumes', choices: volumeChoices, inputs: volumeInputs, edit: editVolume, choose: withVolumeFigure },
}

export function FigureMeasureEditor({ type, variant, difficulty, items, instruction, correctionField, fields, writeField, onInstruction, onChange, onRegenerate, maxQuestions }: {
  type: string
  variant?: string
  difficulty: Difficulty
  maxQuestions?: number
  items: MathItem[]
  instruction: string
  correctionField?: React.ReactNode
  fields: Record<string, string>
  writeField: (id: string, value: string | null) => void
  onInstruction: (value: string) => void
  onChange: (items: MathItem[]) => void
  onRegenerate: (id?: string) => void
}) {
  const family = type.startsWith('aires-') ? 'aires' : type.startsWith('volumes-') ? 'volumes' : 'perimetres'
  const { title, choices, inputs: readInputs, edit, choose: chooseFigure } = editors[family]
  const figures = !isGroupedPerimeterExercise(type) || variant === 'mixte' ? choices(type) : []
  function update(index: number, item: MathItem) {
    onChange(items.map((current, position) => position === index ? item : current))
  }

  function regenerate(id?: string) {
    for (const item of items) {
      if (item.libreLocked || !item.libreId || (id && id !== item.libreId)) continue
      for (const { key } of readInputs(item)) writeField(`${item.libreId}:${key}`, null)
    }
    onRegenerate(id)
  }

  return (
    <section className="quad-libre-block" aria-label={title}>
      <div className="activity-content-heading">
        <b>Questions</b>
        {items.some(({ libreLocked }) => !libreLocked) && <UnlockedQuestionsRefresh onClick={() => regenerate()} />}
      </div>
      <label className="libre-field is-line">
        <span>Consigne</span>
        <textarea className="libre-line-input is-textarea" rows={2} value={instruction}
          onChange={(event) => onInstruction(event.target.value)} />
      </label>
      {correctionField}
      <ActivityQuestions as="div" items={items}
        question={(_, index) => editableItemQuestion(items, index, onChange, maxQuestions)}>
        {(item, index) => {
        const inputs = readInputs(item)
        if (!inputs.length) return null
        const id = item.libreId ?? `perimetre-${index}`
        const unit = item.dims?.unit ?? 'cm'
        return (
          <fieldset key={id} className="libre-grid-fields">
            <legend>Question {index + 1}</legend>
            {figures.length > 0 && (
              <label className="libre-field is-line">
                <span>Figure</span>
                <select className="libre-line-input" value={item.figure} onChange={(event) => {
                  const choice = figures.find(({ figure }) => figure === event.target.value)
                  if (!choice) return
                  for (const { key } of inputs) writeField(`${id}:${key}`, null)
                  update(index, chooseFigure(item, choice.figure, createRng(randomSeed()), difficulty))
                }}>
                  {item.figure === 'polygon' && <option value="polygon" disabled>Figure enregistrée</option>}
                  {figures.map(({ figure, label }) => <option key={figure} value={figure}>{label}</option>)}
                </select>
              </label>
            )}
            {inputs.map(({ key, label, value }) => {
              const field = `${id}:${key}`
              const isPi = key.endsWith('Pi')
              const error = Boolean(fields[field]?.trim())
              const read = Number.isFinite(value) ? String(value).replace('.', ',') : ''
              const apply = (text: string) => {
                const values: FigureMeasureValues = {}
                for (const { key: name } of inputs) {
                  const candidate = (name === key ? text : fields[`${id}:${name}`])?.trim()
                  if (candidate === undefined) continue
                  const pattern = name.endsWith('Pi') ? /^\d{1,7}(?:[.,]\d{1,6})?$/
                    : item.dims?.polygon ? /^\d{1,12}(?:[.,]\d{1,3})?$/ : /^\d{1,12}(?:[.,]\d{1,2})?$/
                  if (pattern.test(candidate)) values[name] = Number(candidate.replace(',', '.'))
                }
                const edited = values[key] === undefined ? undefined : edit(item, values)
                writeField(field, edited ? null : text)
                if (!edited) return
                for (const { key: name } of inputs) {
                  if (values[name] !== undefined) writeField(`${id}:${name}`, null)
                }
                if (inputs.some(({ key: name, value: applied }) => values[name] !== undefined && values[name] !== applied)) {
                  update(index, edited)
                }
              }
              return (
                <div key={key}>
                  <label className="libre-field is-line">
                    <span>{label}</span>
                    <NumberEntry className="pill-input" inputMode="decimal" min={isPi ? 3 : 0.01} max={isPi ? 4 : undefined} step={0.01}
                      value={(fields[field] ?? read).replace(',', '.')}
                      aria-invalid={error} aria-describedby={error ? field : undefined} data-applied-value={read}
                      onChange={event => apply(isPi ? String(Math.min(4, event.currentTarget.valueAsNumber)) : event.currentTarget.value)}
                      onBlur={event => {
                        if (!event.currentTarget.value) apply(isPi ? '3' : '1')
                        else if (isPi && event.currentTarget.valueAsNumber < 3) apply('3')
                      }}
                      onKeyDown={event => { if (event.key === 'Enter') event.currentTarget.blur() }} />
                  </label>
                  {error && <span id={field} className="libre-field-error" role="alert">
                    {isPi ? 'Pour π, saisissez une valeur de 3 à 4.'
                      : 'Saisissez une mesure positive compatible avec les autres cotes de la figure.'}
                  </span>}
                </div>
              )
            })}
            <label className="libre-field is-line">
              <span>Unité des cotes</span>
              <select className="libre-line-input" value={unit} onChange={(event) => {
                const edited = edit(item, { unit: event.target.value })
                if (edited) update(index, edited)
              }}>
                {[...new Set(['mm', 'cm', 'dm', 'm', 'km', unit])].map((choice) => <option key={choice} value={choice}>{choice}</option>)}
              </select>
            </label>
            <div className="libre-unit-actions">
              {item.libreId && !item.libreLocked && (
                <button type="button" className="button small secondary" onClick={() => regenerate(item.libreId)}>Autre question</button>
              )}
            </div>
          </fieldset>
        )
        }}
      </ActivityQuestions>
    </section>
  )
}
