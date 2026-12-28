// Le choix fait partie de la phrase. Les banques de mots indépendantes
// conservent une étiquette par proposition (Choices).
export function GoodForm({number,prompt,words,answer,correction,full,reason,cue,caseId}:{
  number:number, prompt:string, words:readonly string[], answer:string, correction:boolean,
  full?:string, reason?:string, cue?:string, caseId?:string
}) {
  const gap=prompt.lastIndexOf('…')
  const before=gap<0 ? prompt : prompt.slice(0,gap)
  const after=gap<0 ? '' : prompt.slice(gap+1)
  return <section className="fd-good-form" data-case={caseId}>
    <b className="fle-num">{number}.</b>
    <div>
      {cue && <p>{cue}</p>}
      <p>{before}<span className="fd-verb-choices">{words.map((word,i)=>
        <span key={i}>{i>0 && ' / '}{correction && word===answer ? <u>{word}</u> : word}</span>)}</span>{after}</p>
      <div className="fle-line">{correction && <span className="fd-key">{full ?? (before+answer+after).replaceAll('’ ','’')}</span>}</div>
      {correction && reason && <p>{reason}</p>}
    </div>
  </section>
}
