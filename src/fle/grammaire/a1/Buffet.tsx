import type { Situation } from '../model'
import { Choices } from '../Choices'
import { ordered } from '../../dossier/worksheet'
import lexique from '../../dossier/banques.json'

type Props={unit:string,cases:Situation[],offset:number,id:number,hints:boolean,correction:boolean,draw:number}
export function Buffet({unit,cases,offset,id,hints,correction,draw}:Props) {
  const buffet=unit==='buffet'
  const cartes=buffet?lexique.buffet:lexique['a1-l03']
  const aide=id===4 || id===7 && hints
  return <>
    {aide && !offset && <div className="ft-model">Exemple · {buffet?
      'Nous · partager → Nous partageons le pain avec nos voisins.':
      'Tu viens samedi ? → Non, je ne viens pas samedi. Je travaille.'}</div>}
    {cases.map((c,i)=>{
      const [debut,fin]=c.gap.split('…')
      const [mot,indice]=c.hint!.split(' • ')
      const carte=cartes.find(card=>card.word===mot)!
      return <div key={c.id} className={buffet?'ft-pair':'ft-reception'} data-case={c.id}>
        <div className="ft-outil">
          <img src={carte.image} alt={mot}/>
          <div><b className="fle-num">{offset+i+1}.</b> {buffet?<>{mot} · <b>{indice}</b></>:c.cue.slice(indice.length+1)}</div>
        </div>
        {aide && <Choices words={ordered([c.answer,c.wrong,c.other],draw+offset+i)} balanced/>}
        <div>{!buffet && '– '}{debut}{id===8?<b>{c.wrong}</b>:<span className="fle-blank">{correction && <b className="fd-key">{c.answer}</b>}</span>}{fin}</div>
        {!buffet && <div>{indice}</div>}
        {id===8 && <>
          <div className="fle-line">{correction && <b className="fd-key">{c.full}</b>}</div>
          {!correction && <div className="fle-line"/>}
        </>}
        {correction && <div>{c.reason}</div>}
      </div>
    })}
  </>
}
