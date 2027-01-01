import { cap } from '../support'
import { accords, adjectifs, present } from './cabinet'
import { ligne, trou, type Cas } from './Elements'

export function Sante({id,texte:[a,b,c,d],correction,inverse}:Cas){
  const reponse=(s:string)=>ligne(correction,s)
  if(id===641){
    const choix=inverse?[d,b,c,a]:[a,c,b,d]
    return <>
      <div className="fgc-note">{choix.join('　·　')}</div>
      <div className="fgc-duo">
        <div><b>Je suis</b>{reponse(a)}{reponse(b)}</div>
        <div><b>J’ai</b>{reponse(c)}{reponse(d)}</div>
      </div>
    </>
  }
  if(id===642){
    const phrase=(p:string,s:string)=><div>{p}{p!=='J’'&&' '}{trou(correction,present[p])} {s}</div>
    return <>{phrase(a,b)}{phrase(c,d)}</>
  }
  if(id===643){
    const [verbe,fin]=accords[a]
    const sujet=({Je:'J’ai',Tu:'Tu as',Nous:'Nous avons',Vous:'Vous avez'} as Record<string,string>)[a]??a+(verbe==='sont'?' ont':' a')
    const qui=({Je:'Une femme',Tu:'Un homme',Nous:'Des femmes',Vous:'Des hommes'} as Record<string,string>)[a]
    return <>{qui&&<b>{qui} · </b>}{sujet} un rhume {b}.{reponse(a+' '+verbe+' enrhumé'+fin+' '+b+'.')}</>
  }
  if(id===644){
    const adj=adjectifs[c]
    const symptome=({frissons:'des frissons',fièvre:'de la fièvre',nausée:'la nausée'} as Record<string,string>)[d]??d
    return <>
      <div className="fgc-note"><b>{a}</b> · {c} · {['chaud','froid'].includes(d)&&'sensation de '}{d}</div>
      {reponse(a+' est '+adj+(b==='elle'&&adj.endsWith('é')?'e':'')+'.')}
      {reponse(cap(b)+' a '+symptome+'.')}
    </>
  }
}
