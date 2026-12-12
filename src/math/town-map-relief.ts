import { townMapSize, type TownMapPoint } from './town-map-scenes'

export const TOWN_MAP_RELIEF = 'relief'
export const townReliefPointIds = ['A', 'B', 'C'] as const
type ReliefPointId = typeof townReliefPointIds[number]

export type TownMapRelief = readonly [x: number, y: number, radiusX: number, radiusY: number, base: number, step: number]
export type TownMapReliefQuestion =
  | { kind: 'altitude'; point: ReliefPointId }
  | { kind: 'comparer-altitudes' | 'denivele'; from: ReliefPointId; to: ReliefPointId }

export const townReliefExample: TownMapRelief = [225, 144, 174, 117, 120, 30]
export const townReliefIllustration = 'reperage-courbes-niveau'

export function townMapContours([x, y, radiusX, radiusY, base, step]: TownMapRelief) {
  const west = x < townMapSize.width / 2
  const labelAngle = west ? 1.15 : Math.PI - 1.15
  // Les repères sont espacés du côté tourné vers l’intérieur de la carte.
  const pointIndices = west ? [2, 0, 30] : [14, 16, 18]
  return [1, .73, .47].map((scale, index) => {
    function contour(angle: number): TownMapPoint {
      const irregularity = 1 + .08 * Math.sin(angle * 3) + .04 * Math.cos(angle * 5)
      return [x + radiusX * scale * irregularity * Math.cos(angle),
        y + radiusY * scale * irregularity * Math.sin(angle)]
    }
    const points = Array.from({ length: 32 }, (_, i) => contour(i * Math.PI / 16))
    return { altitude: base + index * step, points, label: contour(labelAngle),
      marker: points[pointIndices[index]!]!, placeLabelOnRight: west }
  })
}

export function townMapReliefTask(question: TownMapReliefQuestion, relief: TownMapRelief,
  order: readonly ReliefPointId[] = townReliefPointIds) {
  const [, , , , base, step] = relief
  const altitude = (point: ReliefPointId) => base + order.indexOf(point) * step
  if (question.kind === 'altitude') return {
    prompt: `Quelle est l’altitude du point ${question.point} ?`,
    answer: `${altitude(question.point)} m.`,
  }
  const { from, to } = question
  const first = altitude(from)
  const second = altitude(to)
  if (question.kind === 'comparer-altitudes') return {
    prompt: `Quel point est le plus haut, ${from} ou ${to} ?`,
    answer: first > second ? `${from} est plus haut. ${first} m > ${second} m.`
      : `${to} est plus haut. ${second} m > ${first} m.`,
  }
  const high = Math.max(first, second)
  const low = Math.min(first, second)
  return {
    prompt: `Calculez le dénivelé entre les points ${from} et ${to}.`,
    answer: `${high} m − ${low} m = ${high - low} m.`,
  }
}
