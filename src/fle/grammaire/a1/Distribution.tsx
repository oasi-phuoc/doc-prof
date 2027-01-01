import type {Picked} from '../../comprehension/questions'
import type {GrammarBatch} from '../questions'
import {pratiqueAvis,supports,objets,suiteEnvoi,type Avis} from './courrier'
import {etape} from './parcours'
import './logement.css'

export function avec(article:string,nom:string) {
  return article+(article==='l’'?'':' ')+nom
}
const exemples:Record<number,string>={
  201:'Je reçois un pli. → Le pli est fermé.',
  202:'Je reçois une facture. Je range la facture.',
  203:'Je traverse un parc. → Le parc est grand.',
  204:'J’ai reçu une facture. La facture est sur ton bureau.',
}
function Ligne({id,r,correction}:{id:number,r:Avis,correction:boolean}){
  const [a,b,c,d]=r.texte
  const trait=(mot:string)=><span className="fle-blank">{correction&&<b className="fd-key">{mot}</b>}</span>
  const ligne=(texte:string)=>correction?<div className="fd-key">{texte}</div>:<div className="fle-line"/>
  if(id===201&&suiteEnvoi[b]&&suiteEnvoi[c]){
    const fins=r.inverse?[c,b]:[b,c]
    return <div className="fa-relier flg-envois">{[b,c].map((nom,i)=>{
      const objet=objets.find(o=>o.nom===nom)!
      const [,article]=supports.find(s=>s[0]===nom)!
      return <div key={i}>
        <span><img src={objet.image} alt={nom}/>{i?'Il tient':'Le facteur porte'} {article} {nom}{i?'':' '+a}. •</span>
        <span>{correction&&<b className="fd-key">{r.inverse!==!!i?'B':'A'}</b>}</span>
        <span>• <b>{'AB'[i]}.</b> {suiteEnvoi[fins[i]]}</span>
      </div>
    })}</div>
  }
  // Des sélections personnalisées antérieures utilisent des numéros de suivi.
  if(id===201){
    const {nom,image}=r.objet!
    const [,article,reprise]=supports.find(t=>t[0]===nom)!
    return <>
      <div className="flg-paire">
        <div><img src={image} alt={nom}/><span>Je prends {avec(article,nom)} <b>{b}</b>.</span></div>
        <div>{(r.inverse?[c,b]:[b,c]).map((code,k)=>
          <span key={k}>{'AB'[k]} · {nom} <b>{code}</b></span>
        )}</div>
      </div>
      <div>Choix {trait(r.inverse?'B':'A')} · Je livre {trait(reprise)}{correction&&reprise==='l’'?'':' '}{nom} {a}.</div>
    </>
  }
  if(id===202)return <>{a} {b} {trait(d)}{correction&&d==='l’'?'':' '}{c}.</>
  if(id===203&&!supports.some(s=>s[0]===a)){
    const article=b==='un'?'Le':'La'
    const premier=b==='un'?'Un':'Une'
    return <>{c} ({(r.inverse?[article,premier]:[premier,article]).map((mot,i)=><span key={i}>
      {i>0&&' / '}{correction&&mot===article?<b className="fd-key">{mot}</b>:mot}</span>)}) {a} {d}</>
  }
  if(id===203){
    const meme=c===d
    const reprise=supports.find(t=>t[0]===a)![2]
    const faux=meme?b:reprise
    return <>
      <div className="flg-recu">Dépôt · {b} {a} {c} <span>Livraison · {a} {d}</span></div>
      <div>Avis erroné · « Je livre <b>{avec(faux,a)}</b> ce soir. »</div>
      {ligne('Je livre '+avec(meme?reprise:b,a)+' ce soir.')}
    </>
  }
  const phrase=avec(c,a)
  return <>
    <div className="flg-recu"><span>Reçu · {b} {a}</span><span>Lieu · {d}</span></div>
    {ligne('J’ai reçu '+b+' '+a+'.')}
    {ligne(phrase[0].toUpperCase()+phrase.slice(1)+' est '+d+'.')}
  </>
}
export function Distribution({id,draw,correction,batch,quantity,practice,start}:{
  id:number,draw:number,correction:boolean,batch?:GrammarBatch,quantity?:number,practice?:Picked,start?:number
}){
  const [,,initial,,critere]=etape('adresse',id)!
  const {offset,length}=batch??{offset:0,length:quantity??initial}
  const serie=pratiqueAvis(id,draw,quantity,start).select(practice).slice(offset,offset+length)
  return <div className="ft-guichet flg-logement" data-atelier={id}>
    {!offset&&<div><b>Exemple</b> · {exemples[id]}</div>}
    {serie.map((r,i)=><div className="flg-ligne" key={r.ref} data-case={'adresse/'+id+'/'+r.ref}>
      <b className="fle-num">{offset+i+1}.</b>
      <div><Ligne id={id} r={r} correction={correction}/></div>
    </div>)}
    {correction&&<p className="fd-key">{critere}</p>}
  </div>
}
