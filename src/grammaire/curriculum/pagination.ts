import { fleGrammarCuts } from '@/fle/pagination'
import { isFleDomain, isSchoolGrammar } from '@/fle/domains'
import type { MathItem, WorksheetBlock, WorksheetPage } from '@/math/types'
import { headingForSlice } from '@/math/page-break-heading'
import { grammarReadingSupport, grammarScenarioSupport } from './items'

/** Stable keys cover simple questions, open tasks and document/dialogue children. */
export function grammarPageBreakQuestionId(item: MathItem): string | undefined {
  const q=item.grammar
  if (!q) return undefined
  const part=q.readingPart??q.scenarioPart
  return part ? part.kind==='question'?part.questionId:undefined : q.id
}

function repeatedSupport(block: WorksheetBlock, start: number): MathItem[] {
  const next=block.items[start]?.grammar,part=next?.readingPart??next?.scenarioPart
  if (!next||part?.kind!=='question') return []
  const support=block.items.slice(0,start).reverse().find(item=>{
    const q=item.grammar,p=q?.readingPart??q?.scenarioPart
    return q?.id===next.id&&p?.kind==='support'
  })?.grammar
  if (support?.readingPart?.kind==='support') return [grammarReadingSupport(support,support.readingPart.documentNumber,true)]
  if (support?.scenarioPart?.kind==='support') return [grammarScenarioSupport(support,support.scenarioPart.scenarioNumber,true)]
  return []
}

/** Les fiches de grammaire FLE réservent la place du corrigé. Les autres gardent les seuls sauts manuels. */
export function splitGradedGrammarPages(page: WorksheetPage): WorksheetPage[] | null {
  if (page.domain!=='grammaire' && !isFleDomain(page.domain) &&
      !(page.domain === 'soutien-fr' && page.blocks.some(b => isSchoolGrammar(b.exerciseType)))) return null
  const fle = isFleDomain(page.domain)
  const groups: WorksheetBlock[][]=[]
  let current: WorksheetBlock[]=[]
  for (const [blockIndex,block] of page.blocks.entries()) {
    const isExercise=block.exerciseType.startsWith('gram-ex-') || isFleDomain(page.domain)
    if (fle && current.length) { groups.push(current); current=[] }
    const manual=isExercise?block.items.flatMap((item,index)=>{
      const id=grammarPageBreakQuestionId(item)
      const selected=id&&block.grammarPageBreakAfterQuestionIds?.includes(id)
      return selected?[index+1]:[]
    }):[]
    const cuts = fle ? fleGrammarCuts(block, manual, page.domain === 'fle-b1') : manual
    let start=0
    for (const end of [...new Set([...cuts,block.items.length])]) {
      if (end<=start) continue
      const support = repeatedSupport(block, start)
      const items = [...support, ...block.items.slice(start, end)]
      // Les formats de réponse FLE sont indexés sur la fiche d’origine.
      const itemOffset = (block.itemOffset ?? 0) + start - (fle ? support.length : 0)
      current.push({...block,...headingForSlice(block,start,block.items),sourceBlockIndex:block.sourceBlockIndex??blockIndex,
        itemOffset,items})
      if (cuts.includes(end)) {groups.push(current);current=[]}
      start=end
    }
  }
  if (current.length) groups.push(current)
  if (groups.length<=1) return null
  return groups.map((blocks,index)=>({...page,blocks,items:blocks.flatMap(b=>b.items),
    isContinuation:Boolean(page.isContinuation)||index>0}))
}
