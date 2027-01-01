import type { Situation } from '../model'
import { Choices } from '../Choices'
import { ordered } from '../../dossier/worksheet'
import lexique from '../../dossier/banques.json'

type Props={unit:string,cases:Situation[],offset:number,id:number,hints:boolean,correction:boolean,draw:number}
export function ComptoirPharmacie({unit,cases,offset,id,hints,correction,draw}:Props) {
  const caisse=unit==='a1-l14'
  const produit=unit==='medicaments'
  const aide=id===4 || id===7 && hints
  return <>
    {aide && !offset && <div className="ft-model">Exemple · {caisse?
      'Il faut payer la facture. → Je dois payer la facture.':produit?
      'La boîte → Quelle boîte coûte trois francs ?':
      'Liste de cinq savons. Il y a trois savons. Il manque deux savons.'}</div>}
    {cases.map((c,i)=>{
      const [debut,fin]=c.gap.split('…')
      const numero=<b className="fle-num">{offset+i+1}.</b>
      return <div key={c.id} className={produit?'ft-reception':'ft-pair'} data-case={c.id}>
        {produit?<div className="ft-outil">
          <img src={lexique.medicaments.find(v=>v.word===c.hint)!.image} alt={c.hint}/>
          <div>{numero} Étiquette · {c.hint}</div>
        </div>:<div>{numero} {c.hint}</div>}
        {caisse && <div>« {c.source} »</div>}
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
