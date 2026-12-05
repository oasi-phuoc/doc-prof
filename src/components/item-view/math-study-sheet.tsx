import type { ReactNode } from 'react'
import type { MathTheoryRole } from '@/math/theory-lessons'
import type { SubtractionTheoryExample } from '@/math/subtraction-theory'
import type { MathItem } from '@/math/types'
import { WorksheetImage } from '@/components/WorksheetImage'
import { MathIllustratedSteps } from './math-illustrated-steps'
import { MathTheoryPanel } from './math-theory-panel'
import { SubtractionColumn, SubtractionObjectRow } from './subtraction'
import './math-study-sheet.css'

type Lesson = NonNullable<MathItem['mathTheory']>

function wordRole(word: string, role: MathTheoryRole | undefined) {
  return /^[+−×÷=≈<>]$/u.test(word) ? 'operator' : role
}

function isCalculation(sentence: string) {
  const math = sentence.replace(/\b(?:CHF|cm|dm|mm|km|kg|mL|min|PGCD|PPCM)\b/gu, '')
  return /[=≈×÷<>]/u.test(math) && !/\p{L}{3,}/u.test(math)
}

export function MathStudySheet({ lesson, image, page, stepsKey, stepsOnSecondPage }: {
  lesson: Lesson
  image?: string
  page?: 1 | 2
  stepsKey?: string
  stepsOnSecondPage?: boolean
}) {
  const { guide, subtraction } = lesson
  const geometry = guide?.geometry
  const objectives = (geometry?.objectives ?? subtraction?.objectives ?? lesson.goal.split('\n')).filter(Boolean)
  const context = geometry?.context ?? subtraction?.context ?? (lesson.heading === lesson.title ? undefined : lesson.heading)
  const recall = geometry?.recall ?? subtraction?.recall
  const warning = subtraction?.warning ?? guide?.warning
  const takeaway = subtraction?.takeaway ?? guide?.takeaway
  const examples: readonly SubtractionTheoryExample[] = subtraction?.examples ?? geometry?.examples ?? []
  const reading = lesson.example.trim().split(/(?<=[.!?])\s+/u).filter(Boolean)
  const plain = lesson.stepNumbering === 'plain'
  const showImages = !lesson.hideVisual
  const wordRoles = new Map(lesson.words.map(([word, , role]) => [word, wordRole(word, role)]))
  const highlight = (text: string): ReactNode => subtraction ? text.split(/(\d+|−|□)/u).map((part, index) => {
    const role = wordRoles.get(part)
    return role ? <strong key={index} data-math-role={role}>{part}</strong> : part
  }) : text

  const objects = subtraction?.objects
  const objectStages = objects && !lesson.visualSrc ? [
    { group: { ...objects, removed: 0 }, text: `Au départ, il y en a ${objects.start}.` },
    { group: objects, text: lesson.topic === 'soustraction' && objects.start === 8
      ? 'Combien en a-t-on enlevés ?' : `On en enlève ${objects.removed}.` },
    { group: { ...objects, start: objects.start - objects.removed, removed: 0 }, text: `Il en reste ${objects.start - objects.removed}.` },
  ] : undefined
  const discovery = showImages && (
    image ? <WorksheetImage src={image} alt={lesson.visualAlt} />
      : subtraction?.objects ? <SubtractionObjectRow {...subtraction.objects} transparent />
        : subtraction?.column ? <SubtractionColumn numbers={subtraction.column} /> : null
  )
  const sections: { title: string; content: ReactNode }[] = []
  if (context || recall || discovery) sections.push({
    title: 'Je découvre',
    content: (
      <div className="math-study-discovery">
        {showImages && objectStages ? <div className="math-study-object-stages">
          {objectStages.map(({ group, text }) => <figure key={text}>
            <SubtractionObjectRow {...group} transparent />
            <figcaption>{text}</figcaption>
          </figure>)}
        </div> : discovery && <figure>{discovery}</figure>}
        {(context || recall) && <div className="math-study-context">
          {context && <p>{highlight(context)}</p>}
          {recall && <p>{recall}</p>}
        </div>}
      </div>
    ),
  })
  const discoveryCount = sections.length
  if (lesson.steps.length) sections.push({
    title: 'Je comprends',
    content: <MathIllustratedSteps
      steps={lesson.steps}
      lessonKey={showImages ? stepsKey : undefined}
      plain={plain}
      renderText={highlight}
    />,
  })
  const openingCount = stepsOnSecondPage ? discoveryCount : sections.length
  if (reading.length) sections.push({
    title: 'Je forme',
    content: reading.map((text, index) => (
      <p className={isCalculation(text) ? 'math-study-calculation' : undefined} key={index}>{highlight(text)}</p>
    )),
  })
  if (examples.length) sections.push({
    title: 'J’utilise',
    content: (
      <div className="addition-theory-examples math-study-examples">
        {examples.map((example) => (
          <div key={example.label}>
            <h4>{example.label}</h4>
            {showImages && example.objects && <SubtractionObjectRow {...example.objects} transparent />}
            {showImages && example.column && <SubtractionColumn numbers={example.column} />}
            <p>{example.text}</p>
            <p className="math-study-calculation">{example.calculation}</p>
          </div>
        ))}
      </div>
    ),
  })
  const shownSections = page === 1 ? sections.slice(0, openingCount) : page === 2 ? sections.slice(openingCount) : sections

  return (
    <article className={`addition-theory math-study-sheet${stepsKey ? ' is-geometry-theory' : ''}`} data-math-study-page={page}>
      <h2>{lesson.title}</h2>
      {page !== 2 && (objectives.length > 0 || lesson.words.length > 0) && <div className="addition-theory-header math-study-pair">
        {objectives.length > 0 && <MathTheoryPanel title="Objectif" accent="goal">
          <ul role="list">{objectives.map((text, index) => <li key={index}>{text}</li>)}</ul>
        </MathTheoryPanel>}
        {lesson.words.length > 0 && <MathTheoryPanel title="Mots" accent="words">
          <dl className="math-study-words">{lesson.words.map(([word, meaning, role, visual], index) => (
            <div key={index}>
              <dt data-math-role={wordRole(word, role)}>{word}</dt>
              <dd>{meaning}{showImages && visual && <WorksheetImage {...visual} />}</dd>
            </div>
          ))}</dl>
        </MathTheoryPanel>}
      </div>}
      {shownSections.map(({ title, content }, index) => (
        <MathTheoryPanel key={title} title={title} number={(page === 2 ? openingCount : 0) + index + 1} plain={plain}>{content}</MathTheoryPanel>
      ))}
      {page !== 1 && (warning || takeaway) && <div className="addition-theory-header math-study-pair">
        {warning && <MathTheoryPanel title="Attention !" accent="attention"><p>{warning}</p></MathTheoryPanel>}
        {takeaway && <MathTheoryPanel title="Je retiens" accent="summary"><p>{takeaway}</p></MathTheoryPanel>}
      </div>}
    </article>
  )
}
