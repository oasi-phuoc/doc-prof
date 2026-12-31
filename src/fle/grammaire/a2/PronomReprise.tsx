import type { Situation } from '../model'
import { Choices } from '../Choices'
import { ordered } from '../../dossier/worksheet'

type Props={unit:string,cases:Situation[],offset:number,id:number,hints:boolean,correction:boolean,draw:number}
const modeles:Record<string,string>={
  salsaA2:'Je répète au studio. → J’y répète.',
  'a2-l07':'Nous allons parler au café. → Nous allons y parler.',
  orientationA2:'Je visite deux ateliers. → J’en visite deux.',
  'a2-l20':'Nous avons choisi trois cours. → Nous en avons choisi trois.',
}

export function PronomReprise({unit,cases,offset,id,hints,correction,draw}:Props) {
  const aide=id===4 || id===7 && hints
  const lieu=unit==='salsaA2' || unit==='a2-l07'
  return <>
    {aide && !offset && <div className="ft-model">Exemple · {modeles[unit]}</div>}
    {cases.map((c,i)=>{
      const [debut,fin]=c.gap.split('…')
      const groupe=c.change.split('« ')[1].split(' »')[0]
      const [avant,apres]=c.source.split(groupe)
      return <div className={lieu?'ft-reception':'ft-pair'} data-case={c.id} key={c.id}>
        <div><b className="fle-num">{offset+i+1}.</b> {avant}<u>{groupe}</u>{apres}</div>
        {aide && <Choices words={ordered([c.answer,c.wrong,c.other],draw+offset+i)} balanced/>}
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
