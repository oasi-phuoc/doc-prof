import type { Situation } from '../model'
import { Choices } from '../Choices'
import { ordered } from '../../dossier/worksheet'

type Props={cases:Situation[],offset:number,id:number,hints:boolean,correction:boolean,draw:number}
export function ComparerOffres({cases,offset,id,hints,correction}:Props) {
  const guide=id===4 || id===7 && hints
  return <>
    {guide && !offset && <div className="ft-model">Exemple · une lampe • petit • blanc → une petite lampe blanche</div>}
    <table className="ft-album">
      <thead><tr><th>Offres du magasin</th><th>{id===8?'Commande à corriger':'Modèle acheté'}</th></tr></thead>
      <tbody>{cases.map((c,i)=>{
        const [a,b,demande]=c.cue.split('. ')
        const prix=demande.match(/\d+ CHF$/)![0]
        const [debut,fin]=c.gap.split('…')
        return <tr key={c.id} data-case={c.id}>
          <td><b>{offset+i+1}.</b> {c.hint!.split(' • ')[0]}<br/>{a}<br/>{b}</td>
          <td><div>Prix payé · <b>{prix}</b></div>
          {guide && <div>taille + nom + couleur</div>}
          {id===8 ? <>
            <div>{debut}<b>{c.wrong}</b>{fin}</div>
            <div className="fle-line">{correction && <b className="fd-key">{c.full}</b>}</div>
            {!correction && <div className="fle-line"/>}
          </> : <>{debut}<div className="fle-line">{correction && <b className="fd-key">{c.answer}</b>}</div></>}
          {correction && <div>{c.reason}</div>}</td>
        </tr>
      })}</tbody>
    </table>
  </>
}

export function Remplacement({cases,offset,id,hints,correction,draw}:Props) {
  return <>
    {(id===4 || id===7 && hints) && <Choices words={ordered(['nouveau','nouvel','nouvelle'],draw)} balanced/>}
    {cases.map((c,i)=>{
      const [a,b]=c.gap.split('…')
      return <div key={c.id} className="ft-pair" data-case={c.id}>
        <div><b className="fle-num">{offset+i+1}.</b> {c.hint}</div>
        {id===8 ? <>
          <div>{a}<b>{c.wrong}</b>{b}</div>
          <div className="fle-line">{correction && <b className="fd-key">{c.full}</b>}</div>
        </> : <div>{a}<span className="fle-blank">{correction && <b className="fd-key">{c.answer}</b>}</span>{b}</div>}
        {correction && <div>{c.reason}</div>}
      </div>
    })}
  </>
}
