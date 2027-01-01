import { extendedRelations, familyRelations, treeIndex } from './tree-families'
import { series, checkGap } from '../comprehension/practice'
import { createRng, shuffle } from '@/math/rng'
import type { Word, Options } from './parcours'

export const treeTitles = { names:'Retrouver les prénoms dans l’arbre', links:'Compléter les liens de famille' }
export type TreeReading = keyof typeof treeTitles

export function treeQuestions(unit:string,words:Word[],kind:TreeReading,index=0) {
  const build=unit==='a1-l02' ? familyRelations : unit==='parente' ? extendedRelations : undefined
  if (!build) return []
  const enabled=new Set(words.map(w=>w.word))
  return build(treeIndex(index))[kind].filter(r=>enabled.has(r.word))
}

export function treePractice(unit:string,words:Word[],options:Options) {
  const kind=options.treeReading!
  const index=treeIndex(options.familyIndex)
  const questions=treeQuestions(unit,words,kind,index)
  const seen=new Set<string>()
  const first:typeof questions=[],rest:typeof questions=[]
  for(const q of shuffle(createRng(options.draw??0),questions)){
    const key=kind==='names'?q.answer:q.word
    if(seen.has(key))rest.push(q)
    else first.push(q)
    seen.add(key)
  }
  return series(['arbre',unit,index,kind,options.draw??0,words.map(w=>w.word).join('|')].join('/'),
    first.concat(rest),Math.max(1,options.practiceQuantity??6),[kind==='names'?'Question':'Phrase avec …','Réponse'],
    r=>[r.prompt,r.answer],(r,[prompt,answer])=>({...r,prompt,answer}),1,kind==='links'?checkGap:undefined)
}
