import type { Picked } from '../../comprehension/questions'
import type { GrammarBatch } from '../questions'
import {pratiqueMois,type LigneMois} from './atelierMois'
import {etape} from './parcours'
import './calendriers.css'

function Billets({r,correction}:{r:LigneMois,correction:boolean}) {
  const cases=(letters:string)=><span className="fle-blank">{correction && <b className="fd-key">{letters}</b>}</span>
  return <>
    <div className="fm-billets">{[r.question,r.suite,r.solution].map((t,i)=><span key={i}><b>{'ABC'[i]}</b> · {t}</span>)}</div>
    <div className="fm-bacs">
      <div>Je connais le mois {cases(r.reponse)}</div>
      <div>Je connais le jour exact {cases([...'ABC'].filter(l=>l!==r.reponse).join(', '))}</div>
    </div>
  </>
}

function Avis({id,r,correction}:{id:number,r:LigneMois,correction:boolean}) {
  const ligne=(texte:string)=>correction?<div className="fd-key">{texte}</div>:<div className="fle-line"/>
  if(id===141)return <Billets r={r} correction={correction}/>
  if(id===142){
    const choix=r.inverse?['le','en']:['en','le']
    return <>{r.question} <span className="fd-verb-choices">{choix.map((c,i)=><span key={c}>
      {i===1 && ' / '}{correction && r.reponse===c?<u className="fd-key">{c}</u>:c}
    </span>)}</span> {r.suite}.</>
  }
  if(id===143)return <>
    <div className="fm-annonce"><span>{r.question}</span><span className="fm-affiche">{r.suite} · <b>{r.solution}</b></span></div>
    {ligne(r.reponse)}
  </>
  if(id===144)return <>{r.question}{ligne(r.reponse)}</>
  return <>
    <div>{r.question}</div>{ligne(r.reponse)}
    <div>{r.suite}</div>{ligne(r.solution)}
  </>
}

export function AnnoncesMois({id,draw,correction,batch,quantity,practice,start}:{
  id:number,draw:number,correction:boolean,batch?:GrammarBatch,quantity?:number,practice?:Picked,start?:number
}) {
  const [,,initial,,critere]=etape('mois',id)!
  const {offset,length}=batch ?? {offset:0,length:quantity??initial}
  const serie=pratiqueMois(id,draw,quantity,start).select(practice).slice(offset,offset+length)
  return <div className="ft-guichet fm-agenda" data-atelier={id}>
    {id===141 && <div className="fm-aide">2027 · Le 1er juin, c’est le début du mois. Le 30 juin, c’est la fin du mois.</div>}
    {serie.map((r,i)=><div className="fm-ligne" key={r.ref} data-case={'mois/'+id+'/'+r.ref}>
      <b className="fle-num">{offset+i+1}.</b>
      <div><Avis r={r} id={id} correction={correction}/></div>
    </div>)}
    {correction && <p className="fd-key">{critere}</p>}
  </div>
}
