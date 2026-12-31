import type {Situation} from '../model'
import {Choices} from '../Choices'
import {ordered} from '../../dossier/worksheet'

type Props={cases:Situation[],offset:number,correction:boolean,id:number,hints:boolean,draw:number}
export function ProgrammeSportif({cases,offset,correction,id,hints,draw}:Props) {
  const groupes=[...new Set(cases.map(c=>c.answer))]
  return <>
    {!offset && id!==16 && <div className="ft-model">Exemple · la gym → Tu fais de la gym le matin.</div>}
    {(id===4 || id===7 && hints) && groupes.length>1 && <Choices words={ordered(groupes,draw)} balanced/>}
    <table className="ft-album">
      <thead><tr><th>Activité du club</th><th>Au programme</th></tr></thead>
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
