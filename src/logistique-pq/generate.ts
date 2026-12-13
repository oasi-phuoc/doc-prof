import { createRng, shuffle } from '@/math/rng'
import type { MathItem, PageConfig } from '@/math/types'
import { LOGISTIQUE_PQ_EXERCISE_TYPES, logistiquePqExerciseType, logistiquePqInterviewSubject,
  logistiquePqStandaloneDocuments, normalizeLogistiquePqBlock } from './catalog'

export const LOGISTIQUE_PQ_QUESTIONS_PER_PAGE = 17

export function generateLogistiquePq(config: PageConfig, seed: number) {
  const { exerciseType, count, logistiquePqInterviewSubject: subjectId } = normalizeLogistiquePqBlock(config)
  const type = logistiquePqExerciseType(exerciseType) ?? LOGISTIQUE_PQ_EXERCISE_TYPES[0]!
  const document = logistiquePqStandaloneDocuments.get(type.id)
  if (document) {
    return { title: type.label, instruction: type.instruction, document, items: [] }
  }
  const subject = logistiquePqInterviewSubject(type.id, subjectId)
  const questions = subject.questions
  const size = Math.max(1, Math.min(questions.length, Math.trunc(count) || questions.length))
  // La première question ancre l’échange dans la pratique. La banque complète suit l’ordre du sujet.
  const selected = subject.id === 'methode' || size === questions.length
    ? questions.slice(0, size)
    : [questions[0]!, ...shuffle(createRng(seed), questions.slice(1).map((_, index) => index + 1))
        .slice(0, size - 1).sort((a, b) => a - b).map((index) => questions[index]!)]
  return {
    title: type.label,
    instruction: type.instruction,
    items: selected.map(([prompt, answer]): MathItem => ({
      layout: 'text', prompt, answer, noPoints: true, labels: ['logistique-pq-oral'],
    })),
  }
}
