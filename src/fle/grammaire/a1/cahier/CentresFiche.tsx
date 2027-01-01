import { cap } from '../support'
import { destination, nom } from './cabinet'
import { soignant, niveaux } from './centres'
import { ligne, trou, type Cas } from './Elements'

export function Relier({gauche,droite,correction,inverse}:{gauche:string[],droite:string[],correction:boolean,inverse?:boolean}){
  return <div className="fgc-relier">
    {gauche.map((texte,i)=><div key={i} className="fgc-duo">
      <div><b>{i?'B':'A'}.</b> {texte}　●</div><div>●　<b>{i+1}.</b> {droite[inverse?1-i:i]}</div>
    </div>)}
    {correction&&<b className="fd-key">{inverse?'A et 2, B et 1.':'A et 1, B et 2.'}</b>}
  </div>
}
export function Centres({id,texte:[a,b,c,d],correction,inverse}:Cas){
  const reponse=(s:string)=>ligne(correction,s)
  const blanc=(s:string)=>trou(correction,s)
  if(id===651)return <>
    <div className="fgc-note">
      {[a,b].map(n=>{
        const [qui,metier,ou]=soignant(n)
        return <div key={n}><b>{qui}</b> · {nom(metier)} · {nom(ou)}</div>
      })}
    </div>
    <Relier gauche={[a,b]} droite={[a,b].map(p=>cap(nom(soignant(p)[2])))} {...{inverse,correction}}/>
  </>
  if(id===652){
    const personne=<div>Je vais {blanc('chez')} {a}.</div>
    const lieu=<div>Je vais {blanc('à la')} {nom(b)}.</div>
    return inverse?<>{lieu}{personne}</>:<>{personne}{lieu}</>
  }
  if(id===653){
    const [qui,metier,ou]=soignant(a)
    return <>
      <div className="fgc-duo">
        <div className="fgc-note"><b>{qui} · {nom(metier)}</b><br/>{cap(ou)}</div>
        <div>Je vais chez {metier}.</div>
      </div>{reponse('Je vais '+destination(ou)+'.')}
    </>
  }
  if(id===654)return <>
    <div className="fgc-note">Rendez-vous avec {a} {destination(b)}.</div>
    <div className="fgc-duo">
      <div>Chez qui ?{reponse('Chez '+a+'.')}</div>
      <div>Où ?{reponse(cap(destination(b))+'.')}</div>
    </div>
  </>
  if(id===661)return <div className="fgc-panneaux">
    <Relier gauche={[cap(a),cap(b)]} droite={[a,b].map(s=>cap(destination(s)))} {...{inverse,correction}}/>
  </div>
  if(id===662){
    const blancService=(n:string)=><>{blanc(n.startsWith('les ')?'aux':'à l’')}{n.startsWith('les ')&&' '}{nom(n)}</>
    return <>
      <div className="fgc-trajet"><b>Départ</b> → <b>{cap(a)}</b> → <b>{cap(b)}</b></div>
      Passez {blancService(a)}, puis allez {blancService(b)}.
    </>
  }
  if(id===663)return <>
    <div className="fgc-duo">
      <b className="fgc-note">→ {cap(a)}</b><div>« Allez {a.startsWith('le ')?'à la':'au'} {nom(a)}. »</div>
    </div>{reponse('Allez '+destination(a)+'.')}
  </>
  if(id===664){
    const haut=d==='en haut'
    return <>
      <div className="fgc-note">
        <div className="fgc-duo"><b>{cap(c)}</b><div>{haut&&'★ '}{cap(b)}</div></div>
        <div className="fgc-duo"><b>Rez-de-chaussée</b><div>{!haut&&'★ '}{cap(a)}</div></div>
      </div>
      <div className="fgc-bulle">{reponse('On se retrouve '+destination(haut?b:a)+', au '+(haut?c:niveaux[0])+'.')}</div>
    </>
  }
}
