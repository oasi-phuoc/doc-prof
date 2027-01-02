import type { Picked } from '../../comprehension/questions'
import type { GrammarBatch } from '../questions'
import { Choices } from '../Choices'
import { formes, pratiqueFormesLieu } from './formesLieu'
import { pratiqueLieu, type LigneLieu } from './atelierLieux'
import { dessin, vues, type Vue } from './lieux'
import { etape } from './parcours'
import './lieux.css'

type Pointage='cible'|'repere'|'groupe'
export function VueLieu({vue,pointe,avant=false}:{vue:Vue,pointe?:Pointage,avant?:boolean}) {
  const cible=Array.from({length:vue.nombre},(_,i)=>
    <span key={i} className={pointe==='groupe' || (pointe==='cible' && !i)?'fl-pointe':undefined}>
      {!avant && <img src={dessin(vue.cible)} alt={vue.cible[1]}/>}
    </span>)
  const repere=<span className={pointe==='repere'?'fl-pointe':undefined}>
    <img src={dessin(vue.repere)} alt={vue.repere[1]}/>
  </span>
  return <div className="fl-vue">
    {vue.cote==='gauche'?cible:repere}
    {vue.cote==='droite'?cible:repere}
  </div>
}

function Consulter({r,correction}:{r:LigneLieu,correction:boolean}) {
  const reponses=r.inverse?[r.solution,r.reponse]:[r.reponse,r.solution]
  return <>
    <VueLieu vue={r.vue} pointe="cible"/>
    <div className="fa-relier">{[r.question,r.suite].map((question,i)=><div key={i}>
      <span>{question} •</span>
      <span>{correction && <b className="fd-key">{r.inverse!==!!i?'B':'A'}</b>}</span>
      <span>• <b>{'AB'[i]}.</b> {reponses[i]}</span>
    </div>)}</div>
  </>
}

function Comparer({r,correction}:{r:LigneLieu,correction:boolean}) {
  return <div className="fl-double">
    {[r.inverse,!r.inverse].map(inventaire=><div key={String(inventaire)}>
      <VueLieu vue={r.vue} pointe={inventaire?undefined:'cible'}/>
      {inventaire && <>{r.lieu[0].toUpperCase()+r.lieu.slice(1)}, </>}
      <span className="fle-blank">{correction && <b className="fd-key">{inventaire?r.solution:r.reponse}</b>}</span>
      {' '}{inventaire?r.suite:r.question}
    </div>)}
  </div>
}

function Ligne({r,id,correction}:{r:LigneLieu,id:number,correction:boolean}) {
  if(id===101) return <Consulter r={r} correction={correction}/>
  if(id===102) return <div className="fl-choix">
    <VueLieu vue={r.vue} pointe={r.inverse?'cible':undefined}/>
    <div>{r.question}<p>
      {correction?<b className="fd-key">{r.reponse}</b>:<span className="fd-verb-choices">{r.vue.cote==='droite'?'C’est / Il y a':'Il y a / C’est'}</span>} {r.suite}.
    </p>{correction && <p>{r.solution}</p>}</div>
  </div>
  if(id===103) return <Comparer r={r} correction={correction}/>
  return <>
    {id===104?<div className="fl-double">
      <div>A<VueLieu vue={r.vue}/></div>
      <div>B<VueLieu vue={r.vue} avant/></div>
    </div>:<VueLieu vue={r.vue} pointe={id===106?'repere':'cible'}/>}
    {id===104?<p>Repère · {r.question}</p>:id===105?<>
      <p>Légende · {r.suite}</p>
      <p>{r.question}</p>
    </>:null}
    {id===106 ? [[r.question,r.reponse],[r.suite,r.solution]].map(([label,answer],i)=>
      <div className="fl-answer" key={i}><span>{label}</span><div className="fle-line">{correction && <b className="fd-key">{answer}</b>}</div></div>
    ) : <div className="fle-line">{correction && <b className="fd-key">{r.reponse}</b>}</div>}
  </>
}

type PropsLieu={
  id:number,draw:number,correction:boolean,batch?:GrammarBatch,quantity?:number,practice?:Picked,start?:number
}

export function FormesLieu({id,draw,correction,batch,quantity,practice,start}:PropsLieu) {
  const [,,initial]=etape('descriptionLieu',id)!
  const {offset,length}=batch ?? {offset:0,length:quantity??initial}
  const lignes=pratiqueFormesLieu(id,draw,quantity,start).select(practice).slice(offset,offset+length)
  return <div className="ft-guichet fl-lieux fl-formes" data-atelier={id}>
    {id===99 && <Choices words={formes}/>}
    {lignes.map(({index,phrase,answer},i)=>{
      const [avant,apres]=phrase.split('…')
      const forme=(mot:string)=>!avant.trim() || /[.!?]\s*$/.test(avant) ? mot : mot.toLowerCase()
      return <div className="fl-ligne" key={index} data-case={'formes/'+index}>
        <b className="fle-num">{offset+i+1}.</b>
        <div>{avant}{id===98
          ? <span className="fd-verb-choices">{formes.map((mot,k)=><span key={mot}>{k>0 && ' / '}{correction && mot===answer ? <u>{forme(mot)}</u> : forme(mot)}</span>)}</span>
          : <span className="fle-blank">{correction && <b className="fd-key">{forme(answer)}</b>}</span>}{apres}</div>
      </div>
    })}
  </div>
}

export function ScenesLieu({id,draw,correction,batch,quantity,practice,start}:PropsLieu) {
  const [,,initial,,critere]=etape('descriptionLieu',id)!
  const {offset,length}=batch ?? {offset:0,length:quantity??initial}
  const serie=pratiqueLieu(id,draw,quantity,start).select(practice).slice(offset,offset+length)
  return <div className="ft-guichet fl-lieux" data-atelier={id}>
    {serie.map((r,i)=><div className="fl-ligne" key={i} data-case={'lieu/'+id+'/'+vues.indexOf(r.vue)}>
      <b className="fle-num">{offset+i+1}.</b>
      <div><Ligne r={r} id={id} correction={correction}/></div>
    </div>)}
    {correction && <p className="fd-key">{critere}</p>}
  </div>
}
