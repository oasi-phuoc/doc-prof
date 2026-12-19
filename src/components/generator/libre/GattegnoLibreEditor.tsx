import { ActivityInstruction, ActivityQuestions, UnlockedQuestionsRefresh, editableItemQuestion } from '../ActivityQuestions'
import { useEffect, useRef, useState } from 'react'
import {
  GATTEGNO_CELLS, gattegnoCellColor, gattegnoCellLabel, gattegnoCellText,
  type GattegnoCellId, type GattegnoCellSettings,
} from '@/francais/gattegno-chart'
import { phraseSentence, phraseSyntaxRoles, syntaxModel, type PhraseSyntaxRole } from '@/francais/phrase-forms'
import type { MathItem, PhraseToken } from '@/math/types'

const roles = [
  { value: '', label: 'Sans marquage' },
  { value: 'sujet', label: 'Sujet' },
  { value: 'verbe', label: 'Verbe' },
  { value: 'complement', label: 'Complément' },
] as const

type DraftFields = {
  fields: Record<string, string>
  writeField: (key: string, value: string | null) => void
}

function ChartFields({ item, onChange }: { item: MathItem; onChange: (item: MathItem) => void }) {
  const mode = item.chartMode ?? 'labels'
  function updateCell(id: GattegnoCellId, settings?: GattegnoCellSettings) {
    const chartCells = { ...item.chartCells }
    if (settings) chartCells[id] = settings
    else delete chartCells[id]
    onChange({ ...item, chartCells: Object.keys(chartCells).length ? chartCells : undefined })
  }
  return (
    <div className="gattegno-libre-cells" role="group" aria-label="Cases du tableau">
      {GATTEGNO_CELLS.map((cell) => {
        const label = gattegnoCellLabel(cell)
        const settings = item.chartCells?.[cell.id]
        return (
          <details key={cell.id} className="libre-theory-block">
            <summary>{label}</summary>
            <label className="gattegno-cell-visibility">
              <input type="checkbox" checked={!settings?.hidden} onChange={(event) =>
                updateCell(cell.id, { ...settings, hidden: !event.target.checked })} />
              Afficher cette case
            </label>
            {!settings?.hidden && (
              <div className="gattegno-cell-fields">
                {mode !== 'outline' && <label className="libre-field is-line">
                  <span>{mode === 'words' ? 'Mots de la case' : 'Libellé de la case'}</span>
                  <input className="libre-line-input" value={settings?.text ?? gattegnoCellText(cell, mode)}
                    onChange={(event) => updateCell(cell.id, { ...settings, text: event.target.value })} />
                </label>}
                <label className="libre-field is-line">
                  <span>Couleur du cadre</span>
                  <input type="color" value={gattegnoCellColor(cell, settings)}
                    onChange={(event) => updateCell(cell.id, { ...settings, color: event.target.value })} />
                </label>
              </div>
            )}
            {settings && <button type="button" className="button small secondary" onClick={() => updateCell(cell.id)}>
              Rétablir cette case
            </button>}
          </details>
        )
      })}
    </div>
  )
}

function SyntaxFields({ item, position, fields, writeField, onChange }: DraftFields & {
  item: MathItem
  position: number
  onChange: (item: MathItem) => void
}) {
  const [newWord, setNewWord] = useState('')
  const tokens = item.tokens ?? []
  const syntaxRoles = phraseSyntaxRoles(tokens)
  const tagged = tokens.map((token, index) => ({ ...token, syntaxRole: syntaxRoles[index] ?? null }))
  const fieldId = (index: number) => `${item.libreId}:syntaxe:${index}`
  function apply(next: PhraseToken[]) {
    onChange({
      ...item,
      tokens: next,
      phraseSyntaxRoles: phraseSyntaxRoles(next),
      answer: syntaxModel(next),
      responseAnswer: phraseSentence(next, item.phraseQuestion, Boolean(item.phraseQuestionForm)),
    })
  }
  function patch(index: number, changes: Partial<PhraseToken>) {
    apply(tagged.map((token, current) => current === index ? { ...token, ...changes } : token))
  }
  function reorder(positions: number[]) {
    tagged.forEach((_, index) => {
      const source = positions[index]
      writeField(fieldId(index), source === undefined ? null : fields[fieldId(source)] ?? null)
    })
    apply(positions.map((index) => tagged[index]!))
  }
  function move(index: number, offset: number) {
    const positions = tagged.map((_, position) => position)
    positions.splice(index, 1)
    positions.splice(index + offset, 0, index)
    reorder(positions)
  }

  return (
    <>
      <div className="phrase-libre-tokens">
        {tagged.map((token, index) => {
          const key = fieldId(index)
          const label = `Mot ${index + 1} de la phrase ${position + 1}`
          return (
            <div className="phrase-libre-token" key={key}>
              <input type="text" className="libre-line-input" aria-label={label}
                aria-invalid={fields[key] !== undefined} aria-describedby={fields[key] !== undefined ? `${key}-error` : undefined}
                data-applied-value={token.text} value={fields[key] ?? token.text}
                onChange={(event) => {
                  const value = event.target.value
                  const text = value.trim()
                  writeField(key, text ? null : value)
                  if (text) patch(index, { text: value })
                }} />
              <select className="libre-line-input" aria-label={`Fonction du mot ${index + 1}`}
                value={token.syntaxRole ?? ''} onChange={(event) =>
                  patch(index, { syntaxRole: (event.target.value || null) as PhraseSyntaxRole })}>
                {roles.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
              </select>
              <div className="phrase-libre-actions">
                <button type="button" className="phrase-libre-icon-btn" aria-label={`Monter le mot ${index + 1}`}
                  disabled={index === 0} onClick={() => move(index, -1)}>↑</button>
                <button type="button" className="phrase-libre-icon-btn" aria-label={`Descendre le mot ${index + 1}`}
                  disabled={index === tagged.length - 1} onClick={() => move(index, 1)}>↓</button>
                <button type="button" className="phrase-libre-icon-btn is-danger" aria-label={`Retirer le mot ${index + 1}`}
                  disabled={tagged.length <= 1} onClick={() => reorder(tagged.flatMap((_, i) => i === index ? [] : [i]))}>×</button>
              </div>
              {fields[key] !== undefined && <p id={`${key}-error`} role="alert" className="libre-field-error">
                Saisissez un mot ou retirez-le de la phrase.
              </p>}
            </div>
          )
        })}
      </div>
      {tagged.some(({ syntaxRole }) => syntaxRole === 'complement') && <label className="gattegno-cell-visibility">
        <input type="checkbox" checked={Boolean(item.showPhraseComplements)} onChange={(event) =>
          onChange({ ...item, showPhraseComplements: event.target.checked })} />
        Marquer les compléments dans le corrigé
      </label>}
      <div className="libre-unit-actions">
        <label className="libre-field is-line">
          <span>Nouveau mot</span>
          <input className="libre-line-input" value={newWord} onChange={(event) => setNewWord(event.target.value)} />
        </label>
        <button type="button" className="button small secondary" disabled={!newWord.trim()} onClick={() => {
          apply([...tagged, { text: newWord.trim(), category: 'nom', syntaxRole: null }])
          setNewWord('')
        }}>Ajouter le mot</button>
      </div>
    </>
  )
}

export function GattegnoLibreEditor({ items, instruction, fields, writeField, onChange, onRegenerate, maxQuestions }: DraftFields & {
  maxQuestions?: number
  items: MathItem[]
  instruction: string
  onChange: (items: MathItem[], instruction: string) => void
  onRegenerate?: (id?: string) => void
}) {
  const previousIds = useRef(new Set<string>())
  useEffect(() => {
    const ids = new Set(items.flatMap(({ libreId }) => libreId ? [libreId] : []))
    for (const id of previousIds.current) {
      if (ids.has(id)) continue
      for (const key of Object.keys(fields)) {
        if (key.startsWith(`${id}:syntaxe:`)) writeField(key, null)
      }
    }
    previousIds.current = ids
  }, [items, fields, writeField])
  function update(index: number, item: MathItem) {
    onChange(items.map((current, position) => position === index ? item : current), instruction)
  }
  return (
    <div className="quad-libre-block">
      <div className="activity-content-heading">
        <b>Questions</b>
        {onRegenerate && items.some(({ libreLocked }) => !libreLocked) && <UnlockedQuestionsRefresh onClick={() => onRegenerate()} label="Régénérer les phrases déverrouillées" />}
      </div>
      <ActivityInstruction><label className="libre-field is-line">
        <span>Consigne</span>
        <textarea className="libre-line-input is-textarea" rows={2} value={instruction}
          onChange={(event) => onChange(items, event.target.value)} />
      </label></ActivityInstruction>
      <ActivityQuestions as="div" items={items} numbered={items.every(({ layout }) => layout !== 'gattegno-chart')}
        question={(_, index) => editableItemQuestion(items, index, (next) => onChange(next, instruction), maxQuestions)}>
        {(item, index) => item.layout === 'gattegno-chart' ? (
        <ChartFields key={item.libreId} item={item} onChange={(next) => update(index, next)} />
      ) : item.layout === 'phrase-svc' && (
        <fieldset className="libre-grid-fields" key={item.libreId}>
          <legend>Phrase {index + 1}</legend>
          <SyntaxFields item={item} position={index} fields={fields} writeField={writeField}
            onChange={(next) => update(index, next)} />
          <div className="libre-unit-actions">
            {onRegenerate && !item.libreLocked && (
              <button type="button" className="button small secondary" onClick={() => onRegenerate(item.libreId)}>Autre phrase</button>
            )}
          </div>
        </fieldset>
        )}
      </ActivityQuestions>
    </div>
  )
}
