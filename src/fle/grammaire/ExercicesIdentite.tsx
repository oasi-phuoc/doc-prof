import { PHRASE_COLORS } from '@/francais/phrase-banks'
import type { PhraseCategory } from '@/math/types'
import { mix } from '../entrainement/Exercices'
import { identityCloze, identitySentences } from './identite-pratique'
import { identityAnswerInstruction, identityQuestionInstruction } from './expressions-identite'
import { grammarRange } from './questions'
import { Choices } from './Choices'
import { identity } from './identite'
import { Consigne } from '../entrainement/Consigne'
import { ordered } from '../dossier/worksheet'
import { identityQuestions, identityVerbs, identityVerbInstruction } from './expressions-identite'
import type { GrammarBatch } from './questions'

export function IdentityVerbs({draw, correction, batch}:{
  draw:number, correction:boolean, batch?:GrammarBatch
}) {
  const {offset,length} = batch ?? {offset:0,length:8}
  const rows = [...ordered(identityVerbs.slice(0,6),draw), ...ordered(identityVerbs.slice(6),draw)]
  return <>
    {offset===0 && <Consigne text={identityVerbInstruction}/>}
    <div className="fd-identity-lines">{rows.slice(offset,offset+length).map(([phrase,verb,a,b],i)=>{
      const [before,after] = phrase.split(verb)
      const choices = ordered([verb,a,b],draw+offset+i+1)
      return <div key={phrase}>
        <b className="fle-num">{offset+i+1}.</b>
        <div>
          <p>{before}<Choices words={choices} answer={correction ? verb : undefined}/>{after}</p>
          <div className="fle-line">{correction && <span className="fd-key">{phrase}</span>}</div>
        </div>
      </div>
    })}</div>
  </>
}

const instructions:Record<number,string> = {
  1:identityAnswerInstruction, 3:identityQuestionInstruction,
  2:'Entourez le verbe et soulignez le sujet.',
  5:'Complétez les phrases avec les mots proposés.',
  7:'Remettez les mots dans l’ordre et écrivez la phrase.',
  17:'Complétez les phrases.',
}
const categories:Record<string,PhraseCategory> = {a:'adjectif',s:'preposition',d:'determinant',n:'nom'}

export function IdentityTraining({id,correction,draw,batch,quantity}:{
  id:number,correction:boolean,draw:number,batch?:GrammarBatch,quantity?:number
}) {
  const {offset,length} = batch ?? {offset:0,length:grammarRange('identite',id,quantity).value}
  const sentences = ordered(identitySentences,draw)
  const gaps = ordered(id===5 ? identity.map(([,marked])=>marked) : identityCloze,draw)
  const answers = gaps.map(text=>text.match(/\[(.+?)\]/)![1])
  const proposals=id===2 ? sentences.map(([,verb])=>verb) : answers
  const choices = mix([...new Set(proposals.slice(offset,offset+length))],draw+offset)
  function row(i:number) {
    if (id===1 || id===3) {
      const [q,a] = identityQuestions[i]
      return <>{id===1?q:a}<div className="fle-line">{correction && <b className="fd-key">{id===1?a:q}</b>}</div></>
    }
    if (id===5 || id===17) {
      const [before,after] = gaps[i].split(/\[.+?\]/)
      return <>{before}<span className="fle-blank">{correction && <b className="fd-key">{answers[i]}</b>}</span>{after}</>
    }
    const [subject,verb,rest,pattern] = sentences[i]
    const sentence = [subject,verb,rest].join(' ')+'.'
    if (id===2) return correction ? <><u>{subject}</u> <span className="fd-circled">{verb}</span> {rest}.</> : sentence
    const tokens = [
      {text:subject,category:(['Lina','Ali','Eva'].includes(subject)?'nom':'pronom') as PhraseCategory},
      {text:verb,category:'verbe' as const},
      ...rest.split(' ').map((text,j)=>({text,category:categories[pattern[j]]})),
    ]
    return <><div className="phrase-bubble-row">{mix(tokens,draw+i).map(({text,category})=>
      <span key={text} className="phrase-bubble" data-category={category} style={{backgroundColor:PHRASE_COLORS[category]}}>{text}</span>)}</div>
      <div className="fle-line">{correction && <b className="fd-key">{sentence}</b>}</div></>
  }
  return <section data-format={id}>
    {!offset && <Consigne text={instructions[id]}/>}
    {(id===2 || id===5) && <Choices words={choices}/>}
    <div className="fd-identity-lines gs-order">{Array.from({length},(_,j)=>
      <div key={j}><b className="fle-num">{offset+j+1}.</b><div>{row(offset+j)}</div></div>)}</div>
  </section>
}
