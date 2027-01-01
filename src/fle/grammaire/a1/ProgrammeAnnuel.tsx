import type { Picked } from '../../comprehension/questions'
import type { GrammarBatch } from '../questions'
import {affiches,pratiqueSaisons,voeux,type LigneSaison} from './atelierSaisons'
import {cycle,fetes} from './programmesSaisons'
import {etape} from './parcours'
import './programme-annuel.css'

export function RoueSaisons() {
  return <div className="fs-roue" aria-label="Le cycle des quatre saisons">
    {cycle.map(c=><div key={c.word}><img src={c.image} alt={c.word}/><b>{c.quand}</b></div>)}
  </div>
}

function Legende({id,draw}:{id:number,draw:number}) {
  const cartes=id===151?affiches(draw).map(c=>({...c,texte:c.quand,date:''}))
    :voeux(draw).map(c=>({...c,texte:c.nom}))
  return <div className="fs-cartes">{cartes.map(({image,texte,date},i)=><div key={i}>
    <img src={image} alt={texte}/><span><b>{'ABCD'[i]}</b> · {texte}</span>
    {date && <span>{date}</span>}
  </div>)}</div>
}
function Programme({id,r,draw,correction}:{id:number,r:LigneSaison,draw:number,correction:boolean}) {
  const trait=(mot:string)=><span className="fle-blank">{correction && <b className="fd-key">{mot}</b>}</span>
  const ligne=(texte:string)=>correction?<div className="fd-key">{texte}</div>:<div className="fle-line"/>
  if(id===151){
    const c=cycle.find(c=>c.word===r.reponse)!
    return <>{r.question} {trait(c.debut)} {c.nom}. <span className="fs-lettre">Image {trait('ABCD'[affiches(draw).indexOf(c)])}</span></>
  }
  if(id===152)return <>{r.question} {trait(r.reponse)} {cycle.find(c=>c.word===r.suite)!.nom}.</>
  if(id===153)return <><div>{r.question} <span className="fs-nouveau">→ {r.suite}</span></div>{ligne(r.reponse)}</>
  if(id===154){
    const fete=fetes.find(c=>c.quand===r.reponse)!
    const lettre='ABCD'[voeux(draw).indexOf(fete)]
    return <><div><b>{fete.date} 2027</b> · <span className="fs-lettre">Carte {trait(lettre)}</span></div>
      <div>{r.question} <span className="fs-date">{trait(r.reponse)}</span>.</div></>
  }
  return <>
    <div className="fs-annuel"><span>{r.question}</span><span>{r.suite}</span></div>
    {ligne(r.reponse)}{ligne(r.solution)}
  </>
}
export function ProgrammeAnnuel({id,draw,correction,batch,quantity,practice,start}:{
  id:number,draw:number,correction:boolean,batch?:GrammarBatch,quantity?:number,practice?:Picked,start?:number
}) {
  const [,,initial,,critere]=etape('saisons',id)!
  const {offset,length}=batch ?? {offset:0,length:quantity??initial}
  const serie=pratiqueSaisons(id,draw,quantity,start).select(practice).slice(offset,offset+length)
  return <div className="ft-guichet fs-programme" data-atelier={id}>
    {(id===151 || id===154) && <Legende id={id} draw={draw}/>}
    {serie.map((r,i)=><div className="fs-ligne" key={r.ref} data-case={'saisons/'+id+'/'+r.ref}>
      <b className="fle-num">{offset+i+1}.</b>
      <div><Programme r={r} id={id} draw={draw} correction={correction}/></div>
    </div>)}
    {correction && <p className="fd-key">{critere}</p>}
  </div>
}
