import type {Picked} from '../../comprehension/questions'
import type {GrammarBatch} from '../questions'
import {courtes,pratiqueCartons,type Echange} from './atelierCartons'
import {cartons} from './cartons'
import {etape} from './parcours'
import './invitations.css'

function Carte({id,r,repere,correction}:{id:number,r:Echange,repere:boolean,correction:boolean}){
  const [a,b,c,d]=r.texte
  const trait=(mot:string)=><span className="fle-blank">{correction && <b className="fd-key">{mot}</b>}</span>
  const ligne=(texte:string)=>correction?<div className="fd-key">{texte}</div>:<div className="fle-line"/>
  if(id===171){
    const echanges=[[a,b,c],[b,a,d]]
    if(r.inverse)echanges.reverse()
    return <>
      <div className="fi-cartons">{echanges.map(([qui,pour,objet],k)=>
        <div className="fi-carton" key={k}><b>{'AB'[k]} · Bonjour {pour} !</b>
          <div>Je t’invite pour {objet}.</div><i>{qui}</i>
        </div>)}</div>
      <div className="fi-noms">{echanges.map(([auteur,invité],k)=>
        <span key={k}>{trait(auteur)} invite {trait(invité)}.</span>)}</div>
    </>
  }
  if(id===172){
    const qui=<>{repere&&<span> (Qui ?) </span>}{trait('par')} {a}</>
    const quoi=<>{repere&&<span> (Quelle occasion ?) </span>}{trait('pour')} {b}</>
    return <div className="fi-carton"><b>{c}</b>
      <div>{r.inverse && !repere?<>{trait('Pour')} {b}, vous êtes invités {qui}.</>:<>Vous êtes invités {qui} {quoi}.</>}</div>
    </div>
  }
  if(id===173){
    const {auteur,destinataire}=cartons[r.ref-1]
    const libre=c===courtes[0]
    const agendas=[[auteur,b],[destinataire,libre?'Je travaille à cette heure.':'Je suis libre à cette heure.']]
    const phrase=(nom:string,peut:boolean)=>nom+(peut?' peut venir.':' ne peut pas venir.')
    return <>
      <div><b>{a}</b></div>
      <div className="fi-cartons">{agendas.map(([nom,note],k)=>
        <div className="fi-carton" key={k}><b>{nom}</b><div>{note}</div></div>)}</div>
      {ligne(phrase(auteur,libre))}{ligne(phrase(destinataire,!libre))}
    </>
  }
  if(id===174)return <>
    <div className="fi-carton"><b>{a}</b><div>{b}</div></div>
    <div>Message envoyé · « {courtes.find(t=>t!==c)} »</div>{ligne(c)}
  </>
  if(id===175)return <>
    <div className="fi-carton"><b>{a}</b> · {b}</div>
    <div className="fi-ecrire">Un ami {ligne('Tu veux venir '+b+' ?')}</div>
    <div className="fi-ecrire">La professeure {ligne('Vous voulez venir '+b+' ?')}</div>
  </>
  return <>
    <div className="fi-carton"><b>{a}</b><div>Travail · {b} toute la journée</div><div>Jours libres · {c} et {d}</div></div>
    {!correction && <div className="fle-line"/>}{ligne('Merci ! Je ne peux pas venir '+b+'.')}{ligne('Je suis libre '+c+'.')}
    {correction&&<div className="fd-key">Ou « On se voit {d} ? »</div>}
  </>
}
const exemples:Record<number,string>={
  171:'« Bonjour Joe ! Je t’invite à dîner. Mila » → Mila invite Joe.',
  172:'Vous êtes invités par Nina pour son anniversaire.',
  173:'Lina est libre à 17 h. Sam travaille. → Lina peut venir. Sam ne peut pas venir.',
  174:'Je travaille à cette heure → Je ne peux pas venir.',
  175:'Tu veux venir mercredi à 8 h ? Vous voulez venir mercredi à 8 h ?',
  176:'Merci ! Je ne peux pas venir samedi. Je suis libre lundi.',
}
export function CartesInvitation({id,draw,correction,batch,quantity,practice,start}:{
  id:number,draw:number,correction:boolean,batch?:GrammarBatch,quantity?:number,practice?:Picked,start?:number
}){
  const [,,initial,,critere]=etape('a1-l03',id)!
  const {offset,length}=batch??{offset:0,length:quantity??initial}
  const serie=pratiqueCartons(id,draw,quantity,start).select(practice).slice(offset,offset+length)
  return <div className="ft-guichet fi-invitations" data-atelier={id}>
    {!offset && <div><b>Exemple</b> · {exemples[id]}</div>}
    {serie.map((r,i)=><div className="fi-ligne" key={r.ref} data-case={'a1-l03/'+id+'/'+r.ref}>
      <b className="fle-num">{offset+i+1}.</b>
      <div><Carte id={id} r={r} repere={offset+i===0} correction={correction}/></div>
    </div>)}
    {correction&&<p className="fd-key">{critere}</p>}
  </div>
}
