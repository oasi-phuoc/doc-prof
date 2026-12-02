import type { WorksheetBlock, WorksheetPage } from '@/math/types'
import { splitTcfAudioQuestionPages } from '@/tcf/audio-question-pages'
import { headingForSlice } from '@/math/page-break-heading'
import { SANTE_TOPICS, santeActivityForType } from './catalog'

function withSantePageBreaks(block: WorksheetBlock): WorksheetBlock {
  const supportIndex = block.items.findIndex((item) => item.tcf?.kind === 'support')
  const support = block.items[supportIndex]?.tcf
  if (support?.kind === 'support' && support.exercise.competence === 'CE') {
    const questionsOnFirstPage = support.exercise.niveau === 'A2-B1' ? 1 : 2
    const cutAfter = supportIndex + questionsOnFirstPage
    if (cutAfter < block.items.length - 1) {
      return { ...block, tcfPageBreakAfter: block.items.map((_, index) => index === cutAfter) }
    }
  }
  if (support?.kind === 'support' && support.exercise.competence === 'CO') {
    const frame = block.items.find((item) => item.tcf?.kind === 'audio_cadre')?.tcf
    const nextIndex = frame?.kind === 'audio_cadre' ? frame.questions[4]?.formModeIndex : undefined
    if (nextIndex != null) return { ...block, tcfQuestionPageBreakBefore: [nextIndex] }
  }
  return block
}

/** Une activité Santé garde son document et ses questions même si elle s’étend sur deux feuilles. */
export function paginateSanteWorksheet(worksheet: WorksheetPage, { a5 = false, fontScale = 1 } = {}): WorksheetPage[] {
  const pages = worksheet.blocks.flatMap((source, sourceBlockIndex) => {
    const activity = santeActivityForType(source.exerciseType)
    const practice = activity?.practice
    const bodyVocabulary = activity && practice?.kind === 'vocabulaire' && practice.anatomy === 'corps'
    const topic = bodyVocabulary && SANTE_TOPICS.find(({ id }) => id === `sante-${activity.topic}`)
    const block = withSantePageBreaks({ ...source, sourceBlockIndex, title: bodyVocabulary ? activity.label : source.title })
    const page = { ...worksheet, blocks: [block], items: block.items,
      title: topic ? `${topic.label} (${activity.level})` : worksheet.title,
    }
    if (practice && block.items.length > 1) {
      const combined = block.items.some(({ santePractice }) => santePractice?.kind === 'draw' ||
        santePractice?.kind === 'choice' && Boolean(santePractice.audio || santePractice.passage))
      const illustrated = block.items.some(({ santePractice }) =>
        santePractice?.kind === 'line' && santePractice.image ||
        santePractice?.kind === 'choice' && santePractice.choices.some(({ image }) => image))
      const capacity = practice.kind === 'vocabulaire' ? 1
        : combined ? (a5 ? 2 : 4) : illustrated ? (a5 ? 3 : 4) : (a5 ? 4 : 8)
      const size = Math.max(1, Math.floor(capacity / Math.max(1, fontScale)))
      return Array.from({ length: Math.ceil(block.items.length / size) }, (_, index) => {
        const offset = index * size
        const items = block.items.slice(offset, offset + size)
        return { ...page, items, blocks: [{
          ...block, ...headingForSlice(block, offset, block.items), items, itemOffset: offset,
        }] }
      })
    }
    return splitTcfAudioQuestionPages(page, true) ?? [page]
  })
  return pages.map((page, index) => ({ ...page, isContinuation: index > 0 }))
}
