import type { Situation } from '../model'
import { Choices } from '../Choices'
import { ordered } from '../../dossier/worksheet'

type Props={unit:string,cases:Situation[],offset:number,id:number,hints:boolean,correction:boolean,draw:number}
export function DemandesBureau({unit,cases,offset,id,hints,correction,draw}:Props) {
  const aide=id===4 || id===7 && hints
  const besoins=unit==='outilsBureau'
  return <>
    {aide && !offset && <div className="ft-model">Exemple · {besoins?
      'Je dois imprimer. → J’ai besoin d’une imprimante.':
      'Le téléphone sonne. → Je vais répondre.'}</div>}
    {cases.map((c,i)=>{
      const [debut,fin]=c.gap.split('…')
      const groupes=besoins?['d’un','d’une','de']:[c.answer,c.wrong,c.other]
      return <div className={besoins?'ft-reception':'ft-pair'} data-case={c.id} key={c.id}>
        <div><b className="fle-num">{offset+i+1}.</b> {c.cue.split(' '+c.source)[0]}</div>
        {aide && <Choices words={ordered(groupes,draw+offset+i)} balanced/>}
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
