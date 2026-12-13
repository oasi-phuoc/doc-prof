import { renderActivityPrompt } from '@/components/sheet-copy'
import type { CSSProperties } from 'react'
import { fmt } from '@/math/column-arith'
import apple from '@/math/media/theory/elements/pomme.png'
import { operationPropertyJudgment, operationPropertyLines, operationPropertyProblem,
  type OperationPropertyDiagram, type OperationPropertyPractice } from '@/math/operation-properties'
import { PictureAnswer } from './picture-elements'
import './operation-properties.css'

function AppleRows({ rows, columns }: { rows: number; columns: number }) {
  return <div className="property-apple-array" role="img" aria-label={`${rows} rangées de ${columns} pommes`}
    style={{ '--columns': columns } as CSSProperties}>
    {Array.from({ length: rows * columns }, (_, index) => <img src={apple} alt="" key={index} />)}
  </div>
}

export function OperationPropertyImage({ diagram }: { diagram: OperationPropertyDiagram }) {
  if (diagram.kind === 'arrays') return <div className="property-array-pair">
    <AppleRows rows={diagram.rows} columns={diagram.columns} />
    <AppleRows rows={diagram.columns} columns={diagram.rows} />
  </div>

  const { a, b, c, subtract } = diagram
  const width = subtract ? b : b + c
  const kept = subtract ? b - c : b
  return <div className="property-split-diagram" role="img"
    aria-label={subtract ? `Rectangle de ${a} rangées sur ${b} colonnes, dont ${c} colonnes barrées`
      : `Rectangle de ${a} rangées, avec ${b} colonnes dans la première partie et ${c} dans la seconde`}>
    <div aria-hidden="true" className="property-split-labels" style={{ gridTemplateColumns: `${kept}fr ${c}fr` }}>
      {subtract && <span className="property-split-total">{b} colonnes en tout</span>}
      <span>{subtract ? '' : b}</span><span>{subtract ? `−${c}` : c}</span>
    </div>
    <span aria-hidden="true" className="property-split-height">{a}</span>
    <div className="property-split-grid" aria-hidden="true" style={{ '--columns': width } as CSSProperties}>
      {Array.from({ length: a * width }, (_, index) => <span key={index}
        data-second={index % width >= kept || undefined} data-removed={subtract && index % width >= kept || undefined} />)}
    </div>
  </div>
}

export function OperationPropertiesView({ exercise, show }: { exercise: OperationPropertyPractice; show: boolean }) {
  if (exercise.kind === 'judgment') {
    const { statement, correct, reason } = operationPropertyJudgment(exercise)
    return <div className="practice-math-card">
      <p>{statement}</p>
      <div className="property-verdict">{[true, false].map(value => <span key={String(value)}>
        <span className="property-check" aria-hidden="true" data-checked={show && correct === value || undefined}>
          {show && correct === value ? '✓' : ''}
        </span>{value ? 'Vrai' : 'Faux'}
      </span>)}</div>
      <PictureAnswer className="property-writing" label="Justification" value={show ? reason : undefined} />
    </div>
  }
  if (exercise.kind === 'problem') {
    const { statement, question, calculation, answer } = operationPropertyProblem(exercise)
    return <div className="practice-math-card">
      <p>{statement}</p>
      <p className="property-question">{renderActivityPrompt(question)}</p>
      <div className="property-writing-field"><span>Calcul</span>
        <PictureAnswer className="property-writing" label="Calcul" value={show ? calculation : undefined} />
      </div>
      <div className="property-writing-field"><span>Phrase réponse</span>
        <PictureAnswer className="property-writing" label="Phrase réponse" value={show ? answer : undefined} />
      </div>
    </div>
  }
  const picture = exercise.kind === 'arrays' || exercise.kind === 'split-grid'
  return <div className="practice-math-card">
    {picture && <OperationPropertyImage diagram={exercise} />}
    <div className={exercise.kind === 'arrays' ? 'property-array-pair' : 'property-lines'}>
      {operationPropertyLines(exercise).map((line, row) =>
        <div className="property-equation" key={row}>
          {line.map((part, index) => typeof part === 'string' ? <span key={index}>{part}</span>
            : <PictureAnswer key={index} value={show ? fmt(part.answer) : undefined} label={part.label} />)}
        </div>
      )}
    </div>
  </div>
}
