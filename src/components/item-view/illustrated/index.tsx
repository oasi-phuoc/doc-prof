import type { MathItem } from '@/math/types'
import { oneIllustratedPage, type IllustratedLesson } from '@/math/illustrated-theory'
import { WorksheetImage } from '@/components/WorksheetImage'
import { FrenchNumberListening, FrenchNumberTable } from '../number-reading'
import { PositionTheoryTable } from '../reperage-practice'
import { ReadingChartView } from '../reading-chart'
import { clue } from './clues'
import { numbers } from './numbers'
import { coordinates } from './coordinates'
import { figures } from './figures'
import { space } from './space'
import './theory.css'

type Lesson = NonNullable<MathItem['mathTheory']>
type Props = { lesson: Lesson; content: IllustratedLesson; page?: 1 | 2 | 3 }

function math(text: string) {
  // Keep the reading order of fractions and the existing emphasis marks.
  return text
    .replaceAll('/n', '\n')
    .split(/(\{c\}.*?\{\/c\}|(?:\d+|x|□)\/\d+)/gu)
    .map((s, i) => {
      if (i % 2 === 0) return s
      if (s.startsWith('{c}')) return <strong key={i}>{math(s.slice(3, -4))}</strong>
      const [a, b] = s.split('/')
      return (
        <span key={i} className="im-fraction" aria-label={a + ' sur ' + b}>
          <span>{a}</span>
          <span>{b}</span>
        </span>
      )
    })
}

function Products() {
  const cells = Array.from({ length: 13 }, (_, i) => i)
  return (
    <table className="im-products" aria-label="Tables de multiplication de 1 à 12">
      <tbody>
        {cells.map((i) => (
          <tr key={i}>
            {cells.map((j) =>
              i && j ? (
                <td
                  key={j}
                  data-axis={i === 7 || j === 8 || undefined}
                  data-product={(i === 7 && j === 8) || undefined}
                >
                  {i * j}
                </td>
              ) : (
                <th key={j} scope={i ? 'row' : 'col'}>
                  {i || j || '×'}
                </th>
              ),
            )}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function Diagram({ lesson, content }: Props) {
  const { diagram: kind, value = '' } = content
  if (lesson.visualSrc && !lesson.hideVisual)
    return <WorksheetImage className="im-picture" src={lesson.visualSrc} alt={lesson.visualAlt} />
  if (kind === 'francais')
    return (
      <>
        <FrenchNumberTable />
        <FrenchNumberListening />
      </>
    )
  if (kind === 'products') return <Products />
  if (lesson.hideVisual) return null
  if (kind === 'birds')
    return (
      <WorksheetImage
        className="im-picture"
        src="/lib/images/maths/reperage/positions/decouverte.webp"
        alt={lesson.visualAlt}
      />
    )
  if (lesson.chart)
    return (
      <div className="im-chart">
        <ReadingChartView chart={lesson.chart} show={!!lesson.showChartSolution} />
      </div>
    )
  if (kind === 'flow')
    return (
      <div className="im-flow">
        {value.split('|').map((part, i) => {
          const [name, calc] = part.split('~')
          return (
            <div key={i}>
              <span>{name}</span>
              <b>{math(calc)}</b>
            </div>
          )
        })}
      </div>
    )
  if (kind === 'balance')
    return (
      <div className="im-balance">
        {value.split(';').map((eq, i) => {
          const [l, r] = eq.split('=')
          return (
            <div key={i}>
              <span>{math(l)}</span>
              <b>=</b>
              <span>{math(r)}</span>
            </div>
          )
        })}
      </div>
    )
  const drawing =
    kind === 'scale'
      ? clue('balance', '')
      : (numbers(kind, value) ?? coordinates(kind, value) ?? figures(kind, value) ?? space(kind, value))
  return (
    <svg className="im-drawing" viewBox="0 0 600 210" role="img" aria-label={content.explanation}>
      {drawing}
    </svg>
  )
}

function Reference({ lesson, page }: Props) {
  return lesson.studyExplanationTables?.map(
    (table, i) =>
      page === i + 1 && (
        <div className="im-reference" key={i}>
          <p>{math(table.introduction)}</p>
          <table>
            {table.widths && (
              <colgroup>
                {table.widths.map((width, j) => (
                  <col key={j} style={{ width: width + '%' }} />
                ))}
              </colgroup>
            )}
            <thead>
              <tr>
                {table.headers.map((name, j) => (
                  <th key={j} scope="col">
                    {math(name)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((row, j) => (
                <tr key={j}>
                  {row.map((cell, k) => (
                    <td key={k}>{math(cell)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ),
  )
}

function Steps({ lesson }: { lesson: Lesson }) {
  const properties = lesson.illustration?.startsWith('propriete-')
  return (
    lesson.steps.length > 0 && (
      <div>
        <h3>{properties ? 'Les propriétés de la figure' : 'Comment faire ?'}</h3>
        <ol data-plain={lesson.stepNumbering === 'plain' || undefined}>
          {lesson.steps.map((step, i) => (
            <li key={i}>{math(step)}</li>
          ))}
        </ol>
      </div>
    )
  )
}

function Hint({ diagram, value = '', text }: NonNullable<IllustratedLesson['help']>) {
  return (
    <aside className="im-hint">
      {diagram === 'steps' ? (
        <ol>
          {value.split('|').map((item, i) => (
            <li key={i}>{math(item)}</li>
          ))}
        </ol>
      ) : (
        <svg viewBox="0 0 600 210" role="img" aria-label={text}>
          {clue(diagram, value)}
        </svg>
      )}
      <p>{math(text)}</p>
    </aside>
  )
}

function Method({ lesson, content }: Props) {
  const properties = lesson.illustration?.startsWith('propriete-')
  const details = lesson.subtraction ?? lesson.guide
  const examples = properties ? undefined : (lesson.subtraction ?? lesson.guide?.geometry)?.examples
  const takeaway = lesson.studyTakeaway ?? details?.takeaway
  return (
    <>
      {content.diagram !== 'birds' && <Steps lesson={lesson} />}
      {!!examples?.length && (
        <div className="im-cases">
          {examples.map(({ label, text, calculation }, i) => (
            <div key={i}>
              <b>{math(label)}</b>
              <div>
                {math(text)} <strong>{math(calculation)}</strong>
              </div>
            </div>
          ))}
        </div>
      )}
      {lesson.studyPractice?.items.map(({ prompt, explanation, answer }, i) => (
        <p key={i}>
          {math(prompt)} {math(explanation ?? '')} <strong>{math(answer ?? '')}</strong>
        </p>
      ))}
      {details?.warning && (
        <p className="im-tip">
          <b>Attention</b> {math(details.warning)}
        </p>
      )}
      {takeaway && !properties && takeaway !== lesson.goal && <p className="im-key">{math(takeaway)}</p>}
      <div className="im-quiz">
        <h3>À toi de jouer</h3>
        <p>{math(content.question)}</p>
        {content.help && !lesson.hideVisual && <Hint {...content.help} />}
        <div>
          <b>Vérifie ta réponse</b> {math(content.solution)}
        </div>
      </div>
    </>
  )
}

export function IllustratedTheory({ lesson, content, page = 1 }: Props) {
  const { diagram } = content
  const single = oneIllustratedPage(lesson)
  const birds = diagram === 'birds'
  const tables = lesson.studyExplanationTables?.length ?? 0
  const vocabulary = content.words ?? lesson.words
  const moveWords = diagram === 'chart' || tables > 0
  const dense = page === 1 ? single || tables > 0 : tables > 0 || birds || lesson.steps.length > 4
  const compact =
    page === 1 &&
    (vocabulary.length >= 2 || diagram === 'chart' || lesson.example.length > 80 || !!lesson.guide?.geometry)
  const words = !!vocabulary.length && !birds && (
    <div className="im-words">
      <h3>Les mots utiles</h3>
      <dl>
        {vocabulary.map(([term, meaning], i) => (
          <div key={i}>
            <dt>{math(term)}</dt>
            <dd>{math(meaning)}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
  return (
    <section
      className="illustrated-math"
      data-density={dense ? 'dense' : compact ? 'compact' : undefined}
      data-diagram={diagram}
      data-side={page}
      data-key={lesson.illustratedKey}
    >
      <header>
        <span>{page === 1 ? 'Je découvre' : 'Je mets en pratique'}</span>
        <h2>{content.title ?? lesson.title}</h2>
      </header>
      {page === 1 && (
        <>
          {lesson.goal && !lesson.illustration?.startsWith('propriete-') && (
            <p className="im-goal">{math(lesson.goal)}</p>
          )}
          <Diagram lesson={lesson} content={content} />
          <p className="im-explain">{math(content.explanation)}</p>
          {lesson.example && <div className="im-example">{math(lesson.example)}</div>}
          {!moveWords && words}
          {birds && <Steps lesson={lesson} />}
        </>
      )}
      {page === 2 && birds && <PositionTheoryTable showImages={!lesson.hideVisual} />}
      {page === 2 && moveWords && words}
      <Reference lesson={lesson} content={content} page={page} />
      {(page === 2 || single) && <Method lesson={lesson} content={content} />}
    </section>
  )
}
