import type {Picked} from '../../comprehension/questions'
import type {GrammarBatch} from '../questions'
import {cap,join} from './support'
import {etape} from './parcours'
import {pratiqueJournee,cleAction} from './programmeJournee'
import {actionsJour} from './etapesJour'
import {gestes,repereGeste,formeGeste,toiletteJour,conjuguerToilette} from './gestesJour'
import {marqueMoment,plats,horairesRepas,verbesRepas} from './repasJour'
import {joursCours,phraseFrequence} from './frequenceJour'
import './journee.css'

const exemples:Record<number,string>={
  361:'6 h, se lever. 8 h, partir. → D’abord, se lever. Enfin, partir.',
  362:'Je lis. Je dessine. → D’abord, je lis. Puis, je dessine.',
  363:'Tous les jours, je cours. Aujourd’hui, je marche. → Ce matin, je marche.',
  364:'Jouer, écrire, dormir → D’abord, je joue. Puis, j’écris. Enfin, je dors.',
  371:'Une personne dit « Je me repose. » Deux personnes disent « Nous nous reposons. »',
  372:'Il se lève. Tu te lèves.',
  373:'Je me lève avec le soleil. → Nous nous levons avec le soleil.',
  374:'Alix · 8 h, Kim et Luc · 7 h → Alix se lève à 8 h. Kim et Luc se lèvent à 7 h.',
  381:'Elle se lave et elle s’habille. → Soulignez « se » et « s’ ».',
  382:'Je me habille. → Je m’habille.',
  383:'Il se coiffe. → S’habiller → Il s’habille.',
  384:'Se préparer, s’habiller → Je me prépare. Je m’habille.',
  391:'Foyer suisse romand · Souper à 18 h. Quand est-ce qu’on soupe ? → On soupe à 18 h.',
  392:'On mange le soir. On boit du thé à 17 h.',
  393:'Nous mangeons à la maison. → On mange à la maison.',
  394:'Viens déjeuner ! → À quelle heure ? — À 8 h. — D’accord, on déjeune à 8 h.',
  401:'Chaque jour, je prends le tram. → Je prends toujours le tram.',
  402:'Dans ce relevé, deux sorties au parc → parfois.',
  403:'Zéro sortie en bus → Je ne prends jamais le bus ce mois-ci.',
  404:'Deux jours puis cinq jours → La première semaine, je chante parfois. La deuxième, je chante toujours.',
}

type Cas={id:number,texte:string[],rang:number,ordre:number[],correction:boolean}
const ligne=(corrige:boolean,reponse:string)=>corrige?<div className="fd-key">{reponse}</div>:<div className="fle-line"/>
const trait=(corrige:boolean,mot:string)=><span className="fle-blank">{corrige&&<b className="fd-key">{mot}</b>}</span>
function Etapes({id,texte,rang,correction}:Cas){
  if(id===361)return <>
    <div className="fjo-frise">{[0,2,4,6].map(i=><div key={i}><b>{texte[i]}</b><div>{texte[i+1]}</div></div>)}</div>
    <div className="fjo-reperes">• D’abord {correction&&<b className="fd-key">{texte[1]}</b>}<span>• Enfin {correction&&<b className="fd-key">{texte[7]}</b>}</span></div>
  </>
  if(id===363)return <>
    <div className="fjo-paire"><div>Tous les jours · {texte[0]}.</div><div>Aujourd’hui · {texte[1]}.</div></div>
    {ligne(correction,'Ce matin, '+texte[1]+'.')}
  </>
  const etapes=texte.map(a=>actionsJour[cleAction(a)])
  const mots=['D’abord','Puis','Enfin']
  const recit=etapes.map(([,action],j)=>mots[j]+', '+action+'.')
  return <>
    <div className="fjo-scenes">{etapes.map(([legende,action,image],j)=><div key={j}>
      <img src={image} alt={legende}/>
      {id===362?<div>{rang%3===j?trait(correction,mots[j]):mots[j]}, {action}.</div>:<div>{legende}</div>}
    </div>)}</div>
    {id===364&&<>{ligne(correction,recit.slice(0,2).join(' '))}{ligne(correction,recit[2])}</>}
  </>
}

function Routines({id,texte:[verbe,fin,a,b,c,d],rang,correction}:Cas){
  const phrase=(s:string)=>s+' '+formeGeste(verbe,s).join(' ')+' '+fin
  if(id===371){
    const bulles=[phrase('Je'),phrase('Nous')]
    const scenes=[a+' parle.',b+' parlent ensemble.']
    return [0,1].map(j=><div className="fjo-relier" key={j}>
      <span className="fjo-bulle"><b>{'AB'[j]}.</b> {bulles[j]}.</span>
      <span>• {correction&&<b className="fd-key">{1+(j+rang)%2}</b>} •</span>
      <span><b>{j+1}.</b> {scenes[(j+rang)%2]}</span>
    </div>)
  }
  if(id===372){
    const [pronom,forme]=formeGeste(verbe,a)
    return <>{a} {trait(correction,pronom)} {forme} {fin}.</>
  }
  if(id===373){
    const image=<img src={repereGeste(verbe)} alt={gestes[verbe][4]}/>
    return <>
      <div className="fjo-objet">{image}<span>→</span>{image}{image}<span>{phrase('Je')}.</span></div>
      {ligne(correction,phrase('Nous')+'.')}
    </>
  }
  return <>
    <b>{cap(gestes[verbe][0])}</b> · {fin}
    {[[a,b],[c,d]].map(([s,h])=><div key={s}>
      <div className="fjo-note">{s} · {h}</div>
      {ligne(correction,'À '+h+', '+phrase(s)+'.')}
    </div>)}
  </>
}

function Toilette({id,texte:[a,b,precision,s],rang,correction}:Cas){
  const legende=(sujet:string,geste:string)=>{
    const [p,v]=conjuguerToilette(sujet,geste)
    return sujet+' '+join(p,v)
  }
  const carte=(geste:string)=>{
    const [mot,,image]=toiletteJour[geste]
    return <img src={image} alt={mot}/>
  }
  if(id===382){
    const geste=rang%3===0?a:b
    const [p,v]=conjuguerToilette(s,geste)
    const erreur=rang%3===1?p[0]+'e '+v:p+' '+v
    return <>{s} {erreur} {precision}.{ligne(correction,legende(s,geste)+' '+precision+'.')}</>
  }
  if(id===381){
    const pron=(geste:string)=>{
      const [p,v]=conjuguerToilette(s,geste)
      return <>{correction?<u className="fd-key">{p}</u>:p}{p.endsWith('’')?'':' '}{v}</>
    }
    return <>
      <div className="fjo-vignettes">{carte(a)}{carte(b)}</div>
      {s} {pron(a)} et {s.toLowerCase()} {pron(b)} {precision}.
    </>
  }
  if(id===383)return <>
    <div className="fjo-objet">{carte(a)} {toiletteJour[a][0]} → {carte(b)} {toiletteJour[b][0]}</div>
    {legende(s,a)} {precision}.
    {ligne(correction,legende(s,b)+' '+precision+'.')}
  </>
  return <>
    <div className="fjo-note">{cap(precision)}</div>
    <div className="fjo-scenes">{[a,b].map(g=><div key={g}>
      {carte(g)}<div>{toiletteJour[g][0]}</div>
      {ligne(correction,legende('Je',g)+'.')}
    </div>)}</div>
  </>
}
function Repas({id,texte,ordre,correction,rang}:Cas){
  const [a,b,c,d,e]=texte
  if(id===391){
    const i=horairesRepas.indexOf(e)
    const verbe=verbesRepas[i]
    return <>
      <div className="fjo-note"><b>Foyer romand · {1+rang%28} mars</b> · Au menu, {d}</div>
      <div>Matin · {a} — Midi · {b} — Soir · {c}</div>
      {horairesRepas.map((repas,j)=><div key={repas} className="fjo-relier">
        <span>{repas} •</span>
        <span>{correction&&<b className="fd-key">{texte[j]}</b>}</span>
        <span>• {texte[ordre[j]]}</span>
      </div>)}
      Quand est-ce qu’on {verbe} ? {ligne(correction,'On '+verbe+' à '+texte[i]+'.')}
    </>
  }
  if(id===394)return <>
    <div>— {a}</div>
    {ligne(correction,'— À quelle heure ?')}
    <div>— À {b}.</div>
    {ligne(correction,'— D’accord, on dîne à '+b+'.')}
  </>
  const [nous,on]=plats[a]
  const marque=marqueMoment(c)
  if(id===392)return <>On {on} {b} {trait(correction,marque)} {c}.</>
  return <>Nous {nous} {b} {marque} {c}.{ligne(correction,'On '+on+' '+b+' '+marque+' '+c+'.')}</>
}
function Semaine({id,texte:[a,b,c,d,e,f],rang,correction}:Cas){
  const frise=(n:string,oui:string,non:string)=><div className="fjo-frise">
    {joursCours.map((jour,j)=><div key={j}><b>{jour}</b><div>{(j+rang)%5<Number(n)?oui:non}</div></div>)}
  </div>
  if(id===401){
    const mot=f==='5'?'toujours':'jamais'
    const [debut,fin]=phraseFrequence(a,b,c,mot).split(mot)
    return <>{frise(f,d,e)}{debut}{trait(correction,mot)}{fin}.</>
  }
  if(id===402)return <>
    <div className="fjo-note">Souvent · 4 à 5 fois. Parfois · 1 à 2 fois.</div>
    {[[a,b],[c,d]].map(([activite,n],j)=><div className="fjo-relier" key={j}>
      <span>{cap(activite)} · {n} fois •</span>
      <span>{correction&&<b className="fd-key">{+n<3?'parfois':'souvent'}</b>}</span>
      <span>• {j?'Parfois':'Souvent'}</span>
    </div>)}
  </>
  if(id===403)return <>
    <div className="fjo-note">Ce mois-ci · 0 fois</div>
    « {phraseFrequence(a,b,c,'souvent')}. »
    {ligne(correction,phraseFrequence(a,b,c,'jamais')+' ce mois-ci.')}
  </>
  return <>
    <b>{a} {b} {c}.</b> Oui = activité faite.
    {[d,e].map((n,j)=><div key={j}>
      Semaine {'AB'[j]}
      {frise(n,'oui','non')}
      {ligne(correction,(j?'La deuxième semaine, ':'La première semaine, ')+phraseFrequence(a,b,c,n==='5'?'toujours':'parfois')+'.')}
    </div>)}
  </>
}

export function Journee({unit,id,draw,correction,batch,quantity,practice,start}:{
  unit:string,id:number,draw:number,correction:boolean,batch?:GrammarBatch,quantity?:number,practice?:Picked,start?:number
}){
  const [,,initial,,critere]=etape(unit,id)!
  const {offset,length}=batch??{offset:0,length:quantity??initial}
  const serie=pratiqueJournee(unit,id,draw,quantity,start).select(practice).slice(offset,offset+length)
  const Question=unit==='tempsJournee'?Etapes:unit==='rituels'?Routines:unit==='a1-l08'?Toilette:unit==='troisRepas'?Repas:Semaine
  return <div className="ft-guichet fjo-journee" data-atelier={id}>
    {!offset&&<div><b>Exemple</b> · {exemples[id]}</div>}
    {serie.map((cas,i)=><div className="fjo-ligne" key={cas.ref} data-case={unit+'/'+id+'/'+cas.ref}>
      <b className="fle-num">{offset+i+1}.</b>
      <div><Question {...cas} id={id} correction={correction}/></div>
    </div>)}
    {correction&&<p className="fd-key">{critere}</p>}
  </div>
}
