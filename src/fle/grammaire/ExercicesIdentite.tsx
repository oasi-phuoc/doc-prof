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
          <p>{before}<span className="fd-verb-choices">{choices.map((word,index)=>
            <span key={word}>{index>0 && ' / '}{correction && word===verb ? <u>{word}</u> : word}</span>)}</span>{after}</p>
          <div className="fle-line">{correction && <span className="fd-key">{phrase}</span>}</div>
        </div>
      </div>
    })}</div>
  </>
}

export function IdentityAnswers({correction, quantity}:{correction:boolean, quantity?:number}) {
  const count = Math.max(1,Math.min(identityQuestions.length-3,Math.round(quantity ?? 3)))
  return <div className="fd-identity-lines">
    {identityQuestions.slice(0,count).map(([question,answer],i)=><div key={question}>
      <b className="fle-num">{i+1}.</b>
      <div>{question}<div className="fle-line">{correction && <span className="fd-key">{answer}</span>}</div></div>
    </div>)}
  </div>
}

export function IdentityQuestionWriting({correction, quantity, start}:{correction:boolean, quantity?:number, start?:number}) {
  const begin = Math.max(0, Math.min(identityQuestions.length - 1, Math.round(start ?? 3)))
  const count = Math.max(1, Math.min(identityQuestions.length - begin, Math.round(quantity ?? 3)))
  const rows = identityQuestions.slice(begin, begin + count)
  if (!rows.length) return null
  return <div className="fd-identity-lines">
    {rows.map(([question,answer],i)=><div key={question}>
      <b className="fle-num">{i+1}.</b>
      <div>{answer}<div className="fle-line">{correction && <span className="fd-key">{question}</span>}</div></div>
    </div>)}
  </div>
}
