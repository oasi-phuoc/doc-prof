import type { ReactNode } from 'react'
import type { MathTheoryGuideDetails, MathTheoryLesson, MathTheoryRole } from '@/math/theory-lessons'
import { WorksheetImage } from '@/components/WorksheetImage'
import { GeometryFigure } from '@/components/math/GeometryFigure'
import './math-study-sheet.css'

export function mathStudyWordRole(word: string, role: MathTheoryRole | undefined) {
  return /^[+−×÷=≈<>]$/u.test(word) ? 'operator' : role
}

export function MathStudyNumberedList({ lines }: { lines: readonly ReactNode[] }) {
  if (!lines.length) return null
  return (
    <ol role="list" className="math-study-steps">
      {lines.map((line, index) => (
        <li key={index}>
          <span className="math-study-step-number" aria-hidden="true">{index + 1}.</span>
          <span>{line}</span>
        </li>
      ))}
    </ol>
  )
}

export function MathStudyWords({ words }: { words: MathTheoryLesson['words'] }) {
  if (!words.length) return null
  return (
    <section className="math-study-frame math-study-words">
      <h3>Mots</h3>
      <dl>{words.map(([word, definition, role, visual], index) => (
        <div key={index}>
          <dt data-math-role={mathStudyWordRole(word, role)}>
            {/^[−-]?\d+(?:[,.\/]\d+)?$/u.test(word) ? <span className="math-study-word-number">{word}</span> : word}
          </dt>
          <dd>{definition}{visual && <WorksheetImage {...visual} />}</dd>
        </div>
      ))}</dl>
    </section>
  )
}

function isCalculation(sentence: string) {
  const math = sentence.replace(/\b(?:CHF|cm|dm|mm|km|kg|mL|min|PGCD|PPCM)\b/gu, '')
  return /[=≈×÷<>]/u.test(math) && !/\p{L}{3,}/u.test(math)
}

export function MathStudySheet({ lesson, guide, image }: {
  lesson: MathTheoryLesson
  guide: MathTheoryGuideDetails
  image: string | undefined
}) {
  const example = lesson.example.trim().split(/(?<=[.!?])\s+/u).filter(Boolean)
  const geometry = guide.geometry
  const objectives = geometry?.objectives ?? (lesson.goal ? [lesson.goal] : [])
  const figure = image
    ? <img src={image} alt={lesson.visualAlt} />
    : !lesson.hideVisual && lesson.guideFigure
      ? <GeometryFigure {...lesson.guideFigure} />
      : null
  return (
    <article className={geometry ? 'math-study-sheet is-guided is-geometry' : 'math-study-sheet is-guided'}>
      <header className="math-study-sheet-title">
        <span className="math-study-sheet-index">
          Théorie {guide.numeral}{guide.page && ` · ${guide.page.number}/${guide.page.total}`}
        </span>
        <h2>{lesson.title}</h2>
      </header>
      <div className="math-study-sheet-pair">
        {objectives.some((line) => line.trim()) && <section className="math-study-frame math-study-objectives">
          <h3>Objectifs</h3>
          <MathStudyNumberedList lines={objectives.filter((line) => line.trim())} />
        </section>}
        <MathStudyWords words={lesson.words} />
      </div>
      {geometry?.recall && <section className="math-study-frame">
        <h3>Je me souviens</h3>
        <p>{geometry.recall}</p>
      </section>}
      <section className="math-study-frame math-study-discovery">
        <h3>Je découvre</h3>
        {geometry ? <p>{geometry.context}</p>
          : lesson.heading && lesson.heading !== lesson.title && <p><strong>{lesson.heading}</strong></p>}
        {example.map((sentence, index) => (
          <p key={index} className={isCalculation(sentence) ? 'math-study-calculation math-study-main-calculation' : undefined}>
            {sentence}
          </p>
        ))}
        <div className={geometry && image ? 'math-study-method has-geometry-image' : 'math-study-method'}>
          {figure && <figure className="math-study-visual" aria-label={image ? undefined : lesson.visualAlt}>{figure}</figure>}
          <MathStudyNumberedList lines={lesson.steps} />
        </div>
      </section>
      {geometry && <section className="math-study-frame">
        <h3>J’utilise</h3>
        <div className="math-study-sheet-pair">
          {geometry.examples.map(({ label, text, calculation }, index) => (
            <div className="math-study-example" key={index}>
              <h4>{label}</h4>
              <p>{text}</p>
              <p className="math-study-calculation">{calculation}</p>
            </div>
          ))}
        </div>
      </section>}
      <section className="math-study-frame math-study-attention">
        <h3>Attention !</h3>
        <p>{guide.warning}</p>
      </section>
      <section className="math-study-frame math-study-takeaway">
        <h3>Je retiens</h3>
        <p>{guide.takeaway}</p>
      </section>
    </article>
  )
}
