import type {Picked} from '../../comprehension/questions'
import type {GrammarBatch} from '../questions'
import {pratiqueHeure,type LigneHeure} from './atelierHeure'
import {etape} from './parcours'
import './calendriers.css'

function Message({r,id,correction}:{r:LigneHeure,id:number,correction:boolean}) {
  const trait=(s:string)=><span className="fle-blank">{correction && <b className="fd-key">{s}</b>}</span>
  const message=(s:string,mot:string)=>{
    const [avant,apres]=s.split('…')
    return <div>{avant}{trait(mot)}{apres}</div>
  }
  const ligne=(texte:string)=>correction?<div className="fd-key">{texte}</div>:<div className="fle-line"/>
  if(id===161)return <div className="fa-relier">
    {[r.question,r.autre].map((question,i)=><div key={i}>
      <span>{question} •</span>
      <span>{correction && <b className="fd-key">{i===0?r.reponse:r.reponse==='A'?'B':'A'}</b>}</span>
      <span>• <b>{'AB'[i]}.</b> {i?r.solution:r.suite}</span>
    </div>)}
  </div>
  if(id===162)return <>{message(r.question,r.reponse)}{message(r.suite!,r.solution!)}</>
  if(id===163)return <>{r.question} → <b>{r.suite}</b>{ligne(r.reponse)}</>
  if(id===164)return <><div className="fm-affiche">{r.question}</div>{ligne(r.reponse)}</>
  return <>
    <div>{r.question} / {r.suite}</div>
    {ligne(r.reponse)}{ligne(r.solution!)}
  </>
}

export function Horaires({id,draw,correction,batch,quantity,practice,start}:{
  id:number,draw:number,correction:boolean,batch?:GrammarBatch,quantity?:number,practice?:Picked,start?:number
}) {
  const [,,initial,,critere]=etape('heureInvitation',id)!
  const {offset,length}=batch ?? {offset:0,length:quantity??initial}
  const serie=pratiqueHeure(id,draw,quantity,start).select(practice).slice(offset,offset+length)
  return <div className="ft-guichet fm-agenda" data-atelier={id}>
    {serie.map((r,i)=><div className="fm-ligne" key={r.ref} data-case={'heureInvitation/'+id+'/'+r.ref}>
      <b className="fle-num">{offset+i+1}.</b>
      <div><Message r={r} id={id} correction={correction}/></div>
    </div>)}
    {correction && <p className="fd-key">{critere}</p>}
  </div>
}
