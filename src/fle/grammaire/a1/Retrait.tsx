import type {Picked} from '../../comprehension/questions'
import type {GrammarBatch} from '../questions'
import {confirmation,pratiqueGuichet} from './guichetEcole'
import {etape} from './parcours'
import './ecole.css'

const exemples:Record<number,string>={
  351:'Est-ce que je dois signer ? → Oui ou non. Où dois-je signer ? → Un lieu.',
  352:'Badge → Quand est-ce que je peux retirer mon badge ?',
  353:'Je dois joindre une photo au dossier. → Est-ce que je dois joindre une photo au dossier ?',
  354:'Combien coûte la carte, s’il vous plaît ? Où puis-je la retirer ?',
}
export function Retrait({id,draw,correction,batch,quantity,practice,start}:{
  id:number,draw:number,correction:boolean,batch?:GrammarBatch,quantity?:number,practice?:Picked,start?:number
}){
  const [,,initial,,critere]=etape('inscription',id)!
  const {offset,length}=batch??{offset:0,length:quantity??initial}
  const serie=pratiqueGuichet(id,draw,quantity,start).select(practice).slice(offset,offset+length)
  const ligne=(texte:string)=>correction?<div className="fd-key">{texte}</div>:<div className="fle-line"/>
  return <div className="ft-guichet fge-ecole" data-atelier={id}>
    {!offset&&<div><b>Exemple</b> · {exemples[id]}</div>}
    {serie.map(({ref,texte:[a,b],inverse},i)=><div className="fge-ligne" key={ref} data-case={'inscription/'+id+'/'+ref}>
      <b className="fle-num">{offset+i+1}.</b>
      {id===351?<div>
        <div>A. {inverse?b+' ?':confirmation(a)}</div>
        <div>B. {inverse?confirmation(a):b+' ?'}</div>
        <div className="fge-cases">{['A','B'].map((choix,j)=>
          <span key={choix} className={correction&&inverse===!!j?'fd-key':''}>
            {correction&&inverse===!!j?'☑':'☐'} {choix}
          </span>)}</div>
        {correction&&<div className="fd-key">L’autre question demande {b.startsWith('Quand')?'un moment':b.startsWith('Où')?'un lieu':'un prix'}.</div>}
      </div>:id===352?<div>
        <div className="fge-note"><b>À retirer</b> · {a}<br/><b>Date de retrait</b> · ?</div>
        {ligne('Quand est-ce que je peux retirer '+a+' ?')}
      </div>:id===353?<div>
        <div>{a}.</div>
        {ligne(confirmation(a))}
      </div>:<div>
        <div className="fge-note"><b>Au guichet</b> · Vous demandez {a}.</div>
        {ligne('Combien coûte '+a+', s’il vous plaît ?')}
        {ligne('Pouvez-vous me dire où retirer '+a+' ?')}
      </div>}
    </div>)}
    {correction&&<p className="fd-key">{critere}</p>}
  </div>
}
