import type { ReactNode } from 'react'
import { PhraseOrderBlock } from '@/components/item-view/phrase'
import type { PhraseToken } from '@/math/types'
import { classes } from '../../../entrainement/word-classes'
import { createRng, shuffle } from '@/math/rng'
import { grammarTokens } from '../../../entrainement/grammar-tokens'
import type { Cas } from './principes'

export function Ligne({reponse,afficher}:{reponse:string,afficher:boolean}) {
  return <div className="rcg-ligne">{afficher&&<b className="fd-key">{reponse}</b>}</div>
}

export function Entourer({texte,reponse,choix,afficher}:{texte:string,reponse:string,choix:string[],afficher:boolean}) {
  const [avant,apres]=texte.split('…')
  return <div>{avant}<span className="rcg-choix">({choix.map((mot,i)=><span key={i}>
    {i>0?' / ':''}{afficher&&mot===reponse?<b className="fd-key fd-circled">{mot}</b>:mot}
  </span>)})</span>{apres}</div>
}

export function Blanc({texte,reponses,afficher,long=false}:{texte:string,reponses:string[],afficher:boolean,long?:boolean}) {
  return <div>{texte.split('…').map((part,i)=>{
    const mot=reponses[i-1]
    return i===0?part:<span key={i}>
      <span className={'rcg-trait'+(long?' rcg-large':'')}>{afficher&&<b className="fd-key">{mot}</b>}</span>
      {mot==='de'&&/^[A-ZÀ-Ü]/.test(part)?' ':''}{part}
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

export function Arbre({parent,autre,lien,enfants,branche=0}:{
  parent:string,autre?:string,lien?:string,enfants:string[],branche?:0|1
}) {
  return <div className="rcg-arbre">
    {autre?<div className="rcg-generation">
      <span>{parent}</span><small className={lien==='fratrie'?'rcg-fratrie':''}>{lien}</small><span>{autre}</span>
    </div>:<span>{parent}</span>}
    <div className={autre?'rcg-branche rcg-branche-'+branche:'rcg-branche'}>
      <small>{enfants.length===1?'enfant':'enfants'}</small>
      <div>{enfants.map(e=><span key={e}>{e}</span>)}</div>
    </div>
  </div>
}

function Groupes({tokens,phrase,tirage,afficher}:{tokens:PhraseToken[],phrase:string,tirage:number,afficher:boolean}) {
  const ordre=shuffle(createRng(tirage),tokens)
  if(ordre.every((mot,i)=>mot===tokens[i]))ordre.push(ordre.shift()!)
  return <PhraseOrderBlock item={{layout:'phrase-order',answer:phrase}} tokens={ordre} mode={afficher?'answers':'student'}/>
}

export function Gattegno({ligne,tirage,afficher,arbre=false}:{ligne:Cas,tirage:number,afficher:boolean,arbre?:boolean}){
  const [phrase,nom,enfant,lien]=ligne.valeurs
  const groupes=arbre?[nom,'est',lien,/ d’/.test(phrase)?'d’':'de',enfant]:phrase.replace(/\s*\?$/,'').split(/[ -]/)
  const tokens=groupes.map((text,i)=>({text,category:classes[ligne.classes?.[i]??'']??'nom'}))
  tokens.push({text:arbre?'.':'?',category:'interjection'})
  return <Groupes phrase={phrase} tokens={tokens} tirage={tirage} afficher={afficher}/>
}

export function OrdreFamille({phrase,tirage,afficher}:{phrase:string,tirage:number,afficher:boolean}){
  const tokens=grammarTokens(phrase,'famille-ordre')
  tokens.push({text:'.',category:'interjection'})
  return <><b>Commencez par « {tokens[0].text} ».</b>
    <Groupes phrase={phrase} tokens={tokens} tirage={tirage} afficher={afficher}/>
  </>
}
