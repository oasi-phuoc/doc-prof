import { parseCompetitionQuiz, type CompetitionQuiz } from '../competition/core'
import { canonicalJson, hash } from '../domain/seeds'
import type { Question } from './catalog'
import { labels, type Subject } from './policy'
import type { Selection } from './programmes'

export type ProgrammeQuiz = { domain: Subject; topic: string; exerciseTypes: string[] }

/** Only public fields and opaque choices. The worksheet title, source IDs,
 * teacher notes, corrections, account and hints never appear in the quiz. */
export function sharedQuiz(scope: string, domain: Subject, series: Question[], origin: string): CompetitionQuiz {
  if (domain === 'logistique-pq' || series.some(q => q.clock || q.audio || q.audioParts || q.transcript || q.delayed)) {
    throw Error('Cette activité se joue au tableau.')
  }
  const media = (src: string) => new URL(src, origin).href
  const items = series.map((q, i) => ({
    question: {
      id: 'q' + (i + 1), prompt: q.prompt, context: q.context,
      figure: q.figure, fractionFigure: q.fractionFigure, numberSequence: q.numberSequence,
      images: (q.images ?? []).map(media),
      choices: q.choices.map((text, j) => ({
        id: 'c' + j, text, image: q.choiceImages?.[j] ? media(q.choiceImages[j]) : undefined,
      })),
    },
    correctChoiceId: 'c' + q.correct,
  }))
  const id = 'fg-' + hash(canonicalJson([scope, domain, items]))
  return parseCompetitionQuiz({ id, title: labels[domain], items }, [origin])
}

/** Copies with private edits and external media stay on the teacher’s device. */
export function publishedSelection(bank: Selection | undefined, series: Question[]): ProgrammeQuiz | undefined {
  if (!bank || bank.activity || bank.listening || bank.domain === 'logistique-pq' || !series.length) return
  const exerciseTypes = []
  for (const q of series) {
    const type = q.origin?.source.exerciseType
    if (!type || !bank.ids.includes(type) || q.clock || q.delayed || q.images?.length || q.choiceImages?.some(Boolean) ||
      q.audio || q.audioParts || q.transcript) return
    exerciseTypes.push(type)
  }
  return { domain: bank.domain, topic: bank.topic, exerciseTypes }
}
