import { createRng, shuffle } from '@/math/rng'
import type { MathItem, PageConfig } from '@/math/types'
import { LOGISTIQUE_PQ_EXERCISE_TYPES, logistiquePqExerciseType, logistiquePqInterviewSubject,
  logistiquePqStandaloneDocuments, normalizeLogistiquePqBlock } from './catalog'
import type { InterviewQuestion } from './types'

function selectQuestions(questions: readonly InterviewQuestion[], count: number, seed: number) {
  const size = Math.max(1, Math.min(questions.length, Math.trunc(count) || questions.length))
  if (size === questions.length) return questions
  // Tirer des étapes entières et rétablir l’ordre du travail avant de limiter la dernière.
  const starts = questions.flatMap(({ step }, index) => step === questions[index - 1]?.step ? [] : [index])
  const selected = shuffle(createRng(seed), starts).slice(0, Math.ceil(size / 5)).sort((a, b) => a - b)
  return selected.flatMap(start => questions.slice(start, start + 5)).slice(0, size)
}

export function generateLogistiquePq(config: PageConfig, seed: number) {
  const { exerciseType, count, logistiquePqInterviewSubject: subjectId } = normalizeLogistiquePqBlock(config)
  const type = logistiquePqExerciseType(exerciseType) ?? LOGISTIQUE_PQ_EXERCISE_TYPES[0]!
  const document = logistiquePqStandaloneDocuments.get(type.id)
  if (document) {
    return { title: type.label, instruction: type.instruction, document, items: [] }
  }
  const subject = logistiquePqInterviewSubject(type.id, subjectId)
  const selected = selectQuestions(subject.questions, count, seed)
  return {
    title: type.label,
    instruction: type.instruction,
    items: selected.map(({ prompt, answer, step }): MathItem => ({
      layout: 'text', prompt, answer, noPoints: true, labels: ['logistique-pq-oral'], logistiquePqStep: step,
    })),
  }
}

// Deux étapes de la même tâche au plus. Les anciennes questions libres sans étape restent lisibles.
export function interviewPages(items: readonly MathItem[]) {
  const pages: { offset: number; items: MathItem[] }[] = []
  for (const [index, item] of items.entries()) {
    const page = pages.at(-1)
    const first = page?.items[0]?.logistiquePqStep
    const last = page?.items.at(-1)?.logistiquePqStep
    const step = item.logistiquePqStep
    if (!page || page.items.length >= 10 || first?.taskId !== step?.taskId ||
      (step && step.number !== last?.number && step.number !== (first?.number ?? 0) + 1)) {
      pages.push({ offset: index, items: [item] })
    } else {
      page.items.push(item)
    }
  }
  return pages
}
