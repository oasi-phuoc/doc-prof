import type { Situation } from '../model'
import { Choices } from '../Choices'
import { ordered } from '../../dossier/worksheet'

type Props={unit:string,cases:Situation[],offset:number,id:number,hints:boolean,correction:boolean,draw:number}
const exemple:Record<string,string>={
  'a2-l03':'Le gérant veut un plan. Je • envoyer le plan → Je vais envoyer le plan.',
  visiteA2:'Le toit fuit. Quand est-ce que vous • faire les travaux → Quand est-ce que vous allez faire les travaux ?',
  demenagementA2:'Une chaise est cassée. À éviter • Tu • utiliser la chaise → Tu ne vas pas utiliser la chaise.',
}

export function Logements({unit,cases,offset,id,hints,correction,draw}:Props) {
  const aide=id===4 || id===7 && hints
  const transfert=unit==='demenagementA2'
  return <>
    {aide && !offset && <div className="ft-model">Exemple · {exemple[unit]}</div>}
    {cases.map((c,i)=>{
      const [debut,fin]=c.gap.split('…')
      const situation=transfert?c.cue.split(' '+c.hint+' • ')[0]:c.hint
      const formes=[c.answer,c.wrong,c.other]
      return <div className={unit==='visiteA2'?'ft-reception':'ft-pair'} key={c.id} data-case={c.id}>
        <div><b className="fle-num">{offset+i+1}.</b> {situation} {transfert && <b>{c.hint}</b>}</div>
        {aide && <Choices words={ordered(formes,draw+offset+i)} balanced/>}
        {id===8 ? <>
          <div>{debut}<b>{transfert?c.other:c.wrong}</b>{fin}</div>
          <div className="fle-line">{correction && <b className="fd-key">{c.full}</b>}</div>
          {!correction && <div className="fle-line"/>}
        </> : <div>{debut}<span className="fle-blank">{correction && <b className="fd-key">{c.answer}</b>}</span>{fin}</div>}
        {correction && <div>{c.reason}</div>}
      </div>
    })}
  </>
}
