import { prepositionFormat } from './grammaire/a1/prepositions/formats'
import { vocabularyLayout } from './entrainement/blocs'
import type { MathItem, WorksheetBlock, WorksheetPage } from '@/math/types'
import { isFleDomain } from './domains'
import { isFleGuide } from './folio'
import { fleActivity } from './catalog'
import { dossierPool } from './comprehension/dossier'
import { picked } from './comprehension/questions'
import { greetingRange } from './salutations-bank'
import { lessonB1 } from './b1/programme'
import { vocabulary, wordsPerPage } from './dossier/parcours'
import { paired as pairedAgreement } from './grammaire/accords-a1'
import { workshopFor } from './grammaire/b1/WorkshopPage'
import { grammarPages, type GrammarBatch } from './grammaire/questions'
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
function itemRange(items:MathItem[], start:number, n:number) {
  const kept:MathItem[]=[]
  for (const item of items) {
    if (!n) break
    const size=questionCount(item)
    if (!size) { kept.push(item); continue }
    if (start>=size) { start-=size; continue }
    if (item.tcf?.kind==='audio_cadre' && (start || n<size)) {
      const questions=item.tcf.questions.slice(start,start+n)
      kept.push({...item,tcf:{...item.tcf,questions},
        answer:questions.map(q=>q.answer).filter(Boolean).join(' · '),
        points:questions.reduce((sum,q)=>sum+(q.points ?? 1),0)})
      n-=questions.length
      start=0
      continue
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
  const min=face && id!==undefined && prepositionFormat(face.unit,id)==='relier'?2:face?.vocabularyBatch && id!==undefined
    ? face.options.training?.sequence ? ([7,9,53].includes(id)?2:1) : minimumQuestions(id)
    : face?.options.greeting==='relier' || face?.options.possessive==='relier' || face?.options.familyMode==='relier' || face?.options.pronoun==='relier' ? 2 : 1
  const encounter=page?.encounter
  const skill=encounter?.skill
  const oralOrWritten=skill==='CE' || skill==='CO' ? encounter?.selection[skill]?.length : undefined
  const activity = page && face && (face.part==='CE' || face.part==='CO' && (face.options.coMode==='document' || !face.options.coMode && face.unit!=='salutations') ||
    face.options.greeting==='conversation') ? fleActivity(page.typeId) : undefined
  const pool=activity && face ? dossierPool(activity.lesson,face) : undefined
  const questions=pool ? {key:pool.key,ids:picked(pool,face?.options.questions),
    edits:pool.key===face?.options.questions?.key ? face.options.questions.edits : undefined} : undefined
  const greeting=face?.options.greeting && greetingRange(face.options.greeting,face.options.practiceQuantity)
  const legacy=page && !batch && (!face || face.part==='vocabulaire' && !face.session && !face.application)
    ? fleActivity(page.typeId) : undefined
  let practiceCount:number|undefined
  if (legacy?.kind==='b1' && legacy.part==='practice') {
    const lesson=lessonB1(legacy.topic)!
    practiceCount=lesson.words.length+lesson.expressions.length
  } else if (legacy && legacy.lesson!=='B1' && face) {
    const words=face.options.words?.length ?? vocabulary(legacy.lesson,face.unit).length
    if (face.practice && (face.adapted || face.options.draw && legacy.lesson.level!=='A2')) practiceCount=Math.min(words,5)
    if (!face.practice) practiceCount=Math.max(0,Math.min(wordsPerPage,words-face.index*wordsPerPage))
  }
  // Le dernier bloc B1 regroupe transformation, justification et production.
  // Le mesurer comme une unité de plus évite de réduire les caractères si la
  // dernière question guidée et ce groupe ne tiennent plus sur la même page.
  const followup=face?.grammarBatch && !batch?.followup && face.options.grammarRevision &&
    batch && batch.offset+batch.length===batch.total && workshopFor(face.unit,face.options.grammarRevision)
  const requested=questions?.ids.length ?? greeting?.value ?? (followup ? batch.length+1 : batch?.length) ?? practiceCount ??
    oralOrWritten ?? encounter?.selection.rows?.length ??
    (!page && block.items.some(i=>i.grammar || i.tcf) ? block.items.reduce((sum,i)=>sum+questionCount(i),0) : 0)
  function take(start:number,length:number):WorksheetBlock {
    if (!start && length===requested) return block
    let items:MathItem[]
    const end=start+length
    const range:GrammarBatch={offset:(batch?.offset??0)+start,length,total:batch?.total??requested}
    if (followup && batch) {
      if (end<=batch.length) range.followup='separate'
      else {
        range.length--
        if (!range.length) range.followup='only'
      }
    }
    if (page && !face && practiceCount) return {...block,flePracticeRange:range,fleQuestionStart:start}
    if (page && face) {
      const dossier=questions ? {...face,options:{...face.options,questions:{...questions,ids:questions.ids.slice(start,end)}}}
        : face.vocabularyBatch || practiceCount ? {...face,vocabularyBatch:range} : {...face,grammarBatch:range}
      items=[{...item,flePage:{...page,dossier}}]
    } else if (page && encounter) {
      const key=skill==='CE' || skill==='CO' ? skill : 'rows'
      const selection={...encounter.selection,[key]:encounter.selection[key]?.slice(start,end)}
      items=[{...item,flePage:{...page,encounter:{...encounter,selection}}}]
    } else items=itemRange(block.items,start,length)
    return {...block,items,fleQuestionStart:(block.fleQuestionStart??0)+start,
      itemOffset:page ? block.itemOffset : (block.itemOffset??0)+start}
  }
  const support=!!questions || !!oralOrWritten || face?.options.greeting==='observer' ||
    (face?.part==='grammaire' && !face.options.context && !!batch && !!page && fleActivity(page.typeId)?.kind==='b1')
  return {requested,min,take,questions,support}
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

// Mesurer la même tranche pour la fiche et son corrigé. Les coupures
// manuelles délimitent les séries avant la pagination automatique.
export function fitFlePages(sheets:WorksheetPage[],measure?:FleMeasure) {
  sheets=sheets.flatMap(splitComprehension)
  if (!measure || typeof document==='undefined') return sheets
  const host=document.createElement('div')
  host.style.cssText='position:fixed;left:-10000px;top:0;visibility:hidden;pointer-events:none;contain:layout style'
  let index=0
  try {
    return sheets.flatMap(sheet=>{
      if (isFleGuide(sheet)) return [sheet]
      const pages=isFleDomain(sheet.domain) ? fitFleSheet(sheet,(candidate,offset)=>{
        if (!host.isConnected) document.body.append(host)
        return measure(candidate,index+offset,host)
      }) : [sheet]
      index+=pages.length
      return pages
    })
  } finally {
    host.remove()
  }
}

type Fits=(candidate:WorksheetPage,offset:number)=>boolean

// Une séance peut regrouper deux exercices dans un seul bloc. Ne les séparer
// que si la fiche ou son corrigé déborde. Garder le tirage et les positions
// du document source pour l’édition et pour les fiches déjà enregistrées.
function groupedTraining(block:WorksheetBlock) {
  const face=block.items[0]?.flePage?.dossier
  return block.items.length===1 && (face?.part==='grammaire' || face?.part==='vocabulaire') &&
    face.session && face.session.tasks.length>1 && !face.grammarBatch && !face.vocabularyBatch
}

function splitTraining(block:WorksheetBlock):WorksheetBlock[] {
  if (!groupedTraining(block)) return [block]
  const item=block.items[0], page=item.flePage!, face=page.dossier!, session=face.session!
  return session.tasks.map(task=>{
    const step={...face,session:{...session,tasks:[task]}}
    const dossier=step.part==='grammaire' && face.options.grammarRevision
      ? {...step,grammarBatch:grammarPages(step,face.unit,face.options.training?.quantity)[0].grammarBatch}
      : step
    return {...block,items:[{...item,flePage:{...page,dossier}}]}
  })
}

export function fitFleSheet(sheet:WorksheetPage,fits:Fits):WorksheetPage[] {
  const parts=sheet.blocks.map(series)
  const grouped=sheet.blocks.some(groupedTraining)
  if ((!parts.some(p=>p.requested) && !grouped) || fits(sheet,0)) return [sheet]
  // Essayer d’abord de garder les deux consignes et toutes les réponses ensemble.
  // Seule la copie destinée au rendu change. Les réglages manuels restent prioritaires.
  const paired=sheet.blocks.length===2 && vocabularyLayout(sheet.blocks)
  const face=sheet.items[0]?.flePage?.dossier
  const accord=face?.accordA1 ?? face?.options.accordA1
  if ((paired || grouped || accord && pairedAgreement(accord)) && sheet.blocks.some(b=>b.questionPaddingPx==null)) {
    for (const questionPaddingPx of [20,15,10]) {
      const blocks=sheet.blocks.map(b=>b.questionPaddingPx==null ? {...b,questionPaddingPx} : b)
      const compact={...sheet,blocks}
      if (fits(compact,0)) return [compact]
    }
  }
  const pages:WorksheetPage[]=[]
  const blocks=sheet.blocks.flatMap(splitTraining)
  // Si deux exercices ne tiennent plus ensemble, chacun garde son numéro
  // et son bloc source pour les commandes d’édition et de rafraîchissement.
  if (blocks.length>1) {
    blocks.forEach((block,i)=>{
      const number=sheet.fleNumbering?.exercises?.[i]
      const single={...sheet,isContinuation:i>0 || sheet.isContinuation,blocks:[block],items:block.items,
        fleNumbering:number ? {title:'Exercice '+number,exercises:[number]} : sheet.fleNumbering}
      pages.push(...fitFleSheet(single,(p,n)=>fits(p,pages.length+n)))
    })
    return pages
  }
  const {requested,min,take,support}=parts[0]
  let start=0
  function page(length:number):WorksheetPage {
    const range=take(start,length)
    const block=!start && pages.length ? {...range,fleSupport:'after' as const} : range
    return {...sheet,isContinuation:pages.length>0 || sheet.isContinuation,blocks:[block],items:block.items}
  }
  while (start<requested) {
    const remaining=requested-start
    if (pages.length && fits(page(remaining),pages.length)) {
      pages.push(page(remaining))
      break
    }
    // Rechercher la plus grande tranche complète. Les exercices à relier
    // doivent encore avoir deux propositions sur leur dernière feuille.
    let low=1, high=remaining-1
    while (low<high) {
      const mid=Math.ceil((low+high)/2)
      if (fits(page(mid),pages.length)) low=mid
      else high=mid-1
    }
    // Si le document et la première question ne tiennent pas ensemble,
    // garder le support seul, sans perdre la première question ni le QR.
    if (support && !pages.length && !sheet.blocks[0].fleQuestionStart && low===1 &&
        (remaining===1 || !fits(page(1),0))) {
      pages.push({...sheet,blocks:[{...sheet.blocks[0],fleSupport:'only'}]})
      continue
    }
    if (remaining-low<min && remaining>=2*min) low=remaining-min
    pages.push(page(low))
    start+=low
  }
  return pages
}
