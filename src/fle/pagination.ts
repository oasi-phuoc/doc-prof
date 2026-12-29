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
  const activity = page && face && (face.part==='CE' || face.part==='CO' && (face.options.coMode==='document' || !face.options.coMode && face.unit!=='salutations') ||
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
  return {requested,min,take,questions}
}

// Les coupures portent sur la position dans la liste choisie, jamais sur
// l’identifiant dans la banque. Découper avant la mesure des débordements.
function splitComprehension(sheet:WorksheetPage):WorksheetPage[] {
  const block=sheet.blocks[0]
  const breaks=block?.tcfQuestionPageBreakBefore
  if (!breaks?.length || sheet.blocks.length!==1 || !isFleDomain(sheet.domain)) return [sheet]
  const item=block.items[0], page=item?.flePage
  if (!page) return [sheet]
  const {dossier,encounter}=page
  const skill=encounter?.skill
  const {questions}=series(block)
  const ids=questions?.ids ?? (skill==='CO'||skill==='CE' ? encounter?.selection[skill] : undefined)
  if (!ids) return [sheet]
  const cuts=[...new Set(breaks.filter(n=>Number.isInteger(n) && n>1 && n<=ids.length))].sort((a,b)=>a-b)
  if (!cuts.length) return [sheet]
  return [1,...cuts].map((first,i)=>{
    const start=first-1, slice=ids.slice(start,(cuts[i]??ids.length+1)-1)
    const flePage=dossier && questions
      ? {...page,dossier:{...dossier,options:{...dossier.options,questions:{...questions,ids:slice}}}}
      : encounter && skill ? {...page,encounter:{...encounter,selection:{...encounter.selection,[skill]:slice}}} : page
    const items=[{...item,flePage}]
    return {...sheet,isContinuation:i>0 || sheet.isContinuation,items,blocks:[{...block,items,fleQuestionStart:(block.fleQuestionStart??0)+start}]}
  })
}

// La configuration reste intacte. Seule la copie destinée à l’aperçu et au
// PDF est raccourcie. Les activités jumelées gardent chacune leur minimum.
export function fitFlePages(sheets:WorksheetPage[],measure?:FleMeasure) {
  sheets=sheets.flatMap(splitComprehension)
  if (!measure || typeof document==='undefined') return sheets
  const host=document.createElement('div')
  host.style.cssText='position:fixed;left:-10000px;top:0;visibility:hidden;pointer-events:none;contain:layout style'
  let index=0
  try {
    const result:WorksheetPage[]=[]
    for (let sheet of sheets) {
      if(isFleGuide(sheet)){result.push(sheet); continue}
      // Un document long reste un seul exercice. Reporter toutes les questions
      // qui dépassent sur la suite en conservant leur ordre et un seul QR.
      for (;;) {
        const number=index++
        const fitted=isFleDomain(sheet.domain) ? fitFleSheet(sheet,candidate=>{
          if (!host.isConnected) document.body.append(host)
          return measure(candidate,number,host)
        }) : sheet
        const block=sheet.blocks[0]
        const limit=fitted.blocks[0]?.fleQuestionLimit
        if(!limit || !limit.shown || sheet.blocks.length!==1 ||
          block.items[0]?.flePage?.dossier?.options.coMode!=='document'){
          result.push(fitted)
          break
        }
        const [first,rest]=splitComprehension({...sheet,blocks:[{...block,tcfQuestionPageBreakBefore:[limit.shown+1]}]})
        if(!rest){result.push(fitted);break}
        result.push(first)
        sheet=rest
      }
    }
    return result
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
