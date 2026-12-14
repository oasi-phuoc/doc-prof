import { createContext, useCallback, useContext, useMemo, useRef, useState, type Dispatch, type ImgHTMLAttributes, type ReactNode, type SetStateAction } from 'react'
import { VocabImagePicker, type ImagePickerChoice } from '@/tcf/VocabImagePicker'
import { tcfRedirectImageSrc } from '@/tcf/media'
import { LIBRE_IMAGE_ACCEPT, readLibreImage } from '@/fiches/libre-media'
import { WorksheetSettings } from '@/components/generator/WorksheetSettings'
import { logistiqueArchiveImageAlias, logistiqueRasterImagePath } from '@/logistique/archive-images'

type ImageEditor = {
  enabled: boolean
  replacements: Record<string, string>
  edit: (src: string, label: string, choices?: readonly ImagePickerChoice[]) => void
}
const ImageContext = createContext<ImageEditor>({ enabled: false, replacements: {}, edit: () => {} })

export function useWorksheetImageSources(): Record<string, string> {
  return useContext(ImageContext).replacements
}

function imageOverrideKey(src: string, replacements: Record<string, string>) {
  if (Object.hasOwn(replacements, src)) return src
  const alias = logistiqueArchiveImageAlias(src)
  if (alias && Object.hasOwn(replacements, alias)) return alias
  return Object.keys(replacements).find(previous => tcfRedirectImageSrc(previous) === src) ?? src
}

export function useWorksheetImageSource(src: string): string {
  const sources = useWorksheetImageSources()
  const key = src && imageOverrideKey(src, sources)
  return key ? logistiqueRasterImagePath(tcfRedirectImageSrc(sources[key] ?? key)) : ''
}

export function WorksheetPrintImages({ sources, children }: { sources: Record<string, string>; children: ReactNode }) {
  const editor = useMemo(() => ({ enabled: false, replacements: sources, edit: () => {} }), [sources])
  return <ImageContext.Provider value={editor}>{children}</ImageContext.Provider>
}

export function WorksheetImageProvider({ enabled, overrides, onChange, children }: {
  enabled: boolean
  overrides: Record<string, string>
  onChange: Dispatch<SetStateAction<Record<string, string>>>
  children: ReactNode
}) {
  const [selected, setSelected] = useState<{ src: string; label: string; choices?: readonly ImagePickerChoice[] } | null>(null)
  const [error, setError] = useState('')
  const request = useRef(0)
  const close = () => {
    request.current += 1
    setSelected(null)
    setError('')
  }
  const edit = useCallback<ImageEditor['edit']>((src, label, choices) => {
    request.current += 1
    setError('')
    setSelected({ src, label, choices })
  }, [])
  const editor = useMemo(() => ({ enabled, replacements: overrides, edit }), [enabled, overrides, edit])
  return (
    <ImageContext.Provider value={editor}>
      {children}
      <VocabImagePicker open={enabled && selected !== null} onClose={close}
        choices={selected?.choices} title={selected?.choices ? 'Images du règlement' : undefined}
        initialQuery={!selected?.choices && selected?.label && !/^(Image|Scène|Choix|Audio)\b/i.test(selected.label) ? selected.label : ''}
        onPick={(src) => {
          if (!selected) return
          request.current += 1
          onChange((current) => ({ ...current, [selected.src]: src }))
        }}
        onUpload={async (file) => {
          if (!selected) return
          const pending = ++request.current
          try {
            const image = await readLibreImage(file)
            if (request.current !== pending) return
            onChange((current) => ({ ...current, [selected.src]: image }))
            close()
          } catch (err) {
            if (request.current === pending) setError(err instanceof Error ? err.message : 'Impossible de lire cette image.')
          }
        }}
        onReset={() => {
          if (!selected) return
          onChange((current) => {
            const next = { ...current }
            delete next[selected.src]
            return next
          })
          close()
        }}
        uploadAccept={LIBRE_IMAGE_ACCEPT}
        uploadLabel="Importer une image"
        durableUpload
        uploadError={error}
      />
    </ImageContext.Provider>
  )
}

/** Même balise img et mêmes dimensions : seule sa source change. */
export function WorksheetImage({ editable = true, applyOverrides = true, imageChoices, src, renderedSrc, alt, onClick, onKeyDown, className, ...props }:
  ImgHTMLAttributes<HTMLImageElement> & { editable?: boolean; applyOverrides?: boolean; imageChoices?: readonly ImagePickerChoice[]; renderedSrc?: string }) {
  const editor = useContext(ImageContext)
  const canEdit = editor.enabled && editable && Boolean(src) && !/^Audio\b/i.test(alt ?? '') && !/qr|game-card-border/.test(className ?? '')
  const overrideKey = src && applyOverrides ? imageOverrideKey(src, editor.replacements) : src
  const imageSource = overrideKey && applyOverrides ? editor.replacements[overrideKey] ?? overrideKey : src
  return <><img {...props} src={renderedSrc ?? (imageSource && logistiqueRasterImagePath(tcfRedirectImageSrc(imageSource)))} alt={alt}
    className={`${className ?? ''}${canEdit ? ' is-editable-word-image' : ''}`.trim() || undefined}
    tabIndex={canEdit ? 0 : props.tabIndex} role={canEdit ? 'button' : props.role}
    aria-label={canEdit ? `Modifier l’image${alt ? ` : ${alt}` : ''}` : props['aria-label']}
    title={canEdit ? 'Changer l’image : banque ou fichier de l’ordinateur' : props.title}
    onClick={(event) => {
      if (!canEdit || !overrideKey) { onClick?.(event); return }
      event.preventDefault(); event.stopPropagation(); editor.edit(overrideKey, alt ?? '', imageChoices)
    }}
    onKeyDown={(event) => {
      if (canEdit && overrideKey && (event.key === 'Enter' || event.key === ' ')) {
        event.preventDefault(); event.stopPropagation(); editor.edit(overrideKey, alt ?? '', imageChoices)
      } else onKeyDown?.(event)
    }} />
    {canEdit && overrideKey && (
      <WorksheetSettings onlyInPanel label={alt ? `Image · ${alt}` : 'Image'}>
        <button type="button" className="button small secondary" onClick={() => editor.edit(overrideKey, alt ?? '', imageChoices)}>
          Remplacer l’image
        </button>
      </WorksheetSettings>
    )}
  </>
}
