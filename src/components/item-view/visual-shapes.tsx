import { renderActivityPrompt } from '@/components/sheet-copy'
import { objectShapeExamples, shapeAssembly, shapeSilhouette, visualShapeName, visualShapeSolution,
  type VisualShapesPractice } from '@/math/visual-shapes'
import { WorksheetImage } from '@/components/WorksheetImage'
import { MeasurementDrawing } from './measurement-workshop'
import './visual-shapes.css'

type ObjectExample = keyof typeof objectShapeExamples

function ShapeObjectImage({ object }: { object: ObjectExample }) {
  const { image, label } = objectShapeExamples[object]
  return <WorksheetImage src={`/lib/images/${image}`} alt={label} />
}

export function ShapesInObjectsExamples() {
  return <div className="shape-object-examples">
    {(['clock', 'board', 'sign'] as const).map(object => {
      const model = objectShapeExamples[object]
      return <div key={object}>
        <ShapeObjectImage object={object} />
        <p>{model.part}</p>
        <MeasurementDrawing activity={shapeSilhouette(model.shape)} show alt={visualShapeName(model.shape)} />
        <b>{visualShapeName(model.shape)}</b>
      </div>
    })}
  </div>
}

export function AssembledShapesExample() {
  return <div className="shape-assembly-examples">
    {(['square', 'rectangle', 'triangle'] as const).map(shape =>
      <div key={shape}>
        <MeasurementDrawing activity={shapeAssembly(shape, true)} show alt={`Deux triangles assemblés. Le contour forme un ${visualShapeName(shape).toLowerCase()}.`} />
        <b>{visualShapeName(shape)}</b>
      </div>)}
  </div>
}

export function VisualShapesView({ exercise, show }: { exercise: VisualShapesPractice; show: boolean }) {
  const solution = visualShapeSolution(exercise)
  const vocabulary = exercise.kind === 'vocabulary'
  const object = exercise.kind === 'object'
  const format = exercise.kind === 'assembly' ? undefined : exercise.format ?? (vocabulary ? 'image' : 'texte')
  return <div className="practice-math-card visual-shapes-card" data-object-shape-format={format}
    data-shape-vocabulary={vocabulary || undefined} data-shape-object={object || undefined}>
    {exercise.kind === 'object' ? <div className="shape-object-question">
      <ShapeObjectImage object={exercise.object} /><strong>{objectShapeExamples[exercise.object].part}</strong>
    </div> : exercise.kind === 'vocabulary' ? <p className="shape-vocabulary-question">{renderActivityPrompt(exercise.prompt)}</p>
      : <MeasurementDrawing activity={shapeAssembly(exercise.shape)} alt="Deux triangles colorés sont assemblés par un côté." show={show} />}
    {format === 'phrase' ? <span className="practice-answer">{show && <b className="practice-correct">
      {exercise.kind === 'object' ? 'Cette partie a la forme d’un' : 'Cette figure est un'} {visualShapeName(solution).toLowerCase()}.
    </b>}</span> : <ul className="visual-shapes-options">
      {exercise.options.map((shape, i) => {
        const correct = show && shape === solution
        const name = visualShapeName(shape)
        return <li key={shape} data-shape-correct={correct || undefined}>
          {format !== 'texte' && <MeasurementDrawing activity={shapeSilhouette(shape)} alt={name} show />}
          {object ? <>
            {format === 'texte' && <span className="visual-shape-option-name">{name}</span>}
            <span className="practice-place-check" data-worksheet-checked={correct || undefined} aria-hidden="true" />
          </> : <div>
            <span className="practice-place-check" data-worksheet-checked={correct || undefined} aria-hidden="true" />
            {(!vocabulary || format === 'texte') && <span>{show || format === 'texte' ? name : String.fromCharCode(65 + i)}</span>}
          </div>}
        </li>
      })}
    </ul>}
  </div>
}
