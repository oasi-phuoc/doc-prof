import type { InterviewStep, InterviewSubject } from './types'
import { workSituationTasks } from './work-situations'

type Pair = readonly [question: string, answer: string]
type Round = readonly [example: string, Pair, Pair, Pair, Pair, Pair]

function questions(step: InterviewStep, pairs: readonly Pair[]) {
  return pairs.map(([prompt, answer]) => ({ step, prompt, answer }))
}

// Le numéro, le titre et l’illustration sont ceux du déroulé pratique.
export function workSubject(station: keyof typeof workSituationTasks, id: string, focus: string,
  rounds: readonly Round[]): InterviewSubject {
  const task = workSituationTasks[station].find(task => task.id === id)
  if (!task || task.actions.length !== rounds.length) throw Error(`Étapes d’entretien incomplètes pour ${id}`)
  return {
    id, label: task.title, focus, practical: true,
    questions: rounds.flatMap(([example, ...pairs], index) => {
      const { text, image } = task.actions[index]!
      const title = text.split('**')[1]!.replace(/\.$/, '')
      return questions({
        taskId: id, task: task.title, number: index + 1, total: rounds.length, title, example, image,
      }, pairs)
    }),
  }
}

export function supplement(id: string, label: string, focus: string,
  rounds: readonly (readonly [title: string, ...Round])[]): InterviewSubject {
  return {
    id, label, focus,
    questions: rounds.flatMap(([title, example, ...pairs], index) =>
      questions({ taskId: id, task: label, number: index + 1, total: rounds.length, title, example }, pairs)),
  }
}
