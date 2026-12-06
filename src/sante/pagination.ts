import type { WorksheetPage } from '@/math/types'
import { splitTcfAudioQuestionPages } from '@/tcf/audio-question-pages'
import { paginateCePosters } from '@/tcf/ce-poster-pages'
import { headingForSlice } from '@/math/page-break-heading'
import { isSanteTheoryType, SANTE_TOPICS, santeActivityForType } from './catalog'
import { BODY_GAME_TYPE } from './jeu-corps'
import { santeReadingBank } from './reading'
import { isSanteOrderType } from './phrases'

/** Les gabarits multipages fournissent les coupures quand la fiche n’en a pas. */
export function paginateSanteWorksheet(worksheet: WorksheetPage, a5 = false): WorksheetPage[] {
  const drawingsPerPage = a5 ? 6 : 8
  const pages = worksheet.blocks.flatMap((source, sourceBlockIndex) => {
    const activity = santeActivityForType(source.exerciseType)
    const vocabulary = activity?.practice?.kind === 'vocabulaire'
    const drawing = activity?.practice?.kind === 'dessiner'
    const ordering = isSanteOrderType(source.exerciseType)
    const bodyGame = source.exerciseType === BODY_GAME_TYPE
    const topic = SANTE_TOPICS.find(({ id }) => id === `sante-${activity?.topic}`)
    const reading = bodyGame ? source.items.find(({ tcf }) => tcf?.kind === 'support')?.tcf : undefined
    const level = reading?.kind === 'support' && reading.exercise.niveau === 'A1-A2' ? 'A2' : activity?.level
    const firstReadingQuestions = a5 ? 0 : 2
    const followingReadingQuestions = a5 ? 2 : 3
    const trueFalse = source.items.some(({ grammarCoTrueFalse }) => grammarCoTrueFalse?.length)
    const support = source.items[0]?.tcf
    const posterQuiz = support?.kind === 'support' && support.exercise.type_exercice === 'image_question' && support.exercise.support.qcm_seul
    const readingBreaks = posterQuiz || (trueFalse && a5) ? [true]
      : !trueFalse && santeReadingBank(source.exerciseType) && source.items.length > firstReadingQuestions + 1
      ? source.items.map((_, index) => index < source.items.length - 1 && index >= firstReadingQuestions &&
        (index - firstReadingQuestions) % followingReadingQuestions === 0)
      : undefined
    const block = { ...source, sourceBlockIndex, title: vocabulary && activity ? activity.label : source.title,
      tcfPageBreakAfter: source.tcfPageBreakAfter ?? readingBreaks,
      ...(drawing ? { columns: 2 } : ordering ? { columns: 1 } : {}),
    }
    if (block.items.length && block.items.every(item => item.mathTheory)) {
      return block.items.flatMap((item, index) => {
        const lesson = item.mathTheory!
        const pages: (1 | 2 | undefined)[] = lesson.steps.length >= 3 ? [1, 2] : [undefined]
        return pages.map(mathStudyPage => ({
          ...worksheet,
          title: topic?.label ?? worksheet.title,
          items: [item],
          blocks: [{ ...block, ...headingForSlice(block, index, block.items), mathStudyPage, columns: 1, itemOffset: index, items: [item] }],
        }))
      })
    }
    const title = isSanteTheoryType(block.exerciseType) ? topic?.label ?? worksheet.title
      : (vocabulary || bodyGame) && topic && level ? `${topic.label} (${level})` : worksheet.title
    const page = { ...worksheet, blocks: [block], items: block.items, title }
    if (isSanteTheoryType(block.exerciseType) && (a5 || block.items.some(item => item.grammarStudy?.strict)) &&
      block.items.some((item, index) => block.tcfPageBreakAfter?.[index] ?? item.theoryPageBreakAfter)) {
      const slices: WorksheetPage[] = []
      let start = 0
      block.items.forEach((item, index) => {
        if (!(block.tcfPageBreakAfter?.[index] ?? item.theoryPageBreakAfter) && index < block.items.length - 1) return
        const items = block.items.slice(start, index + 1)
        slices.push({ ...page, items, blocks: [{ ...block, itemOffset: start, items }] })
        start = index + 1
      })
      return slices
    }
    if (vocabulary && block.items.length > 1) {
      return block.items.map((item) => ({ ...page, items: [item], blocks: [{ ...block, items: [item] }] }))
    }
    const itemsPerPage = drawing ? drawingsPerPage : ordering ? (a5 ? 4 : 8) : 0
    if (itemsPerPage && block.items.length > itemsPerPage) {
      return Array.from({ length: Math.ceil(block.items.length / itemsPerPage) }, (_, index) => {
        const offset = index * itemsPerPage
        const items = block.items.slice(offset, offset + itemsPerPage)
        return { ...page, items, blocks: [{
          ...block, ...headingForSlice(block, offset, block.items), items, itemOffset: offset,
        }] }
      })
    }
    return paginateCePosters(page) ?? splitTcfAudioQuestionPages(page, true) ?? [page]
  })
  return pages.map((page, index) => ({ ...page, isContinuation: index > 0 }))
}
