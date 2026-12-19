import { ActivityResetButton } from './ActivityResetButton'
import type { GrammarTheoryBlock } from '@/francais/grammar-theory'
import { theoryStudyRole } from '@/francais/theory-study'
import type { MathItem } from '@/math/types'
import { mathStudyWords } from '@/math/study-words'
import { TheoryTableWidthFields } from './TheoryTableWidthFields'

type StudyTable = { id: string; label: string; block: Extract<GrammarTheoryBlock, { kind: 'table' }> }

export function studyTheoryTables(items: readonly MathItem[], mathStudy: boolean): StudyTable[] {
  const tables = new Map<string, StudyTable>()
  for (const item of items) {
    const block = item.theoryBlock
    if (block?.kind === 'table' && item.prompt && item.grammarStudy?.strict) {
      const id = item.prompt
      const label = theoryStudyRole(item) === 'words' ? 'Mots' : block.caption || block.headers.join(' / ').replace(/\{\/?[a-z]+\}/giu, '')
      tables.set(id, { id, label, block })
    } else if (mathStudy && item.mathTheory && (item.mathTheory.additionSheet || item.mathTheory.words.length)) {
      const id = item.mathTheory.title
      tables.set(id, { id, label: `Mots · ${id}`, block: mathStudyWords(item.mathTheory) })
    }
  }
  return [...tables.values()].filter(({ block }) => Math.max(block.headers.length, ...block.rows.map(row => row.length)) > 1)
}

export function StudyTheoryTableSettings({ tables, widths, onChange }: {
  tables: readonly StudyTable[]
  widths?: Record<string, number[]>
  onChange: (widths: Record<string, number[]> | undefined) => void
}) {
  return <div className="settings-section">
    <details className="libre-theory-block">
      <summary>Largeur des colonnes (%)</summary>
      {tables.map(({ id, label, block }) => <TheoryTableWidthFields key={id} block={block} label={label}
        onChange={columns => onChange({ ...widths, [id]: columns })} />)}
      {widths && <ActivityResetButton label="Rétablir la largeur des colonnes" onReset={() => onChange(undefined)} />}
    </details>
  </div>
}
