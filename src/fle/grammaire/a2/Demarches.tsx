import { Choices } from '../Choices'
import type { Situation } from '../model'

type Props={ cases:Situation[],offset:number,correction:boolean,id:number,hints:boolean }
export function Demarches({cases,offset,correction,id,hints}:Props) {
  const guide=id===4 || (id===7 && hints)
  return <>
    {guide && !offset && <div className="ft-model">Exemple · La lettre est dans ma boîte. → J’ai reçu la lettre.</div>}
    {guide && <Choices words={['reçu','fait','envoyé']} balanced/>}
    <table className="ft-album">
      <thead><tr><th>Indice dans le dossier</th><th>{id===8?'Déclaration à corriger':'Démarche terminée'}</th></tr></thead>
      <tbody>{cases.map((c,i)=>{
        const [debut,fin]=c.gap.split('…')
        const fait=c.cue.split(' Sujet · ')[0]
        return <tr key={c.id} data-case={c.id}>
          <td><b>{offset+i+1}.</b> {fait}{id!==16 && <div>Verbe · {c.hint}</div>}</td>
          <td>{id===8 ? <>
            {debut}<b>{c.wrong}</b>{fin}
            <div className="fle-line">{correction && <b className="fd-key">{c.full}</b>}</div>
            {!correction && <div className="fle-line"/>}
          </> : <>{debut}<div className="fle-line">{correction && <b className="fd-key">{c.answer}</b>}</div>{fin}</>}
          {correction && <div>{c.reason}</div>}</td>
        </tr>
      })}</tbody>
    </table>
  </>
}
