import type { Situation } from '../model'
import { Choices } from '../Choices'
import { ordered } from '../../dossier/worksheet'

type Props={unit:string,cases:Situation[],offset:number,id:number,hints:boolean,correction:boolean,draw:number}
const exemples:Record<string,string>={
  'a1-l06':'Vous • sortir → Sortez les vélos du hall !',
  vieClasse:'Vous • écrire → Écrivez la réponse !',
  itineraire:'Tu • prendre → Prends le chemin à gauche !',
  animaux:'Tu • promener → Promène le chien !',
  voisinage:'Interdire de jouer → Ne jouez pas dans le hall !',
}
export function ReglesImmeuble({unit,cases,offset,id,hints,correction,draw}:Props) {
  const aide=id===4 || id===7 && hints
  const interdit=unit==='voisinage'
  return <>
    {aide && !offset && <div className="ft-model">Exemple · {exemples[unit]}</div>}
    {cases.map((c,i)=>{
      const suite=c.gap.slice(1)
      return <div className={interdit?'ft-reception':'ft-pair'} data-case={c.id} key={c.id}>
        <div><b className="fle-num">{offset+i+1}.</b> {c.cue.split('. ')[0]}.</div>
        <div>{interdit?'Interdire • ':''}{c.hint}</div>
        {aide && <Choices words={ordered([c.answer,c.wrong,c.other],draw+offset+i)} balanced/>}
        {id===8 ? <>
          <div><b>{c.wrong}</b>{suite}</div>
          <div className="fle-line">{correction && <b className="fd-key">{c.full}</b>}</div>
        </> : <div><span className="fle-blank">{correction && <b className="fd-key">{c.answer}</b>}</span>{suite}</div>}
        {correction && <div>{c.reason}</div>}
      </div>
    })}
  </>
}
