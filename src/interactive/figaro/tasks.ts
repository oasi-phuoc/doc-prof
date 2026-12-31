import type { ClockFace } from '@/components/ReadingClock'
import type { WorksheetDocument } from '@/math/types'
import { LOGISTIQUE_PQ_EXERCISE_TYPES, logistiquePqStandaloneDocuments, logistiquePqWorkDetails } from '@/logistique-pq/catalog'
import type { Question, Correction } from '../domain/types'

export type Task = {
  clock?: ClockFace
  unit: string
  prompt: string
  context?: string
  model: string
  criteria?: string[]
  images?: string[]
  labels?: string[]
  audio?: string[]
  maxListens?: number
  playlist?: string[]
  actions?: WorksheetDocument['actions']
  skill?: 'PE' | 'PO' | 'CE' | 'CO'
}

/** Read exactly one approved practical exercise, including the last sheet's
 * review. Never infer a practical task from a module or a renamed interview. */
export function practicalTask(id: string, replacements?: Record<string, string>): Task | undefined {
  const type = LOGISTIQUE_PQ_EXERCISE_TYPES.find(item => item.id === id)
  const first = logistiquePqStandaloneDocuments.get(id)
  if (!type || !first) return
  const pages: WorksheetDocument[] = [first, ...logistiquePqWorkDetails.get(id) ?? []]
  const review = pages.at(-1)?.pqReview
  if (!review || pages.some(p => !p.actions?.length)) return
  const actions = pages.flatMap(page => page.actions!).map(({ text, image }) => ({
    text: text.replaceAll('**', ''), image: { ...image, src: replacements?.[image.src] ?? image.src },
  }))
  return {
    unit: type.label, prompt: type.instruction, context: first.text, actions,
    model: [review.example, ...review.knowledge].join('\n\n'), criteria: [...review.observed],
  }
}

export function guidedTask(item: Question, correction?: Correction): Task | undefined {
  if (item.compatibility !== 'teacher-led' || (item.mode !== 'oral' && item.mode !== 'sequence') ||
    item.grammarImages?.length || item.phraseImages?.length || item.matchingGroup || item.audio ||
    item.words || item.wordBlank || item.wordClassification || !correction?.text.trim() || item.choices.length) return
  const description = [item.context, item.oralSituation].filter(Boolean).join('\n\n')
  return { unit: item.title, context: description, prompt: item.prompt, model: correction.text, images: item.images }
}
