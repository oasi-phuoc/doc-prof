import type { MathItem, PreviewMode } from '@/math/types'
import { wordVocabImage } from '@/grammaire/exercises/word-vocab'
import { WorksheetImage } from '@/components/WorksheetImage'

const visuals = import.meta.glob<string>('../../grammaire/media/word-vocab/*.webp', {
  eager: true, import: 'default', query: '?url',
})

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
      </figcaption>
    </figure>
  )
}
