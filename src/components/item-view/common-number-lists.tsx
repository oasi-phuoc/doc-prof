import { Fragment } from 'react'
import { renderWorksheetNumerals } from '@/components/sheet-copy'
import { fmt } from '@/math/column-arith'
import { commonNumberRows, type CommonNumberListKind } from '@/math/common-number-lists'
import type { PreviewMode } from '@/math/types'
import './common-number-lists.css'

export function CommonNumberLists({ kind, a, b, answer, mode }: {
  kind: CommonNumberListKind
  a: number
  b: number
  answer: string
  mode: PreviewMode
}) {
  const show = mode === 'answers'
  const rows = commonNumberRows(kind, a, b)
  const label = kind === 'diviseurs' ? 'Diviseurs' : 'Multiples'
  return <div className="common-number-lists">
    <div className="common-number-list-rows">
      {[a, b].map((number, index) => <Fragment key={index}>
        <span>{label} de {renderWorksheetNumerals(fmt(number))}</span>
        <div className="common-number-list-boxes">
          {rows[index]!.map(value => <span key={value}
            className={`common-number-list-box${show && value === Number(answer) ? ' is-result' : ''}`}>
            {show ? fmt(value) : '\u00a0'}
          </span>)}
        </div>
      </Fragment>)}
    </div>
    <div className="common-number-list-answer">
      <span>{kind === 'diviseurs' ? 'PGDC' : 'PPMC'} :</span>
      <span className={`answer-line-field${show ? ' filled' : ''}`}>{show ? renderWorksheetNumerals(fmt(Number(answer))) : '\u00a0'}</span>
    </div>
  </div>
}
