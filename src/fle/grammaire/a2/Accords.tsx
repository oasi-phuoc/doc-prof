import type { Situation } from '../model'
import { Choices } from '../Choices'
import { ordered } from '../../dossier/worksheet'

type Props={unit:string,cases:Situation[],offset:number,id:number,hints:boolean,correction:boolean,draw:number}
const exemples:Record<string,string>={
  achatA2:'Un sac neuf → des chaussures neuves.',
  paiementA2:'Un tarif réduit → des taxes réduites.',
  livraisonA2:'Une caisse ouverte → des cartons ouverts.',
}

export function Accords({unit,cases,offset,id,hints,correction,draw}:Props) {
  const aide=id===4 || id===7 && hints
  const rectifier=id===8
  return <>
    {aide && !offset && <div className="ft-model">Exemple · {exemples[unit]}</div>}
    {cases.map((c,i)=>{
      const [a,b]=c.gap.split('…')
      const suite=rectifier
        ? <><div>{a}<b>{c.wrong}</b>{b}</div>
          <div className="fle-line">{correction && <b className="fd-key">{c.full}</b>}</div>
          {!correction && <div className="fle-line"/>}</>
        : <div>{a}<span className="fle-blank">{correction && <b className="fd-key">{c.answer}</b>}</span>{b}</div>
      const adjectif=aide
        ? <Choices words={ordered([c.answer,c.wrong,c.other],draw+offset+i)} balanced/>
        : !rectifier && <span>Mot à adapter · {c.hint}</span>
      const numero=<b className="fle-num">{offset+i+1}.</b>
      const explication=correction && <div>{c.reason}</div>
      if(unit==='achatA2') return <div key={c.id} className="ft-pair" data-case={c.id}>
        <div>{numero} {rectifier?'Étiquette à corriger':'Description de l’article'}</div>
        {adjectif}{suite}{explication}
      </div>
      if(unit==='paiementA2') return <div key={c.id} className="ft-paiement" data-case={c.id}>
        <div>{numero} {suite}</div>
        {adjectif}{explication}
      </div>
      return <div key={c.id} className="ft-reception" data-case={c.id}>
        <div>{numero} {rectifier?'Rapport à corriger':'Note de livraison'}</div>
        {suite}{adjectif}{explication}
      </div>
    })}
  </>
}
