import { functionFormula, functionInputs, functionValue, graphAntecedents, graphLimit, functionSlopeText, slopeInputs, type FunctionExercise, type FunctionRule } from '@/math/function-exercises'
import { renderMathText } from '@/components/math/FractionView'
import { fmt } from '@/math/column-arith'
import type { PreviewMode } from '@/math/types'

type Guides = { inputs: number[]; output: number }

function integerRange(min: number, max: number) {
  return Array.from({ length: max - min + 1 }, (_, index) => min + index)
}

const axisLabel = (value: number) => fmt(value).replace('-', '−')

export function FunctionGraph({ rule, visible = true, guides, markedInputs = [] }: {
  rule: FunctionRule; visible?: boolean; guides?: Guides; markedInputs?: readonly number[]
}) {
  const limit = graphLimit(rule)
  const inputs = integerRange(-limit, limit)
  const outputs = inputs.map(input => functionValue(rule, input))
  const min = Math.floor(Math.min(0, ...outputs, functionValue(rule, rule.shift ?? 0))) - 1
  const max = Math.ceil(Math.max(0, ...outputs, functionValue(rule, rule.shift ?? 0))) + 1
  const span = max - min
  const left = 29, right = 205, top = 14, bottom = 164
  const px = (input: number) => left + (right - left) * (input + limit) / (2 * limit)
  const py = (output: number) => bottom - (bottom - top) * (output - min) / span
  const originX = px(0), originY = py(0)
  const start = functionValue(rule, -limit), end = functionValue(rule, limit)
  const curve = rule.square
    ? `M${left} ${py(start)}Q${originX} ${py(2 * functionValue(rule, 0) - (start + end) / 2)} ${right} ${py(end)}`
    : `M${left} ${py(start)}L${right} ${py(end)}`
  const coordinate = (x: number, y: number) => `(${axisLabel(x)} ; ${axisLabel(y)})`
  const marks = markedInputs.length ? ` Points marqués ${markedInputs.map(x => coordinate(x, functionValue(rule, x))).join(' et ')}.` : ''
  const label = visible
    ? `Graphique de f. Coordonnées entières repérables sur la courbe : ${inputs.map((x, i) => coordinate(x, outputs[i]!)).join(', ')}.${marks}`
    : `Repère vide. L’axe x va de ${axisLabel(-limit)} à ${limit}. L’axe f(x) va de ${axisLabel(min)} à ${max}. Une unité par carreau sur chaque axe.`

  return (
    <svg className="math-function-graph" viewBox="0 0 230 182" role="img" aria-label={label}>
      {integerRange(min, max).map(value => <g key={value}>
        <line className="math-graph-grid" x1={left} x2={right} y1={py(value)} y2={py(value)} />
        {value !== 0 && (span <= 14 || value % 2 === 0) && <text x={left - 4} y={py(value)} dy=".32em" textAnchor="end">{axisLabel(value)}</text>}
      </g>)}
      {inputs.map(value => <g key={value}>
        <line className="math-graph-grid" x1={px(value)} x2={px(value)} y1={top} y2={bottom} />
        <text x={px(value)} y={bottom + 12} textAnchor="middle">{axisLabel(value)}</text>
      </g>)}
      <path className="math-graph-axes" d={`M${left} ${originY}H${right + 8}l-4 -3m4 3l-4 3 M${originX} ${bottom}V${top - 5}l-3 4m3 -4l3 4`} />
      <text x={left - 4} y={originY} dy=".32em" textAnchor="end">0</text>
      <text x={right + 11} y={originY} dy=".33em">x</text>
      <text x={originX + 9} y={top - 4}>f(x)</text>
      {visible && <path className="math-function-curve" d={curve} />}
      {guides && <g className="math-function-guides">
        <line x1={px(Math.min(0, ...guides.inputs))} x2={px(Math.max(0, ...guides.inputs))}
          y1={py(guides.output)} y2={py(guides.output)} />
        {guides.inputs.map(x => <line key={x} x1={px(x)} x2={px(x)} y1={originY} y2={py(guides.output)} />)}
      </g>}
      {[...new Set([...(guides?.inputs ?? []), ...markedInputs])].map(x =>
        <circle key={x} className="math-function-point" cx={px(x)} cy={py(functionValue(rule, x))} r="3" />,
      )}
    </svg>
  )
}

function ValueTable({ rule, first, show }: { rule: FunctionRule; first: number; show: boolean }) {
  const inputs = functionInputs(first)
  return (
    <table className="math-function-values math-function-fill-table" aria-label="Tableau de valeurs de f">
      <tbody>
        <tr><th scope="row">x</th>{inputs.map(x => <td key={x}>{axisLabel(x)}</td>)}</tr>
        <tr><th scope="row">f(x)</th>{inputs.map(x => <td key={x}>{show ? axisLabel(functionValue(rule, x)) : ' '}</td>)}</tr>
      </tbody>
    </table>
  )
}

export function FunctionExerciseVisual({ exercise, mode }: { exercise: FunctionExercise; mode: PreviewMode }) {
  const show = mode === 'answers'
  switch (exercise.kind) {
    case 'table':
    case 'draw':
      return <>
        <p className="prompt-stack-text">f(x) = {renderMathText(functionFormula(exercise.rule))}</p>
        {exercise.fromSlope ? <p>Utilisez la pente {renderMathText(functionSlopeText(exercise.rule))} et l’ordonnée à l’origine {axisLabel(exercise.rule.b)}.</p>
          : <ValueTable rule={exercise.rule} first={exercise.first} show={show} />}
        {exercise.kind === 'draw' && <FunctionGraph rule={exercise.rule} visible={show} />}
      </>
    case 'graph-image':
    case 'graph-inverse': {
      const output = functionValue(exercise.rule, exercise.input)
      const inputs = exercise.kind === 'graph-inverse' ? graphAntecedents(exercise.rule, exercise.input) : [exercise.input]
      return <FunctionGraph rule={exercise.rule} guides={show ? { inputs, output } : undefined} />
    }
    case 'slope':
      return <FunctionGraph rule={exercise.rule} markedInputs={slopeInputs(exercise.rule)} />
    case 'classify':
      if (exercise.form === 'graph') return <FunctionGraph rule={exercise.rule} />
      if (exercise.form === 'table') return <ValueTable rule={exercise.rule} first={-2} show />
      return null
    default:
      return null
  }
}
