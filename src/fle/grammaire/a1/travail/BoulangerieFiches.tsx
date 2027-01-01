import {cap} from '../support'
import {ligne,trou,type Cas} from '../cahier/Elements'
import {RelierAchats} from './RelierAchats'
import { RelierDeux as Relier } from '../../supports/RelierDeux'
import {de} from './assiette'
import {auComptoir,defini,garniture,imageGarniture,produit} from './sandwichs'
import {compter,dessinViennoiserie,sansRepetition} from './viennoiseries'
import {dessert,preferer} from './votes'
import {adaptation,mesures,nombre,recette} from './portions'
import './boulangerie.css'

export function Pain({id,texte:[a,b,c,d],correction,inverse}:Cas){
  if(id===531){
    const photo=(n:string)=><><img src={imageGarniture(n)} alt={n}/><span>{cap(garniture(n))}</span></>
    return <RelierAchats supports={[photo(a),photo(b)]}
      etiquettes={['Sandwich '+produit(a),'Sandwich '+produit(b)]} {...{inverse,correction}}/>
  }
  if(id===532)return <>{[a,b].map(n=><div key={n}>Sandwich + {garniture(n)}
    {ligne(correction,'Un sandwich '+produit(n)+'.')}
  </div>)}</>
  if(id===533){
    const e=(a==='baguette'?'Une ':'Un ')+a
    const g=(c==='cornichons'?'Un sandwich':'Un pain')
    return <>
      <div className="fgc-note">{e} à le {b} · {g} à les {c}</div>
      {ligne(correction,e+' '+produit(b)+'.')}
      {ligne(correction,g+' '+produit(c)+'.')}
    </>
  }
  if(id===534)return <div>{cap(a)} {trou(correction,'de')} pain {trou(correction,defini(b)==='le'?'au':'aux')} {b}.</div>
  return <>
    <div className="fgc-duo">
      <div className="fgc-note"><b>A</b> · {c} sandwichs<br/>{d} tranche{d==='une'?'':'s'}</div>
      <div className="fgc-note"><b>B</b> · Sandwich {produit(a)}<br/>Pain {produit(b)}</div>
    </div>
    {ligne(correction,cap(auComptoir(a,b,c,d)))}
  </>
}

const entoure=(correction:boolean,texte:string)=>correction?<b className="fd-key fgc-entoure">{texte}</b>:texte
export function Sachet({id,texte:[a,b,c],correction}:Cas){
  if(id===541)return <>
    <div>— Vous voulez des {entoure(correction,a)} ?</div>
    <div>— Oui, j’<b>en</b> prends {b}.</div>
  </>
  if(id===542)return <>
    <div>— Combien de {a} ?</div><div>— {c} {b} {a}.</div>
    {ligne(correction,sansRepetition(c,b))}
  </>
  if(id===543)return <>
    <div className="fgp-sachet">
      <b>{cap(a)}</b>
      <span>{Array.from({length:compter(b)},(_,i)=><img key={i} src={dessinViennoiserie(a)} alt="Une pièce"/>)}</span>
    </div>
    <div>— Vous en prenez {c} ?</div>
    <div className="fgc-bulle">{ligne(correction,'Non, j’en prends '+b+'.')}</div>
  </>
  return <>
    <div className="fgc-note">Produit · {c==='sachets'?'sachets de ':''}{a}　Quantité · {compter(b)} {c}</div>
    <div className="fgp-dialogue"><span>Vente</span>{ligne(correction,'Vous en voulez combien ?')}</div>
    <div className="fgp-dialogue"><span>Client</span>{ligne(correction,'J’en prends '+b+'.')}</div>
  </>
}
export function Vote({id,texte:[a,b,c,d],correction,inverse}:Cas){
  if(id===551)return <>
    <div className="fgc-duo">
      <div className="fgc-note"><b>Vote de Lina</b><br/>{cap(a)}</div>
      <div className="fgb-bon"><b>Achat pour son frère</b><br/>{cap(dessert(b))}</div>
    </div>
    <div>Lina préfère ( {(inverse?[b,a]:[a,b]).map((n,i)=><span key={n}>{i?' / ':''}{entoure(correction&&a===n,n)}</span>)} ).</div>
  </>
  if(id===552)return <div className="fgt-trio">{[b,c,d].map(s=><div key={s} className="fgc-bulle">
    {s} {trou(correction,preferer(s))} {a}.
  </div>)}</div>
  if(id===553)return <>
    <div>Tom — Je préfère {a}.</div>
    <div>Aya — Moi aussi.</div>
    {ligne(correction,'Nous préférons '+a+'.')}
  </>
  return <>
    <div className="fgt-trio">{['Lina','Nora','Léa'].map(n=><div key={n} className="fgc-note">
      <b>{n}</b><br/>{n==='Nora'?b:a}
    </div>)}</div>
    {ligne(correction,'Elles préfèrent '+a+'.')}
    {ligne(correction,'On prend '+dessert(a)+' ?')}
  </>
}
export function Portions({id,texte:[a,b,c],correction,inverse}:Cas){
  if(id===561)return <>
    <div className="fgc-note">{(inverse?[nombre(c)+' '+c,recette(b),recette(a)]:[recette(a),nombre(c)+' '+c,recette(b)]).join(' · ')}</div>
    <div className="fgc-duo">
      <div>À peser{ligne(correction,a+' et '+b)}</div>
      <div>À compter{ligne(correction,c)}</div>
    </div>
  </>
  if(id===562)return <>
    <div className="fgc-note"><b>Recette</b> · {recette(a)}, {recette(b)}</div>
    <Relier gauche={[cap(mesures[a]),cap(mesures[b])]} droite={[de(a),de(b)]} {...{inverse,correction}}/>
  </>
  if(id===563)return <>
    <div>Ajoutez {mesures[a]} {a}, {nombre(b)} de {b} et une cuillère {c}.</div>
    {ligne(correction,'Ajoutez '+recette(a)+', '+nombre(b)+' '+b+' et une cuillère '+de(c)+'.')}
  </>
  return <>
    <div className="fgc-note">Nouvelle portion · {adaptation(a)} • {a} · {nombre(b)==='deux'?2:3} {b}</div>
    {ligne(correction,'Mélangez '+adaptation(a)+' de '+a+' et '+nombre(b)+' '+b+'.')}
  </>
}
