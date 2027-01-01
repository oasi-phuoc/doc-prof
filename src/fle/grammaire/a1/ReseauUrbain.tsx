import type { Situation } from '../model'
import { Choices } from '../Choices'
import { ordered } from '../../dossier/worksheet'
import lexique from '../../dossier/banques.json'

type Props={unit:string,cases:Situation[],offset:number,id:number,hints:boolean,correction:boolean,draw:number}

function imageLieu(lieu:string) {
  const nom=lieu.startsWith('les ')? lieu.split(' ')[1].slice(0,-1):null
  return lexique.lieuxVille.find(v=>nom?v.word.replace(/^(le |la |l’)/,'')===nom:v.word===lieu)!.image
}

export function ReseauUrbain({unit,cases,offset,id,hints,correction,draw}:Props) {
  const bus=unit==='a1-l15'
  const aide=id===4 || id===7 && hints
  return <>
    {aide && !offset && <div className="ft-model">Exemple · {bus?
      'Un bus va au port. Deux bus vont au port.':
      'La bibliothèque → Je vais à la bibliothèque pour emprunter un livre.'}</div>}
    {cases.map((c,i)=>{
      const [debut,fin]=c.gap.split('…')
      const choix=bus?[c.answer,c.wrong,c.other]:['au','à la','à l’','aux']
      return <div key={c.id} className={bus?'ft-pair':'ft-reception'} data-case={c.id}>
        <div className={bus?undefined:'ft-outil'}>
          {!bus && <img src={imageLieu(c.hint!)} alt={c.hint}/>}
          <div><b className="fle-num">{offset+i+1}.</b> {bus?'Trajet':'Destination'} · {c.hint}</div>
        </div>
        {aide && <Choices words={ordered(choix,draw+offset+i)} balanced/>}
        <div>{debut}{id===8?<b>{c.wrong}</b>:<span className="fle-blank">{correction && <b className="fd-key">{c.answer}</b>}</span>}{id===8 || !correction?' '+fin.trimStart():fin}</div>
        {id===8 && <>
          <div className="fle-line">{correction && <b className="fd-key">{c.full}</b>}</div>
          {!correction && <div className="fle-line"/>}
        </>}
        {correction && <div>{c.reason}</div>}
      </div>
    })}
  </>
}
