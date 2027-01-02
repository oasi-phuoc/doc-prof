import { parcoursA2 } from './a2/parcours'
import { prepositionFormat } from './a1/prepositions/formats'
import { etape, quantites } from './a1/parcours'
import type { PageConfig } from '@/math/types'
import type { FleActivity } from '../catalog'
import type { Step } from '../dossier/parcours'
import { identityCloze, identityForms, identitySentences } from './identite-pratique'
import { identityQuestions, identityVerbs } from './expressions-identite'
import { situationBank } from './banks'

// Le format 0 est la fiche courte. Elle se termine par deux tâches distinctes,
// une transformation et une production, en plus des questions à choix.
const defaults = [3,3,3,3,3,3,7,3,3,3,2,1,1,3,1,3,3,1]
// Sur les fiches B1, la transformation et le réemploi peuvent tenir ensemble
// sur une feuille distincte. Ils gardent les positions du tirage d’origine.
export type GrammarBatch = { offset:number, length:number, total:number, followup?:'separate'|'only' }

export function grammarUnit(activity:FleActivity|undefined,unit:string) {
  return activity?.kind==='b1' && activity.part==='point' ? activity.topic.slice(4)+'-'+(activity.index+1) : unit
}

export function grammarRange(unit:string,id:number,requested?:number,bank=situationBank(unit)) {
  const activity=etape(unit,id) ?? parcoursA2[unit]?.[id]
  if (activity) {
    const [,,initial,max]=activity
    const min=prepositionFormat(unit,id)==='relier'?2:1
    return {min,max,value:Math.max(min,Math.min(max,Math.round(requested || initial)))}
  }
  if (unit==='identite' && [0,1,2,3,4,7,17].includes(id)) {
    const max = id===0 ? identityVerbs.length : id===4 ? identityForms.length : id===17 ? identityCloze.length
      : id===2 || id===7 ? identitySentences.length : identityQuestions.length
    const initial=id===2 ? 10 : id===7 ? 7 : id===1 || id===3 ? max : 8
    return {min:1,max,value:Math.max(1,Math.min(max,Math.round(requested || initial)))}
  }
  const initial = id===0 && unit.startsWith('b1-') ? 1 : defaults[id]
  const max = bank ? bank.cases.length-(id===0 ? 2 : 0) : initial
  const value = Math.max(1,Math.min(max,Math.round(requested || initial)))
  return {min:1,max,value}
}

export function grammarStart(id:number) {
  return 5 + defaults.slice(1,id).reduce((sum,n)=>sum+n,0)
}

// Une série par exercice. La mesure de la feuille peut limiter son affichage
// sans changer le tirage, le corrigé ou la quantité demandée.
export function grammarPages(step:Step,unit:string,requested?:number):Step[] {
  if (step.grammarBatch || step.part!=='grammaire' || step.session && step.session.tasks.length!==1) return [step]
  const id = step.session?.tasks[0].id ?? 0
  const total = grammarRange(unit,id,requested).value
  return [{...step,grammarBatch:{offset:0,length:total,total}}]
}

// Quand les quantités changent, distribuer une même permutation entre les
// exercices générés ensemble. Épuiser la banque avant de réutiliser un cas.
export function distributeGrammar(pages:PageConfig[]) {
  const groups = new Map<string,number[]>()
  pages.forEach((page,i)=>{
    const d=page.fleDossier
    if (!d?.grammarRevision || d.part!=='grammaire' || d.draw==null || page.domain==='fle-b1') return
    const key=d.draw+'/'+(d.grammarNotion ?? '')
    const group=groups.get(key) ?? []
    group.push(i)
    groups.set(key,group)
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
      cursor+=d.training?.quantity || defaults[id] || quantites.get(id) || 0
    }
  }
  return result
}
