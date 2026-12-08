export function QuestionPageBreak({ question, context, active, onClick }: {
  question: string | number
  context?: string
  active: boolean
  onClick: () => void
}) {
  return <button type="button"
    className={`no-print draft-grid-chip draft-grid-chip-margin tcf-page-chip tcf-question-page-chip ${active ? 'on' : 'off'}`}
    aria-label={`Saut de page avant la question ${question}${context ? ` (${context})` : ''}`}
    aria-pressed={active}
    title={active ? 'Remettre cette question et les suivantes sur la page précédente' : 'Passer cette question et les suivantes sur une nouvelle page'}
    onClick={onClick}>
    <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><path d="M4 2.5h5.2L12 5.3V13.5H4Z M8 7v4 M6 9h4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /></svg>
  </button>
}
