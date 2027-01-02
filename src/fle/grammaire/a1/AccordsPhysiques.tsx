import type { Picked } from '../../comprehension/questions'
import { GoodForm } from '../GoodForm'
import { WritingCard } from '../OriginePage'
import type { GrammarBatch } from '../questions'
import { exemplePhysique, pratiquePhysique } from './physique'
import './physique.css'

type Ligne=typeof exemplePhysique
function Fiche({personne,numero,correction}:{personne:Ligne,numero?:number,correction:boolean}){
  return <WritingCard image={personne.image!} name={personne.question} number={numero} correction={correction}
    details={[['Personne',personne.reponse],['Cheveux',personne.cheveux!],['Yeux',personne.yeux!]]}
    answers={personne.phrases!}/>
}

function Phrase({r,id,correction}:{r:Ligne,id:number,correction:boolean}){
  if(id===1401){
    const fin=r.question.match(/(\p{L}+)([.?!]?)$/u)
    const texte=fin?r.question.slice(0,fin.index):r.question
    const pos=texte.indexOf(r.reponse)
    return <div>{correction && pos>=0 ? <>
      {texte.slice(0,pos)}<u className="fd-key">{r.reponse}</u>{texte.slice(pos+r.reponse.length)}
    </>:texte}{fin && <><b>{fin[1]}</b>{fin[2]}</>}</div>
  }
  if(id===1402 || id===1403){
    const [avant,apres]=r.question.split('…')
    return <div>{avant}<span className="fle-blank">{correction && <b className="fd-key">{r.reponse}</b>}</span>{apres} ({r.indice})</div>
  }
  const lignes=id===1405 ? r.reponse.split(/(?<=\.) (?=Il|Elle)/) : [r.reponse]
  return <div>
    {r.question}{id===1405 && <b className="fp-nouveau"> → {r.indice}</b>}
    {lignes.map((ligne,i)=><div key={i} className="fle-line">{correction && <span className="fd-key">{ligne}</span>}</div>)}
  </div>
}

export function AccordsPhysiques({id,draw,correction,batch,quantity,practice}:{
  id:number,draw:number,correction:boolean,batch?:GrammarBatch,quantity?:number,practice?:Picked
}){
  const bank=pratiquePhysique(id,draw,quantity)
  const {offset,length}=batch??{offset:0,length:bank.pool.defaults!.length}
  const rows=bank.select(practice).slice(offset,offset+length)
  if(id===1407)return <div className="fo-profiles">
    {!offset && <Fiche personne={exemplePhysique} correction/>}
    {rows.map((r,i)=><Fiche key={i} personne={r} numero={offset+i+1} correction={correction}/>)}
  </div>
  if(id===1404)return <div className="fd-good-forms">{rows.map((r,i)=>
    <GoodForm key={i} number={offset+i+1} prompt={r.question} answer={r.reponse} words={r.choix!} correction={correction}/>)}</div>
  return <div className="fp-accords" data-atelier={id}>
    {rows.map((r,i)=><div key={i}>
      <b className="fle-num">{offset+i+1}.</b><Phrase r={r} id={id} correction={correction}/>
    </div>)}
  </div>
}
