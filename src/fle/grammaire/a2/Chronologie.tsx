import type { Situation } from '../model'
import { Choices } from '../Choices'
import { ordered } from '../../dossier/worksheet'

type Props = { cases:Situation[],offset:number,correction:boolean,id:number,hints:boolean,draw:number }

export function Chronologie({cases,offset,correction,id,hints,draw}:Props) {
  const groupes=[...new Set(cases.map(c=>c.answer))]
  const aide=id===4 || (id===7 && hints)
  return <>
    {aide && !offset && <div className="ft-model">
      Exemple · Je compare les forfaits. → J’ai comparé les forfaits.
    </div>}
    {aide && groupes.length>1 && <Choices words={ordered(groupes,draw)} balanced/>}
    {cases.map((c,i)=>{
      const [debut,fin]=c.gap.split('…')
      const [depart,present]=c.hint!.split(' Verbe au présent · ')
      return <div className="ft-pair" key={c.id} data-case={c.id}>
        <div><b className="fle-num">{offset+i+1}.</b> {depart}</div>
        {id===8 ? <>
          <div>{debut}<b>{c.wrong}</b>{fin}</div>
          <div className="fle-line">{correction && <b className="fd-key">{c.full}</b>}</div>
        </> : <>
          <div>Au présent · {present}</div>
          <div>{debut}<span className="fle-blank">{correction && <b className="fd-key">{c.answer}</b>}</span>{fin}</div>
        </>}
        {correction && <div>{c.reason}</div>}
      </div>
    })}
  </>
}
