import type { ReactNode } from 'react'
import type { Sheet } from './course'
import './fle-theory-sheet.css'

// Les crochets repèrent la notion. Le texte reste lisible sans couleur et sans HTML.
function marked(text: string) {
  return text.split(/\[([^\]]+)\]/g).map((part, i) => i % 2 ? <strong key={i}>{part}</strong> : part)
}

const steps = ['Je me souviens', 'Je découvre', 'Je comprends', 'Je forme', 'J’utilise', 'Attention !', 'Je retiens']

function Step({ n, children }: { n: number; children: ReactNode }) {
  return (
    <section className={`fle-stage fle-stage-${n}`}>
      <h3><span>{n}</span>{steps[n - 1]}</h3>
      <div>{children}</div>
    </section>
  )
}

function Lines({ lines }: { lines: string[] }) {
  return lines.map((text, i) => <p key={i}>{marked(text)}</p>)
}

export function FleTheorySheet({ sheet }: { sheet: Sheet }) {
  return (
    <article className="fle-theory-sheet" lang="fr" aria-label={sheet.titre} data-sheet={sheet.id}>
      <header>
        <div><b>FLE {sheet.level} · {sheet.n}</b><span>{sheet.lesson}</span></div>
        <h2>{sheet.titre}</h2>
      </header>
      <div className="fle-opening">
        <div><h3>Objectif</h3><p>{marked(sheet.objectif)}</p></div>
        <div><h3>Mots</h3><p>{marked(sheet.mot)}</p></div>
      </div>
      <Step n={1}><p>{marked(sheet.rappel)}</p></Step>
      <Step n={2}>
        <img alt={sheet.alt} src={sheet.image} />
        <div><Lines lines={sheet.scene} /></div>
      </Step>
      <Step n={3}><Lines lines={sheet.regle} /></Step>
      <Step n={4}>
        <table aria-label={sheet.titre}><tbody>
          {sheet.formes.map(([left, right], i) => (
            <tr key={i}><th scope="row">{marked(left)}</th><td>{marked(right)}</td></tr>
          ))}
        </tbody></table>
      </Step>
      <Step n={5}><Lines lines={sheet.usage} /></Step>
      <Step n={6}><p>{marked(sheet.attention)}</p></Step>
      <Step n={7}><p>{marked(sheet.bilan)}</p></Step>
    </article>
  )
}
