import { AnswerBox } from '../../../AnswerBox'
import { OrderedSentence } from '../../../entrainement/SentenceOrder'
import { grammarTokens } from '../../../entrainement/grammar-tokens'
import { Consigne } from '../../../entrainement/Consigne'
import { GoodForm } from '../../GoodForm'
import { Matching } from '../../Matching'
import type { Picked } from '../../../comprehension/questions'
import type { GrammarBatch } from '../../questions'
import { prepositionPractice } from './practice'
import type { Card, Entry } from './cards'
import type { Format } from './formats'
import './sheet.css'

function number(i:number){ return <b className="fle-num">{i+1}.</b> }
function gap(prompt:string,answer:string,correction:boolean){
  const [before,after]=prompt.split('…')
  return <>{before}<span className="fp-gap">{correction&&<b className="fd-key">{answer}</b>}</span>{after}</>
}

function Diagram({card,blank=false,correction}:{card:Card,blank?:boolean,correction:boolean}){
  return <div className={'prep-diagram'+(card.center?' prep-plan':'')}>
    {card.center&&<div className="prep-center"><img src={card.center.image} alt=""/>{card.center.caption}</div>}
    {card.details.map(({image,caption,hint},i)=><div key={i} className={'prep-cell prep-cell-'+i} data-low={hint==='au-dessous'||undefined}>
      <img src={image} alt=""/>
      {blank?<span className="fle-line">{correction&&<b className="fd-key">{caption}</b>}</span>:caption}
    </div>)}
  </div>
}

function ActivityCard({card,format,correction,index}:{card:Card,format:Format,correction:boolean,index?:number}){
  const example=index===undefined
  return <section className={example?'prep-example':undefined}>
    <div className="fr-header">{example?<b className="fle-num">Exemple</b>:number(index)} <b>{card.title}</b>
      {format==='presenter'&&card.details.map(({hint},i)=><b className="fr-hint" key={i}>{hint}</b>)}
    </div>
    {format==='carte'?<div className="prep-data">
      {card.center&&<div><img src={card.center.image} alt=""/><b>{card.center.caption}</b></div>}
      {card.details.map((d,i)=><div key={i}><img src={d.image} alt=""/><b>{d.caption}</b><span>{d.hint}</span></div>)}
    </div>:<Diagram card={card} correction={correction}/>}
    <div className="fo-answers">{card.details.map(({prompt,answer},i)=>{
      const full=prompt.replace('…',answer)
      return <div key={i}>{number(i)}{format==='observer'?<div>{gap(prompt,answer,correction)}</div>:
        example?<span>{full}</span>:<span className="fle-line">{correction&&<b className="fd-key">{full}</b>}</span>}</div>
    })}</div>
  </section>
}

export function IllustratedChoices({rows,offset,correction}:{rows:Entry[],offset:number,correction:boolean}){
  return <div className="fd-good-forms prep-choices">{rows.map((row,i)=>
    <div key={i} className={row.image?'prep-illustrated':undefined}>
      {row.image&&<img src={row.image} alt=""/>}
      <GoodForm number={offset+i+1} prompt={row.prompt} words={row.choices!} answer={row.answer} correction={correction}/>
    </div>)}</div>
}

type Props={id:number,format:Format,draw:number,correction:boolean,batch?:GrammarBatch,quantity?:number,practice?:Picked}
export function PrepositionSheet({id,format,draw,correction,batch,quantity,practice}:Props){
  const bank=prepositionPractice(id,format,draw,quantity)
  const {offset,length}=batch??{offset:0,length:bank.pool.defaults!.length}
  const rows=bank.select(practice).slice(offset,offset+length)
  if(format==='carte'||format==='observer'||format==='presenter')return <div className="prep-cards" data-kind={format}>
    <div className="fo-profiles fr-profiles">
      {format==='carte'&&<ActivityCard card={bank.model} format={format} correction/>}
      {rows.map((row,i)=><ActivityCard key={i} index={offset+i} card={row.card!} format={format} correction={correction}/>)}
    </div>
    {format==='carte'&&<><Consigne text={bank.followup}/><Diagram card={rows[0].card!} blank correction={correction}/></>}
  </div>
  if(format==='choix')return <IllustratedChoices rows={rows} offset={offset} correction={correction}/>
  if(format==='ordre')return <div className="fa-items" data-mode="ordre">{rows.map(({prompt},i)=>
    <section key={i}>{number(offset+i)}<OrderedSentence sentence={prompt} tokens={grammarTokens(prompt,'prepositions')}
      seed={draw+offset+i+14} correction={correction}/></section>)}</div>
  function content(row:Entry){
    if(format==='inverse')return <>{row.prompt}<div className="fp-line">{correction&&<b className="fd-key">{row.answer}</b>}</div></>
    if(format==='intrus')return <div className={row.images?'prep-trio':undefined}>{row.choices!.map((s,i)=>
      <p key={i}><AnswerBox checked={correction&&s===row.answer}/>
        {row.images&&<img src={row.images[i]} alt=""/>} {s}</p>)}</div>
    return <>{row.image&&<img src={row.image} alt=""/>} {gap(row.prompt,row.answer,correction)}</>
  }
  return <div className="fp fr-relations prep-practice" data-kind={format}>
    {format==='aide'&&<div className="fd-word-choices fr-words">{bank.words.map(w=><span key={w}>{w}</span>)}</div>}
    {format==='inverse'&&<p className="fp-example"><b>Exemple</b>　{bank.example}</p>}
    {format==='relier'?<Matching items={rows} draw={draw} offset={offset} correction={correction}/>:
      <div className="fp-list">{rows.map((row,i)=><div key={i}>{number(offset+i)}<div>{content(row)}</div></div>)}</div>}
  </div>
}
