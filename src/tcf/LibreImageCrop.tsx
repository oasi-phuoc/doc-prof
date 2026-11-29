import { useRef, useState } from 'react'
import { cropLibreImage, FULL_LIBRE_IMAGE, type LibreImageCrop as Crop } from '@/fiches/libre-media'

const edges = [
  { key: 'left', opposite: 'right', label: 'Bord gauche' },
  { key: 'right', opposite: 'left', label: 'Bord droit' },
  { key: 'top', opposite: 'bottom', label: 'Bord haut' },
  { key: 'bottom', opposite: 'top', label: 'Bord bas' },
] as const

export function LibreImageCrop({ src, label, onApply, onCancel }: {
  src: string
  label: string
  onApply: (image: string) => void
  onCancel: () => void
}) {
  const image = useRef<HTMLImageElement>(null)
  const [crop, setCrop] = useState<Crop>(FULL_LIBRE_IMAGE)
  const [ready, setReady] = useState(false)
  const [error, setError] = useState('')
  const changed = Object.values(crop).some(Boolean)
  return (
    <div className="libre-image-crop" role="group" aria-label={`Recadrage de ${label}`}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.stopPropagation()
          onCancel()
        }
      }}>
      <div className="libre-image-crop-preview">
        <img ref={image} src={src} alt={label}
          onLoad={() => setReady(true)}
          onError={() => {
            setReady(false)
            setError('Cette image ne peut pas être chargée.')
          }} />
        {ready && <div aria-hidden="true" className="libre-image-crop-frame" style={{
          top: crop.top + '%', right: crop.right + '%', bottom: crop.bottom + '%', left: crop.left + '%',
        }} />}
      </div>
      <div className="libre-image-crop-edges">
        {edges.map(({ key, opposite, label }) => (
          <label key={key}>
            <span>{label}</span>
            <input type="range" min={0} max={90 - crop[opposite]} step={1} value={crop[key]} disabled={!ready}
              aria-valuetext={crop[key] + ' % retirés'}
              onChange={(event) => setCrop({ ...crop, [key]: Number(event.target.value) })} />
          </label>
        ))}
      </div>
      {error && <small role="alert" className="questions-overflow-hint">{error}</small>}
      <div className="libre-unit-actions">
        <button type="button" className="tcf-btn" disabled={!ready || !changed}
          onClick={() => {
            if (!image.current) return
            try {
              onApply(cropLibreImage(image.current, crop))
            } catch (err) {
              setError(err instanceof Error ? err.message : 'Le recadrage a échoué.')
            }
          }}>Appliquer le recadrage</button>
        <button type="button" className="tcf-btn" onClick={onCancel}>Annuler le recadrage</button>
      </div>
    </div>
  )
}
