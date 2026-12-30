import { Choices } from '../Choices'
import type { Situation } from '../model'
import { ordered } from '../../dossier/worksheet'

type Props={id:number,cases:Situation[],draw:number,offset:number,correction:boolean,hints:boolean}

// La couleur des cheveux ou l’âge ne dit rien de la personne grammaticale.
// Les indices de la légende donnent le sujet exact et le détail à décrire.
export function LegendesPhysiques({id,cases,draw,offset,correction,hints}:Props) {
  const choix=id===4
  const mots=[...new Set(cases.map(c=>c.answer))]
  return <>
    {!offset && id!==16 && <div className="ft-model">Exemple · Notre amie / les cheveux blonds → Notre amie a les cheveux blonds.</div>}
    {!choix && hints && id===7 && mots.length>1 && <Choices words={ordered(mots,draw)} balanced/>}
    {choix ? <table className="ft-album">
      <thead><tr><th>Légende à compléter</th><th>Être</th><th>Avoir</th></tr></thead>
      <tbody>{cases.map((c,i)=>{
        const avoir=['ai','as','a','avons','avez','ont'].includes(c.answer)
        return <tr key={c.id} data-case={c.id}>
          <td><b>{offset+i+1}.</b> {c.gap}</td>
          {[false,true].map(col=><td key={String(col)}>{correction && col===avoir && <b className="fd-key">{c.answer}</b>}</td>)}
        </tr>
      })}</tbody>
    </table> : cases.map((c,i)=>{
      const [sujet,detail]=c.gap.split('…')
      return <section key={c.id} className="ft-pair" data-case={c.id}>
        <div><b>{offset+i+1}.</b> {sujet.trim().replace(/([Jj])’$/,'$1e')} / {detail.trim().slice(0,-1)}</div>
        <div className="fle-line">{correction && <span>{sujet}<b className="fd-key">{c.answer}</b>{detail}</span>}</div>
      </section>
    })}
  </>
}
