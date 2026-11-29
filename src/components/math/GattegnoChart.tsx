import { Fragment } from 'react'
import {
  GATTEGNO_CELLS, gattegnoCellColor, gattegnoCellText,
  type GattegnoChartCells, type GattegnoChartMode,
} from '@/francais/gattegno-chart'

/** Tableau Gattegno — grammaire en couleur (structure pédagogique). */
export function GattegnoChart({ mode = 'labels', cells }: {
  mode?: GattegnoChartMode
  cells?: GattegnoChartCells
}) {
  return (
    <div className={`gattegno-chart mode-${mode}`} role="group" aria-label="Tableau grammaire en couleur">
      <div className="gattegno-grid">
        {GATTEGNO_CELLS.map((cell) => {
          const settings = cells?.[cell.id]
          const text = mode === 'outline' ? '' : settings?.text ?? gattegnoCellText(cell, mode)
          const color = gattegnoCellColor(cell, settings)
          return (
            <Fragment key={cell.id}>
              {cell.id === 'preposition' && !settings?.hidden && !cells?.determinant?.hidden && (
                <div className="gattegno-junction" aria-hidden style={{
                  borderLeftColor: settings?.color ? color : undefined,
                  borderRightColor: settings?.color ? color : undefined,
                  borderBottomColor: settings?.color ? color : undefined,
                  borderTopColor: cells?.determinant?.color,
                }} />
              )}
              {!settings?.hidden && (
                <div
                  className={`gattegno-cell ${cell.className}${mode === 'words' ? ' is-words' : ''}${mode === 'outline' ? ' is-outline' : ''}`}
                  data-chart-cell={cell.id}
                  style={{ borderColor: color }}
                >
                  {text ? <span>{text}</span> : <span className="gattegno-empty">&nbsp;</span>}
                </div>
              )}
            </Fragment>
          )
        })}
      </div>
    </div>
  )
}
