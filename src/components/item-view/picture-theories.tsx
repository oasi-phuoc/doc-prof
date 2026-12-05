import { WorksheetImage } from '@/components/WorksheetImage'
import { COMPARISON_ASSETS } from '@/math/comparison'
import type { MathItem } from '@/math/types'
import { MathIllustratedSteps } from './math-illustrated-steps'
import { MathTheoryPanel as Panel } from './math-theory-panel'
import './picture-worksheets.css'

type Lesson = NonNullable<MathItem['mathTheory']>
const examples = [
  { left: 2, right: 4, sign: '<', sentence: '2 est plus petit que 4.' },
  { left: 3, right: 3, sign: '=', sentence: '3 est égal à 3.' },
  { left: 5, right: 4, sign: '>', sentence: '5 est plus grand que 4.' },
]

function Objects({ count, object }: { count: number; object: 'pomme' | 'cahier' }) {
  return <span className="comparison-object-group" role="img" aria-label={`${count} ${object}${count === 1 ? '' : 's'}`}>
    {Array.from({ length: count }, (_, index) =>
      <img key={index} src={`/lib/images/maths/addition/${object}.png`} alt="" />)}
  </span>
}

export function ComparisonTheoryView({ lesson }: { lesson: Lesson }) {
  const visual = !lesson.hideVisual
  const numbered = lesson.stepNumbering === 'plain'
  return (
    <article className="addition-theory picture-theory" data-theory-page="1" data-comparison-theory>
      <h2>{lesson.title}</h2>
      <div className="addition-theory-header">
        <Panel title="Objectif" accent="goal">{lesson.goal.split('\n').filter(Boolean).map((line, i) => <p key={i}>{line}</p>)}</Panel>
        <Panel title="Mots" accent="words"><dl className="addition-theory-key">
          {lesson.words.map(([word, definition, , image]) => <div key={word}><dt>{word}</dt><dd>{definition}{image && <WorksheetImage {...image} />}</dd></div>)}
        </dl></Panel>
      </div>
      <Panel title="Je découvre" number={1} plain={numbered}>
        <div className="comparison-discovery">
          {examples.map(({ left, right, sign, sentence }) => <figure key={sign}>
            {visual && <div className="comparison-objects"><Objects count={left} object="pomme" /><strong>{sign}</strong><Objects count={right} object="pomme" /></div>}
            <figcaption>{sentence}</figcaption>
          </figure>)}
        </div>
      </Panel>
      <Panel title="Je comprends" number={2} plain={numbered}>
        {lesson.steps.length > 0 && <ol className="picture-steps">{lesson.steps.map((step, i) => <li key={i}>{step}</li>)}</ol>}
        <p>Le côté ouvert du signe est tourné vers le plus grand nombre.</p>
        {visual && <div className="comparison-memory" aria-label="Le signe vu dans les deux sens"><strong>2 &lt; 4</strong><strong>4 &gt; 2</strong></div>}
      </Panel>
      <Panel title="J’utilise" number={3} plain={numbered}>
        <div className="comparison-in-use">
          {visual && <WorksheetImage src={lesson.visualSrc || COMPARISON_ASSETS + 'cahiers.webp'} alt={lesson.visualAlt} />}
          <div><p>Salomé a 5 cahiers. Minh a 4 cahiers.</p>
            {visual && <div className="comparison-objects"><Objects count={5} object="cahier" /><strong>&gt;</strong><Objects count={4} object="cahier" /></div>}
            {lesson.example && <p><strong>{lesson.example}</strong></p>}
          </div>
        </div>
      </Panel>
      <Panel title="Je retiens" number={4} accent="summary" plain={numbered}>
        <div className="comparison-memory">{examples.map(({ sign, sentence }) =>
          <p key={sign}>{visual && <strong className="comparison-mark">{sign}</strong>}{sentence}</p>)}</div>
      </Panel>
    </article>
  )
}

function Ruler({ measure }: { measure: number }) {
  const scale = 24
  return <svg className="picture-ruler" viewBox="0 0 225 73" role="img" aria-label={`Segment de ${measure} centimètres. Le premier point est au zéro.`}>
    <rect x="7" y="30" width="207" height="34" rx="2" fill="#fff7df" stroke="#40382b" />
    <line x1="15" x2={15 + scale * measure} y1="18" y2="18" stroke="#20598a" strokeWidth="2" />
    {[0, measure].map((n) => <g key={n}><circle cx={15 + scale * n} cy="18" r="2.6" fill="#20598a" />
      <line x1={15 + scale * n} x2={15 + scale * n} y1="21" y2="30" stroke="#20598a" strokeDasharray="2 1" /></g>)}
    {Array.from({ length: 81 }, (_, mm) => {
      const x = 15 + scale * mm / 10
      return <g key={mm}><line x1={x} x2={x} y1="30" y2={mm % 10 === 0 ? 43 : mm % 5 === 0 ? 39 : 35} stroke="#25242a" strokeWidth=".7" />
        {mm % 10 === 0 && <text x={x} y="54" textAnchor="middle" fontSize="8">{mm / 10}</text>}</g>
    })}
  </svg>
}

export function RulerTheoryView({ lesson, page }: { lesson: Lesson; page?: 1 | 2 }) {
  const plain = lesson.stepNumbering === 'plain'
  return <article className="addition-theory picture-theory is-geometry-theory" data-theory-page={page ?? 1} data-ruler-theory>
    <h2>{lesson.title}</h2>
    {page !== 2 && <>
      <div className="addition-theory-header math-study-pair">
        <Panel title="Objectif" accent="goal"><p>{lesson.goal}</p></Panel>
        <Panel title="Mots" accent="words"><dl className="math-study-words">
          {lesson.words.map(([word, text, , image]) => <div key={word}>
            <dt>{word}</dt><dd>{text}{!lesson.hideVisual && image && <WorksheetImage {...image} />}</dd>
          </div>)}
        </dl></Panel>
      </div>
      <Panel title="Je découvre" number={1} plain={plain}>
        {!lesson.hideVisual && (lesson.visualSrc ? <WorksheetImage src={lesson.visualSrc} alt={lesson.visualAlt} /> : <Ruler measure={5} />)}
        <p>{lesson.example}</p>
      </Panel>
    </>}
    {page !== 1 && <>
      <Panel title="Je mesure" number={2} plain={plain}>
        <MathIllustratedSteps steps={lesson.steps} lessonKey={lesson.hideVisual ? undefined : 'regle-zero'} plain={plain} />
      </Panel>
      <div className="addition-theory-header">
        <Panel title="Attention !" accent="attention">
          <p>Le bord de la règle peut être avant le zéro. Place le premier point sur le trait du zéro.</p>
        </Panel>
        <Panel title="Je retiens" accent="summary">
          <p>Je pars de zéro. Je lis la longueur au deuxième point. J’écris cm après le nombre.</p>
        </Panel>
      </div>
    </>}
  </article>
}
