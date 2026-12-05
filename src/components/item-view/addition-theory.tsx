import type { ReactNode } from 'react'
import type { AdditionTheoryContent } from '@/math/addition-theory-content'
import { ADDITION_THEORY } from '@/math/theory-lessons'
import type { MathItem } from '@/math/types'
import { WorksheetImage } from '@/components/WorksheetImage'
import { additionAppleImage, AdditionAppleBox, AdditionCount, AdditionGroups, AdditionScene, AdditionSymbol } from './addition-theory-visuals'
import './addition-theory.css'

type Lesson = NonNullable<MathItem['mathTheory']>
type Sheet = NonNullable<Lesson['additionSheet']>
type Accent = 'goal' | 'words' | 'attention' | 'summary'
type Dialogue = AdditionTheoryContent['scene']['lines']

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

function DialogueLines({ lines }: { lines: Dialogue }) {
  return lines.map(({ speaker, text }, index) => (
    <p key={index} className={`is-${speaker === 'Léa' ? 'lea' : 'karim'}`}>
      <strong>{speaker}</strong> <Formula text={text} />
    </p>
  ))
}

function AppleDiscovery({ lines, showImages, customVisual }: {
  lines: Dialogue
  showImages: boolean
  customVisual?: ReactNode
}) {
  return (
    <div className="addition-theory-apple-discovery">
      {lines.map(({ speaker, text, illustration }, index) => (
        <figure key={text}>
          {showImages && (index === 0 && customVisual || illustration && (
            <WorksheetImage src={additionAppleImage(illustration.file)} alt={illustration.alt} />
          ))}
          <figcaption><strong>{speaker}&nbsp;:</strong> {text}</figcaption>
        </figure>
      ))}
    </div>
  )
}

function AppleDefinition({ term, left, right }: { term: string; left: number; right: number }) {
  if (term === 'Groupe') return (
    <div className="addition-theory-apple-operands">
      <AdditionAppleBox count={left} label="Groupe 1" />
      <AdditionSymbol symbol="+" />
      <AdditionAppleBox count={right} label="Groupe 2" />
    </div>
  )
  if (term === 'Total') return (
    <div className="addition-theory-apple-result">
      <AdditionSymbol symbol="=" />
      <AdditionAppleBox count={left + right} label="Total" />
    </div>
  )
  return null
}

function AppleVocabulary({ words, left, right, showImages }: {
  words: Lesson['words']
  left: number
  right: number
  showImages: boolean
}) {
  return (
    <dl className="addition-theory-definitions is-apple-glossary">
      {words.map(([term, meaning, , visual], index) => (
        <div className="addition-theory-apple-vocabulary-row" key={index}>
          <dt>{term}</dt>
          <dd>{meaning}</dd>
          {(visual || showImages && (term === 'Groupe' || term === 'Total')) && (
            <dd className="addition-theory-apple-vocabulary-visual">
              {visual ? <WorksheetImage {...visual} /> : <AppleDefinition term={term} left={left} right={right} />}
            </dd>
          )}
        </div>
      ))}
    </dl>
  )
}

function AppleSummary({ left, right, showImages }: { left: number; right: number; showImages: boolean }) {
  const [groups, sign, total] = memoryMap.introduction
  return (
    <ul className="addition-theory-apple-summary" role="list">
      <li>
        {showImages && <div className="addition-theory-separated-apples">
          <AdditionAppleBox count={left} />
          <AdditionAppleBox count={right} />
        </div>}
        <strong>{groups}</strong>
      </li>
      <li>
        {showImages && <AdditionSymbol symbol="+" />}
        <strong>{sign}</strong>
      </li>
      <li>
        {showImages && <AdditionAppleBox count={left + right} />}
        <strong>{total}</strong>
      </li>
    </ul>
  )
}

function SignReading() {
  return (
    <div className="addition-theory-sign-reading">
      <p><AdditionSymbol symbol="+" /> <span>On lit « <strong>plus</strong> ».</span></p>
      <p><AdditionSymbol symbol="=" /> <span>On lit « <strong>égale</strong> ».</span></p>
    </div>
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
    <ul role="list" className="addition-theory-illustrated-calculations">
      {steps.map((step, index) => {
        const parts = /^(\d) \+ (\d) = \d+$/u.exec(step)
        return (
          <li key={index}>
            {parts && showImages && <AdditionGroups object="apple" left={Number(parts[1])} right={Number(parts[2])} />}
            <Formula text={step} />
          </li>
        )
      })}
    </ul>
  )
}

export function AdditionTheoryView({ lesson, sheet }: { lesson: Lesson; sheet: Sheet }) {
  const { label, content } = ADDITION_THEORY[sheet.lesson]
  const { scene } = content
  const intro = sheet.lesson === 'introduction'
  const firstPracticeStep = intro ? 3 : 4
  const goals = lesson.goal.split('\n').filter(Boolean)
  const plain = lesson.stepNumbering === 'plain'
  const customVisual = !lesson.hideVisual && lesson.visualSrc
    ? <WorksheetImage src={lesson.visualSrc} alt={lesson.visualAlt} />
    : undefined
  const { example } = lesson

  return (
    <article className="addition-theory" data-addition-theory={sheet.lesson} data-theory-page={sheet.page}>
      {!intro && <p className="addition-theory-kicker">{label} · Page {sheet.page}/2</p>}
      {(intro || sheet.page === 1) && <h2>{lesson.title}</h2>}
      {sheet.page === 1 ? (
        <>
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
          {content.reminder && <Panel title="Je me souviens" number={1} plain={plain}>
            <div className="addition-theory-reminder">
              <p>{content.reminder}</p>
              {!lesson.hideVisual && <AdditionCount count={sheet.lesson === 'trou' ? 5 : 10} />}
            </div>
          </Panel>}
          <Panel title="Je découvre" number={intro ? 1 : 2} plain={plain}>
            {intro ? (
              <AppleDiscovery lines={scene.lines} showImages={!lesson.hideVisual} customVisual={customVisual} />
            ) : (
              <div className={`addition-theory-discovery${lesson.hideVisual ? ' has-no-image' : ''}`}>
                {!lesson.hideVisual && <figure className="addition-theory-scene">
                  {customVisual || <AdditionScene object={scene.object} left={scene.left} right={scene.right} />}
                </figure>}
                <div className="addition-theory-dialogue"><DialogueLines lines={scene.lines} /></div>
              </div>
            )}
          </Panel>
          <Panel title="Je comprends" number={intro ? 2 : 3} plain={plain}>
            {intro ? (
              <>
                {lesson.words.length > 0 && <AppleVocabulary words={lesson.words} left={scene.left} right={scene.right} showImages={!lesson.hideVisual} />}
                <p className="addition-theory-apple-rule"><strong>{content.rule}</strong></p>
                {example && <p className="addition-theory-rule-equation"><Formula text={example} /></p>}
              </>
            ) : (
              <>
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
                  {sheet.lesson === 'decomposition' && !lesson.hideVisual && <PlaceValue />}
                  {sheet.lesson === 'colonne' && !lesson.hideVisual && <ColumnAddition left={4} right={3} />}
                  {sheet.lesson === 'trou' && !lesson.hideVisual && <AdditionGroups object="cup" left={2} right={3} />}
                  {example && <p><Formula text={example} /></p>}
                </div>
              </>
            )}
          </Panel>
        </>
      ) : (
        <>
          {lesson.heading && <p><strong>{lesson.heading}</strong></p>}
          <Panel title="Je forme" number={firstPracticeStep} plain={plain}>
            {intro ? (
              <div className="addition-theory-practice">
                <SignReading />
                {customVisual}
                {lesson.steps.length > 0 && <IllustratedCalculations steps={lesson.steps} showImages={!lesson.hideVisual} />}
                {example && <p><Formula text={example} /></p>}
                <p className="addition-theory-example-reading">On lit « quatre plus cinq égale neuf ».</p>
              </div>
            ) : (
              <div className="addition-theory-rule-visual">
                {lesson.steps.length > 0 && <ul role="list">
                  {lesson.steps.map((step, index) => <li key={index}><Formula text={step} /></li>)}
                </ul>}
                {customVisual || (sheet.lesson === 'colonne' && !lesson.hideVisual && <ColumnAddition left={27} right={15} />)}
              </div>
            )}
            {!intro && example && <p><Formula text={example} /></p>}
          </Panel>
          <Panel title="J’utilise" number={firstPracticeStep + 1} plain={plain}>
            <div className="addition-theory-examples">
              {content.examples.map(({ context, object, left, right, question, answer, calculation }) => (
                <div className="addition-theory-example" key={context}>
                  <p><strong>{context}</strong></p>
                  {!lesson.hideVisual && <AdditionGroups object={object} left={left} right={right} />}
                  <p>{question}</p>
                  <p><strong>{answer}</strong></p>
                  <p><Formula text={calculation} /></p>
                </div>
              ))}
            </div>
          </Panel>
          <Panel title="Attention !" number={firstPracticeStep + 2} accent="attention" plain={plain}>
            {intro && <p>{content.warning.explanation}</p>}
            <div className="addition-theory-warning">
              <p>{!intro && <span aria-label="Faux">×</span>} {content.warning.wrong}</p>
              <p><span aria-label="Juste">✓</span> <strong>{content.warning.right}</strong></p>
            </div>
            {!intro && <p>{content.warning.explanation}</p>}
          </Panel>
          <Panel title="Je retiens" number={firstPracticeStep + 3} accent="summary" plain={plain}>
            {intro && <AppleSummary left={scene.left} right={scene.right} showImages={!lesson.hideVisual} />}
            {goals.map((goal, index) => <p key={index}><strong>{goal}</strong></p>)}
            {!intro && <ul role="list" className="addition-theory-memory">
              {memoryMap[sheet.lesson].map((branch) => <li key={branch}>{branch}</li>)}
            </ul>}
          </Panel>
        </>
      )}
    </article>
  )
}
