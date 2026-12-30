import { useEffect, useRef, useState } from 'react'
import { usePreparedMedia } from '../media/prepared-context'
import { browserMediaUrl } from '../media/policy'

// buildCoAssociationPlaylist supplies the introduction, then seven clips per
// dialogue, including both listens. Keep one native player and never decode
// the entire workshop as a short sequence of spoken numbers.
function stage(index: number) {
  if (!index) return 'Consigne'
  if (index === 1) return 'Observe les images'
  const number = Math.floor((index - 2) / 7) + 1
  const part = (index - 2) % 7
  const step = part === 0 ? 'Annonce' : part % 3 === 0 ? 'Temps de réponse'
    : part < 3 ? 'Première écoute' : 'Deuxième écoute'
  return 'Dialogue ' + number + ' · ' + step
}

export function DialoguePlayer({ playlist }: { playlist: string[] }) {
  const resolve = usePreparedMedia()
  const audio = useRef<HTMLAudioElement>(null)
  const [index, setIndex] = useState(0)
  const [status, setStatus] = useState<'idle' | 'playing' | 'paused' | 'failed' | 'done'>('idle')
  useEffect(() => {
    const element = audio.current!
    const hide = () => {
      if (document.hidden && !element.paused) {
        element.pause()
        setStatus('paused')
      }
    }
    document.addEventListener('visibilitychange', hide)
    return () => {
      document.removeEventListener('visibilitychange', hide)
      element.pause()
    }
  }, [])

  function play(i: number) {
    const element = audio.current!
    const url = browserMediaUrl(resolve(playlist[i]))
    if (!url) { setStatus('failed'); return }
    if (element.src !== url || element.error) element.src = url
    setIndex(i)
    if (document.hidden) { setStatus('paused'); return }
    setStatus('playing')
    element.play().catch(error => {
      if (error.name !== 'AbortError' && element.src === url) setStatus('failed')
    })
  }
  return <div className="fg-stack">
    <audio ref={audio} data-part={index} onError={() => setStatus('failed')} onEnded={() => {
      if (index + 1 < playlist.length) play(index + 1)
      else setStatus('done')
    }} />
    <p role="status">{status === 'done' ? 'Écoute terminée.' : stage(index)}</p>
    {status === 'failed' && <p role="alert">La lecture de cette piste a été interrompue.</p>}
    {status === 'playing'
      ? <button onClick={() => { audio.current!.pause(); setStatus('paused') }}>Mettre en pause</button>
      : status !== 'done' && <button onClick={() => play(index)}>
        {status === 'failed' ? 'Réessayer cette piste' : status === 'paused' ? 'Reprendre l’écoute' : 'Écouter les quatre dialogues'}
      </button>}
  </div>
}
