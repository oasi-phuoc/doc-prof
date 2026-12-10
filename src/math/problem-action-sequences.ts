import { additionSubtractionCaptions, additionSubtractionSceneCounts } from './addition-subtraction-scenes'
import divisionScenes from './division-problem-scenes.json'
import mixedSubtractionScenes from './mixed-subtraction-problem-scenes.json'
import additionScenes from './illustrated-problems/addition-scenes.json'
import combinedOperationScenes from './illustrated-problems/combined-operation-scenes.json'
import multiplicationDivisionScenes from './illustrated-problems/multiplication-division-scenes.json'
import { additionalProblemSequence } from './illustrated-problems'
import multiplicationScenes from './multiplication-problem-scenes.json'
import { problemImageFacts } from './problem-image-facts'
import { splitWrittenProblem } from './problem-statement'
import { subtractionActionSequence } from './subtraction-illustrations'
import type { MathItem } from './types'

const actionImages = '/lib/images/maths/collections/problemes-illustres/actions/'
type SceneFiles = Readonly<Record<string, readonly string[]>>

function sceneFileNames(bank: Readonly<Record<string, readonly { file: string }[]>>): SceneFiles {
  return Object.fromEntries(Object.entries(bank).map(([id, scenes]) => [id, scenes.map(({ file }) => file)]))
}

const sceneFileFolders: ReadonlyArray<readonly [string, SceneFiles]> = [
  ['division', divisionScenes],
  ['multiplication', multiplicationScenes],
  ['addition', sceneFileNames(additionScenes)],
  ['multiplication-division', sceneFileNames(multiplicationDivisionScenes)],
  ['operations-combinees', combinedOperationScenes],
]

const numberedSceneFolders: ReadonlyArray<readonly [string, ReadonlyMap<string, number>]> = [
  ['addition-soustraction', additionSubtractionSceneCounts],
  ['soustraction-multiplication', new Map(Object.entries(mixedSubtractionScenes['soustraction-multiplication']))],
  ['soustraction-division', new Map(Object.entries(mixedSubtractionScenes['soustraction-division']))],
]

export type ProblemActionSequence = {
  scenes: { image: string; label: string; scene: true }[]
  statement?: string
  question: string
}

export function problemActionSequence(item: MathItem): ProblemActionSequence | undefined {
  const additional = additionalProblemSequence(item)
  if (additional) return additional
  const subtraction = subtractionActionSequence(item)
  if (subtraction) return subtraction
  const id = item.problemTemplateId
  if (!id || !item.prompt) return
  const numbered = numberedSceneFolders.find(([, counts]) => counts.has(id))
  const listed = sceneFileFolders.find(([, bank]) => Object.hasOwn(bank, id))
  const folder = numbered?.[0] ?? listed?.[0]
  const files = numbered ? Array.from({ length: numbered[1].get(id)! }, (_, index) => `${id}-${index + 1}`) : listed?.[1][id]
  if (!folder || !files?.length) return

  const { facts, questions } = splitWrittenProblem(item.prompt)
  if (!facts.length || !questions.length) return
  const captions = folder === 'addition-soustraction' ? additionSubtractionCaptions(id, facts) : problemImageFacts(id, facts)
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
