import type {Picked} from '../../comprehension/questions'
import type {GrammarBatch} from '../questions'
import {pratiqueCours,questionCours,questionsAgenda} from './planningCours'
import {etape} from './parcours'
import './ecole.css'

const exemples:Record<number,string>={
  311:'La rencontre dure combien de temps ? → 30 min',
  312:'La pause dure quinze minutes. → Combien de temps dure la pause ?',
  313:'Le cours commence à quelle heure ? → À quelle heure est-ce que le cours commence ?',
  314:'La dictée commence quel jour ? → Jeudi.',
}
export function Planning({id,draw,correction,batch,quantity,practice,start}:{
  id:number,draw:number,correction:boolean,batch?:GrammarBatch,quantity?:number,practice?:Picked,start?:number
}){
  const [,,initial,,critere]=etape('a1-l07',id)!
  const {offset,length}=batch??{offset:0,length:quantity??initial}
  const serie=pratiqueCours(id,draw,quantity,start).select(practice).slice(offset,offset+length)
  const ligne=(texte:string)=>correction?<div className="fd-key">{texte}</div>:<div className="fle-line"/>
  const trou=(texte:string)=><span className="fle-blank">{correction&&<b className="fd-key">{texte}</b>}</span>
  return <div className="ft-guichet fge-ecole" data-atelier={id}>
    {!offset&&<div><b>Exemple</b> · {exemples[id]}</div>}
    {serie.map(({ref,texte:[a,b,c,d,e]},i)=><div className="fge-ligne" key={ref} data-case={'a1-l07/'+id+'/'+ref}>
      <b className="fle-num">{offset+i+1}.</b>
      {id===311?<div>
        <div>{questionCours(a,e)}</div>
        <div className="fge-planning">{[b,c,d].map((v,j)=>
          <span key={j} className={correction&&e===questionsAgenda[j]?'fd-key':''}>
            {correction&&e===questionsAgenda[j]?'☑':'☐'} {v}
          </span>
        )}</div>
      </div>:id===312?<div>
        <div>{trou(c)} {a}</div>
        <div><b>Secrétariat</b> · {b}</div>
      </div>:id===313?<div>
        <div>{questionCours(a,b)}</div>{ligne(questionCours(a,b,true))}
      </div>:<div>
        <div><b>A</b> · {a} · {b} à {trou(c)}</div>
        {ligne(questionCours(a,questionsAgenda[1]))}
        <div className="fge-coupe"><b>B</b> · {a} · {trou(b)} à {c}</div>
        {ligne(questionCours(a,questionsAgenda[0]))}
      </div>}
    </div>)}
    {correction&&<p className="fd-key">{critere}</p>}
  </div>
}
