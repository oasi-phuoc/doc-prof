import { Fragment } from 'react'
import { formalActivityWording, isActivityPrompt } from '@/lib/activity-wording'
import { renderActivityWords } from '@/components/sheet-copy'
import { fractionParts } from '../domain/fraction-notation'
import './fractions.css'

export function FractionText({ text, enabled = true, activity = false }: { text: string; enabled?: boolean; activity?: boolean }) {
  const prompt = activity && isActivityPrompt(text)
  if (prompt) text = formalActivityWording(text)
  if (!enabled) return <>{prompt ? renderActivityWords(text) : text}</>
  return <>{fractionParts(text).map((part, index) => typeof part === 'string' ? prompt ? <Fragment key={index}>{renderActivityWords(part)}</Fragment> : part : <span className="ci-fraction" key={index}>
    <span className="ci-sr-only">{part.numerator}/{part.denominator}</span>
    <span className="ci-fraction-digits" aria-hidden="true" data-numerator={part.numerator} data-denominator={part.denominator}/>
  </span>)}</>
}
