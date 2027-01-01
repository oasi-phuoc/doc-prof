import type { ReactNode } from 'react'
export type Cas = {id:number,texte:string[],correction:boolean,inverse?:boolean}
export function ligne(correction:boolean,solution:string) {
  return correction?<div className="fd-key">{solution}</div>:<div className="fle-line"/>
}
export function trou(correction:boolean,solution:string) {
  return <span className="fle-blank">{correction&&<b className="fd-key">{solution}</b>}</span>
}
export function caseChoix(oui:boolean,label:ReactNode) {
  return <span className={oui?'fd-key':''}>{oui?'☑':'☐'} {label}</span>
}
