import type { DrawingMark, MeasurementWorkshop } from './measurement-workshop'
import { shuffle, type Rng } from './rng'
import type { ExerciseType, MathItem } from './types'

export const OBJECT_SHAPES = 'figures-formes-des-objets'
export const SHAPE_ASSEMBLY = 'figures-assembler-silhouettes'

const names = {
  circle: 'Cercle', rectangle: 'Rectangle', square: 'Carré', triangle: 'Triangle',
  octagon: 'Octogone', kite: 'Cerf-volant', parallelogram: 'Parallélogramme',
} as const
type Shape = keyof typeof names
type Point = readonly [number, number]

export const objectShapeExamples = {
  clock: { image: 'vocabulaire/heure-horloge/horloge.webp', label: 'Horloge', part: 'Le bord du cadran', shape: 'circle' },
  board: { image: 'vocabulaire/ecole-bureau/tableau-blanc.webp', label: 'Tableau', part: 'Le bord de la surface blanche', shape: 'rectangle' },
  sign: { image: 'vocabulaire/transports/panneau-stop.webp', label: 'Panneau STOP', part: 'Le bord de la face rouge', shape: 'octagon' },
  kite: { image: 'vocabulaire/loisirs/cerf-volant.webp', label: 'Cerf-volant', part: 'Le bord de la toile', shape: 'kite' },
  setSquare: { image: 'tcf/catalogue/objets/ecole/equerre.webp', label: 'Équerre', part: 'Le contour extérieur', shape: 'triangle' },
  tile: { image: 'maths/collections/problemes-illustres/carreau.webp', label: 'Carreau', part: 'Le bord de la face du dessus', shape: 'square' },
} as const satisfies Record<string, { image: string; label: string; part: string; shape: Shape }>

export const compositeShapes = {
  square: { parts: [[[0, 0], [3, 0], [3, 3]], [[0, 0], [3, 3], [0, 3]]], contour: [[0, 0], [3, 0], [3, 3], [0, 3]] },
  rectangle: { parts: [[[0, 0], [5, 0], [5, 3]], [[0, 0], [5, 3], [0, 3]]], contour: [[0, 0], [5, 0], [5, 3], [0, 3]] },
  triangle: { parts: [[[0, 3], [2, 0], [2, 3]], [[2, 3], [2, 0], [4, 3]]], contour: [[0, 3], [2, 0], [4, 3]] },
  parallelogram: { parts: [[[0, 3], [2, 0], [7, 0]], [[0, 3], [7, 0], [5, 3]]], contour: [[0, 3], [2, 0], [7, 0], [5, 3]] },
} satisfies Record<string, { parts: Point[][]; contour: Point[] }>

export type VisualShapesPractice =
  | { kind: 'object'; object: keyof typeof objectShapeExamples; options: Shape[] }
  | { kind: 'assembly'; shape: keyof typeof compositeShapes; options: Shape[] }

export const visualShapesTypes: ExerciseType[] = [
  { id: OBJECT_SHAPES, label: 'Retrouver des formes dans les objets',
    instruction: 'Observez la partie indiquée sur chaque objet. Cochez la figure qui correspond à son contour.' },
  { id: SHAPE_ASSEMBLY, label: 'Assembler des pièces et reconnaître le contour',
    instruction: 'Observez les deux pièces réunies. Suivez le contour extérieur, puis cochez la silhouette obtenue.' },
].map(type => ({ ...type, topic: 'figures', description: type.instruction, visual: 'texte', preferredCount: type.id === OBJECT_SHAPES ? 6 : 4,
  preferredColumns: 2, maxCount: type.id === OBJECT_SHAPES ? 6 : 4, supportsNumberRange: false }))

export function isVisualShapesPractice(type: string) {
  return type === OBJECT_SHAPES || type === SHAPE_ASSEMBLY
}

export function visualShapeSolution(item: VisualShapesPractice) {
  return item.kind === 'object' ? objectShapeExamples[item.object].shape : item.shape
}

export const visualShapeName = (shape: Shape) => names[shape]

export function visualShapesItems(type: string, count: number, rng: Rng): MathItem[] {
  const objects = shuffle(rng, Object.keys(objectShapeExamples) as Extract<VisualShapesPractice, { kind: 'object' }>['object'][])
  const assemblies = shuffle(rng, Object.keys(compositeShapes) as Extract<VisualShapesPractice, { kind: 'assembly' }>['shape'][])
  const choices = (correct: Shape, pool: readonly Shape[]) => shuffle(rng, [
    correct, ...shuffle(rng, pool.filter(shape => shape !== correct)).slice(0, 2),
  ])
  const items: VisualShapesPractice[] = type === OBJECT_SHAPES
    ? objects.slice(0, count).map(object => ({ kind: 'object', object, options: choices(objectShapeExamples[object].shape,
      ['rectangle', 'triangle', 'circle', 'square', 'octagon', 'kite']) }))
    : assemblies.slice(0, count).map(shape => ({ kind: 'assembly', shape, options: choices(shape, assemblies) }))
  return items.map(visualShapes => ({ layout: 'picture-math', worksheetPractice: { visualShapes },
    answer: visualShapeName(visualShapeSolution(visualShapes)) }))
}

const shapeContours: Partial<Record<Shape, Point[]>> = {
  ...Object.fromEntries(Object.entries(compositeShapes).map(([shape, { contour }]) => [shape, contour])),
  octagon: [[0, 2], [2, 0], [5, 0], [7, 2], [7, 5], [5, 7], [2, 7], [0, 5]],
  kite: [[2, 0], [4, 2], [2, 5], [0, 2]],
}
function fitted(points: Point[], width: number, height: number, margin: number) {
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
