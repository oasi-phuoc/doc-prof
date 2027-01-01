import { cap } from '../support'
import { visage } from '../album'
import { nom } from './cabinet'
import { de } from './sejour'
import { duoPhoto } from './trousse'
import { talents } from './sorties'
import { ligne,trou,type Cas } from './Elements'
import { RelierDeux as Relier } from '../../supports/RelierDeux'
import { illustration } from './SpectaclesFiche'

const feminin=(n:string)=>duoPhoto(n)[1]==='f'
const indice=(n:string)=>feminin(n)?'une artiste':'un artiste'
const det=(n:string)=>feminin(n)?'Cette':'Cet'
const pronom=(n:string)=>feminin(n)?'Elle':'Il'
const activite=(n:string,pluriel=false)=>talents.find(([art])=>art===n)![pluriel?2:1]
export function Sorties({id,texte:[a,b,c,d],correction,inverse}:Cas){
  const reponse=(s:string)=>ligne(correction,s)
  const portrait=(n:string)=><img className="fgc-objet" src={visage(duoPhoto(n))} alt={n}/>
  if(id===901){
    const escalier=a==='un escalier'
    const choix=inverse?['Cette entrée','Cet escalier']:['Cet escalier','Cette entrée']
    return <>
      <div className="fgc-quai fgc-centre">
        <div><b>A</b><img className="fgc-objet" src="/lib/images/vocabulaire/maison/escalier.webp" alt="Escalier"/></div>
        <div>{escalier&&<b>←</b>}{portrait('Léo')}{!escalier&&<b>→</b>}</div>
        <div><b>B</b><img className="fgc-objet" src="/lib/images/vocabulaire/maison/porte.webp" alt="Entrée"/></div>
      </div>
      ( {choix.map((s,i)=><span key={s}>{i?' / ':''}<b className={correction&&escalier===s.endsWith('escalier')?'fd-key fgc-entoure':''}>{s}</b></span>)} ) {b}.
    </>
  }
  if(id===902)return <>
    <div className="fgc-duo fgc-centre">{['A','B'].map(x=><div key={x} className="fgc-note">
      <b>Geste {x===b?'1':'2'} ↓</b><br/>{cap(a)} {x}
    </div>)}</div>
    <Relier gauche={['Cette salle-ci','Cette salle-là']} droite={['Salle A','Salle B']} inverse={b==='B'} correction={correction}/>
  </>
  if(id===903||id===904){
    const entree=id===904
    return <>
      <div className="fgc-duo fgc-centre">{(inverse?[b,c]:[c,b]).map(v=>
        <div key={v} className="fgc-note">
          <b>{c===v?'★ ':''}{cap(a)}</b><br/>
          {entree?<img className="fgc-objet" src="/lib/images/vocabulaire/maison/porte.webp" alt="Entrée"/>:illustration(a)}
          {entree?' Côté '+nom(v):' Près '+de(v)}
        </div>)}</div>
      {entree?<div className="fgc-bulle">Rendez-vous à {d}.{reponse('À '+d+', on se retrouve à cette entrée, côté '+nom(c)+'.')}</div>:
        <>« On se retrouve ici. »{reponse('On se retrouve devant ce '+nom(a)+', près '+de(c)+'.')}</>}
    </>
  }
  if(id===911)return <>{[a,c].map((n,i)=>
    <div key={n} className="fgc-duo">
      <div className="fgc-note"><b>{'AB'[i]} · {n}</b> · {indice(n)}</div>
      <div>{trou(correction,det(n))} artiste {activite(i?d:b)}.</div>
    </div>)}</>
  if(id===912)return <div className="fgc-photo">
    <div className="fgc-centre">{portrait(a)}<br/>{a} · {indice(a)} · {b}</div>
    <div>{reponse(det(a)+' artiste s’appelle '+a+'.')}{reponse(pronom(a)+' '+activite(b)+'.')}</div>
  </div>
  if(id===913)return <>
    <div className="fgc-duo">{[a,b].map(v=><div key={v} className="fgc-note">
      <b>{v}</b> ({pronom(v).toLowerCase()}) · {c}
    </div>)}</div>
    {reponse('Ces artistes forment un duo. '+(feminin(a)&&feminin(b)?'Elles':'Ils')+' '+activite(c,true)+'.')}
    {!correction&&reponse('')}
  </>
  if(id===914)return <>
    <div className="fgc-note"><b>{a} · un {b}.</b> Sa troupe {c} {d}.</div>
    {reponse('Ce '+b+' s’appelle '+a+'.')}{reponse('Cette troupe '+c+' avec lui '+d+'.')}
  </>
}
