import type { Situation } from '../model'
import { Choices } from '../Choices'
import { ordered } from '../../dossier/worksheet'

type Props={unit:string,cases:Situation[],offset:number,id:number,hints:boolean,correction:boolean,draw:number}
export function FilMetier({unit,cases,offset,id,hints,correction,draw}:Props) {
  const aide=id===4 || id===7 && hints
  const couture=unit==='creationA2'
  return <>
    {aide && !offset && <div className="ft-model">Exemple · {couture?
      'Je mesure → Je trace → Je coupe. Ensuite, je trace.':
      'Je lis → Je compte → Je vérifie. Enfin, je vérifie.'}</div>}
    {cases.map((c,i)=>{
      const action=c.gap.slice(1)
      return <div className={couture?'ft-reception':'ft-pair'} data-case={c.id} key={c.id}>
        <div><b className="fle-num">{offset+i+1}.</b> {c.source}</div>
        {aide && <Choices words={ordered(['D’abord','Ensuite','Enfin'],draw+offset+i)} balanced/>}
        {id===8 ? <>
          <div><b>{c.wrong}</b>{action}</div>
          <div className="fle-line">{correction && <b className="fd-key">{c.full}</b>}</div>
        </> : <div><span className="fle-blank">{correction && <b className="fd-key">{c.answer}</b>}</span>{action}</div>}
        {correction && <div>{c.reason}</div>}
      </div>
    })}
  </>
}
