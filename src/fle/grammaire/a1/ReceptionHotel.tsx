import type { Situation } from '../model'
import { Choices } from '../Choices'
import { ordered } from '../../dossier/worksheet'

type Props={unit:string,cases:Situation[],offset:number,id:number,hints:boolean,correction:boolean,draw:number}

export function ReceptionHotel({unit,cases,offset,id,hints,correction,draw}:Props) {
  const hotel=unit==='a1-l18'
  const aide=id===4 || id===7 && hints
  const formes=hotel?['Où est','Où sont']:['Où','Quand']
  return <>
    {aide && !offset && <div className="ft-model">Exemple · {hotel?
      'Où est ma chambre ? Où sont mes chaussures ?':
      '– Où déjeune-t-on ? – Dans le jardin.　– Quand ? – À sept heures.'}</div>}
    {cases.map((c,i)=>{
      const fin=c.gap.slice(1)
      return <div key={c.id} className={hotel?'ft-pair':'ft-reception'} data-case={c.id}>
        <div><b className="fle-num">{offset+i+1}.</b> {hotel?'À la réception':'Pendant le séjour'}</div>
        {aide && <Choices words={ordered(formes,draw+offset+i)}/>}
        <div>– {id===8?<b>{c.wrong}</b>:<span className="fle-blank">{correction && <b className="fd-key">{c.answer}</b>}</span>}{fin}</div>
        <div>– {hotel?c.hint![0].toUpperCase()+c.hint!.slice(1):c.hint}</div>
        {id===8 && <>
          <div className="fle-line">{correction && <b className="fd-key">{c.full}</b>}</div>
          {!correction && <div className="fle-line"/>}
        </>}
        {correction && <div>{c.reason}</div>}
      </div>
    })}
  </>
}
