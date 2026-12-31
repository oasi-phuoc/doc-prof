import type { Situation } from '../model'
import { Choices } from '../Choices'
import { ordered } from '../../dossier/worksheet'

type Props={unit:string,cases:Situation[],offset:number,id:number,hints:boolean,correction:boolean,draw:number}
export function NegationStage({unit,cases,offset,id,hints,correction,draw}:Props) {
  const aide=id===4 || id===7 && hints
  const fournil=unit==='boulangerieA2'
  return <>
    {aide && !offset && <div className="ft-model">Exemple · {fournil?
      'Je fabrique encore des biscuits. → Non, je ne fabrique plus de biscuits.':
      'Il travaille parfois de nuit. → Non, il ne travaille jamais de nuit.'}</div>}
    {cases.map((c,i)=>{
      const [debut,fin]=c.gap.split('…')
      const situation=c.cue.split(' '+c.source)[0]
      return <div className={fournil?'ft-reception':'ft-pair'} data-case={c.id} key={c.id}>
        <div><b className="fle-num">{offset+i+1}.</b> {situation}</div>
        {id===4 || id===7 ? <div>{fournil?'Un collègue dit':'On a noté'} « {c.source} »</div> : <div>{c.hint}.</div>}
        {aide && <Choices words={ordered(['pas','plus','jamais'],draw+offset+i)} balanced/>}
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
