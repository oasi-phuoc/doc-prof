import type {Situation} from '../model'
import {Choices} from '../Choices'
import {ordered} from '../../dossier/worksheet'

type Props={cases:Situation[],offset:number,correction:boolean,id:number,hints:boolean,draw:number}

// Une commande par bloc. La forme affirmative est fournie en entier pour
// que l’élève puisse modifier à la fois le verbe et l’article.
export function Refus({cases,offset,correction,id,hints}:Props) {
  return <>
    {!offset && id!==16 && <div className="ft-model">Exemple · Je prends des œufs. → Je ne prends pas d’œufs.</div>}
    {(id===4 || id===7 && hints) && <div className="ft-model">Aide · ne … pas de · ne … pas d’ · n’… pas de · n’… pas d’</div>}
    {cases.map((c,i)=>{
      const [debut,fin]=c.gap.split('…')
      return <div key={c.id} data-case={c.id} className="ft-pair">
        <p><b className="fle-num">{offset+i+1}.</b> {c.source}</p>
        <div>{debut}<div className="fle-line">{correction && <b className="fd-key">{c.answer}</b>}</div>{fin}</div>
        {correction && <p>{c.reason}</p>}
      </div>
    })}
  </>
}

export function Supplements({cases,offset,correction,id,hints,draw}:Props) {
  const choix=[...new Set(cases.map(c=>c.answer))]
  return <>
    {!offset && id!==16 && <div className="ft-model">Exemple · Retirer le sucre → Mon café est sans sucre.</div>}
    {(id===4 || id===7 && hints) && choix.length>1 && <Choices words={ordered(choix,draw)} balanced/>}
    <table className="ft-album">
      <thead><tr><th>Modification</th><th>Nouvelle commande</th></tr></thead>
      <tbody>{cases.map((c,i)=>
        <tr key={c.id} data-case={c.id}>
          <td><b>{offset+i+1}.</b> {c.hint}</td>
          <td>{c.gap.split('…')[0]}<div className="fle-line">{correction && <><b className="fd-key">{c.answer}</b>.</>}</div></td>
        </tr>
      )}</tbody>
    </table>
  </>
}

export function ListeDuMarche({cases,offset,correction,id,hints,draw}:Props) {
  const mots=cases.map(c=>c.answer)
  return <>
    {!offset && id!==16 && <div className="ft-model">Exemple · une botte • carottes → Je prends une botte de carottes.</div>}
    {(id===4 || id===7 && hints) && mots.length>1 && <Choices words={ordered(mots,draw)} balanced/>}
    <table className="ft-album">
      <thead><tr><th>Liste de courses</th><th>Au marché</th></tr></thead>
      <tbody>{cases.map((c,i)=>{
        const [debut,fin]=c.gap.split('…')
        return <tr key={c.id} data-case={c.id}>
          <td><b>{offset+i+1}.</b> {c.hint}</td>
          <td>{debut}<div className="fle-line">{correction && <b className="fd-key">{c.answer}</b>}</div>{fin}</td>
        </tr>
      })}</tbody>
    </table>
  </>
}

export function EtapesRecette({cases,offset,correction,id,hints,draw}:Props) {
  const mots=cases.map(c=>c.answer)
  return <>
    {!offset && id!==16 && <div className="ft-model">Exemple · eau → Verse un verre d’eau dans le bol.</div>}
    {(id===4 || id===7 && hints) && mots.length>1 && <Choices words={ordered([...new Set(mots)],draw)} balanced/>}
    {cases.map((c,i)=>{
      const [debut,fin]=c.gap.split('…')
      return <div key={c.id} data-case={c.id} className="ft-pair">
        <p><b className="fle-num">{offset+i+1}.</b> {c.hint}</p>
        <div>{debut}<div className="fle-line">{correction && <b className="fd-key">{c.answer}</b>}</div>{fin}</div>
      </div>
    })}
  </>
}

export function BonDeCommande({cases,offset,correction,id,hints,draw}:Props) {
  const mots=[...new Set(cases.map(c=>c.answer))]
  return <>
    {!offset && id!==16 && <div className="ft-model">Exemple · Tu réserves deux brioches. → Tu en réserves deux.</div>}
    {(id===4 || id===7 && hints) && mots.length>1 && <Choices words={ordered(mots,draw)} balanced/>}
    {cases.map((c,i)=>{
      const [debut,fin]=c.gap.split('…')
      return <div key={c.id} data-case={c.id} className="ft-pair">
        <p><b className="fle-num">{offset+i+1}.</b> {c.source}</p>
        <div>{debut}<div className="fle-line">{correction && <b className="fd-key">{c.answer}</b>}</div>{fin}</div>
      </div>
    })}
  </>
}

export function Vitrine({cases,offset,correction,id,hints,draw}:Props) {
  const formes=['préfère','préfères','préférons','préférez','préfèrent']
  return <>
    {!offset && id!==16 && <div className="ft-model">Exemple · J’adore les framboises. → Je préfère le sorbet aux framboises.</div>}
    {(id===4 || id===7 && hints) && <Choices words={ordered(formes,draw)} balanced/>}
    <table className="ft-album">
      <thead><tr><th>Pourquoi ce choix ?</th><th>Le dessert préféré</th></tr></thead>
      <tbody>{cases.map((c,i)=>{
        const [debut,fin]=c.gap.split('…')
        return <tr key={c.id} data-case={c.id}>
          <td><b>{offset+i+1}.</b> {c.hint}</td>
          <td>{debut}<span className="fle-blank">{correction && <b className="fd-key">{c.answer}</b>}</span>{fin}</td>
        </tr>
      })}</tbody>
    </table>
  </>
}
