import { Choices } from '../Choices'
import type { Situation } from '../model'
import { ordered } from '../../dossier/worksheet'

type Props = { cases:Situation[], offset:number, correction:boolean, id:number, hints:boolean, draw:number }

export function Guichet({ cases, offset, correction, id, hints, draw }:Props) {
  const choix = id===4 || (id===7 && hints)
  const groupes = [...new Set(cases.map(c=>c.answer))]
  return <div className="ft-guichet">
    {choix && !offset && <div className="ft-model">
      Exemple · Vous avez reçu votre carte ?<br/>Non, je <b>n’ai pas</b> reçu ma carte.
    </div>}
    {choix && <Choices words={ordered(groupes.length===1 ? [groupes[0],cases[0].other] : groupes,draw)} balanced/>}
    {cases.map((c,i)=>{
      const [debut,fin] = c.gap.split('…')
      const question = c.cue.slice(c.hint!.length).trim()
      return <div className="gs-fill" key={c.id} data-case={c.id}>
        <div><b className="fle-num">{offset+i+1}.</b> {c.hint}</div>
        <div>— {question}</div>
        {id===8 ? <>
          <div>— {debut}<b>{c.wrong}</b>{fin}</div>
          <div className="fle-line">{correction && <b className="fd-key">{c.full}</b>}</div>
        </> : <div>— {debut}<span className="fle-blank">{correction && <b className="fd-key">{c.answer}</b>}</span>{fin}</div>}
        {correction && <div>{c.reason}</div>}
      </div>
    })}
  </div>
}
