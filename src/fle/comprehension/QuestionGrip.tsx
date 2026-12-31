import type { PointerEvent } from 'react'

export type QuestionDrag = {from:number,to:number} | null

export function QuestionGrip({n,drag,setDrag,move,disabled,label}:{
  n:number,drag:QuestionDrag,setDrag:(value:QuestionDrag)=>void,
  move:(from:number,to:number)=>void,disabled?:boolean,label:string
}) {
  function target(e:PointerEvent<HTMLButtonElement>) {
    const list=e.currentTarget.closest('.fq-picks')!
    const {top,bottom}=list.getBoundingClientRect()
    if(e.clientY<top+18)list.scrollTop-=12
    if(e.clientY>bottom-18)list.scrollTop+=12
    const rows=Array.from(list.querySelectorAll('.fq-selected'))
    const position=rows.findIndex(row=>row.getBoundingClientRect().bottom>e.clientY)
    return position<0 ? rows.length-1 : position
  }
  return <button type="button" disabled={disabled} className="fq-grip"
    aria-label={label} title="Glisser ou utiliser les flèches ↑ et ↓"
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
  </button>
}
