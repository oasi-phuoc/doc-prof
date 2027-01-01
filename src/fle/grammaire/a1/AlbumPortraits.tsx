import type { Picked } from '../../comprehension/questions'
import type { GrammarBatch } from '../questions'
import {baseCouleur,visage,type Modele} from './album'
import {pratiquePortrait,type LignePortrait} from './atelierPortrait'
import {etape} from './parcours'
import './album.css'

function Photos({selection,id}:{selection:Modele[],id:number}) {
  return <div className="fa-photos">
    {selection.map(({fiche,grand},i)=><div key={fiche[0]}>
      <img src={visage(fiche)} alt={fiche[0]}/>
      <div><b>{id===111?'ABC'[i]:fiche[0]}</b> · {grand?'1,90 m':'1,55 m'}</div>
      {id!==111 && <div>Cheveux · {baseCouleur(fiche[3])}<br/>Yeux · {baseCouleur(fiche[4])}</div>}
    </div>)}
  </div>
}
function Bloc({r,id,correction}:{r:LignePortrait,id:number,correction:boolean}) {
  const ligne=(s?:string)=><span className="fle-blank">{correction && <b className="fd-key">{s}</b>}</span>
  if(id===111) return <>
    <div>{r.question} {ligne(r.reponse)}</div>
    <Photos selection={r.selection!} id={id}/>
  </>
  if(id===112) {
    const fins=r.inverse?[r.solution,r.reponse]:[r.reponse,r.solution]
    return <div className="fa-relier">{[r.question,r.suite].map((s,i)=><div key={i}>
      <span>{s} •</span>
      <span>{correction && <b className="fd-key">{r.inverse!==!!i?'B':'A'}</b>}</span>
      <span>• <b>{'AB'[i]}.</b> {fins[i]}</span>
    </div>)}</div>
  }
  if(id===113) {
    const mots=r.reponse.split('/').map(m=>m.trim())
    return <div>{r.question.split(/(?<=[.!?]) /).map((phrase,i)=>{
      const dernier=phrase.lastIndexOf(' ')+1
      const sujet=phrase.slice(0,dernier)
      const cible=mots[i]??mots[0]
      const pos=sujet.lastIndexOf(cible)
      return <span key={i}>{i>0?' ':''}{correction && pos>=0?<>
        {sujet.slice(0,pos)}<u className="fd-key">{cible}</u>{sujet.slice(pos+cible.length)}
      </>:sujet}<b>{phrase.slice(dernier)}</b></span>
    })}</div>
  }
  if(id===114)return <div className="fa-legende">
    <Photos selection={r.selection!} id={id}/>
    <div>{r.question} {ligne(r.reponse)} ({r.indice}).<br/>{r.suite} {ligne(r.solution)} ({r.base}).</div>
  </div>
  return <>
    {id===117 && <Photos selection={r.selection!} id={id}/>}
    <div>{r.question} {id===115 && <b>→ {r.suite}</b>}</div>
    {correction?<div className="fd-key">{id===117?'Exemple · ':''}{r.reponse}</div>:
      Array.from({length:id===117 || id===115?2:1},(_,i)=><div key={i} className="fle-line"/>)}
    {correction && id===115 && <div>Sans changement · les {r.reponse.split(' les ').at(-1)}</div>}
  </>
}

export function AlbumPortraits({id,draw,correction,batch,quantity,practice,start}:{
  id:number,draw:number,correction:boolean,batch?:GrammarBatch,quantity?:number,practice?:Picked,start?:number
}) {
  const [,,initial,,critere]=etape('portrait',id)!
  const {offset,length}=batch ?? {offset:0,length:quantity??initial}
  const serie=pratiquePortrait(id,draw,quantity,start).select(practice).slice(offset,offset+length)
  return <div className="ft-guichet fa-portraits" data-atelier={id}>
    {serie.map((r,i)=><div className="fa-ligne" key={r.ref} data-case={'portrait/'+id+'/'+r.ref}>
      <b className="fle-num">{offset+i+1}.</b>
      <div><Bloc r={r} id={id} correction={correction}/></div>
    </div>)}
    {correction && <p className="fd-key">{critere}</p>}
  </div>
}
