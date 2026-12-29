import { tcfExerciseById } from '@/tcf/loader'
import { tcfAudioEntries } from '@/tcf/audio-bank'
import { tcfAudioSrc } from '@/tcf/media'
import { createRng, shuffle } from '@/math/rng'
import { fromTcf, type Pool } from '../comprehension/questions'
import { recording } from './media'

// Une piste et toutes ses questions forment une seule unité, même sur plusieurs pages.
export function documentPool(unit:string,index?:number,draw=0):Pool {
  const doc=recording(unit,index)
  const source=tcfExerciseById(doc.id)
  const entry=source && tcfAudioEntries([source]).find(row=>(tcfAudioSrc(row.audio)||row.audio)===doc.src)
  if (!entry?.questionPool) throw new Error('Document oral introuvable · '+doc.id)
  const rng=createRng(draw+doc.code)
  const questions=entry.questionPool.filter(q=>q.type_reponse==='qcm_texte')
    .filter((q,i,all)=>all.findIndex(other=>other.enonce===q.enonce)===i)
    .map(q=>fromTcf({...q,choix:shuffle(rng,q.choix)}))
  return {key:'document.'+doc.code,questions,defaults:questions.map((_,i)=>i)}
}
