import type {Picked} from '../../comprehension/questions'
import type {GrammarBatch} from '../questions'
import {cap} from './support'
import {accordVoisin,adjectifs,contacts,pratiqueEntree,type Entree} from './entreeImmeuble'
import {etape} from './parcours'
import './residence.css'

const exemples:Record<number,string>={
  261:'Vous fermez la grille. → Je constate. Fermez la grille. → Je donne une consigne.',
  262:'Une grille → Fermez la grille derrière vous.',
  263:'Vous fermez la grille. → Fermez la grille.',
  264:'La grille est ouverte. → Fermez la grille.',
  271:'Ta voisine te rend un livre. Dis merci. → Sois poli.',
  272:'Madame, soyez patiente, s’il vous plaît.',
  273:'Madame, soyez patiente. → Mesdames, soyez patientes.',
  274:'Deux voisins veulent entrer ensemble. → Soyez patients. Attendez votre tour.',
}
function Ligne({r,id,inverse,correction}:{r:Entree,id:number,inverse:boolean,correction:boolean}){
  const [a,b,c,d,e,f]=r.texte
  const trait=(mot:string)=><span className="fle-blank">{correction&&<b className="fd-key">{mot}</b>}</span>
  const ligne=(texte:string)=>correction?<div className="fd-key">{texte}</div>:<div className="fle-line"/>
  const choix=(oui:string,non:string)=><div>{(inverse?[non,oui]:[oui,non]).map((phrase,i)=>
    <div key={i}>{'AB'[i]} · {correction&&phrase===oui?<b className="fd-key">{phrase}</b>:phrase}</div>)}</div>
  if(id===261)return <><div className="fgi-fait">{a}</div>{choix(cap(b)+' '+c+'.','Vous '+b+' '+c+'.')}</>
  if(id===262)return <div className="fgi-illustration"><img src={r.image} alt={r.alt}/>{choix(a,b)}</div>
  if(id===263)return <><span className="fgi-fait">{a}</span> Vous {b} {c}.{ligne(cap(b)+' '+c+'.')}</>
  if(id===264)return <>
    <div>{a} <i>({b})</i></div>{ligne(e)}
    <div>{c} <i>({d})</i></div>{ligne(f)}
  </>
  if(id===271)return <><div>{a}</div>
    <div className="fgi-paire">{(inverse?[c,b]:[b,c]).map((mot,i)=><div key={i}>
      <img src={adjectifs.find(q=>q[0]===mot)![2]} alt={mot}/>
      <span className={correction&&mot===b?'fd-key':undefined}>Sois {mot}.</span>
    </div>)}</div>
  </>
  if(id===272){
    const [,verbe,forme]=contacts.find(x=>x[0]===b)!
    return <>
      <div>{a}</div><span className="fgi-fait">{cap(b)}</span> {trait(verbe)} {accordVoisin(c,forme)}.
    </>
  }
  if(id===273){
    const pluriel=b==='Monsieur'||b==='Madame'
    const feminin=b==='Madame'||b==='Mesdames'
    const titre=pluriel?feminin?'Mesdames':'Messieurs':feminin?'Madame':'Monsieur'
    const forme=feminin?'f':'m'
    return <>
      <div>{b}, soyez {accordVoisin(a,forme+(pluriel?'':'p'))}.</div>
      <div>→ {titre}, soyez {trait(accordVoisin(a,forme+(pluriel?'p':'')))}.</div>
    </>
  }
  return <>
    <div className="fgi-fait">{a}</div>
    <div>Vous parlez à {b}.</div>
    {ligne('Soyez '+accordVoisin(c,b==='deux voisins'?'mp':'fp')+', s’il vous plaît.')}
  </>
}
export function EntreeImmeuble({unit,id,draw,correction,batch,quantity,practice,start}:{
  unit:string,id:number,draw:number,correction:boolean,batch?:GrammarBatch,quantity?:number,practice?:Picked,start?:number
}){
  const [,,initial,,critere]=etape(unit,id)!
  const {offset,length}=batch??{offset:0,length:quantity??initial}
  const serie=pratiqueEntree(unit,id,draw,quantity,start).select(practice).slice(offset,offset+length)
  return <div className="ft-guichet fgi-immeuble" data-atelier={id}>
    {!offset&&<div><b>Exemple</b> · {exemples[id]}</div>}
    {serie.map((r,i)=><div className="fgi-ligne" key={r.ref} data-case={unit+'/'+id+'/'+r.ref}>
      <b className="fle-num">{offset+i+1}.</b>
      <div><Ligne id={id} r={r} correction={correction} inverse={(offset+i+draw)%2===1}/></div>
    </div>)}
    {correction&&<p className="fd-key">{critere}</p>}
  </div>
}
