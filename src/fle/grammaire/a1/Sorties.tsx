import type { Situation } from '../model'
import { Choices } from '../Choices'
import { ordered } from '../../dossier/worksheet'
import lexique from '../../dossier/banques.json'

type Props={unit:string,cases:Situation[],offset:number,id:number,hints:boolean,correction:boolean,draw:number}
const rubriques:Record<string,string>={
  'a1-l20':'Sur l’affiche',musees:'Au musée',lieuxCulturels:'Sur le plan',artistes:'Sur scène',
}
const exemples:Record<string,string>={
  'a1-l20':'un événement → Cet événement attire les familles.',
  musees:'un portrait → La classe observe ce portrait.',
  lieuxCulturels:'une arène → Nous visitons cette arène.',
  artistes:'un artiste → Cet artiste chante. Une artiste → Cette artiste chante.',
}

export function Sorties({unit,cases,offset,id,hints,correction,draw}:Props) {
  const aide=id===4 || id===7 && hints
  return <>
    {aide && !offset && <div className="ft-model">Exemple · {exemples[unit]}</div>}
    {cases.map((c,i)=>{
      const [debut,fin]=c.gap.split('…')
      const [titre,nom]=c.hint?.split(' • ') ?? [c.cue,undefined]
      const formes=debut?['ce','cet','cette','ces']:['Ce','Cet','Cette','Ces']
      const mot=nom?.replace(/^(le |la |les |un |une |des )/,'')
      const carte=unit==='artistes' && mot!=='artiste' || unit==='musees' ? lexique[unit].find(v=>v.word.replace(/^(le |la |l’)/,'')===mot):undefined
      return <div key={c.id} className={unit==='a1-l20'||unit==='artistes'?'ft-reception':'ft-pair'} data-case={c.id}>
        <div className="ft-outil">
          {carte && <img src={carte.image} alt=""/>}
          <div><b className="fle-num">{offset+i+1}.</b> {rubriques[unit]} · {titre}
            {nom && <div><strong>{nom}</strong></div>}
          </div>
        </div>
        {aide && <Choices words={ordered(formes,draw+offset+i)} balanced/>}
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
