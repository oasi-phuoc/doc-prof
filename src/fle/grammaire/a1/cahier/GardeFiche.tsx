import { cap } from '../support'
import { album, visage } from '../album'
import { ligne, trou, type Cas } from './Elements'

function Acces({ouvert}:{ouvert:boolean}){
  return <div className="fgc-centre">
    <svg className="fgc-porte" viewBox="0 0 84 68" role="img" aria-label="Entrée">
      <path d="M19 64V3H62V64Z" stroke="#193948" strokeWidth="3" fill={ouvert?'#fff':'#c9e7e3'}/>
      {ouvert&&<path d="M62 3L78 11V57L62 64Z" stroke="#193948" fill="#c9e7e3" strokeWidth="2"/>}
      <circle cx={ouvert?74:26} cy="34" r="3" fill="#193948"/>
    </svg>
    <div>{ouvert?'Ouverte':'Fermée'}</div>
  </div>
}
export function Garde({id,texte:[a,b],correction,inverse}:Cas){
  const reponse=(s:string)=>ligne(correction,s)
  if(id===711){
    const choix=inverse?['dois tourner','dois tournez']:['dois tournez','dois tourner']
    const droite=b==='à droite'
    return <div className="fgc-photo">
      <div className="fgc-centre">
        <svg className="fgc-croisement" viewBox="0 0 160 85" role="img" aria-label="Carrefour de la pharmacie">
          <path d="M7 22H153M80 80V22" stroke="#b8c9cd" strokeWidth="16"/>
          <path d="M80 80V48M69 59L80 48L91 59" fill="none" stroke="#183636" strokeWidth="4"/>
          <path d={'M'+(droite?139:21)+' 6v32M'+(droite?123:5)+' 22h32'} stroke="#18795d" strokeWidth="10"/>
        </svg>{cap(a)}
      </div>
      <div>Je ( {choix.map((s,i)=><span key={s}>{i===1?' / ':''}<b className={correction&&s==='dois tourner'?'fd-key fgc-entoure':''}>{s}</b></span>)} ) {b} ?</div>
    </div>
  }
  if(id===712)return <div className="fgc-duo">
    <div className="fgc-bulle">Je dois {a} ?</div>
    <div className="fgc-bulle">Oui, vous {trou(correction,'devez')} {a}.</div>
  </div>
  if(id===713)return <>
    <div className="fgc-photo"><div>{[0,7].map(i=><img key={i} className="fgc-objet" src={visage(album[i])} alt=""/>)}</div>
      <div>Je dois {a} ?</div></div>
    <div className="fgc-bulle">{reponse('Nous devons '+a+' ?')}</div>
  </>
  if(id===714){
    const droite=b==='à droite'
    return <>
      <div className="fgc-duo"><Acces ouvert={!droite}/><Acces ouvert={droite}/></div>
      « Vous devez {a} {droite?'à gauche':'à droite'}. »{reponse('Vous devez '+a+' '+b+'.')}
    </>
  }
}
