import { additionSubtractionCaptions, additionSubtractionSceneCounts } from './addition-subtraction-scenes'
import divisionScenes from './division-problem-scenes.json'
import { withoutWrittenProblemTitle } from './falc-problems'
import multiplicationScenes from './multiplication-problem-scenes.json'
import { subtractionActionSequence } from './subtraction-illustrations'
import type { MathItem } from './types'

const actionImages = '/lib/images/maths/collections/problemes-illustres/actions/'
const divisionScenesByProblem: Readonly<Record<string, readonly string[]>> = divisionScenes
const multiplicationScenesByProblem: Readonly<Record<string, readonly string[]>> = multiplicationScenes

export function problemActionSequence(item: MathItem) {
  const subtraction = subtractionActionSequence(item)
  if (subtraction) return subtraction
  const id = item.problemTemplateId
  if (!id || !item.prompt) return
  const combinedCount = additionSubtractionSceneCounts.get(id)
  const divisionFiles = Object.hasOwn(divisionScenesByProblem, id) ? divisionScenesByProblem[id] : undefined
  const multiplicationFiles = Object.hasOwn(multiplicationScenesByProblem, id) ? multiplicationScenesByProblem[id] : undefined
  const singleOperationFiles = divisionFiles ?? multiplicationFiles
  if (combinedCount === undefined && !singleOperationFiles) return

  const sentences = withoutWrittenProblemTitle(item.prompt).trim().split(/(?<=[.!?])\s+|\n+/u)
  const questionStart = sentences.findIndex(sentence => sentence.endsWith('?'))
  if (questionStart < 1) return
  const facts = sentences.slice(0, questionStart)
  const folder = combinedCount !== undefined ? 'addition-soustraction' : divisionFiles ? 'division' : 'multiplication'
  const captions = combinedCount === undefined ? facts : additionSubtractionCaptions(id, facts)
  const files = combinedCount === undefined ? singleOperationFiles! : Array.from({ length: combinedCount }, (_, index) => `${id}-${index + 1}`)
  if (captions.length !== files.length) return

  return {
    scenes: files.map((file, index) => ({
      image: `${actionImages}${folder}/${file}.webp`,
      label: captions[index]!,
      scene: true as const,
    })),
    question: sentences.slice(questionStart).join(' '),
  }
}
