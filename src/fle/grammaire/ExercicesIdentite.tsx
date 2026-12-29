import { GoodForm } from './GoodForm'
import { OrderedSentence } from '../entrainement/SentenceOrder'
import type { PhraseCategory } from '@/math/types'
import { mix } from '../entrainement/Exercices'
import { identityCloze, identityForms, identitySentences } from './identite-pratique'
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
    <div className="fd-good-forms">{rows.slice(offset,offset+length).map(([phrase,verb,a,b],i)=>
      <GoodForm key={phrase} number={offset+i+1} prompt={phrase.replace(verb,'…')} full={phrase}
        words={ordered([verb,a,b],draw+offset+i+1)} answer={verb} correction={correction}/>)}</div>
  </>
}

const instructions:Record<number,string> = {
  1:identityAnswerInstruction, 3:identityQuestionInstruction,
  2:'Entourez le verbe et soulignez le sujet.',
  4:'Complétez les phrases. Utilisez chaque mot une fois.',
  5:'Complétez les phrases avec les mots proposés.',
  7:'Remettez les mots dans l’ordre et écrivez la phrase.',
  17:'Complétez les phrases.',
}
const categories:Record<string,PhraseCategory> = {a:'adjectif',s:'preposition',d:'determinant',n:'nom'}

export function IdentityTraining({id,correction,draw,batch,quantity}:{
  id:number,correction:boolean,draw:number,batch?:GrammarBatch,quantity?:number
}) {
  const {offset,length} = batch ?? {offset:0,length:grammarRange('identite',id,quantity).value}
  const questions=ordered(identityQuestions,draw)
  const sentences = ordered(identitySentences,draw)
  const gaps = ordered(id===4 ? identityForms : id===5 ? identity.map(([,marked])=>marked) : identityCloze,draw)
  const answers = gaps.map(text=>text.match(/\[(.+?)\]/)![1])
  const proposals=answers
  const choices = mix([...new Set(proposals.slice(offset,offset+length))],draw+offset)
  function row(i:number) {
    if (id===1 || id===3) {
      const [q,a] = questions[i]
      return <>{id===1?q:a}<div className="fle-line">{correction && <b className="fd-key">{id===1?a:q}</b>}</div></>
    }
    if (id===4 || id===5 || id===17) {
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
    return <OrderedSentence sentence={sentence} tokens={tokens} seed={draw+i} correction={correction}/>
  }
  return <section data-format={id}>
    {!offset && <Consigne text={instructions[id]}/>}
    {(id===4 || id===5) && <Choices words={choices}/>}
    <div className="fd-identity-lines">{Array.from({length},(_,j)=>
      <div key={j}><b className="fle-num">{offset+j+1}.</b><div>{row(offset+j)}</div></div>)}</div>
  </section>
}
