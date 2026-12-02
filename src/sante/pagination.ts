import type { WorksheetBlock, WorksheetPage } from '@/math/types'
import { splitTcfAudioQuestionPages } from '@/tcf/audio-question-pages'
import { headingForSlice } from '@/math/page-break-heading'
import { SANTE_TOPICS, santeActivityForType } from './catalog'
import { BODY_GAME_TYPE } from './jeu-corps'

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
export function paginateSanteWorksheet(worksheet: WorksheetPage, { a5 = false, fontScale = 1, santeContinuous = false } = {}): WorksheetPage[] {
  const pages = worksheet.blocks.flatMap((source, sourceBlockIndex) => {
    const activity = santeActivityForType(source.exerciseType)
    const practice = activity?.practice
    const vocabulary = practice?.kind === 'vocabulaire'
    const bodyGame = source.exerciseType === BODY_GAME_TYPE
    const topic = (vocabulary || bodyGame) && SANTE_TOPICS.find(({ id }) => id === `sante-${activity?.topic}`)
    const reading = bodyGame ? source.items.find(({ tcf }) => tcf?.kind === 'support')?.tcf : undefined
    const level = reading?.kind === 'support' && reading.exercise.niveau === 'A1-A2' ? 'A2' : activity?.level
    const drawing = practice?.kind === 'dessiner'
    const base = { ...source, sourceBlockIndex, title: vocabulary && activity ? activity.label : source.title,
      ...(drawing ? { columns: 2 } : {}),
    }
    const title = topic && level ? `${topic.label} (${level})` : worksheet.title
    if (santeContinuous && !vocabulary && ['corps', 'visage', 'organes'].some((id) => id === activity?.topic)) {
      return [{ ...worksheet, blocks: [base], items: base.items, title, santeContinuous: true as const }]
    }
    let block = withSantePageBreaks(base)
    if (bodyGame && (a5 || (block.questionGapPx ?? 0) > 20 || fontScale > 1.1)) {
      const first = a5 ? 1 : 2
      const step = a5 ? 2 : 3
      block = { ...block, tcfPageBreakAfter: block.items.map((_, index) =>
        index >= first && (index - first) % step === 0) }
    }
    const audioQuestions = block.items.flatMap(({ tcf }) => tcf?.kind === 'audio_cadre' && tcf.santeListening ? tcf.questions : [])
    if (audioQuestions.length) {
      const cuts = new Set(block.tcfQuestionPageBreakBefore)
      const budget = a5 ? 370 : 630
      const gap = block.questionGapPx ?? 25
      let used = 0
      for (const question of audioQuestions) {
        const size = question.kind === 'qcm' && question.mode === 'image' ? (a5 ? 113 : 135) : (a5 ? 83 : 95)
        const required = size * Math.max(1, fontScale) + gap
        if (used && used + required > budget && question.formModeIndex != null) {
          cuts.add(question.formModeIndex)
          used = 0
        }
        used += required
      }
      block = { ...block, tcfQuestionPageBreakBefore: [...cuts] }
    }
    const page = { ...worksheet, blocks: [block], items: block.items, title }
    if (audioQuestions.length) return splitTcfAudioQuestionPages(page, true) ?? [page]
    const first = block.items[0]
    const table = first?.santePractice
    if (first && table?.kind === 'gender') {
      const rowHeight = (a5 ? 34 : 38) * Math.max(1, fontScale) + (block.questionGapPx ?? 25)
      const capacity = Math.max(1, Math.floor((a5 ? 365 : 485) / rowHeight))
      const groups: (typeof table.entries[number])[][] = [[]]
      let totals = { m: 0, f: 0 }
      for (const entry of table.entries) {
        if (totals[entry.gender] === capacity) {
          groups.push([])
          totals = { m: 0, f: 0 }
        }
        groups.at(-1)!.push(entry)
        totals[entry.gender] += 1
      }
      if (groups.length > 1) return groups.map((entries) => {
        const items = [{ ...first, answer: entries.map(({ label, gender }) => `${label} (${gender})`).join(' · '),
          santePractice: { ...table, entries },
        }]
        return { ...page, items, blocks: [{ ...block, items }] }
      })
    }
    if (first && table?.kind === 'match' && table.left.some(({ image }) => image)) {
      const definitions = table.left.every(({ id }) => !id)
      const baseHeight = definitions ? (a5 ? 55 : 65) : (a5 ? 34 : 53)
      const rowHeight = baseHeight * Math.max(1, fontScale) + (block.questionGapPx ?? 25)
      const perPage = Math.max(1, Math.floor((a5 ? 415 : 660) / rowHeight))
      if (table.left.length > perPage) {
        return Array.from({ length: Math.ceil(table.left.length / perPage) }, (_, index) => {
          const offset = index * perPage
          const originalLinks = table.links.slice(offset, offset + perPage)
          const rightPositions = [...originalLinks].sort((a, b) => a - b)
          const right = rightPositions.map((position) => table.right[position]!)
          const links = originalLinks.map((position) => rightPositions.indexOf(position))
          const left = table.left.slice(offset, offset + perPage)
          const items = [{ ...first, answer: links.map((position) => right[position]).join(' · '),
            santePractice: { ...table, left, right, links, offset },
          }]
          return { ...page, items, blocks: [{ ...block, items }] }
        })
      }
    }
    if (first && table?.kind === 'listening-table') {
      const baseHeight = table.rows.some(({ choices }) => choices[0]?.image) ? (a5 ? 93 : 112) : (a5 ? 86 : 98)
      const rowHeight = baseHeight * Math.max(1, fontScale) + (block.questionGapPx ?? 25)
      const rowsPerPage = Math.max(1, Math.floor((a5 ? 403 : 648) / rowHeight))
      return Array.from({ length: Math.ceil(table.rows.length / rowsPerPage) }, (_, index) => {
        const offset = index * rowsPerPage
        const rows = table.rows.slice(offset, offset + rowsPerPage)
        const items = [{ ...first, santePractice: { ...table, rows, offset } }]
        return { ...page, items, blocks: [{ ...block, items }] }
      })
    }
    if (first && table?.kind === 'number-table') {
      const rowHeight = (a5 ? 37 : 47) * Math.max(1, fontScale) + (block.questionGapPx ?? 25)
      const rowsPerPage = Math.max(1, Math.floor((a5 ? 415 : 675) / rowHeight))
      return Array.from({ length: Math.ceil(table.rows.length / rowsPerPage) }, (_, index) => {
        const offset = index * rowsPerPage
        const rows = table.rows.slice(offset, offset + rowsPerPage)
        const items = [{ ...first, answer: rows.map(({ answer }) => answer).join(' · '), santePractice: { ...table, rows, offset } }]
        return { ...page, items, blocks: [{ ...block, items }] }
      })
    }
    if (first && table?.kind === 'diagram') {
      const qcm = Boolean(table.markers[0]?.choices)
      const baseHeight = qcm ? (a5 ? 50 : 57) : (a5 ? 22 : 32)
      const rowHeight = baseHeight * Math.max(1, fontScale) + (block.questionGapPx ?? 25)
      const perPage = Math.max(1, Math.floor((a5 ? 450 : 675) / rowHeight))
      if (table.markers.length > perPage) {
        return Array.from({ length: Math.ceil(table.markers.length / perPage) }, (_, index) => {
          const offset = index * perPage
          const markers = table.markers.slice(offset, offset + perPage)
          const items = [{ ...first, answer: markers.map(({ label }) => label).join(' · '),
            santePractice: { ...table, offset, markers },
          }]
          return { ...page, items, blocks: [{ ...block, items }] }
        })
      }
    }
    if (first && table?.kind === 'reading-table') {
      const rowHeight = (a5 ? 76 : 118) * Math.max(1, fontScale) + (block.questionGapPx ?? 0)
      const perPage = Math.max(1, Math.floor((a5 ? 370 : 620) / rowHeight))
      if (table.rows.length > perPage) {
        return Array.from({ length: Math.ceil(table.rows.length / perPage) }, (_, index) => {
          const offset = index * perPage
          const rows = table.rows.slice(offset, offset + perPage)
          const answers = rows.flatMap(({ parts }) => parts.flatMap(({ blank }) => blank ?? []))
          const wordBank = table.wordBank.filter((word) => answers.includes(word))
          const items = [{ ...first, answer: answers.join(' · '), santePractice: { ...table, rows, wordBank, offset } }]
          return { ...page, items, blocks: [{ ...block, items }] }
        })
      }
    }
    if (vocabulary && block.items.length > 1) {
      return block.items.map((item) => ({ ...page, items: [item], blocks: [{ ...block, items: [item] }] }))
    }
    if (practice && block.items.length > 1) {
      const combined = block.items.some(({ santePractice }) =>
        santePractice?.kind === 'choice' && Boolean(santePractice.audio || santePractice.passage))
      const illustrated = block.items.some(({ santePractice }) =>
        santePractice?.kind === 'image-phrase' ||
        santePractice?.kind === 'line' && santePractice.image ||
        santePractice?.kind === 'choice' && santePractice.choices.some(({ image }) => image))
      const capacity = drawing ? 6 : combined ? (a5 ? 2 : 4) : illustrated ? (a5 ? 3 : 4) : (a5 ? 4 : 8)
      const size = drawing ? capacity : Math.max(1, Math.floor(capacity / Math.max(1, fontScale)))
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
