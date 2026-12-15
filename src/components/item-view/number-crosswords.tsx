import { renderWorksheetNumerals } from '@/components/sheet-copy'
import type { NumberCrosswordSeries } from '@/math/number-crosswords'

export function NumberCrosswordsView({ series, show }: { series: NumberCrosswordSeries; show: boolean }) {
  return <div className="number-crosswords" data-number-crossword={series.number}>
    <h3>Série {renderWorksheetNumerals(String(series.number))}</h3>
    {series.grids.map((grid, index) => <section className="number-crossword" key={index}>
      <h4>Grille {renderWorksheetNumerals(String(index + 1))}</h4>
      <div className="number-crossword-content">
        <div className="number-crossword-clues">
          {([['Horizontalement', grid.horizontal], ['Verticalement', grid.vertical]] as const).map(([label, clues]) =>
            <div key={label}><strong>{label}</strong><dl>{clues.map(clue => <div key={clue.label}>
              <dt>{clue.label}</dt><dd>{renderWorksheetNumerals(clue.text)}</dd>
            </div>)}</dl></div>)}
        </div>
        <table aria-label={`Quadrillage ${index + 1}`} className="number-crossword-table">
          <thead><tr><td />{['E', 'F', 'G', 'H'].map(label => <th scope="col" key={label}>{label}</th>)}</tr></thead>
          <tbody>{['A', 'B', 'C', 'D'].map((label, row) => <tr key={label}>
            <th scope="row">{label}</th>
            {grid.cells.slice(row * 4, row * 4 + 4).map((digit, column) =>
              <td key={column} data-blocked={digit === null || undefined} aria-label={digit === null ? 'Case grise' : undefined}>
                {digit !== null && show ? <strong>{digit}</strong> : null}
              </td>)}
          </tr>)}</tbody>
        </table>
      </div>
    </section>)}
  </div>
}
