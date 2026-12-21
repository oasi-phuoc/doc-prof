import { useContext, useState, type PointerEvent } from 'react'
import { createRng, randomSeed, shuffle } from '@/math/rng'
import { FleForms } from './forms'
import { TcfFormMarginIcons } from '@/components/tcf/TcfFormIcons'
import type { TcfTypeReponse } from '@/tcf/types'
import { tcfImageSrc } from '@/tcf/media'
import { picked, type Picked, type Pool, type Question } from './questions'
import './questions.css'

export function QuestionPicker({pool,value,change}:{
  pool:Pool, value?:Picked, change:(value:Picked)=>void
}) {
  const [drag,setDrag]=useState<{from:number,to:number} | null>(null)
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
  function mix() {
    const next=shuffle(createRng(randomSeed()),ids)
    if(next.every((id,i)=>id===ids[i])) next.push(next.shift()!)
    set(next)
  }
  function move(from:number,to:number) {
    if(from===to || to<0 || to>=ids.length)return
    const next=ids.slice()
    next.splice(to,0,...next.splice(from,1))
    set(next)
  }
  function target(e:PointerEvent<HTMLButtonElement>) {
    const list=e.currentTarget.closest('.fq-picks')!
    const {top,bottom}=list.getBoundingClientRect()
    if(e.clientY<top+18)list.scrollTop-=12
    if(e.clientY>bottom-18)list.scrollTop+=12
    const rows=Array.from(list.querySelectorAll('.fq-selected'))
    const position=rows.findIndex(row=>row.getBoundingClientRect().bottom>e.clientY)
    return position<0 ? ids.length-1 : position
  }
  const remaining=pool.questions.map((_,i)=>i).filter(i=>!ids.includes(i))
  return <details className="fd-editor fq-picker" open>
    <summary>Questions · {ids.length} sur {count}
      <button type="button" className="fq-shuffle" aria-label="Mélanger les questions" title="Mélanger les questions"
        disabled={ids.length<2} onClick={e=>{e.preventDefault();mix()}}>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 6h2c5 0 9 12 14 12h2m-3-3 3 3-3 3M3 18h2c2 0 3-1 5-3m4-6c2-2 3-3 5-3h2m-3-3 3 3-3 3"/>
        </svg>
        Mélanger
      </button>
    </summary>
    <div className="fd-quantity">
      <button type="button" aria-label="Retirer une question" disabled={ids.length===1} onClick={()=>resize(ids.length-1)}>−</button>
      <input className="pill-input" aria-label="Nombre de questions" type="number" min={1} max={count} value={ids.length}
        onChange={e=>resize(e.target.valueAsNumber)}/>
      <button type="button" aria-label="Ajouter une question" disabled={ids.length===count} onClick={()=>resize(ids.length+1)}>+</button>
    </div>
    <p className="fd-limit">Coche les questions à garder. Fais glisser la poignée ou utilise les flèches ↑ et ↓ pour les déplacer.</p>
    <div className="fq-picks">
      {[...ids,...remaining].map(i=>{
        const n=ids.indexOf(i)
        const drop=drag && n===drag.to && drag.from!==n ? (n<drag.from ? 'above':'below') : undefined
        return <div key={i} className={n>=0 ? 'fq-selected' : undefined} data-drop={drop} data-dragging={drag?.from===n || undefined}>
          <label>
            <input type="checkbox" checked={n>=0} disabled={n===0 && ids.length===1}
              onChange={()=>set(n<0?[...ids,i]:ids.filter(k=>k!==i))}/>
            <span>{n>=0 && <b>{n+1}. </b>}{pool.questions[i].prompt}</span>
          </label>
          {n>=0 && <button type="button" disabled={ids.length<2} className="fq-grip"
            aria-label={'Déplacer la question '+(n+1)} title="Glisser ou utiliser les flèches ↑ et ↓"
            onKeyDown={e=>{
              if(e.key!=='ArrowUp' && e.key!=='ArrowDown')return
              e.preventDefault()
              move(n,n+(e.key==='ArrowUp'?-1:1))
            }}
            onPointerDown={e=>{
              if(!e.isPrimary || e.button!==0)return
              e.currentTarget.setPointerCapture(e.pointerId)
              setDrag({from:n,to:n})
            }}
            onPointerMove={e=>{if(drag && e.currentTarget.hasPointerCapture(e.pointerId))setDrag({...drag,to:target(e)})}}
            onPointerUp={e=>{
              if(drag && e.currentTarget.hasPointerCapture(e.pointerId))move(drag.from,target(e))
              setDrag(null)
            }}
            onLostPointerCapture={()=>setDrag(null)} onPointerCancel={()=>setDrag(null)}>
            <svg viewBox="0 0 16 24" width="16" height="24" aria-hidden="true" fill="currentColor">
              {[5,12,19].map(y=><g key={y}><circle cx="5" cy={y} r="1.7"/><circle cx="11" cy={y} r="1.7"/></g>)}
            </svg>
          </button>}
        </div>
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
