import type { CommunicationChoice } from '@/grammaire/theory/fle/banks'
import { grammarExerciseItems } from '@/grammaire/exercises/to-tcf'
import { grammarReadingSupport } from '@/grammaire/curriculum/items'
import type { GrammarQuestion, GrammarReadingQuestion, GrammarUnit } from '@/grammaire/curriculum/types'
import type { PageConfig, MathItem } from '@/math/types'
import { createRng } from '@/math/rng'
import { listeningPool, complete, fromTcf, picked, question, type Pool } from './questions'

type Reading = Extract<GrammarUnit,{kind:'reading'}>
export function readingQuestion(child:GrammarReadingQuestion,text:string) {
  const answer=child.answers[0]
  const others=child.options?.filter(o=>!child.answers.includes(o.text)).map(o=>o.text)??[]
  const q=question([child.prompt,answer,...others],text,child.response==='choice'?'qcm_texte':'lignes')
  return {...q,answer:child.answers.join(' / ')}
}

function expandedReading(unit:Reading) {
  const base=unit.questions.map(child=>readingQuestion(child,unit.text))
  const rows=complete(unit.text,'CE',base)
  const extra=rows.slice(base.length).map((q,i):GrammarReadingQuestion=>({
    id:unit.id+'-repere-'+i, prompt:q.prompt,answers:[q.answer],response:'choice',
    explanation:'Retrouvez cette information dans le texte.', evidence:[q.answer],
    options:q.choices.map((c,k)=>({text:c.text,id:unit.id+'-repere-'+i+'-'+k})),
  }))
  return {rows,children:[...unit.questions,...extra]}
}

export function bankPool(choice:CommunicationChoice):Pool|undefined {
  const {support,key,skill}=choice
  if(skill==='CE' && support.kind==='graded'){
    const unit=support.bank.units.find(u=>u.id===support.id)
    if(unit?.kind==='reading')return {key,questions:expandedReading(unit).rows}
  }
  if(skill==='CO' && support.kind==='audio'){
    return audioPool(key,listeningPool(support.entry.exercise))
  }
}

function audioPool(key:string, all:ReturnType<typeof listeningPool>):Pool {
  // Garder au moins une question par piste dans les supports à plusieurs dialogues.
  const starts=all.flatMap((q,i)=>i===0 || q.audio!==all[i-1].audio ? [i] : [])
  const rest=all.map((_,i)=>i).filter(i=>!starts.includes(i))
  const defaults=[...starts,...rest].slice(0,5).sort((a,b)=>a-b)
  return {key,defaults,questions:all.map(q=>{
    const row=q.type_reponse==='qcm_texte'?fromTcf(q):question([q.enonce,''],'')
    return q.audio?{...row,prompt:'Piste '+q.audio+' · '+q.enonce}:row
  })}
}

export function audioItems(choice:CommunicationChoice, config:PageConfig,seed:number) {
  if(choice.skill!=='CO'||choice.support.kind!=='audio'||config.grammarCoFormat==='true-false'||config.tcfExercise)return
  const ex=choice.support.entry.exercise
  const all=listeningPool(ex)
  const pool=audioPool(choice.key,all)
  const selected=picked(pool,config.fleQuestions)
  const questions=selected.map(i=>all[i])
  // Le moteur TCF regroupe les questions par piste, même après un cochage dans le désordre.
  const groups=[...new Set(questions.map(q=>q.audio))]
  const order=groups.flatMap(audio=>questions.flatMap((q,i)=>q.audio===audio?[i]:[]))
  const modes=[undefined,...order.map(i=>config.tcfFormModes?.[i+1])]
  const items=grammarExerciseItems({...ex,questions},createRng(seed),modes)
  for(const item of items) if(item.tcf?.kind==='audio_cadre'){
    for(const q of item.tcf.questions) if(q.formModeIndex!=null)q.formModeIndex=order[q.formModeIndex-1]+1
  }
  return {title:choice.source.type.label,instruction:ex.consigne ?? 'Écoutez et répondez aux questions.',items,bankQuestionCap:all.length}
}
export function readingItems(choice:CommunicationChoice, config:PageConfig, q:GrammarQuestion) {
  if(q.unit.kind!=='reading'||choice.skill!=='CE')return
  const {rows,children}=expandedReading(q.unit)
  const selected=picked({key:choice.key,questions:rows},config.fleQuestions)
  const questions=selected.map(i=>children[i])
  const reading={...q,unit:{...q.unit,questions}}
  const items=questions.map((child,i):MathItem=>({
    layout:'grammar',prompt:child.prompt,answer:child.answers[0],
    grammar:{...reading,readingPart:{kind:'question',questionId:child.id,number:i+1}},
  }))
  return [grammarReadingSupport(reading,1),...items]
}
