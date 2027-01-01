import type { ReactNode } from 'react'
import { createRng, shuffle } from '@/math/rng'
import './reponses.css'

// Les questions restent dans la banque du sous-thème. Ces supports ne
// décident ni de la consigne, ni de la progression, ni du nombre d’items.
export function Ligne({reponse,afficher}:{reponse:string,afficher:boolean}) {
  return <div className="rcg-ligne">{afficher&&<b className="fd-key">{reponse}</b>}</div>
}

export function emphase(texte:string){
  return texte.split('**').map((s,i)=>i%2?<strong key={i}>{s}</strong>:s)
}

export function Entourer({texte,reponse,choix,afficher}:{texte:string,reponse:string,choix:string[],afficher:boolean}) {
  const [avant,apres]=texte.split('…')
  return <div>{emphase(avant)}<span className="rcg-choix">({choix.map((mot,i)=><span key={i}>
    {i>0?' / ':''}{afficher&&mot===reponse?<b className="fd-key fd-circled">{mot}</b>:mot}
  </span>)})</span>{emphase(apres)}</div>
}

export function Blanc({texte,reponses,afficher,long=false,adapter=false}:{texte:string,reponses:string[],afficher:boolean,long?:boolean,adapter?:boolean}) {
  return <div>{texte.split('…').map((part,i)=>{
    const mot=reponses[i-1]
    return i===0?emphase(part):<span key={i}>
      <span style={adapter ? {minWidth:Math.max(3.6,Math.min(26,(mot?.length??0)*.68+1))+'em'} : undefined}
        className={'rcg-trait'+(long?' rcg-large':'')}>{afficher&&<b className="fd-key">{mot}</b>}</span>
      {mot==='de'&&/^[A-ZÀ-Ü]/.test(part)?' ':''}{emphase(part)}
    </span>
  })}</div>
}

export function Relier({paires,afficher,tirage}:{paires:[ReactNode,string][],afficher:boolean,tirage:number}){
  // Avec deux associations, imposer un déplacement donnerait toujours 2 puis 1.
  const droite=shuffle(createRng(tirage*23),paires)
  return <div className="rcg-relier">
    {paires.map(([gauche],i)=><div key={i}>
      <div>{i+1}. {gauche}</div><i/><span/><i/>
      <div>{droite[i][1]} {afficher&&<b className="fd-key">({paires.indexOf(droite[i])+1})</b>}</div>
    </div>)}
  </div>
}

export function Carte({children}:{children:ReactNode}){
  return <div className="rcg-carte">{children}</div>
}
