import type { Situation } from '../model'
import { Choices } from '../Choices'
import { ordered } from '../../dossier/worksheet'
import lexique from '../../dossier/banques.json'

type Props={unit:string,cases:Situation[],offset:number,id:number,hints:boolean,correction:boolean,draw:number}
export function Toilette({unit,cases,offset,id,hints,correction,draw}:Props) {
  const soin=unit==='a1-l08'
  const semaine=unit==='quotidien'
  const cartes=soin?lexique['a1-l08']:semaine?lexique.quotidien:lexique.rituels
  const aide=id===4 || id===7 && hints
  return <>
    {aide && !offset && <div className="ft-model">Exemple · {soin?
      'Je me coiffe et je m’habille.':semaine?
      'Aucun mardi → Le mardi, je ne vais jamais au marché.':
      'Nous · se lever → Nous nous levons à sept heures.'}</div>}
    {cases.map((c,i)=>{
      const [debut,fin]=c.gap.split('…')
      const [mot,indice]=c.hint!.split(' • ')
      const carte=cartes.find(card=>card.word===mot)!
      const avantVerbe=id===8?c.wrong:correction?c.answer:''
      const suite=soin?(avantVerbe.endsWith('’')?'':' ')+fin.trimStart():fin
      return <div key={c.id} className={semaine?'ft-reception':'ft-pair'} data-case={c.id}>
        <div className="ft-outil">
          <img src={carte.image} alt={mot}/>
          <div><b className="fle-num">{offset+i+1}.</b> {mot}{indice && <> · <b>{indice}</b></>}</div>
        </div>
        {aide && <Choices words={ordered([c.answer,c.wrong,c.other],draw+offset+i)} balanced/>}
        <div>{debut}{id===8?<b>{c.wrong}</b>:<span className="fle-blank">{correction && <b className="fd-key">{c.answer}</b>}</span>}{suite}</div>
        {id===8 && <>
          <div className="fle-line">{correction && <b className="fd-key">{c.full}</b>}</div>
          {!correction && <div className="fle-line"/>}
        </>}
        {correction && <div>{c.reason}</div>}
      </div>
    })}
  </>
}
