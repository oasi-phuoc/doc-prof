import type { Situation } from '../model'
import { Choices } from '../Choices'
import { ordered } from '../../dossier/worksheet'

type Props={trajet:boolean,cases:Situation[],offset:number,correction:boolean,id:number,hints:boolean,draw:number}
export function Comparaisons({trajet,cases,offset,correction,id,hints,draw}:Props) {
  const rectifier=id===8
  const choix=id===4 || id===7 && hints
  return <>
    {choix && !offset && <div className="ft-model">{trajet
      ? 'Exemple · Train 15 min, car 25 min. Le train est plus rapide que le car.'
      : 'Exemple · Studio 950 CHF, chambre 800 CHF. Le studio est plus cher que la chambre.'}</div>}
    {choix && <Choices words={ordered(['plus','moins','aussi'],draw)} balanced/>}
    <table className="ft-album">
      <thead><tr><th>{trajet?'Trajets et durées':'Offres à comparer'}</th><th>{rectifier?'Phrase à corriger':'Comparaison à compléter'}</th></tr></thead>
      <tbody>{cases.map((c,i)=>{
        const [a,b]=c.source.slice(0,-1).split('. ')
        const [debut,fin]=c.gap.split('…')
        return <tr key={c.id} data-case={c.id}>
          <td><b>{offset+i+1}.</b> {a}<br/>{b}</td>
          <td>{rectifier ? <>
            {debut}<b>{c.wrong}</b>{fin}
            <div className="fle-line">{correction && <b className="fd-key">{c.full}</b>}</div>
            {!correction && <div className="fle-line"/>}
          </> : <>{debut}<span className="fle-blank">{correction && <b className="fd-key">{c.answer}</b>}</span>{fin}</>}
          {correction && <div>{c.reason}</div>}</td>
        </tr>
      })}</tbody>
    </table>
  </>
}
