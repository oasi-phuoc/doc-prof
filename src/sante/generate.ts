import { normalizeTheoryBlocks } from '@/francais/grammar-theory'
import { grammarCoEntries } from '@/grammaire/exercises/co-bank'
import type { Rng } from '@/math/rng'
import type { MathItem, PageConfig } from '@/math/types'
import { tcfBankQuestionKey } from '@/tcf/ce-questions'
import { tcfExerciseItems } from '@/tcf/generate'
import { tcfExerciseById } from '@/tcf/loader'
import { peEvaluation } from '@/tcf/pe-evaluation'
import type { TcfExercise } from '@/tcf/types'
import { normalizeLegacySanteBlock, santeActivityByType } from './catalog'
import { santeLinkedPrompts, santeSpecialistQuestions, santeTheory } from './content'
import { generateSantePractice } from './pratique'

export function santeExerciseForType(typeId: string): TcfExercise | undefined {
  const activity = santeActivityByType.get(typeId)
  if (!activity) return undefined
  const grammarSource = activity.grammarCoSource
    ? grammarCoEntries(activity.grammarCoSource, 'A1').find((entry) => entry.exercise.id === activity.sourceId)?.exercise
    : undefined
  const source = activity.exercise ?? (grammarSource
    ? { ...grammarSource, id: activity.id, questions: santeSpecialistQuestions }
    : tcfExerciseById(activity.sourceId))
  if (!source) return undefined
  const filtered = activity.questionIndexes
    ? { ...source, questions: activity.questionIndexes.flatMap((index) => source.questions.slice(index, index + 1)) }
    : source
  const prompts = santeLinkedPrompts[activity.id]
  if (!prompts) return filtered
  if (filtered.type_exercice === 'image_interaction') {
    return {
      ...filtered,
      support: {
        ...filtered.support,
        questions: filtered.support.questions.map((prompt) => prompts[prompt] ?? prompt),
        repliques: filtered.support.repliques.map((reply) => {
          const texte = reply.locuteur === 'examinateur' ? prompts[reply.texte] : undefined
          return texte ? { ...reply, texte } : reply
        }),
      },
    }
  }
  return {
    ...filtered,
    questions: filtered.questions.map((question) => {
      const enonce = prompts[question.enonce]
      return enonce ? { ...question, enonce, sourceKey: tcfBankQuestionKey(question) } : question
    }),
  }
}

export function tryGenerateSanteBlock(
  config: PageConfig,
  rng: Rng,
): { instruction: string; items: MathItem[] } | null {
  if (config.domain !== 'santé') return null
  const selected = normalizeLegacySanteBlock(config)
  const activity = santeActivityByType.get(selected.exerciseType)
  if (!activity) return null
  if (activity.practice) return {
    instruction: activity.instruction ?? '',
    items: generateSantePractice(activity.practice, selected.count, rng),
  }

  const blocks = activity.theory ?? santeTheory[activity.id]
  if (blocks) {
    return {
      instruction: `${activity.label} (${activity.level})`,
      items: normalizeTheoryBlocks(blocks)
        .filter((block) => block.kind !== 'page')
        .map((block, index) => ({
          layout: 'theory',
          prompt: `${activity.id}-${index}`,
          answer: '',
          theoryBlock: block,
          noPoints: true,
        })),
    }
  }

  const source = santeExerciseForType(selected.exerciseType)
  if (!source) {
    return {
      instruction: '',
      items: [{ layout: 'text', prompt: 'Le document de cet exercice est indisponible.', answer: '', noPoints: true }],
    }
  }
  const edited = config.tcfExercise
  const exercise = edited?.id === source.id && edited.competence === source.competence &&
    edited.type_exercice === source.type_exercice ? edited : source
  const instruction = exercise.consigne === source.consigne ? activity.instruction : exercise.consigne
  const items = tcfExerciseItems(exercise, rng, config.tcfFormModes).map((item) => ({
    ...item,
    tcfExerciseId: exercise.id,
  }))
  const last = items.at(-1)
  if (last && exercise.competence === 'PE') {
    last.tcfPeEvaluation = peEvaluation(exercise, exercise.points ?? 10, instruction)
  }
  return { instruction: instruction ?? '', items }
}
