import { cap } from '../support'
import { album,visage } from '../album'
import { nom } from './cabinet'
import { de } from './sejour'
import { picto,temps } from './pleinair'
import { ligne,trou,type Cas } from './Elements'

function Meteo({mot,ville}:{mot:string,ville:string}){
  return <div className="fgc-centre"><img className="fgc-objet" src={picto(mot)} alt={mot}/><br/>{ville}</div>
}
export function PleinAir({id,texte:[a,b,c,d,e,f],correction,inverse}:Cas){
  const reponse=(s:string)=>ligne(correction,s)
  const blanc=(s:string)=>trou(correction,s)
  if(id===861)return <>
    <div className="fgc-note">{(inverse?[b,c,d,a]:[c,a,b,d]).join('　·　')}</div>
    <div className="fgc-duo">
      <div><b>Il fait</b>{reponse(a)}{reponse(b)}</div>
      <div><b>Il y a</b>{reponse(c)}{reponse(d)}</div>
    </div>
  </>
  if(id===862)return <div className="fgc-duo">
    <div><Meteo mot={c} ville="Sion"/>À {a}, il {blanc('y a')} {c}.</div>
    <div><Meteo mot={d} ville="Sion"/>À {b}, il {blanc(temps(d))}.</div>
  </div>
  if(id===863)return <div className="fgc-photo">
    <Meteo mot="neige" ville={a}/><div>« À {a}, {b}. »{reponse('À '+a+', il neige.')}</div>
  </div>
  if(id===864)return <>
    <div className="fgc-duo">{[[c,d],[e,f]].map(([x,y],i)=>
      <div className="fgc-note" key={i}><b>Carte {'AB'[i]}</b><div className="fgc-duo"><Meteo mot={x} ville={a}/><Meteo mot={y} ville={b}/></div></div>
    )}</div>
    {correction&&<div className="fd-key">Carte B · À {a}, il {temps(e)}. À {b}, il {temps(f)}.</div>}
  </>
  if(id===871){
    function inscription(s:string,v:string,activite:string){
      return <div>{s} ( {['fait','font'].map((verbe,i)=><span key={verbe}>
        {i?' / ':''}<b className={correction&&verbe===v?'fd-key fgc-entoure':''}>{verbe}</b>
      </span>)} ) {de(activite)}.</div>
    }
    const seul=inscription(a,'fait',b),plusieurs=inscription(c,'font',d)
    return inverse?<>{plusieurs}{seul}</>:<>{seul}{plusieurs}</>
  }
  if(id===872)return <>
    <div className="fgc-quai fgc-centre">{[a,b,c].map(s=><b key={s} className="fgc-note">{cap(s)}</b>)}</div>
    Nous faisons {[a,b,c].map((s,i)=><span key={s}>{i===2?' et ':i?', ':''}
      <span className="fgc-groupe">{blanc(de(s).slice(0,-nom(s).length).trim())}{!s.startsWith('l’')&&' '}{nom(s)}</span>
    </span>)}.
  </>
  if(id===873)return <>
    <div className="fgc-photo">
      <div>{[1,9].map(i=><img key={i} alt="" className="fgc-objet" src={visage(album[i])}/>)}</div>
      <div className="fgc-bulle">Vous faites {de(a)} {b} ?</div>
    </div>
    <div className="fgc-bulle">{reponse('Oui, nous faisons '+de(a)+' '+b+'.')}</div>
  </>
  if(id===874)return <>
    <div className="fgc-duo">
      <div className="fgc-note"><b>Avant</b><br/>Tom fait {de(a)} {b}.</div>
      <div className="fgc-note"><b>Maintenant</b><br/>Tom et Lina · {nom(c)} · {d} à {e}</div>
    </div>
    {reponse('Tom et Lina font '+de(c)+' '+d+' à '+e+'.')}
  </>
}
