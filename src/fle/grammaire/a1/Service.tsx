import type {Picked} from '../../comprehension/questions'
import type {GrammarBatch} from '../questions'
import {pratiqueService,moi,nous,autreVerbe,type Service} from './atelierService'
import {etape} from './parcours'
import './invitations.css'
import './service.css'

const exemples:Record<number,string>={
  191:'J’arrive avec le pain. Je l’apporte. Je donne une part à chacun. Je le partage.',
  192:'Moi · apporter la tarte → J’apporte la tarte.',
  193:'Vous partagez le pain. → Nous partageons le pain.',
  194:'Lina apporte les jus. → Paul et Nora apportent les jus.',
  195:'Tu apportes les bols ? Oui, j’apporte les bols.',
}
function Tache({id,r,correction}:{id:number,r:Service,correction:boolean}){
  const [a,b,c,d,e,f]=r.texte
  const ligne=(texte:string)=>correction?<div className="fd-key">{texte}</div>:<div className="fle-line"/>
  if(id===191)return <>
    <img src={r.image} alt={r.alt}/>
    <div>{a} <span className="fle-blank">{correction&&<b className="fd-key">{c}</b>}</span> {b}.</div>
  </>
  if(id===192)return <>
    <b>{a}</b>
    <div className="fi-cartons"><div className="fi-carton">Moi · {b} {c}</div>
      <div className="fi-carton">Nous · {autreVerbe(b)} {d}</div></div>
    {ligne(moi(b)+' '+c+'.')}
    {ligne(nous(autreVerbe(b))+' '+d+'.')}
  </>
  if(id===193)return <>
    <div><b>{a}</b> · Vous {b==='apporter'?'apportez':'partagez'} {c}.</div>
    {ligne(nous(b)+' '+c+'.')}
  </>
  if(id===194)return <>
    <b>{a}</b>
    <div>{b} {e==='apporter'?'apporte':'partage'} {f}.</div>
    <div className="fi-carton">{b} ne vient plus. {c} et {d} prennent sa place.</div>
    {ligne(c+' et '+d+' '+(e==='apporter'?'apportent':'partagent')+' '+f+'.')}
  </>
  return <>
    <b>{a} · Vous partagez {d}.</b>
    <div className="fi-cartons">
      <div className="fi-carton"><b>A</b> · J’ai {b}. Il me manque {c}.</div>
      <div className="fi-carton"><b>B</b> · J’ai {c}. Il me manque {b}.</div>
    </div>
    {correction&&<div className="fd-key">A → Tu apportes {c} ?<br/>B → Tu apportes {b} ?</div>}
    <div className="fi-ecrire">A {ligne('J’apporte '+b+'.')}</div>
    <div className="fi-ecrire">B {ligne('J’apporte '+c+'.')}</div>
    <div className="fi-ecrire">Ensemble {ligne('Nous partageons '+d+'.')}</div>
  </>
}
export function ServiceBuffet({id,draw,correction,batch,quantity,practice,start}:{
  id:number,draw:number,correction:boolean,batch?:GrammarBatch,quantity?:number,practice?:Picked,start?:number
}){
  const [,,initial,,critere]=etape('buffet',id)!
  const {offset,length}=batch??{offset:0,length:quantity??initial}
  const serie=pratiqueService(id,draw,quantity,start).select(practice).slice(offset,offset+length)
  return <div className="ft-guichet fi-invitations fi-service" data-atelier={id}>
    {!offset&&<div><b>Exemple</b> · {exemples[id]}</div>}
    {serie.map((r,i)=><div className="fi-ligne" key={r.ref} data-case={'buffet/'+id+'/'+r.ref}>
      <b className="fle-num">{offset+i+1}.</b>
      <div><Tache id={id} r={r} correction={correction}/></div>
    </div>)}
    {correction&&<p className="fd-key">{critere}</p>}
  </div>
}
