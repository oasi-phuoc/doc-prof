import type { ReactNode } from 'react'
import type { Questions } from './parcours'

export function Task({n, title, children}:{n:number,title:string,children:ReactNode}) {
  return <section><h3><span className="fle-num">{n}.</span> {title}</h3>{children}</section>
}

export function Lines({answer, count=1}:{answer?:string|false,count?:number}) {
  return answer ? <p className="fd-key fide-answer">{answer}</p>
    : <div aria-hidden>{Array.from({length:count},(_,i)=><div className="fle-line" key={i}/>)}</div>
}

export function Prompts({rows, correction, letters=false}:{rows:Questions,correction:boolean,letters?:boolean}) {
  return <div className="fd-questions">{rows.map(([q,a],i)=>
    <section key={q}><b className="fle-num">{letters?String.fromCharCode(97+i)+')':(i+1)+'.'} </b>{q}<Lines answer={correction && a}/></section>)}</div>
}
