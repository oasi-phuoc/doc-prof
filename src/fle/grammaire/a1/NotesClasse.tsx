import type {Picked} from '../../comprehension/questions'
import type {GrammarBatch} from '../questions'
import {cap} from './support'
import {pratiqueCahier} from './cahierEcole'
import {etape} from './parcours'
import './ecole.css'

const exemples:Record<number,string>={
  341:'Lina doit lire la page 8 pour jeudi. → Qui ? Lina. Quoi ? Lire la page 8. Pour quand ? Jeudi.',
  342:'Qui rend le travail ? — Samir. Il révise quoi ? — Le texte.',
  343:'Donné lundi, à rendre jeudi. → Pour jeudi.',
  344:'Exercice 4 à rendre vendredi. → On rend quoi ? L’exercice 4. Pour quand ? Pour vendredi.',
}
export function NotesClasse({id,draw,correction,batch,quantity,practice,start}:{
  id:number,draw:number,correction:boolean,batch?:GrammarBatch,quantity?:number,practice?:Picked,start?:number
}){
  const [,,initial,,critere]=etape('devoirs',id)!
  const {offset,length}=batch??{offset:0,length:quantity??initial}
  const serie=pratiqueCahier(id,draw,quantity,start).select(practice).slice(offset,offset+length)
  const ligne=(texte:string)=>correction?<div className="fd-key">{texte}</div>:<div className="fle-line"/>
  const trou=(texte:string)=><span className="fle-blank">{correction&&<b className="fd-key">{texte}</b>}</span>
  return <div className="ft-guichet fge-ecole" data-atelier={id}>
    {!offset&&<div><b>Exemple</b> · {exemples[id]}</div>}
    {serie.map(({ref,texte:[a,b,c,d]},i)=><div className="fge-ligne" key={ref} data-case={'devoirs/'+id+'/'+ref}>
      <b className="fle-num">{offset+i+1}.</b>
      {id===341?<div>
        <div className="fge-note">{a} doit {b} {c} pour {d}.</div>
        <div className="fge-releve">
          <div>Qui ?{ligne(a)}</div>
          <div>Quoi ?{ligne(b+' '+c)}</div>
          <div>Pour quand ?{ligne(d)}</div>
        </div>
      </div>:id===342?<div>
        <div>— {d==='Qui'?<>{trou(d)} doit {b} {c}</>:<>{a} doit {b} {trou(d)}</>} ?</div>
        <div>— {d==='Qui'?a:cap(c)}.</div>
      </div>:id===343?<div className="fge-marge">
        <div className="fge-note"><b>Donné</b> · {b}<br/><b>Pour</b> · {c}</div>
        <div><b>{cap(a)}</b>
          <div>— C’est pour quand ?</div><div>— Pour <s>{b}</s>.</div>
          {ligne('Pour '+c+'.')}
        </div>
      </div>:<div>
        <div className="fge-note"><b>Cahier</b> · {cap(a)} pour {b}.</div>
        {ligne('On doit faire quoi ?')}{ligne('On doit '+a+'.')}
        {ligne('C’est pour quand ?')}{ligne('Pour '+b+'.')}
      </div>}
    </div>)}
    {correction&&<p className="fd-key">{critere}</p>}
  </div>
}
