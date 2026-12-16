import { isometryItems } from './isometry'
import { fmt } from './column-arith'
import { int, pick, shuffle, type Rng } from './rng'
import type { CoordPath, MathItem } from './types'

export const CLASSIFY_ANGLES = 'figures-angles'
export const ANGLE_CLASSES = ['aigu', 'droit', 'plat', 'obtus', 'rentrant'] as const

const ANGLES = [
  { image: '01', answer: 'aigu' },
  { image: '02', answer: 'droit' },
  { image: '03', answer: 'obtus' },
  { image: '04', answer: 'droit' },
  { image: '05', answer: 'aigu' },
  { image: '06', answer: 'obtus' },
  { image: '07', answer: 'obtus' },
  { image: '08', answer: 'aigu' },
  { image: '09', answer: 'droit' },
  { image: '10', answer: 'aigu' },
  { image: '11', answer: 'droit' },
  { image: '12', answer: 'obtus' },
] as const

const angleOpenings = {
  aigu: [32, 45, 58, 71], droit: [90, 90, 90, 90], plat: [180, 180, 180, 180],
  obtus: [112, 126, 140, 154], rentrant: [205, 225, 252, 305],
} as const

const drawnAngles = ANGLE_CLASSES.map((answer, group) => angleOpenings[answer].map((degrees, index) => {
  const style = (index + group) % 4
  return {
    id: String(13 + group * 4 + index), answer, degrees,
    rotation: [-22, 18, 60, 163][style]! + group * 19,
    lengths: [[38, 32], [29, 32], [33, 24], [29, 40]][style]!,
    color: ['#245895', '#922651', '#216a55', '#8d451c'][style]!,
  }
}))

const drawnAngleById = new Map(drawnAngles.flat().map(angle => [angle.id, angle]))
export function classificationAngleDrawing(id: string) {
  return drawnAngleById.get(id)
}

export function generateRulerSegments(rng: Rng): NonNullable<MathItem['segments']> {
  const lengthsMm = shuffle(rng, [
    int(rng, 25, 45),
    int(rng, 50, 80),
    int(rng, 90, 120),
  ])
  const units: Array<'mm' | 'cm'> = shuffle(rng, ['mm', 'cm', pick(rng, ['mm', 'cm'] as const)])
  // Garantir au moins 1 cm et 1 mm.
  if (!units.includes('cm')) units[0] = 'cm'
  if (!units.includes('mm')) units[1] = 'mm'
  return lengthsMm.map((mm, i) => ({
    mm,
    unit: units[i]!,
    display: units[i] === 'cm' ? fmt(mm / 10) : String(mm),
    slope: (rng() < 0.5 ? -1 : 1) * (2 + int(rng, 0, 6)) / 100,
  }))
}

const RULER_QUESTIONS = ['Quel est le plus long segment ?', 'Quel est le plus court segment ?']

const CUBE_NETS = [
  { image: '01', valid: true },
  { image: '02', valid: false },
  { image: '03', valid: true },
  { image: '04', valid: false },
  { image: '05', valid: true },
  { image: '06', valid: false },
  { image: '07', valid: true },
  { image: '08', valid: false },
  { image: '09', valid: true },
  { image: '10', valid: false },
  { image: '11', valid: true },
  { image: '12', valid: false },
] as const

export function geometryImageChoices(type: string): MathItem[] {
  if (type === CLASSIFY_ANGLES) return [...ANGLES.map(({ image, answer }) => ({ id: image, answer })), ...drawnAngles.flat()].map(({ id, answer }) => ({
    layout: 'text', exerciseImage: { kind: 'angles', id }, answer,
  }))
  if (type === 'figures-patrons-cube') return CUBE_NETS.map(({ image: id, valid }) => ({
    layout: 'text', exerciseImage: { kind: 'cube-nets', id },
    answer: valid ? 'Oui, c’est un patron de cube.' : 'Non, des faces se superposeraient.',
  }))
  return []
}

export function buildTranslationConstruction(points: { x: number; y: number }[], dx: number, dy: number): MathItem {
  const image = points.map(({ x, y }) => ({ x: x + dx, y: y + dy }))
  const paths: CoordPath[] = [
    { id: 'source', kind: 'polygon', points, reveal: 'always' },
    { id: 'image', kind: 'polygon', points: image, stroke: 'dashed', reveal: 'answer' },
  ]
  const prompt = `Déplacez la figure de ${Math.abs(dx)} carreaux vers la ${dx > 0 ? 'droite' : 'gauche'} et de ${Math.abs(dy)} ${Math.abs(dy) === 1 ? 'carreau' : 'carreaux'} vers le ${dy > 0 ? 'haut' : 'bas'}.`
  return {
    layout: 'coord',
    coordTask: 'construct',
    coordScene: {
      variant: 'axes',
      axis: 'numeric',
      cols: 16,
      rows: 12,
      range: 8,
      rangeX: 8,
      rangeY: 6,
      cellMm: 5,
      unitSquares: 1,
      hideAxes: true,
      marks: [],
      paths,
    },
    prompt,
    answer: `Image translatée de (${dx} ; ${dy}).`,
  }
}

export function tryGenerateGeometryPractice(typeId: string, rng: Rng, count: number): MathItem[] | null {
  const isometry = isometryItems(typeId, count, rng)
  if (isometry) return isometry.items
  if (typeId === CLASSIFY_ANGLES) {
    const groups = shuffle(rng, drawnAngles.map(group => shuffle(rng, group)))
    const angles = groups[0]!.flatMap((_, index) => groups.map(group => group[index]!))
    return shuffle(rng, angles.slice(0, count)).map(({ id, answer }) => ({ layout: 'text', exerciseImage: { kind: 'angles', id }, answer }))
  }
  if (typeId === 'figures-patrons-cube') {
    const variants = shuffle(rng, CUBE_NETS)
    return Array.from({ length: count }, (_, i) => {
      const net = variants[i % variants.length]!
      return {
        layout: 'text',
        exerciseImage: { kind: 'cube-nets', id: net.image },
        answer: net.valid ? 'Oui, c’est un patron de cube.' : 'Non, des faces se superposeraient.',
      }
    })
  }
  if (typeId === 'mesures-segments') {
    const segments = generateRulerSegments(rng)
    const lengths = segments.map(({ mm }) => mm)
    const letter = (length: number) => String.fromCharCode(97 + lengths.indexOf(length))
    return [{
      layout: 'segment-measure',
      segments,
      options: RULER_QUESTIONS,
      answer: `${letter(Math.max(...lengths))} ; ${letter(Math.min(...lengths))}`,
    }]
  }
  return null
}
