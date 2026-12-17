import { POWER_OPERATIONS } from '@/math/power-templates'
import { ROOT_OPERATIONS } from '@/math/root-practice'
import type { MathItem } from '@/math/types'
import type { WorksheetPractice } from '@/math/worksheet-practice'

export function hasPowerDraft(question: WorksheetPractice['powerQuestion']) {
  if (!question) return false
  const [expression, response] = question.lines[0] ?? []
  return typeof expression === 'string' && Boolean(response) && typeof response !== 'string' &&
    (question.template.startsWith(POWER_OPERATIONS + '-') || question.template.startsWith(ROOT_OPERATIONS + '-'))
}

// Une carte qui encadre toute la question utilise le numéro habituel.
// Ces activités ont en plus un cadre de réponse distinct où le placer.
export function hasSeparateAnswerFrame(item: MathItem, draft: boolean): boolean {
  if (item.layout === 'geo') {
    if (item.geoDualPads) return true
    return draft && !item.propertyLines && !item.geoNameCard && !(item.figure && item.figureAppearance)
  }
  if (draft && item.cscTask?.kind !== 'problem' || item.rulerSegment?.unit) return true
  if (item.counting?.kind === 'place') return item.counting.writingVariant === 'ecrire'
  const workshop = item.numberWorkshop
  if (workshop?.kind === 'group') return Boolean(workshop.frogs || workshop.riddle)
  if (workshop?.kind === 'collection' || workshop?.kind === 'base-ten' || workshop?.kind === 'throws') return true
  const pythagoras = item.worksheetPractice?.pythagoras?.kind
  return pythagoras === 'length' || pythagoras === 'grid' || pythagoras === 'check' || pythagoras === 'context' ||
    hasPowerDraft(item.worksheetPractice?.powerQuestion)
}
