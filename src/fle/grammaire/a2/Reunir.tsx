import type { Situation } from '../model'
import { Choices } from '../Choices'
import { ordered } from '../../dossier/worksheet'

type Props={unit:string,cases:Situation[],offset:number,id:number,hints:boolean,correction:boolean,draw:number}
export function Reunir({unit,cases,offset,id,hints,correction,draw}:Props) {
  const aide=id===4 || id===7 && hints
  const livres=unit==='venteLivresA2'
  return <>
    {aide && !offset && <div className="ft-model">Exemple · {livres?
      'Je prends le livre. Le livre coûte deux francs. → Je prends le livre qui coûte deux francs.':
      'L’élève sort la règle. Elle cherche la règle. → L’élève sort la règle qu’elle cherche.'}</div>}
    {cases.map((c,i)=>{
      const [debut,fin]=c.gap.split('…')
      const [phrase,suite]=c.source.split('. ')
      const choix=ordered([c.answer,c.wrong,c.other],draw+offset+i)
      return <div className={livres?'ft-reception':'ft-pair'} data-case={c.id} key={c.id}>
        <div><b className="fle-num">{offset+i+1}.</b> {phrase}. {suite}</div>
        {aide && <Choices words={choix} balanced/>}
        {id===8 ? <>
          <div>{debut}<b>{c.wrong}</b> {fin.trimStart()}</div>
          <div className="fle-line">{correction && <b className="fd-key">{c.full}</b>}</div>
          {!correction && <div className="fle-line"/>}
        </> : <div>→ {debut}<span className="fle-blank">{correction && <b className="fd-key">{c.answer}</b>}</span>{correction?fin:' '+fin.trimStart()}</div>}
        {correction && <div>{c.reason}</div>}
      </div>
    })}
  </>
}
