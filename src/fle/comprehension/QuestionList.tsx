import { useContext } from 'react'
import { FleForms } from './forms'
import { TcfFormMarginIcons } from '@/components/tcf/TcfFormIcons'
import type { TcfTypeReponse } from '@/tcf/types'
import { tcfImageSrc } from '@/tcf/media'
import { picked, type Picked, type Pool, type Question } from './questions'
import './questions.css'

export function QuestionPicker({pool,value,change}:{
  pool:Pool, value?:Picked, change:(value:Picked)=>void
}) {
  const ids=picked(pool,value)
  const count=pool.questions.length
  if(!count)return null
  function set(next:number[]) {
    if(next.length) change({key:pool.key,ids:next})
  }
  function resize(n:number) {
    if(!Number.isInteger(n) || n<1 || n>count)return
    const more=pool.questions.map((_,i)=>i).filter(i=>!ids.includes(i))
    set([...ids,...more].slice(0,n))
  }
  return <details className="fd-editor fq-picker" open>
    <summary>Questions · {ids.length} sur {count}</summary>
    <div className="fd-quantity">
      <button type="button" aria-label="Retirer une question" disabled={ids.length===1} onClick={()=>resize(ids.length-1)}>−</button>
      <input className="pill-input" aria-label="Nombre de questions" type="number" min={1} max={count} value={ids.length}
        onChange={e=>resize(e.target.valueAsNumber)}/>
      <button type="button" aria-label="Ajouter une question" disabled={ids.length===count} onClick={()=>resize(ids.length+1)}>+</button>
    </div>
    <p className="fd-limit">Cochez les questions à garder. Sur la fiche, choisissez le format de chaque réponse.</p>
    <div className="fq-picks">
      {pool.questions.map((q,i)=>{
        const n=ids.indexOf(i)
        return <label key={i}>
          <input type="checkbox" checked={n>=0} disabled={n===0 && ids.length===1}
            onChange={()=>set(n<0?[...ids,i]:ids.filter(k=>k!==i))}/>
          <span>{n>=0 && <b>{n+1}. </b>}{q.prompt}</span>
        </label>
      })}
    </div>
  </details>
}

export function FleQuestion({q,slot,number,correction}:{q:Question,slot:number,number?:number,correction:boolean}) {
  const controls=useContext(FleForms)
  const index=(controls?.start??0)+slot
  const filled:TcfTypeReponse[]=['lignes']
  if(q.choices.length>1)filled.push('qcm_texte')
  if(q.images?.length)filled.push('qcm_image')
  const saved=controls?.modes?.[index]
  const active=saved&&filled.includes(saved)?saved:filled.includes(q.initial)?q.initial:'lignes'
  const image=active==='qcm_image'
  const choices=image?q.images!:q.choices
  const stacked=choices.some(c=>c.text.length>32) && !image
  return <section className="fq-question" data-format={active} data-question-slot={slot}>
    {controls?.change && !correction && <TcfFormMarginIcons active={active} filled={filled} imagePossible={!!q.images}
      layout="cadre" onSelect={form=>controls.change!(index,form)}/>}
    <h3>{number!=null && number+'. '}{q.prompt}</h3>
    {active==='lignes' ? <div className={'fq-write'+(correction?' fd-key':'')}>{correction?q.answer:' '}</div>
      : <div className={'fq-options'+(image?' fq-images':stacked?' fq-stack':'')}>
        {choices.map((c,i)=><div key={i} className={correction&&c.correct?'fd-key':''}>
          {image && <img src={tcfImageSrc(c.image)} alt={c.text}/>}
          <span><span aria-hidden>{correction&&c.correct?'☑':'☐'}</span> {image?String.fromCharCode(65+i):c.text}</span>
        </div>)}
      </div>}
  </section>
}

export function FleQuestions({pool,selection,correction,order}:{
  pool:Pool,selection?:Picked,correction:boolean,order?:number[]
}) {
  const ids=order??picked(pool,selection)
  return <div className="fq-list">{ids.map((i,n)=><FleQuestion key={i} slot={i} number={n+1}
    correction={correction} q={pool.questions[i]}/>)}</div>
}
