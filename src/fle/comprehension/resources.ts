import type { CommunicationChoice } from '@/grammaire/theory/fle/banks'
import { grammarExerciseItems } from '@/grammaire/exercises/to-tcf'
import { grammarReadingSupport } from '@/grammaire/curriculum/items'
import type { GrammarQuestion, GrammarReadingQuestion, GrammarUnit } from '@/grammaire/curriculum/types'
import type { PageConfig, MathItem } from '@/math/types'
import { createRng } from '@/math/rng'
import type { TcfQuestion } from '@/tcf/types'
import { listeningPool, listeningOrder, complete, editedQuestion, fromTcf, picked, question, type Pool, type Question, type QuestionEdit } from './questions'

type Reading = Extract<GrammarUnit,{kind:'reading'}>
export function readingQuestion(child:GrammarReadingQuestion,text:string):Question {
  const answer=child.answers[0]
  const others=child.options?.filter(o=>!child.answers.includes(o.text)).map(o=>o.text)??[]
  const q=question([child.prompt,answer,...others],text,child.response==='choice'?'qcm_texte':'lignes')
  const images=child.imageOptions?.map(option=>({
    text:option.alt??'',image:option.image,correct:child.answers.includes(option.alt??''),
  }))
  return {
    ...q,
    image:child.image,
    choices:child.options?.map(option=>({text:option.text,correct:child.answers.includes(option.text)}))??q.choices,
    ...(images?.length ? {images} : {}),
    initial:child.response==='short'?'lignes':images?.length?'qcm_image':'qcm_texte',
    answer:child.answers.join(' / '),
  }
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
    return audioPool(key,listeningPool(support.entry.exercise),support.entry.exercise.support.transcription)
  }
}

function audioPool(key:string, all:ReturnType<typeof listeningPool>,text?:string|string[]):Pool {
  // Garder au moins une question par piste dans les supports à plusieurs dialogues.
  const starts=all.flatMap((q,i)=>i===0 || q.audio!==all[i-1].audio ? [i] : [])
  const rest=all.map((_,i)=>i).filter(i=>!starts.includes(i))
  const selected=[...starts,...rest].slice(0,5).sort((a,b)=>a-b)
  const questions=all.map(q=>({...audioRow(q),track:q.audio}))
  const defaults=starts.flatMap((start,i)=>{
    const ids=selected.filter(id=>id>=start && id<(starts[i+1] ?? all.length))
    const script=Array.isArray(text) ? text[(all[start].audio ?? i+1)-1] : text
    return script ? listeningOrder(script,questions,ids) : ids
  })
  return {key,defaults,questions}
}

function audioRow(q:TcfQuestion):Question {
  if(q.type_reponse==='qcm_texte')return fromTcf(q)
  const images=q.type_reponse==='qcm_image'?q.choix:q.formes?.qcm_image?.choix
  const activeAnswer=q.type_reponse==='lignes'?q.reponse_modele
    :images?.find(c=>c.correct)?.alt
  const answer=activeAnswer || q.formes?.lignes?.reponse_modele || ''
  return {
    prompt:q.enonce,answer,initial:q.type_reponse,image:q.image,
    choices:q.formes?.qcm_texte?.choix.map(c=>({text:c.texte,correct:!!c.correct}))??[],
    images:images?.map(c=>({text:c.alt??'',correct:!!c.correct,image:c.image})),
  }
}

function editAudio(source:TcfQuestion, row:Question, edit?:QuestionEdit):TcfQuestion {
  if(!edit)return source
  if(edit.tcf)return {...source,...edit.tcf,audio:source.audio}
  const q=editedQuestion(row,edit)
  const enonce=q.prompt
  if(q.answer===row.answer)return {...source,enonce}
  const text=source.type_reponse==='qcm_texte'?source:source.formes?.qcm_texte
  const image=source.type_reponse==='qcm_image'?source:source.formes?.qcm_image
  const qcm_texte=text && {melanger:text.melanger,choix:text.choix.map((c,i)=>({
    ...c,texte:q.choices[i].text,correct:q.choices[i].correct,
  }))}
  const images=q.images
  const qcm_image=image && images && {melanger:image.melanger,choix:image.choix.map((c,i)=>({
    ...c,alt:images[i].text,correct:images[i].correct,
  }))}
  const lignes={...source.formes?.lignes,reponse_modele:q.answer}
  if(source.type_reponse==='lignes')return {...source,enonce,reponse_modele:q.answer,formes:{qcm_texte,qcm_image}}
  if(source.type_reponse==='qcm_image' && qcm_image)
    return {...source,enonce,...qcm_image,formes:{qcm_texte,lignes}}
  if(qcm_texte)return {...source,enonce,type_reponse:'qcm_texte',...qcm_texte,formes:{qcm_image,lignes}}
  return {...source,enonce,type_reponse:'lignes',...lignes,formes:undefined}
}

export function audioItems(choice:CommunicationChoice, config:PageConfig,seed:number) {
  if(choice.skill!=='CO'||choice.support.kind!=='audio'||config.grammarCoFormat==='true-false'||config.tcfExercise)return
  const ex=choice.support.entry.exercise
  const all=listeningPool(ex)
  const pool=audioPool(choice.key,all,ex.support.transcription)
  const selected=picked(pool,config.fleQuestions)
  const edits=config.fleQuestions?.key===pool.key ? config.fleQuestions.edits : undefined
  const questions=selected.map(i=>editAudio(all[i],pool.questions[i],edits?.[i]))
  // Seules les questions consécutives d’une même piste partagent un cadre.
  const items=grammarExerciseItems({...ex,questions},createRng(seed),config.tcfFormModes,true)
  return {title:choice.source.type.label,instruction:ex.consigne ?? 'Écoutez et répondez aux questions.',items,bankQuestionCap:all.length}
}
export function readingItems(choice:CommunicationChoice, config:PageConfig, q:GrammarQuestion) {
  if(q.unit.kind!=='reading'||choice.skill!=='CE')return
  const {rows,children}=expandedReading(q.unit)
  const selected=picked({key:choice.key,questions:rows},config.fleQuestions)
  const edits=config.fleQuestions?.key===choice.key ? config.fleQuestions.edits : undefined
  const questions=selected.map(i=>{
    const child=children[i]
    const edit=edits?.[i]
    if(!edit)return child
    if(edit.tcf) {
      const source=edit.tcf
      const textChoices=source.type_reponse==='qcm_texte'?source.choix:source.formes?.qcm_texte?.choix
      const imageChoices=source.type_reponse==='qcm_image'?source.choix:source.formes?.qcm_image?.choix
      const choices=textChoices?.map(option=>({id:option.id,text:option.texte})) ??
        imageChoices?.map(option=>({id:option.id,text:option.alt??''}))
      const activeAnswer=source.type_reponse==='lignes'?source.reponse_modele
        :source.type_reponse==='qcm_image'?imageChoices?.find(option=>option.correct)?.alt
          :textChoices?.find(option=>option.correct)?.texte
      const answer=activeAnswer ?? source.formes?.lignes?.reponse_modele
      return {
        ...child,
        prompt:source.enonce,
        image:source.image,
        answers:[answer??child.answers[0]??''],
        response:source.type_reponse==='lignes'?'short' as const:'choice' as const,
        options:choices,
        imageOptions:imageChoices?.map(option=>({id:option.id,image:option.image,alt:option.alt})),
      }
    }
    const prompt=edit.prompt??child.prompt
    const answer=edit.answer
    if(!answer || answer===rows[i].answer)return {...child,prompt}
    const existing=child.options?.find(c=>c.text.trim().toLowerCase()===answer.trim().toLowerCase())
    const options=child.options?.map(c=>
      (existing ? c===existing : c.text===child.answers[0]) ? {...c,text:answer} : c)
    return {...child,prompt,answers:[answer],options}
  })
  // Garder les trois formes et la bonne réponse, même pour une image sans légende.
  const readingEdits = Object.fromEntries(selected.flatMap(i => {
    const edit = edits?.[i]
    return edit?.tcf ? [[children[i].id, edit]] : []
  }))
  const reading={...q,readingEdits,unit:{...q.unit,questions}}
  const items=questions.map((child,i):MathItem=>({
    layout:'grammar',prompt:child.prompt,answer:child.answers[0],
    grammar:{...reading,readingPart:{kind:'question',questionId:child.id,number:i+1}},
  }))
  return [grammarReadingSupport(reading,1),...items]
}
