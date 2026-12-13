import { renderSheetCopy } from '@/components/sheet-copy'
import type { AliciaVoca } from '@/alicia/voca'
import { WorksheetImage } from '@/components/WorksheetImage'
import './alicia-voca.css'

export function AliciaVocaView({ word }: { word: AliciaVoca }) {
  return (
    <div className="alicia-voca">
      <figure>
        <WorksheetImage src={word.image} alt={word.noun} />
        <figcaption>{word.article} {word.noun}</figcaption>
      </figure>
      <p>{renderSheetCopy("Écrivez une phrase avec ce mot.", true)}</p>
      <span className="answer-line-field" />
    </div>
  )
}
