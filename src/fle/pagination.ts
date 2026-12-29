import type { MathItem, WorksheetBlock, WorksheetPage } from '@/math/types'
import { isFleDomain } from './domains'
import { isFleGuide } from './folio'
import { fleActivity } from './catalog'
import { dossierPool } from './comprehension/dossier'
import { picked } from './comprehension/questions'
import { minimumQuestions } from './entrainement/plan'

export type FleMeasure = (sheet:WorksheetPage, index:number, host:HTMLElement) => boolean

function questionCount(item:MathItem) {
  if (item.tcf?.kind==='audio_cadre') return item.tcf.questions.length
  if (item.tcf?.kind==='support') return 0
  const part=item.grammar?.readingPart ?? item.grammar?.scenarioPart
  return part && part.kind!=='question' ? 0 : 1
}

// Garder le support et la numérotation. Une piste peut contenir plusieurs
// questions et la coupure peut se trouver à l’intérieur de cette piste.
function firstItems(items:MathItem[], n:number) {
  const kept:MathItem[]=[]
  for (const item of items) {
    if (!n) break
    const size=questionCount(item)
    if (item.tcf?.kind==='audio_cadre' && n<size) {
      const questions=item.tcf.questions.slice(0,n)
      kept.push({...item,tcf:{...item.tcf,questions},
        answer:questions.map(q=>q.answer).filter(Boolean).join(' · '),
        points:questions.reduce((sum,q)=>sum+(q.points ?? 1),0)})
      break
    }
    kept.push(item)
    n-=size
  }
  return kept
}

function series(block:WorksheetBlock) {
  const item=block.items[0], page=item?.flePage, face=page?.dossier
  const batch=face?.vocabularyBatch ?? face?.grammarBatch
  const id=face?.session?.tasks[0]?.id
  const min=face?.vocabularyBatch && id!==undefined
    ? face.options.training?.sequence ? ([7,9].includes(id)?2:1) : minimumQuestions(id)
    : face?.options.greeting==='relier' ? 2 : 1
  const encounter=page?.encounter
  const skill=encounter?.skill
  const oralOrWritten=skill==='CE' || skill==='CO' ? encounter?.selection[skill]?.length : undefined
  const activity = page && face && (face.part==='CE' || face.part==='CO' && face.unit!=='salutations' ||
    face.options.greeting==='conversation') ? fleActivity(page.typeId) : undefined
  const pool=activity && face ? dossierPool(activity.lesson,face) : undefined
  const questions=pool ? {key:pool.key,ids:picked(pool,face?.options.questions),
    edits:pool.key===face?.options.questions?.key ? face.options.questions.edits : undefined} : undefined
  const requested=batch?.total ?? questions?.ids.length ??
    (face?.options.greeting ? face.options.practiceQuantity : undefined) ??
    oralOrWritten ?? encounter?.selection.rows?.length ??
    (!page && block.items.some(i=>i.grammar || i.tcf) ? block.items.reduce((sum,i)=>sum+questionCount(i),0) : 0)
  function take(shown:number):WorksheetBlock {
    if (shown===requested) return block
    let items:MathItem[]
    if (page && face) {
      const dossier=face.vocabularyBatch ? {...face,vocabularyBatch:{...face.vocabularyBatch,length:shown}}
        : face.grammarBatch ? {...face,grammarBatch:{...face.grammarBatch,length:shown}}
        : questions ? {...face,options:{...face.options,questions:{...questions,ids:questions.ids.slice(0,shown)}}}
        : {...face,options:{...face.options,practiceQuantity:shown}}
      items=[{...item,flePage:{...page,dossier}}]
    } else if (page && encounter) {
      const key=skill==='CE' || skill==='CO' ? skill : 'rows'
      const selection={...encounter.selection,[key]:encounter.selection[key]?.slice(0,shown)}
      items=[{...item,flePage:{...page,encounter:{...encounter,selection}}}]
    } else items=firstItems(block.items,shown)
    return {...block,items,fleQuestionLimit:{shown,requested}}
  }
  return {requested,min,take}
}

// La configuration reste intacte. Seule la copie destinée à l’aperçu et au
// PDF est raccourcie. Les activités jumelées gardent chacune leur minimum.
export function fitFlePages(sheets:WorksheetPage[],measure?:FleMeasure) {
  if (!measure || typeof document==='undefined') return sheets
  const host=document.createElement('div')
  host.style.cssText='position:fixed;left:-10000px;top:0;visibility:hidden;pointer-events:none;contain:layout style'
  let index=0
  try {
    return sheets.map(sheet=>{
      if (isFleGuide(sheet)) return sheet
      const number=index++
      if (!isFleDomain(sheet.domain)) return sheet
      return fitFleSheet(sheet,candidate=>{
        if (!host.isConnected) document.body.append(host)
        return measure(candidate,number,host)
      })
    })
  } finally {
    host.remove()
  }
}

export function fitFleSheet(sheet:WorksheetPage,fits:(candidate:WorksheetPage)=>boolean) {
  const parts=sheet.blocks.map(series)
  if (!parts.some(p=>p.requested>p.min)) return sheet
  if (fits(sheet)) return sheet
  const sizes=parts.map(p=>p.requested)
  function reduced() {
    const blocks=parts.map((part,i)=>part.take(sizes[i]))
    return {...sheet,blocks,items:blocks.flatMap(block=>block.items)}
  }
  for (let i=parts.length-1;i>=0;i--) {
    const {min,requested}=parts[i]
    if (requested<=min) continue
    sizes[i]=min
    if (i && !fits(reduced())) continue
    let low=min,high=requested-1
    while (low<high) {
      sizes[i]=Math.ceil((low+high)/2)
      if (fits(reduced())) low=sizes[i]
      else high=sizes[i]-1
    }
    sizes[i]=low
    break
  }
  return reduced()
}
