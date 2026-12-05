import type { ReactNode } from 'react'
import { subtractionObjects, type SubtractionObjectGroup } from '@/math/subtraction-objects'
import type { SubtractionTheoryDetails } from '@/math/subtraction-theory'
import type { MathItem } from '@/math/types'
import './subtraction.css'

export function SubtractionObjectRow({ object, start, removed }: SubtractionObjectGroup) {
  const { src, singular, plural } = subtractionObjects[object]
  const label = `${start} ${start === 1 ? singular : plural} au départ, ${removed} à enlever.`
  return (
    <span className="subtraction-object-row" role="img" aria-label={label}>
      {Array.from({ length: start }, (_, index) => (
        <span key={index} className={index >= start - removed ? 'is-removed' : undefined}>
          <img src={src} alt="" />
        </span>
      ))}
    </span>
  )
}

function SubtractionColumn({ numbers }: { numbers: readonly [number, number] }) {
  const [start, removed] = numbers
  const units = start % 10
  const tens = Math.floor(start / 10)
  const exchange = units < removed % 10
  const difference = start - removed
  return (
    <table className="subtraction-column" aria-label={`Soustraction posée de ${removed} à ${start}`}>
      <thead><tr><td /><th scope="col" aria-label="Dizaines">D</th><th scope="col" aria-label="Unités">U</th></tr></thead>
      <tbody>
        {exchange && <tr className="subtraction-exchange" aria-label="Après échange">
          <td /><td>{tens - 1}</td><td>{units + 10}</td>
        </tr>}
        <tr data-subtraction-role="given"><td /><td>{exchange ? <s>{tens}</s> : tens}</td><td>{exchange ? <s>{units}</s> : units}</td></tr>
        <tr data-subtraction-role="step"><td data-subtraction-role="operator">−</td><td>{Math.floor(removed / 10)}</td><td>{removed % 10}</td></tr>
        <tr className="subtraction-column-result" data-subtraction-role="result"><td /><td>{Math.floor(difference / 10)}</td><td>{difference % 10}</td></tr>
      </tbody>
    </table>
  )
}

function SubtractionNumberedList({ lines }: { lines: readonly ReactNode[] }) {
  return (
    <ol role="list" className="subtraction-steps">
      {lines.map((line, index) => (
        <li key={index}>
          <span className="subtraction-step-number" aria-hidden="true">{index + 1}.</span>
          <span>{line}</span>
        </li>
      ))}
    </ol>
  )
}

export function SubtractionTheoryView({ lesson, details }: {
  lesson: NonNullable<MathItem['mathTheory']>
  details: SubtractionTheoryDetails
}) {
  const wordRoles = new Map(lesson.words.map(([word, , role]) => [word, word === '−' ? 'operator' : role]))
  const highlight = (text: string) => text.split(/(\d+|−|□)/u).map((part, index) => {
    const role = wordRoles.get(part)
    return role ? <strong key={index} data-subtraction-role={role}>{part}</strong> : part
  })

  return (
    <article className="subtraction-theory">
      <header className="subtraction-theory-title">
        <span className="subtraction-theory-index">Théorie {details.numeral}</span>
        <h2>{lesson.title}</h2>
      </header>
      <div className="subtraction-theory-pair">
        <section className="subtraction-frame subtraction-objectives">
          <h3>Objectifs</h3>
          <SubtractionNumberedList lines={details.objectives} />
        </section>
        <section className="subtraction-frame subtraction-words">
          <h3>Mots</h3>
          <dl>{lesson.words.map(([word, definition]) => (
            <div key={word}>
              <dt data-subtraction-role={wordRoles.get(word)}>
                {/^[0-9]+$/.test(word) ? <span className="subtraction-word-number">{word}</span> : word}
              </dt>
              <dd>{definition}</dd>
            </div>
          ))}</dl>
        </section>
      </div>
      <section className="subtraction-frame">
        <h3>Je me souviens</h3>
        <p>{details.recall}</p>
      </section>
      <section className="subtraction-frame subtraction-discovery">
        <h3>Je découvre</h3>
        <p>{highlight(details.context)}</p>
        {details.objects && <SubtractionObjectRow {...details.objects} />}
        <p><strong>{lesson.goal}</strong></p>
        <p className="subtraction-calculation subtraction-main-calculation">{highlight(lesson.example)}</p>
        <SubtractionNumberedList lines={lesson.steps.map(highlight)} />
      </section>
      <section className="subtraction-frame">
        <h3>J’utilise</h3>
        <div className="subtraction-theory-pair">
          {details.examples.map(example => <div className="subtraction-example" key={example.label}>
            <h4>{example.label}</h4>
            {example.objects && <SubtractionObjectRow {...example.objects} />}
            {example.column && <SubtractionColumn numbers={example.column} />}
            <p>{example.text}</p>
            <p className="subtraction-calculation">{example.calculation}</p>
          </div>)}
        </div>
      </section>
      <section className="subtraction-frame subtraction-attention">
        <h3>Attention !</h3>
        <p>{details.warning}</p>
      </section>
      <section className="subtraction-frame subtraction-takeaway">
        <h3>Je retiens</h3>
        <p>{details.takeaway}</p>
      </section>
    </article>
  )
}
