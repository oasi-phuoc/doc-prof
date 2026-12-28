import type { PageConfig } from '@/math/types'
import type { FleActivity } from '../catalog'
import type { Step } from '../dossier/parcours'
import { identityCloze, identitySentences } from './identite-pratique'
import { identityQuestions, identityVerbs } from './expressions-identite'
import { situationBanks } from './banks'

// Le format 0 est la fiche courte. Elle se termine par deux tâches distinctes,
// une transformation et une production, en plus des questions à choix.
const defaults = [3,3,3,3,3,3,3,3,3,3,2,1,1,3,1,3,3,1]
const capacities = [5,7,7,7,7,4,5,7,5,7,4,4,4,5,3,5,7,5]
export type GrammarBatch = { offset:number, length:number, total:number }

export function grammarUnit(activity:FleActivity,unit:string) {
  return activity.kind==='b1' && activity.part==='point' ? activity.topic.slice(4)+'-'+(activity.index+1) : unit
}

export function grammarRange(unit:string,id:number,requested?:number) {
  if (unit==='identite' && [0,1,2,3,7,17].includes(id)) {
    const max = id===0 ? identityVerbs.length : id===17 ? identityCloze.length
      : id===2 || id===7 ? identitySentences.length : identityQuestions.length
    return {min:1,max,value:Math.max(1,Math.min(max,Math.round(requested || (id===0 || id===17 ? 8 : id===1 || id===3 ? max : 3))))}
  }
  const bank = situationBanks.get(unit)
  const initial = id===0 && unit.startsWith('b1-') ? 1 : defaults[id]
  const max = bank ? bank.cases.length-(id===0 ? 2 : 0) : initial
  const value = Math.max(1,Math.min(max,Math.round(requested || initial)))
  return {min:1,max,value}
}

export function grammarStart(id:number) {
  return 5 + defaults.slice(1,id).reduce((sum,n)=>sum+n,0)
}

// Le découpage intervient après la sélection des exercices. Les feuilles
// supplémentaires conservent le même onglet, le même tirage et le même corrigé.
export function grammarPages(step:Step,unit:string,requested?:number):Step[] {
  const identityDefault=unit==='identite'
  if (step.part!=='grammaire' || !requested && !identityDefault || step.session && step.session.tasks.length!==1) return [step]
  const id = step.session?.tasks[0].id ?? 0
  const total = grammarRange(unit,id,requested).value
  const pages:Step[] = []
  // Estimation hors navigateur. La prévisualisation mesure ensuite chaque série.
  const identityRows:Record<number,[number,number]> = {
    0:[8,11],1:[8,9],2:[11,17],3:[8,9],4:[6,9],5:[11,17],7:[7,10],12:[4,5],17:[14,21],
  }
  for (let offset=0;offset<total;) {
    const first = !id && !offset
    const limit = unit==='identite' && identityRows[id] ? identityRows[id][offset ? 1 : 0]
      : first ? (unit.startsWith('b1-') ? 1 : 3) : capacities[id]
    const length = Math.min(limit,total-offset)
    pages.push({...step,grammarBatch:{offset,length,total}})
    offset += length
  }
  return pages
}

// Quand les quantités changent, distribuer une même permutation entre les
// exercices générés ensemble. Épuiser la banque avant de réutiliser un cas.
export function distributeGrammar(pages:PageConfig[]) {
  const groups = new Map<number,number[]>()
  pages.forEach((page,i)=>{
    const d=page.fleDossier
    if (!d?.grammarRevision || d.part!=='grammaire' || d.draw==null || page.domain==='fle-b1') return
    const group=groups.get(d.draw) ?? []
    group.push(i)
    groups.set(d.draw,group)
  })
  let result=pages
  for (const indexes of groups.values()) {
    const settings=(i:number)=>pages[i].fleDossier!
    const format=(i:number)=>settings(i).training?.ids?.[0] ?? 0
    if (!indexes.some(i=>settings(i).training?.quantity || settings(i).practiceQuantity)) continue
    const compact=indexes.find(i=>!format(i))
    let cursor=compact===undefined ? 0 : Math.max(3,settings(compact).practiceQuantity ?? 3)+2
    for (const index of indexes.sort((a,b)=>format(a)-format(b))) {
      const d=settings(index)
      const id=format(index)
      if (!id) continue
      if (result===pages) result=pages.slice()
      result[index]={...pages[index],fleDossier:{...d,grammarOffset:cursor}}
      cursor+=d.training?.quantity || defaults[id]
    }
  }
  return result
}
