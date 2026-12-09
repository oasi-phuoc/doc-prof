import { WorksheetImage } from '@/components/WorksheetImage'
import { problemObjectImage, type ProblemChoiceFormat, type ProblemStudy } from '@/math/problem-study'
import type { MathItem, PreviewMode } from '@/math/types'
import './problem-study.css'

function ChoiceBox({ checked }: { checked: boolean }) {
  return <span className="problem-study-box" aria-hidden="true" data-worksheet-checked={checked || undefined} />
}

export function ProblemStudyView({ item, study, mode, format = 'images' }: {
  item: MathItem
  study: ProblemStudy
  mode: PreviewMode
  format?: ProblemChoiceFormat
}) {
  if (study.kind === 'recognise') {
    const checked = mode === 'answers' && item.answer === 'Problème mathématique'
    return (
      <div className="problem-study-card">
        <p>{item.prompt}</p>
        <div className="problem-study-card-footer">
          <ChoiceBox checked={checked} />
          {mode === 'answers' && <strong>{item.answer}</strong>}
          {study.picture && <WorksheetImage {...study.picture} />}
        </div>
      </div>
    )
  }

  return (
    <div className="problem-study-row">
      <p>{item.prompt}</p>
      {(item.options ?? []).map((option, index) => {
        const quantity = study.quantities[index]
        const selected = mode === 'answers' && item.answer === option
        return (
          <div className="problem-study-option" data-correct={selected || undefined} key={index}>
            <ChoiceBox checked={selected} />
            {format === 'images' && quantity !== undefined ? (
              <span className="problem-study-objects" role="img"
                aria-label={`${quantity} ${quantity === 1 ? study.picture.singular : study.picture.plural}`}>
                {Array.from({ length: quantity }, (_, position) =>
                  <img key={position} src={problemObjectImage(study.picture.src)} alt="" width={40} height={40} />)}
              </span>
            ) : <span>{option}</span>}
            {selected && <span className="sr-only">Bonne réponse</span>}
          </div>
        )
      })}
    </div>
  )
}
