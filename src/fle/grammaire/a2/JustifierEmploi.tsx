import type { Situation } from '../model'
import { Choices } from '../Choices'
import { ordered } from '../../dossier/worksheet'

type Props={unit:string,cases:Situation[],offset:number,id:number,hints:boolean,correction:boolean,draw:number}
export function JustifierEmploi({unit,cases,offset,id,hints,correction,draw}:Props) {
  const aide=id===4 || id===7 && hints
  const cv=unit==='candidatureA2'
  return <>
    {aide && !offset && <div className="ft-model">Exemple · {cv?
      'Je relis le CV parce qu’il contient une erreur.':
      'Je déplace la visite à cause du retard du train.'}</div>}
    {cases.map((c,i)=>{
      const [debut,fin]=c.gap.split('…')
      const [fait,motif]=c.source.split(' • ')
      return <div className={cv?'ft-pair':'ft-reception'} data-case={c.id} key={c.id}>
        <div><b className="fle-num">{offset+i+1}.</b> {cv?'Dossier':'Accueil'} · {fait}.</div>
        <div>Motif · {motif}</div>
        {aide && <Choices words={ordered([c.answer,c.wrong,c.other],draw+offset+i)} balanced/>}
        {id===8 ? <>
          <div>{debut}<b>{c.wrong}</b> {fin.trimStart()}</div>
          <div className="fle-line">{correction && <b className="fd-key">{c.full}</b>}</div>
          {!correction && <div className="fle-line"/>}
        </> : <div>{debut}<span className="fle-blank">{correction && <b className="fd-key">{c.answer}</b>}</span>{correction?fin:' '+fin.trimStart()}</div>}
        {correction && <div>{c.reason}</div>}
      </div>
    })}
  </>
}
