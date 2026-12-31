import type { Situation } from '../model'
import { Choices } from '../Choices'
import { ordered } from '../../dossier/worksheet'

type Props={unit:string,cases:Situation[],offset:number,id:number,hints:boolean,correction:boolean,draw:number}
const exemples:Record<string,string>={
  'a1-l05':'L’eau est froide. → Je peux utiliser la bouilloire.',
  reparateurs:'La vitre est cassée. → Le vitrier vient demain.',
  pannes:'Une lampe est cassée. → Nous prenons une ampoule.',
}
export function Intervention({unit,cases,offset,id,hints,correction,draw}:Props) {
  const aide=id===4 || id===7 && hints
  return <>
    {aide && !offset && <div className="ft-model">Exemple · {exemples[unit]}</div>}
    {cases.map((c,i)=>{
      const [debut,fin]=c.gap.split('…')
      return <div className={unit==='reparateurs'?'ft-reception':'ft-pair'} data-case={c.id} key={c.id}>
        <div><b className="fle-num">{offset+i+1}.</b> {c.cue.split(' '+c.source)[0]}</div>
        {aide && <Choices words={ordered([c.answer,c.wrong,c.other],draw+offset+i)} balanced/>}
        {id===8 ? <>
          <div>{debut}<b>{c.wrong}</b>{fin}</div>
          <div className="fle-line">{correction && <b className="fd-key">{c.full}</b>}</div>
          {!correction && <div className="fle-line"/>}
        </> : <div>{debut}<span className="fle-blank">{correction && <b className="fd-key">{c.answer}</b>}</span>{fin}</div>}
        {correction && <div>{c.reason}</div>}
      </div>
    })}
  </>
}
