import type { Picked } from '../../comprehension/questions'
import type { GrammarBatch } from '../questions'
import {pratiqueAgenda,type LigneAgenda} from './atelierAgenda'
import {jours} from './rendezVous'
import {etape} from './parcours'
import './calendriers.css'

function Semaines({r,seule}:{r:LigneAgenda,seule:boolean}) {
  const rows=seule?[Math.floor((r.date-1)/7)]:[0,1,2]
  return <table className="fm-semaines" aria-label="Février 2027">
    <thead><tr>{jours.map(j=><th key={j} scope="col">{j}</th>)}</tr></thead>
    <tbody>{rows.map(s=><tr key={s}>{jours.map((jour,i)=>{
      const date=7*s+i+1
      const lettre=seule?date===r.date?'×':'':jour===r.jour?r.inverse?'B':'A':date===r.date?r.inverse?'A':'B':''
      return <td key={i}>{date}{lettre && <b> {lettre}</b>}</td>
    })}</tr>)}</tbody>
  </table>
}

function RendezVous({r,id,correction}:{r:LigneAgenda,id:number,correction:boolean}) {
  const ligne=(text:string)=>correction?<div className="fd-key">{text}</div>:<div className="fle-line"/>
  if(id===131)return <>
    <div className="fm-paire">{[r.question,r.suite].map((titre,i)=><span key={i}>
      <b>{'AB'[i]} · </b>{correction && r.inverse!==!!i?<u className="fd-key">{titre}</u>:titre}
    </span>)}</div>
    <Semaines r={r} seule={false}/>
    <div>Le rendez-vous unique a lieu <span className="fle-blank">
      {correction && <b className="fd-key">{r.exception}</b>}
    </span>.</div>
  </>
  if(id===132){
    const jour=r.reponse.replace(/^le /,'')
    const choix=r.inverse?['le '+jour,jour]:[jour,'le '+jour]
    return <>{r.suite}, {r.question} <span className="fd-verb-choices">{choix.map((c,i)=><span key={i}>
      {i===1 && ' / '}{correction && r.reponse===c?<u className="fd-key">{c}</u>:c}
    </span>)}</span>.</>
  }
  if(id===134)return <>
    <div>{r.question}</div>
    <Semaines r={r} seule/>
    <div>Nouvelle date · <span className="fle-blank">
      {correction && <span className="fd-key">{r.reponse.replace(/^le /,'')} ou le {r.reponse.replace(/^le /,'')}</span>}
    </span></div>
  </>
  if(id===135)return <>
    <div><b>A</b> · {r.question} / {r.suite}</div>
    <div><b>B</b> · Notez les deux rendez-vous.</div>
    {ligne(r.reponse)}{ligne(r.solution)}
  </>
  return <>
    <div className="fm-paire"><span>{r.question}</span><span>{r.suite}</span></div>
    {ligne(r.reponse)}
    {ligne(r.solution)}
  </>
}

export function AgendaSemaine({id,draw,correction,batch,quantity,practice,start}:{
  id:number,draw:number,correction:boolean,batch?:GrammarBatch,quantity?:number,practice?:Picked,start?:number
}) {
  const [,,initial,,critere]=etape('dateInvitation',id)!
  const {offset,length}=batch ?? {offset:0,length:quantity??initial}
  const serie=pratiqueAgenda(id,draw,quantity,start).select(practice).slice(offset,offset+length)
  return <div className="ft-guichet fm-agenda" data-atelier={id}>
    {(id===131||id===134) && <div>Février 2027{id===134?' · × indique la date exacte.':''}</div>}
    {id===133 && <div>D’habitude, le cours a lieu le mardi. Cette semaine, il a lieu jeudi.</div>}
    {serie.map((r,i)=><div className="fm-ligne" key={r.ref} data-case={'dateInvitation/'+id+'/'+r.ref}>
      <b className="fle-num">{offset+i+1}.</b>
      <div><RendezVous r={r} id={id} correction={correction}/></div>
    </div>)}
    {correction && <p className="fd-key">{critere}</p>}
  </div>
}
