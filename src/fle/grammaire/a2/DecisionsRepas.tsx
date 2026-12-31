import type { Situation } from '../model'
import { Choices } from '../Choices'
import { ordered } from '../../dossier/worksheet'

type Props={unit:string,cases:Situation[],offset:number,id:number,hints:boolean,correction:boolean,draw:number}
export function DecisionsRepas({unit,cases,offset,id,hints,correction,draw}:Props) {
  const aide=id===4 || id===7 && hints
  const courses=unit==='coursesA2'
  return <>
    {aide && !offset && <div className="ft-model">Exemple · {courses?
      'Je choisis un melon pour préparer le dessert.':
      'La soupe contient du lait, donc la cliente choisit la salade.'}</div>}
    {cases.map((c,i)=>{
      const [gauche,droite]=c.gap.split('…')
      const depart=gauche.replace(/,? $/,'')
      const choix=ordered(['pour','donc'],draw+offset+i)
      return <div className={courses?'ft-pair':'ft-reception'} data-case={c.id} key={c.id}>
        <div><b className="fle-num">{offset+i+1}.</b> {depart} · {droite.trim()}</div>
        {aide && <Choices words={choix} balanced/>}
        {id===8 ? <>
          <div>{depart} <b>{c.wrong}</b>{droite}</div>
          <div className="fle-line">{correction && <b className="fd-key">{c.full}</b>}</div>
          {!correction && <div className="fle-line"/>}
        </> : <div>{correction?gauche:depart+' '}<span className="fle-blank">{correction && <b className="fd-key">{c.answer}</b>}</span>{droite}</div>}
        {correction && <div>{c.reason}</div>}
      </div>
    })}
  </>
}
