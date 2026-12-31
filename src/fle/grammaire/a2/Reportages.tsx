import type { Situation } from '../model'
import { Choices } from '../Choices'
import { ordered } from '../../dossier/worksheet'

type Props={unit:string,cases:Situation[],offset:number,id:number,hints:boolean,correction:boolean,draw:number}
export function Reportages({unit,cases,offset,id,hints,correction,draw}:Props) {
  const aide=id===4 || id===7 && hints
  const presse=unit==='reportageA2'
  return <>
    {aide && !offset && <div className="ft-model">Exemple · {presse?
      'Les vendeuses • arriver • à pied → Les vendeuses sont arrivées à pied.':
      'La guide • venir • au château → La guide est venue au château.'}</div>}
    {cases.map((c,i)=>{
      const [debut,fin]=c.gap.split('…')
      const note=c.cue.split(' '+c.source)[0]
      const choix=ordered([c.answer,c.wrong,c.other],draw+offset+i)
      return <div className={presse?'ft-reception':'ft-pair'} data-case={c.id} key={c.id}>
        <div><b className="fle-num">{offset+i+1}.</b> {note}</div>
        {aide && <Choices words={choix} balanced/>}
        {id===8 ? <>
          <div>{debut}<b>{(offset+i)%2?c.wrong:c.other}</b>{fin}</div>
          <div className="fle-line">{correction && <b className="fd-key">{c.full}</b>}</div>
          {!correction && <div className="fle-line"/>}
        </> : <div>{debut}<span className="fle-blank">{correction && <b className="fd-key">{c.answer}</b>}</span>{fin} ({c.hint})</div>}
        {correction && <div>{c.reason}</div>}
      </div>
    })}
  </>
}
