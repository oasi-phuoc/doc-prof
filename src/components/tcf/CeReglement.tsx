import { SheetCopy } from '@/components/sheet-copy'
import { WorksheetImage } from '@/components/WorksheetImage'
import type { PreviewMode } from '@/math/types'
import { REGLEMENT_IMAGE_CHOICES, type ReglementPair } from '@/tcf/ce-reglement'
import type { TcfSheetItem } from '@/tcf/types'

function ReglementImage({ entry }: { entry: ReglementPair }) {
  const showsSign = entry.src.startsWith('/lib/images/tcf/reglement/panneau-')
  const restricted = /^Ne pas\b/.test(entry.text) && !showsSign
  return <span className="tcf-reglement-illustration">
    <WorksheetImage className="tcf-reglement-sign" src={entry.src} alt={entry.text} imageChoices={REGLEMENT_IMAGE_CHOICES} />
    {restricted ? <span className="tcf-reglement-restriction" aria-hidden="true" /> : null}
  </span>
}

export function CeReglement({ signs, descriptions, reversed, mode }: Extract<TcfSheetItem, { kind: 'ce_reglement' }> & { mode: PreviewMode }) {
  const left = reversed ? descriptions : signs
  const right = reversed ? signs : descriptions
  return <div className="tcf-reglement">
    <table className="tcf-reglement-table" aria-label="Images et règles à relier">
      <colgroup><col className="tcf-reglement-outer" /><col /><col /><col className="tcf-reglement-outer" /></colgroup>
      <tbody>
        {left.map((entry, index) => {
          const opposite = right[index]
          return <tr key={entry.id}>
            <td className="tcf-reglement-left">{reversed ? <SheetCopy text={entry.text} /> : <ReglementImage entry={entry} />}</td>
            <td className="tcf-reglement-point is-start" aria-hidden="true"><span>●</span></td>
            <td className="tcf-reglement-point is-end" aria-hidden="true"><span>●</span></td>
            <td>{reversed ? <ReglementImage entry={opposite} /> : <SheetCopy text={opposite.text} />}</td>
          </tr>
        })}
      </tbody>
    </table>
    {mode === 'answers' && <svg className="tcf-reglement-lines" viewBox={`0 0 100 ${left.length}`} preserveAspectRatio="none" aria-hidden="true">
      {left.map((entry, index) => <line key={entry.id} x1="0" x2="100" y1={index + 0.5}
        y2={right.findIndex(({ id }) => id === entry.id) + 0.5} vectorEffect="non-scaling-stroke" />)}
    </svg>}
  </div>
}
