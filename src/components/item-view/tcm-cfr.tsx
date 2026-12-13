import { renderActivityPrompt } from '@/components/sheet-copy'
import { useMemo } from 'react'
import type { MathItem, PreviewMode } from '@/math/types'
import { mirrorPoint, type GridPt } from '@/tcm-cfr/symetrie'
import { GridReproductionBlock, CscLengthBlock } from './tcm-csc'
import { RasterDiagram } from '@/components/math/RasterDiagram'

/**
 * Dictée audio TCM CFR (ex. 1–2) : uniquement la zone de réponse sur la fiche.
 * Écoute / téléchargement via le bouton de la barre d’aperçu (à côté de Générer).
 */
export function AudioDictationBlock({
  item,
  mode,
}: {
  item: MathItem
  mode: PreviewMode
}) {
  const show = mode === 'answers'
  const task=item.cscTask
  const answer=task?.kind==='calculation-audio'?`${task.a} ${task.operation} ${task.b} = ${item.answer}`:item.answer
  return (
    <div className="tcm-cfr-audio-dictation">
      <span className={`answer-line-field ${show ? 'filled' : ''}`}>
        {show ? answer : '\u00a0'}
      </span>
    </div>
  )
}

function toSvg(p: GridPt, cols: number, rows: number, size: number, pad: number) {
  const cell = (size - 2 * pad) / Math.max(cols, rows)
  return {
    x: pad + p.x * cell,
    y: pad + (rows - p.y) * cell,
  }
}

export function SymmetryGridBlock({
  item,
  mode,
}: {
  item: MathItem
  mode: PreviewMode
}) {
  const show = mode === 'answers'
  const tpl = item.symmetryFigure
  const mirrorPolys = useMemo(() => {
    if (!tpl) return []
    return tpl.polylines.map((poly) => poly.map((p) => mirrorPoint(p, tpl.axisX)))
  }, [tpl])
  const mirrorDots = useMemo(() => {
    if (!tpl?.dots) return []
    return tpl.dots.map((p) => mirrorPoint(p, tpl.axisX))
  }, [tpl])
  if (item.cscTask?.kind === 'copy' || item.gridRotation) {
    return <GridReproductionBlock item={item} mode={mode} />
  }
  if (!tpl) return null
  const size = 280
  const pad = 12
  const cell = (size - 2 * pad) / Math.max(tpl.cols, tpl.rows)
  const axisColor = 'var(--purple, #5b3a8c)'
  const dotR = Math.max(2.2, cell * 0.18)

  const drawPoly = (poly: GridPt[], key: string, className: string) => {
    if (poly.length === 0) return null
    const d = poly
      .map((p, i) => {
        const s = toSvg(p, tpl.cols, tpl.rows, size, pad)
        return `${i === 0 ? 'M' : 'L'}${s.x},${s.y}`
      })
      .join(' ')
    return <path key={key} d={d} className={className} fill="none" />
  }

  const drawDot = (p: GridPt, key: string, className: string) => {
    const s = toSvg(p, tpl.cols, tpl.rows, size, pad)
    return <circle key={key} cx={s.x} cy={s.y} r={dotR} className={className} />
  }

  return (
    <div className="tcm-cfr-symmetry">
      {item.prompt ? <p className="column-prompt">{renderActivityPrompt(item.prompt)}</p> : null}
      <RasterDiagram
        className="tcm-cfr-symmetry-svg"
        viewBox={`0 0 ${size} ${size * (tpl.rows / tpl.cols)}`}
        role="img"
        aria-label="Quadrillage de symétrie axiale"
      >
        {Array.from({ length: tpl.cols + 1 }, (_, i) => {
          const x = pad + i * cell
          return (
            <line
              key={`v${i}`}
              x1={x}
              y1={pad}
              x2={x}
              y2={pad + tpl.rows * cell}
              className="tcm-cfr-grid-line"
            />
          )
        })}
        {Array.from({ length: tpl.rows + 1 }, (_, j) => {
          const y = pad + j * cell
          return (
            <line
              key={`h${j}`}
              x1={pad}
              y1={y}
              x2={pad + tpl.cols * cell}
              y2={y}
              className="tcm-cfr-grid-line"
            />
          )
        })}
        <line
          x1={pad + tpl.axisX * cell}
          y1={pad}
          x2={pad + tpl.axisX * cell}
          y2={pad + tpl.rows * cell}
          stroke={axisColor}
          strokeWidth={2.5}
        />
        {tpl.polylines.map((poly, i) => drawPoly(poly, `src-${i}`, 'tcm-cfr-figure-line'))}
        {(tpl.dots ?? []).map((p, i) => drawDot(p, `src-dot-${i}`, 'tcm-cfr-figure-dot'))}
        {show
          ? mirrorPolys.map((poly, i) => drawPoly(poly, `img-${i}`, 'tcm-cfr-figure-image'))
          : null}
        {show
          ? mirrorDots.map((p, i) => drawDot(p, `img-dot-${i}`, 'tcm-cfr-figure-dot-image'))
          : null}
      </RasterDiagram>
    </div>
  )
}

function MeasuredSegment({ mm, slope, color, showLength }: { mm: number; slope: number; color: string; showLength: boolean }) {
  const angle = Math.atan(slope)
  const dx = mm * Math.cos(angle)
  const dy = mm * Math.sin(angle)
  const pad = 1.2
  const height = Math.abs(dy) + pad * 2
  const y1 = dy >= 0 ? height - pad : pad
  const y2 = dy >= 0 ? pad : height - pad
  const label = showLength ? `Segment de ${mm} millimètres` : 'Segment à mesurer'
  return (
    <RasterDiagram className={`tcm-cfr-segment-line${slope ? ' is-sloped' : ''}`} data-length-mm={mm}
      viewBox={`0 0 ${dx} ${height}`} width={`${dx}mm`} height={`${height}mm`} role="img" aria-label={label}>
      <line x1="0" y1={y1} x2={dx} y2={y2} stroke={color} strokeWidth="0.7" strokeLinecap="butt" />
    </RasterDiagram>
  )
}

const SEGMENT_LETTERS = ['a', 'b', 'c'] as const

export function SegmentMeasureBlock({
  item,
  mode,
}: {
  item: MathItem
  mode: PreviewMode
}) {
  const show = mode === 'answers'
  const segments = item.segments ?? []
  const qPrompts = item.options ?? []
  const answers = (item.answer ?? '').split(';').map((s) => s.trim())

  const drawing = (
      <div className="tcm-cfr-segment-frame">
        {segments.map((seg, i) => {
          const cscLength = item.cscTask?.kind === 'length-table' ? item.cscTask : undefined
          const letter = cscLength ? String.fromCharCode(65 + i) : SEGMENT_LETTERS[i] ?? String.fromCharCode(97 + i)
          const palette = ['#23723b', '#174eae', '#b52335', '#aa5811']
          const colorIndex = cscLength?.colors?.[i] ?? i
          const color = cscLength ? `var(--csc-segment-${colorIndex}, ${palette[colorIndex % palette.length]})` : 'var(--ink)'
          return (
            <div className="tcm-cfr-segment-row" key={`seg-${i}`}>
              <span className="tcm-cfr-segment-num">{letter}.</span>
              <div className="tcm-cfr-segment-line-wrap">
                <MeasuredSegment showLength={show} mm={seg.mm} slope={seg.slope ?? 0} color={color} />
              </div>
              <span className="tcm-cfr-segment-answer">
                <span className={`answer-line-field compact ${show ? 'filled' : ''}`}>
                  {show ? seg.display : '\u00a0'}
                </span>
                <span className="tcm-cfr-segment-unit">{seg.unit}</span>
              </span>
            </div>
          )
        })}
      </div>
  )
  if (item.cscTask?.kind==='length-table') return <CscLengthBlock item={item} mode={mode}>{drawing}</CscLengthBlock>
  return (
    <div className="tcm-cfr-segments">
      {drawing}
      {qPrompts.map((q, qi) => (
        <div className="tcm-cfr-segment-q-line" key={`q-${qi}`}>
          <span className="tcm-cfr-segment-q-num" aria-hidden>
            {qi + 1}.
          </span>
          <p className="prompt-stack-text">{renderActivityPrompt(q)}</p>
          <span
            className={`answer-line-field compact tcm-cfr-segment-q-answer${show ? ' filled' : ''}`}
            aria-label={`Réponse question ${qi + 1}`}
          >
            {show ? answers[qi] || '\u00a0' : '\u00a0'}
          </span>
        </div>
      ))}
    </div>
  )
}

function cellCenter(
  cell: string,
  cols: string[],
  rows: number[],
  width: number,
  height: number,
  pad: number,
) {
  const letter = cell[0]!
  const num = Number(cell.slice(1))
  const ci = cols.indexOf(letter)
  const ri = rows.indexOf(num)
  const cw = (width - 2 * pad) / cols.length
  const rh = (height - 2 * pad) / rows.length
  return {
    x: pad + (ci + 0.5) * cw,
    y: pad + (rows.length - 1 - ri + 0.5) * rh,
    cw,
    rh,
  }
}

/** Décalage d’étiquette pour éviter les chevauchements (ordre de priorité). */
function metroLabelOffsets(
  map: NonNullable<MathItem['metroMap']>,
  width: number,
  height: number,
  pad: number,
): Map<string, { dx: number; dy: number; boxW: number }> {
  const placed: Array<{ id: string; x: number; y: number; w: number; h: number }> = []
  const out = new Map<string, { dx: number; dy: number; boxW: number }>()
  const candidates = [
    { dx: 0, dy: -16 },
    { dx: 0, dy: 14 },
    { dx: 22, dy: -4 },
    { dx: -22, dy: -4 },
    { dx: 18, dy: 12 },
    { dx: -18, dy: 12 },
    { dx: 0, dy: -28 },
    { dx: 0, dy: 26 },
  ]
  for (const line of map.lines) {
    const anchor = cellCenter(line.cells[0]!, map.cols, map.rows, width, height, pad)
    const boxW = Math.max(48, 12 + line.name.length * 6.2)
    const boxH = 13
    let best = candidates[0]!
    for (const cand of candidates) {
      const x = anchor.x + cand.dx
      const y = anchor.y + cand.dy
      const box = { x: x - boxW / 2, y: y - boxH / 2, w: boxW, h: boxH }
      const hits = placed.some(
        (p) =>
          box.x < p.x + p.w + 2 &&
          box.x + box.w + 2 > p.x &&
          box.y < p.y + p.h + 2 &&
          box.y + box.h + 2 > p.y,
      )
      if (!hits) {
        best = cand
        placed.push({ id: line.id, ...box })
        break
      }
      if (cand === candidates[candidates.length - 1]) {
        placed.push({ id: line.id, x: box.x, y: box.y, w: box.w, h: box.h })
      }
    }
    out.set(line.id, { ...best, boxW })
  }
  return out
}

export function MetroMapBlock({
  item,
  mode,
}: {
  item: MathItem
  mode: PreviewMode
}) {
  const show = mode === 'answers'
  const map = item.metroMapHidden ? undefined : item.metroMap
  const questions = item.metroQuestions ?? []
  if (!map && questions.length === 0) return null
  const width = 420
  const height = 280
  const pad = 28
  const labelPos = map ? metroLabelOffsets(map, width, height, pad) : new Map()

  return (
    <div className="tcm-cfr-metro">
      {map ? <RasterDiagram className="tcm-cfr-metro-svg" viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Plan de métro">
        {/* Grille */}
        {map.cols.map((col, ci) => {
          const x = pad + (ci + 0.5) * ((width - 2 * pad) / map.cols.length)
          return (
            <text key={`c-${col}`} x={x} y={pad - 10} textAnchor="middle" className="tcm-cfr-metro-label">
              {col}
            </text>
          )
        })}
        {map.rows.map((row, ri) => {
          const y = pad + (map.rows.length - 1 - ri + 0.5) * ((height - 2 * pad) / map.rows.length)
          return (
            <text key={`r-${row}`} x={pad - 12} y={y + 4} textAnchor="end" className="tcm-cfr-metro-label">
              {row}
            </text>
          )
        })}
        {map.cols.map((_, ci) =>
          map.rows.map((_, ri) => {
            const cw = (width - 2 * pad) / map.cols.length
            const rh = (height - 2 * pad) / map.rows.length
            return (
              <rect
                key={`cell-${ci}-${ri}`}
                x={pad + ci * cw}
                y={pad + ri * rh}
                width={cw}
                height={rh}
                className="tcm-cfr-metro-cell"
              />
            )
          }),
        )}
        {map.lines.map((line) => {
          const pts = line.cells.map((c) => cellCenter(c, map.cols, map.rows, width, height, pad))
          const d = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ')
          return (
            <g key={line.id}>
              <path d={d} fill="none" stroke={line.color} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" />
              {pts.map((p, i) => (
                <circle key={`${line.id}-n${i}`} cx={p.x} cy={p.y} r={3.5} fill={line.color} stroke="#fff" strokeWidth={1} />
              ))}
            </g>
          )
        })}
        {map.lines.map((line) => {
          const anchor = cellCenter(line.cells[0]!, map.cols, map.rows, width, height, pad)
          const off = labelPos.get(line.id) ?? { dx: 0, dy: -16, boxW: 56 }
          const lx = anchor.x + off.dx
          const ly = anchor.y + off.dy
          return (
            <g key={`${line.id}-label`}>
              <rect
                x={lx - off.boxW / 2}
                y={ly - 7}
                width={off.boxW}
                height={13}
                rx={2}
                fill="#fff"
                stroke={line.color}
                strokeWidth={1.2}
              />
              <text x={lx} y={ly + 3} textAnchor="middle" className="tcm-cfr-metro-station" fill={line.color}>
                {line.name}
              </text>
            </g>
          )
        })}
      </RasterDiagram> : null}
      {questions.length > 0 ? <ol className="tcm-cfr-metro-questions">
        {questions.map((q, i) => (
          <li key={`mq-${i}`}>
            <div className="tcm-cfr-metro-q-head">
              <span className="tcm-cfr-metro-q-num" aria-hidden>
                {q.n ?? i + 1}.
              </span>
              <p className="prompt-stack-text">{renderActivityPrompt(q.prompt)}</p>
            </div>
            <span className={`answer-line-field ${show ? 'filled' : ''}`}>
              {show ? q.answer : '\u00a0'}
            </span>
          </li>
        ))}
      </ol> : null}
    </div>
  )
}
