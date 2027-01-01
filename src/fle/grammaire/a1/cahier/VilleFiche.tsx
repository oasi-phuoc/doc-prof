import { cap, lower } from '../support'
import { album, visage } from '../album'
import { destination, nom } from './cabinet'
import { guider, raison } from './ville'
import { ligne, trou, type Cas } from './Elements'
import { RelierDeux as Relier } from '../../supports/RelierDeux'

function enseigne(lieu:string,etat:'Fermé'|'Ouvert'){
  if(lieu==='les toilettes publiques')return etat+'es'
  return lieu.startsWith('la ')||lieu==='l’épicerie'?etat+'e':etat
}
function Ligne({numero,halte,fin}:{numero:string,halte?:string,fin:string}){
  return <div className="fgc-ligne-bus">
    <b>{numero}</b>{halte&&<><span/>{cap(nom(halte))}</>}<span/>{cap(nom(fin))}
  </div>
}
function Carrefour({centre,gauche,droite,reponse}:{centre:string,gauche:string,droite:string,reponse?:string}){
  return <div className="fgc-plan">
    <div>{cap(gauche)}</div><div className="fgc-centre">
      <b>{cap(centre)}</b>
      <svg viewBox="0 0 210 90" role="img" aria-label="Plan du carrefour">
        <path d="M5 16H205M105 16V90" stroke="#d4dddf" strokeWidth="25"/>
        <path d="M105 87V54M95 64L105 54L115 64" stroke="#294753" strokeWidth="4" fill="none"/>
        {reponse&&<path d={reponse==='à droite'?'M105 54V16H208':'M105 54V16H2'} stroke="#15775a" strokeWidth="4" strokeDasharray="7 4" fill="none"/>}
      </svg>
    </div><div>{cap(droite)}</div>
  </div>
}
function Fontaine({mot,sens}:{mot:string,sens:string}){
  return <svg viewBox="0 0 180 138" role="img" aria-label="Plan du chemin" className="fgc-ruelle">
    <g transform={sens==='à gauche'?'translate(180 0) scale(-1 1)':''}>
      <path d="M30 133V34H158" stroke="#d5dfe1" strokeWidth="23" fill="none"/>
      <path d="M30 135V112M22 120L30 112L38 120" fill="none" stroke="#273e4a" strokeWidth="4"/>
      {mot==='le pont'?<>
        <path d="M0 70H116M0 86H116" stroke="#87cbe9" strokeWidth="16"/>
        <rect x="17" y="57" width="26" height="44" fill="#e3b77c"/><path d="M18 57V101M42 57V101" stroke="#59411c" strokeWidth="4"/>
      </>:mot==='le parc'?<>
        <rect x="2" y="54" width="96" height="45" rx="6" fill="#a7d796"/>
        <path d="M30 54V99" stroke="#e5ddc7" strokeWidth="14"/>
        {[10,52,79].map(x=><g key={x}><path d={'M'+x+' 72v14'} stroke="#67573b" strokeWidth="3"/><circle cx={x} cy="70" r="8" fill="#387144"/></g>)}
      </>:mot==='la rue'?<>
        <path d="M0 76H130" stroke="#69757e" strokeWidth="31"/>
        {[65,72,79,86].map(y=><path key={y} d={'M19 '+y+'h22'} stroke="#fff" strokeWidth="4"/>)}
      </>:<rect x="2" y="53" width="95" height="45" fill="#eed6b5" stroke="#775735" strokeWidth="1.5" strokeDasharray="6 4"/>}
      <path d="M131 40Q150 62 169 40ZM141 28Q150 42 159 28Z" fill="#77bad9" stroke="#2f586e" strokeWidth="2"/>
      <path d="M150 40V12M141 21Q146 5 150 12Q155 5 159 21" fill="none" stroke="#2b7798" strokeWidth="3"/>
    </g>
  </svg>
}
export function Ville({id,texte:[a,b,c,d],correction,inverse}:Cas){
  const reponse=(s:string)=>ligne(correction,s)
  const blanc=(s:string)=>trou(correction,s)
  if(id===721){
    function choix(bon:string){
      return <>( {['va','vont'].map((s,i)=><span key={s}>{i===1?' / ':''}<b className={correction&&s===bon?'fd-key fgc-entoure':''}>{s}</b></span>)} )</>
    }
    const simple=<div>La ligne {a} {choix('va')} {destination(c)}.</div>
    const multiple=<div>Les lignes {b} et {a} {choix('vont')} {destination(d)}.</div>
    return <>
      <Ligne numero={a} halte={c} fin={d}/><Ligne numero={b} fin={d}/>
      {inverse?<>{multiple}{simple}</>:<>{simple}{multiple}</>}
    </>
  }
  if(id===722)return <div className="fgc-quai">
    {[a,b,c].map((arret,i)=><div key={i} className="fgc-centre">
      {(i===0?[0]:i===1?[7,8]:[2]).map(j=><img key={j} alt="" className="fgc-objet" src={visage(album[j])}/>)}
      <div className="fgc-bulle">{['Je','Nous','Tu'][i]} {blanc(['vais','allons','vas'][i])} {destination(arret)}{i===2?' ?':'.'}</div>
    </div>)}
  </div>
  if(id===723)return <>
    <div className="fgc-duo">
      <div>Avant<Ligne numero={a} fin={c}/></div>
      <div>Maintenant<Ligne numero={a} fin={c}/><Ligne numero={b} fin={c}/></div>
    </div>
    La ligne {a} va {destination(c)}.{reponse('Les lignes '+a+' et '+b+' vont '+destination(c)+'.')}
  </>
  if(id===724)return <>
    <div className="fgc-duo">
      <b>Le voyageur veut aller {destination(b)}.</b><Ligne numero={a} fin={b}/>
    </div>
    <div className="fgc-duo">
      <div className="fgc-bulle">{!correction&&"Vous"}{reponse('Vous allez '+destination(b)+' ?')}</div>
      <div className="fgc-bulle">{!correction&&"Ce bus"}{reponse('Ce bus va '+destination(b)+'.')}</div>
    </div>
  </>
  if(id===731)return <>
    <div>Allez jusqu’{destination(a)}. Tournez {d}.</div>
    <Carrefour centre={a} gauche={b} droite={c} reponse={correction?d:undefined}/>
    {reponse(cap(d==='à droite'?c:b)+'.')}
  </>
  if(id===732)return <>
    {guider(a,'tu')} {guider(b,'tu')}
    {reponse(cap(guider(a,'ami')))}{reponse(cap(guider(b,'ami')))}
  </>
  if(id===733)return <>
    <div className="fgc-bulle">{cap(guider(a,'ami'))} {cap(guider(b,'ami'))}</div>
    <div className="fgc-bulle">{reponse(cap(guider(a,'vous'))+' '+cap(guider(b,'vous')))}{!correction&&reponse('')}</div>
  </>
  if(id===734)return <div className="fgc-photo">
    <div className="fgc-centre"><Fontaine mot={a} sens={b}/>{cap(a)}</div>
    <div>{reponse('Traverse '+a+'.')}{reponse('Tourne '+b+'.')}{reponse('Va tout droit jusqu’à la fontaine.')}</div>
  </div>
  if(id===741)return <div className="fgc-panneaux">
    <Relier gauche={[a,b].map(raison)} droite={[a,b].map(destination)} {...{inverse,correction}}/>
  </div>
  if(id===742)return <>{[a,b].map(l=><div className="fgc-photo" key={l}>
    <b className="fgc-note">{cap(l)}</b>
    <div>Je vais {blanc(destination(l).slice(0,-nom(l).length).trim())}{l.startsWith('l’')?'':' '}{nom(l)}.</div>
  </div>)}</>
  if(id===743)return <>
    <div className="fgc-duo">
      <div className="fgc-boutique">{cap(a)}<br/><b>{enseigne(a,'Fermé')}</b></div>
      <div className="fgc-boutique">{cap(b)}<br/><b>{enseigne(b,'Ouvert')}</b></div>
    </div>Je vais {destination(a)}.{reponse('Je vais '+destination(b)+'.')}
  </>
  if(id===744)return <>{[a,b].map((l,i)=><div key={l}>
    <span>Étape {i+1} · <b>{cap(l)}</b> · {lower(raison(l))}</span>
    {reponse('Je vais '+destination(l)+' pour '+lower(raison(l))+'.')}
  </div>)}</>
}
