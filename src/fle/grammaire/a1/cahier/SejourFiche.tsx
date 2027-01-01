import { cap } from '../support'
import { nom } from './cabinet'
import { de, inverseDe, imageSejour } from './sejour'
import { ligne, trou, type Cas } from './Elements'

function Nuit({objet,position,meuble,sens}:{objet:string,position:string,meuble?:string,sens?:string}){
  const table=<div className="fgc-table">
    <img className={'fgc-place '+(position==='sur'?'fgc-dessus':'fgc-dessous')} alt={objet} src={imageSejour(objet)}/>
    <span/>
  </div>
  const voisin=meuble&&<img className="fgc-objet" alt={meuble} src={imageSejour(meuble)}/>
  return <div className="fgc-nuit">{sens==='à gauche'&&voisin}{table}{sens==='à droite'&&voisin}</div>
}

export function Sejour({id,texte:[a,b,c,d],correction,inverse}:Cas){
  const reponse=(s:string)=>ligne(correction,s)
  const souligne=(s:string)=>correction?<u className="fd-key">{s}</u>:s
  const photo=(n:string)=><img className="fgc-objet" key={n} src={imageSejour(n)} alt={n}/>
  if(id===841)return <>
    <div className="fgc-nuit">{[b,a,c].map(photo)}</div>
    {cap(a)} est entre {souligne(b)} et {souligne(c)}.
  </>
  if(id===842)return <>
    <div className="fgc-duo fgc-centre">{[b==='sur'?'sous':'sur',b].map((v,i)=>
      <div key={v}><b>{'AB'[i]}</b><Nuit objet={a} position={v}/></div>
    )}</div>
    {cap(a)} est {trou(correction,b)} la table.
  </>
  if(id===843)return <>
    {cap(a)} est {c} {de(b)}.　→　<b>{cap(b)}</b>
    {reponse(cap(b)+' est '+inverseDe(c)+' '+de(a)+'.')}
  </>
  if(id===844)return <>
    <div className="fgc-quai fgc-centre">{[inverseDe(c),c,c].map((sens,i)=>
      <div key={i}><b>{'ABC'[i]}</b><Nuit objet="la lampe" position={i!==2?b:b==='sur'?'sous':'sur'} meuble={a} sens={sens}/></div>
    )}</div>
    {reponse('La lampe est '+b+' la table.')}{reponse(cap(a)+' est '+c+' de la table.')}
  </>
  if(id===851){
    const ordre=inverse?[a,c,d,b]:[c,b,a,d]
    return <>
      <div className="fgc-etiquettes">{ordre.map((n,i)=><div key={n}>{photo(n)}<br/>{i+1} · ●</div>)}</div>
      <div className="fgc-duo fgc-centre">{[a,b].map((n,i)=>
        <div key={n}>● {i?'Au bord':'Près'} {de(n)}{correction&&<b className="fd-key"> → {ordre.indexOf(n)+1}</b>}</div>
      )}</div>
    </>
  }
  if(id===852){
    const blanc=(n:string)=><>{trou(correction,de(n).slice(0,-nom(n).length).trim())}{n.startsWith('l’')?'':' '}{nom(n)}</>
    return <>Le chemin passe près {blanc(a)}, puis au bord {blanc(b)}.</>
  }
  if(id===853)return <>
    <div className="fgc-duo fgc-centre">
      <div className="fgc-note">Avant · {a}</div><div className="fgc-note">Maintenant · {b}</div>
    </div>
    Nous marchons au bord {de(a)}.{reponse('Nous marchons au bord '+de(b)+'.')}
  </>
  if(id===854)return <div className="fgc-duo">
    {[a,b].map((v,i)=><div key={v} className="fgc-centre">
      {photo(v)}<br/><b>Pause {'AB'[i]}</b> · {v}
      {reponse(i?'Nous nous reposons au bord '+de(v)+'.':'Nous pique-niquons près '+de(v)+'.')}
      {!correction&&reponse('')}
    </div>)}
  </div>
}
