import type {Picked} from '../../comprehension/questions'
import type {GrammarBatch} from '../questions'
import {cap} from './support'
import {groupeClasse,pratiqueClasse} from './duoClasse'
import {etape} from './parcours'
import './residence.css'

const exemples:Record<number,string>={
  301:'Regardons le tableau. → C. Je regarde aussi.',
  302:'Écoute la phrase. → Écoutez la phrase.',
  303:'Écoutez la phrase. → Écoutons la phrase.',
  304:'Lire le début, puis choisir la suite → Lis le début. Choisissons la suite.',
}
export function DuoClasse({id,draw,correction,batch,quantity,practice,start}:{
  id:number,draw:number,correction:boolean,batch?:GrammarBatch,quantity?:number,practice?:Picked,start?:number
}){
  const [,,initial,,critere]=etape('vieClasse',id)!
  const {offset,length}=batch??{offset:0,length:quantity??initial}
  const serie=pratiqueClasse(id,draw,quantity,start).select(practice).slice(offset,offset+length)
  const ligne=(texte:string)=>correction?<div className="fd-key">{texte}</div>:<div className="fle-line"/>
  return <div className="ft-guichet fgi-immeuble" data-atelier={id}>
    {id===301&&<div className="fgi-scenes">{groupeClasse.map(([titre,image],i)=>
      <div key={titre}><img src={image} alt={titre}/><b>{'ABC'[i]}</b> · {titre}</div>
    )}</div>}
    {!offset&&<div><b>Exemple</b> · {exemples[id]}</div>}
    {serie.map(({ref,texte:[a,b,c,d]},i)=><div className="fgi-ligne" key={ref} data-case={'vieClasse/'+id+'/'+ref}>
      <b className="fle-num">{offset+i+1}.</b>
      {id===301?<div className="fgi-lettre">
        <span>{a}</span>
        <span className="fle-blank">{correction&&<b className="fd-key">{'ABC'[groupeClasse.findIndex(([qui])=>qui===b)]}</b>}</span>
      </div>:id===304?<div>
        <div><b>Votre partenaire</b> · {cap(a)}</div>{ligne(c)}
        <div><b>Vous deux</b> · {cap(b)}</div>{ligne(d)}
      </div>:<div>
        <div>{a}</div>{ligne(b)}
      </div>}
    </div>)}
    {correction&&<p className="fd-key">{critere}</p>}
  </div>
}
