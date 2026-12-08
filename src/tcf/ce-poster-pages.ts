import type { MathItem, WorksheetBlock, WorksheetPage } from '@/math/types'
import { headingForSlice } from '@/math/page-break-heading'
import { ceArtFor } from './ce-art'
import { TCF_CE_DEFAULT_QUESTIONS, TCF_CFR_CE_DEFAULT_QUESTIONS, TCF_CSC_CE_DEFAULT_QUESTIONS } from './ce-questions'
import { isAssociationAnnonce } from './association-documents'
import { cfrMatchingFor } from './cfr-ce-documents'

function b1QuestionWeight(item: MathItem | undefined): number {
  const question = item?.tcf
  if (question?.kind === 'qcm' && question.mode === 'image') return 4
  if ((question?.kind === 'qcm' || question?.kind === 'lignes') && (question.image || question.images?.length)) return 3
  return 2
}

/** Séparer par défaut le document illustré de ses questions et conserver les coupures manuelles. */
export function paginateCePosters(sheet: WorksheetPage): WorksheetPage[] | null {
  const isCfrDocument = (item: MathItem | undefined) =>
    item?.tcf?.kind === 'support' && item.tcf.ceCfrDocument != null
  const artworkOf = (item: MathItem | undefined) => {
    const tcf = item?.tcf
    return tcf?.kind === 'support' && !isCfrDocument(item) && tcf.ceFormat === 'image' && tcf.exercise.competence === 'CE' &&
      !(tcf.ceCfr && cfrMatchingFor(tcf.exercise)) ? ceArtFor(tcf.exercise, tcf.ceCfr) : undefined
  }
  const a5 = sheet.worksheetPaper === 'a5'
  const isReglement = (item: MathItem | undefined) => item?.tcf?.kind === 'ce_reglement'
  const isCfrMatching = (item: MathItem | undefined) => {
    const tcf = item?.tcf
    return tcf?.kind === 'support' && tcf.ceCfr && tcf.exercise.competence === 'CE' && cfrMatchingFor(tcf.exercise)
  }
  const isSocieteReading = (item: MathItem | undefined) =>
    sheet.domain === 'société' && item?.tcf?.kind === 'support' && item.tcf.exercise.competence === 'CE'
  const isExpandedReading = ({ items: [item, ...questions] }: WorksheetBlock) => {
    if (item?.tcf?.kind !== 'support' || item.tcf.exercise.competence !== 'CE') return false
    const { exercise, ceCfrDocument } = item.tcf
    if (sheet.domain === 'tcf-csc') return exercise.questions.length > TCF_CSC_CE_DEFAULT_QUESTIONS &&
      !(exercise.type_exercice === 'annonce' && isAssociationAnnonce(exercise))
    return sheet.domain === 'tcf-b1' && (item.tcf.ceFormat === 'falc' || questions.some(question => b1QuestionWeight(question) > 2) ||
      exercise.questions.length > TCF_CE_DEFAULT_QUESTIONS && exercise.questions.some(question => question.lecture)) ||
      sheet.domain === 'tcf-cfr' && ceCfrDocument == null &&
      exercise.questions.length > TCF_CFR_CE_DEFAULT_QUESTIONS && !cfrMatchingFor(exercise)
  }
  if (!['tcf-csc', 'tcf-cfr', 'tcf-b1', 'santé', 'société', 'vie-scolaire'].includes(sheet.domain) ||
    !sheet.blocks.some(block => isCfrMatching(block.items[0]) || isCfrDocument(block.items[0]) || artworkOf(block.items[0]) ||
      isSocieteReading(block.items[0]) || isExpandedReading(block) ||
      isReglement(block.items[0]) && (block.items.length > 1 || sheet.blocks.length > 1))) return null
  const pages: WorksheetPage[] = []
  for (const [sourceIndex, block] of sheet.blocks.entries()) {
    const support = block.items[0], tcf = support?.tcf, artwork = artworkOf(support)
    if (a5 && tcf?.kind === 'support' && isCfrMatching(support)) {
      for (const [index, part] of (['documents', 'table'] as const).entries()) {
        const items: MathItem[] = [{ ...support, tcf: { ...tcf, ceCfrMatchingPart: part }, ...(index > 0 && { points: 0, noPoints: true }) }]
        pages.push({
          ...sheet, items, isContinuation: Boolean(sheet.isContinuation) || pages.length > 0,
          blocks: [{ ...block, ...headingForSlice(block, index, block.items), items,
            itemOffset: index, sourceBlockIndex: block.sourceBlockIndex ?? sourceIndex,
            ...(index > 0 && { pointsWeights: undefined }) }],
        })
      }
      continue
    }
    let fullItems = block.items
    if (artwork && tcf?.kind === 'support' && tcf.exercise.type_exercice === 'annonce' && isAssociationAnnonce(tcf.exercise)) {
      fullItems = [{ ...support, noPoints: true, points: 0 }, { ...support, tcf: { kind: 'ce_association_answers', exercise: tcf.exercise } }]
    }
    const offset = block.itemOffset ?? 0
    const expandedReading = isExpandedReading(block)
    const paginateReading = isSocieteReading(support) || expandedReading
    const textHasImage = tcf?.kind === 'support' && tcf.exercise.type_exercice === 'annonce' && Boolean(tcf.exercise.support.image)
    const firstReadingQuestions = artwork || a5 || textHasImage || expandedReading ? 0 : 4
    const followingReadingQuestions = expandedReading ? (a5 ? 3 : 6) : a5 ? 2 : 4
    let questionWeight = 0
    const breaks = Array.from(
      { length: Math.max(offset + fullItems.length, block.tcfPageBreakAfter?.length ?? 0) },
      (_, i) => {
        if (isCfrDocument(support)) return isCfrDocument(fullItems[i - offset + 1]) || Boolean(block.tcfPageBreakAfter?.[i])
        if (isReglement(support)) return block.tcfPageBreakAfter?.[i] ?? true
        if (sheet.domain === 'tcf-b1' && expandedReading && i >= offset) {
          const position = i - offset
          questionWeight += b1QuestionWeight(fullItems[position])
          const next = fullItems[position + 1]
          const split = block.tcfPageBreakAfter?.[i] ?? (position === 0 ||
            Boolean(next && questionWeight + b1QuestionWeight(next) > followingReadingQuestions * 2))
          if (split) questionWeight = 0
          return split
        }
        return block.tcfPageBreakAfter?.[i] ?? (paginateReading
          ? i >= firstReadingQuestions && (i - firstReadingQuestions) % followingReadingQuestions === 0
          : sheet.domain !== 'santé' && i === 0 && artwork != null && fullItems.length > 1)
      },
    )
    let start = 0
    for (let end = 0; end < fullItems.length; end++) {
      if (!breaks[offset + end] && end < fullItems.length - 1) continue
      const items = fullItems.slice(start, end + 1)
      const itemOffset = offset + start
      const dedicatedArtwork = start === 0 && end === 0 ? artwork : undefined
      const next = {
        ...block,
        ...headingForSlice(block, itemOffset, fullItems),
        ...(itemOffset === 0 && block.pointsWeights && !artwork ? { pointsWeights: block.pointsWeights } : {}),
        items,
        itemOffset,
        sourceBlockIndex: block.sourceBlockIndex ?? sourceIndex,
        tcfPageBreakAfter: breaks,
      }
      pages.push({
        ...sheet,
        blocks: [next],
        items,
        isContinuation: Boolean(sheet.isContinuation) || pages.length > 0,
        ...(dedicatedArtwork ? {
          cePosterSheet: true,
          cePosterLandscape: dedicatedArtwork.documentLayout !== 'compact' && dedicatedArtwork.width > dedicatedArtwork.height,
        } : {}),
      })
      start = end + 1
    }
  }
  return pages
}
