import type {Picked} from '../../comprehension/questions'
import type {GrammarBatch} from '../questions'
import {pratiqueFete,type LigneFete} from './preparatifs'
import {etape} from './parcours'
import './invitations.css'

function Mission({r,id,correction}:{r:LigneFete,id:number,correction:boolean}){
  const [a,b,c,d]=r.texte
  const ligne=(texte:string)=>correction?<div className="fd-key">{texte}</div>:<div className="fle-line"/>
  if(id===181){
    const fins=r.inverse?[d,b]:[b,d]
    return <div className="fa-relier">{[a,c].map((s,i)=><div key={i}>
      <span>{s} •</span><span>{correction&&<b className="fd-key">{r.inverse!==!!i?'B':'A'}</b>}</span>
      <span>• <b>{'AB'[i]}.</b> {fins[i]}</span>
    </div>)}</div>
  }
  if(id===182)return <div className="fa-identite">
    {r.image&&<div className="fa-equipe"><img src={r.image} alt={c}/></div>}
    <div>{a} <span className="fle-blank">{correction&&<b className="fd-key">{b}</b>}</span> {c} <i>({d})</i>.</div>
  </div>
  if(id===183)return <><div className="fi-carton">{a} → <b>{c}</b></div>{ligne(b)}</>
  if(id===184)return <><div>{a} {c}</div><div>{d}</div>{ligne(b)}</>
  return <>
    <div className="fi-cartons"><div className="fi-carton">Moi · {a}</div><div className="fi-carton">Ensemble · {c}</div></div>
    {ligne(b)}{ligne(d)}
  </>
}
export function Fete({id,draw,correction,batch,quantity,practice,start}:{
  id:number,draw:number,correction:boolean,batch?:GrammarBatch,quantity?:number,practice?:Picked,start?:number
}){
  const [,,initial,,critere]=etape('a1-l03',id)!
  const {offset,length}=batch??{offset:0,length:quantity??initial}
  const liste=pratiqueFete(id,draw,quantity,start).select(practice).slice(offset,offset+length)
  return <div className="ft-guichet fi-invitations" data-atelier={id}>
    {liste.map((r,i)=><div className="fi-ligne" key={r.ref} data-case={'fete/'+id+'/'+r.ref}>
      <b className="fle-num">{offset+i+1}.</b>
      <div><Mission r={r} id={id} correction={correction}/></div>
    </div>)}
    {correction&&<p className="fd-key">{critere}</p>}
  </div>
}
