import {cap,vowel} from '../support'
import {ligne,trou,type Cas} from '../cahier/Elements'
import { RelierDeux as Relier } from '../../supports/RelierDeux'
import {RelierAchats} from './RelierAchats'
import {de,imagePlat,part,quantite,sansViande} from './assiette'
import {ajoute,commande} from './service'
import {commandeMarche,double,illustrationFruit,lieu} from './etal'
import './marche.css'

export function Plat({id,texte:[a,b,c,d],correction,inverse}:Cas){
  if(id===501){
    const souligne=(nom:string)=>correction?<u className="fd-key">{quantite(nom)}</u>:quantite(nom)
    return <div className="fgc-note">
      <b>Menu du jour</b>
      <div>{inverse?<>{souligne(b)}, une {a}</>:<>une {a}, {souligne(c)}</>}</div>
      <div>et {souligne(inverse?c:b)}.</div>
    </div>
  }
  if(id===502)return <div className="fgm-assiette">
    {(inverse?[b,a,c,d]:[d,c,b,a]).map(n=><div key={n}>
      <img src={imagePlat(n)} alt={n}/><span>{trou(correction,part(n))}{part(n)==='de l’'?'':' '}{n}</span>
    </div>)}
  </div>
  if(id===503)return <>{(inverse?[a,b]:[b,a]).map(n=><div key={n}>
    — Vous mangez {quantite(n)} ?{ligne(correction,sansViande(n))}
  </div>)}</>
  return <>
    <div className="fgc-note">Votre choix · {quantite(a)}<div>Ticket · {quantite(a)} et {quantite(b)}</div></div>
    {ligne(correction,'Je prends '+quantite(a)+'.')}
    {ligne(correction,sansViande(b))}
  </>
}
export function Boisson({id,texte:[a,b,c,d,e,f],correction,inverse}:Cas){
  if(id===511)return <RelierAchats
    supports={[
      <div className="fgc-note"><b>{cap(a)}</b><br/><s>{b}</s> · non</div>,
      <div className="fgc-note"><b>{cap(a)}</b><br/>{b} · oui</div>,
    ]}
    etiquettes={['Sans '+b,'Avec '+ajoute(b)]} {...{correction,inverse}}/>
  if(id===512)return <>{[[a,b],[c,d],[e,f]].map(([n,m])=><div className="fgm-commande" key={n}>
    <div>{cap(n)} + {m}</div>{ligne(correction,cap(n)+' avec '+ajoute(m))}
  </div>)}</>
  if(id===513)return <>
    <div>Je voudrais {a} avec {ajoute(b)} et {inverse?'sans '+c:ajoute(c)}.</div>
    <b>{inverse?'À ajouter':'À retirer'} · {c}</b>
    {ligne(correction,'Je voudrais '+(inverse?a+' avec '+ajoute(b)+' et '+ajoute(c):commande(a,b,c))+'.')}
  </>
  return <>
    <div className="fgc-note">{cap(a)} · {(inverse?[b+' oui',c+' non']:[c+' non',b+' oui']).join(' · ')}</div>
    <div className="fgc-bulle">{ligne(correction,'Vous avez demandé '+commande(a,b,c)+'.')}</div>
  </>
}
export function Fruits({id,texte:[a,b,c,d],correction,inverse}:Cas){
  if(id===521)return <>
    <div className="fgc-duo">{[[a,b],[c,d]].map(([unite,fruit])=><div className="fgc-note" key={fruit}>{cap(fruit)} {lieu(unite)}</div>)}</div>
    <Relier gauche={[cap(a),cap(c)]} droite={[de(b),de(d)]} {...{correction,inverse}}/>
  </>
  if(id===522){
    const bons=[['Un kilo',a],['Un panier',b],['Une barquette',c]]
    return <>{(inverse?bons:bons.reverse()).map(([q,f])=><div key={q}>
      {q} <span className="fgc-groupe">{trou(correction,vowel(f)?'d’':'de')}{vowel(f)?'':' '}{f}</span>
    </div>)}</>
  }
  if(id===523)return <>
    <div>{cap(a)} {de(b)}</div>{ligne(correction,cap(double(a))+' '+de(b))}
  </>
  return <>
    <div className="fgt-trio">{[[b,'1 panier'],[a,'2 kilos'],[c,'1 barquette']].map(([n,m])=><div key={n}>
      <div>{cap(n)}</div><img src={illustrationFruit(n)} alt={n}/><div>{m}</div>
    </div>)}</div>
    {commandeMarche(a,b,c).map((s,i)=><div key={i}>{ligne(correction,s)}</div>)}
  </>
}
