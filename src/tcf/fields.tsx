import { useEffect, useLayoutEffect } from 'react'
import { LIBRE_IMAGE_ACCEPT, readLibreImage } from '@/fiches/libre-media'
import { OperationProgressDialog } from '@/components/OperationProgressDialog'
import { useRef, useState } from 'react'
import { GAME_IMAGE_ACCEPT, readGameImageFile } from '@/jeux/image'
import { tcfAudioDisplayName, type TcfAudioEntry } from './audio-bank'
import { tcfAudioSrc, tcfImageSrc } from './media'
import { TcfAudioPicker } from './TcfAudioPicker'
import { VocabImagePicker, type ImagePickerChoice } from './VocabImagePicker'
import { LibreImageCrop } from './LibreImageCrop'
import { useWorksheetImageSource } from '@/components/WorksheetImage'

/** Champ texte (une ligne ou zone multiligne). */
export function TextField({
  label,
  value,
  onChange,
  multiline = false,
  placeholder,
  rows = 3,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  multiline?: boolean
  placeholder?: string
  rows?: number
}) {
  return (
    <label className="tcf-field">
      <span>{label}</span>
      {multiline ? (
        <textarea
          className="pill-input tcf-textarea"
          value={value}
          rows={rows}
          placeholder={placeholder}
          spellCheck
          onChange={(event) => onChange(event.target.value)}
        />
      ) : (
        <input
          className="pill-input"
          type="text"
          value={value}
          placeholder={placeholder}
          spellCheck
          onChange={(event) => onChange(event.target.value)}
        />
      )}
    </label>
  )
}

/** Liste « une entrée par ligne » (mots, variantes, options). */
export function LinesField({
  label,
  values,
  onChange,
  placeholder,
}: {
  label: string
  values: string[]
  onChange: (values: string[]) => void
  placeholder?: string
}) {
  return (
    <TextField
      label={label}
      value={values.join('\n')}
      multiline
      rows={Math.max(2, Math.min(6, values.length + 1))}
      placeholder={placeholder}
      onChange={(text) => onChange(text.split('\n'))}
    />
  )
}

export function NumberField({
  label,
  value,
  onChange,
  min = 0,
  max = 999,
  step = 1,
}: {
  label: string
  value: number | undefined
  onChange: (value: number) => void
  min?: number
  max?: number
  step?: number
}) {
  return (
    <label className="tcf-field is-number">
      <span>{label}</span>
      <input
        className="pill-input"
        type="number"
        min={min}
        max={max}
        step={step}
        value={value ?? 0}
        onChange={(event) => {
          const n = Number(event.target.value.replace(',', '.'))
          if (Number.isFinite(n)) onChange(Math.max(min, Math.min(max, Math.round(n / step) * step)))
        }}
      />
    </label>
  )
}

/**
 * Image : chemin sous `public/lib/images/` (recherche par mot), ou import fichier
 * (data URL) en secours.
 */
export function ImageField({
  label,
  value,
  onChange,
  durable = false,
  removable = false,
  imageChoices,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  durable?: boolean
  removable?: boolean
  imageChoices?: readonly ImagePickerChoice[]
}) {
  const fileRef = useRef<HTMLInputElement | null>(null)
  const cropButton = useRef<HTMLButtonElement>(null)
  const [error, setError] = useState<string | null>(null)
  const [pickerOpen, setPickerOpen] = useState(false)
  const [cropSource, setCropSource] = useState('')
  const src = useWorksheetImageSource(tcfImageSrc(value))
  const updateNumber = useRef(0)
  const latest = useRef({ value, onChange })
  useLayoutEffect(() => { latest.current = { value, onChange } }, [value, onChange])
  useLayoutEffect(() => () => { updateNumber.current += 1 }, [])
  function changeImage(image: string) {
    updateNumber.current += 1
    setCropSource('')
    setError(null)
    onChange(image)
  }
  function closeCrop() {
    setCropSource('')
    cropButton.current?.focus({ preventScroll: true })
  }
  async function importImage(file: File) {
    const update = ++updateNumber.current
    try {
      const read = durable ? readLibreImage : readGameImageFile
      const dataUrl = await read(file)
      if (update !== updateNumber.current || latest.current.value !== value) return
      setCropSource('')
      latest.current.onChange(dataUrl)
      setError(null)
      setPickerOpen(false)
    } catch (err) {
      if (update === updateNumber.current) setError(err instanceof Error ? err.message : 'Image refusée.')
    }
  }
  return (
    <div className={`tcf-field tcf-image-field${durable ? ' is-durable' : ''}`}>
      <span>{label}</span>
      <div className="tcf-image-row">
        <button
          type="button"
          className={`game-entry-thumb${src ? ' has-image' : ''}`}
          aria-label={durable ? `Choisir dans la banque d’images pour ${label}` : src ? `Aperçu : ${label}` : `Choisir une image : ${label}`}
          title={imageChoices ? 'Choisir une image du règlement' : 'Rechercher une image vocabulaire'}
          onClick={() => setPickerOpen(true)}
        >
          {src ? <img src={src} alt="" /> : <span aria-hidden>+</span>}
        </button>
        <input
          ref={fileRef}
          className="visually-hidden"
          aria-label="Importer une image"
          type="file"
          tabIndex={durable ? -1 : undefined}
          accept={durable ? LIBRE_IMAGE_ACCEPT : GAME_IMAGE_ACCEPT}
          onChange={(event) => {
            const file = event.target.files?.[0]
            event.target.value = ''
            if (file) void importImage(file)
          }}
        />
        {!durable && <input
          className="pill-input"
          type="text"
          value={value.startsWith('data:') ? '' : value}
          placeholder={value.startsWith('data:') ? 'Image importée' : '/lib/images/vocabulaire/…'}
          aria-label={`Fichier : ${label}`}
          onChange={(event) => onChange(event.target.value)}
          onClick={() => setPickerOpen(true)}
          onFocus={(event) => {
            // Clic / focus → ouvrir le sélecteur plutôt que mémoriser les chemins.
            if (!value.startsWith('data:')) {
              event.target.blur()
              setPickerOpen(true)
            }
          }}
        />}
        <button
          type="button"
          className="tcf-btn"
          title="Importer un fichier image"
          onClick={() => fileRef.current?.click()}
        >
          {durable ? 'Importer' : 'Fichier'}
        </button>
        {durable && src && (
          <button ref={cropButton} type="button" className="tcf-btn" aria-label={`Recadrer ${label}`}
            aria-expanded={src === cropSource} onClick={() => setCropSource(src === cropSource ? '' : src)}>
            Recadrer
          </button>
        )}
        {durable && removable && value && (
          <button type="button" className="tcf-btn" onClick={() => changeImage('')}>Retirer l’image</button>
        )}
      </div>
      {durable && src && src === cropSource && (
        <LibreImageCrop key={src} src={src} label={label} onCancel={closeCrop}
          onApply={(image) => {
            changeImage(image)
            cropButton.current?.focus({ preventScroll: true })
          }} />
      )}
      {error ? <small role="alert" className="questions-overflow-hint">{error}</small> : null}
      <VocabImagePicker
        open={pickerOpen}
        onClose={() => setPickerOpen(false)}
        onPick={changeImage}
        choices={imageChoices}
        title={imageChoices ? 'Images du règlement' : undefined}
        onUpload={imageChoices ? importImage : undefined}
        uploadAccept={LIBRE_IMAGE_ACCEPT}
        uploadLabel="Importer mon image"
        uploadError={error ?? undefined}
        durableUpload={durable}
      />
    </div>
  )
}

/**
 * Audio : MP3 sous `public/lib/audio/` (ou chemin / URL), écoute à l’écran.
 * Avec `bankEntries`, un clic ouvre la recherche ; `onPickFromBank` peut
 * recharger questions + transcription de l’exercice lié.
 * Le champ affiche le nom de l’audio (scène ou stem), pas le chemin.
 */
export function AudioField({
  label,
  value,
  onChange,
  bankEntries,
  onPickFromBank,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  bankEntries?: readonly TcfAudioEntry[]
  onPickFromBank?: (entry: TcfAudioEntry) => void
}) {
  const [pickerOpen, setPickerOpen] = useState(false)
  const [pickerLoading, setPickerLoading] = useState(false)
  useEffect(() => {
    if (!pickerLoading) return
    let timer: ReturnType<typeof setTimeout>
    const frame = requestAnimationFrame(() => { timer = setTimeout(() => {
      setPickerOpen(true)
      setPickerLoading(false)
    }, 0) })
    return () => { cancelAnimationFrame(frame); clearTimeout(timer) }
  }, [pickerLoading])
  const openPicker = () => setPickerLoading(true)
  const src = tcfAudioSrc(value)
  const canPick = (bankEntries?.length ?? 0) > 0
  const displayName = tcfAudioDisplayName(value, bankEntries)
  return (
    <div className="tcf-field">
      <span>{label}</span>
      <div className="tcf-audio-row">
        <input
          className="pill-input"
          type="text"
          value={canPick ? displayName : value}
          placeholder={canPick ? 'Rechercher un audio de la banque…' : '/lib/audio/tcf/co/…'}
          aria-label={`Audio : ${label}`}
          title={canPick ? (value ? `${displayName} — ${value}` : 'Rechercher un audio (questions adaptées)') : value}
          readOnly={canPick}
          onChange={(event) => {
            if (!canPick) onChange(event.target.value)
          }}
          onClick={() => {
            if (canPick) openPicker()
          }}
          onFocus={(event) => {
            if (canPick) {
              event.target.blur()
              openPicker()
            }
          }}
        />
        {canPick ? (
          <button type="button" className="tcf-btn" onClick={() => openPicker()}>
            Choisir
          </button>
        ) : null}
      </div>
      {src ? <audio className="tcf-audio-player" controls preload="none" src={src} /> : null}
      <OperationProgressDialog title="Préparation audio" progressLabel="Progression audio"
        progress={pickerLoading ? { label: "Chargement des audios disponibles…" } : null} onCancel={() => setPickerLoading(false)} />
      {canPick && pickerOpen ? (
        <TcfAudioPicker
          open={pickerOpen}
          entries={[...bankEntries!]}
          onClose={() => setPickerOpen(false)}
          onPick={(entry) => {
            if (onPickFromBank) onPickFromBank(entry)
            else onChange(entry.audio)
          }}
        />
      ) : null}
    </div>
  )
}
