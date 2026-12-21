import {
  CHART_CONJ_COORD,
  CHART_CONJ_SUB,
  CHART_WORD_SAMPLES,
  PHRASE_CATEGORY_LABELS,
  PHRASE_COLORS,
} from './phrase-banks'

type CellDefinition = {
  id: string
  category: keyof typeof PHRASE_COLORS
  className: string
  label?: string
  words?: string
}

export const GATTEGNO_CELLS = [
  { id: 'pronom', category: 'pronom', className: 'gattegno-pronoms' },
  { id: 'adverbe', category: 'adverbe', className: 'gattegno-adverbes' },
  { id: 'interjection', category: 'interjection', className: 'gattegno-interjections', label: 'INTERJECTIONS' },
  { id: 'nom', category: 'nom', className: 'gattegno-noms' },
  { id: 'adjectif', category: 'adjectif', className: 'gattegno-adjectifs' },
  { id: 'verbe', category: 'verbe', className: 'gattegno-verbes' },
  { id: 'determinant', category: 'determinant', className: 'gattegno-determinants' },
  { id: 'preposition', category: 'preposition', className: 'gattegno-prepositions' },
  {
    id: 'coordination', category: 'conjonction', className: 'gattegno-conj gattegno-conj-coord',
    label: 'CONJONCTIONS DE COORDINATION', words: CHART_CONJ_COORD,
  },
  {
    id: 'subordination', category: 'conjonction', className: 'gattegno-conj gattegno-conj-sub',
    label: 'CONJONCTIONS DE SUBORDINATION', words: CHART_CONJ_SUB,
  },
] as const satisfies readonly CellDefinition[]

export type GattegnoChartMode = 'labels' | 'words' | 'outline'
export type GattegnoCellId = typeof GATTEGNO_CELLS[number]['id']
export type GattegnoCellSettings = { text?: string; color?: string; hidden?: boolean }
export type GattegnoChartCells = Partial<Record<GattegnoCellId, GattegnoCellSettings>>

export function gattegnoCellLabel(cell: CellDefinition): string {
  return cell.label ?? PHRASE_CATEGORY_LABELS[cell.category].toUpperCase()
}

export function gattegnoCellText(cell: CellDefinition, mode: GattegnoChartMode): string {
  if (mode === 'outline') return ''
  if (mode === 'words') return cell.words ?? CHART_WORD_SAMPLES[cell.category]
  return gattegnoCellLabel(cell)
}

export function gattegnoCellColor(cell: Pick<CellDefinition, 'category'>, settings?: GattegnoCellSettings): string {
  const color = settings?.color
  return color && /^#[a-f\d]{6}$/i.test(color) ? color : PHRASE_COLORS[cell.category]
}
