import { FrameNumber } from './math-frame-number'
import { renderMathInstruction, renderActivityPrompt } from '@/components/sheet-copy'
import { pythagorasDiagramAlt, pythagorasDrawing } from '@/math/pythagoras-drawings'
import { pythagorasContext, pythagorasCorrection, triangleCheck, triangleSideNames, type PythagorasPractice } from '@/math/pythagoras'
import { MeasurementDrawing } from './measurement-workshop'
import { PictureAnswer } from './picture-elements'
import './pythagoras.css'

function PythagorasWork({ steps, show }: { steps: readonly string[]; show: boolean }) {
  return <div className="pythagoras-work" aria-label="Calcul">
    <FrameNumber />
    {show && steps.map(step => <p key={step}>{step}</p>)}
  </div>
}

export function PythagorasView({ exercise, show }: { exercise: PythagorasPractice; show: boolean }) {
  const answers = pythagorasCorrection(exercise)
  const drawing = <MeasurementDrawing activity={pythagorasDrawing(exercise)} alt={pythagorasDiagramAlt(exercise)} show={show} />
  if (exercise.kind === 'context') {
    const { subject, question, answer, calculation } = pythagorasContext(exercise)
    return <div className="practice-math-card pythagoras-card pythagoras-situation">
      <p>{subject}</p>
      <p className="pythagoras-question">{renderActivityPrompt(question)}{exercise.round && <> {renderMathInstruction('Arrondissez au dixième de mètre.')}</>}</p>
      <div className="pythagoras-situation-layout">
        {drawing}
        <PythagorasWork steps={calculation} show={show} />
      </div>
      <div className="pythagoras-response">
        <span>Phrase réponse</span><PictureAnswer label="Phrase réponse" value={show ? answer : undefined} />
      </div>
    </div>
  }

  return <div className="practice-math-card pythagoras-card" data-pythagoras={exercise.kind}>
    {exercise.kind === 'grid' && <p className="pythagoras-note">Un carreau représente 1 cm.</p>}
    {drawing}
    {exercise.kind === 'identify' && <dl className="practice-math-fields">
      <dt>Angle droit en</dt><dd><PictureAnswer label="Sommet de l’angle droit" value={show ? exercise.labels[0] : undefined} /></dd>
      <dt>Hypoténuse</dt><dd><PictureAnswer label="Nom de l’hypoténuse" value={show ? `[${triangleSideNames(exercise.labels)[2]}]` : undefined} /></dd>
    </dl>}
    {exercise.kind === 'equation' && <div className="pythagoras-response">
      <span>Égalité</span><PictureAnswer label="Égalité de Pythagore" value={show ? answers[0] : undefined} />
    </div>}
    {exercise.kind === 'squares' && <>
      <div className="pythagoras-areas">
        {['A', 'B', 'C'].map((square, index) => <span key={square}>{square} <PictureAnswer label={`Aire du carré ${square}`}
          value={show ? answers[index]?.replace(' cm²', '') : undefined} /> cm²</span>)}
      </div>
      <div className="pythagoras-response"><span>Égalité</span><PictureAnswer label="Égalité des aires" value={show ? answers[3] : undefined} /></div>
    </>}
    {(exercise.kind === 'length' || exercise.kind === 'grid') && <>
      {exercise.round && <p className="pythagoras-note">{renderMathInstruction('Arrondissez au dixième de centimètre.')}</p>}
      <PythagorasWork steps={answers} show={show} />
    </>}
    {exercise.kind === 'check' && <>
      <div className="pythagoras-choices">
        {[true, false].map(right => <span key={String(right)}>
          <span className="practice-place-check" data-worksheet-checked={show && triangleCheck(exercise.sides).right === right || undefined} aria-hidden="true" />
          {right ? 'Rectangle' : 'Non rectangle'}
        </span>)}
      </div>
      <PythagorasWork steps={answers} show={show} />
    </>}
  </div>
}
