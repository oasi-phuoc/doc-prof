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
