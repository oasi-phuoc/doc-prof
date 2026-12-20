import { useRef, useState } from 'react'
import { pistesMots } from '@/fle/vocabulaire/voix'
import type { Course } from './course'

export function FleWordAudio({ words }: Pick<Course, 'words'>) {
  const player = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState('')
  const [error, setError] = useState(false)
  const clips = pistesMots(words)
  if (!clips.length) return null

  function listen(src: string) {
    const audio = player.current!
    audio.pause()
    setError(false)
    if (playing === src) {
      setPlaying('')
      return
    }
    audio.src = src
    setPlaying(src)
    audio.play().catch(() => {
      // Un changement rapide de mot peut interrompre le chargement précédent.
      if (audio.getAttribute('src') === src && audio.error) {
        setPlaying('')
        setError(true)
      }
    })
  }

  return <div className="fle-word-audio" role="group" aria-label="Écouter les mots">
    <strong>Écouter les mots</strong>
    {clips.map(([word, , src]) => <button type="button" key={src} aria-pressed={playing === src}
      onClick={() => listen(src)}>{playing === src ? '■' : '▶'} {word}</button>)}
    <audio ref={player} onEnded={() => setPlaying('')} />
    {error && <p role="alert">Cet enregistrement est indisponible.</p>}
  </div>
}
