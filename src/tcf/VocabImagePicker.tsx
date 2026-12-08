import { CE_ARTWORKS } from './ce-art'
import { useEffect, useMemo, useRef, useState } from 'react'
import { VOCAB_IMAGE_THEMES } from '@/jeux/vocab-images'
import { tcfImageSrc } from './media'
import {GATTEGNO_PICTOGRAMS} from '@/francais/phrase-pictograms'
import { REGLEMENT_IMAGE_CHOICES } from './ce-reglement'

export type ImagePickerChoice = { label: string; src: string; theme: string }

function norm(s: string) {
  return s
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .trim()
}

const ALL_WORDS: ImagePickerChoice[] = [
  ...VOCAB_IMAGE_THEMES.flatMap((theme) => theme.words.map((word) => ({ label: word.label, src: word.src, theme: theme.label }))),
  ...CE_ARTWORKS.map((poster) => ({ label: poster.label, src: poster.src, theme: 'Affiches CE — TCF CSC' })),
  ...REGLEMENT_IMAGE_CHOICES,
  ...GATTEGNO_PICTOGRAMS.map(image=>({...image,theme:'Gattegno — pronoms et actions'})),
]
const uniquePictures=(images:readonly ImagePickerChoice[])=>{const seen=new Set<string>();return images.filter(image=>{if(seen.has(image.src))return false;seen.add(image.src);return true})}

/**
 * Fenêtre de recherche d’images vocabulaire : tapez un mot → chemin
 * `/lib/images/vocabulaire/…` + aperçu.
 */
export function VocabImagePicker({
  open,
  onClose,
  onPick,
  initialQuery = '',
  onUpload,
  onReset,
  uploadError,
  uploadAccept = 'image/jpeg,image/png,image/webp,image/svg+xml',
  uploadLabel = 'Importer une image temporaire',
  durableUpload = false,
  choices=ALL_WORDS,
  title,
}: {
  open: boolean
  onClose: () => void
  onPick: (src: string, label?:string) => void
  initialQuery?: string
  onUpload?: (file: File) => void | Promise<void>
  onReset?: () => void
  uploadError?: string
  uploadAccept?: string
  uploadLabel?: string
  durableUpload?: boolean
  choices?: readonly ImagePickerChoice[]
  title?: string
}) {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement | null>(null)
  const closeRef = useRef(onClose)
  useEffect(() => { closeRef.current = onClose }, [onClose])

  useEffect(() => {
    if (!open) return
    setQuery(initialQuery)
    const t = window.setTimeout(() => inputRef.current?.focus(), 0)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeRef.current()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(t)
      window.removeEventListener('keydown', onKey)
    }
  }, [open, initialQuery])

  const hits = useMemo(() => {
    const q = norm(query)
    if (!q) return choices === ALL_WORDS ? uniquePictures(choices).slice(0, 48) : uniquePictures(choices)
    const scored: { hit: ImagePickerChoice; score: number }[] = []
    for (const hit of choices) {
      const label = norm(hit.label)
      const slug = norm(hit.src.split('/').pop()?.replace(/\.webp$/i, '') ?? '')
      let score = 0
      if (label === q || slug === q) score = 100
      else if (label.startsWith(q) || slug.startsWith(q)) score = 80
      else if (label.includes(q) || slug.includes(q)) score = 50
      else if (norm(hit.theme).includes(q)) score = 20
      if (score) scored.push({ hit, score })
    }
    scored.sort((a, b) => b.score - a.score || a.hit.label.localeCompare(b.hit.label, 'fr'))
    return uniquePictures(scored.map(s=>s.hit)).slice(0,80)
  }, [query,choices])

  if (!open) return null

  return (
    <div className="tcf-vocab-picker-backdrop" role="presentation" onClick={onClose}>
      <div
        className="tcf-vocab-picker"
        role="dialog"
        aria-modal="true"
        aria-label={title ?? 'Choisir une image vocabulaire'}
        onClick={(e) => e.stopPropagation()}
        onDragOver={onUpload ? (event) => event.preventDefault() : undefined}
        onDrop={onUpload ? (event) => {
          event.preventDefault()
          const file = event.dataTransfer.files[0]
          if (file) void onUpload(file)
        } : undefined}
      >
        <header className="tcf-vocab-picker-head">
          <strong>{title ?? 'Rechercher une image'}</strong>
          <button type="button" className="tcf-btn" onClick={onClose}>
            Fermer
          </button>
        </header>
        {onUpload ? (
          <div className="worksheet-image-upload">
            <label>{uploadLabel}
              <input type="file" accept={uploadAccept} onChange={(event) => {
                const file = event.target.files?.[0]
                if (file) void onUpload(file)
                event.target.value = ''
              }} />
            </label>
            <small>{durableUpload
              ? 'Le fichier peut aussi être déposé ici. L’image suit cette fiche après enregistrement.'
              : 'Le fichier peut aussi être déposé ici. L’image est disponible pendant cette session et à l’impression.'}</small>
            {uploadError ? <p role="alert">{uploadError}</p> : null}
          </div>
        ) : null}
        {onReset ? <button type="button" className="tcf-btn" onClick={onReset}>Rétablir l’image d’origine</button> : null}
        <input
          ref={inputRef}
          className="pill-input tcf-vocab-picker-search"
          type="search"
          value={query}
          placeholder={title ? 'Rechercher dans ces images' : 'Mot (ex. sushi, vélo, pluie…)'}
          onChange={(e) => setQuery(e.target.value)}
        />
        <ul className="tcf-vocab-picker-list">
          {hits.map((hit) => {
            const src = tcfImageSrc(hit.src)
            return (
              <li key={hit.src}>
                <button
                  type="button"
                  className="tcf-vocab-picker-item"
                  onClick={() => {
                    onPick(hit.src,hit.label)
                    onClose()
                  }}
                >
                  <span className="tcf-vocab-picker-thumb">
                    {src ? <img src={src} alt="" /> : null}
                  </span>
                  <span className="tcf-vocab-picker-meta">
                    <span className="tcf-vocab-picker-label">{hit.label}</span>
                    {choices === ALL_WORDS ? <>
                      <span className="tcf-vocab-picker-path">{hit.src}</span>
                      <span className="tcf-vocab-picker-theme">{hit.theme}</span>
                    </> : null}
                  </span>
                </button>
              </li>
            )
          })}
          {hits.length === 0 ? (
            <li className="tcf-vocab-picker-empty">Aucun mot ne correspond.</li>
          ) : null}
        </ul>
      </div>
    </div>
  )
}
