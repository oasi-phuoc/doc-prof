import {
  buildLineConstruction,
  buildSymmetryConstruction,
  constructionLineDirections,
  constructionSymmetryLabels,
} from './geometry-constructions'
import { buildTranslationConstruction } from './geometry-practice'
import type { MathItem } from './types'

const types = [
  'figures-tracer-droites', 'reperage-itineraires', 'transformations-tracer-axes', 'transformations-translation',
]

export function isConstructionExercise(type: string): boolean {
  return types.includes(type)
}

export type MathEditorControl = {
  label: string
  value: number
  options?: readonly string[]
  min?: number
  max?: number
  integer?: boolean
  step?: number
}
export type MathEditorObjects = { label: string; title: string; groups: number[][]; labels?: readonly string[] }
export type MathEditorModel = {
  controls: MathEditorControl[]
  change: (position: number, value: number, drafts?: ReadonlyArray<number | null>) => MathItem | string
  useDrafts?: boolean
  objects?: MathEditorObjects
}

export function constructionEditor(item: MathItem, type: string): MathEditorModel | undefined {
  const scene = item.coordScene
  if (!scene) return
  const { paths = [], marks } = scene
  function model(controls: MathEditorControl[], build: (values: number[]) => MathItem | string): MathEditorModel {
    return {
      controls,
      change(position, value) {
        if (!Number.isInteger(value)) return 'Saisissez un nombre entier.'
        const next = build(controls.map((field, index) => index === position ? value : field.value))
        return typeof next === 'string' ? next : { ...item, ...next }
      },
    }
  }

  if (type === 'figures-tracer-droites') {
    const given = paths.find(({ id }) => id === 'given')
    const point = marks[0]
    if (!point || given?.kind !== 'line' || given.a == null || given.b == null || given.c == null) return
    const direction = constructionLineDirections.findIndex(({ a, b }) => a === given.a && b === given.b)
    const offset = given.a * point.x + given.b * point.y + given.c
    return model([
      { label: 'Construction', value: Number(item.prompt?.includes('perpendiculaire')), options: ['Droite parallèle', 'Droite perpendiculaire'] },
      { label: 'Orientation de la droite donnée', value: direction, options: constructionLineDirections.map(({ label }) => label) },
      { label: 'Abscisse de P', value: point.x }, { label: 'Ordonnée de P', value: point.y },
    ], ([kind, selected, x, y]) => {
      const line = constructionLineDirections[selected!]
      if (!line || Math.abs(x!) > 4 || Math.abs(y!) > 3) return 'Placez le point P dans le cadre de construction.'
      const c = offset - line.a * x! - line.b * y!
      if (Math.abs(c) > Math.abs(line.a) * 5 + Math.abs(line.b) * 4) return 'La droite donnée doit traverser le cadre.'
      return buildLineConstruction({ x: x!, y: y! }, line.a, line.b, c, kind === 0)
    })
  }

  if (type === 'transformations-tracer-axes') {
    const polygon = paths.find(({ id }) => id === 'shape')
    if (polygon?.kind !== 'polygon' || !polygon.points?.[1]) return
    const count = paths.length - 1
    const selected = count === 4 ? 0 : count === 2 ? 1 : count === 1 ? 2 : 3
    const rotated = Number(polygon.points[0]!.x === polygon.points[1]!.x)
    return model([
      { label: 'Figure', value: selected, options: constructionSymmetryLabels },
      { label: 'Orientation', value: rotated, options: ['Horizontale', 'Quart de tour'] },
    ], ([shape, orientation]) => buildSymmetryConstruction(shape!, orientation === 1, 0))
  }

  if (type === 'transformations-translation') {
    const source = paths.find(({ id }) => id === 'source')
    const image = paths.find(({ id }) => id === 'image')
    if (source?.kind !== 'polygon' || image?.kind !== 'polygon' || !source.points?.[0] || !image.points?.[0]) return
    const points = source.points
    const dx = image.points[0].x - points[0]!.x
    const dy = image.points[0].y - points[0]!.y
    return model([{ label: 'Déplacement horizontal', value: dx }, { label: 'Déplacement vertical', value: dy }], ([x, y]) => {
      if (x === 0 && y === 0) return 'Choisissez un déplacement différent de zéro.'
      if (points.some((point) => Math.abs(point.x + x!) > (scene.rangeX ?? 8) ||
        Math.abs(point.y + y!) > (scene.rangeY ?? 6))) return 'La figure déplacée doit rester dans le quadrillage.'
      return buildTranslationConstruction(points, x!, y!)
    })
  }

  if (type === 'reperage-itineraires') {
    const route = paths.find(({ id }) => id === 'route')
    if (route?.kind !== 'segment' || route.points?.length !== 4) return
    const [start, first, second, finish] = route.points
    const target = marks.find(({ x, y }) => x === finish!.x && y === finish!.y)
    if (!target?.label) return
    const horizontal = Math.sign(first!.x - start!.x)
    const vertical = Math.sign(second!.y - first!.y)
    const follow = route.reveal === 'answer'
    return model([
      { label: 'Carreaux au premier déplacement', value: Math.abs(first!.x - start!.x) },
      { label: 'Carreaux au deuxième déplacement', value: Math.abs(second!.y - first!.y) },
      { label: 'Carreaux au troisième déplacement', value: Math.abs(finish!.x - second!.x) },
    ], ([a, b, c]) => {
      if (a! < 1 || b! < 1 || c! < 1) return 'Chaque déplacement doit couvrir au moins un carreau.'
      const corner = { x: start!.x + a! * horizontal, y: start!.y }
      const turn = { x: corner.x, y: corner.y + b! * vertical }
      const end = { x: turn.x - c! * horizontal, y: turn.y }
      const points = [start!, corner, turn, end]
      if (points.some(({ x, y }) => Math.abs(x) > (scene.rangeX ?? 5) || Math.abs(y) > (scene.rangeY ?? 4))) {
        return 'Le trajet doit rester dans le quadrillage.'
      }
      if (marks.some((mark) => mark !== target && mark.x === end.x && mark.y === end.y)) return 'Le point d’arrivée doit rester distinct.'
      const code = [
        `${a} vers l’${horizontal > 0 ? 'est' : 'ouest'}`,
        `${b} vers le ${vertical > 0 ? 'nord' : 'sud'}`,
        `${c} vers l’${horizontal > 0 ? 'ouest' : 'est'}`,
      ].join(', puis ')
      const answer = follow ? target.label! : code
      return {
        ...item,
        prompt: follow ? `Le nord est en haut. Partez de D. Tracez le trajet en carreaux : ${code}.` : item.prompt,
        answer,
        coordScene: { ...scene, paths: paths.map((path) => path === route ? { ...route, points } : path),
          marks: marks.map((mark) => mark === target ? { ...mark, ...end } : mark) },
        coordQuestions: item.coordQuestions?.map((question) => ({ ...question, answer })),
      }
    })
  }
}
