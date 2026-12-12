import { fmt } from './column-arith'
import type { DrawingMark, MeasurementWorkshop } from './measurement-workshop'
import { int, type Rng } from './rng'

type Point = readonly [number, number]
const fill = '#c9dcea'
const secondFill = '#d7e4b7'
const polygon = (points: Point[], color = fill): DrawingMark => ({ kind: 'polygon', points, fill: color })
const line = (points: Point[], options: { dashed?: boolean; solution?: boolean; emphasis?: boolean } = {}): DrawingMark =>
  ({ kind: 'line', points, ...options })
const text = (x: number, y: number, value: string): DrawingMark => ({ kind: 'text', at: [x, y], text: value })
const rect = (x: number, y: number, width: number, height: number, color?: string) =>
  polygon([[x, y], [x + width, y], [x + width, y + height], [x, y + height]], color)
const question = (prompt: string, solution: string, choices?: string[]) => ({ prompt, solution, choices })

export function areaUnitSquare(amount: number): MeasurementWorkshop {
  const origin = 23, end = 73
  return { width: 96, height: 74, marks: [
    rect(origin, 14, 50, 50, 'none'),
    rect(origin, 59, 5, 5),
    ...Array.from({ length: 9 }, (_, i) => {
      const x = origin + (i + 1) * 5, y = 14 + (i + 1) * 5
      return [line([[x, 14], [x, 64]]), line([[origin, y], [end, y]])]
    }).flat(),
    text(48, 9, '1 dm = 10 cm'),
    text(83, 40, '1 dm'),
    text(48, 71, 'Un petit carré vaut 1 cm²'),
  ], questions: [
    question('Combien de petits carrés couvrent 1 dm² ?', '10 × 10 = 100 petits carrés.'),
    question(`Écrivez ${amount} dm² en cm².`, `${amount} × 100 = ${amount * 100} cm².`),
    question(`Écrivez ${amount * 100 + 50} cm² en dm².`, `${amount * 100 + 50} ÷ 100 = ${fmt(amount + 0.5)} dm².`),
  ] }
}

export function triangleHeight(base: number, height: number, variant = 0): MeasurementWorkshop {
  const scale = Math.min(43 / base, 27 / height)
  const foot = 24, near = 43, far = near + base * scale, ground = 40, top = ground - height * scale
  const [heightLabel, shortSideLabel, longSideLabel] = [
    ['A', 'B', 'C'], ['B', 'A', 'C'], ['C', 'A', 'B'],
    ['A', 'C', 'B'], ['B', 'C', 'A'], ['C', 'B', 'A'],
  ][variant % 6]!
  const x = (at: number) => variant >= 6 ? 112 - at : at
  const vertex: Point = [x(foot), top]
  return { width: 112, height: 53, marks: [
    polygon([vertex, [x(near), ground], [x(far), ground]]),
    line([[x(near), ground], [x(far), ground]], { emphasis: true }),
    line([[x(foot), ground], [x(near), ground]], { dashed: true }),
    line([vertex, [x(foot), ground]], { dashed: true }),
    line([[x(foot), ground - 4], [x(foot + 4), ground - 4], [x(foot + 4), ground]], { solution: true }),
    text(x(foot - 5), (top + ground) / 2, heightLabel!),
    { ...text(x(foot - 10), (top + ground) / 2 + 6, `${height} cm`), solution: true },
    text(x((foot + near) / 2 - 1), (top + ground) / 2 + 5, shortSideLabel!),
    text(x((foot + far) / 2 + 2), (top + ground) / 2 - 3, longSideLabel!),
    text(x((near + far) / 2), ground + 7, `Base ${base} cm`),
  ], questions: [
    question('Quel segment donne la hauteur de cette base ?', heightLabel!, ['A', 'B', 'C']),
    question(`Cette hauteur mesure ${height} cm. Calculez l’aire du triangle.`, `${base} × ${height} ÷ 2 = ${fmt(base * height / 2)} cm².`),
  ] }
}

export function pairedTriangles(base: number, height: number): MeasurementWorkshop {
  const scale = Math.min(60 / base, 29 / height)
  const left = 23, right = left + base * scale, skew = Math.min(13, base * scale / 3), bottom = 39, top = bottom - height * scale
  return { width: 115, height: 53, marks: [
    polygon([[left, bottom], [right, bottom], [right + skew, top]]),
    polygon([[left, bottom], [left + skew, top], [right + skew, top]], secondFill),
    line([[left + skew, top], [left + skew, bottom]], { dashed: true }),
    line([[left + skew, bottom - 3], [left + skew + 3, bottom - 3], [left + skew + 3, bottom]]),
    text((left + right) / 2, 47, `Base ${base} cm`),
    text(left + skew + 3, (top + bottom) / 2 + 1, `${height} cm`),
  ], questions: [
    question('Calculez l’aire de tout le parallélogramme.', `${base} × ${height} = ${base * height} cm².`),
    question('Calculez l’aire d’un des deux triangles.', `${base * height} ÷ 2 = ${fmt(base * height / 2)} cm².`),
  ] }
}

export function rhombusDiagonals(horizontal: number, vertical: number, showFrame = false): MeasurementWorkshop {
  const scale = Math.min(68 / horizontal, 38 / vertical)
  const [x, y] = [61, 26]
  const halfWidth = horizontal * scale / 2, halfHeight = vertical * scale / 2
  const left: Point = [x - halfWidth, y], right: Point = [x + halfWidth, y]
  const top: Point = [x, y - halfHeight], bottom: Point = [x, y + halfHeight]
  return { width: 122, height: 58, marks: [
    ...(showFrame ? [line([left, [left[0], top[1]], [right[0], top[1]], [right[0], bottom[1]],
      [left[0], bottom[1]], left], { dashed: true })] : []),
    polygon([left, top, right, bottom]),
    line([left, right], { dashed: true }), line([top, bottom], { dashed: true }),
    line([[x, y - 3], [x + 3, y - 3], [x + 3, y]]),
    text(x, 52, `Diagonale horizontale ${horizontal} cm`),
    text(x, 57, `Diagonale verticale ${vertical} cm`),
  ], questions: [
    question('Calculez l’aire du losange avec les deux diagonales.', `${horizontal} × ${vertical} ÷ 2 = ${fmt(horizontal * vertical / 2)} cm².`),
  ] }
}

export function halfDisk(diameter: number): MeasurementWorkshop {
  const x = 55, y = 28, r = 21
  const arc: Point[] = Array.from({ length: 41 }, (_, i) => {
    const angle = Math.PI * i / 40
    return [x - r * Math.cos(angle), y - r * Math.sin(angle)]
  })
  const radius = diameter / 2
  const area = 3.14 * radius ** 2
  const rounded = fmt(Number((area / 2).toFixed(2)))
  return { width: 110, height: 55, marks: [
    polygon(arc, secondFill),
    { kind: 'circle', at: [x, y], radius: r, fill: 'none', outline: true },
    line([[x - r, y], [x + r, y]]),
    { kind: 'circle', at: [x, y], radius: 0.8, fill: '#30455a' },
    text(x, 40, `Diamètre ${diameter} cm`),
  ], questions: [
    question('Trouvez le rayon du disque.', `${diameter} ÷ 2 = ${fmt(radius)} cm.`),
    question('Calculez l’aire de la moitié colorée. Prenez π ≈ 3,14. Arrondissez au centième.', `3,14 × ${fmt(radius)} × ${fmt(radius)} ÷ 2 ≈ ${rounded} cm².`),
  ] }
}

export function scaledArea(length: number, width: number, factor: number): MeasurementWorkshop {
  const ratio = Math.min(30 / (factor * width), 49 / (factor * length))
  const actualWidth = length * ratio, actualHeight = width * ratio
  const left = 30 - actualWidth / 2, right = 89 - actualWidth * factor / 2
  return { width: 120, height: 52, marks: [
    rect(left, 38 - actualHeight, actualWidth, actualHeight),
    rect(right, 38 - actualHeight * factor, actualWidth * factor, actualHeight * factor, secondFill),
    text(30, 45, `Départ ${length} cm sur ${width} cm`), text(89, 45, `Longueurs × ${factor}`),
  ], questions: [
    question('Calculez l’aire du rectangle de départ.', `${length} × ${width} = ${length * width} cm².`),
    question('Trouvez les deux nouvelles longueurs et la nouvelle aire.', `${length * factor} cm et ${width * factor} cm. L’aire vaut ${length * factor} × ${width * factor} = ${length * width * factor ** 2} cm².`),
    question('Par combien l’aire est-elle multipliée ?', `${factor} × ${factor} = ${factor ** 2}.`),
  ] }
}

export function equalAreaRectangles(): MeasurementWorkshop {
  return { width: 108, height: 39, marks: [
    rect(9, 10, 36, 12), rect(72, 10, 24, 18, secondFill),
    text(27, 7, '6 cm'), text(84, 7, '4 cm'),
    text(4, 17, '2 cm'), text(102, 21, '3 cm'),
    text(27, 34, 'A'), text(84, 34, 'B'),
  ], questions: [] }
}

export function paintWall(width: number, height: number, door: number, coverage: number): MeasurementWorkshop {
  const scale = Math.min(72 / width, 32 / height)
  const left = 25, bottom = 42, right = left + width * scale, top = bottom - height * scale
  const doorLeft = left + scale, doorRight = doorLeft + door * scale, doorTop = bottom - 2 * scale
  const wallArea = width * height, doorArea = door * 2, area = wallArea - doorArea
  const pots = Math.ceil(area / coverage)
  return { width: 119, height: 58, marks: [
    polygon([[left, bottom], [left, top], [right, top], [right, bottom], [doorRight, bottom],
      [doorRight, doorTop], [doorLeft, doorTop], [doorLeft, bottom]], secondFill),
    text((left + right) / 2, top - 3, `Mur ${width} m de large`),
    text(left - 10, (top + bottom) / 2, `${height} m`),
    text((doorLeft + doorRight) / 2, bottom + 7, `Porte ${door} m × 2 m`),
  ], questions: [
    question('Calculez l’aire du mur à peindre autour de la porte.', `${wallArea} − ${doorArea} = ${area} m².`),
    question(`Un pot couvre ${coverage} m². Combien de pots entiers faut-il au minimum ?`,
      `${pots === 1 ? 'Un seul pot suffit.' : `${pots} pots couvrent ${pots * coverage} m². Avec un pot de moins, on ne couvre que ${(pots - 1) * coverage} m².`}`),
  ] }
}

export const areaExerciseTypes = {
  units: 'aires-unites-carrees',
  height: 'aires-reperer-hauteur',
  triangles: 'aires-deux-triangles',
  diagonals: 'aires-losange-diagonales',
  halfDisk: 'aires-demi-disque',
  scale: 'aires-agrandissement',
  paint: 'aires-mur-peinture',
} as const

type AreaExerciseType = (typeof areaExerciseTypes)[keyof typeof areaExerciseTypes]
type Dimension = readonly [label: string, min: number, max: number]
type Definition = readonly [label: string, instruction: string, dimensions: readonly Dimension[],
  draw: (values: number[], variant: number) => MeasurementWorkshop]

const definitions = {
  [areaExerciseTypes.units]: ['Convertir des unités carrées', 'Observez le grand carré. Convertissez les mesures dans l’unité demandée.',
    [['Aire de départ (dm²)', 2, 9]], ([amount]) => areaUnitSquare(amount!)],
  [areaExerciseTypes.height]: ['Repérer une hauteur extérieure', 'Repérez la base. Choisissez le trait qui forme un angle droit avec cette base prolongée.',
    [['Base (cm)', 4, 12], ['Hauteur (cm)', 3, 8]], ([base, height], variant) => triangleHeight(base!, height!, variant)],
  [areaExerciseTypes.triangles]: ['Deux triangles dans un parallélogramme', 'Lisez la base et la hauteur. Comparez les aires.',
    [['Base (cm)', 4, 12], ['Hauteur (cm)', 3, 8]], ([base, height]) => pairedTriangles(base!, height!)],
  [areaExerciseTypes.diagonals]: ['Calculer l’aire d’un losange avec ses diagonales', 'Lisez la longueur totale de chaque diagonale.',
    [['Diagonale horizontale (cm)', 5, 14], ['Diagonale verticale (cm)', 3, 10]], ([a, b]) => rhombusDiagonals(a!, b!)],
  [areaExerciseTypes.halfDisk]: ['Calculer l’aire d’un demi-disque', 'Lisez le diamètre. Trouvez l’aire de la partie colorée.',
    [['Diamètre (cm)', 4, 20]], ([diameter]) => halfDisk(diameter!)],
  [areaExerciseTypes.scale]: ['Comparer les aires après un agrandissement', 'Calculez les longueurs du rectangle agrandi. Comparez les deux aires.',
    [['Longueur (cm)', 4, 8], ['Largeur (cm)', 2, 4], ['Facteur d’agrandissement', 2, 4]],
    ([length, width, factor]) => scaledArea(length!, width!, factor!)],
  [areaExerciseTypes.paint]: ['Peindre un mur avec une porte', 'Calculez la surface à peindre. Déterminez le nombre de pots nécessaires.',
    [['Largeur du mur (m)', 4, 8], ['Hauteur du mur (m)', 3, 5], ['Largeur de la porte (m)', 1, 2], ['Surface couverte par un pot (m²)', 4, 9]],
    ([width, height, door, coverage]) => paintWall(width!, height!, door!, coverage!)],
} satisfies Record<AreaExerciseType, Definition>

export type AreaPracticeValues = { type: AreaExerciseType; values: number[]; variant: number }
export const isAreaExercise = (type: string): type is AreaExerciseType => Object.hasOwn(definitions, type)
export const areaPracticeDimensions = (type: AreaExerciseType): readonly Dimension[] => definitions[type][2]

export function buildAreaPractice(areaPractice: AreaPracticeValues): MeasurementWorkshop {
  const { type, values, variant } = areaPractice
  return { ...definitions[type][3](values, variant), areaPractice }
}

export const areaPracticeDefinitions = Object.fromEntries(
  (Object.keys(definitions) as AreaExerciseType[]).map(type => {
    const [label, instruction, dimensions] = definitions[type]
    return [type, ['aires', label, instruction, (rng: Rng) => buildAreaPractice({
      type,
      values: dimensions.map(([, min, max]) => int(rng, min, max)),
      variant: type === areaExerciseTypes.height ? int(rng, 0, 11) : 0,
    })] as const]
  }),
)
