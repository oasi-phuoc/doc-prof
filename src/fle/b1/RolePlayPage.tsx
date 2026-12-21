import { RoleCards, rolePlay } from '../dossier/RoleCards'
import type { Face } from '../dossier/parcours'
import { rolePlayB1 } from './role-plays'

export function RolePlayPage({ face, correction }: { face: Face, correction: boolean }) {
  if (face.cardSide) {
    const cards = rolePlay('B1',face)
    return cards ? <RoleCards play={cards} side={face.cardSide}/> : null
  }
  const play = rolePlayB1(face.unit, face.options.draw)
  if (!play) return null
  const { actors, title, situation, goal, src, speakers, dialogue, challenge } = play
  return <article className="fle-activity fle-dossier fle-b1" lang="fr" data-unit={face.unit} data-step="PO">
    <header><b>B1.{Number(face.unit.slice(-2))}　·　{title}</b>
      <span>{correction && 'Corrigé　·　'}Production orale</span></header>
    <h2>On joue la situation</h2>
    <div className="fle-dossier-scene">
      <img src={src} alt={actors.map(a => a.name).join(' et ')}/>
      <p className="fd-note">{situation}</p>
    </div>
    <p><b>Objectif</b>　{goal}</p>
    {actors.slice().sort((a,b) => a.letter.localeCompare(b.letter)).map(actor =>
      <section key={actor.letter}><h3>Rôle {actor.letter} · {actor.name}</h3><p>{actor.task}</p></section>)}
    {correction ? <section className="fd-dialogue"><h3>Exemple d’échange</h3>
      {dialogue.map((line,i) => <p key={i}><b>{speakers[i%2]}　</b>{line}</p>)}
    </section> : <section><h3>Préparation</h3>
      <p>Note trois mots utiles et une question. Puis joue la scène sans lire tes notes.</p>
      {Array.from({length:4}, (_,i) => <div className="fle-line" key={i}/>)}
    </section>}
    <p className="fd-note"><b>Échangez les rôles.</b> {challenge}</p>
  </article>
}
