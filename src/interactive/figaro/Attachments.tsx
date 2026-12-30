import { ReadingClock } from '@/components/ReadingClock'
import { useEffect, useRef, useState } from 'react'
import { PALETTE } from '../domain/palette'
import { usePreparedMedia } from '../media/prepared-context'
import { browserMediaUrl } from '../media/policy'
import { FractionFigureView } from '../components/FractionFigureView'
import { NumberSequenceView } from '../components/NumberSequenceView'
import { GeometryFigure } from '@/components/math/GeometryFigure'
import type { Question } from './catalog'

export function Picture({ src, alt }: { src: string; alt: string }) {
  const resolve = usePreparedMedia()
  const safe = browserMediaUrl(resolve(src))
  return safe ? <img className="fg-picture" src={safe} alt={alt} /> : <span role="alert">Image indisponible</span>
}

function Documents({ q }: { q: Question }) {
  return <>
    {q.clock && <ReadingClock {...q.clock} />}
    {q.images?.map((src, i) => <Picture key={i} src={src} alt={'Document ' + (i + 1)} />)}
    {q.figure && <div className="fg-figure"><GeometryFigure type={q.figure.type} dims={q.figure.dims} /></div>}
    {q.fractionFigure && <FractionFigureView figure={q.fractionFigure} />}
    {q.numberSequence && <NumberSequenceView sequence={q.numberSequence} />}
  </>
}

export function Attachments({ q, onZoom }: { q: Question; onZoom?: (open: boolean) => void }) {
  const [scale, setScale] = useState(1)
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const element = dialog.current
    return () => { element?.close() }
  }, [])
  if (!q.clock && !q.figure && !q.images?.length && !q.choiceImages?.some(Boolean) && !q.fractionFigure && !q.numberSequence) return null
  return <>
    <Documents q={q} />
    <button ref={opener} aria-haspopup="dialog" onClick={() => {
      setScale(1)
      dialog.current?.showModal()
      onZoom?.(true)
    }}>Agrandir les supports</button>
    <dialog className="fg-viewer" ref={dialog} aria-label="Supports de la question" onClose={() => {
      onZoom?.(false)
      opener.current?.focus({ preventScroll: true })
    }}>
      <div className="fg-line">
        <button onClick={() => dialog.current?.close()}>Fermer</button>
        <button disabled={scale <= 1} onClick={() => setScale(scale - 0.5)}>Réduire</button>
        <button disabled={scale >= 3} onClick={() => setScale(scale + 0.5)}>Agrandir</button>
        <span aria-live="polite">{scale * 100} %</span>
      </div>
      <div className="fg-pan" role="region" aria-label="Images et figures" tabIndex={0}>
        <div style={{ width: scale * 100 + '%' }}>
          <Documents q={q} />
          {q.choiceImages?.map((src, i) => src && <div key={i}>
            <b>Proposition {PALETTE[i].letter}</b>
            <Picture src={src} alt={'Proposition ' + PALETTE[i].letter} />
          </div>)}
        </div>
      </div>
    </dialog>
  </>
}
