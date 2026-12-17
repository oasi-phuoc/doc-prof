import type { ReactNode } from 'react'
import { StudyTheorySheet } from '@/components/generator/StudyTheorySheet'
import { MathTheoryPanel as Panel } from '@/components/item-view/math-theory-panel'
import type { Sheet } from './course'
import './fle-theory-sheet.css'

// {indice} et [forme étudiée] sont distingués aussi en noir et blanc.
function marked(text: string) {
  return text.split(/(\[[^\]]+\]|\{[^}]+\})/g).map((part, i) => {
    if (part.startsWith('[')) return <strong key={i}>{part.slice(1, -1)}</strong>
    if (part.startsWith('{')) return <span key={i} className="fle-clue">{part.slice(1, -1)}</span>
    return part
  })
}

function Landmarks({ sheet }: { sheet: Sheet }) {
  return (
    <div className="fle-landmarks" data-schema={sheet.schema}>
      {sheet.reperes.map(([label, example], i) => (
        <div key={i}>
          <b>{label}</b>
          {sheet.schema === 'durees' && <div className="fle-durations" aria-hidden="true">
            {label.match(/\d+/g)?.map((minutes, index) =>
              <span key={index} style={{ width: Number(minutes) / 20 * 100 + '%' }} />
            )}
          </div>}
          <p>{marked(example)}</p>
        </div>
      ))}
    </div>
  )
}

function Discovery({ sheet }: { sheet: Sheet }) {
  return <>
    <h2>{sheet.titre}</h2>
    <div className="addition-theory-header">
      <Panel title="Objectif" accent="goal"><p>{marked(sheet.objectif)}</p></Panel>
      <Panel title="Mots" accent="words">
        <dl className="fle-definitions">
          {sheet.mots.map(([term, meaning]) => <div key={term}><dt>{term}</dt><dd>{meaning}</dd></div>)}
        </dl>
      </Panel>
    </div>
    <Panel title="Je découvre">
      <div className="fle-situation">
        <img alt={sheet.alt} src={sheet.image} />
        <div>
          <p>{sheet.situation}</p>
          <div className="fle-speech">
            {sheet.scene.map((text, i) => <p key={i}>{marked(text)}</p>)}
          </div>
        </div>
      </div>
    </Panel>
    <Panel title="Je comprends">
      <ol className="fle-method">
        {sheet.methode.map(([action, example], i) => (
          <li key={i}>
            <p className="fle-action">
              <span aria-hidden="true">{i + 1}.</span>
              <span>{marked(action)}</span>
            </p>
            <p>{marked(example)}</p>
          </li>
        ))}
      </ol>
      <p className="fle-rule">{marked(sheet.regle)}</p>
      <Landmarks sheet={sheet} />
    </Panel>
  </>
}

function Application({ sheet }: { sheet: Sheet }) {
  const [situation, solution, reason] = sheet.verification
  return <>
    <Panel title="Je forme">
      <table aria-label={sheet.titre} className="fle-paradigm" data-columns={sheet.colonnes.length}>
        <thead><tr>{sheet.colonnes.map(label => <th scope="col" key={label}>{label}</th>)}</tr></thead>
        <tbody>
          {sheet.formes.map(([first, ...rest], i) =>
            <tr key={i}>
              <th scope="row">{marked(first)}</th>
              {rest.map((text, j) => <td key={j}>{marked(text)}</td>)}
            </tr>)}
        </tbody>
      </table>
    </Panel>
    <Panel title="J’utilise">
      <div className="fle-examples">
        {sheet.exemples.map(example => (
          <figure key={example.image}>
            <div>{Array.from({ length: example.quantite }, (_, i) =>
              <img key={i} alt={example.alt} src={example.image} />)}</div>
            <figcaption>
              <p>{marked(example.question)}</p>
              <p>{marked(example.reponse)}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </Panel>
    <Panel title="Je vérifie">
      <div className="fle-proof">
        <p>{marked(situation)}</p>
        <p>{marked(solution)}</p>
      </div>
      <p className="fle-reason"><b>Pourquoi ?</b> {marked(reason)}</p>
    </Panel>
    <Panel title="Attention !" accent="attention"><p>{marked(sheet.attention)}</p></Panel>
    <Panel title="Je retiens" accent="summary"><p>{marked(sheet.bilan)}</p></Panel>
  </>
}

export type FleFace = 1 | 2

function Face({ sheet, face, children }: { sheet: Sheet; face: FleFace; children: ReactNode }) {
  return (
    <StudyTheorySheet className="fle-theory-sheet" lang="fr" data-math-model
      aria-label={sheet.titre + ' · ' + face + '/2'} data-sheet={sheet.id} data-fle-face={face}>
      <header className="fle-folio">
        <b>FLE {sheet.level} · {sheet.n}</b>
        <span>{sheet.lesson}</span>
        <span>{face} / 2</span>
      </header>
      {children}
    </StudyTheorySheet>
  )
}

// Le classeur demande les deux faces. Le générateur pagine chaque face séparément.
export function FleTheorySheet({ sheet, face }: { sheet: Sheet; face?: FleFace }) {
  return <>
    {face !== 2 && <Face sheet={sheet} face={1}><Discovery sheet={sheet} /></Face>}
    {face !== 1 && <Face sheet={sheet} face={2}><Application sheet={sheet} /></Face>}
  </>
}
