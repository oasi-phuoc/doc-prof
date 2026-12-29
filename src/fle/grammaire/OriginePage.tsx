import { CarteSuisse } from '../vocabulaire/CarteSuisse'
import { origins } from './practice-bank'
import type { Picked } from '../comprehension/questions'
import type { GrammarBatch } from './questions'

export function Origine({mode,seed,batch,correction,practice}:{
  practice?:Picked,
  mode:'theorie'|'choix'|'trou', seed:number, batch?:GrammarBatch, correction:boolean
}) {
  if (mode==='theorie') return <div className="fg-lesson" data-page="1">
    <p className="fd-note">Tu viens d’où ?　Je viens <b>de</b> Suisse.</p>
    <CarteSuisse className="fd-map"/>
    <table className="fg-forms">
      <thead><tr><th>Le pays</th><th>Je dis d’où je viens.</th></tr></thead>
      <tbody>{[['la Suisse','de','Suisse'],['la France','de','France'],['le Liechtenstein','du','Liechtenstein'],
        ['l’Italie','d’','Italie'],['l’Allemagne','d’','Allemagne'],['l’Autriche','d’','Autriche']].map(([name,prep,country])=>
          <tr key={name}><th>{name}</th><td>Je viens <b>{prep}</b>{prep==='d’'?'':' '}{country}.</td></tr>)}</tbody>
    </table>
    <div className="fd-note">
      <p>Féminin avec « la »　<b>de</b> Suisse.</p>
      <p>Masculin avec « le »　<b>du</b> Portugal.</p>
      <p>Devant une voyelle, je dis <b>d’</b>Italie.</p>
    </div>
  </div>
  const choice=mode==='choix'
  const {offset=0,length=9}=batch ?? {}
  return <>
    <p className="fle-instruction">{choice?<><b>Soulignez</b> la bonne réponse.</>:<><b>Complétez</b> avec <b>de</b>, <b>du</b> ou <b>d’</b>.</>}</p>
    <div className="fd-etre">{origins(seed).select(practice).slice(offset,offset+length).map(({country,verb,answer},i)=>
      <section key={country}><b className="fle-num">{offset+i+1}.</b><p>{verb} {choice?
        <span className="fd-verb-choices">{['de','du','d’'].map((word,k)=><span key={word}>{k>0 && ' / '}{correction && word===answer?<u>{word}</u>:word}</span>)}</span>:
        <span className="fle-blank">{correction && <b className="fd-key">{answer}</b>}</span>}{correction && !choice && answer==='d’'?'':' '}{country}.</p></section>)}</div>
  </>
}
