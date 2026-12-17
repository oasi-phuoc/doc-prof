import { theoryImageRows, type GrammarTheoryBlock } from '@/francais/grammar-theory'
import { headingForSlice } from '@/math/page-break-heading'
import { isWrittenProblem } from '@/math/problem-help'
import diagramRatios from './falc-diagram-ratios.json'
import { sliceLogistiqueMatch } from './matching'
import { logistiqueQuestionImages } from './question-images'
import { isLogistiqueChartPresentation, sliceLogistiqueTable, type LogistiqueTableRange } from './tables'
import type { LogistiqueQuestionImage, LogistiqueResponseLines, MathItem, WorksheetBlock, WorksheetPage } from '@/math/types'

export type LogistiquePageLayout = {
  a5?: boolean
  hideChrome?: boolean
  fontScale?: number
  evaluation?: boolean
}

// Espace imprimable après marges, pied de page et réserve de bas de page.
const A4_CONTENT = 946
const A4_HEADER = 287
const A5_CONTENT = 654
const A5_HEADER = 275
const A5_FALC_HEADER = 224

function lineCount(text: string, width: number): number {
  return text.split('\n').reduce((sum, line) => sum + Math.max(1, Math.ceil(line.length / width)), 0)
}

function responseLinesHeight(lines: LogistiqueResponseLines, answer: string, width: number, lineHeight: number): number {
  if (lines.kind === 'simple') return Math.max(lines.count, lineCount(answer, width)) * lineHeight
  const columns = lines.columns ?? 1
  const heights = lines.answers.map((text) =>
    8 + lineHeight * Math.max(lines.linesPerAnswer ?? 1, lineCount(text, width * .83 / columns)))
  return heights.reduce((total, itemHeight, index) => index % columns === 0
    ? total + Math.max(itemHeight, ...heights.slice(index + 1, index + columns)) : total, 0)
}

function splitNarrative(text: string, width: number, limit: number): string[] {
  const chunks: string[] = []
  let chunk = ''
  for (const part of text.match(/[^\s]{1,64}[^\S\n]*|\n|[^\S\n]+/g) ?? []) {
    if (chunk.trim() && lineCount((chunk + part).trim(), width) > limit) {
      chunks.push(chunk.trim())
      chunk = ''
    }
    chunk += part
  }
  if (chunk.trim()) chunks.push(chunk.trim())
  return chunks
}

type A5TheoryBlock = Extract<GrammarTheoryBlock, { kind: 'table' | 'list' | 'examples' | 'image-row' }>
type FalcHeading = Extract<GrammarTheoryBlock, { kind: 'heading' }>
type TheoryLayoutSlice = { item: MathItem; sourceIndex: number; historyComparison?: boolean; theoryBlock?: A5TheoryBlock; falcHeading?: FalcHeading;
  subquestionRange?: LogistiqueTableRange; isLast: boolean }

function a5TheoryHeight(block: A5TheoryBlock, scale: number) {
  if (block.kind === 'list') {
    return 40 + block.items.reduce((sum, text) => sum + 8 +
      27 * scale * lineCount(text.replace(/\{\/?g\}/g, ''), 47 / scale), 0)
  }
  if (block.kind === 'examples' || block.kind === 'image-row') {
    return theoryHeight(block, 47.7 / scale, scale, true)
  }
  const columns = Math.max(block.headers.length, ...block.rows.map((row) => row.length), 1)
  const width = 52 / scale
  const rows = block.colHeader !== false && block.headers.some(Boolean) ? [block.headers, ...block.rows] : block.rows
  return 14 + rows.reduce((sum, row) => sum + 8 +
    24 * scale * Math.max(1, ...row.map((cell, index) => {
      const column = block.widths?.[index]
      const percentage = typeof column === 'number' ? column
        : typeof column === 'string' && /^\d+(?:\.\d+)?%$/.test(column) ? Number.parseFloat(column) : 100 / columns
      return lineCount(cell.replace(/\{\/?g\}/g, ''), Math.max(5, width * percentage / 100 - 2))
    })), 0)
}

function splitA5Theory(block: A5TheoryBlock, maxHeight: number, measure: (block: A5TheoryBlock) => number): A5TheoryBlock[] {
  const imageRows = block.kind === 'image-row' ? theoryImageRows(block) : []
  const count = block.kind === 'image-row' ? imageRows.length : block.kind === 'table' ? block.rows.length : block.items.length
  if (count < 2 || measure(block) <= maxHeight) return [block]
  const segment = (start: number, end: number): A5TheoryBlock => {
    if (block.kind === 'image-row') return { ...block, cells: imageRows.slice(start, end).flat() }
    if (block.kind === 'table') return { ...block, rows: block.rows.slice(start, end) }
    if (block.kind === 'list') return { ...block, items: block.items.slice(start, end) }
    return { ...block, items: block.items.slice(start, end) }
  }
  const fragments: A5TheoryBlock[] = []
  let start = 0
  for (let end = 2; end <= count; end++) {
    if (measure(segment(start, end)) <= maxHeight) continue
    fragments.push(segment(start, end - 1))
    start = end - 1
  }
  fragments.push(segment(start, count))
  return fragments
}

function falcListHeight(block: Extract<A5TheoryBlock, { kind: 'list' }>, a5: boolean, scale: number) {
  if (block.logistiqueGuide) {
    const words = block.logistiqueGuide === 'words'
    const width = (a5 ? 43 : 63) / scale
    const space = block.logistiqueGuide === 'trial' ? 37 : 0
    return 18 + space + block.items.reduce((sum, item) => {
      const [term, meaning] = item.replace('{g}', '').split('{/g} ')
      const lines = words ? Math.max(lineCount(term!, width * .32), lineCount(meaning!, width * .63))
        : lineCount(item, width)
      return sum + (words ? 12 : 4) + lines * 25 * scale
    }, 0)
  }
  const columns = (a5 ? 53 : 69) / scale
  return 11 + block.items.reduce((sum, text) => sum + 3 +
    26 * scale * lineCount(text.replace(/\{\/?g\}/g, ''), columns), 0)
}

function falcImageHeight(block: Extract<GrammarTheoryBlock, { kind: 'image' }>, a5: boolean, scale: number) {
  const name = block.src.split('/').at(-1)
  const ratio = diagramRatios[name as keyof typeof diagramRatios]
  if (!ratio) return theoryHeight(block, (a5 ? 47 : 72) / scale, scale, a5)
  const imageWidth = a5 ? 485 : 635
  const imageLimit = block.src.includes('-separation-sept-') ? (a5 ? 178 : 235)
    : block.src.includes('log-104-chaine-processus-') ? (a5 ? 201 : 273)
    : 171
  const imageHeight = Math.min(imageLimit, ratio * imageWidth)
  const captionWidth = Math.min(imageWidth, imageHeight / ratio)
  return 24 + imageHeight + 17 * scale * lineCount(block.caption, Math.max(16, captionWidth / (7 * scale)))
}

export function logistiquePageHasFalc(page: WorksheetPage): boolean {
  return page.logistiqueTheoryView === 'falc' || page.logistiqueTheoryView === 'falc-stockage' ||
    page.blocks.some((block) => block.logistiqueFalcContinuation || block.items.some(
      ({ theoryBlock }) => theoryBlock?.kind === 'heading' && theoryBlock.logistiqueFalcTone,
    ))
}

function measureWrappedFigure(caption: string, paragraphs: string[], a5: boolean, scale: number) {
  const width = (a5 ? 53 : 72) / scale
  const figure = (a5 ? 127 : 149) + lineCount(caption, width * 0.39) * 17 * scale
  const lineHeight = 26 * scale
  const narrowWidth = width * 0.64
  let textHeight = 0
  paragraphs.forEach((text, index) => {
    if (index > 0) textHeight += 6 * scale
    const remainingLines = Math.max(0, Math.ceil((figure - textHeight) / lineHeight))
    const beside = Math.min(remainingLines, lineCount(text, narrowWidth))
    const below = text.slice(Math.floor(beside * narrowWidth))
    textHeight += (beside + (below ? lineCount(below, width) : 0)) * lineHeight
  })
  return { height: 12 + Math.max(figure, textHeight), roomBeside: textHeight < figure + lineHeight }
}

function theoryHeight(block: GrammarTheoryBlock, width: number, scale: number, a5 = false): number {
  const lines = (text: string, columns = width) => lineCount(text.replace(/\{\/?g\}/g, ''), columns) * 26 * scale
  switch (block.kind) {
    case 'heading':
      return (block.logistiqueFalcTone ? 20 : 12) + (block.sub ? 28 : 32) * scale * lineCount(block.text, width * 0.8)
    case 'image':
      if (block.src.includes('-separation-sept-schema-')) return (a5 ? 194 : 252) + lines(block.caption)
      if (block.src.includes('log-103-objectifs-schema-')) return (a5 ? 250 : 295) + lines(block.caption)
      if (block.src.includes('log-104-chaine-processus-schema-')) return (a5 ? 213 : 285) + lines(block.caption)
      if (block.src.includes('log-104-') && block.src.includes('-schema-v005')) return (a5 ? 195 : 255) + lines(block.caption)
      return (block.src.includes('-carte-') ? (a5 ? 219 : 265) : a5 ? 190 : 184) + lines(block.caption, a5 ? width * 0.9 : width)
    case 'image-row': {
      if (block.headers?.length) {
        const cellWidth = width * (a5 ? 1.18 : 0.9) / block.headers.length
        const headingHeight = 10 + (a5 ? 18 : 26) * scale * Math.max(...block.headers.map((text) => lineCount(text, cellWidth)))
        const photoHeight = a5 ? 61 : 129
        const lineHeight = (a5 ? 14 : 23) * scale
        return headingHeight + (block.caption ? lines(block.caption) : 0) + theoryImageRows(block).reduce((height, row) =>
          height + photoHeight + lineHeight * Math.max(...row.map(({ caption, description, example }) =>
            lineCount(caption, cellWidth) + (description ? lineCount(description, cellWidth) : 0) +
            (example ? lineCount(example, cellWidth) : 0))), 0)
      }
      const cellWidth = width * 0.9 / block.cells.length
      const captionHeight = block.caption ? 4 + lines(block.caption) : 0
      return (a5 ? 151 : 143) + captionHeight + Math.max(...block.cells.map(({ caption, description, example }) =>
        lines(caption, cellWidth) + (description ? lines(description, cellWidth) : 0) + (example ? lines(example, cellWidth) : 0)))
    }
    case 'paragraph':
    case 'note':
    case 'rule':
    case 'notice':
    case 'attention':
    case 'astuce':
      return 12 + lines(block.text)
    case 'list':
      return 16 + block.items.reduce((sum, item) => sum + lines(item, width * 0.9), 0)
    case 'practice':
      return 22 + lines(block.instruction) + block.items.reduce((sum, item) => sum +
        lines(item.prompt, width * 0.9) + lines(item.explanation, width * 0.9), 0)
    case 'table':
      return 18 + [block.headers, ...block.rows].reduce((sum, row) => sum + 14 +
        Math.max(...row.map((cell) => lines(cell, width * 0.84 / row.length))), 0)
    case 'section':
      return 58 + block.blocks.reduce((sum, child) => sum + theoryHeight(child, width, scale, a5), 0)
    case 'examples': {
      if (block.columns === 2) {
        const halfway = Math.ceil(block.items.length / 2)
        const columnHeight = (items: typeof block.items) => items.reduce((total, item) =>
          total + lines(typeof item === 'string' ? item : item.text, width * .42), 0)
        return 12 + Math.max(columnHeight(block.items.slice(0, halfway)), columnHeight(block.items.slice(halfway)))
      }
      return 30 + block.items.reduce((sum, item) => sum + (typeof item === 'string' ? lines(item) :
        lines(item.text) + (a5 && item.wrong ? lines(item.wrong) : 0)), 0)
    }
    case 'tab':
      return 30 + block.rows.length * 32
    case 'page':
      return 0
  }
}

function galleryHeight(images: readonly LogistiqueQuestionImage[], a5: boolean, scale: number): number {
  return (['avant', 'droite', 'apres'] as const).reduce((height, placement) => {
    const group = images.filter((image) => image.placement === placement)
    const rows = group.map((image) => {
      const captionColumns = Math.max(8, (image.width - 12) / (7 * scale))
      return (a5 ? 99 : 136) + (image.caption ? lineCount(image.caption, captionColumns) * 17 * scale : 0)
    })
    for (let index = 0; index < rows.length; index += 2) height += Math.max(rows[index]!, rows[index + 1] ?? 0)
    return height
  }, 0)
}

function height(item: MathItem, a5: boolean, scale: number): number {
  const table = item.logistiqueTable
  const chart = isLogistiqueChartPresentation(table?.presentation)
  if (a5 && table) scale = Math.min(chart || table.presentation === 'cas-mixte' || table.presentation === 'processus-a-completer' ? 1 : 1.125, scale)
  const width = (a5 ? 53 : 72) / scale
  const glossaryFigure = item.logistiqueGlossaryFigure
  const entry = item.logistiqueGlossaryEntry
  if (entry) {
    const lines = (text: string, columns: number) => lineCount(text.replace(/\{\/?g\}/g, ''), columns / scale)
    const termHeight = lines(entry.term, a5 ? 15 : 17) * (a5 ? 20 : 23) * scale
    const definitionHeight = lines(entry.definition, a5 ? 33 : 42) * (a5 ? 20 : 23) * scale
    const caption = glossaryFigure?.caption
    const captionHeight = caption ? 4 + lines(caption, a5 ? 18 : 21) * (a5 ? 14 : 16) * scale : 0
    const wrappingReserve = Math.max(0, scale - 1) * 24
    const photo = glossaryFigure?.src.includes('-photo-')
    const imageHeight = a5 ? (photo ? 86 : 61) : (photo ? 116 : 76)
    return (a5 ? 10 : 11) + wrappingReserve + Math.max(termHeight, definitionHeight, imageHeight + captionHeight)
  }
  if (glossaryFigure && item.theoryBlock) {
    const diagram = glossaryFigure.src.includes('-schema-')
    const textHeight = theoryHeight(item.theoryBlock, width * (diagram ? 1 : 0.67), scale, a5)
    const caption = glossaryFigure.caption
    const captionHeight = caption ? lineCount(caption, width * (diagram ? 0.65 : 0.24)) * 18 * scale : 0
    return diagram ? 153 + textHeight + captionHeight : Math.max(a5 ? 84 : 105, textHeight) + captionHeight
  }
  const theory = item.theoryBlock
  if (a5 && (theory?.kind === 'table' || theory?.kind === 'list' || theory?.kind === 'examples')) {
    return a5TheoryHeight(theory, scale)
  }
  if (item.theoryBlock) return theoryHeight(item.theoryBlock, a5 ? width * 0.9 : width, scale, a5)
  const imageHeight = galleryHeight(logistiqueQuestionImages(item), a5, scale)
  const visual = item.logistiqueVisualExercise
  if (visual) {
    const photoChoice = visual.presentation === 'qcm-photos'
    const promptWidth = !a5 && photoChoice ? width : width * 1.2
    const prompt = imageHeight + 24 * lineCount(item.prompt ?? '', promptWidth) * scale
    if (photoChoice) return prompt + (a5 ? 106 : 160)
    if (a5) return 112 + prompt + visual.targets.reduce((sum, { text }) => sum + 6 + 20 * lineCount(text, width * .92) * scale, 0)
    const target = Math.max(...visual.targets.map(({ text }) => 20 * lineCount(text, width * .42) * scale))
    return 22 + prompt + visual.photos.length * (8 + Math.max(84, target))
  }
  const narrativeHeight = item.logistiqueNarrative
    ? 8 + lineCount(item.logistiqueNarrative, width * 1.2) * 18 * scale : 0
  if (item.logistiqueGaps) {
    const prompt = lineCount((item.prompt ?? '').replace(/_{3,}|_ _ _/g, '                 '), width) * 26 * scale
    const words = item.logistiqueGaps.words
    return imageHeight + 32 + prompt + (words?.length ? 34 + lineCount(words.join(' · '), width * 0.87) * 26 * scale : 0)
  }
  if (item.logistiqueMatching) {
    const terms = item.labels ?? []
    const definitions = item.options ?? []
    const matchScale = a5 ? Math.min(scale, 1) : scale
    const matchWidth = (a5 ? 53 : 72) / matchScale
    const rowLines = Math.max(2,
      ...terms.map((text) => lineCount(text, matchWidth * 0.32)),
      ...definitions.map((text) => lineCount(text, matchWidth * 0.51)))
    return imageHeight + (23 * lineCount(item.prompt ?? '', matchWidth) + terms.length * (8 + rowLines * 17) + 18) * matchScale
  }
  const promptWidth = a5 || item.calcAnswer || table ? width * 1.2 : width
  const prompt = lineCount(item.prompt ?? '', promptWidth) * 24 * scale
  const answer = lineCount(item.answer, width * 0.84) * 27 * scale
  if (table?.presentation === 'processus-a-completer') {
    const rows = table.rows.reduce((sum, [label, action]) => sum + 21 + 19 * scale * Math.max(
      lineCount(String(label), width * .3), lineCount(typeof action === 'string' ? action : action?.answer ?? '', width * .62)), 0)
    return imageHeight + prompt + rows + 22
  }
  const columnWidth = table ? Math.max(4, width / table.headers.length - 2) : 1
  const tableHeight = table ? 8 + [table.headers, ...table.rows].reduce((sum, row) => {
    const lines = row.map((cell) => lineCount(typeof cell === 'string' ? cell : cell.answer, columnWidth))
    return sum + (a5 ? 5 : 9) + (a5 ? 20 : 23) * scale * Math.max(...lines)
  }, 0) + (a5 ? 0 : Math.max(0, scale - 1) * 100) : 0
  const chartHeight = a5 ? 147 : 210
  if (table?.presentation === 'completer-graphique') return imageHeight + prompt + tableHeight + chartHeight + 16
  if (table?.questions) {
    const questions = table.questions.reduce((total, question) => {
      const response = 18 * lineCount(question.prompt, width * 1.1) +
        (question.responseLines
          ? responseLinesHeight(question.responseLines, question.answer, width * 1.1, 24)
          : question.figure?.correctionSrc ? 0 : 19 * lineCount(question.answer, width * 1.1))
      const format = question.kind === 'calcul' ? (a5 ? 97 : 154) + 19 * Math.max(0, lineCount(question.calculation, width) - 2)
        : question.kind === 'choix' ? 24 + 14 * Math.max(0, ...question.options.map((option) => lineCount(option, width * .27) - 1)) : 0
      const compactFigure = question.figure?.compact
      const figureHeight = table.presentation === 'plan-3d' && a5 ? 140
        : compactFigure === true ? (a5 ? 77 : 120) : (a5 ? (compactFigure === 'a5' ? 131 : 160) : 210)
      const figure = question.figure ? figureHeight + lineCount(question.figure.caption, width) * 16 : 0
      const criteria = question.assessment
        ? 6 + 16 * lineCount(question.assessment.criteria.map(({ label, points }) => `${points} pt ${label}`).join(' · '), width)
        : 0
      return total + galleryHeight(question.images ?? [], a5, scale) +
        (6 + response + format + figure + criteria + (question.points !== undefined ? 15 : 0)) * scale
    }, 0)
    const support = table.supportOnce && (item.logistiqueSubquestionOffset || !table.rows.length) ? 24 * scale :
      imageHeight + prompt * 0.85 + (chart ? chartHeight : tableHeight)
    // En demi-page, prévoir le titre du tableau et les espacements des réponses imprimées.
    const documentSpacing = a5 && table.presentation === 'lire-document' ? 18 + 8 * table.questions.length : 0
    return support + questions + (22 + documentSpacing) * scale
  }
  if (isWrittenProblem(item)) {
    // Même un énoncé court conserve la grille, le trait et leurs espacements.
    const minimum = (a5 ? 183 : 248) + (scale - 1) * 56
    const calculations = item.calcAnswer && (!a5 || table || item.logistiqueLocalModule)
      ? lineCount(item.calcAnswer, width) * 18 * scale : 0
    const wordingReserve = !a5 && item.prompt?.includes('\n') && item.prompt === item.logistiqueWording?.falc ? 12 * scale : 0
    return imageHeight + tableHeight + narrativeHeight + wordingReserve +
      Math.max(minimum, (a5 ? 145 : 174) + prompt + answer, calculations + prompt + answer + 36)
  }
  const spacing = a5 || table ? 48 : 58
  const choice = item.logistiqueChoice
  if (choice?.kind === 'multiple') {
    const choicesHeight = item.options?.reduce((total, text) => total + (13 + 19 * lineCount(text, width * 0.8)) * scale, 0) ?? 0
    return imageHeight + spacing + prompt + choicesHeight + 21 * scale
  }
  if (choice?.kind === 'true-false') {
    const justification = choice.justification === undefined ? 0
      : Math.max(3, lineCount(choice.justification, width)) * 25 * scale
    return imageHeight + spacing + prompt + 37 * scale + justification
  }
  const lines = item.logistiqueResponseLines
  const responseHeight = lines ? responseLinesHeight(lines, item.answer, width, 27) * scale : answer
  const choicesHeight = item.options?.reduce((total, text) => total + (9 + 23 * lineCount(text, width * 0.8)) * scale, 0) ?? 0
  return imageHeight + tableHeight + narrativeHeight + spacing + prompt + responseHeight + choicesHeight
}

/** Enchaîne les questions dans l’espace disponible et respecte les sauts manuels. */
export function splitLogistiquePages(
  page: WorksheetPage,
  { a5 = false, hideChrome = false, fontScale = 1, evaluation = false, firstPageHasHeader = true }:
    LogistiquePageLayout & { firstPageHasHeader?: boolean } = {},
): WorksheetPage[] {
  const compactWording = a5 && page.blocks.some((block) => block.items.some((item) => {
    if (item.logistiqueVisualExercise) return true
    if (!item.logistiqueWording || item.logistiqueTable) return false
    if (block.exerciseType.endsWith('-situation')) return true
    return block.exerciseType.endsWith('-maths') && item.prompt === item.logistiqueWording.falc &&
      height(item, true, Math.max(fontScale, 1)) > A5_CONTENT - A5_HEADER - 56
  }))
  if (compactWording || a5 && evaluation && page.items.some((item) => item.logistiqueNarrative)) {
    fontScale = Math.min(fontScale, 1)
  }
  const pages: WorksheetPage[] = []
  let blocks: WorksheetBlock[] = []
  let used = 0
  const a5Header = a5 && logistiquePageHasFalc(page) ? A5_FALC_HEADER : A5_HEADER
  const budget = (pageIndex = pages.length, scale = fontScale) => {
    const hasHeader = !hideChrome && (a5 || (firstPageHasHeader && pageIndex === 0))
    return (a5 ? A5_CONTENT : A4_CONTENT) + (hideChrome ? 45 : 0)
      - (hasHeader ? (a5 ? a5Header : A4_HEADER) + (scale - 1) * 92 : 0)
  }
  const falcHeadingHeight = (heading: FalcHeading) => theoryHeight(heading, (a5 ? 47.7 : 72) / fontScale, fontScale, a5)
  const flush = () => {
    if (!blocks.length) return
    pages.push({ ...page, blocks, items: blocks.flatMap((block) => block.items), isContinuation: pages.length > 0,
      ...(compactWording ? { logistiqueCompactWording: true } : {}),
    })
    blocks = []
    used = 0
  }
  const a5ItemLimit = budget(0) - 56
  for (const [blockIndex, block] of page.blocks.entries()) {
    // Chaque page illustrée reste entière et garde sa position dans une fiche mixte.
    if (block.items[0]?.logistiqueWorkshopPage || block.items[0]?.logistiqueLesson) {
      flush()
      for (const [itemOffset, item] of block.items.entries()) {
        blocks.push({ ...block, sourceBlockIndex: blockIndex, itemOffset, columns: 1, items: [item],
          logistiqueSourceItemCount: block.items.length })
        flush()
      }
      continue
    }
    const glossary = block.items.length > 0 && block.items.every((item) => item.logistiqueGlossaryEntry)
    const glossaryHeadingHeight = glossary ? (a5 ? 29 : 34) + (fontScale - 1) * 45 : 0
    let activeFalcHeading: FalcHeading | undefined
    const firstIdea = block.items.findIndex(({ theoryBlock }) =>
      theoryBlock?.kind === 'heading' && theoryBlock.logistiqueFalcTone)
    const frontMatter = firstIdea > 0 && block.items.slice(0, firstIdea).every(({ theoryBlock }) =>
      theoryBlock?.kind === 'heading' || theoryBlock?.kind === 'note')
      ? 16 + block.items.slice(0, firstIdea).reduce((sum, item) => sum + height(item, a5, fontScale), 0)
      : 0
    const slices = block.items.flatMap<TheoryLayoutSlice>((item, sourceIndex) => {
      const theory = item.theoryBlock
      if (theory?.kind === 'heading') activeFalcHeading = theory.logistiqueFalcTone ? theory : undefined
      const falcHeading = theory?.kind === 'list' || theory?.kind === 'image' ? activeFalcHeading : undefined
      const table = item.logistiqueTable
      const pairCount = item.logistiqueMatching ? item.vocabPairs?.length ?? 0 : 0
      const gradedCalculations = a5 && table?.presentation === 'tableau-donnees' && item.calcAnswer && item.logistiqueAssessment
      if (table && (table.presentation === 'processus-a-completer' || table.presentation === 'tableau-donnees') &&
          table.rows.length > (gradedCalculations ? 3 : 4) &&
          height(item, a5, fontScale) > budget(0, a5 ? Math.min(fontScale, 1) : fontScale) - 70) {
        const middle = Math.ceil(table.rows.length / 2)
        const size = a5 && table.presentation === 'tableau-donnees' ? Math.min(middle, gradedCalculations ? 3 : 5) : middle
        return Array.from({ length: Math.ceil(table.rows.length / size) }, (_, index) => {
          const start = index * size
          const end = Math.min(start + size, table.rows.length)
          return { item, sourceIndex, subquestionRange: { start, end }, isLast: end === table.rows.length }
        })
      }
      if (a5 && pairCount >= 4 && (pairCount > 4 || height(item, true, fontScale) > budget(0, Math.min(fontScale, 1.25)) - 55)) {
        const middle = Math.ceil(pairCount / 2)
        return [
          { item, sourceIndex, subquestionRange: { start: 0, end: middle }, isLast: false },
          { item, sourceIndex, subquestionRange: { start: middle, end: pairCount }, isLast: true },
        ]
      }
      if (table?.questions) {
        const { questions } = table
        const mixed = table.presentation === 'cas-mixte'
        const isPlan = table.presentation === 'plan-3d'
        const compact = mixed || isLogistiqueChartPresentation(table.presentation)
        const scale = a5 ? Math.min(fontScale, compact ? 1 : 1.125) : fontScale
        const limit = budget(0, a5 ? Math.min(fontScale, compact ? 1 : 1.25) : fontScale) - (a5 ? 66 : 55)
        const a5Continuation = limit + (isPlan ? 120 : mixed ? 90 : 40) - (questions.some(({ assessment }) => assessment) ? 32 : 0)
        const fragments: TheoryLayoutSlice[] = []
        const separateSupport = a5 && table.supportOnce &&
          height(sliceLogistiqueTable(item, table, { start: 0, end: 1 }), a5, scale) > limit
        const range = (start: number, end: number): LogistiqueTableRange =>
          separateSupport ? { start, end, hideSupport: true } : { start, end }
        if (separateSupport) fragments.push({ item, sourceIndex, subquestionRange: { start: 0, end: 0 }, isLast: false })
        let start = 0
        for (let end = 2; end <= questions.length; end++) {
          const available = start === 0 && !separateSupport ? limit : a5 ? a5Continuation : budget(1) - 55
          if (height(sliceLogistiqueTable(item, table, range(start, end)), a5, scale) <= available) continue
          fragments.push({ item, sourceIndex, subquestionRange: range(start, end - 1), isLast: false })
          start = end - 1
        }
        if (fragments.length) {
          fragments.push({ item, sourceIndex, subquestionRange: range(start, questions.length), isLast: true })
          return fragments
        }
      }
      // Le tableau du cours complet illustre les six actions du schéma précédent.
      // Les deux éléments restent éditables et un saut explicite reste prioritaire.
      if (theory?.kind === 'image-row' && theory.headers?.length === 2 && theory.cells.length === 6) {
        const previous = block.items[sourceIndex - 1]
        const diagram = previous?.theoryBlock
        if (diagram?.kind === 'image' && diagram.src.includes('log-101-avant-maintenant-schema-') &&
            !(block.tcfPageBreakAfter?.[sourceIndex - 1] ?? previous.theoryPageBreakAfter)) {
          return [{ item, sourceIndex, historyComparison: true, isLast: true }]
        }
      }
      if (a5 && (theory?.kind === 'table' || theory?.kind === 'list' ||
        (theory?.kind === 'image-row' && theory.headers?.length) || (theory?.kind === 'examples' && theory.marker !== 'numeros'))) {
        const introduction = sourceIndex === firstIdea + 1 ? frontMatter : 0
        const maxHeight = theory.kind === 'image-row' ? budget(0) - 32
          : falcHeading ? budget(0) - falcHeadingHeight(falcHeading) - 22 - introduction
          : a5ItemLimit
        const fragments = splitA5Theory(theory, maxHeight, (fragment) =>
          falcHeading && fragment.kind === 'list' ? falcListHeight(fragment, true, fontScale) : a5TheoryHeight(fragment, fontScale))
        if (fragments.length > 1) {
          return fragments.map((theoryBlock, index) => ({ item, sourceIndex, theoryBlock, falcHeading, isLast: index === fragments.length - 1 }))
        }
      }
      return [{ item, sourceIndex, falcHeading, isLast: true }]
    })
    const hasSlices = slices.length !== block.items.length
    const detachedNarratives = new Map<number, string[]>()
    if (evaluation) {
      for (const { item, sourceIndex } of slices) {
        const text = item.logistiqueNarrative
        const width = (a5 ? 53 : 65) / fontScale
        if (text && lineCount(text, width) > (a5 ? 3 : 9)) {
          detachedNarratives.set(sourceIndex, splitNarrative(text, width, a5 ? 8 : 16))
        }
      }
    }
    // L’estimation par caractères laisse une marge aux retours réels et au corrigé imprimé.
    const questionReserve = block.items.some((item) => item.layout !== 'theory')
      ? 12 + (!a5 ? Math.max(0, fontScale - 1) * 200 : 0)
      : 0
    const breakAfter = ({ item, sourceIndex, isLast }: TheoryLayoutSlice) =>
      isLast && (block.tcfPageBreakAfter?.[sourceIndex] ?? item.theoryPageBreakAfter)
    let start = 0
    let overhead = glossary ? glossaryHeadingHeight : block.items.some((item) => item.layout === 'theory') ? 16 : 84 * fontScale
    const append = (end: number) => {
      const slice = slices.slice(start, end)
      const offset = slice[0]?.sourceIndex ?? 0
      blocks.push({
        ...block,
        ...headingForSlice(block, start, block.items),
        sourceBlockIndex: blockIndex,
        logistiqueSourceItemCount: block.items.length,
        itemOffset: offset,
        items: slice.map(({ item }) => item),
        ...(slice.some(part => part.historyComparison) && { logistiqueHistoryComparison: true }),
        ...(slice[0]?.falcHeading && { logistiqueFalcContinuation: slice[0].falcHeading }),
        ...(detachedNarratives.size ? {
          logistiqueDetachedNarratives: slice.flatMap(({ sourceIndex }) => detachedNarratives.has(sourceIndex) ? [sourceIndex] : []),
        } : {}),
        ...(glossary ? { logistiqueGlossaryLength: block.items.length } : {}),
        ...(hasSlices ? {
          logistiqueTheorySlices: slice.map(({ sourceIndex, theoryBlock, subquestionRange, isLast }) => ({ sourceIndex, theoryBlock, subquestionRange, isLast })),
        } : {}),
        ...(wrappedFigures.length ? {
          logistiqueWrappedFigures: wrappedFigures.filter((figure) => figure.start >= start && figure.end <= end)
            .map(({ start: from, end: to, placement }) => ({ start: from - start, end: to - start, placement })),
        } : {}),
        problemDraftGrids: block.problemDraftGrids?.slice(offset, (slice.at(-1)?.sourceIndex ?? -1) + 1),
      })
      start = end
      overhead = 0
    }
    const heights = slices.map(({ item, sourceIndex, theoryBlock, subquestionRange, falcHeading }) => {
      const printable = theoryBlock ? { ...item, theoryBlock }
        : subquestionRange && item.logistiqueMatching ? sliceLogistiqueMatch(item, subquestionRange.start, subquestionRange.end)
        : subquestionRange && item.logistiqueTable ? sliceLogistiqueTable(item, item.logistiqueTable, subquestionRange)
        : detachedNarratives.has(sourceIndex) ? { ...item, logistiqueNarrative: undefined } : item
      const theory = printable.theoryBlock
      const base = falcHeading && theory?.kind === 'list' ? falcListHeight(theory, a5, fontScale)
        : falcHeading && theory?.kind === 'image' ? falcImageHeight(theory, a5, fontScale)
        : height(printable, a5, a5 && item.logistiqueTable?.questions ? Math.min(fontScale, 1.125) : fontScale)
      if (!evaluation || item.layout === 'theory' || item.noPoints) return base
      const criteria = item.logistiqueAssessment?.criteria
      return base + (criteria ? lineCount(criteria, (a5 ? 48 : 65) / fontScale) * 19 * fontScale + 7 : 0) + 16 * fontScale
    })
    const wrappedFigures: NonNullable<WorksheetBlock['logistiqueWrappedFigures']> = []
    const wrappedParagraphs = new Set<number>()
    for (let index = 0; index + 1 < slices.length; index++) {
      const slice = slices[index]!
      const image = slice.item.theoryBlock
      if (image?.kind !== 'image' || (!image.logistiquePlacement && !/-photo-v\d+\.webp$/i.test(image.src)) ||
          breakAfter(slice) || (a5 && fontScale > 1.15)) continue
      const paragraphs: string[] = []
      let estimate: number | undefined
      for (let next = index + 1; next < slices.length && !breakAfter(slices[next - 1]!); next++) {
        const prose = slices[next]!.item.theoryBlock
        if (prose?.kind !== 'paragraph') break
        paragraphs.push(prose.text.replace(/\{\/?g\}/g, ''))
        const measure = measureWrappedFigure(image.caption, paragraphs, a5, fontScale)
        if (a5 && measure.height > a5ItemLimit) {
          paragraphs.pop()
          break
        }
        estimate = measure.height
        if (!measure.roomBeside) break
      }
      const minimumText = image.logistiquePlacement ? 55 : 85
      if (estimate === undefined || paragraphs.join('').length < minimumText) continue
      const end = index + 1 + paragraphs.length
      wrappedFigures.push({ start: index, end, placement: image.logistiquePlacement === 'gauche' ? 'gauche' : 'droite' })
      heights[index] = estimate
      for (let next = index + 1; next < end; next++) {
        wrappedParagraphs.add(next)
        heights[next] = 0
      }
      index = end - 1
    }
    // Photos et légendes côte à côte. Réserver la place des trois rangées avec le schéma.
    for (const [index, part] of slices.entries()) {
      if (!part.historyComparison) continue
      heights[index - 1] = a5 ? 132 : 154
      heights[index] = a5 ? 244 : 262 + Math.max(0, fontScale - 1) * 260
    }
    const withFollowing = [...heights]
    for (let index = slices.length - 2; index >= 0; index--) {
      const slice = slices[index]!
      if (breakAfter(slice)) continue
      const following = slices[index + 1]!
      if (following.historyComparison || slice.item.theoryBlock?.kind === 'heading' || (frontMatter && slice.sourceIndex === firstIdea - 1)) {
        withFollowing[index]! += withFollowing[index + 1]!
      } else if (slice.falcHeading && slice.isLast && slice.item.theoryBlock?.kind === 'list' &&
          following.falcHeading === slice.falcHeading && following.item.theoryBlock?.kind === 'image') {
        const introduction = slice.sourceIndex === firstIdea + 1 ? frontMatter : 0
        if (heights[index]! + heights[index + 1]! + falcHeadingHeight(slice.falcHeading) + introduction <= budget(0) - 16) {
          withFollowing[index]! += heights[index + 1]!
        }
      }
    }
    for (const [index, slice] of slices.entries()) {
      const narrative = detachedNarratives.get(slice.sourceIndex)
      if (narrative) {
        if (index > start) append(index)
        flush()
        for (const [part, text] of narrative.entries()) {
          blocks.push({
            ...block, sourceBlockIndex: blockIndex, itemOffset: slice.sourceIndex,
            title: part === 0 ? 'Contexte de l’histoire' : 'Contexte de l’histoire, suite',
            instruction: '', items: [], pointsPerQuestion: 0, pointsWeights: undefined,
            document: { kind: 'written', text },
            logistiqueDetachedNarratives: [slice.sourceIndex],
          })
          flush()
        }
      }
      const itemHeight = heights[index]!
      const continuation = slice.falcHeading ? falcHeadingHeight({
        ...slice.falcHeading, text: `${slice.falcHeading.text} (suite)`,
      }) : 0
      const previous = slices[index - 1]
      const firstFollowingTitle = slice.falcHeading && previous?.item.theoryBlock === slice.falcHeading && !breakAfter(previous)
      const insideFalcIntro = frontMatter && start === 0 && index > start && slice.sourceIndex <= firstIdea
      if (!slice.historyComparison && !insideFalcIntro && !firstFollowingTitle && !wrappedParagraphs.has(index) && used > 0 &&
        used + overhead + withFollowing[index]! + questionReserve + (index === start ? continuation : 0) > budget()) {
        const previousHeight = heights[index - 1] ?? 0
        const balanceLastQuestion = !slice.item.theoryBlock && index === slices.length - 1 && index - start >= 3
          && previousHeight + itemHeight + questionReserve <= budget(pages.length + 1)
        if (index > start) append(balanceLastQuestion ? index - 1 : index)
        flush()
        overhead = glossary ? glossaryHeadingHeight : overhead
        if (balanceLastQuestion) used = previousHeight
      }
      used += overhead + itemHeight + (index === start ? continuation : 0)
      overhead = 0
      if (breakAfter(slice) || (slice.subquestionRange && !slice.isLast)) {
        append(index + 1)
        flush()
        overhead = glossaryHeadingHeight
      }
    }
    if (start < slices.length || slices.length === 0) append(slices.length)
  }
  flush()
  return pages.length ? pages : [page]
}
