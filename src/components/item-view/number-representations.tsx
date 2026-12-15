import { countingLineLabel } from '@/math/counting'
import { fmt } from '@/math/column-arith'
import { formatRelative } from '@/math/relative-practice'
import type { MathItem } from '@/math/types'

export function NumberLinePractice({ line, reference = false, show = false }: { line: NonNullable<MathItem['numberLine']>; reference?: boolean; show?: boolean }) {
  const { start, step, intervals, target, labelAt, signed, from } = line
  const format = signed ? formatRelative : fmt
  const valueAt = (i: number) => start + step * i
  const distance = from == null ? 0 : Math.abs(target - from)
  if (from != null) {
    const stride = intervals <= 20 ? 1 : intervals <= 50 ? 5 : 10
    const labelStride = stride === 1 && intervals > 12 ? 2 : stride
    const x = (index: number) => 22 + 388 * index / intervals
    const departure = x(from), arrival = x(target)
    const direction = arrival >= departure ? 1 : -1
    const label = `Droite graduée. Départ en ${format(valueAt(from))}. Déplacement de ${distance} pas ${direction === 1 ? 'à droite' : 'à gauche'}.`
    return <svg className="relative-movement-track" viewBox="0 0 432 50" role="img"
      aria-label={show ? `${label} Arrivée en ${format(valueAt(target))}.` : label}>
      <path className="relative-movement-rail" d="M12 27H420l-6-4m6 4-6 4" />
      {Array.from({ length: intervals + 1 }, (_, index) => {
        const value = valueAt(index)
        if (value % stride !== 0 && index !== from && index !== target) return null
        const position = x(index)
        const labelled = value % labelStride === 0 || index === from
        return <g key={index}>
          <path className="relative-movement-rail" d={`M${position} 24v6`} />
          {labelled && <text x={position} y="42" textAnchor="middle">{countingLineLabel(value, true)}</text>}
        </g>
      })}
      <circle cx={departure} cy="27" r="2.7" className="relative-movement-point" />
      {from !== target && <path className="relative-movement-arrow"
        d={`M${departure} 22V13H${arrival}V23m-3-4 3 4 3-4`} />}
    </svg>
  }
  const label = reference
    ? `Droite graduée de ${format(start)} à ${format(valueAt(intervals))}, par pas de ${fmt(step)}.`
    : `Droite graduée. Le premier trait indique ${format(start)}. Le trait numéro ${labelAt + 1} indique ${format(valueAt(labelAt))}. Quel nombre indique le trait numéro ${target + 1} ?`
  return (
    <div
      className={`math-number-line${signed ? ' math-number-line-signed' : ''}`}
      style={{ gridTemplateColumns: `repeat(${intervals + 1}, minmax(0, 1fr))` }}
      role="img"
      aria-label={label}
    >
      {Array.from({ length: intervals + 1 }, (_, i) => (
        <span key={i} className="math-number-tick" aria-hidden="true">
          <span className="math-number-tick-pointer">{!reference && i === target ? '↓' : ''}</span>
          <span className="math-number-tick-mark" />
          <span className="math-number-tick-label">{reference || (i === 0 || i === labelAt) ? format(valueAt(i)) : ''}</span>
        </span>
      ))}
    </div>
  )
}

export function FunctionValueTable({ pairs, show, proportionTable }: {
  pairs: NonNullable<MathItem['functionPairs']>
  show?: boolean
  proportionTable?: MathItem['proportionTable']
}) {
  const coefficient = proportionTable?.coefficient
  return (
    <table className="math-function-values" aria-label={proportionTable ? 'Tableau de proportionnalité' : 'Tableau de valeurs'}>
      <tbody>
        <tr>
          <th scope="row">x</th>
          {pairs.map(({ x, hiddenX }) => <td key={x}>{hiddenX && !show ? '\u00a0' : fmt(x)}</td>)}
          {coefficient != null && <td className="proportion-factor-cell" rowSpan={2} aria-label="Coefficient de proportionnalité de x vers y">
            {show ? `× ${fmt(coefficient)}` : '\u00a0'}
          </td>}
        </tr>
        <tr><th scope="row">y</th>{pairs.map(({ x, y, hidden }) => <td key={x}>{hidden && !show ? '\u00a0' : fmt(y)}</td>)}</tr>
      </tbody>
    </table>
  )
}
