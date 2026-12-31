import type { Situation } from '../model'
import { Choices } from '../Choices'
import { ordered } from '../../dossier/worksheet'

type Props={unit:string,cases:Situation[],offset:number,id:number,hints:boolean,correction:boolean,draw:number}
export function ServiceMidi({unit,cases,offset,id,hints,correction,draw}:Props) {
  const aide=id===4 || id===7 && hints
  const cuisine=unit==='menuVegetarienA2'
  return <>
    <div className="ft-model"><b>{cuisine?'En cuisine':'En salle'} · Il est midi.</b>
      {aide && !offset && <div>Exemple · {cuisine?
        'Début à 11:50, le feu est encore allumé. → La soupe chauffe depuis 10 minutes.':
        'Arrivée prévue à 12:05. → Les invités arriveront dans 5 minutes.'}</div>}
    </div>
    {cases.map((c,i)=>{
      const [debut,fin]=c.gap.split('…')
      const [note,heure]=c.cue.split('. ').slice(1,3)
      const choix=ordered(['depuis','pendant','il y a','dans'],draw+offset+i)
      return <div className={cuisine?'ft-pair':'ft-reception'} data-case={c.id} key={c.id}>
        <div><b className="fle-num">{offset+i+1}.</b> <b>{heure}</b> · {note}.</div>
        {aide && <Choices words={choix} balanced/>}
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
