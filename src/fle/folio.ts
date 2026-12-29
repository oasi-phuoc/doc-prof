import { stepTitle } from './dossier/parcours'
import type { WorksheetPage } from '@/math/types'
import { fleActivity } from './catalog'
import { greetingExercise, greetingTopic } from './salutations'

export function isFleGuide(page?:WorksheetPage) {
  const face = page?.items[0]?.flePage
  if (!face) return false
  if (face.dossier) return face.dossier.part === 'guide'
  const activity = fleActivity(face.typeId)
  return activity?.kind === 'b1' && activity.part === 'guide'
}

// Compter les pages élève pour le pied de page et les marges en vis-à-vis.
export function studentFolios(sheets:ReadonlyArray<ReadonlyArray<WorksheetPage | undefined>>) {
  let count = 0
  const offsets = sheets.map(pages=>{
    if (pages.some(isFleGuide) && pages.every(p=>!p || isFleGuide(p))) count++
    return count
  })
  return {count, offsets}
}

// Numéroter chaque activité, y compris sur les feuilles à deux exercices.
export function numberFleActivities(sheets:WorksheetPage[]) {
  const next = {vocabulaire:1, grammaire:1}
  const exercises = new Map<string,number>()
  return sheets.map((sheet,i)=>{
    const page = sheet.items[0]?.flePage
    if (!page) {
      // Les compléments de Salutations viennent de la banque de grammaire.
      // Conserver les titres personnalisés et les feuilles de suite sans titre.
      if (sheet.domain !== 'fle-a1' || sheet.topic !== greetingTopic) return sheet
      const blocks = sheet.blocks.map(block=>{
        const supplement = greetingExercise(block.exerciseType)
        if (!supplement || block.title !== 'Exercice '+block.exerciseIndex) return block
        const [category,label] = supplement
        if (category !== 'Vocabulaire' && category !== 'Grammaire') return {...block,title:label}
        const part = category === 'Vocabulaire' ? 'vocabulaire' : 'grammaire'
        const exerciseIndex = next[part]++
        return {...block,exerciseIndex,title:'Exercice '+exerciseIndex}
      })
      return {...sheet,blocks}
    }
    const face = page.dossier
    if (sheet.domain==='fle-a1' && face?.part==='PO' && !face.cardSide && !face.options.fide) {
      return {...sheet,fleNumbering:{title:'Production orale · Type '+(face.options.poMode==='scenes' ? 2 : 1)}}
    }
    if(face?.part==='CO' && face.options.coMode){
      const type=face.options.coMode==='document' ? 1 : 2
      return {...sheet,fleNumbering:{title:'Compréhension orale · Type '+type}}
    }
    const activity = fleActivity(page.typeId)
    const greeting = !face && activity?.kind==='page' ? activity.greeting : undefined
    const b1 = activity?.kind==='b1' ? activity.part : undefined
    if (b1==='words' || greeting==='lexique') return {...sheet,fleNumbering:{title:'Vocabulaire'}}
    if (face?.options.greeting==='politesse' || greeting==='politesse') return {...sheet,fleNumbering:{title:'Théorie · La politesse'}}
    if (face?.options.greeting==='sujets' || greeting==='sujets') return {...sheet,fleNumbering:{title:'Théorie · Les pronoms sujets'}}
    if (face?.notion || face?.options.origin==='theorie') return {...sheet,fleNumbering:{title:'Théorie · '+stepTitle(face)}}
    if (b1==='point' || face?.part==='theorie') return {...sheet,fleNumbering:{title:'Notion de grammaire'}}
    if (face?.part==='lexique') return {...sheet,fleNumbering:{title:stepTitle({...face,count:1})}}
    const part = b1==='practice' ? 'vocabulaire' : greeting ? 'grammaire' : face?.part
    if (part!=='vocabulaire' && part!=='grammaire') return sheet

    // Chaque consigne a son numéro, même sur une feuille à deux exercices.
    // Le lot de mots change sur les feuilles de suite, pas la consigne.
    const numbers = sheet.blocks.flatMap(block=>{
      const dossier=block.items[0]?.flePage?.dossier
      const ids = dossier?.session?.tasks.map(task=>task.id) ?? [dossier?.practice ?? 'standard']
      return ids.map(id=>{
        const key = [part,sheet.configIndex ?? i,block.sourceBlockIndex,id].join('/')
        if (!exercises.has(key)) exercises.set(key,next[part]++)
        return exercises.get(key)!
      })
    })
    return {...sheet,fleNumbering:{title:'Exercice '+numbers[0], exercises:numbers}}
  })
}
