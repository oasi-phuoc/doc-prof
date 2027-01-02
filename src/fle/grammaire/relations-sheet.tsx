import { createRng, shuffle } from '@/math/rng'
import { AnswerBox } from '../AnswerBox'
import type { Face } from '../dossier/parcours'
import { Consigne } from '../entrainement/Consigne'
import { OrderedSentence } from '../entrainement/SentenceOrder'
import { grammarTokens } from '../entrainement/grammar-tokens'
import { currentFamilyMode, civilExample, familyModes, familyPractice, familyProfile, type FamilyMode, type Row } from './relations'
import { markers, preps } from './relations-bank'
import { GoodForm } from './GoodForm'
import { WritingCard } from './OriginePage'
import './relations.css'

type Profile = ReturnType<typeof familyProfile>

function MiniTree({profile,blank,correction}:{profile:Profile,blank?:boolean,correction:boolean}){
  const {partner,person,relative,child,partnerRole,relativeRole}=profile
  const member=(who:Profile['person'],role:string)=> <div className="fr-member">
    <img src={who.photo} alt={blank?role:who.name}/>
    {blank && <small>{role}</small>}
    <span className={blank?'fle-line':undefined}>{(!blank||correction)&&<b className={blank?'fd-key':undefined}>{who.name}</b>}</span>
  </div>
  return <div className="fr-tree">
    <svg viewBox="0 0 120 6" preserveAspectRatio="none" aria-hidden="true">
      <path d="M60 6V1H100V6 M80 1V0" />
    </svg>
    <div>{member(partner,partnerRole)}{member(person,'Personne présentée')}{member(relative,relativeRole)}</div>
    <svg viewBox="0 0 120 9" preserveAspectRatio="none" aria-hidden="true">
      <path d="M20 0V4H60V0 M40 4V9" />
    </svg>
    <div>{member(child,'fils')}</div>
  </div>
}

function FamilyCard({profile,number,correction}:{profile:Profile,number?:number,correction:boolean}){
  const {person,partner,child,relative,partnerRole,relativeRole,lines}=profile
  return <WritingCard image={person.photo} name={person.name} number={number} correction={correction}
    details={[[partnerRole,partner.name],['Fils',child.name],[relativeRole,relative.name]]}
    answers={lines.map(line=>line.full)}/>
}

function CivilCard({row,number,correction}:{row:Row,number?:number,correction:boolean}){
  return <WritingCard image={row.image!} name={row.name!} number={number} correction={correction}
    flag={row.flag} details={row.details!} answers={row.answer.split('\n')}/>
}

export function FamilyExercise({mode:requestedMode,face,correction}:{mode:FamilyMode,face:Face,correction:boolean}){
  const mode=currentFamilyMode(requestedMode)
  const {draw=0,practice,practiceQuantity}=face.options
  const bank=familyPractice(mode,draw,practiceQuantity)
  const offset=face.grammarBatch?.offset??0
  const length=face.grammarBatch?.length??bank.pool.defaults!.length
  const rows=bank.select(practice).slice(offset,offset+length)
  const num=(i:number)=><b className="fle-num">{i+1}.</b>
  const line=(answer:string,full=false)=><span className={full?'fp-line':'fp-gap'}>{correction&&<b className="fd-key">{answer}</b>}</span>
  function gaps({prompt,answer}:Pick<Row,'prompt'|'answer'>){
    const parts=prompt.replace(/ ([?!])/g,'\u00a0$1').split('…')
    const answers=answer.split(' / ')
    return <>{parts[0]}{parts.slice(1).map((after,i)=>{
      const word=after.match(/^ *[^ \n]+/)?.[0]??''
      return <span key={i}><span className="fr-attached">{line(answers[i])}
        {answers[i]?.endsWith('’')?word.trimStart():word}</span>{after.slice(word.length)}</span>
    })}</>
  }
  const instruction=<Consigne text={familyModes[mode][2]}/>
  if(mode==='carte')return <div className="fr-family-card">
    {instruction}
    <div className="fo-profiles">
      <FamilyCard profile={familyProfile(0)} correction/>
      <FamilyCard profile={rows[0].profile!} number={offset+1} correction={correction}/>
    </div>
    <Consigne text="Complétez l’arbre avec les prénoms de la deuxième fiche."/>
    <MiniTree profile={rows[0].profile!} blank correction={correction}/>
  </div>
  if(mode==='observer'||mode==='presenter')return <>
    {instruction}
    <div className="fo-profiles fr-profiles">{rows.map(({profile},i)=>{
      const {person,keywords,lines}=profile!
      return <section key={i}>
        <div className="fr-header">{num(offset+i)} <b>{person.name}</b>
          {mode==='observer'?<span>{keywords[0]}</span>:keywords.map(key=><b className="fr-hint" key={key}>{key}</b>)}
        </div>
        <MiniTree profile={profile!} correction={correction}/>
        <div className="fo-answers">{lines.map((entry,k)=><div key={k}>{num(k)}
          {mode==='observer'?<div>{gaps(entry)}</div>:<div className="fle-line">{correction&&<b className="fd-key">{entry.full}</b>}</div>}
        </div>)}</div>
      </section>
    })}</div>
  </>
  if(mode==='portraitTemps'||mode==='accordProfil')return <>
    {instruction}
    <div className="fo-profiles fo-self fr-civil">
      {!offset&&<CivilCard row={civilExample(mode)} correction/>}
      {rows.map((row,i)=><CivilCard key={i} row={row} number={offset+i+1} correction={correction}/>)}
    </div>
  </>
  if(mode==='repere'||mode==='choix')return <>
    {instruction}
    <div className="fd-good-forms">{rows.map((row,i)=><GoodForm key={i} number={offset+i+1}
      prompt={row.prompt} words={row.choices!} answer={row.answer} correction={correction}/>)}</div>
  </>
  if(mode==='accordTable')return <>
    {instruction}
    <table className="fa-agreement">
      <thead><tr>{['Adjectif','Masculin','Féminin','Singulier','Pluriel'].map(h=><th key={h} scope="col">{h}</th>)}</tr></thead>
      <tbody>{rows.map(({prompt,form},i)=><tr key={i}>
        <th scope="row">{num(offset+i)} {prompt}</th>
        {[form!%2===0,form!%2===1,form!<2,form!>=2].map((correct,j)=>
          <td key={j}><AnswerBox checked={correction&&correct}/></td>)}
      </tr>)}</tbody>
    </table>
  </>
  if(mode==='accordNombre'||mode==='accordGenre'){
    const labels=mode==='accordGenre'?['au féminin','au masculin']:['au pluriel','au singulier']
    return <div className="fa-paired">{labels.map((label,k)=><section key={label}>
      <p className="fle-instruction"><b>{k?'B':'A'}.</b> Mettez la phrase {label}.</p>
      {rows.map(({prompt,answer},i)=><div className="fa-transform" key={i}>{num(offset+i)}
        <span>{prompt.split('\n')[k]}</span>
        <span className="fle-line">{correction&&<b className="fd-key">{answer.split('\n')[k]}</b>}</span>
      </div>)}
    </section>)}</div>
  }
  if(mode==='ordre'||mode==='accordOrdre')return <>
    {instruction}
    <div className="fa-items" data-mode="ordre">{rows.map(({prompt},i)=><section key={i}>
      {num(offset+i)}<OrderedSentence sentence={prompt} tokens={grammarTokens(prompt,'famille-relations')}
        seed={draw+offset+i+14} correction={correction}/>
    </section>)}</div>
  </>
  function item(row:Row){
    if(mode==='accordImage')return <><img className="civil-icon" src={row.image} alt=""/> {gaps(row)}</>
    if(mode==='accordChoix'){
      const [before,after]=row.prompt.split('…')
      return <>{before}<span className="fd-verb-choices">{row.choices!.map((word,j)=>
        <span key={word}>{j>0 && ' / '}{correction&&word===row.answer?<u>{word}</u>:word}</span>)}</span>{after}</>
    }
    if(mode==='intrus')return <>{row.choices!.map(s=>
      <p key={s}><AnswerBox checked={correction&&s===row.answer}/> {s}</p>)}</>
    if(mode==='inverse')return <>{row.prompt}<div>{line(row.answer,true)}</div></>
    return gaps(row)
  }
  function body(){
    if(mode==='relier'){
      let right=shuffle(createRng(draw+offset+41),rows)
      if(right.length>1 && right.some((r,i)=>r===rows[i]))right=rows.slice(1).concat(rows[0])
      return <div className="pp-match">{rows.map((row,i)=><div key={i}>
        <span>{num(offset+i)} {row.prompt}</span><i/><span/><i/><span>{right[i].answer}</span>
      </div>)}
        {correction && <svg viewBox={'0 0 100 '+rows.length*10} preserveAspectRatio="none" aria-hidden="true">
          {rows.map((row,i)=><line key={i} x1="0" x2="100" y1={5+i*10} y2={5+right.indexOf(row)*10}
            stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke"/>)}
        </svg>}
      </div>
    }
    return <div className="fp-list">
      {rows.map((row,i)=><div key={i}>{num(offset+i)}<div>{item(row)}</div></div>)}
    </div>
  }
  return <div className="fp fr-relations" data-kind={mode}>
    {instruction}
    {['aide','calendrier'].includes(mode)&&<div className="fd-word-choices fr-words">
      {(mode==='calendrier'?markers:preps).map(p=><span key={p}>{p}</span>)}
    </div>}
    {mode==='inverse'&&<p className="fp-example"><b>Exemple</b>　Sophie est la mère de Paul. → Paul est le fils de Sophie.</p>}
    {body()}
  </div>
}
