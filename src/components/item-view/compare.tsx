import { renderActivityPrompt } from '@/components/sheet-copy'
import { Fragment } from 'react'
import type { MathItem, PreviewMode } from '@/math/types'
import { formatRelative } from '@/math/relative-practice'
import { parseRelatifNumber } from '@/tpm/libre-parse'
import { renderMathText } from '../math/FractionView'
import { formatOperand } from './algebra'
import { ExerciseFrame } from '../math/ExerciseFrame'

export function EncadrementRow({ item, mode }: { item: MathItem; mode: PreviewMode }) {
  return <NumberIntervalRow values={[formatOperand(item.a), item.prompt, formatOperand(item.b)]} mode={mode} missingMiddle={item.intervalMissingMiddle} />
}

export function NumberIntervalRow({ values, mode, missingMiddle = false, sign = '<' }: {
  values: readonly [string | number, string | number | undefined, string | number]
  mode: PreviewMode
  missingMiddle?: boolean
  sign?: '<' | '>'
}) {
  const filled = mode === 'answers'
  return (
    <div className="encadrement-row" data-missing-middle={missingMiddle || undefined} aria-label="Encadrement">
      {values.map((value, index) => <Fragment key={index}>
        {index > 0 && <span className="encadrement-op">{sign}</span>}
        {missingMiddle === (index === 1)
          ? <span className={`answer-line-field encadrement-blank${filled ? ' filled' : ''}`}>{filled ? value : '\u00a0'}</span>
          : <span className="encadrement-mid">{value}</span>}
      </Fragment>)}
    </div>
  )
}

export function CompareRow({ item, mode }: { item: MathItem; mode: PreviewMode }) {
  const symbols = ['<', '=', '>'] as const
  const left = formatSide(item.left, item.relativeComparison)
  const right = formatSide(item.right, item.relativeComparison)
  if (item.cscTask?.kind === 'compare-line') {
    const show = mode === 'answers'
    return (
      <div className="compare-row school is-line" aria-label="Comparer">
        <span className="compare-side left">{renderMathText(left)}</span>
        <span className={`answer-line-field compare-write${show ? ' filled csc-symbol' : ''}`}>{show ? item.answer : '\u00a0'}</span>
        <span className="compare-side right">{renderMathText(right)}</span>
      </div>
    )
  }
  return (
    <div className="compare-row school" aria-label="Comparer">
      <span className="compare-side left">{renderMathText(left)}</span>
      <div className="compare-choices" role="group" aria-label="Choisissez le symbole correct">
        {symbols.map((sym) => {
          const selected = mode === 'answers' && item.answer === sym
          return (
            <span
              key={sym}
              className={`compare-choice ${selected ? 'selected' : ''}`}
              aria-label={sym}
            >
              <span className="compare-circle">{sym}</span>
            </span>
          )
        })}
      </div>
      <span className="compare-side right">{renderMathText(right)}</span>
    </div>
  )
}

function formatSide(raw = '', relative?: true): string {
  const value = relative ? parseRelatifNumber(raw) : null
  return value == null ? raw : formatRelative(value)
}

export function OrderRow({ item, mode, series, letterOrder = false }: {
  item: MathItem; mode: PreviewMode; series?: number; letterOrder?: boolean
}) {
  const show = mode === 'answers'
  const given = item.sequence ?? []
  const parts = item.placeParts ?? []
  const sep = item.orderOp === '>' ? '>' : '<'
  const slots = Math.max(parts.length, given.length, letterOrder ? 0 : 5)
  const givenLabel = letterOrder ? 'Lettres à ranger' : 'Nombres à ranger'
  const compact = Boolean(item.orderCompact)
  const content = (
    <div className={`order-block${compact ? ' order-compact' : ''}`}>
      {item.prompt && <p className="column-prompt">{renderActivityPrompt(item.prompt)}</p>}
      {item.orderBoxed ? (
        <div className="order-answer-row order-given-boxes" aria-label={givenLabel}>
          {Array.from({ length: slots }, (_, i) => (
            <Fragment key={i}>
              {i > 0 && (
                <span className="order-sep is-ghost" aria-hidden>
                  {sep}
                </span>
              )}
              {given[i] != null ? <span className="order-given-box">{given[i]}</span> : <span />}
            </Fragment>
          ))}
        </div>
      ) : (
        <div className="order-given" aria-label={givenLabel}>
          {given.map((term, index) => (
            <span className="order-given-term" key={`${term}-${index}`}>
              {term}
              {index < given.length - 1 ? <span className="order-given-sep">·</span> : null}
            </span>
          ))}
        </div>
      )}
      <div className="order-answer-row" aria-label="Réponse">
        {Array.from({ length: slots }, (_, i) => (
          <Fragment key={i}>
            {i > 0 && <span className="order-sep">{sep}</span>}
            <span className={`answer-line-field order-blank ${show ? 'filled' : ''}`}>
              {show ? (parts[i] ?? '\u00a0') : '\u00a0'}
            </span>
          </Fragment>
        ))}
      </div>
    </div>
  )
  return series===undefined ? content : <ExerciseFrame title={`Série ${series}`} className="csc-order-series">{content}</ExerciseFrame>
}

export function SequenceRow({ item, mode }: { item: MathItem; mode: PreviewMode }) {
  const blanks = new Set(item.blankIndexes ?? [])
  const answers = item.answer.split(' ; ')
  let blankAt = 0
  const digitsClass =
    item.sequenceDigits === 5 ? ' sequence-digits-5' : item.sequenceDigits ? ` sequence-digits-${item.sequenceDigits}` : ''
  return (
    <div className={`sequence-block${item.cscTask?.kind === 'sequence-hint' ? ' csc-sequence-hint' : ''}`}>
      {item.prompt && <p className={item.cscTask?.kind === 'sequence-hint' ? 'csc-step-hint' : 'column-prompt'}>{renderActivityPrompt(item.prompt)}</p>}
      <div className={`sequence-row${digitsClass}`}>
        {(item.sequence ?? []).map((term, index) => {
          const isBlank = term === '□' || blanks.has(index)
          if (isBlank) {
            const fromAnswer = answers[blankAt++]
            const value =
              mode === 'answers'
                ? (fromAnswer && fromAnswer.length > 0
                    ? fromAnswer
                    : term !== '□'
                      ? term
                      : '')
                : null
            return (
              <span className={`sequence-term blank ${mode === 'answers' ? 'filled' : ''}`} key={index}>
                {value ?? '\u00a0'}
              </span>
            )
          }
          return (
            <span className="sequence-term" key={index}>
              {renderMathText(term)}
            </span>
          )
        })}
      </div>
    </div>
  )
}
