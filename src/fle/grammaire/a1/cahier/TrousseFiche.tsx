import { cap } from '../support'
import { visage } from '../album'
import { activite, chute, compte, duoPhoto, imageDe, objets, trajet } from './trousse'
import { ligne, trou, type Cas } from './Elements'
import { RelierDeux as Relier } from '../../supports/RelierDeux'

function Scene({apres,mode}:{apres?:boolean,mode:number}){
  return <svg className="fgc-scene" viewBox="0 0 168 92" role="img" aria-label="Scène du club">
    <path d="M0 79H168" stroke="#436776" strokeWidth="2"/>
    <g transform={apres?'translate(6 8) rotate(-80 60 54)':'translate(12 1)'} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="56" cy="16" r="9" fill="#edb788" stroke="#344961" strokeWidth="1.6"/>
      {mode===0||mode===3?<path d="M46 15A10 10 0 0 1 66 15Z" fill="#354e68"/>:<path d="M47 12Q50 2 63 10" stroke="#6b4637" strokeWidth="5"/>}
      <path d="M52 29L44 48" stroke="#388676" strokeWidth="15"/>
      <path d={apres?'M51 30L66 47M51 30L37 20':mode===0||mode===3?'M52 31L60 40H78':'M52 31L66 42L76 33M52 31L38 33L28 42'} stroke="#35796c" strokeWidth="6" fill="none"/>
      <path d={apres?'M44 48L44 76M44 48L58 70':mode===0?'M45 49L61 54L55 67M45 49L53 64L48 73':
        mode===2?'M45 49L32 61L19 55M45 49L61 51L62 71':mode===3?'M45 49L30 67M45 49L54 72':
        'M45 49L30 74M45 49L61 74'} stroke="#2f405a" strokeWidth="7" fill="none"/>
    </g>
    {(mode===0||mode===3)&&<g transform={apres?'translate(80 15) scale(.8)':'translate(12 0)'} stroke="#573f2c" strokeWidth="2.6" fill="none">
      <circle cx="24" cy={mode===0?65:73} r={mode===0?13:5}/><circle cx="85" cy={mode===0?65:73} r={mode===0?13:5}/>
      <path d={mode===0?'M24 65L44 49L54 65Z M54 65L79 46L44 49M85 65L77 40H84':'M24 73H80L85 73M80 72L77 40H85'} stroke="#ab462b"/>
    </g>}
  </svg>
}
export function Trousse({id,texte:[a,b,c,d],correction,inverse}:Cas){
  const reponse=(s:string)=>ligne(correction,s)
  const objet=(n:string)=><img className="fgc-objet" src={imageDe(n)} alt={n}/>
  if(id===691)return <>
    <div className="fgc-rangee">{objet(a)}{objet(b)}{objet(b)}</div>
    {reponse('Il y a '+a+' et '+compte(b,2)+'.')}
  </>
  if(id===692)return <>
    <div className="fgc-duo"><div className="fgc-note"><b>Liste</b> · {inverse?b:a}, {inverse?a:b}</div><div className="fgc-note"><b>Sac</b> · {a}</div></div>
    {(inverse?[b,a]:[a,b]).map(n=><div key={n}>{trou(correction,n===a?'Il y a':'Il manque')} {n}.</div>)}
  </>
  if(id===693)return <>
    Il faut {compte(a,+b)}.
    <div className="fgc-rangee">{Array.from({length:+b},(_,i)=><span key={i}>{i<+c?objet(a):null}</span>)}</div>
    « Il y a {compte(a,+c)}. Il manque {compte(a,+b)}. »
    {reponse('Il manque '+compte(a,+b-+c)+'.')}
  </>
  if(id===694)return <div className="fgc-duo">
    <div className="fgc-note"><b>Liste</b> · {compte(a,+c)} et {b}.<br/><b>Sac</b> · {compte(a,+d)} et {b}.</div>
    <div className="fgc-liste"><b>Achats</b>{reponse(compte(a,+c-+d))}</div>
    {correction&&<div className="fd-key">Il manque {compte(a,+c-+d)}.</div>}
  </div>
  if(id===695){
    const complet=c==='complète'
    const second=complet?b:objets.find(n=>n!==a&&n!==b)!
    return <>
      <div>Il faut {a} et {b}.</div>
      <div className="fgc-rangee">{[a,second].map(n=><div key={n}>{objet(n)} {n}</div>)}</div>
      {reponse(complet?'Il ne manque rien.':'Il manque '+b+'.')}
    </>
  }
  if(id===701){
    const mode=trajet.indexOf(b)
    return <>
      <div>{a} · {b}</div>
      <div className="fgc-duo"><Scene mode={mode}/><Scene mode={mode} apres/></div>
      <Relier gauche={['Avant','Après']} droite={[a+' '+activite[mode]+'.',a+' '+chute(a)+'.']} {...{inverse,correction}}/>
    </>
  }
  if(id===702){
    const marque=(s:string)=>correction?<u className="fd-key">{s}</u>:s
    return <>
      <div>{a} {chute(a)} {b}.</div>
      <div>{a}{marque('s')} {marque('sont')} tombé{a==='Elle'?'e':''}{marque('s')} {b}.</div>
    </>
  }
  if(id===703){
    const pronom=duoPhoto(a)[1]==='m'?'Il':'Elle'
    return <>
      <div className="fgc-duo">{[a,b].map(n=><div key={n}>
        <img className="fgc-objet" src={visage(duoPhoto(n))} alt=""/> <b>{n}</b> ({pronom.toLowerCase()})
      </div>)}</div>
      {a} {chute(pronom)}.{reponse(a+' et '+b+' '+chute(pronom+'s')+'.')}
    </>
  }
  if(id===704)return <>
    <div className="fgc-note">{cap(a)} · {b} · {c} ({d.toLowerCase()})</div>
    {reponse(cap(a)+', '+c+' '+chute(d)+' '+b+'.')}
  </>
}
