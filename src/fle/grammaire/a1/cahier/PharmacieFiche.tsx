import { cap } from '../support'
import { actions, obligations, personnel, quel } from './pharmacie'
import { ligne, trou, type Cas } from './Elements'
import { RelierDeux as Relier } from '../../supports/RelierDeux'

function Produit({mot,teinte='#25766f'}:{mot:string,teinte?:string}){
  const piece=mot.replace(/s$/,'')
  const flacon=['flacon','sirop','goutte'].includes(piece)
  const pilule=['comprimé','gélule','pastille','vitamine'].includes(piece)
  const tube=['tube','crème','pommade'].includes(piece)
  return <svg className="fgc-produit" viewBox="0 0 88 80" role="img" aria-label="Produit">
    <g stroke="#25374a" strokeWidth="1.6" fill="#fff">
      {flacon?<><rect x="33" y="4" width="22" height="14" rx="2" fill={teinte}/>
        <path d="M34 18Q23 23 23 29V71H65V29Q65 23 54 18Z" fill="#f7d89e"/><rect x="23" y="33" width="42" height="26" fill={teinte}/></>:
        pilule?<g transform="rotate(-25 44 40)">
          {piece==='gélule'?<><rect x="12" y="28" width="64" height="24" rx="12"/>
            <path d="M44 28H24A12 12 0 0 0 24 52H44Z" fill={teinte}/></>:<>
            <circle cx="44" cy="40" r="24" fill={teinte}/><path d="M20 40H68" stroke="#fff" strokeWidth="3"/></>}
        </g>:tube?<><path d="M23 5H65L54 62H34Z"/><path d="M26 23H62L58 42H30Z" fill={teinte}/><rect x="34" y="62" width="20" height="12" fill={teinte}/></>:
        piece==='pilulier'?<><rect x="3" y="15" width="82" height="50" rx="6"/>
          {[7,27,47,67].map(x=><rect key={x} x={x} y="19" width="15" height="42" rx="2" fill={teinte}/>)}</>:
        piece==='sachet'?<><rect x="21" y="6" width="46" height="68" fill="#fff"/><rect x="21" y="22" width="46" height="34" fill={teinte}/>
          <path d="M21 14H67M21 66H67" strokeDasharray="2 2"/></>:
        <><path d="M6 21L23 9H82V57L65 70H6Z"/><path d="M6 21H65L82 9M65 21V70" fill="none"/><rect x="6" y="32" width="59" height="22" fill={teinte}/></>}
    </g>
  </svg>
}
function Contenu({nom}:{nom:string}){
  if(nom==='gouttes'||nom==='sirop')return <svg className="fgc-produit" viewBox="0 0 88 80" role="img" aria-label="Liquide">
    {nom==='gouttes'?[15,44,73].map(x=><path key={x} d="M0 0 Q-25 40 0 40Q25 40 0 0" transform={'translate('+x+' 20)'} fill="#507a9e"/>):
      <><path d="M14 10H74L68 70H20Z" fill="none" stroke="#25374a" strokeWidth="2"/><path d="M18 34H70L67 69H21Z" fill="#cc762b"/></>}
  </svg>
  if(nom==='pommade'||nom==='crème')return <svg className="fgc-produit" viewBox="0 0 88 80" role="img" aria-label="Préparation">
    <path d="M11 60C2 36 40 42 33 18Q61 24 56 35Q85 39 75 60Z" fill="#fff6da" stroke="#24374a" strokeWidth="2"/>
  </svg>
  return <span className="fgc-mini"><Produit mot={nom}/><Produit mot={nom}/></span>
}
export function Pharmacie({id,texte:[a,b,c,d],correction,inverse}:Cas){
  const reponse=(s:string)=>ligne(correction,s)
  if(id===671){
    const consignes=[a,b].map(x=>obligations[actions.indexOf(x)])
    return <>
      <div className="fgc-note"><b>À la caisse</b> · {consignes.map(([v,n])=>{
        const imperatif=({remplir:'Remplissez',prendre:'Prenez',payer:'Payez'} as Record<string,string>)[v]??cap(v.slice(0,-1)+'z')
        return imperatif+' '+personnel(n,'vous')+'. '
      })}</div>
      <Relier gauche={consignes.map(([v])=>'Il faut '+v)} droite={consignes.map(([,n])=>n)} {...{inverse,correction}}/>
    </>
  }
  if(id===672)return <>
    <div className="fgc-note">Vous devez {personnel(a,'vous')}.</div>{reponse('Il faut '+a+'.')}
  </>
  if(id===673)return <>
    <div>« Il faut {a}. »</div>
    <div className="fgc-duo">
      <div className="fgc-bulle">Je {trou(correction,'dois '+personnel(a,'je'))}.</div>
      <div className="fgc-bulle">Nous {trou(correction,'devons '+personnel(a,'nous'))}.</div>
    </div>
  </>
  if(id===674)return <>
    <div className="fgc-note"><b>À cette caisse</b> · Il faut {a} et {b}.</div>
    {[a,b].map(v=><div key={v}>{reponse('Je dois '+personnel(v,'je')+'.')}</div>)}
  </>
  if(id===681){
    const mots=a.split(' et ')
    const mot=mots[b==='contenu'?1:0]
    return <>
      <div>{quel(mot)} {mot} cherchez-vous ?</div>
      <div className="fgc-duo fgc-centre">{mots.map((x,i)=>
        <div key={i}>{i?<Contenu nom={x}/>:<Produit mot={x}/>}
          <div>↑</div><span className={correction&&mot===x?'fd-key fgc-entoure':''}>{i?'B':'A'} · {x}</span>
        </div>
      )}</div>
    </>
  }
  if(id===682)return <div className="fgc-etiquettes">
    {[a,b,c,d].map(n=><div key={n}>{trou(correction,quel(n))}<br/>{n} ?</div>)}
  </div>
  if(id===683)return <>
    <div>{quel(a)} <b>{a}</b> {c} ?　→　<b>{b}</b></div>{reponse(quel(b)+' '+b+' '+c+' ?')}
  </>
  if(id===684)return <>
    <div className="fgc-duo fgc-centre">
      <div><Produit mot={a}/><b>A</b></div><div><Produit mot={a} teinte="#cb7c34"/><b>B</b></div>
    </div>
    <div className="fgc-bulle">Mot à utiliser · <b>{a}</b>{reponse(quel(a)+' '+a+' voulez-vous ?')}</div>
  </>
}
