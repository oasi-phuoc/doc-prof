import type { Situation } from '../model'
import { Choices } from '../Choices'
import { ordered } from '../../dossier/worksheet'

type Props={unit:string,cases:Situation[],offset:number,id:number,hints:boolean,correction:boolean,draw:number}
export function Cabinet({unit,cases,offset,id,hints,correction,draw}:Props) {
  const douleur=unit==='a1-l13'
  const appel=unit==='consultation'
  const aide=id===4 || id===7 && hints
  return <>
    {aide && !offset && <div className="ft-model">Exemple · {douleur?
      'Le bras → J’ai mal au bras gauche.':appel?
      'À quelle heure puis-je venir ? → À dix heures.':
      'Mon frère a mal au ventre. Il est malade.'}</div>}
    {cases.map((c,i)=>{
      const [debut,fin]=c.gap.split('…')
      const avantNom=id===8?c.wrong:correction?c.answer:''
      const suite=douleur?(avantNom.endsWith('’')?'':' ')+fin.trimStart():fin
      return <div key={c.id} className={appel?'ft-reception':'ft-pair'} data-case={c.id}>
        <div><b className="fle-num">{offset+i+1}.</b> {appel?'Appel au cabinet':
          douleur?<>Partie du corps · <b>{c.hint}</b></>:<>Consultation · {c.hint}</>}</div>
        {aide && <Choices words={ordered([c.answer,c.wrong,c.other],draw+offset+i)} balanced/>}
        <div>{appel && '– '}{debut}{id===8?<b>{c.wrong}</b>:<span className="fle-blank">{correction && <b className="fd-key">{c.answer}</b>}</span>}{suite}</div>
        {appel && <div>– {c.hint}</div>}
        {id===8 && <>
          <div className="fle-line">{correction && <b className="fd-key">{c.full}</b>}</div>
          {!correction && <div className="fle-line"/>}
        </>}
        {correction && <div>{c.reason}</div>}
      </div>
    })}
  </>
}
