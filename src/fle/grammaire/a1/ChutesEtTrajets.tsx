import type { Situation } from '../model'
import { Choices } from '../Choices'
import { ordered } from '../../dossier/worksheet'

type Props={unit:string,cases:Situation[],offset:number,id:number,hints:boolean,correction:boolean,draw:number}
export function ChutesEtTrajets({unit,cases,offset,id,hints,correction,draw}:Props) {
  const chute=unit==='blessures'
  const aide=id===4 || id===7 && hints
  return <>
    {aide && !offset && <div className="ft-model">Exemple · {chute?
      'Deux amies racontent leur chute. → Nous sommes tombées à la patinoire.':
      'Où est-ce que je dois aller ? → Vous devez passer devant le parc.'}</div>}
    {cases.map((c,i)=>{
      const [debut,fin]=c.gap.split('…')
      return <div key={c.id} className={chute?'ft-pair':'ft-reception'} data-case={c.id}>
        <div><b className="fle-num">{offset+i+1}.</b> {c.hint}</div>
        {aide && <Choices words={ordered([c.answer,c.wrong,c.other],draw+offset+i)} balanced/>}
        <div>{!chute && '– '}{debut}{id===8?<b>{c.wrong}</b>:<span className="fle-blank">{correction && <b className="fd-key">{c.answer}</b>}</span>}{fin}</div>
        {id===8 && <>
          <div className="fle-line">{correction && <b className="fd-key">{c.full}</b>}</div>
          {!correction && <div className="fle-line"/>}
        </>}
        {correction && <div>{c.reason}</div>}
      </div>
    })}
  </>
}
