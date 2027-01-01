import type { Situation } from '../model'
import { Choices } from '../Choices'
import { ordered } from '../../dossier/worksheet'
import { positions } from '../../vocabulaire/description'

type Props={cases:Situation[],offset:number,id:number,hints:boolean,correction:boolean,draw:number}
export function Reperage({cases,offset,id,hints,correction,draw}:Props) {
  const aide=id===4 || id===7 && hints
  return <>
    {aide && !offset && <div className="ft-model">
      Exemple · Où est le canari ? → Il est sur la cage.
    </div>}
    {cases.map((c,i)=>{
      const [repere,question]=c.hint!.split(' • ')
      const carte=positions.find(card=>card.word===repere)!
      return <div key={c.id} className="ft-reception" data-case={c.id}>
        <div className="ft-outil">
          <img src={carte.image} alt={carte.note}/>
          <div><b className="fle-num">{offset+i+1}.</b> Mot de lieu · <b>{repere}</b></div>
        </div>
        <div>– {question}</div>
        {aide && <Choices words={ordered([c.answer,c.wrong,c.other],draw+offset+i)} balanced/>}
        <div>– {id===8?<b>{c.wrong}</b>:<span className="fle-blank">{correction && <b className="fd-key">{c.answer}</b>}</span>}{c.gap.slice(1)}</div>
        {id===8 && <>
          <div className="fle-line">{correction && <b className="fd-key">{c.full}</b>}</div>
          {!correction && <div className="fle-line"/>}
        </>}
        {correction && <div>{c.reason}</div>}
      </div>
    })}
  </>
}
