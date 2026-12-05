import type { ReactNode } from 'react'
import { ADDITION_THEORY } from '@/math/theory-lessons'
import type { MathItem } from '@/math/types'
import { WorksheetImage } from '@/components/WorksheetImage'
import { AdditionCount, AdditionGroups, AdditionScene } from './addition-theory-visuals'
import './addition-theory.css'

type Lesson = NonNullable<MathItem['mathTheory']>
type Sheet = NonNullable<Lesson['additionSheet']>
type Accent = 'goal' | 'words' | 'attention' | 'summary'

const wordMarkers = {
  introduction: ['2', '+', '3'],
  decomposition: ['20', '4', '24'],
  trou: ['2', '□', '5'],
  colonne: ['2', '7', '42'],
} as const

const memoryMap = {
  introduction: ['2 groupes', 'Le signe +', 'Le total'],
  decomposition: ['Les dizaines', 'Les unités', 'Le total'],
  trou: ['Le total', 'Le nombre connu', 'La case vide'],
  colonne: ['Les unités', 'Les dizaines', 'La retenue'],
} as const

function Panel({ title, number, accent, plain, children }: {
  title: string
  number?: number
  accent?: Accent
  plain?: boolean
  children: ReactNode
}) {
  return (
    <section className={`addition-theory-step${accent ? ` is-${accent}` : ''}`}>
      <h3>
        {number && <span className={`addition-theory-number${plain ? ' is-plain' : ''}`}>{number}{plain ? '.' : ''}</span>}
        {title}
      </h3>
      <div className="addition-theory-frame">{children}</div>
    </section>
  )
}

function Formula({ text }: { text: string }) {
  const isFormula = /^[0-9+=□−→\s]+$/u.test(text)
  if (!isFormula) return text
  const equals = text.lastIndexOf('=')
  return (
    <span className="addition-theory-equation">
      {Array.from(text.matchAll(/\d+|[+□]|[^\d+□]+/gu), ({ 0: part, index }) => {
        const role = part === '+' || part === '□' ? 'operation'
          : /^\d+$/u.test(part) ? equals >= 0 && index > equals ? 'result' : 'given' : undefined
        return <span key={index} className={role && `addition-theory-expression-${role}`}>{part}</span>
      })}
    </span>
  )
}

function ColumnAddition({ left, right }: { left: number; right: number }) {
  const units = left % 10 + right % 10
  const total = left + right
  return (
    <table className="addition-theory-columns" aria-label={`${left} plus ${right} en colonnes`}>
      <thead>
        <tr><td /><th scope="col">Dizaines</th><th scope="col">Unités</th></tr>
      </thead>
      <tbody>
        {units >= 10 && <tr className="addition-theory-carry"><td /><td><span aria-label="Retenue 1">1</span></td><td /></tr>}
        <tr><td /><td>{Math.floor(left / 10) || ''}</td><td>{left % 10}</td></tr>
        <tr><td>+</td><td>{Math.floor(right / 10) || ''}</td><td>{right % 10}</td></tr>
        <tr className="addition-theory-total"><td /><td>{Math.floor(total / 10) || ''}</td><td>{total % 10}</td></tr>
      </tbody>
    </table>
  )
}

function PlaceValue() {
  return (
    <table className="addition-theory-columns addition-theory-place-value" aria-label="Décomposer 24 et 13">
      <thead><tr><th scope="col">Nombre</th><th scope="col">Dizaines</th><th scope="col">Unités</th></tr></thead>
      <tbody>
        <tr><th scope="row">24</th><td>20</td><td>4</td></tr>
        <tr><th scope="row">13</th><td>10</td><td>3</td></tr>
      </tbody>
    </table>
  )
}

function IllustratedCalculations({ steps, showImages }: { steps: string[]; showImages: boolean }) {
  return (
    <>
      <ul role="list" className="addition-theory-illustrated-calculations">
        {steps.map((step, index) => {
          const parts = /^(\d) \+ (\d) = [1-5]$/u.exec(step)
          return (
            <li key={index}>
              {parts && showImages && <AdditionGroups object="apple" left={Number(parts[1])} right={Number(parts[2])} />}
              <Formula text={step} />
            </li>
          )
        })}
      </ul>
      <p>On lit <strong>+</strong> « plus ». On lit <strong>=</strong> « égale ».</p>
    </>
  )
}

export function AdditionTheoryView({ lesson, sheet }: { lesson: Lesson; sheet: Sheet }) {
  const { label, content } = ADDITION_THEORY[sheet.lesson]
  const { scene } = content
  const goals = lesson.goal.split('\n').filter(Boolean)
  const plain = lesson.stepNumbering === 'plain'
  const customVisual = !lesson.hideVisual && lesson.visualSrc
    ? <WorksheetImage src={lesson.visualSrc} alt={lesson.visualAlt} />
    : undefined
  const { example } = lesson

  return (
    <article className="addition-theory" data-addition-theory={sheet.lesson} data-theory-page={sheet.page}>
      <p className="addition-theory-kicker">{label} · {sheet.lesson === 'introduction' && 'Fiche A1 · '}Page {sheet.page}/2</p>
      {sheet.page === 1 ? (
        <>
          <h2>{lesson.title}</h2>
          {lesson.heading && lesson.heading !== lesson.title && <p><strong>{lesson.heading}</strong></p>}
          <div className="addition-theory-header">
            {goals.length > 0 && <Panel title="Objectif" accent="goal">
              <p><strong>Tu apprends à</strong></p>
              <ul role="list">
                {goals.map((goal, index) => <li key={index}>{goal}</li>)}
              </ul>
            </Panel>}
            <Panel title="Mots" accent="words">
              <dl className="addition-theory-key">
                {content.legend.map((name, index) => (
                  <div key={name}>
                    <dt className={`addition-theory-key-${index}`}>{wordMarkers[sheet.lesson][index]}</dt>
                    <dd>{name}</dd>
                  </div>
                ))}
              </dl>
            </Panel>
          </div>
          <Panel title="Je me souviens" number={1} plain={plain}>
            <div className="addition-theory-reminder">
              <p>{content.reminder}</p>
              {!lesson.hideVisual && (
                sheet.lesson === 'introduction' ? <AdditionCount count={5} numbered />
                  : <AdditionCount count={sheet.lesson === 'trou' ? 5 : 10} />
              )}
            </div>
          </Panel>
          <Panel title="Je découvre" number={2} plain={plain}>
            {sheet.lesson === 'introduction' && <p className="addition-theory-observe">Regarde les nombres et le signe +.</p>}
            <div className={`addition-theory-discovery${lesson.hideVisual ? ' has-no-image' : ''}`}>
              {!lesson.hideVisual && <figure className="addition-theory-scene">
                {customVisual || <AdditionScene object={scene.object} left={scene.left} right={scene.right} />}
              </figure>}
              <div className="addition-theory-dialogue">
                {scene.lines.map(({ speaker, text }, index) => (
                  <p key={index} className={`is-${speaker === 'Léa' ? 'lea' : 'karim'}`}>
                    <strong>{speaker}</strong> <Formula text={text} />
                  </p>
                ))}
              </div>
            </div>
          </Panel>
          <Panel title="Je comprends" number={3} plain={plain}>
            {lesson.words.length > 0 && <dl className="addition-theory-definitions">
              {lesson.words.map(([term, meaning, , visual], index) => (
                <div key={index}>
                  <dt>{term}</dt>
                  <dd>{meaning}{visual && <WorksheetImage {...visual} />}</dd>
                </div>
              ))}
            </dl>}
            <p><strong>{content.rule}</strong></p>
            <div className="addition-theory-rule-visual">
              {sheet.lesson === 'introduction' && !lesson.hideVisual && <AdditionGroups object="apple" left={2} right={1} joined />}
              {sheet.lesson === 'decomposition' && !lesson.hideVisual && <PlaceValue />}
              {sheet.lesson === 'colonne' && !lesson.hideVisual && <ColumnAddition left={4} right={3} />}
              {sheet.lesson === 'trou' && !lesson.hideVisual && <AdditionGroups object="cup" left={2} right={3} />}
              {example && <p><Formula text={example} /></p>}
            </div>
          </Panel>
        </>
      ) : (
        <>
          {lesson.heading && <p><strong>{lesson.heading}</strong></p>}
          <Panel title="Je forme" number={4} plain={plain}>
            {sheet.lesson === 'introduction' ? (
              <>
                {customVisual}
                {lesson.steps.length > 0 && <IllustratedCalculations steps={lesson.steps} showImages={!lesson.hideVisual} />}
              </>
            ) : (
              <div className="addition-theory-rule-visual">
                {lesson.steps.length > 0 && <ul role="list">
                  {lesson.steps.map((step, index) => <li key={index}><Formula text={step} /></li>)}
                </ul>}
                {customVisual || (sheet.lesson === 'colonne' && !lesson.hideVisual && <ColumnAddition left={27} right={15} />)}
              </div>
            )}
            {example && <p><Formula text={example} /></p>}
          </Panel>
          <Panel title="J’utilise" number={5} plain={plain}>
            <div className="addition-theory-examples">
              {content.examples.map(({ context, object, left, right, question, answer, calculation }, index) => (
                <div className="addition-theory-example" key={context}>
                  <p><strong>{context}</strong></p>
                  {!lesson.hideVisual && <AdditionGroups object={object} left={left} right={right} />}
                  <p>{question}</p>
                  <p><strong>{answer}</strong></p>
                  <p><Formula text={calculation} /></p>
                  {sheet.lesson === 'introduction' && <p>Autre exemple · <Formula text={index === 0 ? '1 + 1 = 2' : '1 + 2 = 3'} /></p>}
                </div>
              ))}
            </div>
          </Panel>
          <Panel title="Attention !" number={6} accent="attention" plain={plain}>
            <div className="addition-theory-warning">
              <p><span aria-label="Faux">×</span> {content.warning.wrong}</p>
              <p><span aria-label="Juste">✓</span> <strong>{content.warning.right}</strong></p>
            </div>
            <p>{content.warning.explanation}</p>
          </Panel>
          <Panel title="Je retiens" number={7} accent="summary" plain={plain}>
            {sheet.lesson === 'introduction' && <p><Formula text="2 + 1 = 3" /></p>}
            {goals.map((goal, index) => <p key={index}><strong>{goal}</strong></p>)}
            <ul role="list" className="addition-theory-memory">
              {memoryMap[sheet.lesson].map((branch) => <li key={branch}>{branch}</li>)}
            </ul>
          </Panel>
        </>
      )}
    </article>
  )
}
