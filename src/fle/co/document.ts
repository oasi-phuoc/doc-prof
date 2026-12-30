import { tcfExerciseById } from '@/tcf/loader'
import { tcfAudioEntries } from '@/tcf/audio-bank'
import { tcfAudioSrc } from '@/tcf/media'
import { createRng, shuffle } from '@/math/rng'
import { fromTcf, question, type Pool } from '../comprehension/questions'
import { recording } from './media'
import { scripts } from './banque'
import { portraitChoices } from './portrait'
import { householdChoices } from './maison'
import { timeChoices } from './temps'

const recordedScripts=new Map(Object.values(scripts).flat().filter(s=>s.src).map(s=>[s.src,s]))

// Une piste et toutes ses questions forment une seule unité, même sur plusieurs pages.
export function documentPool(unit:string,index?:number,draw=0):Pool {
  const doc=recording(unit,index)
  const rng=createRng(draw+doc.code)
  const key='document.'+doc.code
  const script=recordedScripts.get(doc.src)
  if (script) {
    const questions=script.questions.map(row=>{
      // Les manuscrits à réponse ouverte sont imprimés avec une ligne et
      // leur corrigé d’origine. Ne pas inventer de choix à partir du texte.
      if(script.openQuestions && row.length===2) return {prompt:row[0],answer:row[1],initial:'lignes' as const,choices:[]}
      const base=question(row,script.texte,'qcm_texte')
      const q={...base,choices:shuffle(rng,base.choices)}
      return householdChoices(unit,timeChoices(portraitChoices(q)))
    })
    return {key,questions,defaults:questions.map((_,i)=>i)}
  }
  const source=tcfExerciseById(doc.id)
  const entry=source && tcfAudioEntries([source]).find(row=>(tcfAudioSrc(row.audio)||row.audio)===doc.src)
  if (!entry?.questionPool) throw new Error('Document oral introuvable · '+doc.id)
  const questions=entry.questionPool.filter(q=>q.type_reponse==='qcm_texte')
    .filter((q,i,all)=>all.findIndex(other=>other.enonce===q.enonce)===i)
    .map(q=>fromTcf({...q,choix:shuffle(rng,q.choix)}))
  return {key,questions,defaults:questions.map((_,i)=>i)}
}
