import { COMPARISON_TOPIC } from '@/math/comparison'
import { MEASUREMENT_TOPIC } from '@/math/measurement-pictures'
import { ComparisonTheoryView, RulerTheoryView } from './picture-theories'
import type { MathItem } from '@/math/types'
import { geometryTopics } from '@/math/catalog'
import { SHAPE_PROPERTIES_TOPIC, shapeStudies } from '@/math/shape-properties'
import { WorksheetImage } from '@/components/WorksheetImage'
import { MathStudySheet } from './math-study-sheet'
import { FrenchNumberChart } from './number-reading'
import { AdditionTheoryView } from './addition-theory'

const visuals = import.meta.glob<string>(['../../math/media/theory/*.png', '../../math/media/theory/falc/*.png'], {
  eager: true,
  import: 'default',
  query: '?url',
})

export function MathTheoryView({ lesson, studyLayout, studyPage, compact }: {
  lesson: NonNullable<MathItem['mathTheory']>
  studyLayout?: boolean
  studyPage?: 1 | 2
  compact?: boolean
}) {
  if (lesson.topic === COMPARISON_TOPIC) return <ComparisonTheoryView lesson={lesson} />
  if (lesson.topic === MEASUREMENT_TOPIC) return <RulerTheoryView lesson={lesson} page={studyPage} />
  if (lesson.numberWords) return <FrenchNumberChart title={lesson.title} />
  if (lesson.additionSheet) return <AdditionTheoryView lesson={lesson} sheet={lesson.additionSheet} />

  const filename = lesson.illustration ? `falc/${lesson.illustration}` : lesson.topic
  const defaultImage = lesson.illustration?.startsWith('/') ? lesson.illustration : visuals[`../../math/media/theory/${filename}.png`]
  // Les recettes enregistrées avant l’ajout des PNG désignent encore la forme et ses dimensions.
  const archivedShape = lesson.guideFigure && lesson.topic === SHAPE_PROPERTIES_TOPIC
    ? shapeStudies.find((study) => study.figure === lesson.guideFigure?.type && study.name === lesson.title)
    : undefined
  const shapeImage = archivedShape && visuals[`../../math/media/theory/falc/propriete-${archivedShape.id}.png`]
  const image = lesson.visualSrc || shapeImage || (lesson.illustration || !lesson.subtraction ? defaultImage : undefined)
  const stepsKey = archivedShape ? `propriete-${archivedShape.id}`
    : lesson.topic === SHAPE_PROPERTIES_TOPIC && lesson.illustration === 'figures-familles' ? 'proprietes-comparer'
      : geometryTopics.some(({ id }) => id === lesson.topic) ? lesson.illustration : undefined
  const showVisual = !lesson.hideVisual && Boolean(image)
  if (studyLayout || lesson.guide || lesson.subtraction) return <MathStudySheet lesson={lesson} image={showVisual ? image : undefined} page={studyPage} stepsKey={stepsKey} stepsOnSecondPage={Boolean(stepsKey && (compact || lesson.topic === SHAPE_PROPERTIES_TOPIC))} />
  const { title, heading } = lesson
  const showTitle = !lesson.topic.startsWith('sante-')
  const plainNumbers = lesson.stepNumbering === 'plain'
  const illustratedWords = lesson.words.some(([, , , visual]) => visual)

  return (
    <article className="math-theory-lesson">
      {showTitle && <h2>{title}</h2>}
      {heading && (!showTitle || heading !== title) && <h3 className="math-theory-introduction">{heading}</h3>}
      {lesson.goal && <p className="math-theory-goal">{lesson.goal}</p>}
      {showVisual ? (
        <figure>
          <img src={image} alt={lesson.visualAlt} />
          {lesson.example && <figcaption>{lesson.example}</figcaption>}
        </figure>
      ) : lesson.example ? (
        <p className="math-theory-example">{lesson.example}</p>
      ) : null}
      {(lesson.steps.length > 0 || lesson.words.length > 0) && <div className="math-theory-sections">
        {lesson.steps.length > 0 && <section className="math-theory-panel is-steps">
          <h4>Les étapes</h4>
          <ol role="list" className={`math-theory-panel-body math-theory-steps${plainNumbers ? ' is-plain' : ''}`}>
            {lesson.steps.map((step, index) => (
              <li key={index}>
                <span className="math-theory-step-number">{index + 1}{plainNumbers ? '.' : ''}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>}
        {lesson.words.length > 0 && <section className="math-theory-panel is-words">
          {!illustratedWords && <h4>Les mots</h4>}
          <dl className={`math-theory-panel-body math-theory-words${illustratedWords ? ' is-illustrated' : ''}`}>
            {lesson.words.map(([word, definition, role, visual], index) => (
              <div className={visual ? 'math-theory-word-scene' : undefined} key={index}>
                <dt className={role && `math-theory-word-${role}`}>{word}</dt>
                <dd>{definition}{visual && <WorksheetImage {...visual} />}</dd>
              </div>
            ))}
          </dl>
        </section>}
      </div>}
    </article>
  )
}
