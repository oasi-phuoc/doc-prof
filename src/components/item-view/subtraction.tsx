import { subtractionObjects, type SubtractionObjectGroup } from '@/math/subtraction-objects'
import type { SubtractionTheoryDetails } from '@/math/subtraction-theory'
import type { MathItem } from '@/math/types'
import { MathStudyNumberedList, MathStudyWords, mathStudyWordRole } from './math-study-sheet'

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
        <tr data-math-role="given"><td /><td>{exchange ? <s>{tens}</s> : tens}</td><td>{exchange ? <s>{units}</s> : units}</td></tr>
        <tr data-math-role="step"><td data-math-role="operator">−</td><td>{Math.floor(removed / 10)}</td><td>{removed % 10}</td></tr>
        <tr className="subtraction-column-result" data-math-role="result"><td /><td>{Math.floor(difference / 10)}</td><td>{difference % 10}</td></tr>
      </tbody>
    </table>
  )
}

export function SubtractionTheoryView({ lesson, details }: {
  lesson: NonNullable<MathItem['mathTheory']>
  details: SubtractionTheoryDetails
}) {
  const wordRoles = new Map(lesson.words.map(([word, , role]) => [word, mathStudyWordRole(word, role)]))
  const highlight = (text: string) => text.split(/(\d+|−|□)/u).map((part, index) => {
    const role = wordRoles.get(part)
    return role ? <strong key={index} data-math-role={role}>{part}</strong> : part
  })

  return (
    <article className="math-study-sheet">
      <header className="math-study-sheet-title">
        <span className="math-study-sheet-index">Théorie {details.numeral}</span>
        <h2>{lesson.title}</h2>
      </header>
      <div className="math-study-sheet-pair">
        <section className="math-study-frame math-study-objectives">
          <h3>Objectifs</h3>
          <MathStudyNumberedList lines={details.objectives} />
        </section>
        <MathStudyWords words={lesson.words} />
      </div>
      <section className="math-study-frame">
        <h3>Je me souviens</h3>
        <p>{details.recall}</p>
      </section>
      <section className="math-study-frame math-study-discovery">
        <h3>Je découvre</h3>
        <p>{highlight(details.context)}</p>
        {details.objects && <SubtractionObjectRow {...details.objects} />}
        <p><strong>{lesson.goal}</strong></p>
        <p className="math-study-calculation math-study-main-calculation">{highlight(lesson.example)}</p>
        <MathStudyNumberedList lines={lesson.steps.map(highlight)} />
      </section>
      <section className="math-study-frame">
        <h3>J’utilise</h3>
        <div className="math-study-sheet-pair">
          {details.examples.map(example => <div className="subtraction-example" key={example.label}>
            <h4>{example.label}</h4>
            {example.objects && <SubtractionObjectRow {...example.objects} />}
            {example.column && <SubtractionColumn numbers={example.column} />}
            <p>{example.text}</p>
            <p className="math-study-calculation">{example.calculation}</p>
          </div>)}
        </div>
      </section>
      <section className="math-study-frame math-study-attention">
        <h3>Attention !</h3>
        <p>{details.warning}</p>
      </section>
      <section className="math-study-frame math-study-takeaway">
        <h3>Je retiens</h3>
        <p>{details.takeaway}</p>
      </section>
    </article>
  )
}
