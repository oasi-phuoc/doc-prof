import { useEffect, useRef, useState } from 'react'
import { AudioQr } from '@/components/item-view/AudioQr'
import { soutienAudioAbsoluteUrl } from '@/francais/soutien/audio'
import './ecoute.css'

let active: HTMLAudioElement | undefined
export function Ecoute({ src, label, compact, selection }: { src?: string, label: string, compact?: boolean, selection?: string }) {
  const player = useRef<HTMLAudioElement>(null)
  const request = useRef<AbortController | null>(null)
  const [loading, setLoading] = useState(false)
  const [playing, play] = useState(false)
  const [error, showError] = useState(false)
  useEffect(() => {
    const audio = player.current
    return () => {
      request.current?.abort()
      if (audio?.src.startsWith('blob:')) URL.revokeObjectURL(audio.src)
      audio?.pause()
      if (active === audio) active = undefined
    }
  }, [src])
  if (!src) return null
  const name = (playing ? 'Mettre en pause' : 'Écouter') + ' · ' + label
  return <span className={compact ? 'fd-preview-audio' : 'fle-listen'}>
    <a href={soutienAudioAbsoluteUrl(src)} aria-label={name} title={name} aria-busy={loading} onClick={async event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      if (loading) return
      const audio = player.current!
      if (!audio.paused) return audio.pause()
      active?.pause()
      active = audio
      showError(false)
      if (selection && !audio.src) {
        const controller = new AbortController()
        request.current = controller
        setLoading(true)
        try {
          const { groupMp3 } = await import('../vocabulaire/mp3')
          const blob = await groupMp3(selection, controller.signal)
          if (controller.signal.aborted || active !== audio) return
          audio.src = URL.createObjectURL(blob)
        } catch {
          if (!controller.signal.aborted) showError(true)
          return
        } finally {
          if (!controller.signal.aborted) setLoading(false)
        }
      }
      audio.play().catch(() => { if (active === audio) showError(true) })
    }}>
      {!compact && <AudioQr src={src} placeholder="" label={'QR audio · ' + label} />}
      <span className="no-print" aria-hidden data-playing={playing || undefined}/>
    </a>
    <audio ref={player} preload="none" src={selection ? undefined : src} onPlay={() => play(true)} onPause={() => play(false)} onEnded={() => play(false)}/>
    {error && <span className="no-print" role="alert">Audio indisponible</span>}
  </span>
}
