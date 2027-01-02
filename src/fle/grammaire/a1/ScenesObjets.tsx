import { AnswerBox } from '../../AnswerBox'
import type { Picked } from '../../comprehension/questions'
import type { GrammarBatch } from '../questions'
import { pratiqueScene } from './objetsScene'
import './lieux.css'

export function ScenesObjets({id,draw,correction,batch,quantity,practice}:{
  id:number,draw:number,correction:boolean,batch?:GrammarBatch,quantity?:number,practice?:Picked
}) {
  const bank=pratiqueScene(id,draw,quantity)
  const {offset,length}=batch??{offset:0,length:bank.pool.defaults!.length}
  const rows=bank.select(practice).slice(offset,offset+length)
  return <div className="fl-objets" data-atelier={id}>
    <img src={bank.image} alt="Scène à observer pour répondre aux questions"/>
    {rows.map(({prompt,answer,solution},i)=><div key={i} className="fl-ligne">
      <b className="fle-num">{offset+i+1}.</b>
      <div>
        {id===107 ? <>
          <div className="fl-verifier"><span>{prompt}</span>
            {['Vrai','Faux'].map(label=><span key={label}><AnswerBox checked={correction && answer===label}/> {label}</span>)}
          </div>
          {correction && answer==='Faux' && <p className="fd-key">{solution}</p>}
        </> : <>
          <div>{prompt}</div>
          <div className="fle-line">{correction && <b className="fd-key">{answer}</b>}</div>
        </>}
      </div>
    </div>)}
  </div>
}
