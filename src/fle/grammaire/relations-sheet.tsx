import { createRng, shuffle } from '@/math/rng'
import { PHRASE_COLORS } from '@/francais/phrase-banks'
import { AnswerBox } from '../AnswerBox'
import type { Face } from '../dossier/parcours'
import { ofName } from '../dossier/tree-families'
import { Consigne } from '../entrainement/Consigne'
import { grammarTokens } from '../entrainement/grammar-tokens'
import { punctuate } from '../entrainement/punctuation'
import { familyModes, familyPractice, type FamilyMode } from './relations'
import { markers, preps } from './relations-bank'
import './relations.css'

export function familyExercise(mode:FamilyMode,face:Face,correction:boolean){
  const {draw=0,practice,practiceQuantity}=face.options
  const bank=familyPractice(mode,draw,practiceQuantity)
  const offset=face.grammarBatch?.offset??0
  const length=face.grammarBatch?.length??bank.pool.defaults!.length
  const rows=bank.select(practice).slice(offset,offset+length)
  type Row=typeof rows[number]
  const num=(i:number)=><b className="fle-num">{i+1}.</b>
  const line=(answer:string,full=false)=><span className={full?'fp-line':'fp-gap'}>{correction&&<b className="fd-key">{answer}</b>}</span>
  const choices=(row:Row)=><span className="fp-choices">({row.choices!.map((s,j)=>
    <span key={j}>{j>0 && ' / '}<span className={correction&&s===row.answer?'fd-circled':undefined}>{s}</span></span>)})</span>
  function gaps(row:Row){
    const parts=row.prompt.replace(/ ([?!])/g,'\u00a0$1').split('…')
    const answers=row.answer.split(' / ')
    return <>{parts[0]}{parts.slice(1).map((after,i)=>{
      const word=after.match(/^ *[^ \n]+/)?.[0]??''
      return <span key={i}><span className="fr-attached">{row.choices?choices(row):line(answers[i])}
        {answers[i]?.endsWith('’')?word.trimStart():word}</span>{after.slice(word.length)}</span>
    })}</>
  }
  function order(sentence:string,i:number){
    const tokens=punctuate(sentence,grammarTokens(sentence,'famille-relations'))
    const groups:typeof tokens[]=[]
    for(const token of tokens){
      const previous=groups.at(-1)
      if(previous && (previous[0].category==='determinant' && previous.length===1 ||
        previous[0].text==='en' && (token.text==='couple'||token.text==='avec'))) previous.push(token)
      else groups.push([token])
    }
    const mix=shuffle(createRng(draw+i+14),groups)
    if(mix.length>1 && mix.every((g,j)=>g===groups[j]))mix.push(mix.shift()!)
    return <div className="phrase-bubble-row">{mix.map((group,j)=><span className="fr-group" key={j}>
      {j>0 && ' / '}{group.map(({text,category},k)=><span className="phrase-bubble" key={k}
        data-category={category} style={{backgroundColor:PHRASE_COLORS[category],color:'#202839'}}>{text}</span>)}
    </span>)}</div>
  }
  function card(row:Row,i:number){
    const {name,partner,child,relative,details,photo,link}=row.profile!
    const answers=row.answer.split(' / ')
    return <section key={i}>
      <div className="fr-facts">
        {mode==='observer'&&<img src={photo} alt={'Portrait de '+name}/>}
        <div><b>Carte {ofName(name)}</b>{details.map(s=><p key={s}>{s}</p>)}</div>
      </div>
      {mode==='observer' && <div className="fr-tree">
        <svg viewBox="0 0 100 8" preserveAspectRatio="none" aria-hidden="true">
          <path d="M50 8 V2 H83 V8" stroke="currentColor" fill="none" strokeWidth="1.5" vectorEffect="non-scaling-stroke"/>
        </svg>
        <div><b>{partner}</b><b>{name}</b><b>{relative}</b></div>
        <svg viewBox="0 0 100 14" preserveAspectRatio="none" aria-hidden="true">
          <path d="M17 0 V4 H50 V0 M33 4 V14" stroke="currentColor" fill="none"
            strokeWidth="1.5" vectorEffect="non-scaling-stroke"/>
        </svg>
        <div><span>{child}</span><span>{link} {ofName(name)}</span></div>
      </div>}
      <div className="fp-list">{row.prompt.split('\n').map((prompt,j)=>
        <div key={j}>{num((offset+i)*3+j)}<div>{gaps({prompt,answer:answers[j]})}</div></div>)}</div>
    </section>
  }
  function item(row:Row,i:number){
    if(mode==='accordImage')return <><img className="civil-icon" src={row.image} alt=""/> {gaps(row)}</>
    if(mode==='portraitTemps'||mode==='accordProfil')return <>
      <div className="civil-profile"><img src={row.image} alt=""/><div>{row.prompt}</div>
        {row.flag&&<img src={row.flag} alt="Drapeau"/>}</div>
      {row.answer.split('\n').map((part,j)=><div key={j}>{line(part,true)}</div>)}
      {mode==='portraitTemps'&&!correction&&<>{line('',true)}{line('',true)}</>}
    </>
    if(mode==='classer')return <>{row.prompt} {line(row.answer)}</>
    if(mode==='intrus')return <><b>{row.prompt.toUpperCase()}</b>{row.choices!.map(s=>
      <p key={s}><AnswerBox checked={correction&&s===row.answer}/> {s}</p>)}</>
    if(['ordre','accordOrdre','accordGenre','accordNombre','corriger','inverse','construire','demander','presenter','portraitTemps'].includes(mode))
      return <>{mode==='ordre'||mode==='accordOrdre'?order(row.prompt,i):row.profile?<><b>{row.profile.name}</b> · {row.prompt}</>:row.prompt}
        {row.answer.split('\n').map((part,index)=><div key={index}>{line(part,true)}</div>)}</>
    return gaps(row)
  }
  function body(){
    if(mode==='accordTable')return <table className="fg-forms">
      <thead><tr>{['Il est','Elle est','Ils sont','Elles sont'].map(h=><th key={h}>{h}</th>)}</tr></thead>
      <tbody>{rows.map(row=><tr key={row.prompt}>{row.forms!.map((form,i)=>
        <td key={i}>{i===0?form:line(form)}</td>)}</tr>)}</tbody>
    </table>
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
    if(mode==='carte'||mode==='observer')return <div className="fr-cards">{rows.map(card)}</div>
    const compact=['aide','seul'].includes(mode) && rows.length>1 && rows.every(row=>row.prompt.length<=40)
    return <div className="fp-list" style={compact?{gridTemplateRows:'repeat('+Math.ceil(rows.length/2)+',auto)',
      gridAutoFlow:'column',gridTemplateColumns:'repeat(2,minmax(0,1fr))'}:undefined}>
      {rows.map((row,i)=><div key={i}>{num(offset+i)}<div>{item(row,offset+i)}</div></div>)}
    </div>
  }
  return <div className="fp fr-relations" data-kind={mode}>
    <Consigne text={familyModes[mode][2]}/>
    {['aide','comparer','calendrier'].includes(mode)&&<p className="fp-words"><b>{(mode==='calendrier'?markers:preps).join('　–　')}</b></p>}
    {mode==='inverse'&&<p className="fp-example"><b>Exemple</b>　Sophie est la mère de Paul. → Paul est le fils de Sophie.</p>}
    {correction && ['construire','demander','presenter','portraitTemps'].includes(mode) &&
      <p className="fp-example"><b>Exemples de réponses.</b> Acceptez toute autre phrase correcte qui respecte les informations.</p>}
    {body()}
  </div>
}
