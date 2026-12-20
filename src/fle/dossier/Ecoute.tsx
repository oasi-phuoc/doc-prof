import { useEffect, useRef, useState } from 'react'
import { AudioQr } from '@/components/item-view/AudioQr'
import { soutienAudioAbsoluteUrl } from '@/francais/soutien/audio'
import './ecoute.css'

let active: HTMLAudioElement | undefined
export function Ecoute({ src, label }: { src?: string, label: string }) {
  const player = useRef<HTMLAudioElement>(null)
  const [playing, play] = useState(false)
  const [error, showError] = useState(false)
  useEffect(() => {
    const audio = player.current
    return () => {
      audio?.pause()
      if (active === audio) active = undefined
    }
  }, [src])
  if (!src) return null
  const name = (playing ? 'Mettre en pause' : 'Écouter') + ' · ' + label
  return <span className="fle-listen">
    <a href={soutienAudioAbsoluteUrl(src)} aria-label={name} title={name} onClick={event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      const audio = player.current!
      if (!audio.paused) return audio.pause()
      active?.pause()
      active = audio
      showError(false)
      audio.play().catch(() => { if (audio.error) showError(true) })
    }}>
      <AudioQr src={src} placeholder="" label={'QR audio · ' + label} />
      <span className="no-print" aria-hidden data-playing={playing || undefined}/>
    </a>
    <audio ref={player} preload="none" src={src} onPlay={() => play(true)} onPause={() => play(false)} onEnded={() => play(false)}/>
    {error && <span className="no-print" role="alert">Audio indisponible</span>}
  </span>
}

export function WordCodes({ words }: { words?: string[][] }) {
  if (!words?.length) return null
  return <div className="fle-codes">{words.map(([label,,src]) => src &&
    <div key={label}><Ecoute src={src} label={label}/><span>{label}</span></div>)}</div>
}
