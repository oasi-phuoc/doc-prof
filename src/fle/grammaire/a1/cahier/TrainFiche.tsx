import { nom } from './cabinet'
import { questions, titres } from './train'
import { ligne, trou, type Cas } from './Elements'
import { RelierDeux as Relier } from '../../supports/RelierDeux'

const nombre=['zéro','un','deux','trois','quatre','cinq','six']
const permutation=(i:number,inverse?:boolean)=>inverse?(i+2)%3:(i+1)%3
export function Train({id,texte:[a,b,c,d,e,f],correction,inverse}:Cas){
  const reponse=(s:string)=>ligne(correction,s)
  if(id===751){
    const infos=['Train '+a,'Voie '+b,c+' et '+d]
    return <>
      <div className="fgc-panneaux">{['Quel train ?','Quelle voie ?','Quels départs ?'].map((q,i)=>
        <div key={q} className="fgc-duo">
          <div><b>{'ABC'[i]}.</b> {q}　●</div>
          <div>●　<b>{i+1}.</b> {infos[permutation(i,inverse)]}</div>
        </div>)}</div>
      {correction&&<b className="fd-key">{infos.map((_,i)=>'ABC'[i]+' et '+(permutation(i,!inverse)+1)).join(', ')}.</b>}
    </>
  }
  if(id===752)return <>
    <div className="fgc-bulle">{reponse(b)}</div>
    <div><b>Guichet</b> · {a}</div>
  </>
  if(id===753)return <>
    <div className="fgc-note">
      <div className="fgc-quai"><b>{c}</b><span>Train {b}</span><span>{a}</span></div>
      <div className="fgc-quai"><b>{e}</b><span>Train {d}</span><span>{a}</span></div>
    </div>
    Quel train va à {a} ?{reponse('Quels trains vont à '+a+' ?')}
  </>
  if(id===754)return <>
    <div className="fgc-note"><b>{d}</b>　Train {b}　→　{a}　·　Voie {c}</div>
    <div className="fgc-duo">{[e,f].map((nom,i)=><div className="fgc-bulle" key={nom}><b>Carte {i?'B':'A'}</b> · {nom} ?{reponse(questions[nom])}</div>)}</div>
  </>
  const [,pluriel,prix]=titres.find(([s])=>s===a)!
  const quantite=nombre.indexOf(b)
  const objets=nom(pluriel)
  const total=quantite*Number(prix)
  const qte='Combien de '+objets+' voulez-vous ?'
  const montant='Combien coûtent les '+b+' '+objets+' ?'
  if(id===761)return <div className="fgc-panneaux">
    <Relier gauche={['Combien coûtent '+pluriel+' ?',qte]} droite={[total+' CHF',quantite+' '+objets]} {...{inverse,correction}}/>
  </div>
  if(id===762){
    const q=<div>{trou(correction,'Combien de')} {objets} voulez-vous ? — {b[0].toUpperCase()+b.slice(1)}.</div>
    const p=<div>{trou(correction,'Combien coûte')} {a.startsWith('la ')?'cette':'ce'} {nom(a)} ? — {prix} francs.</div>
    return inverse?<>{q}{p}</>:<>{p}{q}</>
  }
  if(id===763)return <>
    <div className="fgc-note">Deux titres · Total {2*Number(prix)} CHF</div>
    Combien coûte {a} ?{reponse('Combien coûtent les deux '+objets+' ?')}
  </>
  if(id===764)return <>
    <div className="fgc-note">{quantite} {objets} · Total {total} CHF</div>
    <div className="fgc-bulle">Au client{reponse(qte)}</div>
    <div className="fgc-bulle">Au vendeur{reponse(montant)}</div>
  </>
}
