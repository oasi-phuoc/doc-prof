import type { MathItem, PreviewMode } from '@/math/types'
import { Fragment } from 'react'
import { interrogativePrefix, phraseSyntaxRoles, type PhraseSyntaxRole } from '@/francais/phrase-forms'
import './phrase-svc.css'

export function PhraseSvcBlock({ item, mode }: { item: MathItem; mode: PreviewMode }) {
  const tokens = item.tokens ?? []
  const roles = phraseSyntaxRoles(tokens)
  const runs: { text: string; role: PhraseSyntaxRole; before: string }[] = []
  const legacyQuestion = Boolean(item.phraseQuestion && !item.phraseQuestionForm)
  tokens.forEach((token, index) => {
    const text = index === 0 && legacyQuestion && token.category !== 'nom'
      ? token.text.charAt(0).toLowerCase() + token.text.slice(1)
      : token.text
    const previous = runs.at(-1)
    const role = roles[index] ?? null
    const before = index ? token.joinBefore ?? (/[’']$/.test(tokens[index - 1]!.text) ? '' : ' ') : ''
    if (previous && previous.role === role && (role === 'sujet' || role === 'complement' && item.showPhraseComplements)) {
      previous.text += before + text
    } else {
      runs.push({ text, role, before })
    }
  })
  return (
    <div className="phrase-svc-block">
      {legacyQuestion && <span>{interrogativePrefix(tokens)}</span>}
      {runs.map((run, index) => {
        const marked = mode === 'answers' && run.role && (run.role !== 'complement' || item.showPhraseComplements)
        return (
          <Fragment key={index}>
            {run.before}<span className={marked ? `phrase-svc-${run.role}` : undefined}>{run.text}</span>
          </Fragment>
        )
      })}
      <span>{item.phraseQuestion ? ' ?' : '.'}</span>
    </div>
  )
}
