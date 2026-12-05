import type { ReactNode } from 'react'
import { WorksheetImage } from '@/components/WorksheetImage'
import { WorksheetSettings } from '@/components/generator/WorksheetSettings'
import { GlossaryFigure } from '@/components/math/GlossaryFigure'
import type { WorksheetBlock } from '@/math/types'
import { TheoryInlineContent } from './theory-marks'

type GlossaryRow = {
  key: string | number
  term: string
  definition: ReactNode
  image?: ReactNode
  action?: ReactNode
}

function GlossaryTable({ rows, caption, className = '' }: { rows: GlossaryRow[]; caption?: string; className?: string }) {
  return (
    <table className={`theory-table has-col-head glossary-table${className ? ` ${className}` : ''}`} aria-label="Glossaire">
      {caption && <caption>{caption}</caption>}
      <colgroup>
        <col className="glossary-image-col" />
        <col className="glossary-term-col" />
        <col />
      </colgroup>
      <thead>
        <tr><th scope="col">Image</th><th scope="col">Notion</th><th scope="col">Explication / définition</th></tr>
      </thead>
      <tbody>
        {rows.map(({ key, term, definition, image, action }) => (
          <tr key={key}>
            <td>{image}</td>
            <th scope="row">
              <TheoryInlineContent text={term} />
              {action}
            </th>
            <td>{definition}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export function MathGlossaryTable({ block, caption }: { block: WorksheetBlock; caption?: string }) {
  return <GlossaryTable caption={caption} rows={block.items.flatMap(({ glossary: entry, libreId }, index) => entry ? [{
    key: libreId ?? index,
    term: entry.term,
    definition: <>{entry.definition}{entry.example && <p className="glossary-example">{entry.example}</p>}</>,
    image: entry.figure && <GlossaryFigure id={entry.figure} />,
  }] : [])} />
}

export function LogistiqueGlossaryTable({ block, onBreakAfter }: {
  block: WorksheetBlock
  onBreakAfter?: (index: number) => void
}) {
  const offset = block.itemOffset ?? 0
  const count = block.logistiqueGlossaryLength ?? block.items.length
  const rows = block.items.flatMap(({ logistiqueGlossaryEntry: entry, logistiqueGlossaryFigure: figure, theoryPageBreakAfter, prompt }, index) => entry ? [{
    key: prompt ?? index,
    term: entry.term,
    definition: <TheoryInlineContent text={entry.definition} />,
    image: figure && <figure>
      <WorksheetImage src={figure.src} alt={figure.alt} editable={false} applyOverrides={false} />
      {figure.caption && <figcaption>{figure.caption}</figcaption>}
    </figure>,
    action: onBreakAfter && offset + index < count - 1 && (
      <WorksheetSettings label={entry.term}>
        <button type="button" className="draft-grid-chip logistique-glossary-break no-print"
          aria-pressed={Boolean(block.tcfPageBreakAfter?.[offset + index] ?? theoryPageBreakAfter)}
          aria-label={`Saut de page après ${entry.term}`} onClick={() => onBreakAfter(index)}>
          Saut
        </button>
      </WorksheetSettings>
    ),
  }] : [])
  return <GlossaryTable className="logistique-glossary-table" rows={rows} />
}
