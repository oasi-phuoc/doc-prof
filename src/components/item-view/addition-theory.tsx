import { renderActivityPrompt } from '@/components/sheet-copy'
import type { ReactNode } from 'react'
import type { AdditionTheoryContent } from '@/math/addition-theory-content'
import { columnItem } from '@/math/column-arith'
import { ADDITION_THEORY } from '@/math/theory-lessons'
import type { MathItem } from '@/math/types'
import { WorksheetImage } from '@/components/WorksheetImage'
import { StudyTheorySheet } from '@/components/generator/StudyTheorySheet'
import { additionAppleImage, AdditionAppleBox, AdditionCount, AdditionGroups, AdditionObjectGroup, AdditionSymbol } from './addition-theory-visuals'
import { MathTheoryPanel as Panel } from './math-theory-panel'
import { MathStudyWords } from './math-study-words'

type Lesson = NonNullable<MathItem['mathTheory']>
type Sheet = NonNullable<Lesson['additionSheet']>

const memoryMap = {
  introduction: ['2 groupes', 'Le signe +', 'Le total'],
  decomposition: ['Les dizaines', 'Les unités', 'Le total'],
  trou: ['Le total', 'Le nombre connu', 'La case vide'],
} as const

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

function AdditionDiscovery({ scene, showImages, customVisual, apple }: {
  scene: AdditionTheoryContent['scene']
  showImages: boolean
  customVisual?: ReactNode
  apple: boolean
}) {
  return (
    <div className={`addition-theory-apple-discovery${apple ? '' : ' is-compact'}`}>
      {scene.lines.map(({ speaker, text, illustration, counts, column }, index) => (
        <figure key={text}>
          {showImages && (
            (index === 0 && customVisual) || (illustration
              ? <WorksheetImage src={additionAppleImage(illustration.file)} alt={illustration.alt} />
              : <div className="addition-discovery-figure">
                {column ? <table className="addition-discovery-column" aria-label="3 sous 4">
                  <tbody><tr><td></td><td>4</td></tr><tr><td>+</td><td>3</td></tr></tbody>
                </table> : counts?.map((count, group) => <AdditionObjectGroup key={group} object={scene.object} count={count} />)}
              </div>)
          )}
          <figcaption className="theory-comic-exchange"><p data-speaker-side={index % 2 === 0 ? 'left' : 'right'}>
            <span className="visually-hidden">{speaker} </span>{text}
          </p></figcaption>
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

function ColumnAddition({ left, right, step = 3 }: { left: number; right: number; step?: 1 | 2 | 3 }) {
  const { digitsA = [], digitsB = [], digitsResult = [], carries = [] } = columnItem('+', left, right, left + right, false)
  const headings = ['Milliers', 'Centaines', 'Dizaines', 'Unités'].slice(-digitsA.length)
  return (
    <table className="addition-theory-columns" aria-label={`${left} plus ${right} en colonnes`} data-column-step={step}>
      <thead><tr><td />{headings.map(heading => <th scope="col" key={heading}>{heading}</th>)}</tr></thead>
      <tbody>
        <tr className="addition-theory-carry"><td />{carries.map((digit, index) => (
          <td key={index}>{digit && (step === 3 || step === 2 && index === digitsA.length - 2)
            && <span aria-label={`Retenue ${digit}`}>{digit}</span>}</td>
        ))}</tr>
        <tr><td />{digitsA.map((digit, index) => <td key={index}>{digit}</td>)}</tr>
        <tr><td>+</td>{digitsB.map((digit, index) => <td key={index}>{digit}</td>)}</tr>
        <tr className="addition-theory-total"><td />{digitsResult.map((digit, index) => (
          <td key={index}>{(step === 3 || step === 2 && index === digitsResult.length - 1) ? digit : ''}</td>
        ))}</tr>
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

function ColumnAdditionLesson({ lesson, sheet, page }: { lesson: Lesson; sheet: Sheet; page?: 1 | 2 | 3 }) {
  const introduction = sheet.page === 1
  return <StudyTheorySheet data-math-model data-addition-theory="colonne" data-theory-page={sheet.page}>
    {introduction && page !== 2 && <>
      <h2>{lesson.title}</h2>
      <div className="addition-theory-header">
        <Panel title="Objectif" accent="goal">
          {lesson.goal.split('\n').filter(Boolean).map(goal => <p key={goal}>{goal}</p>)}
        </Panel>
        <Panel title="Mots" accent="words"><MathStudyWords lesson={lesson} /></Panel>
      </div>
      <Panel title="1. Placez les nombres">
        <div className="addition-column-lesson-step">
          <div>
            <p><strong>Écrivez</strong> les nombres l’un sous l’autre. <strong>Alignez</strong> les chiffres en partant de la droite.</p>
            <p><strong>Mettez</strong> les <strong>unités</strong> sous les unités et les <strong>dizaines</strong> sous les dizaines. Pour les centaines, <strong>faites</strong> pareil dans la colonne suivante.</p>
            <p><strong>Écrivez</strong> le signe <strong>+</strong> à gauche. <strong>Tracez</strong> un trait sous les nombres.</p>
          </div>
          <ColumnAddition left={27} right={15} step={1} />
        </div>
      </Panel>
    </>}
    {introduction && page !== 1 && <Panel title="2. Additionnez les unités">
      <div className="addition-column-lesson-step">
        <div>
          <p><strong>Commencez</strong> par la colonne de droite.</p>
          <p><Formula text="7 + 5 = 12" /></p>
          <p>12 unités font <strong>1 dizaine et 2 unités</strong>.</p>
          <p><strong>Écrivez</strong> <strong>2</strong> sous le trait, dans les unités. <strong>Écrivez</strong> la retenue <strong>1</strong> en haut de la colonne des dizaines.</p>
        </div>
        <ColumnAddition left={27} right={15} step={2} />
      </div>
    </Panel>}
    {!introduction && page !== 3 && <Panel title="3. Continuez vers la gauche">
      <div className="addition-column-lesson-step">
        <div>
          <p><strong>Additionnez</strong> les dizaines. <strong>Ajoutez</strong> aussi la retenue.</p>
          <p><Formula text="2 + 1 + 1 = 4" /></p>
          <p><strong>Écrivez</strong> <strong>4</strong> sous le trait, dans les dizaines.</p>
          <p><strong>Lisez</strong> le résultat sous le trait. <Formula text="27 + 15 = 42" /></p>
          <p>S’il y a d’autres colonnes, <strong>continuez</strong> de la même façon. S’il reste une retenue tout à gauche, <strong>écrivez</strong>-la sous le trait dans la colonne suivante.</p>
        </div>
        <ColumnAddition left={27} right={15} />
      </div>
    </Panel>}
    {!introduction && page !== 2 && <>
      <Panel title="Sans retenue">
        <div className="addition-column-lesson-step">
          <div>
            <p><strong>Calculez</strong> <Formula text="34 + 5" />. <strong>Écrivez</strong> 5 sous le 4, dans les unités.</p>
            <p><Formula text="4 + 5 = 9" />. <strong>Écrivez</strong> 9 dans les unités. 9 est plus petit que 10. Vous <strong>continuez</strong> sans retenue.</p>
            <p>Il y a 3 dizaines. <strong>Écrivez</strong> 3 dans les dizaines. <Formula text="34 + 5 = 39" />.</p>
          </div>
          <ColumnAddition left={34} right={5} />
        </div>
      </Panel>
      <Panel title="Avec deux retenues">
        <div className="addition-column-lesson-step">
          <div>
            <p>Je pose 24 sous 579. Le 4 va sous le 9.</p>
            <p><Formula text="9 + 4 = 13" />. J’écris 3 dans les unités. Je reporte 1 dans les dizaines.</p>
            <p><Formula text="7 + 2 + 1 = 10" />. J’écris 0 dans les dizaines. Je reporte 1 dans les centaines.</p>
            <p><Formula text="5 + 1 = 6" />. J’écris 6 dans les centaines.</p>
            <p><Formula text="579 + 24 = 603" />.</p>
          </div>
          <ColumnAddition left={579} right={24} />
        </div>
      </Panel>
      <Panel title="Je retiens" accent="summary">
        {lesson.goal.split('\n').filter(Boolean).map(rule => <p key={rule}>{rule}</p>)}
      </Panel>
    </>}
  </StudyTheorySheet>
}

export function AdditionTheoryView({ lesson, sheet, page }: { lesson: Lesson; sheet: Sheet; page?: 1 | 2 | 3 }) {
  if (sheet.lesson === 'colonne') return <ColumnAdditionLesson lesson={lesson} sheet={sheet} page={page} />
  const content: AdditionTheoryContent = ADDITION_THEORY[sheet.lesson].content
  const { scene } = content
  const intro = sheet.lesson === 'introduction'
  const goals = lesson.goal.split('\n').filter(Boolean)
  const customVisual = !lesson.hideVisual && lesson.visualSrc
    ? <WorksheetImage src={lesson.visualSrc} alt={lesson.visualAlt} />
    : undefined
  const { example } = lesson

  return (
    <StudyTheorySheet data-math-model data-addition-theory={sheet.lesson} data-theory-page={sheet.page}>
      {sheet.page === 1 && page !== 2 && <h2>{lesson.title}</h2>}
      {sheet.page === 1 ? (
        <>
          {page !== 2 && <>
            {lesson.heading && lesson.heading !== lesson.title && <p><strong>{lesson.heading}</strong></p>}
            <div className="addition-theory-header">
              {goals.length > 0 && <Panel title="Objectif" accent="goal">
                {goals.map((goal, index) => <p key={index}>{goal}</p>)}
              </Panel>}
              <Panel title="Mots" accent="words">
                <MathStudyWords lesson={lesson} />
              </Panel>
            </div>
            <Panel title="Je découvre">
              {content.reminder && <div className="addition-theory-reminder">
                <p>{content.reminder}</p>
                {!lesson.hideVisual && <AdditionCount count={sheet.lesson === 'trou' ? 5 : 10} />}
              </div>}
              <AdditionDiscovery scene={scene} showImages={!lesson.hideVisual} customVisual={customVisual} apple={intro} />
            </Panel>
          </>}
          {page !== 1 && <Panel title="Je comprends">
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
                  {sheet.lesson === 'trou' && !lesson.hideVisual && <AdditionGroups object="cup" left={2} right={3} />}
                  {example && <p><Formula text={example} /></p>}
                </div>
              </>
            )}
          </Panel>}
        </>
      ) : (
        <>
          {page !== 3 && <>
            {lesson.heading && <p><strong>{lesson.heading}</strong></p>}
            <Panel title="Je forme">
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
                  {customVisual}
                </div>
              )}
              {!intro && example && <p><Formula text={example} /></p>}
            </Panel>
            <Panel title="J’utilise">
              <div className="addition-theory-examples">
                {content.examples.map(({ context, object, left, right, question, answer, calculation }) => (
                  <div className="addition-theory-example" key={context}>
                    <p><strong>{context}</strong></p>
                    {!lesson.hideVisual && <AdditionGroups object={object} left={left} right={right} />}
                    <p>{renderActivityPrompt(question)}</p>
                    <p><strong>{answer}</strong></p>
                    <p><Formula text={calculation} /></p>
                  </div>
                ))}
              </div>
            </Panel>
          </>}
          {page !== 2 && <>
            <Panel title="Attention !" accent="attention">
              {intro && <p>{content.warning.explanation}</p>}
              <div className="addition-theory-warning">
                <p>{!intro && <span aria-label="Faux">×</span>} {content.warning.wrong}</p>
                <p><span aria-label="Juste">✓</span> <strong>{content.warning.right}</strong></p>
              </div>
              {!intro && <p>{content.warning.explanation}</p>}
            </Panel>
            <Panel title="Je retiens" accent="summary">
              {intro && <AppleSummary left={scene.left} right={scene.right} showImages={!lesson.hideVisual} />}
              {goals.map((goal, index) => <p key={index}><strong>{goal}</strong></p>)}
              {!intro && <ul role="list" className="addition-theory-memory">
                {memoryMap[sheet.lesson].map((branch) => <li key={branch}>{branch}</li>)}
              </ul>}
            </Panel>
          </>}
        </>
      )}
    </StudyTheorySheet>
  )
}
