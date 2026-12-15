import { AlgebraResponseBelow, AlgebraToken, tokenizeAlgebra } from './algebra'
import type { ExpressionPractice, TileGroup } from '@/math/expression-practice'
import type { PreviewMode } from '@/math/types'

function Tiles({ group }: { group: TileGroup }) {
  const labels = ['x²', 'x', '1'] as const
  const terms = group.map((count, i) => count ? `${Math.abs(count)} tuile(s) ${count < 0 ? '−' : '+'}${labels[i]}` : '').filter(Boolean)
  return (
    <div className="math-expression-tiles" role="img" aria-label={terms.join(', ') || 'Aucune tuile'}>
      {group.flatMap((count, i) => Array.from({ length: Math.abs(count) }, (_, j) =>
        <span className="math-expression-tile" key={`${i}-${j}`} data-size={i} data-negative={count < 0 || undefined}
          aria-hidden="true">{count < 0 ? '−' : '+'}{labels[i]}</span>,
      ))}
      {terms.length === 0 && <span>0</span>}
    </div>
  )
}

export function CalculationProgram({ factor, change, input, additionFirst, output }: {
  factor: number; change: number; input: string; additionFirst?: boolean; output: string
}) {
  const multiply = `× ${factor < 0 ? `(−${-factor})` : factor}`
  const add = `${change < 0 ? '−' : '+'} ${Math.abs(change)}`
  const operations = additionFirst ? [add, multiply] : [multiply, add]
  return (
    <div className="math-calculation-program" role="img" aria-label={`Entrée ${input}. ${operations.join(', puis ')}. Sortie ${output}.`}>
      <span>{input}</span><span aria-hidden="true">→</span>
      <span>{operations[0]}</span><span aria-hidden="true">→</span>
      <span>{operations[1]}</span><span aria-hidden="true">→</span>
      <span>{output}</span>
    </div>
  )
}

export function ExpressionIllustration({ practice, mode, answer }: { practice: ExpressionPractice; mode: PreviewMode; answer?: string }) {
  switch (practice.kind) {
    case 'bags':
      return (
        <div className="math-expression-collection" role="img"
          aria-label={`${practice.bags} sachet(s) contenant chacun x jetons et ${practice.counters} jeton(s) à côté.`}>
          <div className="math-expression-bags" aria-hidden="true">
            {Array.from({ length: practice.bags }, (_, i) => <span key={i} className="math-expression-bag">x</span>)}
          </div>
          {practice.counters > 0 && <div className="math-expression-counters" aria-hidden="true">
            {Array.from({ length: practice.counters }, (_, i) => <span key={i} />)}
          </div>}
        </div>
      )
    case 'program':
      return <>
        <CalculationProgram factor={practice.factor} change={practice.change} input="x" additionFirst={practice.additionFirst} output="?" />
        <p className="prompt-stack-text">Calculez ensuite pour x = {String(practice.input).replace('-', '−')}.</p>
      </>
    case 'tiles':
      return <div className="math-expression-sum">
        <Tiles group={practice.groups[0]} />
        <span aria-label="plus">+</span>
        <Tiles group={practice.groups[1]} />
      </div>
    case 'rectangle': {
      const { width, height, double } = practice
      const show = mode === 'answers'
      const expression = `(x + ${width}) × ${double ? `(x + ${height})` : height}`
      return (
        <div className="math-expression-rectangle">
          {answer !== undefined && <div className="priority-expression" aria-label="Expression à développer">
            {tokenizeAlgebra(expression).map((token, index) => <AlgebraToken key={index} token={token} />)}
          </div>}
          <table className="math-expression-area" aria-label="Rectangle partagé. Le haut et la gauche indiquent les longueurs des côtés.">
            <thead><tr><td /><th scope="col">x</th><th scope="col">{width}</th></tr></thead>
            <tbody>
              {double && <tr><th scope="row">x</th><td>{show ? 'x²' : ''}</td><td>{show ? `${width === 1 ? '' : width}x` : ''}</td></tr>}
              <tr><th scope="row">{height}</th><td>{show ? `${height === 1 ? '' : height}x` : ''}</td><td>{show ? width * height : ''}</td></tr>
            </tbody>
          </table>
          {answer !== undefined && <AlgebraResponseBelow answer={answer} mode={mode} />}
        </div>
      )
    }
    default:
      return null
  }
}
