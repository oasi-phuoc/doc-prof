import { createContext, useContext, useEffect, useState } from 'react'
import { useWorksheetImageSource, WorksheetImage } from '@/components/WorksheetImage'
import type { ImagePickerChoice } from '@/tcf/VocabImagePicker'
import { tcfImageSrc } from '@/tcf/media'
import { tcfObjectCutout } from '@/tcf/object-transparency'
import { oralVisualDescription } from '@/tcf/oral-visual-description'
import { isTcfObjectImage } from '@/tcf/worksheet-object-images'

export const TcfImageFrames = createContext(true)

function imageFileLabel(src: string): string {
  const raw = src.trim()
  const base = raw.split(/[?#]/, 1)[0]?.split('/').pop()
  if (!base || raw.startsWith('data:')) return 'Image manquante'
  try { return decodeURIComponent(base) } catch { return base }
}

export function TcfImage({ src, alt, className = 'tcf-image', placeholder = true, editable = true, kind, imageChoices }: {
  src: string
  alt: string
  className?: string
  placeholder?: boolean
  editable?: boolean
  kind?: 'object' | 'scene' | 'document'
  imageChoices?: readonly ImagePickerChoice[]
}) {
  const resolved = tcfImageSrc(src)
  const displayed = useWorksheetImageSource(resolved)
  const frames = useContext(TcfImageFrames)
  const candidate = frames && kind !== 'scene' && kind !== 'document' &&
    (kind === 'object' || isTcfObjectImage(displayed) || oralVisualDescription(displayed)?.objectsOnly)
  const objectSource = candidate ? displayed : ''
  const [prepared, setPrepared] = useState<{ source: string; cutout?: string }>()
  const [failedSource, setFailedSource] = useState<string>()

  useEffect(() => {
    if (!objectSource) return
    let current = true
    void tcfObjectCutout(objectSource).then(cutout => {
      if (current) setPrepared({ source: objectSource, cutout })
    })
    return () => { current = false }
  }, [objectSource])

  if (!displayed || failedSource === displayed) {
    if (!placeholder) return null
    const label = imageFileLabel(src)
    return <span className={`${className} is-placeholder`} role="img" aria-label={alt || label} title={resolved || src || label}>
      <span className="tcf-image-placeholder-name">{label}</span>
    </span>
  }

  const cutout = prepared?.source === objectSource ? prepared.cutout : undefined
  return <WorksheetImage
    className={`${className}${frames ? ' tcf-media-frame' : ''}${cutout ? ' is-tcf-object-cutout' : ''}`}
    src={resolved}
    renderedSrc={cutout}
    alt={alt}
    editable={editable}
    imageChoices={imageChoices}
    data-tcf-object-source={objectSource || undefined}
    onError={() => setFailedSource(displayed)}
  />
}
