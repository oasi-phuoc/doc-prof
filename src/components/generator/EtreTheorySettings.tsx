import { ActivityResetButton } from './ActivityResetButton'
import {
  etreCardWidth, etreColumnWidths, etreExampleGap, etreLayoutValue, etreTableColumns,
  type EtreTable, type EtreTheoryLayout,
} from '@/grammaire/theory/etre-layout'
import { RangeSetting } from './RangeSetting'
import { TheoryTableWidthFields } from './TheoryTableWidthFields'

export function EtreTheorySettings({ layout, onChange }: {
  layout?: EtreTheoryLayout
  onChange: (layout: EtreTheoryLayout) => void
}) {
  const update = (patch: Partial<EtreTheoryLayout>) => onChange({ ...layout, ...patch })
  const arrow = layout?.exampleArrow !== false

  return (
    <div className="settings-section">
      <details className="libre-theory-block" open>
        <summary>Cartes et exemples</summary>
        <RangeSetting label="Largeur de la rangée de cartes" min={etreCardWidth.min} max={etreCardWidth.max} unit="%"
          value={etreLayoutValue(layout?.cardWidthPercent, etreCardWidth)}
          onChange={cardWidthPercent => update({ cardWidthPercent })}
          onReset={layout?.cardWidthPercent == null ? undefined : () => update({ cardWidthPercent: undefined })} />
        <RangeSetting label="Espace entre le libellé et l’exemple" min={etreExampleGap.min} max={etreExampleGap.max}
          value={etreLayoutValue(layout?.exampleGapPx, etreExampleGap)}
          onChange={exampleGapPx => update({ exampleGapPx })}
          onReset={layout?.exampleGapPx == null ? undefined : () => update({ exampleGapPx: undefined })} />
        <div className="mode-toggle-block">
          <b>Flèche entre le libellé et l’exemple</b>
          <div className="mode-toggle is-2" role="group" aria-label="Flèche entre le libellé et l’exemple">
            <button type="button" className={arrow ? 'active' : undefined} aria-pressed={arrow}
              onClick={() => update({ exampleArrow: true })}>Afficher</button>
            <button type="button" className={arrow ? undefined : 'active'} aria-pressed={!arrow}
              onClick={() => update({ exampleArrow: false })}>Masquer</button>
          </div>
        </div>
      </details>
      <details className="libre-theory-block">
        <summary>Largeur des colonnes (%)</summary>
        {(Object.keys(etreTableColumns) as EtreTable[]).map(table => {
          const { headers, label } = etreTableColumns[table]
          return <TheoryTableWidthFields key={table} label={label}
            block={{ kind: 'table', headers: [...headers], rows: [], columnWidths: etreColumnWidths(table, layout) }}
            onChange={widths => update({ columnWidths: { ...layout?.columnWidths, [table]: widths } })} />
        })}
        {layout?.columnWidths && <ActivityResetButton label="Rétablir la largeur des colonnes"
          onReset={() => update({ columnWidths: undefined })} />}
      </details>
    </div>
  )
}
