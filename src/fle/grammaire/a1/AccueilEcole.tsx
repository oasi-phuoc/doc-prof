import type { Situation } from '../model'
import { Choices } from '../Choices'
import { ordered } from '../../dossier/worksheet'

type Props={unit:string,cases:Situation[],offset:number,id:number,hints:boolean,correction:boolean,draw:number}
const exemples:Record<string,string>={
  'a1-l07':'Mardi. → Quel jour est la sortie de classe ?',
  campus:'Au rez-de-chaussée. → À quel étage est la cantine ?',
  inscription:'Quinze francs. → Combien coûte la carte de bus ?',
}
export function AccueilEcole({unit,cases,offset,id,hints,correction,draw}:Props) {
  const aide=id===4 || id===7 && hints
  return <>
    {aide && !offset && <div className="ft-model">Exemple · {exemples[unit]}</div>}
    {cases.map((c,i)=>{
      const fin=c.gap.slice(1)
      const question=id===8 ? <><b>{c.wrong}</b>{fin}</> :
        <><span className="fle-blank">{correction && <b className="fd-key">{c.answer}</b>}</span>{fin}</>
      return <div className={unit==='a1-l07'?'ft-pair':'ft-reception'} data-case={c.id} key={c.id}>
        {unit==='inscription' ? <>
          <div><b className="fle-num">{offset+i+1}.</b> {question}</div>
          <div>Au guichet · {c.hint?.split(' • ')[1]}</div>
        </> : <>
          <div><b className="fle-num">{offset+i+1}.</b> {unit==='a1-l07'?'Agenda':'Accueil'} · {c.hint}</div>
          <div>{question}</div>
        </>}
        {aide && <Choices words={ordered([c.answer,c.wrong,c.other],draw+offset+i)} balanced/>}
        {id===8 && <>
          <div className="fle-line">{correction && <b className="fd-key">{c.full}</b>}</div>
          {!correction && <div className="fle-line"/>}
        </>}
        {correction && <div>{c.reason}</div>}
      </div>
    })}
  </>
}
