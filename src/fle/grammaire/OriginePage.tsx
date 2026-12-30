import { CarteSuisse } from '../vocabulaire/CarteSuisse'
import { countryPractice, origins, profilePractice } from './practice-bank'
import { countryExample, profileExample, originRange, type Country, type OriginMode, type OriginProfile } from './origine'
import './origine.css'
import type { Picked } from '../comprehension/questions'
import type { GrammarBatch } from './questions'

export function Origine({mode,seed,batch,correction,practice}:{
  practice?:Picked,
  mode:OriginMode, seed:number, batch?:GrammarBatch, correction:boolean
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
      <p>Un lieu garde parfois son article. Je viens <b>de la</b> gare.</p>
    </div>
  </div>
  const {offset=0,length=originRange(undefined,mode).value}=batch ?? {}
  if (mode==='pays') {
    const rows=countryPractice(seed).select(practice).slice(offset,offset+length)
    return <>
      <p className="fle-instruction"><b>Écrivez</b> une phrase pour chaque pays. <b>Commencez</b> par « Je viens ».</p>
      <div className="fo-countries">
        {!offset && <CountryLine card={countryExample} correction/>}
        {rows.map((card,i)=><CountryLine key={i} card={card} number={offset+i+1} correction={correction}/>)}
      </div>
    </>
  }
  if (mode==='portrait') {
    const rows=profilePractice(seed).select(practice).slice(offset,offset+length)
    return <>
      <p className="fle-instruction"><b>Présentez</b> chaque personne en trois phrases comme dans l’exemple.</p>
      <div className="fo-profiles">
        {!offset && <ProfileCard person={profileExample} correction/>}
        {rows.map((person,i)=><ProfileCard key={i} person={person} number={offset+i+1} correction={correction}/>)}
      </div>
    </>
  }
  const choice=mode==='choix'
  return <>
    <p className="fle-instruction">{choice?<><b>Soulignez</b> la bonne réponse.</>:<><b>Complétez</b> avec <b>de</b>, <b>du</b> ou <b>d’</b>.</>}</p>
    <div className="fd-etre">{origins(seed).select(practice).slice(offset,offset+length).map(({country,verb,answer},i)=>
      <section key={country}><b className="fle-num">{offset+i+1}.</b><p>{verb} {choice?
        <span className="fd-verb-choices">{['de','du','d’'].map((word,k)=><span key={word}>{k>0 && ' / '}{correction && word===answer?<u>{word}</u>:word}</span>)}</span>:
        <span className="fle-blank">{correction && <b className="fd-key">{answer}</b>}</span>}{correction && !choice && answer==='d’'?'':' '}{country}.</p></section>)}</div>
  </>
}

export function CountryLine({card,number,correction}:{card:Country,number?:number,correction:boolean}) {
  return <section data-model={!number || undefined}>
    <div className="fo-country">
      <b className="fle-num">{number ? number+'.' : 'Ex.'}</b>
      <img src={card.image} alt=""/>
      <span>{card.word}</span>
    </div>
    <div className={number ? 'fle-line' : undefined}>
      {correction && <b className={number ? 'fd-key' : undefined}>Je viens {card.origin}.</b>}
    </div>
  </section>
}

export function ProfileCard({person,number,correction}:{person:OriginProfile,number?:number,correction:boolean}) {
  const {name,image,card,subject}=person
  const nationality=subject==='Elle' ? card.female : card.male
  const answers=[subject+' s’appelle '+name+'.',subject+' vient '+card.origin+'.',subject+' est '+nationality+'.']
  return <section data-model={!number || undefined}>
    <div className="fo-information">
      <img src={image} alt={'Portrait de '+name}/>
      <div>
        {!number && <b className="fle-num">Exemple</b>}
        <dl>
          <dt>Prénom</dt><dd>{name}</dd>
          <dt>Pays de provenance</dt><dd>{card.country}</dd>
          <dt>Nationalité</dt><dd>{nationality}</dd>
        </dl>
      </div>
    </div>
    <div className="fo-answers">
      {answers.map((answer,i)=><div key={i}>
        <b className="fle-num">{i+1}.</b>
        <div className={number ? 'fle-line' : undefined}>
          {correction && <span className={number ? 'fd-key' : undefined}>{answer}</span>}
        </div>
      </div>)}
    </div>
  </section>
}
