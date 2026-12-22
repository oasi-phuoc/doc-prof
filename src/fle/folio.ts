import { stepTitle } from './dossier/parcours'
import type { WorksheetPage } from '@/math/types'
import { fleActivity } from './catalog'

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

// Compter après découpage pour suivre les déplacements et les suppressions.
// Un même exercice peut occuper plusieurs feuilles du même onglet.
export function numberFleActivities(sheets:WorksheetPage[]) {
  const next = {vocabulaire:1, grammaire:1}
  const exercises = new Map<string,number>()
  return sheets.map((sheet,i)=>{
    const page = sheet.items[0]?.flePage
    if (!page) return sheet
    const face = page.dossier
    const activity = sheet.domain==='fle-b1' && fleActivity(page.typeId)
    const b1 = activity && activity.kind==='b1' ? activity.part : undefined
    if (b1==='words') return {...sheet,fleNumbering:{title:'Vocabulaire'}}
    if (b1==='point' || face?.part==='theorie') return {...sheet,fleNumbering:{title:'Notion de grammaire'}}
    if (face?.part==='lexique') return {...sheet,fleNumbering:{title:stepTitle({...face,count:1})}}
    const part = b1==='practice' ? 'vocabulaire' : face?.part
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
