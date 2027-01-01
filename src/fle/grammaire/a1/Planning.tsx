import type {Picked} from '../../comprehension/questions'
import type {GrammarBatch} from '../questions'
import {pratiqueCours,questionCours,questionsAgenda} from './planningCours'
import {etape} from './parcours'
import './ecole.css'

const exemples:Record<number,string>={
  311:'Quel jour ? → Mardi. À quelle heure ? → À 9 h. Combien de temps ? → 45 minutes.',
  312:'La pause dure quinze minutes. → Combien de temps dure la pause ?',
  313:'Le cours commence à quelle heure ? → À quelle heure est-ce que le cours commence ?',
  314:'La dictée commence quel jour ? À quelle heure commence la dictée ?',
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
    {serie.map(({ref,ordre,texte:[a,b,c,d]},i)=><div className="fge-ligne" key={ref} data-case={'a1-l07/'+id+'/'+ref}>
      <b className="fle-num">{offset+i+1}.</b>
      {id===311?<div>
        <b>{a}</b>
        <div className="fge-planning">{questionsAgenda.map((mot,j)=>
          <div key={mot}><span><b>{'ABC'[j]}.</b> {mot} ? •</span>
            <span>{correction&&<b className="fd-key">{ordre.indexOf(j)+1}</b>}</span>
            <span>• <b>{j+1}.</b> {[b,'à '+c,d][ordre[j]]}</span>
          </div>
        )}</div>
      </div>:id===312?<div>
        <div>— {trou(c)} {a} — {b}</div>
      </div>:id===313?<div>
        <div>{questionCours(a,b)}</div>{ligne(questionCours(a,b,true))}
      </div>:<div>
        <div className="fge-note"><b>Agenda</b> · {a} · Jour ? Heure ?</div>
        {ligne(questionCours(a,questionsAgenda[0]))}
        {ligne(questionCours(a,questionsAgenda[1]))}
      </div>}
    </div>)}
    {correction&&<p className="fd-key">{critere}</p>}
  </div>
}
