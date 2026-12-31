import type { Situation } from '../model'
import { imagesBulletin } from './meteo'
import { Choices } from '../Choices'
import { ordered } from '../../dossier/worksheet'

type Props={id:number,cases:Situation[],draw:number,offset:number,correction:boolean,hints:boolean}

export function BulletinMeteo({id,cases,draw,offset,correction,hints}:Props) {
  const mots=[...new Set(cases.map(c=>c.answer))]
  return <>
    {!offset && id!==16 && <div className="ft-model">Exemple · Berne / la neige → À Berne, il neige.</div>}
    {(id===4 || (id===7 && hints)) && mots.length>1 && <Choices words={ordered(mots,draw)} balanced/>}
    {cases.map((item,i)=>
      <section className="ft-meteo" data-case={item.id} key={item.id}>
        <img src={imagesBulletin.get(item.hint!)} alt=""/>
        <div>
          <p><b className="fle-num">{offset+i+1}.</b> {item.gap.split(',')[0]} · {item.hint}</p>
          <div className="fle-line">{correction && <span>{item.gap.split('…')[0]}<b className="fd-key">{item.answer}</b>.</span>}</div>
        </div>
      </section>)}
  </>
}
