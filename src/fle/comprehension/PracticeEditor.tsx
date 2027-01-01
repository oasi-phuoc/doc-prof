import { useState } from 'react'
import { revealQuestionEditor } from './QuestionControls'
import { practiceValues, type Practice } from './practice'
import type { Picked } from './questions'

export function PracticeEditor({bank,id,selection,save,close}:{
  bank:Practice,id:number,selection:Picked,save:(value:Picked)=>void,close:()=>void
}) {
  const {ids,edits}=selection
  const [draft,set]=useState(()=>practiceValues(bank,id,edits?.[id]?.values))
  const values=draft.map(s=>s.trim())
  const warning=values.some((s,i)=>!s && !bank.optionalFields?.includes(i)) ? 'Complétez tous les champs.' : bank.check?.(values)
  function commit(reset=false) {
    const next={...edits}
    if(reset) delete next[id]
    else next[id]={values,prompt:values[0],answer:values[1]}
    save({...selection,edits:next})
    close()
  }
  return <section ref={revealQuestionEditor} className="fd-editor fq-rich-editor">
    <b>Question {ids.indexOf(id)+1}</b>
    {bank.fields.map((field,i)=>{
      const update=(s:string)=>set(draft.map((v,j)=>i===j?s:v))
      return <label key={i}>{typeof field==='string' ? field : field.label}
        {typeof field==='string'
          ? <textarea rows={Math.min(7,Math.max(2,draft[i].split('\n').length))} value={draft[i]} onChange={e=>update(e.target.value)}/>
          : <select value={draft[i]} onChange={e=>update(e.target.value)}>{field.choices.map(v=><option key={v}>{v}</option>)}</select>}
      </label>
    })}
    {warning && <p role="alert">{warning}</p>}
    <div className="fq-rich-editor-actions">
      <button type="button" className="button primary" disabled={!!warning} onClick={()=>commit()}>Enregistrer</button>
      <button type="button" className="button secondary" onClick={close}>Annuler</button>
    </div>
    {edits?.[id] && <button type="button" className="fq-reset" onClick={()=>commit(true)}>Rétablir la question et la réponse d’origine</button>}
  </section>
}
