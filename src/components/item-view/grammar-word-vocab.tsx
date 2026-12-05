import type { MathItem, PreviewMode } from '@/math/types'
import { wordVocabImage } from '@/grammaire/exercises/word-vocab'
import { WorksheetImage } from '@/components/WorksheetImage'
import { useRef, useState } from 'react'

const visuals = import.meta.glob<string>('../../grammaire/media/word-vocab/*.webp', {
  eager: true, import: 'default', query: '?url',
})

function WordAudio({ src, label }: { src: string; label: string }) {
  const audio = useRef<HTMLAudioElement>(null)
  const [unavailable, setUnavailable] = useState(false)

  function play() {
    const player = audio.current
    if (!player) return
    setUnavailable(false)
    player.currentTime = 0
    void player.play().catch(() => setUnavailable(true))
  }

  return (
    <span className="no-print">
      <button type="button" className="grammar-word-listen" aria-label={`Écouter ${label}`} onClick={play}>
        Écouter
      </button>
      <audio ref={audio} src={src} preload="none" hidden />
      {unavailable && <small role="status"> Audio indisponible</small>}
    </span>
  )
}

export function GrammarWordVocab({ card, mode, schoolStyle }: {
  card: NonNullable<MathItem['grammarWordVocab']>; mode: PreviewMode; schoolStyle?: boolean
}) {
  const reveal = !card.recall || mode === 'answers'
  const image = card.image ?? wordVocabImage(card.id) ?? visuals[`../../grammaire/media/word-vocab/${card.id}.webp`]
  const showImage = image && !(card.recall && card.hideImageInRecall)
  const alt = card.imageAlt ?? (reveal ? card.label : 'Image à nommer')
  if (schoolStyle) return (
    <figure className="grammar-word-vocab vocab-card">
      <div className="vocab-card-image">
        {showImage ? <WorksheetImage editable={false} src={image} alt={alt} /> : <span className="vocab-card-empty" aria-hidden />}
      </div>
      <figcaption className="vocab-card-word">
        <span className={card.recall ? `answer-line-field${reveal ? ' filled' : ''}` : undefined}>
          {reveal ? card.label || '\u00a0' : '\u00a0'}
        </span>
        {reveal && card.audioSrc && <WordAudio key={card.audioSrc} src={card.audioSrc} label={card.label} />}
      </figcaption>
      {card.clue && <p className="grammar-word-clue">{card.clue}</p>}
    </figure>
  )
  return (
    <figure className="grammar-word-vocab">
      {showImage && <img src={image} alt={alt} />}
      {card.clue && <p className="grammar-word-clue">{card.clue}</p>}
      <figcaption className={card.recall ? `answer-line-field${reveal ? ' filled' : ''}` : undefined}>
        {reveal ? card.label : '\u00a0'}
        {reveal && card.audioSrc && <WordAudio key={card.audioSrc} src={card.audioSrc} label={card.label} />}
      </figcaption>
    </figure>
  )
}
