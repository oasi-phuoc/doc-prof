import type { ReactNode } from 'react'
import type { MathTheoryExplanationTable, MathTheoryRole } from '@/math/theory-lessons'
import type { SubtractionTheoryExample } from '@/math/subtraction-theory'
import type { MathItem } from '@/math/types'
import { StudyTheorySheet } from '@/components/generator/StudyTheorySheet'
import { WorksheetImage } from '@/components/WorksheetImage'
import { MathIllustratedSteps } from './math-illustrated-steps'
import { MathTheoryPanel } from './math-theory-panel'
import { MathStudyWords } from './math-study-words'
import { SubtractionColumn, SubtractionObjectRow } from './subtraction'
import { TheoryBlockView } from './problems'
import { TheoryRichText } from './theory-marks'
import { RulerSegmentFigure } from './guided-practice'
import './math-study-sheet.css'

type Lesson = NonNullable<MathItem['mathTheory']>

function wordRole(word: string, role: MathTheoryRole | undefined) {
  return /^[+−×÷=≈<>]$/u.test(word) ? 'operator' : role
}

function isCalculation(sentence: string) {
  const math = sentence.replace(/\b(?:CHF|cm|dm|mm|km|kg|mL|min|PGDC|PPMC|PGCD|PPCM)\b/gu, '')
  return /[=≈×÷<>]/u.test(math) && !/\p{L}{3,}/u.test(math)
}

function ExplanationTables({ tables }: { tables: MathTheoryExplanationTable[] }) {
  return tables.map(({ introduction, ...table }, index) => (
    <div className="theory-section-content" key={index}>
      <p><TheoryRichText text={introduction} /></p>
      <TheoryBlockView item={{ layout: 'theory', answer: '', theoryBlock: { kind: 'table', ...table } }} study />
    </div>
  ))
}

export function MathStudySheet({ lesson, image, visual, page, stepsKey, stepsOnSecondPage, separateSummary, summary, practice }: {
  lesson: Lesson
  image?: string
  visual?: ReactNode
  page?: 1 | 2 | 3
  stepsKey?: string
  stepsOnSecondPage?: boolean
  separateSummary?: boolean
  summary?: ReactNode
  practice?: ReactNode
}) {
  const { guide, subtraction } = lesson
  const geometry = guide?.geometry
  const objectives = (geometry?.objectives ?? subtraction?.objectives ?? lesson.goal.split('\n')).filter(Boolean)
  const context = geometry?.context ?? subtraction?.context ?? (lesson.heading === lesson.title ? undefined : lesson.heading)
  const recall = geometry?.recall ?? subtraction?.recall
  const warning = subtraction?.warning ?? guide?.warning
  const takeaway = subtraction?.takeaway ?? guide?.takeaway ?? lesson.studyTakeaway ?? lesson.steps.at(-1)
  const examples: readonly (SubtractionTheoryExample & { ruler?: NonNullable<MathItem['rulerSegment']> })[] =
    subtraction?.examples ?? geometry?.examples ?? []
  const reading = (practice ? '' : lesson.example.trim()).split(/(?<=[.!?])\s+/u).filter(Boolean)
  const plain = lesson.stepNumbering !== 'circle'
  const showImages = !lesson.hideVisual
  const wordRoles = new Map(lesson.words.map(([word, , role]) => [word, wordRole(word, role)]))
  const highlight = (text: string): ReactNode => subtraction ? text.split(/(\d+|−|□)/u).map((part, index) => {
    const role = wordRoles.get(part)
    return role ? <strong key={index} data-math-role={role}>{part}</strong> : part
  }) : <TheoryRichText text={text} />

  const objects = subtraction?.objects
  const objectStages = objects && !lesson.visualSrc ? [
    { group: { ...objects, removed: 0 }, text: `Au départ, il y en a ${objects.start}.` },
    { group: objects, text: lesson.topic === 'soustraction' && objects.start === 8
      ? 'Combien en a-t-on enlevés ?' : `On en enlève ${objects.removed}.` },
    { group: { ...objects, start: objects.start - objects.removed, removed: 0 }, text: `Il en reste ${objects.start - objects.removed}.` },
  ] : undefined
  const discovery = showImages && (visual ?? (
    image ? <WorksheetImage src={image} alt={lesson.visualAlt} />
      : subtraction?.objects ? <SubtractionObjectRow {...subtraction.objects} transparent />
        : subtraction?.column ? <SubtractionColumn numbers={subtraction.column} /> : null
  ))
  const sections: { title: string; content: ReactNode }[] = []
  const discoveryExample = lesson.exampleInDiscovery && reading.length
    ? reading.map((text, index) => <p className="math-study-calculation" key={index}>{highlight(text)}</p>) : undefined
  const discoveryContext = (context || recall) && <div className="math-study-context">
    {context && <p>{highlight(context)}</p>}
    {recall && <p>{recall}</p>}
  </div>
  if (context || recall || discovery || discoveryExample) sections.push({
    title: 'Je découvre',
    content: (
      <div className="math-study-discovery" data-context-above={lesson.studyContextAboveVisual || undefined}>
        {lesson.studyContextAboveVisual && discoveryContext}
        {showImages && objectStages ? <div className="math-study-object-stages">
          {objectStages.map(({ group, text }) => <figure key={text}>
            <SubtractionObjectRow {...group} transparent />
            <figcaption>{text}</figcaption>
          </figure>)}
        </div> : discovery && <figure>{discovery}
          {discoveryExample && <figcaption className="math-study-discovery-example">{discoveryExample}</figcaption>}
        </figure>}
        {!discovery && discoveryExample}
        {!lesson.studyContextAboveVisual && discoveryContext}
      </div>
    ),
  })
  const discoveryCount = sections.length
  const explanationTables = lesson.studyExplanationTables ?? []
  const splitExplanation = Boolean(page && separateSummary && explanationTables.length > 1)
  if (lesson.steps.length || explanationTables.length) sections.push({
    title: 'Je comprends',
    content: <>
      {lesson.steps.length > 0 && <MathIllustratedSteps
        steps={lesson.steps}
        lessonKey={showImages ? stepsKey : undefined}
        plain={plain}
        renderText={highlight}
      />}
      <ExplanationTables tables={splitExplanation ? explanationTables.slice(0, 1) : explanationTables} />
    </>,
  })
  const openingCount = stepsOnSecondPage ? discoveryCount : sections.length
  const continuationIndex = splitExplanation ? sections.length : undefined
  if (splitExplanation) sections.push({
    title: 'Je comprends',
    content: <ExplanationTables tables={explanationTables.slice(1)} />,
  })
  if (reading.length && !discoveryExample) sections.push({
    title: examples.length || lesson.studyPractice ? 'Je forme' : 'J’utilise',
    content: reading.map((text, index) => (
      <p className={isCalculation(text) ? 'math-study-calculation' : undefined} key={index}>{highlight(text)}</p>
    )),
  })
  if (examples.length) sections.push({
    title: geometry?.examplesTitle ?? 'J’utilise',
    content: (
      <div className="addition-theory-examples math-study-examples" data-ruler-examples={examples.some(example => example.ruler) || undefined}>
        {examples.map((example) => (
          <div key={example.label}>
            <h4>{example.label}</h4>
            {showImages && example.objects && <SubtractionObjectRow {...example.objects} transparent />}
            {showImages && example.column && <SubtractionColumn numbers={example.column} />}
            {showImages && example.ruler && <div className="math-study-ruler">
              <RulerSegmentFigure segment={example.ruler} showPositions fullWidth />
            </div>}
            <p>{example.text}</p>
            <p className="math-study-calculation">{example.calculation}</p>
          </div>
        ))}
      </div>
    ),
  })
  else if (practice || lesson.studyPractice) sections.push({
    title: 'J’utilise',
    content: practice ?? <TheoryBlockView item={{ layout: 'theory', answer: '', theoryBlock: lesson.studyPractice }} study />,
  })
  const opening = page == null || page === 1
  const shownSections = page === 1 ? sections.slice(0, openingCount)
    : page === 2 ? sections.slice(openingCount, continuationIndex)
      : page === 3 ? continuationIndex === undefined ? [] : sections.slice(continuationIndex)
        : sections
  const showSummary = page == null || page === 3 || page === 2 && !separateSummary

  return (
    <StudyTheorySheet className={`math-study-sheet${stepsKey ? ' is-geometry-theory' : ''}`} data-math-model data-math-study-page={page}>
      {opening && <h2>{lesson.title}</h2>}
      {opening && (objectives.length > 0 || lesson.words.length > 0) && <div className="addition-theory-header math-study-pair">
        {objectives.length > 0 && <MathTheoryPanel title="Objectif" accent="goal">
          <ul role="list">{objectives.map((text, index) => <li key={index}>{text}</li>)}</ul>
        </MathTheoryPanel>}
        {lesson.words.length > 0 && <MathTheoryPanel title="Mots" accent="words"><MathStudyWords lesson={lesson} /></MathTheoryPanel>}
      </div>}
      {shownSections.map(({ title, content }) => (
        <MathTheoryPanel key={title} title={title}>{content}</MathTheoryPanel>
      ))}
      {showSummary && warning && <MathTheoryPanel title="Attention !" accent="attention"><p>{warning}</p></MathTheoryPanel>}
      {showSummary && (summary || takeaway) && <MathTheoryPanel title="Je retiens" accent="summary">
        {summary ?? <p>{takeaway}</p>}
      </MathTheoryPanel>}
    </StudyTheorySheet>
  )
}
