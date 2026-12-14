import type { DrawingMark, MeasurementWorkshop } from './measurement-workshop'
import { shuffle, type Rng } from './rng'
import type { ExerciseType, MathItem } from './types'
import { schoolNamedPolygons } from './figures-school'
import objectShapeBank from './object-shape-bank.json'
import { shapeVocabularyPrompts } from './shape-vocabulary-prompts'

export const OBJECT_SHAPES = 'figures-formes-des-objets'
export const SHAPE_ASSEMBLY = 'figures-assembler-silhouettes'
export const SHAPE_VOCABULARY_PRACTICE = 'figures-vocabulaire'

const names = {
  circle: 'Cercle', rectangle: 'Rectangle', square: 'Carré', triangle: 'Triangle',
  octagon: 'Octogone', kite: 'Cerf-volant', parallelogram: 'Parallélogramme',
  oval: 'Ovale', rhombus: 'Losange', trapezoid: 'Trapèze', pentagon: 'Pentagone', hexagon: 'Hexagone', dart: 'Fer de lance',
} as const
type Shape = keyof typeof names
type ObjectShape = { image: string; label: string; part: string; shape: Shape }
type Point = readonly [number, number]

const cutoutObjects = objectShapeBank as Record<string, ObjectShape>
const originalExamples = {
  clock: 'circle-horloge', board: 'rectangle-tableau-blanc', sign: 'octagon-panneau-stop',
  kite: 'kite-voile-de-cerf-volant', setSquare: 'triangle-equerre', tile: 'square-carreau',
} satisfies Record<string, keyof typeof objectShapeBank>
export const objectShapeExamples: Record<string, ObjectShape> = {
  ...cutoutObjects,
  ...Object.fromEntries(Object.entries(originalExamples).map(([alias, id]) => [alias, cutoutObjects[id]!])),
}

export const SHAPE_ANSWER_FORMATS = { texte: 'QCM texte', image: 'QCM image', phrase: 'Phrase' } as const
export type ShapeAnswerFormat = keyof typeof SHAPE_ANSWER_FORMATS
export type VocabularyShape = keyof typeof shapeVocabularyPrompts
export const vocabularyShapes = Object.keys(shapeVocabularyPrompts) as VocabularyShape[]
const SHAPE_CHOICE_COUNT = 6

export const isShapeAnswerExercise = (type: string) => type === OBJECT_SHAPES || type === SHAPE_VOCABULARY_PRACTICE
export const defaultShapeAnswerFormat = (type: string): ShapeAnswerFormat => type === SHAPE_VOCABULARY_PRACTICE ? 'image' : 'texte'
export function shapeAnswerInstruction(type: string, format?: ShapeAnswerFormat) {
  if (type === OBJECT_SHAPES) return format === 'phrase'
    ? 'Observez chaque objet.\nÉcrivez une phrase pour nommer la forme.'
    : 'Cochez la forme que vous reconnaissez dans chaque objet.'
  return format === 'phrase'
    ? 'Écrivez une phrase pour nommer la forme décrite.'
    : 'Cochez la forme qui correspond à la description.'
}

export function isLegacyShapeAnswerInstruction(type: string, instruction: string | undefined) {
  const lead = type === OBJECT_SHAPES ? 'Observez la partie indiquée sur chaque objet.' : 'Lisez chaque question.'
  return ['Cochez la forme qui correspond.', 'Écrivez une phrase pour nommer la forme.'].some(
    response => instruction?.replace(/\s+/gu, ' ').trim() === lead + ' ' + response,
  )
}

export const compositeShapes = {
  square: { parts: [[[0, 0], [3, 0], [3, 3]], [[0, 0], [3, 3], [0, 3]]], contour: [[0, 0], [3, 0], [3, 3], [0, 3]] },
  rectangle: { parts: [[[0, 0], [5, 0], [5, 3]], [[0, 0], [5, 3], [0, 3]]], contour: [[0, 0], [5, 0], [5, 3], [0, 3]] },
  triangle: { parts: [[[0, 3], [2, 0], [2, 3]], [[2, 3], [2, 0], [4, 3]]], contour: [[0, 3], [2, 0], [4, 3]] },
  parallelogram: { parts: [[[0, 3], [2, 0], [7, 0]], [[0, 3], [7, 0], [5, 3]]], contour: [[0, 3], [2, 0], [7, 0], [5, 3]] },
} satisfies Record<string, { parts: Point[][]; contour: Point[] }>

export type VisualShapesPractice =
  | { kind: 'object'; object: string; options: Shape[]; format?: ShapeAnswerFormat }
  | { kind: 'vocabulary'; prompt: string; shape: Shape; options: Shape[]; format: ShapeAnswerFormat }
  | { kind: 'assembly'; shape: keyof typeof compositeShapes; options: Shape[] }

export const visualShapesTypes: ExerciseType[] = [
  { id: OBJECT_SHAPES, label: 'Retrouver des formes dans les objets',
    instruction: shapeAnswerInstruction(OBJECT_SHAPES) },
  { id: SHAPE_VOCABULARY_PRACTICE, label: 'S’entraîner au vocabulaire des formes',
    instruction: shapeAnswerInstruction(SHAPE_VOCABULARY_PRACTICE) },
  { id: SHAPE_ASSEMBLY, label: 'Assembler des pièces et reconnaître le contour',
    instruction: 'Observez les deux pièces réunies. Suivez le contour extérieur, puis cochez la silhouette obtenue.' },
].map(type => ({ ...type, topic: 'figures', description: type.instruction, visual: 'texte', preferredCount: isShapeAnswerExercise(type.id) ? 6 : 4,
  preferredColumns: isShapeAnswerExercise(type.id) ? 1 : 2, maxCount: type.id === SHAPE_VOCABULARY_PRACTICE ? 10 : type.id === OBJECT_SHAPES ? 6 : 4,
  supportsNumberRange: false }))

export function isVisualShapesPractice(type: string) {
  return isShapeAnswerExercise(type) || type === SHAPE_ASSEMBLY
}

export function visualShapeSolution(item: VisualShapesPractice) {
  return item.kind === 'object' ? objectShapeExamples[item.object].shape : item.shape
}

export const visualShapeName = (shape: Shape) => names[shape]

function answerOptions(correct: Shape, rng: Rng): Shape[] {
  const alternatives = shuffle(rng, (Object.keys(names) as Shape[]).filter(shape => shape !== correct)).slice(0, SHAPE_CHOICE_COUNT - 1)
  return shuffle(rng, [correct, ...alternatives])
}

function objectQuestions(count: number, rng: Rng, format: ShapeAnswerFormat): VisualShapesPractice[] {
  const byShape = new Map<Shape, string[]>()
  for (const [id, { shape }] of Object.entries(cutoutObjects)) {
    const objects = byShape.get(shape) ?? []
    objects.push(id)
    byShape.set(shape, objects)
  }
  const groups = shuffle(rng, [...byShape.values()].map(ids => shuffle(rng, ids)))
  const objects = [...groups.map(ids => ids[0]!), ...shuffle(rng, groups.flatMap(ids => ids.slice(1)))].slice(0, count)
  return objects.map(object => ({ kind: 'object', object, options: answerOptions(objectShapeExamples[object]!.shape, rng), format }))
}

export function withShapeAnswerFormat(practice: Exclude<VisualShapesPractice, { kind: 'assembly' }>, format: ShapeAnswerFormat) {
  const correct = visualShapeSolution(practice)
  const choices = [...new Set([...practice.options, correct])]
  const extraChoices = (Object.keys(names) as Shape[]).filter(shape => !choices.includes(shape)).slice(0, Math.max(0, SHAPE_CHOICE_COUNT - choices.length))
  return { ...practice, format, options: [...choices, ...extraChoices] }
}

export function shapeVocabularyDescription(prompt: string) {
  // Saved questions used to add a request to name the shape after the description.
  return prompt.replace(/(?<=\.)\s+(?:(?:Quel(?:le)?s?\b|Comment\b|À quel(?:le)?\b)[^.!?]+\?|Nommez[^.!?]+\.)$/u, '')
}

function vocabularyQuestions(count: number, rng: Rng, format: ShapeAnswerFormat, selected?: VocabularyShape): VisualShapesPractice[] {
  const prompts = selected && Object.hasOwn(shapeVocabularyPrompts, selected)
    ? shuffle(rng, shapeVocabularyPrompts[selected]).map(prompt => ({ shape: selected, prompt }))
    : shuffle(rng, vocabularyShapes).map(shape => ({ shape, prompt: shuffle(rng, shapeVocabularyPrompts[shape])[0]! }))
  return prompts.slice(0, count).map(({ shape, prompt }) => ({ kind: 'vocabulary', shape, format,
    prompt, options: answerOptions(shape, rng),
  }))
}

export function visualShapesItems(type: string, count: number, rng: Rng, format = defaultShapeAnswerFormat(type), selected?: VocabularyShape): MathItem[] {
  const assemblies = shuffle(rng, Object.keys(compositeShapes) as Extract<VisualShapesPractice, { kind: 'assembly' }>['shape'][])
  const choices = (correct: Shape, pool: readonly Shape[]) => shuffle(rng, [
    correct, ...shuffle(rng, pool.filter(shape => shape !== correct)).slice(0, 2),
  ])
  const items: VisualShapesPractice[] = type === OBJECT_SHAPES
    ? objectQuestions(count, rng, format)
    : type === SHAPE_VOCABULARY_PRACTICE ? vocabularyQuestions(count, rng, format, selected)
      : assemblies.slice(0, count).map(shape => ({ kind: 'assembly', shape, options: choices(shape, assemblies) }))
  return items.map(visualShapes => ({ layout: 'picture-math', worksheetPractice: { visualShapes },
    answer: visualShapeName(visualShapeSolution(visualShapes)) }))
}

const shapeContours: Partial<Record<Shape, readonly Point[]>> = {
  ...Object.fromEntries(Object.entries(compositeShapes).map(([shape, { contour }]) => [shape, contour])),
  octagon: [[0, 2], [2, 0], [5, 0], [7, 2], [7, 5], [5, 7], [2, 7], [0, 5]],
  ...schoolNamedPolygons,
  rhombus: [[0, -1], [.65, 0], [0, 1], [-.65, 0]],
  trapezoid: [[-5, 0], [5, 0], [9, 6], [-9, 6]],
}
function fitted(points: readonly Point[], width: number, height: number, margin: number) {
  const xs = points.map(([x]) => x), ys = points.map(([, y]) => y)
  const left = Math.min(...xs), top = Math.min(...ys)
  const w = Math.max(...xs) - left, h = Math.max(...ys) - top
  const scale = Math.min((width - 2 * margin) / w, (height - 2 * margin) / h)
  return ([x, y]: Point): Point => [((width - w * scale) / 2) + (x - left) * scale, ((height - h * scale) / 2) + (y - top) * scale]
}

export function shapeSilhouette(shape: Shape): MeasurementWorkshop {
  const width = 40, height = 31
  const points = shapeContours[shape]
  const mark: DrawingMark = points
    ? { kind: 'polygon', points: points.map(fitted(points, width, height, 3)), fill: '#e9e2f2' }
    : shape === 'oval' ? { kind: 'path', at: [0, 0], d: 'M 3 15.5 A 17 10 0 1 0 37 15.5 A 17 10 0 1 0 3 15.5 Z' }
      : { kind: 'circle', at: [20, 15.5], radius: 12.5, fill: '#e9e2f2', outline: true }
  return { width, height, marks: [mark], questions: [] }
}

export function shapeAssembly(shape: keyof typeof compositeShapes, solution = false): MeasurementWorkshop {
  const width = 89, height = 36
  const { contour, parts } = compositeShapes[shape]
  const fit = fitted(contour, width, height, 3)
  return { width, height, marks: [
    ...parts.map((points, index): DrawingMark => ({
      kind: 'polygon', points: points.map(fit), fill: index === 0 ? '#c9dcea' : '#f4cdb6',
    })),
    { kind: 'line', points: [...contour, contour[0]!].map(fit), emphasis: true, solution: !solution },
  ], questions: [] }
}
