import type { Situation } from '../model'
import { Choices } from '../Choices'
import { ordered } from '../../dossier/worksheet'

type Props={unit:string,cases:Situation[],offset:number,id:number,hints:boolean,correction:boolean,draw:number}
export function SouvenirsSportifs({unit,cases,offset,id,hints,correction,draw}:Props) {
  const aide=id===4 || id===7 && hints
  const parc=unit==='parcoursSanteA2'
  return <>
    {aide && !offset && <div className="ft-model">Exemple · {parc?
      'Je rentre en bus. Marcher → Avant, je marchais après le jogging.':
      'Nous faisons du yoga. Jouer → Avant, nous jouions au tennis.'}</div>}
    <table className="ft-album">
      <thead><tr><th>Aujourd’hui</th><th>{parc?'Au parc, avant':'Mon ancien entraînement'}</th></tr></thead>
      <tbody>{cases.map((c,i)=>{
        const [debut,fin]=c.gap.split('…')
        const note=c.cue.split(' '+c.source)[0]
        const choix=ordered([c.answer,c.wrong,c.other],draw+offset+i)
        return <tr data-case={c.id} key={c.id}>
          <td><b>{offset+i+1}.</b> {note}</td>
          <td>
            {aide && <Choices words={choix} balanced/>}
            {id===8 ? <>
              <div>{debut}<b>{c.other}</b>{fin}</div>
              <div className="fle-line">{correction && <b className="fd-key">{c.full}</b>}</div>
              {!correction && <div className="fle-line"/>}
            </> : <div><b>{c.hint}</b> → {debut}<span className="fle-blank">{correction && <b className="fd-key">{c.answer}</b>}</span>{fin}</div>}
            {correction && <div>{c.reason}</div>}
          </td>
        </tr>
      })}</tbody>
    </table>
  </>
}
