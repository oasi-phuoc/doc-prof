import type { MathItem, WorksheetBlock, WorksheetPage } from '@/math/types'

function hasPrintedAudio(item: MathItem): boolean {
  return Boolean(item.vocabEntries?.some(({ audioSrc }) => audioSrc) ||
    item.syllableCompletes?.some(({ audioSrc }) => audioSrc) || item.syllableSoundQrOnly ||
    item.syllablePronounceRows?.some(({ audioSrc }) => audioSrc) || item.audioOrder?.clips.some(({ audioSrc }) => audioSrc) ||
    item.optionAudioSrcs?.some(Boolean) && !item.optionImages?.some(Boolean) ||
    item.audioMatchRows?.some(({ audioSrc }) => audioSrc))
}

function splitItem(item: MathItem, scale: number): MathItem[] {
  function rows<T>(values: readonly T[], columns: number, maxRows: number, slice: (rows: T[], offset: number) => MathItem) {
    const capacity = Math.max(1, columns) * Math.max(1, Math.floor(maxRows / scale))
    if (values.length <= capacity) return [item]
    const result: MathItem[] = []
    for (let offset = 0; offset < values.length; offset += capacity) {
      result.push(slice(values.slice(offset, offset + capacity), offset))
    }
    return result
  }

  if (item.layout === 'vocab-table' && item.vocabEntries) {
    const columns = item.vocabCols ?? 4
    return rows(item.vocabEntries, columns, 4, (vocabEntries) => ({
      ...item, vocabEntries, vocabRows: Math.ceil(vocabEntries.length / columns),
    }))
  }
  if (item.layout === 'syllable-complete' && item.syllableCompletes) {
    const columns = item.vocabCols ?? 2
    return rows(item.syllableCompletes, columns, 3, (syllableCompletes) => ({
      ...item, syllableCompletes, vocabRows: Math.ceil(syllableCompletes.length / columns),
    }))
  }
  if (item.layout === 'syllable-sound' && item.syllableSoundQrOnly && item.syllableSoundItems) {
    return rows(item.syllableSoundItems, item.letterGridCols ?? 3, 2, (syllableSoundItems, audioRowOffset) => ({
      ...item, syllableSoundItems, audioRowOffset,
    }))
  }
  if (item.layout === 'syllable-pronounce' && item.syllablePronounceRows) {
    return rows(item.syllablePronounceRows, item.letterGridCols ?? 1, 3, (syllablePronounceRows) => ({
      ...item, syllablePronounceRows,
    }))
  }
  if (item.layout === 'listen-check' && item.options && item.optionAudioSrcs?.some(Boolean) && !item.optionImages?.length) {
    return rows(item.options, item.letterGridCols ?? 3, 4, (options, audioRowOffset) => ({
      ...item, options, audioRowOffset, optionAudioSrcs: item.optionAudioSrcs?.slice(audioRowOffset, audioRowOffset + options.length),
    }))
  }
  return [item]
}

function blockPages(block: WorksheetBlock, scale: number): MathItem[][] {
  const items = block.items.flatMap((item) => splitItem(item, scale).map((part) => [part]))
  if (!block.items.some((item) => item.audioOrder?.clips.length)) {
    return items.length === block.items.length ? [block.items] : items
  }
  // Une série conserve ses pistes et les réponses correspondantes sur la même moitié.
  return items
}

/** Met les activités audio sur des demi-pages complètes avant l'impression en double A5. */
export function paginateSoutienAudioA5(sheet: WorksheetPage, fontScale = 1): WorksheetPage[] | null {
  if (sheet.worksheetPaper !== 'a5' || (sheet.domain !== 'soutien-fr' && sheet.domain !== 'alphabetisation') ||
      !sheet.items.some(hasPrintedAudio)) return null
  const scale = Math.max(1, fontScale)
  const blocks = sheet.blocks.flatMap((block, index) => blockPages(block, scale).map((items, part) => ({
    ...block, items, sourceBlockIndex: block.sourceBlockIndex ?? index,
    title: part === 0 ? block.title : `${block.title} (suite)`,
  })))
  if (blocks.length < 2) return null
  return blocks.map((block, index) => ({
    ...sheet, blocks: [block], items: block.items, isContinuation: index > 0,
  }))
}
