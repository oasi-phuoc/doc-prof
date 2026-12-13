import { createRng, shuffle } from '@/math/rng'
import type { MathItem, PageConfig } from '@/math/types'
import { LOGISTIQUE_PQ_EXERCISE_TYPES, logistiquePqMethod, logistiquePqMethodDocument, logistiquePqQuestions, logistiquePqStandaloneDocuments } from './catalog'

export const LOGISTIQUE_PQ_QUESTIONS_PER_PAGE = 17

export function generateLogistiquePq({ exerciseType, count }: PageConfig, seed: number) {
  const type = LOGISTIQUE_PQ_EXERCISE_TYPES.find(({ id }) => id === exerciseType) ?? LOGISTIQUE_PQ_EXERCISE_TYPES[0]!
  const document = logistiquePqStandaloneDocuments.get(type.id)
  if (document) {
    return { title: type.label, instruction: type.instruction, document, items: [] }
  }
  const isMethod = type.id === logistiquePqMethod.id
  const questions = logistiquePqQuestions(type.id)
  const size = Math.max(1, Math.min(questions.length, Math.trunc(count) || (type.preferredCount ?? 1)))
  // La première question ancre l’échange dans la pratique. La banque complète suit l’ordre du sujet.
  const selected = isMethod || size === questions.length
    ? questions.slice(0, size)
    : [questions[0]!, ...shuffle(createRng(seed), questions.slice(1).map((_, index) => index + 1))
        .slice(0, size - 1).sort((a, b) => a - b).map((index) => questions[index]!)]
  return {
    title: type.label,
    instruction: type.instruction,
    document: isMethod ? logistiquePqMethodDocument : undefined,
    items: selected.map(([prompt, answer]): MathItem => ({
      layout: 'text', prompt, answer, noPoints: true, labels: ['logistique-pq-oral'],
    })),
  }
}
