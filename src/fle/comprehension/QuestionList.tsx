import { QuestionPageBreak } from '@/components/tcf/QuestionPageBreak'
import { PracticeEditor } from './PracticeEditor'
import type { Practice } from './practice'
import { AnswerBox } from '@/fle/AnswerBox'
import { QuestionControls, revealQuestionEditor } from './QuestionControls'
import { useContext, useEffect, useId, useState, type PointerEvent } from 'react'
import { createPortal } from 'react-dom'
import { createRng, randomSeed, shuffle } from '@/math/rng'
import { FleForms, QuestionEditorPanel } from './forms'
import { TcfFormMarginIcons } from '@/components/tcf/TcfFormIcons'
import { QuestionEditor as TcfQuestionEditor } from '@/tcf/QuestionEditor'
import { switchQuestionForm } from '@/tcf/formes'
import type { TcfQuestion, TcfTypeReponse } from '@/tcf/types'
import { tcfImageSrc } from '@/tcf/media'
import { asTcf, editedQuestion, picked, type Picked, type Pool, type Question } from './questions'
import './questions.css'

function preview(bank:Practice,values:string[]) {
  const [start,verb,rest]=values
  if(bank.fields[0]==='Sujet')return [start,bank.fields[1]==='Verbe'?verb:'…',rest].join(' ')
  if(bank.key==='origins')return start+' … '+rest
  if(bank.key==='subjects')return start+' · … '+verb
  return start
}

export function QuestionPicker({pool,value,change,title,practice,columns}:{
  columns?:React.ReactNode,
  practice?:Practice,
  title?:string, pool:Pool, value?:Picked, change:(value:Picked)=>void
}) {
  const [drag,setDrag]=useState<{from:number,to:number} | null>(null)
  const panel=useContext(QuestionEditorPanel)
  const pickerId=useId()
  const detail=panel?.detail
  const [editing,setEditing]=useState<{id:number,scope:string,key:string,button:HTMLButtonElement}>()
  const [draft,setDraft]=useState<TcfQuestion>()
  const edits=value?.key===pool.key ? value.edits : undefined
  const ids=picked(pool,value)
  const active=editing && panel?.current && editing.scope===panel.scope && editing.key===pool.key
    && (!detail || detail.selected.has(pickerId)) && ids.includes(editing.id) ? editing : undefined
  // Un changement manuel d’onglet, de page ou de support ferme le brouillon.
  if(editing && !active) {
    setEditing(undefined)
    setDraft(undefined)
  }
  useEffect(()=>{
    // Si la question est décochée, ne pas laisser un panneau vide à droite.
    if(!active && detail?.selected.has(pickerId)) detail.close()
  },[active,detail,pickerId])
  function closeEditor() {
    detail?.close()
    setEditing(undefined)
    setDraft(undefined)
    requestAnimationFrame(()=>editing?.button.focus())
  }
  const minimum=practice?.minimum ?? 1
  const count=pool.questions.length
  const [expanded,expand]=useState({key:pool.key,limit:10})
  if(!count)return null
  function set(next:number[]) {
    if(next.length>=minimum) change({key:pool.key,ids:next,...(edits && {edits})})
  }
  function resize(n:number) {
    if(!Number.isInteger(n) || n<minimum || n>count)return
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
    return position<0 ? rows.length-1 : position
  }
  const limit=expanded.key===pool.key ? expanded.limit : 10
  const remaining=pool.questions.map((_,i)=>i).filter(i=>!ids.includes(i))
  const original = active ? editedQuestion(pool.questions[active.id],edits?.[active.id]) : undefined
  const initialQuestion = original && !practice ? asTcf(original) : undefined
  const editorQuestion = initialQuestion && original && initialQuestion.type_reponse !== original.initial
    ? switchQuestionForm(initialQuestion,original.initial) : initialQuestion
  const picker = <details className="fd-editor fq-picker" open>
    <QuestionControls columns={columns} title={title} shown={detail?.shown ?? ids.length} selected={ids.length} count={count} minimum={minimum} mix={mix} resize={resize}/>
    <div className="fq-picks">
      {[...ids,...remaining].slice(0,limit).map(i=>{
        const n=ids.indexOf(i)
        const drop=drag && n===drag.to && drag.from!==n ? (n<drag.from ? 'above':'below') : undefined
        return <div key={i} data-bank-start={i===remaining[0] || undefined} className={n>=0 ? 'fq-selected' : undefined} data-drop={drop} data-dragging={drag?.from===n || undefined}>
          <label>
            <input type="checkbox" checked={n>=0} disabled={n>=0 && ids.length<=minimum}
              onChange={()=>set(n<0?[...ids,i]:ids.filter(k=>k!==i))}/>
            <span>
              {n>=0 && <b>{n+1}. </b>}
              {pool.questions[i].track && 'Piste '+pool.questions[i].track+' · '}
              {practice ? preview(practice,edits?.[i]?.values??practice.values[i])
                : edits?.[i]?.tcf?.enonce ?? edits?.[i]?.prompt ?? pool.questions[i].prompt}
            </span>
          </label>
          {n>=0 && panel && <button type="button" className="fq-edit" aria-controls={detail?'activity-options-panel':'activity-content'} aria-expanded={active?.id===i}
            title="Modifier la question et la réponse" aria-label={'Modifier la question '+(n+1)+' et sa réponse'}
            onClick={event=>{
              setEditing({id:i,scope:panel.scope,key:pool.key,button:event.currentTarget})
              if (practice) {
                if (detail) detail.open(pickerId)
                else panel.show('content')
                return
              }
              const saved = editedQuestion(pool.questions[i],edits?.[i])
              let question = edits?.[i]?.tcf ?? asTcf(saved)
              if(question.type_reponse!==saved.initial)
                question=switchQuestionForm(question,saved.initial)
              setDraft(question)
              if (detail) detail.open(pickerId)
              else panel.show('content')
            }}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true"
              stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 5l5 5M4 20l5-1L21 7a2 2 0 0 0 0-3l-1-1a2 2 0 0 0-3 0L5 15z"/>
            </svg>
          </button>}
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
    {count>limit && <button type="button" className="button secondary" onClick={()=>expand({key:pool.key,limit:limit+10})}>
      Afficher plus ({limit} sur {count})
    </button>}
    {limit>10 && <button type="button" className="button secondary" onClick={()=>expand({key:pool.key,limit:10})}>Afficher moins</button>}
  </details>
  const editor = active && practice
    ? <PracticeEditor key={active.id} id={active.id} bank={practice} selection={{key:pool.key,ids,edits}} save={change} close={closeEditor}/>
    : active && editorQuestion && <section key={active.id} ref={revealQuestionEditor} className="fq-rich-editor" aria-label={'Modifier la question '+(ids.indexOf(active.id)+1)}>
      <div className="fq-rich-editor-actions">
        <b>Question {ids.indexOf(active.id)+1}</b>
        <button type="button" className="button primary" onClick={()=>{
          if(!draft) return closeEditor()
          const next={...edits,[active.id]:{tcf:draft}}
          change({key:pool.key,ids,edits:next})
          closeEditor()
        }}>Enregistrer</button>
        <button type="button" className="button secondary" onClick={closeEditor}>Annuler</button>
      </div>
      <TcfQuestionEditor index={ids.indexOf(active.id)} question={draft ?? editorQuestion}
        reponses={['qcm_texte','qcm_image','lignes'] as const} live hideFormsHint hideQuestionRemove hidePoints
        onChange={setDraft} onRemove={closeEditor}/>
      {edits?.[active.id] && <button type="button" className="fq-reset" onClick={()=>{
        const next={...edits}
        delete next[active.id]
        change({key:pool.key,ids,...(Object.keys(next).length ? {edits:next} : {})})
        closeEditor()
      }}>Rétablir la question et la réponse d’origine</button>}
    </section>
  return <>
    {detail ? detail.target && editor && createPortal(editor,detail.target) : editor}
    {panel?.target ? createPortal(picker,panel.target) : picker}
  </>
}

export function FleQuestion({q,slot,number,correction}:{q:Question,slot:number,number?:number,correction:boolean}) {
  const controls=useContext(FleForms)
  const index=(controls?.start??0)+slot
  const filled:TcfTypeReponse[]=['lignes']
  if(q.choices.length>1)filled.push('qcm_texte')
  if(q.images?.length)filled.push('qcm_image')
  const saved=controls?.modes?.[index]
  const active=saved && filled.includes(saved) ? saved
    : saved==='qcm_image' && filled.includes('qcm_texte') ? 'qcm_texte'
    : filled.includes(q.initial) ? q.initial : 'lignes'
  return <section className="fq-question" data-format={active} data-question-slot={slot}>
    {controls?.toggleBreak && !correction && number!=null && number>1 &&
      <QuestionPageBreak question={number} active={!!controls.manualStart && number===1+(controls.questionStart??0)}
        onClick={()=>controls.toggleBreak!(number)}/>}
    {controls?.change && !correction && <TcfFormMarginIcons active={active} filled={filled} imagePossible={!!q.images}
      layout="cadre" onSelect={form=>controls.change!(index,form)}/>}
    <h3>{number!=null && number+'. '}{q.prompt}</h3>
    {q.image && <img className="fq-support-image" src={tcfImageSrc(q.image)} alt="" />}
    {active==='lignes' ? <div className={'fq-write'+(correction?' fd-key':'')}>{correction?q.answer:' '}</div>
      : active==='qcm_texte' ? <ul className="fq-options tcf-qcm-texte" aria-label="Propositions">
        {q.choices.map((c,i)=><li key={i}>
          <AnswerBox checked={correction && c.correct}/>
          <span className="tcf-lettre">{String.fromCharCode(65+i)}</span>
          <span className={correction && c.correct ? 'fd-key' : undefined}>{c.text}</span>
        </li>)}
      </ul>
      : <div className="fq-options fq-images">
        {q.images!.map((c,i)=><div key={i} className={correction&&c.correct?'fd-key':''}>
          <img className="tcf-image" src={tcfImageSrc(c.image)} alt={c.text}/>
          <span className="tcf-qcm-image-foot">
            <span className="tcf-lettre">{String.fromCharCode(65+i)}</span>
            <AnswerBox checked={correction && c.correct}/>
          </span>
        </div>)}
      </div>}
  </section>
}

export function FleQuestions({pool,selection,correction,order}:{
  pool:Pool,selection?:Picked,correction:boolean,order?:number[]
}) {
  const controls=useContext(FleForms)
  if (controls?.support==='only') return null
  const start=controls?.questionStart??0
  const ids=order??picked(pool,selection)
  const edits=selection?.key===pool.key ? selection.edits : undefined
  return <div className="fq-list">{ids.map((i,n)=><FleQuestion key={i} slot={i} number={start+n+1}
    correction={correction} q={editedQuestion(pool.questions[i],edits?.[i])}/>)}
  </div>
}
