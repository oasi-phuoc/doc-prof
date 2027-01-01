import type { Situation } from '../model'
import { Choices } from '../Choices'
import { ordered } from '../../dossier/worksheet'

type Props={unit:string,cases:Situation[],offset:number,id:number,hints:boolean,correction:boolean,draw:number}
export function Agenda({unit,cases,offset,id,hints,correction,draw}:Props) {
  const jour=unit==='tempsJournee'
  const aide=id===4 || id===7 && hints
  return <>
    {aide && !offset && <div className="ft-model">Exemple · {jour?
      '18 h · 9 h · 12 h → À 9 h, je vais au stade. → D’abord je vais au stade.':
      'Dîner à 12 h · se mettre → Nous nous mettons à table à midi.'}</div>}
    {cases.map((c,i)=>{
      const [debut,fin]=c.gap.split('…')
      const [programme,heure,verbe]=c.hint!.split(jour?' → ':' • ')
      return <div key={c.id} className={jour?'ft-reception':'ft-pair'} data-case={c.id}>
        <div><b className="fle-num">{offset+i+1}.</b> {jour?
          <>Programme · {programme}　→　<b>À {heure}</b></>:
          <>Repas en Suisse romande · {programme} à {heure}　<b>{verbe}</b></>}</div>
        {aide && <Choices words={ordered([c.answer,c.wrong,c.other],draw+offset+i)} balanced/>}
        <div>{debut}{id===8?<b>{c.wrong}</b>:<span className="fle-blank">{correction && <b className="fd-key">{c.answer}</b>}</span>}{fin}</div>
        {id===8 && <>
          <div className="fle-line">{correction && <b className="fd-key">{c.full}</b>}</div>
          {!correction && <div className="fle-line"/>}
        </>}
        {correction && <div>{c.reason}</div>}
      </div>
    })}
  </>
}
