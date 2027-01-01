import type { Situation } from '../model'
import { Choices } from '../Choices'
import { ordered } from '../../dossier/worksheet'
import lexique from '../../dossier/banques.json'

type Props={cases:Situation[],offset:number,id:number,hints:boolean,correction:boolean,draw:number}
export function Mouvements({cases,offset,id,hints,correction,draw}:Props) {
  const aide=id===4 || id===7 && hints
  return <>
    {aide && !offset && <div className="ft-model">
      Exemple · Deux bras → Je baisse les bras. Une main → Je pose la main sur la table.
    </div>}
    {cases.map((c,i)=>{
      const [mot,nombre]=c.hint!.split(' • ')
      const [debut,fin]=c.gap.split('…')
      const image=lexique.monCorps.find(v=>v.word.replace(/^(le |la |l’)/,'')===mot)!.image
      return <div key={c.id} className="ft-reception" data-case={c.id}>
        <div className="ft-outil">
          <img src={image} alt={mot}/>
          <div><b className="fle-num">{offset+i+1}.</b> {mot} · Nombre à montrer · <b>{nombre}</b></div>
        </div>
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
