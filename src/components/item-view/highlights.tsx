import type { ReactNode } from 'react'
import { lessonPhonemeSegmentsFromGraphemes, lessonSegmentsByPart } from '@/francais/soutien/phoneme'

function renderSegments(segments: ReadonlyArray<{ text: string; hit: boolean }>): ReactNode[] {
  return segments.map(({ text, hit }, index) => (
    <span key={index} className={hit ? 'syllable-vowel' : 'syllable-cons'}>{text}</span>
  ))
}

export function highlightThemeLetters(text: string, graphemes: readonly string[], sound?: string): ReactNode {
  if (!graphemes.length) return text
  return renderSegments(lessonPhonemeSegmentsFromGraphemes(text, graphemes, sound))
}

export function highlightThemeParts(parts: readonly string[], graphemes: readonly string[], sound?: string): ReactNode[] {
  if (!graphemes.length) return [...parts]
  return lessonSegmentsByPart(parts, graphemes, sound).map(renderSegments)
}

/** Dans les syllabes de lecture, le e de « fe » ou « re » doit se lire. */
export function highlightReadingSyllable(text: string, graphemes: readonly string[], sound?: string): ReactNode {
  if (sound === '/ə/' || graphemes.includes('e')) {
    return renderSegments(text.split(/(e)/iu).filter(Boolean).map((part) => ({ text: part, hit: /^e$/iu.test(part) })))
  }
  return highlightThemeLetters(text, graphemes, sound)
}
