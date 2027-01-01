import type {Cas} from '../cahier/Elements'
import {ligne,trou} from '../cahier/Elements'
import {cap} from '../support'
import lexique from '../../../dossier/banques.json'
import {etiquette,fourniture} from './fournitures'
import {accordGroupe,qualite} from './equipe'
import {aller} from './projets'
import './travail.css'

export function Bureau({id,texte:[a,b,c],correction,inverse}:Cas){
  const image=(mot:string)=><img key={mot} src={fourniture(mot).image} alt={mot}/>
  const besoin=(mot:string)=>fourniture(mot).demande+' '+mot
  if(id===411)return <>
    <div className="fgc-duo fgt-centre">
      <div>Bureau complet<div className="fgt-plan">{(inverse?[a,b,c]:a.length%2?[b,a,c]:[b,c,a]).map(image)}</div></div>
      <div>Votre bureau<div className="fgt-plan">{[b,c].map(image)}</div></div>
    </div>
    {ligne(correction,'J’ai besoin '+besoin(a)+'.')}
  </>
  if(id===412)return <div className="fgt-texte">
    <b>Bon de commande</b>
    <div>Nous avons besoin {trou(correction,fourniture(a).demande)} {a} et {trou(correction,fourniture(b).demande)} {b}.</div>
  </div>
  if(id===413)return <div className="fgt-trio">{[a,b,c].map((mot,i)=>{
    const [nom,reponse]=etiquette(mot,i+1)
    return <div key={mot}>
      <div className="fgt-plan">{Array.from({length:i+1},(_,j)=><span key={j}>{image(mot)}</span>)}</div>
      <div>{nom}</div>
      {trou(correction,reponse)}
    </div>
  })}</div>
  return <>
    <div>Absents · {a}, {b}. Livraison · {c} (neuf).</div>
    <div className="fgt-texte">
      <b>À · Service informatique</b>
      <div>Bonjour,</div>
      {ligne(correction,'J’ai besoin '+besoin(a)+' et '+besoin(b)+'.')}
      {ligne(correction,fourniture(c).defini+c+' est '+fourniture(c).neuf+'.')}
      <div>Merci et bonne journée.</div>
    </div>
  </>
}
export function Collegues({id,texte:[a,b,c,d,e],correction,inverse}:Cas){
  if(id===421)return <>
    <div>{a}</div>
    Elle est ( {[0,1].map((i)=>{
      const mot=[b,c][inverse?1-i:i]
      const label=qualite(mot,true)
      return <span key={mot}>{i?' / ':''}{correction&&mot===b?<b className="fd-key">{label}</b>:label}</span>
    })} ).
  </>
  if(id===422)return <div className="fgt-photo">
    <img src={lexique['a1-l09'][6].image} alt="Des collègues au travail."/>
    <div>{(inverse?[b,a]:[a,b]).map(s=>{
      const [verbe,adj]=accordGroupe(s,c)
      return <div key={s}>{s} {trou(correction,verbe)} {adj}.</div>
    })}</div>
  </div>
  if(id===423)return <>
    <div className="fgc-duo">
      <div className="fgt-texte">{a} est {qualite(c,true)}.</div>
      <div className="fgt-texte">{b} est aussi {qualite(c,true)}.</div>
    </div>
    {ligne(correction,a+' et '+b+' sont '+qualite(c,true,true)+'.')}
  </>
  return <>
    <div className="fgc-duo">
      <div className="fgt-texte">{a} · {b}</div>
      <div className="fgt-texte">{c} · {d}</div>
    </div>
    Toutes les deux · {e}
    {ligne(correction,a+' est '+qualite(b,true)+'.')}
    {ligne(correction,c+' est '+qualite(d,true)+'.')}
    {ligne(correction,'Elles sont '+qualite(e,true,true)+'.')}
  </>
}
export function Entreprise({id,texte:[a,b,c,d],correction,inverse}:Cas){
  if(id===431)return (inverse?[b,c]:[c,b]).map((suite,i)=>{
    const phrase=a+' '+aller(a)+' '+suite+'.'
    return <div key={i}>{i?'B':'A'}. {correction&&suite===c?<b className="fd-key">{phrase}</b>:phrase}</div>
  })
  if(id===432)return <>
    <div className="fgt-texte"><b>{c}</b> · {a} · {b}</div>
    {ligne(correction,a+' '+aller(a)+' '+b+' à '+c+'.')}
  </>
  if(id===433)return <div className="fgc-duo">
    <div className="fgc-bulle">Vous allez {a}.</div>
    <div className="fgc-bulle">{ligne(correction,'Nous allons '+a+'.')}</div>
  </div>
  return <>
    <div className="fgc-duo">
      <div className="fgt-texte">{a} · {cap(b)}</div>
      <div className="fgt-texte">{c} · {cap(d)}</div>
    </div>
    {ligne(correction,'À '+a+', nous allons '+b+'.')}
    {ligne(correction,'À '+c+', nous allons '+d+'.')}
  </>
}
