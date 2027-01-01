import type {Picked} from '../../comprehension/questions'
import type {GrammarBatch} from '../questions'
import {cap} from './support'
import {formule,interdit,permis,pratiqueAnimal,type PanneauAnimal} from './zoneAnimaux'
import {etape} from './parcours'
import './residence.css'

const exemples:Record<number,string>={
  291:'Chien barré → Vous ne pouvez pas entrer dans la cour avec un chien.',
  292:'Promener un chien → Au jardin, vous pouvez. Dans le hall, vous ne pouvez pas.',
  293:'Je peux venir avec un chat ? (autorisé) → Oui, vous pouvez venir avec un chat.',
  294:'Le jardin ouvre aux chiens en laisse. → Vous pouvez entrer dans le jardin avec un chien en laisse.',
}
function Regle({r,id,inverse,correction}:{r:PanneauAnimal,id:number,inverse:boolean,correction:boolean}){
  const [action,lieu,statut]=r.texte
  const dessin=(autorise:boolean)=><div className="fgi-signe" data-acces={autorise?permis:interdit}>
    <img src={r.image} alt={r.animal+' · '+(autorise?permis:interdit)}/>
  </div>
  const ligne=(texte:string)=>correction?<div className="fd-key">{texte}</div>:<>
    <div className="fle-line"/>{texte.length>54&&<div className="fle-line"/>}
  </>
  if(id===291)return <div className="fgi-regle">
    {dessin(statut===permis)}
    <div>
      {(inverse?['Vous ne pouvez pas','Vous pouvez']:['Vous pouvez','Vous ne pouvez pas']).map(forme=>{
        const phrase=forme+' '+action+' '+lieu+'.'
        return <div key={forme}>{correction&&forme===formule(statut)?<b className="fd-key">☒ {phrase}</b>:'☐ '+phrase}</div>
      })}
    </div>
  </div>
  if(id===292){
    const paire=[[lieu,permis],[statut,interdit]]
    return <>
      <div>{cap(action)}</div>
      {(inverse?paire.reverse():paire).map(([zone,sens])=><div className="fgi-deux" key={zone}>
        <span className="fgi-fait">{cap(zone)} · {sens}</span>
        <span>Vous <span className="fle-blank">{correction&&<b className="fd-key">{formule(sens).slice(5)}</b>}</span>.</span>
      </div>)}
    </>
  }
  const oui=statut===permis
  if(id===293)return <>
    <div><span className="fgi-fait">{statut}</span> Je peux {action} {lieu} ?</div>
    {ligne((oui?'Oui, ':'Non, ')+formule(statut).toLowerCase()+' '+action+' '+lieu+'.')}
  </>
  return <><div>Avant · {formule(oui?interdit:permis)} {action} {lieu}.</div>
    <div className="fgi-regle">{dessin(oui)}<b>Maintenant · {statut.toLowerCase()}</b></div>
    {ligne(formule(statut)+' '+action+' '+lieu+'.')}
  </>
}
export function ZoneAnimaux({id,draw,correction,batch,quantity,practice,start}:{
  id:number,draw:number,correction:boolean,batch?:GrammarBatch,quantity?:number,practice?:Picked,start?:number
}){
  const [,,initial,,critere]=etape('animaux',id)!
  const {offset,length}=batch??{offset:0,length:quantity??initial}
  const serie=pratiqueAnimal(id,draw,quantity,start).select(practice).slice(offset,offset+length)
  return <div className="ft-guichet fgi-immeuble" data-atelier={id}>
    {!offset&&<div><b>Exemple</b> · {exemples[id]}</div>}
    {serie.map((r,i)=><div className="fgi-ligne" key={r.ref} data-case={'animaux/'+id+'/'+r.ref}>
      <b className="fle-num">{offset+i+1}.</b>
      <div><Regle id={id} r={r} correction={correction} inverse={(offset+i+draw)%2===1}/></div>
    </div>)}
    {correction&&<p className="fd-key">{critere}</p>}
  </div>
}
