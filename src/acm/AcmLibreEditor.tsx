import { useState } from 'react'
import { ImageField } from '@/tcf/fields'
import { AcmTutorialButton } from './AcmTutorialButton'
import { getAcmActivity } from './catalog'
import type { AcmActivity, AcmStepImage } from './types'

function AddEntry({ label, action, add }: { label: string; action: string; add: (text: string) => void }) {
  const [value, setValue] = useState('')
  function submit() {
    const text = value.trim()
    if (!text) return
    add(text)
    setValue('')
  }

  return (
    <div className="libre-unit-actions acm-add-entry">
      <label className="libre-field is-line">
        <span>{label}</span>
        <input className="libre-line-input" value={value} onChange={(event) => setValue(event.target.value)}
          onKeyDown={(event) => {
            if (event.key !== 'Enter') return
            event.preventDefault()
            submit()
          }} />
      </label>
      <button type="button" className="button small secondary" disabled={!value.trim()} onClick={submit}>{action}</button>
    </div>
  )
}

export function AcmLibreEditor({ activity, id, fields, writeField, onChange }: {
  activity: AcmActivity
  id: string
  fields: Record<string, string>
  writeField: (key: string, value: string | null) => void
  onChange: (activity: AcmActivity) => void
}) {
  const illustrations = activity.steps.map((_, index) => activity.stepImages?.[index] ?? null)
  const original = getAcmActivity(activity.id)
  const update = (patch: Partial<AcmActivity>) => onChange({ ...activity, ...patch })
  const keyFor = (field: string) => `${id}:acm:${field}`

  function requiredField(name: string, label: string, applied: string, apply: (value: string) => void, multiline = false) {
    const key = keyFor(name)
    const attributes = {
      className: 'libre-line-input',
      'aria-label': label,
      'aria-invalid': fields[key] !== undefined,
      'aria-describedby': fields[key] !== undefined ? `${key}-error` : undefined,
      'data-applied-value': applied,
      value: fields[key] ?? applied,
      onChange(event: { target: { value: string } }) {
        const value = event.target.value
        const valid = Boolean(value.trim())
        writeField(key, valid ? null : value)
        if (valid) apply(value)
      },
    }
    return (
      <label className="libre-field is-line">
        <span>{label}</span>
        {multiline
          ? <textarea {...attributes} className="libre-line-input is-textarea" rows={2} />
          : <input {...attributes} />}
        {fields[key] !== undefined && <span id={`${key}-error`} className="libre-field-error" role="alert">Ce champ doit être renseigné.</span>}
      </label>
    )
  }

  const durationKey = keyFor('duration')
  const changeStepImage = (stepIndex: number, photo: AcmStepImage | null) =>
    update({ stepImages: illustrations.map((image, index) => index === stepIndex ? photo : image) })
  function reorder(field: 'materials' | 'steps', positions: number[]) {
    activity[field].forEach((_, index) => {
      const from = positions[index]
      writeField(keyFor(`${field}:${index}`), from === undefined ? null : fields[keyFor(`${field}:${from}`)] ?? null)
    })
    const entries = positions.map((index) => activity[field][index]!)
    if (field === 'materials') update({ materials: entries })
    else update({ steps: entries, stepImages: positions.map((index) => illustrations[index] ?? null) })
  }
  function moveStep(index: number, offset: number) {
    const positions = activity.steps.map((_, position) => position)
    positions.splice(index, 1)
    positions.splice(index + offset, 0, index)
    reorder('steps', positions)
  }

  return (
    <div className="quad-libre-block">
      <div className="acm-libre-identification">
        {requiredField('title', 'Titre de l’activité', activity.title, (title) => update({ title }))}
        <label className="libre-field is-line">
          <span>Durée (min)</span>
          <input className="libre-line-input" type="number" min={1} step={1} aria-label="Durée (min)"
            aria-invalid={fields[durationKey] !== undefined} aria-describedby={fields[durationKey] !== undefined ? `${durationKey}-error` : undefined}
            data-applied-value={activity.minutes} value={fields[durationKey] ?? activity.minutes}
            onChange={(event) => {
              const value = event.target.value
              const minutes = Number(value)
              const valid = Number.isSafeInteger(minutes) && minutes > 0
              writeField(durationKey, valid ? null : value)
              if (valid) update({ minutes })
            }} />
          {fields[durationKey] !== undefined && <span id={`${durationKey}-error`} className="libre-field-error" role="alert">
            Saisissez un nombre entier de minutes.
          </span>}
        </label>
      </div>
      <label className="libre-field is-line">
        <span>Présentation de l’activité</span>
        <textarea className="libre-line-input is-textarea" rows={2} value={activity.description}
          onChange={(event) => update({ description: event.target.value })} />
      </label>
      {original?.tutorialVideo && (
        <AcmTutorialButton title={original.title} label="Voir le geste de la fiche d’origine en vidéo" {...original.tutorialVideo} />
      )}

      <details className="libre-theory-block">
        <summary>Matériel</summary>
        <div className="acm-libre-entries">
          {activity.materials.map((material, index) => (
            <div className="acm-libre-material" key={index}>
              {requiredField(`materials:${index}`, `Matériel ${index + 1}`, material, (value) =>
                update({ materials: activity.materials.map((current, position) => position === index ? value : current) }))}
              <button className="phrase-libre-icon-btn is-danger" type="button" aria-label={`Retirer le matériel ${index + 1}`}
                onClick={() => reorder('materials', activity.materials.flatMap((_, i) => i === index ? [] : [i]))}>×</button>
            </div>
          ))}
          <AddEntry label="Nouveau matériel" action="Ajouter le matériel"
            add={(text) => update({ materials: [...activity.materials, text] })} />
        </div>
      </details>

      <div className="acm-libre-entries" role="group" aria-label="Étapes de l’activité">
        {activity.steps.map((step, index) => {
          const illustration = illustrations[index]
          const photo = illustration?.src ? illustration : undefined
          return (
            <details className="libre-theory-block" key={index}>
              <summary>Étape {index + 1} · {step}</summary>
              {requiredField(`steps:${index}`, `Texte de l’étape ${index + 1}`, step, (value) =>
                update({ steps: activity.steps.map((current, position) => position === index ? value : current) }), true)}
              <ImageField durable label={`Photo de l’étape ${index + 1}`} key={`${index}:${step}:${photo?.src ?? ''}`}
                value={photo?.src ?? ''} onChange={(src) =>
                  changeStepImage(index, src ? (src === photo?.src ? photo : { src, alt: step }) : null)} />
              {photo && <label className="libre-field is-line">
                <span>Texte alternatif</span>
                <input className="libre-line-input" value={photo.alt} onChange={(event) =>
                  changeStepImage(index, { ...photo, alt: event.target.value })} />
              </label>}
              <div className="libre-unit-actions">
                <button type="button" className="button small secondary" disabled={index === 0} onClick={() => moveStep(index, -1)}>Monter</button>
                <button type="button" className="button small secondary" disabled={index === activity.steps.length - 1} onClick={() => moveStep(index, 1)}>Descendre</button>
                {illustration && <button type="button" className="button small secondary" onClick={() => changeStepImage(index, null)}>Retirer l’illustration</button>}
                <button type="button" className="button small secondary" disabled={activity.steps.length <= 1}
                  onClick={() => reorder('steps', activity.steps.flatMap((_, i) => i === index ? [] : [i]))}>Retirer l’étape</button>
              </div>
            </details>
          )
        })}
        <AddEntry label="Nouvelle étape" action="Ajouter l’étape"
          add={(text) => update({ steps: [...activity.steps, text], stepImages: [...illustrations, null] })} />
      </div>
    </div>
  )
}
