import { WorksheetImage } from '@/components/WorksheetImage'
import { StudyTheorySheet } from '@/components/generator/StudyTheorySheet'
import salomeWithBooks from '@/math/media/comparison-livres-salome.webp'
import minhWithBooks from '@/math/media/comparison-livres-minh.webp'
import type { MathItem } from '@/math/types'
import { MathIllustratedSteps } from './math-illustrated-steps'
import { MathTheoryPanel as Panel } from './math-theory-panel'
import { MathStudyWords } from './math-study-words'
import './picture-worksheets.css'

type Lesson = NonNullable<MathItem['mathTheory']>
const examples = [
  { left: 2, right: 4, sign: '<', sentence: '2 est plus petit que 4.' },
  { left: 3, right: 3, sign: '=', sentence: '3 est égal à 3.' },
  { left: 5, right: 4, sign: '>', sentence: '5 est plus grand que 4.' },
]

function Apples({ count }: { count: number }) {
  return <span className="comparison-object-group" role="img" aria-label={`${count} pommes`}>
    {Array.from({ length: count }, (_, index) =>
      <img key={index} src="/lib/images/maths/addition/pomme.png" alt="" />)}
  </span>
}

export function ComparisonTheoryView({ lesson, page }: { lesson: Lesson; page?: 1 | 2 }) {
  const visual = !lesson.hideVisual
  return (
    <StudyTheorySheet className="picture-theory" data-math-model data-theory-page={page ?? 1} data-comparison-theory>
      {page !== 2 && <>
        <h2>{lesson.title}</h2>
        <div className="addition-theory-header">
          <Panel title="Objectif" accent="goal">{lesson.goal.split('\n').filter(Boolean).map((line, i) => <p key={i}>{line}</p>)}</Panel>
          <Panel title="Mots" accent="words"><MathStudyWords lesson={lesson} /></Panel>
        </div>
        <Panel title="Je découvre">
          <div className="comparison-discovery">
            {examples.map(({ left, right, sign, sentence }) => <figure key={sign}>
              {visual && <div className="comparison-objects"><Apples count={left} /><strong>{sign}</strong><Apples count={right} /></div>}
              <figcaption>{sentence}</figcaption>
            </figure>)}
          </div>
        </Panel>
        <Panel title="Je comprends">
          <p>Le côté ouvert du signe est tourné vers le plus grand nombre.</p>
          <p><strong>Quel symbole utiliser ?</strong></p>
          {lesson.steps.length > 0 && <ol className="picture-steps">{lesson.steps.map((step, i) => <li key={i}>{step}</li>)}</ol>}
          <div className="comparison-rule-cards" aria-label="Le signe vu dans les deux sens">
            <strong>2 &lt; 4</strong><strong>4 &gt; 2</strong>
          </div>
        </Panel>
      </>}
      {page !== 1 && <>
        <Panel title="J’utilise">
          <div className="comparison-in-use">
            <figure>
              {visual && <WorksheetImage src={salomeWithBooks} alt="Salomé, une jeune fille blonde, tient cinq livres." width={720} height={960} />}
              <figcaption>Salomé a <strong>5 livres</strong>.</figcaption>
            </figure>
            <figure>
              {visual && <WorksheetImage src={minhWithBooks} alt="Minh tient quatre livres." width={720} height={960} />}
              <figcaption>Minh a <strong>4 livres</strong>.</figcaption>
            </figure>
          </div>
          <p className="comparison-in-use-equation theory-mark-theme"><strong>{lesson.example}</strong></p>
        </Panel>
        <Panel title="Je retiens" accent="summary">
          <div className="comparison-memory">{examples.map(({ left, right, sign, sentence }) =>
            <figure key={sign}>
              <strong className="comparison-summary-expression">
                {left} <span className="comparison-mark">{sign}</span> {right}
              </strong>
              <figcaption>{sentence}</figcaption>
            </figure>)}</div>
        </Panel>
      </>}
    </StudyTheorySheet>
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
  const plain = lesson.stepNumbering !== 'circle'
  return <StudyTheorySheet className="picture-theory is-geometry-theory" data-math-model data-theory-page={page ?? 1} data-ruler-theory>
    {page !== 2 && <>
      <h2>{lesson.title}</h2>
      <div className="addition-theory-header math-study-pair">
        <Panel title="Objectif" accent="goal"><p>{lesson.goal}</p></Panel>
        <Panel title="Mots" accent="words"><MathStudyWords lesson={lesson} /></Panel>
      </div>
      <Panel title="Je découvre">
        {!lesson.hideVisual && (lesson.visualSrc ? <WorksheetImage src={lesson.visualSrc} alt={lesson.visualAlt} /> : <Ruler measure={5} />)}
        <p>{lesson.example}</p>
      </Panel>
    </>}
    {page !== 1 && <>
      <Panel title="Je comprends">
        <MathIllustratedSteps steps={lesson.steps} lessonKey={lesson.hideVisual ? undefined : 'regle-zero'} plain={plain} />
      </Panel>
      <Panel title="J’utilise">
        <p>La bande de papier commence au zéro. Son autre bout arrive au trait 6. Elle mesure <strong>6 cm</strong>.</p>
      </Panel>
      <Panel title="Attention !" accent="attention">
        <p>Le bord de la règle peut être avant le zéro. Place le premier point sur le trait du zéro.</p>
      </Panel>
      <Panel title="Je retiens" accent="summary">
        <p>Je pars de zéro. Je lis la longueur au deuxième point. J’écris cm après le nombre.</p>
      </Panel>
    </>}
  </StudyTheorySheet>
}
