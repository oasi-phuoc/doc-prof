import type {Picked} from '../../comprehension/questions'
import type {GrammarBatch} from '../questions'
import {atelierDepannage,etats,possibilites,pouvoir,vient,classe,equipe,type Incident} from './atelierDepannage'
import {messages,ordres} from './interventionsDomicile'
import {etape} from './parcours'
import './depannage.css'

const exemples:Record<number,string>={
  231:'Radio en service → Je peux écouter la radio.',
  232:'Je peux écouter la radio. → Je souligne « peux » et j’entoure « écouter ».',
  233:'La radio marche. Je peux écouter la radio. → La radio est en panne. Je ne peux plus écouter la radio.',
  234:'La radio est en panne. → Vous pouvez réparer la radio ?',
  241:'L’équipe de trois personnes vient lundi.',
  242:'Vous venez changer la pile ? – Oui, je viens changer la pile.',
  243:'Mur sale → L’ouvrier vient laver le mur.',
  244:'La peintre vient peindre la porte à 9 h.',
  251:'Envoyez une image du mur. → Je prends une photo du mur.',
  252:'Vous prenez note du rendez-vous ? – Oui, je prends note du rendez-vous.',
  253:'Je prends note du prix. → Nous prenons note du prix.',
  254:'Vous prenez rendez-vous pour la peinture ? → Oui, nous prenons rendez-vous pour la peinture.',
}
function Ligne({r,id,inverse,correction}:{r:Incident,id:number,inverse:boolean,correction:boolean}){
  const [a,b,c,d]=r.texte
  const trait=(mot:string)=><span className="fle-blank">{correction&&<b className="fd-key">{mot}</b>}</span>
  const ligne=(texte:string)=>correction?<div className="fd-key">{texte}</div>:<div className="fle-line"/>
  const choix=(mots:string[],solution:string)=>mots.map((m,i)=>
    <span key={i}>{i>0&&' / '}{correction&&m===solution?<b className="fd-key">{m}</b>:m}</span>)
  function relier(debuts:string[],fins:string[]){
    const droite=inverse?[fins[1],fins[0]]:fins
    return <div className="fa-relier">{debuts.map((debut,i)=><div key={i}>
      <span>{debut} •</span>
      <span>{correction&&<b className="fd-key">{inverse!==!!i?'B':'A'}</b>}</span>
      <span>• <b>{'AB'[i]}.</b> {droite[i]}.</span>
    </div>)}</div>
  }
  if(id===231)return <div className="fgd-test">
    <div><img src={r.image} alt={r.nom}/>{r.nom}</div>
    <div><b>{a}</b><div>Je ({choix(inverse?[...possibilites].reverse():possibilites,possibilites[a===etats[0]?0:1])}) {b}.</div></div>
  </div>
  if(id===232){
    const [verbe,...suite]=b.split(' ')
    return <><span className="fgd-info">{r.nom}</span> {a} {correction?<u className="fd-key">{pouvoir(a)}</u>:pouvoir(a)}{' '}
      {correction?<b className="fd-key fgd-rond">{verbe}</b>:verbe} {suite.join(' ')}.</>
  }
  if(id===233)return <>
    <div className="fgd-deux"><span>Avant · Je peux {a}.</span><span>Maintenant · {b}</span></div>
    {ligne('Je ne peux plus '+a+'.')}
  </>
  if(id===234)return <>
    <div className="fgd-message">{a}</div>
    <div>Aide · {b}</div>{ligne('Vous pouvez '+b+' ?')}
  </>
  if(id===241)return <>
    <div className="fgd-info">{c} · {a}</div>
    <div>{b} ( {choix(['vient','viennent'],vient(b))} ) à {c}.</div>
  </>
  if(id===242){
    const accueil=<div>Accueil · {c==='Accueil'?'Vous':'D’accord. Vous'} {trait('venez')} {b}{c==='Accueil'?' ?':'.'}</div>
    const artisan=<div>Artisan · Je {trait('viens')} {b}.</div>
    return <><div className="fgd-info">{a}</div>
      {c==='Accueil'?<>{accueil}{artisan}</>:<>{artisan}{accueil}</>}
    </>
  }
  if(id===243){
    const autre=ordres.find(o=>o.action===d)
    const debut=(motif:string,sujet:string)=>motif+' · '+sujet+' '+vient(sujet)
    if(autre)return relier([debut(a,b),debut(autre.motif,autre.sujet)],[c,d])
    // Une ancienne fiche peut contenir un distracteur personnalisé sans second ordre.
    return <>
    <div className="fgd-info">{a}</div>
    <div>{b} {vient(b)} ( {choix(inverse?[d,c]:[c,d],c)} ).</div>
  </>
  }
  if(id===244)return <>
    <div className="fgd-deux"><b>{a} · {b}</b><span>{c}</span></div>
    {ligne(a+' '+vient(a)+' '+c+' à '+b+'.')}
  </>
  if(id===251){
    const autres=messages.filter(m=>classe(m.action)!==classe(b)&&m.message!==a)
    const second=autres[r.ref%autres.length]
    return relier([a,second.message],['Je prends '+b,'Je prends '+second.action])
  }
  if(id===252)return <>
    <div className="fgd-info">{a}</div>
    <div>Concierge · Vous {trait('prenez')} {b} ?</div>
    <div>Locataire · Oui, {c.toLowerCase()} {trait(c==='Je'?'prends':'prenons')} {b}.</div>
  </>
  if(id===253){
    const [sujet,verbe]=equipe(c)
    return <><div className="fgd-info">{a} → {sujet}</div><div>{c} {c==='Je'||c==='Tu'?'prends':'prend'} {b}.</div>
      {ligne(sujet+' '+verbe+' '+b+'.')}
    </>
  }
  return <><div className="fgd-message">Concierge · {a.split('. ')[0]}. Vous prenez {b} ?</div>
    <div>Qui répond ? {c}</div>{ligne('Oui, '+(c==='Moi'?'je prends':'nous prenons')+' '+b+'.')}</>
}

export function Depannage({unit,id,draw,correction,batch,quantity,practice,start}:{
  unit:string,id:number,draw:number,correction:boolean,batch?:GrammarBatch,quantity?:number,practice?:Picked,start?:number
}){
  const [,,initial,,critere]=etape(unit,id)!
  const {offset,length}=batch??{offset:0,length:quantity??initial}
  const serie=atelierDepannage(unit,id,draw,quantity,start).select(practice).slice(offset,offset+length)
  return <div className="ft-guichet fgd-depannage" data-atelier={id}>
    {!offset&&<div><b>Exemple</b> · {exemples[id]}</div>}
    {serie.map((r,i)=><div className="fgd-ligne" key={r.ref} data-case={unit+'/'+id+'/'+r.ref}>
      <b className="fle-num">{offset+i+1}.</b>
      <div><Ligne id={id} r={r} correction={correction} inverse={(offset+i+draw)%2===1}/></div>
    </div>)}
    {correction&&<p className="fd-key">{critere}</p>}
  </div>
}
