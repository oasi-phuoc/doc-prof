import type { PageConfig, WorksheetPage } from '@/math/types'
import { pageBlocks } from '@/math/page-model'
import { blockPointsTotal } from '@/tpm/test'
import { tcfSlotByTypeId, tcfTypeByTypeId } from './catalog'
import { tpfPlacementTask } from './tpf-placement'
import type { TcfCompetence } from './types'

export type TcfCompetencePoints = Record<TcfCompetence, number>
const empty = (): TcfCompetencePoints => ({ CE: 0, CO: 0, PE: 0, PO: 0 })

/** Additionne chaque item noté une fois, y compris après les sauts de page. */
export function withTcfInformationTotals(sheets: WorksheetPage[], defaultPoints = 1, customPages?: readonly PageConfig[]): WorksheetPage[] {
  const totals = new Map<string, TcfCompetencePoints>()
  const hasPlacement = sheets.some((sheet) => sheet.domain === 'tpf' && sheet.blocks.some((block) => tpfPlacementTask(block.exerciseType)))
  const counts = new Map<TcfCompetence, number>()
  for (const page of customPages ?? []) {
    for (const block of pageBlocks(page)) {
      const competence = (tcfSlotByTypeId[block.exerciseType] ?? tcfTypeByTypeId[block.exerciseType])?.competence
      if (competence) counts.set(competence, (counts.get(competence) ?? 0) + 1)
    }
  }
  for (const sheet of sheets) {
    if (sheet.domain !== 'tcf-csc' && sheet.domain !== 'tcf-cfr' && sheet.domain !== 'tcf-b1' && !(sheet.domain === 'tpf' && hasPlacement)) continue
    const points = totals.get(sheet.domain) ?? empty()
    totals.set(sheet.domain, points)
    for (const block of sheet.blocks) {
      const competence = (tcfSlotByTypeId[block.exerciseType] ?? tcfTypeByTypeId[block.exerciseType])?.competence
      if (!competence) continue
      points[competence] += blockPointsTotal(block.items, block.pointsPerQuestion ?? defaultPoints)
    }
  }
  return sheets.map((sheet) => {
    const points = totals.get(sheet.domain)
    if (!points || !sheet.items.some((item) => item.tcf?.kind === 'informations')) return sheet
    const rounded = Object.fromEntries(Object.entries(points).map(([key, value]) => [key, Math.round(value * 100) / 100])) as TcfCompetencePoints
    const blocks = sheet.blocks.map((block) => ({ ...block, items: block.items.map((item) =>
      item.tcf?.kind === 'informations' ? { ...item, tcf: { ...item.tcf,
        placement: sheet.domain === 'tpf' && hasPlacement,
        pointsByCompetence: rounded,
        customParts: customPages?.[0]?.domain === sheet.domain ? [...counts].map(([id, count]) => ({ id, count })) : undefined,
      } } : item,
    ) }))
    return { ...sheet, blocks, items: blocks.flatMap((block) => block.items) }
  })
}
