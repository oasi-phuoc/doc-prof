import { cap } from '../support'
import { double, gestes, reprise } from './corps'
import { caseChoix, ligne, trou, type Cas } from './Elements'
import { Silhouette, Visage } from './Silhouettes'

export function Corps({id,texte:[a,b],correction,inverse}:Cas) {
  const reponse=(mot:string)=>ligne(correction,cap(mot)+'.')
  if(id===601){
    const seul=gestes.find(g=>g===a||double(g)===a)!
    const options=inverse?[double(seul),seul]:[seul,double(seul)]
    return <>
      <b>{a}.</b>
      <div className="fgc-duo fgc-centre">{options.map((g,i)=><div key={g}>
        <Silhouette geste={g}/>{caseChoix(correction&&a===g,i?'B':'A')}
      </div>)}</div>
    </>
  }
  if(id===602)return <div className="fgc-photo">
    <Silhouette points={[a,b]}/><div>{[a,b].map((p,i)=><div key={i}>Repère {i+1}{reponse(p)}</div>)}</div>
  </div>
  if(id===603)return <>
    <b>{a}.</b>
    <div className="fgc-fleche"><Silhouette geste={a}/><b>→</b><Silhouette geste={double(a)}/></div>
    {reponse(double(a))}
  </>
  if(id===604)return <div className="fgc-duo">{[a,b].map(g=><div key={g}>
    <Silhouette geste={g}/>{reponse(g)}
  </div>)}</div>
  if(id===611)return <>
    <div className="fgc-duo fgc-centre">
      <div>Avant<Visage profil absent={a}/></div>
      <div>Après<Visage profil/></div>
    </div>{reponse(a)}
  </>
  if(id===612)return <>{[a,b].map(m=>{
    const [article,nom]=m.split(' ')
    const defini=reprise(article+' '+nom).slice(0,-nom.length)
    return <div key={m}>Dessinez {m}. Coloriez {trou(correction,defini.trim())}{defini.endsWith(' ')?' ':''}{nom}.</div>
  })}</>
  if(id===613){
    const seul=reprise((['joue','oreille','narine'].includes(a)?'une ':'un ')+a)
    return <div className="fgc-duo">
      <div><Visage profil fleche={a}/>{reponse(seul)}</div>
      <div><Visage fleche={a}/>{reponse(a==='œil'?'les yeux':'les '+a+'s')}</div>
    </div>
  }
  return <div className="fgc-photo">
    <Visage profil absent={a}/>
    <div>Il manque {a}.{reponse('Dessinez '+a)}{reponse('Coloriez '+reprise(a))}</div>
  </div>
}
