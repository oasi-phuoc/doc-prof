import type { GrammarCoStatement } from '../../grammaire/exercises/co-true-false'
import type { PreviewMode } from '../../math/types'
import { QuestionPageBreak } from '@/components/tcf/QuestionPageBreak'

export function GrammarCoTrueFalse({ statements, mode, offset = 0, breaks, onBreak, heading }: {
  heading?: string; statements: GrammarCoStatement[]; mode: PreviewMode; offset?: number; breaks?: number[]; onBreak?: (number: number) => void
}) {
  const show = mode === 'answers'
  const hasProposedAnswers = statements.some((statement) => statement.proposedAnswer)
  return (
    <table className="grammar-co-true-false">
      <thead>
        <tr><th scope="col">{heading ?? (hasProposedAnswers ? 'Question et réponse proposée' : 'Affirmation')}</th><th scope="col">Vrai</th><th scope="col">Faux</th></tr>
      </thead>
      <tbody>
        {statements.map((statement, index) => {
          const number = offset + index + 1
          return (
          <tr key={statement.id}>
            <th scope="row">
              {mode === 'student' && number > 1 && onBreak && <QuestionPageBreak question={number}
                active={Boolean(breaks?.includes(number))} onClick={() => onBreak(number)} />}
              <span>{number}. {statement.text}</span>
              {statement.proposedAnswer && <div><strong>Réponse proposée</strong> · {statement.proposedAnswer}</div>}
              {show && <small>{statement.evidence}</small>}
            </th>
            {[true, false].map((answer) => (
              <td key={String(answer)}>
                <span className="grammar-co-checkbox" aria-label={show && answer === statement.correct ? 'Bonne réponse' : undefined}
                  data-worksheet-checked={show && answer === statement.correct || undefined} />
              </td>
            ))}
          </tr>
          )
        })}
      </tbody>
    </table>
  )
}
