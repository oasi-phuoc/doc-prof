import type { Picked } from '../../comprehension/questions'
import type { GrammarBatch } from '../questions'
import {pratiqueEquipe,type LigneEquipe} from './atelierEquipe'
import {etape} from './parcours'
import './album.css'

function Recit({r,correction}:{r:LigneEquipe,correction:boolean}) {
  if(!correction) return <>{r.question}</>
  const personne=r.question.indexOf(r.reponse)
  const debut=personne+r.reponse.length
  const pronom=r.question.indexOf('. '+r.suite+' ',debut)+2
  if(personne<0||pronom<debut) return <>{r.question} <b className="fd-key">{r.reponse} · {r.suite}</b></>
  return <>{r.question.slice(0,personne)}<u className="fd-key">{r.reponse}</u>
    {r.question.slice(debut,pronom)}<u className="fd-key">{r.suite}</u>{r.question.slice(pronom+r.suite!.length)}</>
}

function Activite({r,id,correction}:{r:LigneEquipe,id:number,correction:boolean}) {
  const trait=<span className="fle-blank">{correction && <b className="fd-key">{r.reponse}</b>}</span>
  if(id===121) return <>
    <div>{r.question} {trait}</div>
    <div><b>A.</b> {r.suite}</div>
    <div><b>B.</b> {r.fin}</div>
  </>
  if(id===122) return <Recit r={r} correction={correction}/>
  if(id===123) return <>{r.question} {trait}. <i>({r.suite})</i></>
  return <>
    <div>{r.question}{id===124 && <> → <b>{r.suite}</b></>}{id===126 && <> / {r.suite}</>}</div>
    {correction?<b className="fd-key">{r.reponse}</b>:<>
      <div className="fle-line"/>
      {id===126 && <div className="fle-line"/>}
    </>}
  </>
}

export function Equipe({id,draw,correction,batch,quantity,practice,start}:{
  id:number,draw:number,correction:boolean,batch?:GrammarBatch,quantity?:number,practice?:Picked,start?:number
}) {
  const [,,initial,,critere]=etape('caractere',id)!
  const {offset,length}=batch ?? {offset:0,length:quantity??initial}
  const serie=pratiqueEquipe(id,draw,quantity,start).select(practice).slice(offset,offset+length)
  return <div className="ft-guichet fa-portraits" data-atelier={id}>
    {serie.map((r,i)=><div className="fa-ligne" key={r.ref} data-case={'caractere/'+id+'/'+r.ref}>
      <b className="fle-num">{offset+i+1}.</b>
      <div><Activite r={r} id={id} correction={correction}/></div>
    </div>)}
    {correction && <p className="fd-key">{critere}</p>}
  </div>
}
