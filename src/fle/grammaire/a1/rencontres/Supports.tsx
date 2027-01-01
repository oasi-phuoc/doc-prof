import { Groupes } from '../../supports/Groupes'
import { classes } from '../../../entrainement/word-classes'
import { grammarTokens } from '../../../entrainement/grammar-tokens'
import type { Cas } from './principes'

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
