import type { MathItem, WorksheetBlock, WorksheetPage } from '@/math/types'
import { headingForSlice } from '@/math/page-break-heading'
import { paginateCePosters } from './ce-poster-pages'

export function paginateCommunicationQuestions(page: WorksheetPage): WorksheetPage[] {
  return (paginateCePosters(page) ?? [page]).flatMap(sheet => splitTcfAudioQuestionPages(sheet, true) ?? [sheet])
}

/** Cut inside audio frames without redrawing choices or changing question indexes. */
export function splitTcfAudioQuestionPages(page: WorksheetPage, includeItemCuts = false): WorksheetPage[] | null {
  const hasCuts = page.blocks.some(block => block.items.some(item => {
    const cuts = block.tcfQuestionPageBreakBefore ?? []
    const start = item.grammarCoStatementOffset ?? 0
    return item.grammarCoTrueFalse?.some((_, index) => index + start > 0 && cuts.includes(index + start + 1)) ||
      item.tcf?.kind === 'audio_cadre' && item.tcf.questions.some(q =>
        q.formModeIndex != null && q.formModeIndex > 1 && cuts.includes(q.formModeIndex))
  }))
  const hasItemCuts = includeItemCuts && page.blocks.some(block => block.items.slice(0, -1)
    .some((_, index) => block.tcfPageBreakAfter?.[(block.itemOffset ?? 0) + index]))
  if (!hasCuts && !hasItemCuts) return null
  const pages: WorksheetPage[] = []
  let blocks: WorksheetBlock[] = []
  const flushPage = () => {
    if (!blocks.length) return
    pages.push({ ...page, blocks, items: blocks.flatMap(block => block.items), isContinuation: Boolean(page.isContinuation) || pages.length > 0 })
    blocks = []
  }
  page.blocks.forEach((block, blockIndex) => {
    const start = block.itemOffset ?? 0
    let chunk: MathItem[] = [], offset = start, continued = false
    const flushBlock = () => {
      if (!chunk.length) return
      blocks.push({ ...block, ...headingForSlice(block, continued ? Math.max(1, offset) : start, block.items),
        ...(!continued && block.pointsWeights ? { pointsWeights: block.pointsWeights } : {}),
        items: chunk, itemOffset: offset, sourceBlockIndex: block.sourceBlockIndex ?? blockIndex })
      chunk = []
      continued = true
    }
    block.items.forEach((item, index) => {
      const itemIndex = start + index
      const frame = item.tcf
      const statements = item.grammarCoTrueFalse
      if (statements?.length) {
        const statementOffset = item.grammarCoStatementOffset ?? 0
        let first = 0
        const appendStatements = (end: number) => {
          if (end <= first) return
          const group = statements.slice(first, end)
          if (!chunk.length) offset = itemIndex
          chunk.push({ ...item, grammarCoTrueFalse: group, grammarCoStatementOffset: statementOffset + first,
            answer: group.map(({ correct }) => correct ? 'Vrai' : 'Faux').join(' · '),
            points: (item.points ?? statements.length) / statements.length * group.length })
          first = end
        }
        statements.forEach((_, position) => {
          const question = position + statementOffset + 1
          if (question > 1 && block.tcfQuestionPageBreakBefore?.includes(question)) {
            appendStatements(position); flushBlock(); flushPage()
          }
        })
        appendStatements(statements.length)
      } else if (frame?.kind === 'audio_cadre' && frame.questions.length) {
        let questions: typeof frame.questions = []
        const appendFrame = () => {
          if (!questions.length) return
          if (!chunk.length) offset = itemIndex
          chunk.push({ ...item, tcf: { ...frame, questions,
            startsInsideAudio: frame.startsInsideAudio || questions[0] !== frame.questions[0] },
            answer: questions.map(q => q.answer).filter(Boolean).join(' · '),
            points: questions.reduce((sum, q) => sum + (q.points ?? 1), 0) })
          questions = []
        }
        frame.questions.forEach(q => {
          if (q.formModeIndex != null && q.formModeIndex > 1 && block.tcfQuestionPageBreakBefore?.includes(q.formModeIndex)) {
            appendFrame(); flushBlock(); flushPage()
          }
          questions.push(q)
        })
        appendFrame()
      } else {
        if (!chunk.length) offset = itemIndex
        chunk.push(item)
      }
      if (includeItemCuts && block.tcfPageBreakAfter?.[itemIndex] && index < block.items.length - 1) {
        flushBlock(); flushPage()
      }
    })
    flushBlock()
  })
  flushPage()
  return pages
}
