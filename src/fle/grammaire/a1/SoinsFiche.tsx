import type {Situation} from '../model'
import {Choices} from '../Choices'
import {ordered} from '../../dossier/worksheet'

type Props={cases:Situation[],offset:number,correction:boolean,id:number,hints:boolean,draw:number}

function Aide({cases,id,hints,draw}:Props) {
  const choix=[...new Set(cases.map(c=>c.answer))]
  if (id!==4 && !(id===7 && hints) || choix.length<2) return null
  return <Choices words={ordered(choix,draw)} balanced/>
}

export function RendezVous(props:Props) {
  const {cases,offset,correction,id}=props
  return <>
    {!offset && id!==16 && <div className="ft-model">Exemple · la docteure → Je vais chez la docteure.<br/>le cabinet → Je vais au cabinet.</div>}
    <Aide {...props}/>
    <table className="ft-album">
      <thead><tr><th>Rendez-vous</th><th>Phrase à compléter</th></tr></thead>
      <tbody>{cases.map((c,i)=>{
        const [debut,fin]=c.gap.split('…')
        return <tr key={c.id} data-case={c.id}>
          <td><b>{offset+i+1}.</b> {c.hint}</td>
          <td>{debut}<div className="fle-line">{correction && <b className="fd-key">{c.answer}</b>}</div>{fin}</td>
        </tr>
      })}</tbody>
    </table>
  </>
}

export function Itineraire(props:Props) {
  const {cases,offset,correction,id}=props
  return <>
    {!offset && id!==16 && <div className="ft-model">Exemple · les urgences → Le bus arrive aux urgences.</div>}
    <Aide {...props}/>
    {cases.map((c,i)=>{
      const [debut,fin]=c.gap.split('…')
      return <div key={c.id} data-case={c.id} className="ft-pair">
        <p><b className="fle-num">{offset+i+1}.</b> Lieu · {c.hint}</p>
        <div>{debut}<div className="fle-line">{correction && <b className="fd-key">{c.answer}</b>}</div>{fin}</div>
        {correction && <p>{c.reason}</p>}
      </div>
    })}
  </>
}
