import { cap } from '../support'
import { montrer, oeuvre, photoCulture } from './spectacles'
import { ligne,trou,type Cas } from './Elements'
import { RelierDeux as Relier } from '../../supports/RelierDeux'

export function illustration(n:string,taille='fgc-objet'){
  return <img className={taille} src={photoCulture(n)} alt={n}/>
}
function salle(n:string,quantite:number){
  return <div className="fgc-groupe">{Array.from({length:quantite},(_,i)=><span key={i}>{illustration(n,'fgc-art')}</span>)}</div>
}
export function Spectacles({id,texte:[a,b,c,d,e],correction,inverse}:Cas){
  const reponse=(s:string)=>ligne(correction,s)
  const blanc=(n:string)=>{const [det,...suite]=montrer(n).split(' ');return <>{trou(correction,det)} {suite.join(' ')}</>}
  if(id===881)return <>
    <div className="fgc-affiche">
      <b>A ⟶</b>
      <div><b>Ce soir</b><br/>{illustration(a)}</div>
      <b>⟵ B</b>
    </div>
    <Relier gauche={['Cadre','Image']} droite={['cette affiche',montrer(a)]} {...{inverse,correction}}/>
  </>
  if(id===882)return <>
    <div className="fgc-duo">
      <div className="fgc-bulle">Vous connaissez {blanc(a)} ?</div>
      <div className="fgc-bulle">Vous aimez {blanc(b)} ?</div>
    </div>
    <div className="fgc-bulle">Vous avez {blanc(c)} pour {blanc(d)} ?</div>
  </>
  if(id===883)return <>
    <div>Tu vois <b>{montrer(a)}</b> sur l’affiche ?　→　{b}</div>
    {reponse('Tu vois '+montrer(b)+' sur l’affiche ?')}
  </>
  if(id===884){
    const affiche=e==='A'?a:c
    return <>
      <div className="fgc-duo">{[a,c].map((x,i)=><div key={i} className="fgc-note fgc-centre">
        {illustration(x)} <b>{'AB'[i]} · {cap(oeuvre(x))}</b> · {i?d:b}
      </div>)}</div>
      <div>Proposez l’affiche {e}.{reponse('On va voir '+montrer(affiche)+' à '+(e==='A'?b:d)+' ?')}</div>
    </>
  }
  const pluriel='Ces '+oeuvre(a)+'s sont '
  const singulier=cap(montrer(a))+' est '
  if(id===891){
    const accord=a.startsWith('une ')?'ancienne':'ancien'
    return <>
      <div className="fgc-duo fgc-centre">{[3,1].map((n,i)=><div key={n}>
        <b>{'AB'[i]}</b>{salle(a,n)}
      </div>)}</div>
      <Relier gauche={['Dessin','Dessin']} droite={[pluriel+accord+'s.',singulier+accord+'.']} {...{inverse,correction}}/>
    </>
  }
  if(id===892)return <>
    <div className="fgc-fleche fgc-centre">{salle(a,1)}<b>→</b>{salle(a,3)}</div>
    {singulier}{b}.{reponse(pluriel+b+'.')}
  </>
  if(id===893)return <>
    <div className="fgc-photo"><b className="fgc-note">{cap(a)}</b><span>{pluriel}{b}.</span></div>
    {reponse(singulier+b+'.')}
  </>
  if(id===894)return <>
    <div className="fgc-duo fgc-centre">
      <div className="fgc-note">Salle 1 · {a}</div>
      <div className="fgc-note">Salle 2 · des {oeuvre(b)}s</div>
    </div>
    {reponse('Salle 1, observez '+montrer(a)+'.')}{reponse('Salle 2, regardez ces '+oeuvre(b)+'s.')}
  </>
}
