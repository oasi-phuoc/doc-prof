import type { WorksheetPage } from '@/math/types'
import { splitTcfAudioQuestionPages } from '@/tcf/audio-question-pages'
import { paginateCePosters } from '@/tcf/ce-poster-pages'
import { headingForSlice } from '@/math/page-break-heading'
import { SANTE_TOPICS, santeActivityForType } from './catalog'
import { BODY_GAME_TYPE } from './jeu-corps'
import { santeReadingBank } from './reading'

/** Les gabarits multipages fournissent les coupures quand la fiche n’en a pas. */
export function paginateSanteWorksheet(worksheet: WorksheetPage, a5 = false): WorksheetPage[] {
  const drawingsPerPage = a5 ? 6 : 8
  const pages = worksheet.blocks.flatMap((source, sourceBlockIndex) => {
    const activity = santeActivityForType(source.exerciseType)
    const vocabulary = activity?.practice?.kind === 'vocabulaire'
    const drawing = activity?.practice?.kind === 'dessiner'
    const bodyGame = source.exerciseType === BODY_GAME_TYPE
    const topic = (vocabulary || bodyGame) && SANTE_TOPICS.find(({ id }) => id === `sante-${activity?.topic}`)
    const reading = bodyGame ? source.items.find(({ tcf }) => tcf?.kind === 'support')?.tcf : undefined
    const level = reading?.kind === 'support' && reading.exercise.niveau === 'A1-A2' ? 'A2' : activity?.level
    const firstReadingQuestions = a5 ? 0 : 2
    const followingReadingQuestions = a5 ? 2 : 3
    const readingBreaks = santeReadingBank(source.exerciseType) && source.items.length > firstReadingQuestions + 1
      ? source.items.map((_, index) => index < source.items.length - 1 && index >= firstReadingQuestions &&
        (index - firstReadingQuestions) % followingReadingQuestions === 0)
      : undefined
    const block = { ...source, sourceBlockIndex, title: vocabulary && activity ? activity.label : source.title,
      tcfPageBreakAfter: source.tcfPageBreakAfter ?? readingBreaks,
      ...(drawing ? { columns: 2 } : {}),
    }
    if (block.items.length && block.items.every(item => item.mathTheory)) {
      return block.items.map((item, index) => ({
        ...worksheet,
        title: item.mathTheory!.title,
        items: [item],
        blocks: [{ ...block, ...headingForSlice(block, index, block.items), columns: 1, itemOffset: index, items: [item] }],
      }))
    }
    const title = topic && level ? `${topic.label} (${level})` : worksheet.title
    const page = { ...worksheet, blocks: [block], items: block.items, title }
    if (vocabulary && block.items.length > 1) {
      return block.items.map((item) => ({ ...page, items: [item], blocks: [{ ...block, items: [item] }] }))
    }
    if (drawing && block.items.length > drawingsPerPage) {
      return Array.from({ length: Math.ceil(block.items.length / drawingsPerPage) }, (_, index) => {
        const offset = index * drawingsPerPage
        const items = block.items.slice(offset, offset + drawingsPerPage)
        return { ...page, items, blocks: [{
          ...block, ...headingForSlice(block, offset, block.items), items, itemOffset: offset,
        }] }
      })
    }
    return paginateCePosters(page) ?? splitTcfAudioQuestionPages(page, true) ?? [page]
  })
  return pages.map((page, index) => ({ ...page, isContinuation: index > 0 }))
}
