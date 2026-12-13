import { renderActivityPrompt } from '@/components/sheet-copy'
import { Fragment, type CSSProperties } from 'react'
import type { MathItem, PreviewMode } from '@/math/types'
import { decimalPlacesOf } from '@/math/column-arith'

const placeLabels = ['Unités', 'Dizaines', 'Centaines']

function DigitRow({
  digits,
  empty,
  showAnswer,
  answerDigits,
  carry,
  decimalPlaces = 0,
  showDecimalComma = false,
  commaAfter,
}: {
  digits?: string[]
  empty?: boolean
  showAnswer?: boolean
  answerDigits?: string[]
  carry?: boolean
  /** Nombre de cases décimales, à droite de la virgule. */
  decimalPlaces?: number
  showDecimalComma?: boolean
  commaAfter?: number
}) {
  const cells = digits ?? []
  const unitsIdx = !carry && showDecimalComma ? commaAfter ?? (decimalPlaces > 0 ? cells.length - decimalPlaces - 1 : -1) : -1
  return (
    <div className={`digit-row ${carry ? 'carry-row' : ''}`}>
      {cells.map((digit, index) => {
        const shown = empty ? (showAnswer ? answerDigits?.[index] ?? '' : '') : digit
        const showComma = index === unitsIdx && (!empty || showAnswer)
        const isAnswer = Boolean(empty && showAnswer)
        return (
          <Fragment key={index}>
            <span className={`digit-cell${empty && !showAnswer ? ' blank' : ''}${carry ? ' carry' : ''}${isAnswer ? ' is-answer' : ''}`}>
              {shown}
            </span>
            {showComma && <span className={`digit-comma${isAnswer ? ' is-answer' : ''}`}><span>,</span></span>}
          </Fragment>
        )
      })}
    </div>
  )
}

export function ColumnOp({ item, mode, centered = false }: { item: MathItem; mode: PreviewMode; centered?: boolean }) {
  const empty = item.blankOperands || item.layout === 'column-empty'
  const show = mode === 'answers'
  const carries = item.subtractionExchange?.digits ?? item.carries ?? item.digitsA?.map(() => '') ?? []
  const partials = item.digitsPartials ?? []
  const hasPartials = partials.length > 0
  const decimalPlaces = item.decimalPlaces ?? 0

  type Line =
    | {
        kind: 'digits'
        digits?: string[]
        blank?: boolean
        carry?: boolean
        sign?: string
        comma?: boolean
        places?: number
      }
    | { kind: 'rule' }

  const bHasDecimal =
    typeof item.b === 'number' && Math.abs(item.b - Math.round(item.b)) > 1e-9
  const free = item.freeOperandPlaces
  const lines: Line[] = [
    { kind: 'digits', digits: carries, blank: !show, carry: true },
    { kind: 'digits', digits: item.digitsA, blank: empty, comma: free ? free[0] > 0 : decimalPlaces > 0, places: free && item.op === '×' ? free[0] : decimalPlaces },
    {
      kind: 'digits',
      digits: item.digitsB,
      blank: empty,
      sign: item.op,
      // × entier : pas de virgule ; × décimal (ex. 1,5) : virgule aux unités.
      comma: free ? free[1] > 0 : decimalPlaces > 0 && (item.op !== '×' || bHasDecimal),
      places: free && item.op === '×' ? free[1] : decimalPlaces,
    },
    { kind: 'rule' },
  ]
  if (hasPartials) {
    for (const row of partials) {
      lines.push({ kind: 'digits', digits: row, blank: true, comma: false })
    }
    lines.push({ kind: 'rule' })
  }
  lines.push({ kind: 'digits', digits: item.digitsResult, blank: true, comma: decimalPlaces > 0 })

  return (
    <div className={`column-op${hasPartials ? ' has-partials' : ''}${item.strongColumnRule ? ' has-strong-rule' : ''}${item.additionCarryPractice || item.subtractionExchange ? ' has-carry-practice' : ''}${centered ? ' has-centered-heading' : ''}`}
      style={centered ? { '--column-digits': item.digitsA?.length ?? 7 } as CSSProperties : undefined}>
      {!centered && item.prompt && <p className="column-prompt">{renderActivityPrompt(item.prompt)}</p>}
      <div className="column-grid school">
        {centered && item.prompt && <div className="column-line column-heading-line">
          <span className="column-line-sign" aria-hidden />
          <p className="column-item-heading">{renderActivityPrompt(item.prompt)}</p>
        </div>}
        {(item.additionCarryPractice === 'guided' || item.subtractionExchange?.guided) && (
          <div className="column-line column-place-labels">
            <span className="column-line-sign" aria-hidden />
            <div className="digit-row" aria-label="Colonnes des nombres">
              {carries.map((_, index) => <span className="digit-cell" key={index}>{placeLabels[carries.length - index - 1]}</span>)}
            </div>
          </div>
        )}
        {lines.map((line, index) => {
          if (line.kind === 'rule') {
            return (
              <div className="column-line rule-line" key={`rule-${index}`}>
                <span className="column-line-sign" aria-hidden />
                <div className="column-rule" />
              </div>
            )
          }
          const shownSign = line.sign && !(empty && !show) ? line.sign : ''
          return (
            <div className={`column-line${line.carry ? ' carry-line' : ''}`} key={`row-${index}`}>
              <span className="column-line-sign">{shownSign}</span>
              <DigitRow
                digits={line.digits}
                empty={line.blank}
                showAnswer={show}
                answerDigits={line.digits}
                carry={line.carry}
                decimalPlaces={line.places ?? decimalPlaces}
                showDecimalComma={Boolean(line.comma)}
              />
            </div>
          )
        })}
      </div>
    </div>
  )
}

function blankDigits(width: number): string[] {
  return Array.from({ length: Math.max(1, width) }, () => '')
}

export function DivisionColumn({ item, mode, centered = false }: { item: MathItem; mode: PreviewMode; centered?: boolean }) {
  const show = mode === 'answers'
  const empty = Boolean(item.blankOperands)
  const decimalPlaces = item.decimalPlaces ?? 0
  const storedDividend = item.digitsA ?? []
  const dividendStart = Math.max(0, storedDividend.findIndex(Boolean))
  const alignLeft = (row: string[]) => row.map((_, index) => row[index + dividendStart] ?? '')
  const workRows = (item.digitsPartials ?? []).map(alignLeft)
  const dividend = item.dividend ?? item.a
  const originalPlaces = item.freeOperandPlaces
    ? Math.max(0, item.freeOperandPlaces[0] - item.freeOperandPlaces[1])
    : dividend === undefined ? decimalPlaces : decimalPlacesOf(dividend)
  const digitsInDividend = storedDividend.filter(Boolean).length
  const dividendLength = digitsInDividend - Math.max(0, decimalPlaces - originalPlaces)
  const dividendDigits = alignLeft(storedDividend).map((digit, index) => index < dividendLength ? digit : '')
  const dividendCommaAfter = dividendLength - originalPlaces - 1
  const fixedRows = item.divisionRows ?? 0
  const digitCount = Math.max(2, (item.digitsA?.length ?? 0) + Math.max(item.digitsB?.length ?? 0, item.digitsResult?.length ?? 0))
  const className = `division-column school${centered ? ' has-centered-heading' : ''}`
  const boardStyle = { '--division-digit-count': digitCount } as CSSProperties

  if (fixedRows > 0) {
    const width = Math.max(1, item.digitsA?.length ?? 5)
    const rightWidth = Math.max(1, item.digitsB?.length ?? width)
    const left = [dividendDigits.length ? dividendDigits : blankDigits(width), ...workRows]
    while (left.length < fixedRows) left.push(blankDigits(width))
    const right = [item.digitsB ?? blankDigits(rightWidth), item.digitsResult ?? blankDigits(rightWidth)]
    while (right.length < fixedRows) right.push(blankDigits(rightWidth))
    return (
      <div className={`${className} is-fixed-grid`}>
        {item.prompt && <p className="column-prompt">{renderActivityPrompt(item.prompt)}</p>}
        <div className="division-board" style={boardStyle}>
          <div className="division-work-side">
            {left.slice(0, fixedRows).map((digits, index) => (
              <div className="column-line" key={`work-${index}`}>
                <DigitRow
                  digits={digits}
                  empty={index === 0 ? empty : true}
                  showAnswer={show}
                  answerDigits={digits}
                  decimalPlaces={decimalPlaces}
                  showDecimalComma={index === 0 && originalPlaces > 0}
                  commaAfter={dividendCommaAfter}
                />
              </div>
            ))}
          </div>
          <div className="division-answer-side">
            {right.slice(0, fixedRows).map((digits, index) => (
              <div className="column-line" key={`answer-${index}`}>
                <DigitRow
                  digits={digits}
                  empty={index === 0 ? empty : true}
                  showAnswer={show}
                  answerDigits={digits}
                  decimalPlaces={decimalPlaces}
                  showDecimalComma={index === 1 && decimalPlaces > 0}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={className}>
      {item.prompt && <p className="column-prompt">{renderActivityPrompt(item.prompt)}</p>}
      <div className="division-board" style={boardStyle}>
        <div className="division-work-side">
          <div className="column-line">
            <span className="column-line-sign" aria-hidden />
            <DigitRow
              digits={dividendDigits}
              empty={empty}
              showAnswer={show}
              answerDigits={dividendDigits}
              showDecimalComma={originalPlaces > 0}
              commaAfter={dividendCommaAfter}
            />
          </div>
          {workRows.map((row, index) => {
            const isProduct = index % 2 === 0
            return (
              <Fragment key={`work-${index}`}>
                {isProduct ? (
                  <div className="column-line">
                    <span className="column-line-sign" aria-hidden />
                    <DigitRow digits={row} empty showAnswer={show} answerDigits={row} />
                  </div>
                ) : (
                  <>
                    <div className="column-line rule-line">
                      <span className="column-line-sign" aria-hidden />
                      <div className="column-rule" />
                    </div>
                    <div className="column-line">
                      <span className="column-line-sign" aria-hidden />
                      <DigitRow digits={row} empty showAnswer={show} answerDigits={row} />
                    </div>
                  </>
                )}
              </Fragment>
            )
          })}
        </div>
        <div className="division-vbar" aria-hidden />
        <div className="division-answer-side">
          <div className="column-line">
            <DigitRow
              digits={item.digitsB}
              empty={empty}
              showAnswer={show}
              answerDigits={item.digitsB}
            />
          </div>
          <div className="column-line rule-line tight">
            <div className="column-rule" />
          </div>
          <div className="column-line">
            <DigitRow
              digits={item.digitsResult}
              empty
              showAnswer={show}
              answerDigits={item.digitsResult}
              decimalPlaces={decimalPlaces}
              showDecimalComma={decimalPlaces > 0}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
