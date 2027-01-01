import type {Picked} from '../../comprehension/questions'
import type {GrammarBatch} from '../questions'
import {createRng,shuffle} from '@/math/rng'
import {etiquette,lieux,pratiquePiece,plurielDe} from './pieces'
import {etape} from './parcours'
import './logement.css'

const exemples:Record<number,string>={
  221:'Sur le plan, je trouve le bureau et les toilettes.',
  222:'« Je visite les bureaux. » → Je cherche deux bureaux sur le plan.',
  223:'Le bureau devient deux pièces. → les bureaux',
  224:'Le bureau porte une croix. → Je repeins le bureau.',
}
function Symbole({mot,numero,marque=false}:{mot:string,numero:string,marque?:boolean}){
  const piece=etiquette(mot)
  return <div className="flg-cellule">
    <b>{numero}{marque&&' ×'}</b>
    {Array.from({length:piece.n},(_,i)=><span key={i}><img src={piece.image} alt={piece.nom}/></span>)}
  </div>
}
export function PetitPlan(){
  return <div className="flg-plan flg-petit">
    {['entrée','salon','chambres','toilettes'].map((mot,i)=><Symbole key={mot} numero={String(i+1)} mot={mot}/>)}
  </div>
}
function Piece({id,texte,correction,numero,inverse}:{id:number,texte:string[],correction:boolean,numero:number,inverse:boolean}){
  const [a,b]=texte
  const piece=etiquette(a)
  const trait=(mot:string)=><span className="fle-blank">{correction&&<b className="fd-key">{mot}</b>}</span>
  const ligne=(texte:string)=>correction?<div className="fd-key">{texte}</div>:<div className="fle-line"/>
  if(id===221)return <div className="flg-duo"><Symbole mot={a} numero={String(numero)}/>
    <span>{trait(piece.det)}{correction&&piece.det==='l’'?'':' '}{a}</span></div>
  if(id===222)return <>
    <div className="flg-plan">{(inverse?[b,a]:[a,b]).map((nom,i)=><Symbole key={i} mot={nom} numero={String(i+1)}/>)}</div>
    <div className="flg-duo">{[a,b].map((mot,i)=><span key={i}>
      <b>{'AB'[i]}.</b> Voici {etiquette(mot).texte}. → {trait(inverse!==!!i?'2':'1')}
    </span>)}</div>
  </>
  if(id===223){
    const avant=b==='1'?plurielDe(a):piece
    const apres=b==='1'?piece:plurielDe(a)
    return <>
      <div className="flg-plan"><Symbole mot={avant.mot} numero="Avant"/><Symbole mot={apres.mot} numero="Après"/></div>
      <div className="flg-duo"><span>{avant.texte} →</span>{ligne(apres.texte)}</div>
    </>
  }
  const autre=etiquette(b)
  const rng=createRng(numero+(inverse?0:132))
  const autres=shuffle(rng,lieux.filter(l=>l.n===1&&l.nom!==piece.nom&&l.nom!==autre.nom))
  const plan=shuffle(rng,[a,b,autres[0].mot,autres[1].mot])
  return <>
    <div className="flg-plan">{plan.map((mot,i)=>
      <Symbole mot={mot} numero={String(i+1)} marque={mot===a||mot===b} key={i}/>)}</div>
    <div>{plan.map((mot,i)=>(i+1)+' · '+mot).join(' / ')}</div>
    {ligne('Je repeins '+piece.texte+' et '+autre.texte+'.')}
  </>
}

export function PlanLogement({id,draw,correction,batch,quantity,practice}:{
  id:number,draw:number,correction:boolean,batch?:GrammarBatch,quantity?:number,practice?:Picked
}){
  const [,,initial,,critere]=etape('a1-l04',id)!
  const {offset,length}=batch??{offset:0,length:quantity??initial}
  const serie=pratiquePiece(id,draw,quantity).select(practice).slice(offset,offset+length)
  return <div className="ft-guichet flg-logement" data-atelier={id}>
    {!offset&&<div><b>Exemple</b> · {exemples[id]}</div>}
    {serie.map((r,i)=><div className="flg-ligne" key={r.ref} data-case={'a1-l04/'+id+'/'+r.ref}>
      <b className="fle-num">{offset+i+1}.</b>
      <div><Piece id={id} texte={r.texte} correction={correction} numero={offset+i+1} inverse={(draw+Math.floor((i+offset)/2)+r.ref)%2===0}/></div>
    </div>)}
    {correction&&<p className="fd-key">{critere}</p>}
  </div>
}
