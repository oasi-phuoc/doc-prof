import { cap } from '../support'
import { destination, jours, nom, pluriel, zones } from './cabinet'
import { caseChoix, ligne, trou, type Cas } from './Elements'
import { Silhouette } from './Silhouettes'

export function Cabinet({id,texte:[a,b,c,d,e],correction,inverse}:Cas){
  const reponse=(s:string)=>ligne(correction,s)
  const blanc=(s:string)=>trou(correction,s)
  const mal=(x:string)=>'J’ai mal '+destination(x)+'.'
  if(id===621){
    const seul=zones.find(n=>a===n||a===pluriel(n))!
    const choix=inverse?[pluriel(seul),seul]:[seul,pluriel(seul)]
    return <><b>{mal(a)}</b><div className="fgc-duo fgc-centre">{choix.map((zone,i)=>
      <div key={zone}><Silhouette points={[zone]} douleur/>{caseChoix(correction&&a===zone,i?'B':'A')}</div>
    )}</div></>
  }
  if(id===622)return <>J’ai mal {[a,b,c,d].map((n,i)=><span className="fgc-groupe" key={i}>
    {i===3?' et ':i?', ':''}{blanc(destination(n).slice(0,-nom(n).length).trim())}{n.startsWith('l’')?'':' '}{nom(n)}
  </span>)}.</>
  if(id===623)return <div className="fgc-photo">
    <Silhouette points={[a]}/><div>J’ai mal {a.startsWith('le ')?'à la':'au'} {nom(a)}.<div className="fgc-correction">→ {blanc(cap(destination(a))+'.')}</div></div>
  </div>
  if(id===624)return <>
    <div className="fgc-bulle"><b>Lina</b> · J’ai mal {destination(a)} et {destination(b)}.</div>
    {reponse('Elle a mal '+destination(a)+' et '+destination(b)+'.')}
  </>
  if(id===631){
    const roles=c==='le cabinet'?['Le cabinet','Lina']:['Lina','Le cabinet']
    return <div className="fgc-duo">{[a,b].map((message,i)=><div key={i}>
      <div className="fgc-bulle"><b>{i?'B':'A'}</b> · {message}</div>
      {caseChoix(correction&&roles[i]==='Lina','Lina')}　{caseChoix(correction&&roles[i]!=='Lina','Le cabinet')}
    </div>)}</div>
  }
  if(id===632)return <>
    <div className="fgc-fleche fgc-centre">
      <span className="fgc-note">Prévu<br/><b>{cap(a)}</b></span><b>→</b>
      <span className="fgc-note">Demandé<br/><b>{cap(b)}</b></span>
    </div>
    Ce mois-ci, est-ce que je peux {blanc(jours.indexOf(a)>jours.indexOf(b)?'avancer':'reporter')} ce rendez-vous ?
  </>
  if(id===633)return <>
    <div className="fgc-duo">
      <div className="fgc-note"><b>Cabinet · {a}</b><br/>{b} ou {c}</div>
      <div className="fgc-note"><b>Moi · {a}</b><br/>{d}</div>
    </div>
    {reponse('Est-ce que je peux venir '+a+' à '+e+' ?')}
  </>
  if(id===634)return <>
    <div className="fgc-note"><b>Nouveau rendez-vous</b> · {a} à {b} chez {c}</div>
    {reponse('Je confirme mon rendez-vous '+a+' à '+b+' chez '+c+'.')}
    {!correction&&reponse('')}
  </>
}
