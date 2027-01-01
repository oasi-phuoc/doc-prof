import type {Picked} from '../../comprehension/questions'
import type {GrammarBatch} from '../questions'
import {cap} from './support'
import {pratiqueMateriel,quantiteObjet,outils} from './preparerAtelier'
import {etape} from './parcours'
import './ecole.css'

const exemples:Record<number,string>={
  331:'Découpez trois feuilles avec les ciseaux. « Avec les ciseaux » → Avec quoi ?',
  332:'On trace le trait avec quoi ? — Avec une règle.',
  333:'Tu peux me prêter une règle ? Vous pouvez me prêter une règle ?',
  334:'Pour découper du papier → Il faut combien de feuilles ? On découpe avec quoi ?',
}
export function Poste({id,draw,correction,batch,quantity,practice,start}:{
  id:number,draw:number,correction:boolean,batch?:GrammarBatch,quantity?:number,practice?:Picked,start?:number
}){
  const [,,initial,,critere]=etape('materiel',id)!
  const {offset,length}=batch??{offset:0,length:quantity??initial}
  const serie=pratiqueMateriel(id,draw,quantity,start).select(practice).slice(offset,offset+length)
  const ligne=(texte:string)=>correction?<div className="fd-key">{texte}</div>:<div className="fle-line"/>
  const trou=(texte:string)=><span className="fle-blank">{correction&&<b className="fd-key">{texte}</b>}</span>
  return <div className="ft-guichet fge-ecole" data-atelier={id}>
    {!offset&&<div><b>Exemple</b> · {exemples[id]}</div>}
    {serie.map(({ref,texte:[a,b,c,d,e]},i)=>{
      const outil=outils.find(r=>r.objet===b)
      const trousse=outils.filter(r=>r.objet!==b).slice(0,2)
      const cible=e==='Action'?0:e==='Outil'?1:2
      return <div className="fge-ligne" key={ref} data-case={'materiel/'+id+'/'+ref}>
        <b className="fle-num">{offset+i+1}.</b>
        {id===331?<div>
          <div>{cible===0?<u>{a}</u>:a} {cible===2?<u>{b}</u>:b} {c} {cible===1?<u>avec {d}</u>:'avec '+d}.</div>
          <div className="fge-choix">{['Quoi','Avec quoi',cap(quantiteObjet(c))].map((mot,j)=>
            <span key={mot} className={correction&&cible===j?'fd-key':''}>{correction&&cible===j?'☑':'☐'} {mot} ?</span>)}</div>
        </div>:id===332?<div>
          {cible===0?<div>On fait {trou('quoi')} ? — On {a} {b} {c}.</div>:
            cible===1?<div>On {a} {b} {c} {trou('avec quoi')} ? — Avec {d}.</div>:
              <div>Il faut {trou(quantiteObjet(c).slice(0,-c.length).trim())}{quantiteObjet(c).endsWith('’'+c)?'':' '}{c} ? — {cap(b)}.</div>}
        </div>:id===333?<div>
          <div className="fge-trousse"><img src={outil?.image} alt={b}/><div>
            <div><b>Pour {a}</b> · {b}</div>
            <div><b>Dans ma trousse</b> · {trousse.map(r=>r.objet).join(' et ')}</div>
          </div></div>
          <div className="fge-bulle"><b>À un ami</b>{ligne('Tu peux me prêter '+b+' ?')}</div>
          <div className="fge-bulle"><b>Au professeur</b>{ligne('Vous pouvez me prêter '+b+' ?')}</div>
        </div>:<div>
          <div className="fge-note"><b>Atelier</b> · On {a} des {b}.</div>
          {ligne('Il faut '+quantiteObjet(b)+' ?')}
          {ligne('On '+a+' avec quoi ?')}
        </div>}
      </div>
    })}
    {correction&&<p className="fd-key">{critere}</p>}
  </div>
}
