import type { Situation } from '../model'
import { Choices } from '../Choices'
import { ordered } from '../../dossier/worksheet'

type Props={unit:string,cases:Situation[],offset:number,id:number,hints:boolean,correction:boolean,draw:number}
export function Destinataire({unit,cases,offset,id,hints,correction,draw}:Props) {
  const aide=id===4 || id===7 && hints
  const repas=unit==='saladeA2'
  return <>
    {aide && !offset && <div className="ft-model">Exemple · {repas?
      'Je donne deux bols à ma sœur. → Je lui donne deux bols.':
      'Je propose une promenade aux voisins. → Je leur propose une promenade.'}</div>}
    {cases.map((c,i)=>{
      const [debut,fin]=c.gap.split('…')
      const choix=ordered([c.answer,c.wrong,c.other],draw+offset+i)
      return <div className={repas?'ft-pair':'ft-reception'} data-case={c.id} key={c.id}>
        <div><b className="fle-num">{offset+i+1}.</b> {c.source}</div>
        {aide && <Choices words={choix} balanced/>}
        {id===8 ? <>
          <div>{debut}<b>{c.wrong}</b>{fin}</div>
          <div className="fle-line">{correction && <b className="fd-key">{c.full}</b>}</div>
          {!correction && <div className="fle-line"/>}
        </> : <div>→ {debut}<span className="fle-blank">{correction && <b className="fd-key">{c.answer}</b>}</span>{fin}</div>}
        {correction && <div>{c.reason}</div>}
      </div>
    })}
  </>
}
