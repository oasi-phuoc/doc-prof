import type { Situation } from '../model'
import { Choices } from '../Choices'
import { ordered } from '../../dossier/worksheet'

type Props={unit:string,cases:Situation[],offset:number,id:number,hints:boolean,correction:boolean,draw:number}
export function IntentionsCalme({unit,cases,offset,id,hints,correction,draw}:Props) {
  const aide=id===4 || id===7 && hints
  const pause=unit==='pauseA2'
  return <>
    {aide && !offset && <div className="ft-model">Exemple · {pause?
      'Je suis ému. → J’essaie de parler doucement.':
      'La rue est bruyante. → Je cherche à fermer la fenêtre.'}</div>}
    {cases.map((c,i)=>{
      const [debut,fin]=c.gap.split('…')
      const contexte=c.cue.split(' '+c.source)[0]
      const choix=ordered(['à','de','d’'],draw+offset+i)
      return <div className={pause?'ft-reception':'ft-pair'} data-case={c.id} key={c.id}>
        <div><b className="fle-num">{offset+i+1}.</b> {contexte}</div>
        {aide && <Choices words={choix} balanced/>}
        {id===8 ? <>
          <div>{debut}<b>{c.wrong}</b>{c.wrong.endsWith('’')?'':' '}{fin.trimStart()}</div>
          <div className="fle-line">{correction && <b className="fd-key">{c.full}</b>}</div>
          {!correction && <div className="fle-line"/>}
        </> : <div>{debut}<span className="fle-blank">{correction && <b className="fd-key">{c.answer}</b>}</span>{correction?fin:' '+fin.trimStart()}</div>}
        {correction && <div>{c.reason}</div>}
      </div>
    })}
  </>
}
