import { cap } from '../support'
import { nom } from './cabinet'
import { depart } from './route'
import { vol, arrivee, paysDe, provenance } from './avion'
import { ligne, trou, type Cas } from './Elements'
import { RelierDeux as Relier } from '../../supports/RelierDeux'
import lexique from '../../../dossier/banques.json'

const final=(ville:string)=>'à '+ville+', '+arrivee(paysDe(ville))
export function Avion({id,texte:[a,b,c,d],correction,inverse}:Cas){
  const reponse=(s:string)=>ligne(correction,s)
  const blanc=(s:string)=>trou(correction,s)
  const lacune=(s:string,n:string)=><>{blanc(s.slice(0,-nom(n).length).trim())}{s.startsWith('d’')?'':' '}{nom(n)}</>
  if(id===791){
    const [reference,ville,h]=vol(a)
    return <>
      <div className="fgc-note">{(inverse?[b,a]:[a,b]).map(v=><div key={v}>{v}</div>)}</div>
      Le vol {blanc(reference)} arrive {blanc('à')} {ville} {blanc('en')} {nom(paysDe(ville))} à {h}.
    </>
  }
  if(id===792)return <>
    <div className="fgc-duo fgc-centre"><b className="fgc-note">{a}</b><b className="fgc-note">{cap(paysDe(a))}</b></div>
    {reponse('Nous arrivons '+final(a)+'.')}
  </>
  if(id===793)return <>
    <div className="fgc-duo"><s>L’avion arrive {final(a)}.</s><span className="fgc-note">{b} · {paysDe(b)}</span></div>
    {reponse('L’avion arrive '+final(b)+'.')}
  </>
  if(id===794)return <>
    <div className="fgc-note">{a}　→　{b} (escale)　→　{c} ({nom(paysDe(c))})</div>
    <div className="fgc-bulle">{reponse('Je vais '+final(c)+'.')}</div>
  </>
  if(id===801)return <div className="fgc-panneaux">
    <Relier gauche={[nom(a)+' · '+c,nom(b)+' · '+d]} droite={[a,b].map((p,i)=>'La valise '+(i?d:c)+' vient '+provenance(p)+'.')} {...{inverse,correction}}/>
  </div>
  if(id===802)return <>{[a,b].map((n,i)=><div className="fgc-photo" key={n}>
    <b className="fgc-note">{cap(n)}</b><div>{i?'Cette valise':'Ce sac'} vient {lacune(provenance(n),n)}.</div>
  </div>)}</>
  if(id===803)return <>
    <div className="fgc-duo">{[b,c].map(num=><div key={num}>
      <img className="fgc-objet" alt="" src={lexique.bagages[0].image}/> {num} · {a}
    </div>)}</div>
    {reponse('Ces valises viennent '+provenance(a)+'.')}
  </>
  if(id===804){
    const feminine=a.includes('valise')
    return <>
      <div className="fgc-note"><b>Reçu</b> · {a} · {b} · {c}</div>
      {reponse((feminine?'Ma ':'Mon ')+a+' porte le numéro '+b+'.')}
      {reponse((feminine?'Elle':'Il')+' vient '+provenance(c)+'.')}
    </>
  }
  if(id===811)return <>
    <div className="fgc-note">Départ · {a}　→　Arrivée · {b}</div>
    <Relier gauche={['Où allez-vous ?','D’où venez-vous ?']} droite={['À '+b,cap(depart(a))]} {...{inverse,correction}}/>
  </>
  if(id===812)return <>
    <div className="fgc-note">{nom(a)} → {nom(b)}</div>
    <div>D’où venez-vous ?</div><div>— Je viens {lacune(provenance(a),a)}.</div>
    <div>Où allez-vous ?</div><div>— Je vais {lacune(arrivee(b),b)}.</div>
  </>
  if(id===813)return <>
    <div className="fgc-note">
      <div>Aller　 {nom(a)} → {nom(b)}</div>
      <div>Retour　{nom(a)} ← {nom(b)}</div>
    </div>
    « Je viens {provenance(a)}. Je vais {arrivee(b)}. »
    {reponse('Je viens '+provenance(b)+'. Je vais '+arrivee(a)+'.')}
  </>
  if(id===814)return <>
    <div className="fgc-note">Billet de Lina · {a} → {b}</div>
    <b>Au contrôle</b>{reponse('D’où venez-vous ?')}{reponse('Où allez-vous ?')}
    <b>Trajet</b>{reponse('Lina vient '+depart(a)+' et va à '+b+'.')}
  </>
}
