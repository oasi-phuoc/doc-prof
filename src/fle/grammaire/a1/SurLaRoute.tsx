import type { Situation } from '../model'
import { Choices } from '../Choices'
import { ordered } from '../../dossier/worksheet'

type Props={unit:string,cases:Situation[],offset:number,id:number,hints:boolean,correction:boolean,draw:number}

export function SurLaRoute({unit,cases,offset,id,hints,correction,draw}:Props) {
  const car=unit==='autocar'
  const aide=id===4 || id===7 && hints
  const formes=car?['Quels','Quelles']:['Quel','Quelle']
  return <>
    {aide && !offset && <div className="ft-model">Exemple · {car?
      'Le trajet du matin → Quels cols traversons-nous ?':
      'On part ensemble. → Quelle voiture est disponible ?'}</div>}
    {cases.map((c,i)=>{
      const fin=c.gap.slice(1)
      return <div key={c.id} className={car?'ft-reception':'ft-pair'} data-case={c.id}>
        <div><b className="fle-num">{offset+i+1}.</b> {car?<b>{c.hint}</b>:<>Message reçu · {c.hint}</>}</div>
        {aide && <Choices words={ordered(formes,draw+offset+i)}/>}
        <div>{car?'Au guide · ':'Ma réponse · '}{id===8?<b>{c.wrong}</b>:<span className="fle-blank">{correction && <b className="fd-key">{c.answer}</b>}</span>}{fin}</div>
        {id===8 && <>
          <div className="fle-line">{correction && <b className="fd-key">{c.full}</b>}</div>
          {!correction && <div className="fle-line"/>}
        </>}
        {correction && <div>{c.reason}</div>}
      </div>
    })}
  </>
}
