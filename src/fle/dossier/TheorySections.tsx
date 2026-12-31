import type { ReactNode } from 'react'
import './personal-grammar.css'

type Example = [left:ReactNode,right:ReactNode]
type Comparison = [before:ReactNode,after:ReactNode]

export function Scene({src,alt,children}:{src:string,alt:string,children:ReactNode}) {
  return <div className="fd-note fg-scene">
    <img src={/\.(?:webp|png)$/.test(src) ? src : src+'.webp'} alt={alt}/>
    <div>{children}</div>
  </div>
}

export function Forms({head,rows}:{head:[string,string],rows:Example[]}) {
  return <section>
    <h3>Les expressions à mémoriser</h3>
    <table className="fg-forms">
      <thead><tr>{head.map(s=><th key={s} scope="col">{s}</th>)}</tr></thead>
      <tbody>{rows.map(([left,right],i)=><tr key={i}>
        <th scope="row">{left}</th><td>{right}</td>
      </tr>)}</tbody>
    </table>
  </section>
}

// Les deux exemples restent côte à côte. Le gras signale aussi le changement
// sur une photocopie en noir et blanc.
export function Change({title,rule,rows}:{title:string,rule:ReactNode,rows:Comparison[]}) {
  return <section className="fg-change">
    <h3>{title}</h3>
    <p>{rule}</p>
    {rows.map(([before,after],i)=><div key={i}>
      <span>{before}</span><span aria-hidden="true">→</span><span>{after}</span>
    </div>)}
  </section>
}

export function Remember({children}:{children:ReactNode}) {
  return <div className="fd-note fg-remember"><h3>Je retiens</h3>{children}</div>
}
