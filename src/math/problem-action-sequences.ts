import { withoutWrittenProblemTitle } from './falc-problems'
import multiplicationScenes from './multiplication-problem-scenes.json'
import { subtractionActionSequence } from './subtraction-illustrations'
import type { MathItem } from './types'

const imageFolder = '/lib/images/maths/collections/problemes-illustres/actions/multiplication/'
const scenesByProblem: Readonly<Record<string, readonly string[]>> = multiplicationScenes

export function problemActionSequence(item: MathItem) {
  const subtraction = subtractionActionSequence(item)
  if (subtraction) return subtraction
  const id = item.problemTemplateId
  if (!id || !item.prompt || !Object.hasOwn(scenesByProblem, id)) return
  const files = scenesByProblem[id]!
  const sentences = withoutWrittenProblemTitle(item.prompt).trim().split(/(?<=[.!?])\s+|\n+/u)
  const questionStart = sentences.findIndex(sentence => sentence.endsWith('?'))
  if (questionStart !== files.length) return

  return {
    scenes: files.map((file, index) => ({
      image: imageFolder + file + '.webp',
      label: sentences[index]!,
      scene: true as const,
    })),
    question: sentences.slice(questionStart).join(' '),
  }
}
