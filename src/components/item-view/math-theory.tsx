import { illustratedLessons } from '@/math/illustrated-theory'
import { ShapeSummary } from './illustrated/shape-summary'
import { IllustratedTheory } from './illustrated'
import { COMPARISON_TOPIC } from '@/math/comparison'
import { MEASUREMENT_TOPIC } from '@/math/measurement-pictures'
import { ComparisonTheoryView, RulerTheoryView } from './picture-theories'
import type { MathItem } from '@/math/types'
import { geometryTopics } from '@/math/catalog'
import { SHAPE_PROPERTIES_TOPIC, shapeStudies } from '@/math/shape-properties'
import { mathStudySummaryOnThirdPage } from '@/math/study-pagination'
import { WorksheetImage } from '@/components/WorksheetImage'
import { MathStudySheet } from './math-study-sheet'
import { NumberStudy } from './number-study'
import { HealthTheorySheet } from './health-theory-sheet'
import { FrenchNumberChart, FrenchNumberListening } from './number-reading'
import { StudyTheorySheet } from '@/components/generator/StudyTheorySheet'
import { MathTheoryPanel } from './math-theory-panel'
import { MathIllustratedSteps } from './math-illustrated-steps'
import { TheoryBlockView } from './problems'
import { AdditionTheoryView } from './addition-theory'
import { OperationPropertyImage } from './operation-properties'
import { MeasurementDrawing } from './measurement-workshop'
import { ReadingChartView } from './reading-chart'
import { NumberLinePractice } from './number-representations'
import { algebraTheoryVisuals } from './algebra-theory-visuals'
import { geometryFoundationsVisuals } from './geometry-foundations-visuals'
import { conversionTheoryVisuals } from './conversion-theory-visuals'
import { relativeDisplacement } from '@/math/relative-practice'
import { PositionTheoryTable } from './reperage-practice'
import './worksheet-practice.css'

const visuals = import.meta.glob<string>(['../../math/media/theory/*.png', '../../math/media/theory/falc/*.png'], {
  eager: true,
  import: 'default',
  query: '?url',
})

const relativeTheoryLines: Record<string, MathItem['numberLine']> = {
  relatifs: { start: -4, step: 1, intervals: 8, target: 0, labelAt: 8, signed: true },
  'relatifs-addition-theorie': relativeDisplacement(-2, 5).numberLine,
  'relatifs-soustraction-theorie': relativeDisplacement(3, 2).numberLine,
}

export function MathTheoryView({ lesson, studyLayout, studyPage, compact }: {
  lesson: NonNullable<MathItem['mathTheory']>
  studyLayout?: boolean
  studyPage?: 1 | 2 | 3
  compact?: boolean
}) {
  if (lesson.shapeSummary) return <ShapeSummary ids={lesson.shapeSummary} hideVisual={lesson.hideVisual} />
  const content = lesson.illustratedKey && illustratedLessons[lesson.illustratedKey]
  if (content) return <IllustratedTheory lesson={lesson} content={content} page={studyPage} />
  if (lesson.additionSheet) return <AdditionTheoryView lesson={lesson} sheet={lesson.additionSheet} page={studyPage} />
  if (lesson.multiplicationTables) return <MultiplicationTables title={lesson.title} />
  const page = studyPage === 3 ? undefined : studyPage
  if (lesson.topic === COMPARISON_TOPIC && !lesson.illustration) return <ComparisonTheoryView lesson={lesson} page={page} />
  if (lesson.topic === MEASUREMENT_TOPIC && !lesson.guide) return <RulerTheoryView lesson={lesson} page={page} />
  if (lesson.numberWords === 'writing') return <MathStudySheet lesson={lesson} page={2} stepsOnSecondPage
    summary={<FrenchNumberListening takeaway={lesson.studyTakeaway} />} />
  if (lesson.numberWords) return <FrenchNumberChart title={lesson.title} withSummary={lesson.numberWords === true} />
  if (lesson.numberStudy) return <NumberStudy lesson={lesson} {...lesson.numberStudy} />
  if (lesson.placeValueWithZero) return <PlaceValueWithZero lesson={lesson} />
  if (lesson.illustration === 'reperage-positions-theorie') return <MathStudySheet lesson={lesson} page={page} image="/lib/images/maths/reperage/positions/decouverte.webp"
    practice={<PositionTheoryTable showImages={!lesson.hideVisual} />} />
  if (lesson.illustrations && !lesson.visualSrc) return <MathStudySheet lesson={lesson} page={page}
    visual={<div className="math-study-side-illustrations">
      {lesson.illustrations.map(({ key, title, alt }) => <div key={key}>
        <strong>{title}</strong>
        {visuals[`../../math/media/theory/falc/${key}.png`] &&
          <WorksheetImage src={visuals[`../../math/media/theory/falc/${key}.png`]!} alt={alt} />}
      </div>)}
    </div>} />
  if (lesson.operationPropertyImage && !lesson.visualSrc) return <MathStudySheet lesson={lesson} page={page}
    visual={<OperationPropertyImage diagram={lesson.operationPropertyImage} />} />
  if (lesson.chart || lesson.jumps) return <MathStudySheet lesson={lesson} page={page}
    stepsOnSecondPage={Boolean(page && (compact || !lesson.subtraction))} visual={lesson.chart ? <ReadingChartView chart={lesson.chart} show={Boolean(lesson.showChartSolution)} />
      : <JumpDiagram jumps={lesson.jumps!} alt={lesson.visualAlt} />} />

  const filename = lesson.illustration ? `falc/${lesson.illustration}` : lesson.topic
  const defaultImage = lesson.illustration?.startsWith('/') ? lesson.illustration : visuals[`../../math/media/theory/${filename}.png`]
  // Les recettes enregistrées avant l’ajout des PNG désignent encore la forme et ses dimensions.
  const archivedShape = lesson.guideFigure && lesson.topic === SHAPE_PROPERTIES_TOPIC
    ? shapeStudies.find((study) => study.figure === lesson.guideFigure?.type && study.name === lesson.title)
    : undefined
  const shapeImage = archivedShape && visuals[`../../math/media/theory/falc/propriete-${archivedShape.id}.png`]
  const image = lesson.visualSrc || shapeImage || (lesson.illustration || !lesson.subtraction ? defaultImage : undefined)
  const stepsKey = lesson.illustration === 'vues-solides-fleches' ? undefined
    : archivedShape ? `propriete-${archivedShape.id}`
    : lesson.topic === SHAPE_PROPERTIES_TOPIC && lesson.illustration === 'figures-familles' ? 'proprietes-comparer'
      : geometryTopics.some(({ id }) => id === lesson.topic) ? lesson.illustration : undefined
  const relativeLine = lesson.visualSrc ? undefined : relativeTheoryLines[lesson.illustration ?? '']
  const illustration = lesson.illustration ?? ''
  const lessonVisual = lesson.visualSrc ? undefined
    : algebraTheoryVisuals[illustration] ?? geometryFoundationsVisuals[illustration] ?? conversionTheoryVisuals[illustration]
  const exerciseVisual = relativeLine ? <NumberLinePractice line={relativeLine} reference /> : lessonVisual
  const showVisual = !lesson.hideVisual && Boolean(image) &&
    (Boolean(lesson.visualSrc) || lesson.illustration !== 'relatifs-signes-theorie')
  if (lesson.topic.startsWith('sante-')) return <HealthTheorySheet lesson={lesson} image={showVisual ? image : undefined} page={page} />
  if (studyLayout || lesson.guide || lesson.subtraction || lesson.studyExplanationTables?.length || exerciseVisual) return <MathStudySheet lesson={lesson} image={showVisual ? image : undefined} page={studyPage}
    visual={lesson.studyDiagram ? <MeasurementDrawing activity={lesson.studyDiagram} show alt={lesson.visualAlt} /> : exerciseVisual}
    stepsKey={stepsKey} stepsOnSecondPage={Boolean(studyPage && (compact || !lesson.subtraction))}
    separateSummary={mathStudySummaryOnThirdPage(lesson, Boolean(compact))} />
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

const tableFactors = Array.from({ length: 12 }, (_, index) => index + 1)

function MultiplicationTables({ title }: { title: string }) {
  return <StudyTheorySheet className="math-study-sheet multiplication-tables" data-math-model>
    <h2>{title}</h2>
    <div className="multiplication-tables-grid">
      {tableFactors.map(factor => <table key={factor}>
        <caption>Table de {factor}</caption>
        <tbody>
          {tableFactors.map(multiplier => <tr key={multiplier}>
            <td>{factor} × {multiplier}</td>
            <td>=</td>
            <td>{factor * multiplier}</td>
          </tr>)}
        </tbody>
      </table>)}
    </div>
  </StudyTheorySheet>
}

function PlaceValueWithZero({ lesson }: { lesson: NonNullable<MathItem['mathTheory']> }) {
  return (
    <StudyTheorySheet className="math-study-sheet" data-math-model>
      <h2>{lesson.title}</h2>
      <p>{lesson.goal}</p>
      {!lesson.hideVisual && <MathTheoryPanel title="Je découvre">
        {lesson.visualSrc ? <div className="math-study-discovery"><figure>
          <WorksheetImage src={lesson.visualSrc} alt={lesson.visualAlt} />
        </figure></div> : <TheoryBlockView study item={{ layout: 'theory', answer: '', theoryBlock: {
          kind: 'table',
          headers: ['Nombre', 'Centaines', 'Dizaines', 'Unités'],
          rows: [['243', '2', '4', '3'], ['203', '2', '{c}0{/c}', '3'], ['240', '2', '4', '{c}0{/c}']],
        } }} />}
      </MathTheoryPanel>}
      <MathTheoryPanel title="Je comprends">
        <MathIllustratedSteps steps={lesson.steps} plain={lesson.stepNumbering === 'plain'} />
        <p className="math-study-calculation">{lesson.example}</p>
      </MathTheoryPanel>
      {lesson.studyTakeaway && <MathTheoryPanel title="Je retiens" accent="summary"><p>{lesson.studyTakeaway}</p></MathTheoryPanel>}
    </StudyTheorySheet>
  )
}

function JumpDiagram({ jumps, alt }: { jumps: { start: number; moves: number[] }; alt: string }) {
  const stops = jumps.moves.reduce((stops, change) => [...stops, stops.at(-1)! + change], [jumps.start])
  const descending = jumps.moves[0]! < 0
  const width = 460
  const begin = 28, end = 432
  const x = (index: number) => (descending ? end : begin) + index * (end - begin) * (descending ? -1 : 1) / jumps.moves.length
  return <svg className="practice-track" viewBox={`0 0 ${width} 86`} role="img" aria-label={alt || 'Sauts entre les étapes du calcul'}>
    <path d="M20 55H440l-6-4m6 4-6 4" />
    {stops.map((stop, i) => <g key={stop}>
      <path d={`M${x(i)} 50v11`} />
      <text x={x(i)} y="78" textAnchor="middle">{stop}</text>
    </g>)}
    {jumps.moves.map((move, i) => <g key={i}>
      <path className="practice-other-tick" d={`M${x(i)} 48Q${(x(i) + x(i + 1)) / 2} -1 ${x(i + 1)} 48l${descending ? '6 -3m-6 3-1-7' : '-6-3m6 3 1-7'}`} />
      <text x={(x(i) + x(i + 1)) / 2} y="17" textAnchor="middle">{move < 0 ? '−' : '+'}{Math.abs(move)}</text>
    </g>)}
  </svg>
}
