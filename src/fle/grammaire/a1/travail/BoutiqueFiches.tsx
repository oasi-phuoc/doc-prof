import {cap} from '../support'
import {caseChoix,ligne,trou,type Cas} from '../cahier/Elements'
import {article,photo} from './rayon'
import {actionPluriel,taille} from './cabine'
import {achat,offre} from './cadeaux'
import {accord,habille,ligneTenue,teinte} from './nuancier'
import {matiereComplete,pronom} from './textile'
import {Portrait,Vetement} from './Silhouettes'
import './boutique.css'

function miniature(mot:string){
  return <img src={photo(mot)} alt={mot}/>
}
function sp(correction:boolean,texte:string){
  return correction?<b className="fd-key">{texte}</b>:texte
}
export function Cabine({id,texte:[a,b,c],correction,inverse}:Cas){
  if(id===441)return <div className="fgb-ticket">
    <div className="fgb-offre">{miniature('cabine d’essayage')}{miniature(a)}</div>
    <div>{(inverse?[a,b]:[b,a]).map(choix=><div className="fgc-bulle" key={choix}>
      {caseChoix(correction&&choix===b,choix===b?'Je pourrais '+b+' ?':'Je voudrais '+article(a).un+'.')}
    </div>)}</div>
  </div>
  if(id===442){
    const essayer=<div>Je pourrais {trou(correction,'essayer')} {article(a).ce} ?</div>
    const piece=<div>Je voudrais {trou(correction,article(b).un)} en taille 40.</div>
    return <div className="fgb-cabine"><b>{inverse?'essayer · '+article(b).un:article(b).un+' · essayer'}</b>
      {inverse?<>{piece}{essayer}</>:<>{essayer}{piece}</>}</div>
  }
  if(id===443)return <>
    <div className="fgc-bulle">Je pourrais {a} ?</div>
    <div className="fgc-bulle">{ligne(correction,'Nous pourrions '+actionPluriel(a)+' ?')}</div>
  </>
  const fiche=taille(a,b,c)
  return <>
    <div className="fgb-bon">{cap(fiche.taille)}. Vous souhaitez la taille <b>{c}</b>.</div>
    {ligne(correction,fiche.demande)}
    {ligne(correction,fiche.permission)}
  </>
}
export function Cadeaux({id,texte:[a,b],correction,inverse}:Cas){
  if(id===451){
    const {groupe,noyau,verbe}=achat(a,b)
    const [debut,fin]=groupe.split(noyau)
    return <div className="fgb-offre">
      {miniature(a)}
      <div><b>{b}</b><div>Combien {verbe} {debut}{correction?<u className="fd-key">{noyau}</u>:noyau}{fin} ?</div></div>
    </div>
  }
  if(id===452)return <div className="fgc-duo fgb-centre">
    {(inverse?[a,b]:[b,a]).map(mot=>{
      const {groupe,verbe}=achat(mot,mot===a?'À la pièce':'Séparément')
      return <div key={mot}>
        <div className="fgb-offre">{miniature(mot)}{mot===b&&b!=='boucles d’oreilles'&&miniature(mot)}</div>
        Combien {trou(correction,verbe)} {groupe} ?
      </div>
    })}
  </div>
  if(id===453)return <>
    <div className="fgc-note">{cap(article(a).un)} {b} · Couleur et prix à préciser.</div>
    {offre(a,b).map((q,i)=><div key={i}>{ligne(correction,q)}</div>)}
  </>
  const premier=achat(a,'À la pièce')
  const second=achat(b,'Par deux')
  return <>
    <div className="fgb-bon">
      {[premier,second].map(p=><div key={p.groupe}><span>{cap(p.groupe)}</span><span>? CHF</span></div>)}
    </div>
    {[premier,second].map(p=><div key={p.groupe}>{ligne(correction,'Combien '+p.verbe+' '+p.groupe+' ?')}</div>)}
  </>
}
export function Couleurs({id,texte:[a,b,c,d],correction,inverse}:Cas){
  if(id===461){
    const commandes=['Une veste '+accord(a,true,false),'Deux robes '+accord(b,true,true)]
    return <>
      {[a,b].map((ton,i)=><div key={ton} className="fgc-duo">
        <div><b>{i?'B':'A'}.</b> <span className="fgb-echantillon" style={{backgroundColor:teinte(ton)}}/> {cap(ton)}　●</div>
        <div>●　<b>{i+1}.</b> {commandes[inverse?1-i:i]}</div>
      </div>)}
      {correction&&<b className="fd-key">{inverse?'A et 2, B et 1.':'A et 1, B et 2.'}</b>}
    </>
  }
  if(id===462)return <div className="fgt-trio">{ligneTenue(a).map((mot,i)=><div key={mot}>
    <Vetement nom={mot} couleur={teinte(b)}/>
    <div>{cap(article(mot).un)} {i?trou(correction,accord(b,true,i===2)):b}</div>
  </div>)}</div>
  if(id===463)return <>
    <div>Pour des {a} · {(inverse?[b,'marron','orange',c]:['orange',c,'marron',b]).join(' · ')}</div>
    <div className="fgc-duo">
      <div>Forme différente{ligne(correction,accord(b,true,true)+', '+accord(c,true,true))}</div>
      <div>Forme identique{ligne(correction,'marron, orange')}</div>
    </div>
  </>
  const lot='Deux '+a+' ',casquette='Une casquette '
  const faux=[lot+accord(b,false,true),casquette+d]
  const juste='Des manteaux '+c
  return <>
    <div className="fgb-bon">{(inverse?[juste,...faux]:[faux[0],juste,faux[1]]).join(' · ')}</div>
    {ligne(correction,lot+accord(b,true,true))}
    {ligne(correction,casquette+accord(d,true,false))}
  </>
}
export function Accessoires({id,texte:[a,b,c],correction,inverse}:Cas){
  if(id===471)return <>
    <div className="fgc-duo">{(inverse?[a,b]:[b,a]).map((mot,i)=><div className="fgb-offre" key={mot}>
      <b>{mot===a?'➜ ':''}{i+1}.</b>{miniature(mot)} {mot}
    </div>)}</div>
    <div className="fgb-centre">{(a.length%2?[a,b]:[b,a]).map((mot,i)=><span key={mot}>{i?'　/　':''}{sp(correction&&mot===a,cap(article(mot).ce))}</span>)}</div>
  </>
  if(id===472){
    const groupe=(mot:string,debut=false)=><>{trou(correction,debut?cap(article(mot).dem):article(mot).dem)} {mot}</>
    return <div>{groupe(a,true)} et {groupe(b)} sont à moi. {groupe(c,true)} {article(c).p?'sont':'est'} à vous.</div>
  }
  if(id===473)return <div className="fgc-duo">
    <div><div className="fgb-offre">{miniature(a)} {cap(article(a).ce)}</div>
      Au pluriel{ligne(correction,'Ces '+article(a).plusieurs)}</div>
    <div><div className="fgb-offre">{miniature(b)}{miniature(b)} Ces {article(b).plusieurs}</div>
      Au singulier{ligne(correction,cap(article(b).ce))}</div>
  </div>
  return <>
    <div className="fgc-note fgb-offre">À vous · {miniature(a)}{article(a).le} et {miniature(b)}{article(b).le}</div>
    {ligne(correction,cap(article(a).ce)+' et '+article(b).ce+' sont à moi.')}
  </>
}
export function Matieres({id,texte:[a,b,c,d],correction,inverse}:Cas){
  if(id===481)return <>
    <div className="fgc-duo">{[b,c].map((matiere,i)=><div key={matiere} className="fgb-bon">
      <b>{i?'B':'A'}. {cap(a)}</b><div>100 % {matiere}</div>
    </div>)}</div>
    <div className="fgc-duo">{(inverse?[c,b]:[b,c]).map((m,i)=><div key={m}>{i+1}. En {m}</div>)}</div>
    {correction&&<b className="fd-key">{inverse?'A et 2, B et 1.':'A et 1, B et 2.'}</b>}
  </>
  if(id===482)return <>{[[a,b],[c,d]].map(([mot,m])=><div key={mot}>
    {cap(article(mot).un)} · {matiereComplete(m)}{ligne(correction,cap(article(mot).un)+' en '+m+'.')}
  </div>)}</>
  if(id===483)return <>
    <div className="fgc-bulle">De quelle matière est {article(a).le} ?　<b>Étiquette · {b}</b></div>
    {ligne(correction,cap(article(a).le)+' est en '+b+'.')}
  </>
  return <>
    <div>Commande · {article(a).un} en {b}.</div>
    <div className="fgc-duo">{(inverse?[b,c]:[c,b]).map((m,i)=><div className="fgb-bon" key={m}>
      {cap(a)} {i?'B':'A'} · {m}
    </div>)}</div>
    {ligne(correction,'Je garde '+article(a).le+(inverse?' A. ':' B. ')+pronom(a)+' est en '+b+'.')}
  </>
}
export function Tenue({id,texte:[a,b,c,d],correction,inverse}:Cas){
  if(id===491)return <>
    <div className="fgb-centre">{c} {c==='Elle'?'porte':'portent'} {article(a).un}.</div>
    <div className="fgc-duo">{(inverse?[b,a]:[a,b]).map((objet,i)=><div className="fgb-centre" key={objet}>
      <div className="fgb-portraits"><Portrait accessoire={objet}/>{(objet===a)===(c==='Elles')&&<Portrait accessoire={objet}/>}</div>
      <div>{caseChoix(correction&&objet===a,'Portrait '+(i+1))}</div>
    </div>)}</div>
  </>
  if(id===492)return <>
    <div>Je porte {habille(a,b)}.</div>
    {['Elle','Elles'].map((s,i)=><div key={s} className="fgb-amorce">
      <b>{s}</b>{ligne(correction,(i?'portent ':'porte ')+habille(a,b)+'.')}
    </div>)}
  </>
  if(id===493)return <>
    <div className="fgc-duo fgb-centre">
      <div>Lina porte {habille(a,b)}.<div><Portrait haut={c} ton={teinte(b)}/></div></div>
      <div>Ali porte {habille(c,d)}.<div><Portrait haut={a} ton={teinte(d)}/></div></div>
    </div>
    {ligne(correction,'Lina porte '+habille(c,b)+'.')}
    {ligne(correction,'Ali porte '+habille(a,d)+'.')}
  </>
  const cible=inverse?2:(a.length+b.length)%2
  const trio=[[a,c],[d,b]]
  trio.splice(cible,0,[a,b])
  return <>
    <div className="fgt-trio">{trio.map(([h,t],i)=><div key={i}><Portrait haut={h} accessoire={t}/>
      <div><b>{'ABC'[i]}.</b> {cap(h)}, {t}</div></div>)}</div>
    <div>Portrait à faire reconnaître · <b>{'ABC'[cible]}</b></div>
    {ligne(correction,'Cette personne porte '+article(a).un+'.')}
    {ligne(correction,'Elle porte '+article(b).un+'.')}
  </>
}
