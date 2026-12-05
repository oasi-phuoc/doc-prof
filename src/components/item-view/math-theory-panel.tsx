import type { ReactNode } from 'react'
import './addition-theory.css'

export function MathTheoryPanel({ title, number, accent, plain, children }: {
  title: string
  number?: number
  accent?: 'goal' | 'words' | 'attention' | 'summary'
  plain?: boolean
  children: ReactNode
}) {
  return (
    <section className={`addition-theory-step${accent ? ` is-${accent}` : ''}`}>
      <h3>
        {number != null && <span className={`addition-theory-number${plain ? ' is-plain' : ''}`}>{number}{plain ? '.' : ''}</span>}
        {title}
      </h3>
      <div className="addition-theory-frame">{children}</div>
    </section>
  )
}
