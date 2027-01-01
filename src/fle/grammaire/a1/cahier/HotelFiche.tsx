import { cap } from '../support'
import { objetsHotel,formules } from './hotel'
import { ligne, trou, caseChoix, type Cas } from './Elements'
import { RelierDeux as Relier } from '../../supports/RelierDeux'

export function Hotel({id,texte:[a,b,c],correction,inverse}:Cas){
  const reponse=(s:string)=>ligne(correction,s)
  if(id===821||id===822){
    const [,possessif,indice,ou,autre]=objetsHotel.find(([n])=>n===a)!
    const pluriel=possessif==='mes'
    const verbe=pluriel?'sont':'est'
    const votre=pluriel?'vos':'votre'
    const juste='Où '+verbe+' '+votre+' '+a+' ?'
    if(id===821)return <>
      <div className="fgc-note"><b>{cap(a)}</b> · {indice} · {ou}</div>
      {(inverse?[autre,juste]:[juste,autre]).map(q=><div key={q}>
        <span className={correction&&q===juste?'fd-key fgc-entoure':''}>{q}</span>
      </div>)}
      {correction&&<b className="fd-key">{cap(ou)}.</b>}
    </>
    return <>
      <div className="fgc-bulle">{reponse('Où '+verbe+' '+possessif+' '+a+' ?')}</div>
      <div><b>Réception</b> · {cap(votre)} {a} {verbe} {ou}.</div>
    </>
  }
  if(id===823){
    const chambres=a.replace(/^chambre/,'chambres').replace(/ (simple|double|familiale)$/,' $1s')
    return <>
      <div className="fgc-duo fgc-centre">{['A','B'].map(n=>
        <div key={n} className="fgc-note"><b>Réservation {n}</b><br/>{cap(a)}</div>
      )}</div>
      Où est notre {a} ?{reponse('Où sont nos '+chambres+' ?')}
    </>
  }
  if(id===824)return <>
    <div className="fgc-note">{cap(a)} · {b}</div>
    {reponse('Je voudrais une '+a+' pour '+b+'.')}{reponse('Où est la chambre ?')}
  </>
  if(id===834)return <>
    <div className="fgc-duo">{[a,b].map((offre,i)=>
      <div key={i} className="fgc-note">{caseChoix(correction&&c==='AB'[i],'AB'[i]+' · '+offre)}</div>
    )}</div>
    {reponse('Où peut-on manger à midi ?')}{reponse('À quelle heure ouvre le restaurant ?')}
  </>
  const [,ou,quand,heure]=formules.find(([n])=>n===a)!
  if(id===831)return <Relier gauche={['Où a lieu '+a+' ?','Quand a lieu '+a+' ?']} droite={[cap(ou)+'.',cap(quand)+'.']} {...{inverse,correction}}/>
  if(id===832){
    const lieu=<div>{trou(correction,'Où')} a lieu {a} ?<br/>— {cap(ou)}.</div>
    const moment=<div>{trou(correction,'À quelle heure')} commence {a} ?<br/>— À {heure}.</div>
    return inverse?<>{moment}{lieu}</>:<>{lieu}{moment}</>
  }
  if(id===833)return <div className="fgc-duo">
    <div><b>A · {cap(a)}</b><br/>{cap(ou)}{reponse('À quelle heure commence '+a+' ?')}</div>
    <div className="fgc-liste"><b>B · {cap(a)}</b><br/>À {heure}{reponse('Où a lieu '+a+' ?')}</div>
  </div>
}
