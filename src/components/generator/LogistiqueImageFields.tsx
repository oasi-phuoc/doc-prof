import { useEffect, useRef, useState } from 'react'
import { LIBRE_IMAGE_ACCEPT, readLibreImage } from '@/fiches/libre-media'
import { LOGISTIQUE_MAX_QUESTION_IMAGES, logistiqueQuestionImageUrl } from '@/logistique/question-images'
import type { LogistiqueQuestionImage } from '@/math/types'
import { SelectBox } from './SelectBox'

export type LogistiquePhotoChoice = Pick<LogistiqueQuestionImage, 'src' | 'alt' | 'caption'>

function imageFromPhoto(photo: LogistiquePhotoChoice, previous?: LogistiqueQuestionImage): LogistiqueQuestionImage {
  return {
    src: photo.src, alt: photo.alt.slice(0, 180), caption: '', width: previous?.width ?? 140,
    placement: previous?.placement ?? 'droite', visibility: previous?.visibility ?? 'both',
  }
}

export function LogistiqueImageFields({ photos, images, onChange, required }: {
  photos: readonly LogistiquePhotoChoice[]
  images: readonly LogistiqueQuestionImage[]
  onChange: (images: LogistiqueQuestionImage[]) => void
  required?: boolean
}) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const request = useRef(0)
  const latest = useRef({ images, onChange })
  latest.current = { images, onChange }
  useEffect(() => () => { request.current++ }, [])

  const full = images.length >= LOGISTIQUE_MAX_QUESTION_IMAGES
  const available = photos.filter(({ src }) => !images.some((image) => image.src === src))

  async function importImages(files: File[]) {
    if (!files.length) return
    const id = ++request.current
    setError('')
    if (files.length + latest.current.images.length > LOGISTIQUE_MAX_QUESTION_IMAGES) {
      setError(`Une question peut contenir jusqu’à ${LOGISTIQUE_MAX_QUESTION_IMAGES} images.`)
      return
    }
    setBusy(true)
    try {
      const added = await Promise.all(files.map(async (file) => imageFromPhoto({
        src: await readLibreImage(file),
        alt: file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim() || 'Image importée',
        caption: '',
      })))
      if (request.current !== id) return
      const current = latest.current
      current.onChange([...current.images, ...added])
    } catch (err) {
      if (request.current === id) setError(err instanceof Error ? err.message : 'Impossible de lire cette image.')
    } finally {
      if (request.current === id) setBusy(false)
    }
  }

  return (
    <details className="logistique-image-fields">
      <summary>Image de la question{images.length > 1 ? ` · ${images.length} images` : ''}</summary>
      {images.map((image, index) => {
        const first = index === 0
        const main = first && required
        const patch = (changes: Partial<LogistiqueQuestionImage>) => onChange(images.with(index, { ...image, ...changes }))
        const move = (offset: number) => {
          const next = [...images]
          const target = index + offset
          ;[next[index], next[target]] = [next[target]!, next[index]!]
          onChange(next)
        }
        return <fieldset key={index} disabled={busy} className="logistique-image-entry">
          {images.length > 1 && <legend>Image {index + 1}</legend>}
          <SelectBox label={first ? 'Photo de la bibliothèque' : `Photo de la bibliothèque pour l’image ${index + 1}`}
            value={image.src.startsWith('data:') ? 'import' : image.src} onChange={(src) => {
              if (!src && !main) onChange(images.toSpliced(index, 1))
              const photo = photos.find((entry) => entry.src === src)
              if (photo && src !== image.src) onChange(images.with(index, imageFromPhoto(photo, image)))
            }}>
            {!main && <option value="">Sans image</option>}
            {image.src.startsWith('data:') ? <option value="import">Image importée</option>
              : !photos.some(({ src }) => src === image.src) && <option value={image.src}>Photo de la question</option>}
            {photos.map((photo) => <option key={photo.src} value={photo.src}>{photo.caption || photo.alt}</option>)}
          </SelectBox>
          <img className="logistique-image-thumbnail" src={logistiqueQuestionImageUrl(image.src, import.meta.env.BASE_URL)} alt={image.alt} />
          <label className="libre-field is-line">
            <span>Description alternative</span>
            <input className="libre-line-input" maxLength={180} value={image.alt}
              onChange={(event) => patch({ alt: event.target.value })} />
          </label>
          <label className="libre-field is-line">
            <span>Légende</span>
            <input className="libre-line-input" maxLength={160} value={image.caption}
              onChange={(event) => patch({ caption: event.target.value })} />
          </label>
          <SelectBox label="Taille de l’image" value={String(image.width)} onChange={(width) =>
            patch({ width: width === '100' ? 100 : width === '180' ? 180 : 140 })}>
            <option value="100">Petite</option>
            <option value="140">Moyenne</option>
            <option value="180">Grande</option>
          </SelectBox>
          <SelectBox label="Placement de l’image" value={image.placement} onChange={(placement) => {
            if (placement === 'avant' || placement === 'apres' || placement === 'droite') patch({ placement })
          }}>
            <option value="avant">Au-dessus de l’énoncé</option>
            <option value="apres">Sous l’énoncé</option>
            <option value="droite">À droite avec habillage</option>
          </SelectBox>
          {!main && <SelectBox label="Visibilité de l’image" value={image.visibility} onChange={(visibility) => {
            if (visibility === 'both' || visibility === 'answers') patch({ visibility })
          }}>
            <option value="both">Élève et corrigé</option>
            <option value="answers">Corrigé seulement</option>
          </SelectBox>}
          <div className="libre-item-actions">
            {index > (required ? 1 : 0) && <button className="button small secondary" type="button"
              onClick={() => move(-1)}>Monter l’image</button>}
            {index < images.length - 1 && !main && <button className="button small secondary" type="button"
              onClick={() => move(1)}>Descendre l’image</button>}
            {!main && <button className="button small secondary" type="button" aria-label={`Retirer l’image ${index + 1}`}
              onClick={() => onChange(images.toSpliced(index, 1))}>Retirer l’image</button>}
          </div>
        </fieldset>
      })}
      {!full && available.length > 0 && <SelectBox label={images.length ? 'Ajouter une photo de la bibliothèque' : 'Photo de la bibliothèque'}
        value="" onChange={(src) => {
          const photo = available.find((entry) => entry.src === src)
          if (photo && !busy) onChange([...images, imageFromPhoto(photo)])
        }}>
        <option value="">{images.length ? 'Ajouter une photo' : 'Sans image'}</option>
        {available.map((photo) => <option key={photo.src} value={photo.src}>{photo.caption || photo.alt}</option>)}
      </SelectBox>}
      {!full && <label className="libre-field is-line">
        <span>Importer des images</span>
        <input type="file" multiple accept={LIBRE_IMAGE_ACCEPT} disabled={busy} onChange={(event) => {
          const files = Array.from(event.currentTarget.files ?? [])
          event.currentTarget.value = ''
          void importImages(files)
        }} />
      </label>}
      {busy && <p role="status">Préparation des images…</p>}
      {error && <p role="alert">{error}</p>}
    </details>
  )
}
