import { useState } from 'react'
import type { Question } from './catalog'
import type { Draft } from './combine'
import { arrange, series } from './order'

export function Origin({ q }: { q: Question }) {
  const source = q.origin?.source
  return <small>{q.unit}{source && <> · Page {source.page + 1} · Bloc {source.block + 1} · Élément {source.item + 1}
    {source.part > 0 && <> · Partie {source.part + 1}</>}</>}</small>
}

export function Arrange({ draft, apply, cancel }: { draft: Draft; apply: (copy: Draft) => void; cancel: () => void }) {
  const [groups, set] = useState(() => series(draft.questions).map(indices => ({ indices, keep: true })))
  const order = groups.flatMap(block => block.keep ? block.indices : [])
  const removed = draft.questions.length - order.length
  const move = (index: number, to: number) => {
    const next = groups.slice()
    next.splice(to, 0, ...next.splice(index, 1))
    set(next)
  }
  return <>
    <h1>Organiser les questions</h1>
    <p>Coche les questions à garder. Déplace les blocs avec les flèches. Un document et ses questions restent ensemble.</p>
    <div className="fg-line">
      <button onClick={() => set(groups.map(block => ({ ...block, keep: true })))}>Tout sélectionner</button>
      <button onClick={() => set(groups.map(block => ({ ...block, keep: false })))}>Tout retirer</button>
    </div>
    {groups.map(({ indices, keep }, index) => <section className="fg-panel" key={indices[0]}>
      <div className="fg-row">
        <label className="fg-unit">
          <input type="checkbox" checked={keep} onChange={() => set(groups.map((block, i) =>
            index === i ? { ...block, keep: !keep } : block))} />
          Garder le bloc {index + 1}
        </label>
        <div className="fg-line">
          <button aria-label={'Monter le bloc ' + (index + 1)} disabled={!index}
            onClick={() => move(index, index - 1)}>↑ Monter</button>
          <button aria-label={'Descendre le bloc ' + (index + 1)} disabled={index === groups.length - 1}
            onClick={() => move(index, index + 1)}>↓ Descendre</button>
        </div>
      </div>
      {indices.map(i => <p key={i}><Origin q={draft.questions[i]} />{draft.questions[i].prompt}</p>)}
    </section>)}
    <strong role="status">{order.length} sur {draft.questions.length} · {order.length
      ? 'Questions à garder dans la copie' : 'Coche au moins un bloc.'}</strong>
    {!!removed && <p>Après un retrait, le jeu modifié reste dans cet onglet.</p>}
    <div className="fg-line">
      <button className="fg-primary" disabled={!order.length || (!removed && order.every((n, i) => n === i))}
        onClick={() => apply(arrange(draft, order))}>Appliquer à la copie</button>
      <button onClick={cancel}>Annuler</button>
    </div>
  </>
}
