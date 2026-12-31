import type {Situation} from '../model'
import {Choices} from '../Choices'
import {ordered} from '../../dossier/worksheet'

type Props={cases:Situation[],offset:number,correction:boolean,id:number,hints:boolean,draw:number}

export function Etiquettes({cases,offset,correction,id,hints,draw}:Props) {
  const mots=[...new Set(cases.map(c=>c.answer))]
  return <>
    {!offset && id!==16 && <div className="ft-model">Exemple · Le chapeau / le coton → Le chapeau est en coton.</div>}
    {(id===4 || id===7 && hints) && mots.length>1 && <Choices words={ordered(mots,draw)} balanced/>}
    <table className="ft-album ft-etiquettes">
      <thead><tr><th>Étiquette</th><th>Composition de l’article</th></tr></thead>
      <tbody>{cases.map((c,i)=>{
        const nom=c.gap.split('…')[0].trim()
        return <tr key={c.id} data-case={c.id}>
          <td><div>
            <img src={'/lib/images/grammaire/fle/lexique/'+c.hint+'.webp'} alt=""/>
            <span><b>{offset+i+1}.</b> {nom}<br/>{c.hint}</span>
          </div></td>
          <td><p>{nom}</p>
            <div className="fle-line">{correction && <b className="fd-key">{c.answer}</b>}</div>
          </td>
        </tr>
      })}</tbody>
    </table>
  </>
}

export function Prix({cases,offset,correction,id}:Props) {
  return <>
    {!offset && <div className="ft-model">Exemple · Combien coûte le livre ? Le livre coûte dix francs.</div>}
    {id===4 && <Choices words={['coûte','coûtent']}/>}
    {cases.map((c,i)=>{
      const [debut,fin]=c.gap.split('…')
      return <div key={c.id} data-case={c.id} className="ft-pair">
        <p><b className="fle-num">{offset+i+1}.</b> {c.full.endsWith('?')?'Client':'Vendeur'} · {debut}
          <span className="fle-blank">{correction && <b className="fd-key">{c.answer}</b>}</span>{fin}
        </p>
        {correction && <p>{c.reason}</p>}
      </div>
    })}
  </>
}

export function Nuancier({cases,offset,correction,id,hints,draw}:Props) {
  const formes=[...new Set(cases.map(c=>c.answer))]
  return <>
    {!offset && id!==16 && <div className="ft-model">Exemple · blanc → une chemise blanche.</div>}
    {(id===4 || id===7 && hints) && formes.length>1 && <Choices words={ordered(formes,draw)} balanced/>}
    <table className="ft-album ft-etiquettes">
      <thead><tr><th>Couleur demandée</th><th>Commande à compléter</th></tr></thead>
      <tbody>{cases.map((c,i)=>{
        const [avant,apres]=c.gap.split('…')
        const image=c.hint==='bleu'?'couleur-bleue':c.hint
        return <tr key={c.id} data-case={c.id}>
          <td><div>
            <img src={'/lib/images/grammaire/fle/lexique/'+image+'.webp'} alt=""/>
            <span><b>{offset+i+1}.</b> {c.hint}</span>
          </div></td>
          <td>{avant}<span className="fle-blank">{correction && <b className="fd-key">{c.answer}</b>}</span>{apres}</td>
        </tr>
      })}</tbody>
    </table>
  </>
}

export function Tenues({cases,offset,correction,id,hints,draw}:Props) {
  const tenues=[...new Set(cases.map(c=>c.answer))]
  return <>
    {!offset && id!==16 && <div className="ft-model">Exemple · une chemise • blanc → Il porte une chemise blanche au bureau.</div>}
    {(id===4 || id===7 && hints) && tenues.length>1 && <Choices words={ordered(tenues,draw)} balanced/>}
    <table className="ft-album">
      <thead><tr><th>Tenue</th><th>Phrase à compléter</th></tr></thead>
      <tbody>{cases.map((c,i)=>{
        const [sujet,fin]=c.gap.split('…')
        return <tr key={c.id} data-case={c.id}>
          <td><b>{offset+i+1}.</b> {c.hint}</td>
          <td>{sujet}<div className="fle-line">{correction && <b className="fd-key">{c.answer}</b>}</div>{fin}</td>
        </tr>
      })}</tbody>
    </table>
  </>
}
