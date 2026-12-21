import { stepTitle } from './dossier/parcours'
import { catalogue } from './entrainement/catalogue'
import { progression } from './entrainement/progression'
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
  const groups = new Map<string,number>()
  const exercises = new Map<string,number>()
  let next = 1
  return sheets.map((sheet,i)=>{
    const face = sheet.items[0]?.flePage?.dossier
    if (!face || !['lexique','vocabulaire','grammaire'].includes(face.part) || sheet.domain==='fle-b1') return sheet
    const training = face.options.training
    const session = face.session
    const title = session && training
      ? training.sequence ? progression[session.stage]?.[0] : catalogue(training.subject)[session.stage]?.name
      : undefined
    const heading = title ?? stepTitle(face).replace(/ · \d+$/, '')
    const groupKey = [face.unit,heading].join('/')
    if (!groups.has(groupKey)) groups.set(groupKey,groups.size+1)
    const group = groups.get(groupKey)!
    const key = [sheet.configIndex ?? i, sheet.blocks[0]?.sourceBlockIndex,groupKey,session?.tasks.map(t=>t.id)].join('/')
    if (face.part!=='lexique' && !exercises.has(key)) {
      exercises.set(key,next)
      next += session?.tasks.length ?? 1
    }
    const exercise = exercises.get(key)
    return {...sheet,fleNumbering:{group,title:heading,exercise}}
  })
}
