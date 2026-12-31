import type { Situation } from '../model'
import { Choices } from '../Choices'
import { ordered } from '../../dossier/worksheet'

type Props={unit:string,cases:Situation[],offset:number,id:number,hints:boolean,correction:boolean,draw:number}
export function LimitesPoste({unit,cases,offset,id,hints,correction,draw}:Props) {
  const aide=id===4 || id===7 && hints
  const depot=unit==='depotA2'
  return <>
    {aide && !offset && <div className="ft-model">Exemple · {depot?
      'Le carton est léger, mais il est fragile.':
      'Je suis libre le lundi. En revanche, je travaille le mardi.'}</div>}
    {cases.map((c,i)=>{
      const [debut,suite]=c.gap.split('…')
      return <div className={depot?'ft-reception':'ft-pair'} data-case={c.id} key={c.id}>
        <div><b className="fle-num">{offset+i+1}.</b> {c.hint} · {depot?'Au dépôt':'Changement d’horaire'}</div>
        {aide && <Choices words={ordered([c.answer,c.wrong,c.other],draw+offset+i)} balanced/>}
        {id===8 ? <>
          <div>{debut}<b>{c.wrong}</b>{suite}</div>
          <div className="fle-line">{correction && <b className="fd-key">{c.full}</b>}</div>
          {!correction && <div className="fle-line"/>}
        </> : <div>{debut}<span className="fle-blank">{correction && <b className="fd-key">{c.answer}</b>}</span>{suite}</div>}
        {correction && <div>{c.reason}</div>}
      </div>
    })}
  </>
}
