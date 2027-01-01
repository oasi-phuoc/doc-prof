import type {PhraseToken} from '@/math/types'
import type {Picked} from '../../comprehension/questions'
import {OrderedSentence} from '../../entrainement/SentenceOrder'
import type {GrammarBatch} from '../questions'
import {cap,vowel} from './support'
import {interdiction,intentions,pratiqueBuanderie,type LigneBuanderie} from './panneauBuanderie'
import {etape} from './parcours'
import './residence.css'

const exemples:Record<number,string>={
  281:'Fermez le local. → Ne fermez pas le local. Entourez « ne » et « pas ».',
  282:'Interdit de courir. → Barrez « Courez. » et gardez « Ne courez pas. »',
  283:'Laisser des sacs dans le couloir → Ne laissez pas de sacs dans le couloir.',
  284:'Un panier bloque la porte. → Ne laissez pas le panier ici. Mettez le panier sur la table.',
  285:'Ne fermez pas le local. → Il ne faut pas fermer le local.',
  286:'Je peux laver mon linge. (permission) Je dois payer. (obligation) Je veux finir tôt. (souhait)',
}

// Le complément fourni garde son article, y compris « de » après la négation.
// Le groupe élidé reste entier durant le mélange de l’exercice 283.
export function groupesInterdits(verbe:string,fin:string):PhraseToken[]{
  const mots:PhraseToken[]=vowel(verbe)?[{text:'N’'+verbe,category:'verbe'}]
    :[{text:'Ne',category:'negation'},{text:verbe,category:'verbe'}]
  return [...mots,{text:'pas',category:'negation'},{text:fin+'.',category:/^(sur|près|devant|après|à|avant|dans|avec) /.test(fin)?'preposition':'nom'}]
}
function Panneau({r,id,graine,correction}:{r:LigneBuanderie,id:number,graine:number,correction:boolean}){
  const [a,b,c,d]=r.texte
  const ligne=(texte:string)=>correction?<div className="fd-key">{texte}</div>:<div className="fle-line"/>
  if(id===281){
    const mot=(s:string)=>correction?<b className="fd-circled fd-key">{s}</b>:s
    return <>{mot(vowel(a)?'N’':'Ne')}{!vowel(a)&&' '}{a} {mot('pas')} {b}.</>
  }
  if(id===282){
    const contraire=cap(b)+' '+c+'.'
    const correcte=interdiction(b,d)
    return <>
      <span className="fgi-fait">Interdit {vowel(a)?'d’':'de '}{a} {c}</span>
      {(graine%2?[contraire,correcte]:[correcte,contraire]).map(texte=>
        <div key={texte}>{correction&&texte===contraire?<s className="fd-key">{texte}</s>:texte}</div>)}
    </>
  }
  if(id===283)return <OrderedSentence sentence={interdiction(a,b)} tokens={groupesInterdits(a,b)} seed={graine} correction={correction}/>
  if(id===284)return <>
    <div className="fgi-illustration"><img src={r.image} alt={a}/>
      <div><b>{cap(a)}</b><div>Interdit · {b}</div><div>Autorisé · {c}</div></div>
    </div>
    {ligne('Ne laissez pas '+a+' '+b+'.')}
    {ligne('Mettez '+a+' '+c+'.')}
  </>
  if(id===285)return <>
    <div>{interdiction(b,c)} <i>({a})</i></div>
    {ligne('Il ne faut pas '+a+' '+c+'.')}
  </>
  return <>
    <div>{a}</div>
    Je <span className="fle-blank">{correction&&<b className="fd-key">{intentions.find(([label])=>label===c)?.[1]}</b>}</span> {b}.
    {correction&&<div className="fd-key">{c}.</div>}
  </>
}
export function Buanderie({id,draw,correction,batch,quantity,practice,start}:{
  id:number,draw:number,correction:boolean,batch?:GrammarBatch,quantity?:number,practice?:Picked,start?:number
}){
  const [,,initial,,critere]=etape('voisinage',id)!
  const {offset,length}=batch??{offset:0,length:quantity??initial}
  const serie=pratiqueBuanderie(id,draw,quantity,start).select(practice).slice(offset,offset+length)
  return <div className="ft-guichet fgi-immeuble" data-atelier={id}>
    {!offset&&<div><b>Exemple</b> · {exemples[id]}</div>}
    {serie.map((r,i)=><div className="fgi-ligne" key={r.ref} data-case={'voisinage/'+id+'/'+r.ref}>
      <b className="fle-num">{offset+i+1}.</b>
      <div><Panneau id={id} r={r} correction={correction} graine={offset+i+draw}/></div>
    </div>)}
    {correction&&<p className="fd-key">{critere}</p>}
  </div>
}
