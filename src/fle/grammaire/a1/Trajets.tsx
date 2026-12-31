import type {Situation} from '../model'
import {Choices} from '../Choices'
import {ordered} from '../../dossier/worksheet'

const reperes={
  'a1-l17':['Vol · destination','Le vol arrive en Belgique.'],
  bagages:['Étiquette · provenance','Le sac vient du Canada.'],
  formalites:['Sens du voyage','Je pars au Canada. Je rentre du Canada.'],
}
type Props={unit:keyof typeof reperes,cases:Situation[],offset:number,correction:boolean,id:number,hints:boolean,draw:number}
export function Trajets({unit,cases,offset,correction,id,hints,draw}:Props) {
  const mots=[...new Set(cases.map(c=>c.answer))]
  const [titre,exemple]=reperes[unit]
  return <>
    {!offset && id!==16 && <div className="ft-model">Exemple · {exemple}</div>}
    {(id===4 || id===7 && hints) && mots.length>1 && <Choices words={ordered(mots,draw)} balanced/>}
    <table className="ft-album">
      <thead><tr><th>{titre}</th><th>Phrase à compléter</th></tr></thead>
      <tbody>{cases.map((c,i)=>{
        const [debut,fin]=c.gap.split('…')
        const [sens,pays]=c.hint!.split(' • ')
        return <tr key={c.id} data-case={c.id}>
          <td><b>{offset+i+1}.</b> {unit==='formalites' && <>{sens}<br/></>}{pays}</td>
          <td>{debut}<div className="fle-line">{correction && <b className="fd-key">{c.answer}</b>}</div>{fin}</td>
        </tr>
      })}</tbody>
    </table>
  </>
}
