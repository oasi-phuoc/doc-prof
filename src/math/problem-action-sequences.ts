import { additionSubtractionCaptions, additionSubtractionSceneCounts } from './addition-subtraction-scenes'
import divisionScenes from './division-problem-scenes.json'
import mixedSubtractionScenes from './mixed-subtraction-problem-scenes.json'
import additionScenes from './illustrated-problems/addition-scenes.json'
import multiplicationDivisionScenes from './illustrated-problems/multiplication-division-scenes.json'
import { additionalProblemSequence } from './illustrated-problems'
import multiplicationScenes from './multiplication-problem-scenes.json'
import { problemImageFacts } from './problem-image-facts'
import { splitWrittenProblem } from './problem-statement'
import { subtractionActionSequence } from './subtraction-illustrations'
import type { MathItem } from './types'

const actionImages = '/lib/images/maths/collections/problemes-illustres/actions/'
const divisionScenesByProblem: Readonly<Record<string, readonly string[]>> = divisionScenes
const multiplicationScenesByProblem: Readonly<Record<string, readonly string[]>> = multiplicationScenes
type SceneBank = Readonly<Record<string, readonly { file: string }[]>>
const additionScenesByProblem: SceneBank = additionScenes
const multiplicationDivisionScenesByProblem: SceneBank = multiplicationDivisionScenes

const numberedSceneFolders: ReadonlyArray<readonly [string, ReadonlyMap<string, number>]> = [
  ['addition-soustraction', additionSubtractionSceneCounts],
  ['soustraction-multiplication', new Map(Object.entries(mixedSubtractionScenes['soustraction-multiplication']))],
  ['soustraction-division', new Map(Object.entries(mixedSubtractionScenes['soustraction-division']))],
]

export type ProblemActionSequence = {
  scenes: { image: string; label: string; scene: true; accessory?: string }[]
  statement?: string
  question: string
}

function scenesFor(bank: SceneBank, id: string) {
  return Object.hasOwn(bank, id) ? bank[id].map(({ file }) => file) : undefined
}

export function problemActionSequence(item: MathItem): ProblemActionSequence | undefined {
  const additional = additionalProblemSequence(item)
  if (additional) return additional
  const subtraction = subtractionActionSequence(item)
  if (subtraction) return subtraction
  const id = item.problemTemplateId
  if (!id || !item.prompt) return
  const numbered = numberedSceneFolders.find(([, counts]) => counts.has(id))
  const combinedCount = numbered?.[1].get(id)
  const divisionFiles = Object.hasOwn(divisionScenesByProblem, id) ? divisionScenesByProblem[id] : undefined
  const multiplicationFiles = Object.hasOwn(multiplicationScenesByProblem, id) ? multiplicationScenesByProblem[id] : undefined
  const additionFiles = scenesFor(additionScenesByProblem, id)
  const multiplicationDivisionFiles = scenesFor(multiplicationDivisionScenesByProblem, id)
  const itemFiles = divisionFiles ?? multiplicationFiles ?? additionFiles ?? multiplicationDivisionFiles
  if (combinedCount === undefined && !itemFiles) return

  const { facts, questions } = splitWrittenProblem(item.prompt)
  if (!facts.length || !questions.length) return
  const folder = numbered?.[0] ?? (divisionFiles ? 'division' : multiplicationFiles ? 'multiplication' : additionFiles ? 'addition' : 'multiplication-division')
  const captions = folder === 'addition-soustraction' ? additionSubtractionCaptions(id, facts) : problemImageFacts(id, facts)
  const files = combinedCount === undefined ? itemFiles! : Array.from({ length: combinedCount }, (_, index) => `${id}-${index + 1}`)
  const sharedCaption = captions.length !== files.length

  return {
    scenes: files.map((file, index) => ({
      image: `${actionImages}${folder}/${file}.webp`,
      label: sharedCaption ? '' : captions[index]!,
      scene: true,
    })),
    statement: sharedCaption ? facts.join(' ') : undefined,
    question: questions.join(' '),
  }
}
