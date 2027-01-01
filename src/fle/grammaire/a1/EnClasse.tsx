import type { Situation } from '../model'
import { Choices } from '../Choices'
import { ordered } from '../../dossier/worksheet'
import lexique from '../../dossier/banques.json'

type Props={unit:string,cases:Situation[],offset:number,id:number,hints:boolean,correction:boolean,draw:number}
export function EnClasse({unit,cases,offset,id,hints,correction,draw}:Props) {
  const materiel=unit==='materiel'
  const aide=id===4 || id===7 && hints
  return <>
    {aide && !offset && <div className="ft-model">Exemple · {materiel?
      'Avec une règle. → Avec quoi tu mesures la feuille ?':
      'Pour lundi prochain. → Pour quand est le résumé ?'}</div>}
    {cases.map((c,i)=>{
      const [debut,fin]=c.gap.split('…')
      const [mot,reponse]=c.hint!.split(' • ')
      const image=(materiel?lexique.materiel:lexique.devoirs).find(card=>card.word===mot)!.image
      return <div key={c.id} className={materiel?'ft-reception':'ft-pair'} data-case={c.id}>
        <div className="ft-outil">
          <img src={image} alt={mot}/>
          <div><b className="fle-num">{offset+i+1}.</b> {materiel?'Dans la classe':'Révisions'} · {mot}</div>
        </div>
        {aide && <Choices words={ordered([c.answer,c.wrong,c.other],draw+offset+i)} balanced/>}
        <div>– {debut}{id===8?<b>{c.wrong}</b>:<span className="fle-blank">{correction && <b className="fd-key">{c.answer}</b>}</span>}{id===8 || !correction?' '+fin.trimStart():fin}</div>
        <div>– {reponse}</div>
        {id===8 && <>
          <div className="fle-line">{correction && <b className="fd-key">{c.full}</b>}</div>
          {!correction && <div className="fle-line"/>}
        </>}
        {correction && <div>{c.reason}</div>}
      </div>
    })}
  </>
}
