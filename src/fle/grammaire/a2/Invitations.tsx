import type { Situation } from '../model'
import { Choices } from '../Choices'
import { ordered } from '../../dossier/worksheet'

type Props={unit:string,cases:Situation[],offset:number,id:number,hints:boolean,correction:boolean,draw:number}
export function Invitations({unit,cases,offset,id,hints,correction,draw}:Props) {
  const aide=id===4 || id===7 && hints
  const amis=unit==='piqueNiqueA2'
  return <>
    {aide && !offset && <div className="ft-model">Exemple · {amis?
      'À une amie, pouvoir au présent → Tu peux apporter une nappe ?':
      'Au comité, pouvoir au conditionnel → Pourriez-vous préciser le lieu ?'}</div>}
    {cases.map((c,i)=>{
      const fin=c.gap.slice(1)
      const note=c.cue.split(' '+c.hint+' • ')[0]
      const choix=ordered([c.answer,c.wrong,c.other],draw+offset+i)
      return <div className={amis?'ft-reception':'ft-pair'} data-case={c.id} key={c.id}>
        <div><b className="fle-num">{offset+i+1}.</b> {note} <b>{c.hint}</b></div>
        {aide && <Choices words={choix} balanced/>}
        {id===8 ? <>
          <div><b>{c.other}</b>{fin}</div>
          <div className="fle-line">{correction && <b className="fd-key">{c.full}</b>}</div>
          {!correction && <div className="fle-line"/>}
        </> : <div><span className="fle-blank">{correction && <b className="fd-key">{c.answer}</b>}</span>{fin}</div>}
        {correction && <div>{c.reason}</div>}
      </div>
    })}
  </>
}
