import { fmt } from '@/math/column-arith'
import { formatRelative } from '@/math/relative-practice'
import type { MathItem } from '@/math/types'

export function NumberLinePractice({ line, reference = false }: { line: NonNullable<MathItem['numberLine']>; reference?: boolean }) {
  const { start, step, intervals, target, labelAt, signed, from } = line
  const format = signed ? formatRelative : fmt
  const valueAt = (i: number) => start + step * i
  const distance = from == null ? 0 : Math.abs(target - from)
  const label = from != null
    ? `Droite graduée. Départ en ${format(valueAt(from))}. Déplacement de ${distance} pas ${target < from ? 'à gauche' : 'à droite'}. ${reference ? `Arrivée en ${format(valueAt(target))}.` : 'Quel est le nombre d’arrivée ?'}`
    : reference
      ? `Droite graduée de ${format(start)} à ${format(valueAt(intervals))}, par pas de ${fmt(step)}.`
      : `Droite graduée. Le premier trait indique ${format(start)}. Le trait numéro ${labelAt + 1} indique ${format(valueAt(labelAt))}. Quel nombre indique le trait numéro ${target + 1} ?`
  return (
    <div
      className={`math-number-line${signed ? ' math-number-line-signed' : ''}`}
      style={{ gridTemplateColumns: `repeat(${intervals + 1}, minmax(0, 1fr))` }}
      role="img"
      aria-label={label}
    >
      {from != null && from !== target && <span aria-hidden="true" className="math-relative-move"
        data-direction={target > from ? 'right' : 'left'}
        style={{ left: `${100 * (Math.min(from, target) + 0.5) / (intervals + 1)}%`, width: `${100 * distance / (intervals + 1)}%` }} />}
      {Array.from({ length: intervals + 1 }, (_, i) => (
        <span key={i} className="math-number-tick" aria-hidden="true">
          <span className="math-number-tick-pointer">{!reference && from == null && i === target ? '↓' : ''}</span>
          <span className="math-number-tick-mark" data-arrival={from != null && i === target || undefined} />
          <span className="math-number-tick-label">{reference || (from == null ? i === 0 || i === labelAt : i === from) ? format(valueAt(i)) : ''}</span>
        </span>
      ))}
    </div>
  )
}

export function FunctionValueTable({ pairs, show }: { pairs: NonNullable<MathItem['functionPairs']>; show?: boolean }) {
  return (
    <table className="math-function-values" aria-label="Tableau de valeurs">
      <tbody>
        <tr><th scope="row">x</th>{pairs.map(({ x, hiddenX }) => <td key={x}>{hiddenX && !show ? '\u00a0' : fmt(x)}</td>)}</tr>
        <tr><th scope="row">y</th>{pairs.map(({ x, y, hidden }) => <td key={x}>{hidden && !show ? '\u00a0' : fmt(y)}</td>)}</tr>
      </tbody>
    </table>
  )
}
