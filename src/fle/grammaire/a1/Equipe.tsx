import type { Picked } from '../../comprehension/questions'
import type { GrammarBatch } from '../questions'
import {album,visage} from './album'
import {pratiqueEquipe,membres,phraseEquipe,type LigneEquipe} from './atelierEquipe'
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

function Portraits({r,duo}:{r:LigneEquipe,duo:boolean}) {
  const groupe=membres(r,duo)
  if(!groupe)return null
  const photos=album.filter(f=>f[1]===(groupe.feminin?'f':'m'))
  return <div className="fa-equipe">{groupe.prenoms.map((prenom,i)=>
    <img key={i} alt={prenom} src={visage(photos[(r.ref+i)%photos.length])}/>
  )}</div>
}

function Activite({r,id,correction}:{r:LigneEquipe,id:number,correction:boolean}) {
  const trait=<span className="fle-blank">{correction && <b className="fd-key">{r.reponse}</b>}</span>
  if(id===121) return <>
    <div className="fm-paire"><span><b>A.</b> {r.suite}</span><span><b>B.</b> {r.fin}</span></div>
    <div>{r.question}</div>
    {correction?<b className="fd-key">{phraseEquipe(r)}</b>:<div className="fle-line"/>}
  </>
  if(id===122) return <Recit r={r} correction={correction}/>
  if(id===123) return <div className="fa-identite">
    <Portraits r={r} duo={false}/><span>{r.question} {trait} <i>({r.suite})</i>.</span>
  </div>
  if(id===124) return <div className="fm-paire">
    <span>{r.question} → <b>{r.suite}</b></span>
    <span>{correction?<b className="fd-key">{r.reponse}</b>:<span className="fle-line"/>}</span>
  </div>
  return <>
    {id===126?<div className="fa-identite">
      <Portraits r={r} duo/><span>{r.question}<br/>{r.suite}</span>
    </div>:<div>{r.question}</div>}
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
