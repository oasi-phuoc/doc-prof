import type {Picked} from '../../comprehension/questions'
import type {GrammarBatch} from '../questions'
import {pratiqueAccueil} from './orientation'
import {etape} from './parcours'
import './ecole.css'

const exemples:Record<number,string>={
  321:'Au premier étage. → Où ? Prenez l’escalier. → Comment ?',
  322:'À quel étage est le secrétariat ? Dans quelle salle est le cours ?',
  323:'En salle 12. → Dans quelle salle a lieu le cours ?',
  324:'Où est la bibliothèque ? Comment y aller depuis l’entrée ?',
}
export function ReperesEcole({id,draw,correction,batch,quantity,practice,start}:{
  id:number,draw:number,correction:boolean,batch?:GrammarBatch,quantity?:number,practice?:Picked,start?:number
}){
  const [,,initial,,critere]=etape('campus',id)!
  const {offset,length}=batch??{offset:0,length:quantity??initial}
  const serie=pratiqueAccueil(id,draw,quantity,start).select(practice).slice(offset,offset+length)
  const ligne=(texte:string)=>correction?<div className="fd-key">{texte}</div>:<div className="fle-line"/>
  return <div className="ft-guichet fge-ecole" data-atelier={id}>
    {!offset&&<div><b>Exemple</b> · {exemples[id]}</div>}
    {serie.map(({ref,texte:[a,b,c]},i)=><div className="fge-ligne" key={ref} data-case={'campus/'+id+'/'+ref}>
      <b className="fle-num">{offset+i+1}.</b>
      {id===321?<div>
        <div>{a}</div>
        <div className="fge-cases">{['Où','Comment'].map(m=>
          <span key={m} className={correction&&m===b?'fd-key':''}>{correction&&m===b?'☑':'☐'} {m} ?</span>)}</div>
      </div>:id===322?<div>
        {b==='étage'?'À':'Dans'} {correction?<b className="fd-key">{b==='étage'?'quel':'quelle'}</b>:<b>(quel / quelle)</b>} {b} a lieu {a} ?
      </div>:id===323?<div>
        <div>— Comment venir pour {a} ?</div>
        <div>— {b}</div>
        {ligne('Dans quelle salle a lieu '+a+' ?')}
      </div>:<div>
        <div><b>Vous cherchez {a}.</b></div>
        <div className="fge-plan">
          <span>{c}</span><b>→</b><span>?</span>
          <span>{b}</span><b>↑</b><span>Mur</span>
          <b>Départ</b><b>↑</b><span>Entrée</span>
        </div>
        <div className="fge-bulle">{ligne('Où est '+a+' ?')}</div>
        <div className="fge-bulle">{ligne('Comment y aller depuis l’entrée ?')}</div>
      </div>}
    </div>)}
    {correction&&<p className="fd-key">{critere}</p>}
  </div>
}
