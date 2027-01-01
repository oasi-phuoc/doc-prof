import type { Situation } from '../model'
import { Choices } from '../Choices'
import { ordered } from '../../dossier/worksheet'

type Props={unit:string,cases:Situation[],offset:number,id:number,hints:boolean,correction:boolean,draw:number}

export function EnGare({unit,cases,offset,id,hints,correction,draw}:Props) {
  const horaires=unit==='a1-l16'
  const aide=id===4 || id===7 && hints
  return <>
    {aide && !offset && <div className="ft-model">Exemple · {horaires?
      '– Quelle est la voie du train pour Morges ? – La voie trois.':
      'Tarifs → Quels billets coûtent moins cher le soir ?'}</div>}
    {cases.map((c,i)=>{
      const fin=c.gap.slice(1)
      return <div key={c.id} className={horaires?'ft-pair':'ft-reception'} data-case={c.id}>
        <div><b className="fle-num">{offset+i+1}.</b> {horaires?'Au guichet':<>Automate · <b>{c.hint}</b></>}</div>
        {aide && <Choices words={ordered(['Quel','Quelle','Quels','Quelles'],draw+offset+i)} balanced/>}
        <div>{horaires && '– '}{id===8?<b>{c.wrong}</b>:<span className="fle-blank">{correction && <b className="fd-key">{c.answer}</b>}</span>}{fin}</div>
        {horaires && <div>– {c.hint}</div>}
        {id===8 && <>
          <div className="fle-line">{correction && <b className="fd-key">{c.full}</b>}</div>
          {!correction && <div className="fle-line"/>}
        </>}
        {correction && <div>{c.reason}</div>}
      </div>
    })}
  </>
}
