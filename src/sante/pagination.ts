import type { WorksheetBlock, WorksheetPage } from '@/math/types'
import { splitTcfAudioQuestionPages } from '@/tcf/audio-question-pages'
import { ceArtFor } from '@/tcf/ce-art'
import { paginateCePosters } from '@/tcf/ce-poster-pages'
import { headingForSlice } from '@/math/page-break-heading'
import { SANTE_TOPICS, santeActivityForType } from './catalog'
import { BODY_GAME_TYPE } from './jeu-corps'

function withSantePageBreaks(block: WorksheetBlock, a5: boolean, fontScale: number): WorksheetBlock {
  const supportIndex = block.items.findIndex((item) => item.tcf?.kind === 'support')
  const support = block.items[supportIndex]?.tcf
  if (support?.kind === 'support' && support.exercise.competence === 'CE') {
    const image = support.ceFormat === 'image' && ceArtFor(support.exercise)
    const breaks = block.items.map((_, index) => block.tcfPageBreakAfter?.[index] ?? false)
    if (image && block.tcfPageBreakAfter?.[supportIndex] !== false) breaks[supportIndex] = true
    const gap = block.questionGapPx ?? 12
    const budget = a5 ? 425 : 740
    const scale = Math.max(1, fontScale)
    const charactersPerLine = (a5 ? 56 : 90) / scale
    const textLines = support.exercise.support.texte.split('\n').reduce((count, line) =>
      count + Math.max(1, Math.ceil(line.length / charactersPerLine)), 0)
    let used = (image ? (a5 ? 230 : 510) : 70 + textLines * 24 * scale)
    for (let index = supportIndex + 1; index < block.items.length; index++) {
      const question = block.items[index]?.tcf
      const height = question?.kind === 'qcm' && question.mode === 'image' ? 145
        : question?.kind === 'lignes' ? 50 + question.nbLignes * 25 : 87
      const required = height * scale + gap
      if (breaks[index - 1] || used + required > budget) {
        breaks[index - 1] = true
        used = 0
      }
      used += required
    }
    return { ...block, tcfPageBreakAfter: breaks }
  }
  return block
}

/** Une activité Santé garde son document et ses questions même si elle s’étend sur deux feuilles. */
export function paginateSanteWorksheet(worksheet: WorksheetPage, { a5 = false, fontScale = 1 } = {}): WorksheetPage[] {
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
    if (base.items.length && base.items.every(item => item.mathTheory)) {
      return base.items.map((item, index) => ({
        ...worksheet,
        title: item.mathTheory!.title,
        items: [item],
        blocks: [{ ...base, ...headingForSlice(base, index, base.items), columns: 1, itemOffset: index, items: [item] }],
      }))
    }
    const title = topic && level ? `${topic.label} (${level})` : worksheet.title
    let block = withSantePageBreaks(base, a5, fontScale)
    const audioFrames = block.items.flatMap(({ tcf }) => tcf?.kind === 'audio_cadre' ? [tcf] : [])
    if (audioFrames.length) {
      const cuts = new Set(block.tcfQuestionPageBreakBefore)
      const budget = a5 ? 370 : 630
      const gap = block.questionGapPx ?? 25
      const scale = Math.max(1, fontScale)
      let used = 0
      for (const frame of audioFrames) {
        const headingHeight = frame.santeListening ? 0 : 56 * scale
        for (const [index, question] of frame.questions.entries()) {
          const size = question.kind === 'qcm' && question.mode === 'image' ? (a5 ? 113 : 135) : (a5 ? 83 : 95)
          const height = size * scale + gap
          const heading = index === 0 ? headingHeight : 0
          const questionIndex = question.formModeIndex
          if (questionIndex != null && questionIndex > 1 &&
              (cuts.has(questionIndex) || used > 0 && used + height + heading > budget)) {
            cuts.add(questionIndex)
            used = headingHeight + height
          } else {
            used += heading + height
          }
        }
      }
      block = { ...block, tcfQuestionPageBreakBefore: [...cuts] }
    }
    const page = { ...worksheet, blocks: [block], items: block.items, title }
    const posterPages = paginateCePosters(page)
    if (posterPages) return posterPages
    if (audioFrames.length) return splitTcfAudioQuestionPages(page, true) ?? [page]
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
      const baseline = drawing ? (a5 ? 94 : 150) : illustrated || combined ? (a5 ? 96 : 132) : (a5 ? 65 : 72)
      const gap = Math.max(0, (block.questionGapPx ?? 12) - 12)
      const size = Math.max(1, Math.floor(capacity * baseline / (baseline * Math.max(1, fontScale) + gap)))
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
