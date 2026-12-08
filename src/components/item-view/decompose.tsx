import { fmt } from '@/math/column-arith'
import { decomposeExample } from '@/math/decompose'
import type { DecomposeCalc, DecomposeTerm, PreviewMode } from '@/math/types'
import type { CSSProperties } from 'react'

function shown(value: number, show: boolean): string {
  return show ? fmt(value) : '\u00a0'
}

function Slot({ value, show }: { value: number; show: boolean }) {
  return (
    <span className={`answer-line-field compact decompose-slot${show ? ' filled' : ''}`}>
      {shown(value, show)}
    </span>
  )
}

function Plain({ value, place }: { value: number; place?: 'tens' | 'units' }) {
  return <span className="decompose-num" data-place={place}>{fmt(value)}</span>
}

function Given({ a, op, b }: { a: number; op: string; b: number }) {
  return <span className="decompose-given"><span>{fmt(a)}</span> <span>{op}</span> <span>{fmt(b)}</span> <span>=</span></span>
}

function Terms({
  terms,
  show,
  example,
  grouped,
  colorPlaces = false,
}: {
  terms: DecomposeTerm[]
  show: boolean
  example: boolean
  grouped?: boolean
  colorPlaces?: boolean
}) {
  const piece = (term: DecomposeTerm, key: number) => (
    <span key={key} className="decompose-term">
      {term.op ? <span className="decompose-op">{term.op}</span> : null}
      {example ? <Plain value={term.value} place={colorPlaces ? key < 2 ? 'tens' : 'units' : undefined} />
        : <Slot value={term.value} show={show} />}
    </span>
  )
  if (!grouped) return <>{terms.map(piece)}</>
  return (
    <>
      <span className="decompose-group" data-boxed={colorPlaces || undefined}>
        {piece(terms[0]!, 0)}
        {piece(terms[1]!, 1)}
      </span>
      <span className="decompose-group" data-boxed={colorPlaces || undefined}>
        {piece(terms[2]!, 2)}
        {piece(terms[3]!, 3)}
      </span>
    </>
  )
}

export function DecomposeView({
  calc,
  mode,
  example = false,
}: {
  calc: DecomposeCalc
  mode: PreviewMode
  example?: boolean
}) {
  const show = example || mode === 'answers'
  return (
    <span className={`decompose-line${example ? ' is-example' : ''}`}
      style={{ '--decompose-pairs': calc.parts.length + calc.partials.length } as CSSProperties}>
      <Given a={calc.a} op={calc.op} b={calc.b} />
      <Terms terms={calc.parts} show={show} example={example} grouped={example} colorPlaces={example && calc.op === '+'} />
      <span className="decompose-op">=</span>
      <Terms terms={calc.partials} show={show} example={example} />
      <span className="decompose-op">=</span>
      {example ? <Plain value={calc.result} /> : <Slot value={calc.result} show={show} />}
    </span>
  )
}

export function DecomposeExample({ op }: { op: '+' | '−' }) {
  return (
    <p className="decompose-example" aria-label="Exemple">
      <DecomposeView calc={decomposeExample(op)} mode="answers" example />
    </p>
  )
}

export function DecomposeFormula({ formula, missing = [], mode, example = false }: {
  formula: readonly (number | string)[]; missing?: readonly number[]; mode: PreviewMode; example?: boolean
}) {
  const givenEnd = formula.findIndex(part => typeof part === 'string' && part.trim() === '=') + 1
  const [a, op, b] = formula
  return <span className={`decompose-line${example ? ' is-example' : ''}`}
    style={{ '--decompose-pairs': (formula.length - givenEnd - 1) / 2 } as CSSProperties}>
    {givenEnd === 4 && typeof a === 'number' && typeof b === 'number' && typeof op === 'string'
      ? <Given a={a} op={op.trim()} b={b} />
      : <span className="decompose-given">{formula.slice(0, givenEnd).join('')}</span>}
    {formula.slice(givenEnd).map((part, index) => {
      const position = givenEnd + index
      if (typeof part === 'string') return <span key={position} className="decompose-op">{part.trim()}</span>
      return missing.includes(position) ? <Slot key={position} value={part} show={mode === 'answers'} />
        : <Plain key={position} value={part} place={example && position === 6 ? 'tens' : example && position === 8 ? 'units' : undefined} />
    })}
  </span>
}

export function DecomposeFormulaExample({ calculation }: { calculation: string }) {
  const formula = calculation.split(/(\d+)/).filter(Boolean).map(part => /^\d+$/.test(part) ? Number(part) : part)
  return <p className="decompose-example" aria-label="Exemple"><DecomposeFormula formula={formula} mode="answers" example /></p>
}

export function DecomposeBlock({ item, mode }: { item: { decompose?: DecomposeCalc }; mode: PreviewMode }) {
  if (!item.decompose) return null
  return <DecomposeView calc={item.decompose} mode={mode} />
}
