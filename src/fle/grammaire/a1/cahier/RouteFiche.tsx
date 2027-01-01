import { depart } from './route'
import { ligne, trou, caseChoix, type Cas } from './Elements'

const annonce=(a:string,b:string)=>'Le car part '+depart(a)+' et arrive à '+b+'.'
function Trajet({villes}:{villes:string[]}){
  return <div className="fgc-trajet">{villes.map((v,i)=><span key={v}>{i>0?'→　':''}<b>{v}</b></span>)}</div>
}
export function Route({id,texte:[a,b,c],correction,inverse}:Cas){
  const reponse=(s:string)=>ligne(correction,s)
  if(id===771)return <>
    <div className="fgc-duo">{(inverse?[b,a]:[a,b]).map((m,i)=>
      <div key={i} className="fgc-bulle"><b>{i?'B':'A'}</b> · {m}</div>)}</div>
    <div className="fgc-duo">
      <div>Offre {trou(correction,inverse?'B':'A')}</div>
      <div>Demande {trou(correction,inverse?'A':'B')}</div>
    </div>
  </>
  if(id===772)return <>
    <div className="fgc-duo">{[b,c].map((n,i)=>
      <div key={i} className="fgc-note">{caseChoix(correction&&+n>=2,<b>Voiture {i?'B':'A'}</b>)} · {n} {n==='1'?'place libre':'places libres'}</div>
    )}</div>
    <div className="fgc-bulle">Départ {a}. Nous {trou(correction,'pouvons')} venir à deux ?</div>
  </>
  if(id===773)return <>
    <div className="fgc-note">Vous pouvez {a} ?</div>{reponse('Tu peux '+a+' ?')}
  </>
  if(id===774)return <>
    <div className="fgc-bulle">{b==='une'?'Je cherche une place. Vous pouvez me prendre ?':'Nous sommes '+b+'. Vous pouvez nous prendre ?'}</div>
    <div>Départ {a} · {b} {b==='une'?'place libre':'places libres'}</div>
    {reponse('Oui, je peux vous prendre '+a+'.')}
  </>
  if(id===781){
    const choix=(v:string[],retourner?:boolean)=><>( {(retourner?v.slice().reverse():v).map((s,i)=>
      <span key={s}>{i?' / ':''}<b className={correction&&s===v[0]?'fd-key fgc-entoure':''}>{s}</b></span>)} )</>
    return <>
      <Trajet villes={[a,b,c]}/>
      Le car part {choix([depart(a),depart(b)],inverse)} et arrive {choix(['à '+c,'à '+a],b.length%2?inverse:!inverse)}.
    </>
  }
  if(id===782)return <><Trajet villes={[a,b]}/>{reponse(annonce(a,b))}</>
  if(id===783)return <>
    <div>Aller　→　{annonce(a,b)}</div><div>Retour　←</div>{reponse(annonce(b,a))}
  </>
  if(id===784)return <>
    <div className="fgc-note"><b>Chauffeur</b> · {a} → {b} → {c}</div>
    <div className="fgc-duo">
      {(inverse?[[b,c],[c,b]]:[[c,b],[b,c]]).map(([x,y],i)=>
        <div key={i}>{caseChoix(correction&&x===b,(i?'B':'A')+' · '+x+' → '+y)}</div>)}
    </div>
    {correction&&<div className="fd-key">{annonce(b,c)}</div>}
  </>
}
