import type { Situation } from '../model'
import { Choices } from '../Choices'
import { ordered } from '../../dossier/worksheet'

type Props={unit:string,cases:Situation[],offset:number,id:number,hints:boolean,correction:boolean,draw:number}
const exemple:Record<string,string>={
  autoA2:'La route est fermée. → La police vient de poser une barrière.',
  'a2-l02':'Le contrôleur est passé. → Nous venons de montrer nos billets.',
  locationAutoA2:'Action terminée à l’instant → Je viens de payer. Projet → Je vais payer.',
}

export function Deplacements({unit,cases,offset,id,hints,correction,draw}:Props) {
  const aide=id===4 || id===7 && hints
  const location=unit==='locationAutoA2'
  return <>
    {aide && !offset && <div className="ft-model">Exemple · {exemple[unit]}</div>}
    {cases.map((c,i)=>{
      const [debut,fin]=c.gap.split('…')
      const recent=c.answer.includes(' de') || c.answer.endsWith('d’')
      const moment=recent?'À l’instant':'Action prévue'
      const fait=c.hint!.slice(0,-moment.length-1)
      const formes=[c.answer,c.wrong,c.other]
      const annonce=unit==='a2-l02'
      return <div className={annonce?'ft-reception':'ft-pair'} key={c.id} data-case={c.id}>
        <div><b className="fle-num">{offset+i+1}.</b> {fait} {location && <b>{moment}</b>}</div>
        {aide && <Choices words={ordered(formes,draw+offset+i)} balanced/>}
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
