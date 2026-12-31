import type { Situation } from '../model'
import { Choices } from '../Choices'
import { ordered } from '../../dossier/worksheet'

type Props={cases:Situation[],offset:number,id:number,hints:boolean,correction:boolean,draw:number}

export function Registre({cases,offset,id,hints,correction,draw}:Props) {
  const aide=id===4 || (id===7 && hints)
  const choix=[...new Set(cases.map(c=>c.answer))]
  return <>
    {aide && !offset && <div className="ft-model">Exemple · Elle déclare son arrivée. → Elle a déclaré son arrivée.</div>}
    {aide && choix.length>1 && <Choices words={ordered(choix,draw)} balanced/>}
    <table className="ft-album">
      <thead><tr><th>Notes de la commune</th><th>{id===8?'Erreur à corriger':'Compte rendu au passé'}</th></tr></thead>
      <tbody>{cases.map((c,i)=>{
        const [temps]=c.hint!.split(' • ')
        const [a,b]=c.gap.split('…')
        return <tr key={c.id} data-case={c.id}>
          <td><b>{offset+i+1}.</b> {temps}<br/>{c.source}</td>
          <td>{id===8 ? <>
            <div>{a}<b>{c.wrong}</b>{b}</div>
            <div className="fle-line">{correction && <b className="fd-key">{c.full}</b>}</div>
            {!correction && <div className="fle-line"/>}
          </> : <>{a}<span className="fle-blank">{correction && <b className="fd-key">{c.answer}</b>}</span>{b}</>}
          {correction && <div>{c.reason}</div>}</td>
        </tr>
      })}</tbody>
    </table>
  </>
}
