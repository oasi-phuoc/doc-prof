import { NumberEntry } from '@/components/generator/NumberEntry'
import type { GrammarTheoryBlock } from '@/francais/grammar-theory'
import { TheoryInlineContent, theoryTableColumns } from '@/components/item-view/theory-marks'

export function TheoryTableWidthFields({ block, label = 'Largeur des colonnes (%)', onChange }: {
  block: Extract<GrammarTheoryBlock, { kind: 'table' }>
  label?: string
  onChange: (columnWidths: number[]) => void
}) {
  const { widths, illustrated } = theoryTableColumns(block)
  if (widths.length < 2) return null

  const weights = widths.map(width => width.endsWith('%') && Number.parseFloat(width) > 0
    ? Number.parseFloat(width) : 100 / widths.length)
  const total = weights.reduce((sum, weight) => sum + weight, 0)
  const percentages = weights.map(weight => 100 * weight / total)
  return (
    <fieldset>
      <legend>{label}</legend>
      {percentages.map((percentage, index) => {
        const header = illustrated && index === widths.length - 1
          ? block.illustrationLabel || 'Illustration'
          : block.headers[index] || `Colonne ${index + 1}`
        const rounded = Number(percentage.toFixed(2))
        return (
          <label key={`${index}:${rounded}`} className="libre-field is-line">
            <span><TheoryInlineContent text={header} /></span>
            <NumberEntry className="libre-line-input" step="any" defaultValue={rounded}
              onKeyDown={event => { if (event.key === 'Enter') event.currentTarget.blur() }}
              onBlur={event => {
                const value = event.currentTarget.valueAsNumber
                if (!(value > 0 && value < 100)) {
                  event.currentTarget.value = String(rounded)
                  return
                }
                if (value === rounded) return
                const remaining = (100 - value) / (100 - percentage)
                onChange(percentages.map((current, position) => position === index ? value : current * remaining))
              }} />
          </label>
        )
      })}
    </fieldset>
  )
}
