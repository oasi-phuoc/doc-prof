import { ordered } from '../../dossier/worksheet'
import { GoodForm } from '../GoodForm'
import type { Situation } from '../model'

type Props={unit:string,cases:Situation[],offset:number,id:number,correction:boolean,draw:number}

// Le repère de fréquence est indispensable pour distinguer « lundi » de
// « le lundi ». Pour les autres trous, la phrase suffit à faire le choix.
export function GrammaireTemps({unit,cases,offset,id,correction,draw}:Props) {
  const agenda=unit==='dateInvitation'
  const heure=unit==='heureInvitation'
  const saison=unit==='saisons'
  return <div data-serie="description-temps" className={id===4?'fd-good-forms':'ft-guichet'}>{cases.map((c,i)=>{
    const numero=offset+i+1
    const [avant,apres]=c.gap.split('…')
    const indice=agenda || heure ? c.hint : undefined
    const choix=ordered(saison ? [c.answer,c.wrong,c.other] : [c.answer,c.wrong],draw+numero)
    if (id===4) return <GoodForm key={c.id} caseId={c.id} number={numero} prompt={c.gap}
      cue={indice} words={choix} answer={c.answer} correction={correction} full={c.full} reason={c.reason}/>
    const phrase=id===16 || id===11 || id===8
    return <div className="ft-pair" key={c.id} data-case={c.id}>
      <div><b className="fle-num">{numero}.</b>{' '}
        {id===11 ? <>{c.source} <b>{c.change}</b></> : id===16 ?
          <>{indice && <b>{indice.split(' · ')[0]} · </b>}{avant.trim() || apres.split('. ')[1].slice(0,-1)} / {agenda ? c.hint!.split(' · ')[1] : apres.trim().split('.')[0]}</> :
          <>{indice && <b>{indice} · </b>}{avant}
            {id===8 ? <b>{c.wrong}</b> :
              <span className="fle-blank" style={{minWidth:agenda?'34mm':heure?'18mm':'12mm'}}>{correction && <b className="fd-key">{c.answer}</b>}</span>}
            {apres}</>}
      </div>
      {phrase && <div className="fle-line">{correction && <b className="fd-key">{c.full}</b>}</div>}
      {correction && <div>{c.reason}</div>}
    </div>
  })}</div>
}
