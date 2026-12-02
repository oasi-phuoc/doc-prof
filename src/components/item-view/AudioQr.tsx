import { useMemo } from 'react'
import QRCode from 'qrcode'
import { soutienAudioAbsoluteUrl } from '@/francais/soutien/audio'

/** Vectoriel et disponible dès le premier rendu, y compris dans la fiche imprimable. */
export function AudioQr({ src, label, placeholder, className }: { src?: string; label: string; placeholder: string; className?: string }) {
  const qr = useMemo(() => {
    if (!src) return null
    try {
      const url = soutienAudioAbsoluteUrl(src)
      const { size, data } = QRCode.create(url, { errorCorrectionLevel: 'M' }).modules
      const path: string[] = []
      for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
          if (data[y * size + x]) path.push(`M${x} ${y}h1v1h-1z`)
        }
      }
      return { url, size, path: path.join('') }
    } catch {
      return null
    }
  }, [src])
  if (!qr) return <span className={placeholder} aria-hidden />
  // Quatre modules blancs autour du code pour la lecture après impression.
  return <svg className={className ? `print-audio-qr ${className}` : 'print-audio-qr'} viewBox={`-4 -4 ${qr.size + 8} ${qr.size + 8}`}
    role="img" aria-label={label} data-audio-url={qr.url} shapeRendering="crispEdges">
    <rect x={-4} y={-4} width={qr.size + 8} height={qr.size + 8} fill="#fff" />
    <path d={qr.path} fill="#000" />
  </svg>
}
