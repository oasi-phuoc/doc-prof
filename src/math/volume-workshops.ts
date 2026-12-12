import type { DrawingMark, MeasurementWorkshop } from './measurement-workshop'
import { int, pick, type Rng } from './rng'

type Point = readonly [number, number]
type SpacePoint = readonly [number, number, number]

const blue = '#c9dcea'
const green = '#d7e4b7'
const coral = '#f4cdb6'
const format = (value: number) => String(Number(value.toFixed(2))).replace('.', ',')
const cubic = (value: number) => format(value) + ' cm³'

const line = (points: Point[], dashed = false): DrawingMark => ({ kind: 'line', points, dashed })
const surface = (points: Point[], fill: string): DrawingMark => ({ kind: 'polygon', points, fill })
const text = (x: number, y: number, label: string, align: 'start' | 'middle' | 'end' = 'middle'): DrawingMark =>
  ({ kind: 'text', at: [x, y], text: label, align })
const point = (x: number, y: number): DrawingMark => ({ kind: 'circle', at: [x, y], radius: 0.8, fill: '#30455a' })
const question = (prompt: string, solution: string, choices?: string[]) => ({ prompt, solution, choices })

function projection(x: number, y: number) {
  return ([length, depth, height]: SpacePoint): Point => [x + length + 0.48 * depth, y - height - 0.38 * depth]
}

function projected(project: ReturnType<typeof projection>, points: SpacePoint[]): Point[] {
  return points.map(project)
}

function box(project: ReturnType<typeof projection>, w: number, d: number, h: number, fill: string): DrawingMark[] {
  return [
    surface(projected(project, [[0, 0, 0], [w, 0, 0], [w, 0, h], [0, 0, h]]), fill),
    surface(projected(project, [[w, 0, 0], [w, d, 0], [w, d, h], [w, 0, h]]), fill),
    surface(projected(project, [[0, 0, h], [w, 0, h], [w, d, h], [0, d, h]]), fill),
  ]
}

function ellipse(cx: number, cy: number, rx: number, ry: number, from = 0, to = 2 * Math.PI): Point[] {
  return Array.from({ length: 33 }, (_, i) => {
    const angle = from + (to - from) * i / 32
    return [cx + rx * Math.cos(angle), cy + ry * Math.sin(angle)]
  })
}

export function cubicUnits(amount: number, unit: 'dm' | 'm', toSmaller = true): MeasurementWorkshop {
  const next = unit === 'dm' ? 'cm' : 'dm'
  const project = projection(95, 54)
  const grid = Array.from({ length: 11 }, (_, i) => 13 + i * 4)
  return {
    values: [amount, Number(unit === 'm'), Number(toSmaller)], width: 150, height: 67, calculationDraft: true, marks: [
    text(33, 8, 'Une couche'), text(117, 8, 'Le cube entier'),
    ...grid.flatMap((x, i) => [line([[x, 13], [x, 53]]), line([[13, 13 + i * 4], [53, 13 + i * 4]])]),
    ...box(project, 30, 30, 30, blue),
    ...Array.from({ length: 9 }, (_, i) => {
      const z = (i + 1) * 3
      return line(projected(project, [[0, 0, z], [30, 0, z], [30, 30, z]]))
    }),
    text(33, 62, '10 × 10 petits cubes'), text(116, 62, '10 couches de petits cubes'),
  ], questions: [
    question('Combien de petits cubes y a-t-il dans une couche ?', '10 × 10 = 100'),
    question(`Chaque petit cube occupe 1 ${next}³. Combien de ${next}³ y a-t-il dans 1 ${unit}³ ?`, `100 × 10 = 1 000 ${next}³`),
    toSmaller
      ? question(`Convertis ${format(amount)} ${unit}³ en ${next}³.`, `${format(amount)} × 1 000 = ${format(amount * 1000)} ${next}³`)
      : question(`Convertis ${format(amount * 1000)} ${next}³ en ${unit}³.`, `${format(amount * 1000)} ÷ 1 000 = ${format(amount)} ${unit}³`),
  ] }
}

export function triangularPrism(base: number, altitude: number, depth: number): MeasurementWorkshop {
  const project = projection(31, 55)
  const w = 50, d = 33, h = 32
  const baseArea = base * altitude / 2
  const triangle: SpacePoint[] = [[0, 0, 0], [w, 0, 0], [0, 0, h]]
  return {
    values: [base, altitude, depth], width: 146, height: 69, calculationDraft: true, marks: [
    surface(projected(project, [[0, 0, h], [w, 0, 0], [w, d, 0], [0, d, h]]), blue),
    surface(triangle.map(project), green),
    line(projected(project, [[0, 0, 0], [0, d, 0], [w, d, 0]]), true),
    line(projected(project, [[0, d, 0], [0, d, h]]), true),
    line(projected(project, [[0, 0, 4], [4, 0, 4], [4, 0, 0]])),
    text(28, 39, altitude + ' cm', 'end'), text(55, 62, base + ' cm'),
    text(91, 57, depth + ' cm'),
  ], questions: [
    question('Quelle est la forme de la base mise en évidence ?', 'Un triangle rectangle', ['Un rectangle', 'Un triangle rectangle', 'Un carré']),
    question('Calcule l’aire de la base triangulaire.', `${base} × ${altitude} ÷ 2 = ${format(baseArea)} cm²`),
    question('Calcule le volume du prisme.', `${format(baseArea)} × ${depth} = ${cubic(baseArea * depth)}`),
  ] }
}

export function cylindricalTank(diameter: number, height: number): MeasurementWorkshop {
  const cx = 71, rx = 31, ry = 6, top = 15, bottom = 53
  const radius = diameter / 2
  return {
    values: [diameter, height], width: 146, height: 65, calculationDraft: true, marks: [
    surface([[cx - rx, top], [cx + rx, top], ...ellipse(cx, bottom, rx, ry, 0, Math.PI)], blue),
    surface(ellipse(cx, top, rx, ry), green),
    line(ellipse(cx, bottom, rx, ry, Math.PI, 2 * Math.PI), true),
    { kind: 'line', points: [[cx - rx, top], [cx + rx, top]], endMarks: true },
    { kind: 'line', points: [[109, top], [109, bottom]], endMarks: true },
    text(cx, 7, diameter + ' cm'), text(113, 35, height + ' cm', 'start'),
  ], questions: [
    question('Le trait sur la base représente le diamètre. Quel est le rayon ?', `${diameter} ÷ 2 = ${format(radius)} cm`),
    question('Quel calcul donne l’aire de la base ?', `3,14 × ${format(radius)}²`, [`3,14 × ${diameter}²`, `3,14 × ${format(radius)}²`, `3,14 × ${format(radius)}`]),
    question('Calcule le volume du cylindre avec π ≈ 3,14. Arrondis au centième si nécessaire.', `3,14 × ${format(radius)}² × ${height} ≈ ${cubic(3.14 * radius ** 2 * height)}`),
  ] }
}

export function comparePyramid(side: number, height: number): MeasurementWorkshop {
  const first = projection(14, 61), second = projection(92, 61)
  const w = 27, d = 22, h = 31
  const foot = second([w / 2, d / 2, 0]), apex = second([w / 2, d / 2, h])
  const a = second([0, 0, 0]), b = second([w, 0, 0]), c = second([w, d, 0]), e = second([0, d, 0])
  const volume = side ** 2 * height
  return {
    values: [side, height], width: 146, height: 69, calculationDraft: true, marks: [
    text(34, 9, 'Prisme droit'), text(113, 9, 'Pyramide'),
    ...box(first, w, d, h, blue),
    surface([a, b, apex], coral), surface([b, c, apex], coral),
    line([a, e, c], true), line([foot, apex], true),
    point(...foot),
    text(12, 45, height + ' cm', 'end'), text(115, 45, height + ' cm', 'start'),
    text(27, 67, side + ' cm'), text(108, 67, side + ' cm'),
  ], questions: [
    question('Les deux bases sont des carrés identiques. Quelle est leur aire ?', `${side} × ${side} = ${side ** 2} cm²`),
    question('Calcule le volume du prisme puis celui de la pyramide.', `Prisme : ${cubic(volume)} · Pyramide : ${cubic(volume / 3)}`),
    question('Combien de pyramides de ce volume faut-il pour obtenir le volume du prisme ?', '3', ['2', '3', '4']),
  ] }
}

export function steppedSolid(length: number, depth: number, lower: number, upperLength: number, upper: number): MeasurementWorkshop {
  const project = projection(22, 56)
  const w = 78, d = 22, h1 = 20, h2 = 18
  const w2 = w * upperLength / length
  const top = projection(22, 56 - h1)
  const bottomVolume = length * depth * lower
  const topVolume = upperLength * depth * upper
  return {
    values: [length, depth, lower, upperLength, upper], width: 142, height: 68, calculationDraft: true, marks: [
    ...box(project, w, d, h1, blue), ...box(top, w2, d, h2, coral),
    text(39, 47, 'A'), text(22 + w2 / 2, 26, 'B'),
    text(20, 48, lower + ' cm', 'end'), text(20, 29, upper + ' cm', 'end'),
    text(61, 63, length + ' cm'), text(22 + w2 / 2 + 0.24 * d, 8, upperLength + ' cm'),
    text(105, 57, depth + ' cm', 'start'),
  ], questions: [
    question('Les deux pavés ont la même profondeur. Calcule le volume du pavé A.', `${length} × ${depth} × ${lower} = ${cubic(bottomVolume)}`),
    question('Calcule le volume du pavé B.', `${upperLength} × ${depth} × ${upper} = ${cubic(topVolume)}`),
    question('Calcule le volume de l’ensemble.', `${bottomVolume} + ${topVolume} = ${cubic(bottomVolume + topVolume)}`),
  ] }
}

export function notchedSolid(length: number, depth: number, height: number, cutLength: number, cutHeight: number): MeasurementWorkshop {
  const project = projection(20, 59)
  const w = 80, d = 24, h = 38
  const cut = w * cutLength / length
  const low = h * (height - cutHeight) / height
  const front: SpacePoint[] = [[0, 0, 0], [w, 0, 0], [w, 0, low], [w - cut, 0, low], [w - cut, 0, h], [0, 0, h]]
  return {
    values: [length, depth, height, cutLength, cutHeight], width: 146, height: 69, calculationDraft: true, marks: [
    surface(front.map(project), blue),
    surface(projected(project, [[0, 0, h], [w - cut, 0, h], [w - cut, d, h], [0, d, h]]), blue),
    surface(projected(project, [[w - cut, 0, h], [w - cut, d, h], [w - cut, d, low], [w - cut, 0, low]]), blue),
    surface(projected(project, [[w - cut, 0, low], [w, 0, low], [w, d, low], [w - cut, d, low]]), blue),
    surface(projected(project, [[w, 0, 0], [w, d, 0], [w, d, low], [w, 0, low]]), blue),
    line(projected(project, [[w - cut, 0, h], [w, 0, h], [w, 0, low]]), true),
    line(projected(project, [[w, 0, h], [w, d, h], [w, d, low]]), true),
    line(projected(project, [[w, d, h], [w - cut, d, h]]), true),
    text(19, 39, height + ' cm', 'end'), text(60, 66, length + ' cm'),
    text(108, 57, depth + ' cm', 'start'),
    text(104 - cut / 2, 17, cutLength + ' cm'), text(117, 35, cutHeight + ' cm', 'start'),
  ], questions: [
    question('Calcule le volume du pavé avant la découpe.', cubic(length * depth * height)),
    question('Le morceau retiré traverse toute la profondeur. Calcule son volume.', `${cutLength} × ${depth} × ${cutHeight} = ${cubic(cutLength * depth * cutHeight)}`),
    question('Calcule le volume de la pièce après la découpe.', `${length * depth * height} − ${cutLength * depth * cutHeight} = ${cubic((length * height - cutLength * cutHeight) * depth)}`),
  ] }
}

function tank(x: number, fillHeight: number, stone = false): DrawingMark[] {
  const bottom = 52, top = 13, width = 46
  return [
    surface([[x, bottom], [x + width, bottom], [x + width, bottom - fillHeight], [x, bottom - fillHeight]], blue),
    line([[x, top], [x, bottom], [x + width, bottom], [x + width, top]]),
    ...(stone ? [surface([[x + 17, 51], [x + 13, 46], [x + 19, 41], [x + 28, 43], [x + 33, 49], [x + 28, 51]], '#d2cac3')] : []),
  ]
}

export function aquariumCapacity(length: number, depth: number, height: number, water: number): MeasurementWorkshop {
  const baseArea = length * depth
  const level = 39 * water / height
  return {
    values: [length, depth, height, water], width: 140, height: 64, calculationDraft: true, marks: [
    ...tank(44, level),
    line([[44, 13], [56, 6], [102, 6], [102, 45], [90, 52]]),
    line([[90, 13], [102, 6]]), line([[44, 13], [90, 13]], true),
    { kind: 'line', points: [[37, 13], [37, 52]], endMarks: true },
    { kind: 'line', points: [[110, 52 - level], [110, 52]], endMarks: true },
    text(34, 35, height + ' cm', 'end'), text(114, 53 - level / 2, water + ' cm', 'start'),
    text(67, 59, length + ' cm'), text(109, 6, depth + ' cm', 'start'),
  ], questions: [
    question('Calcule la contenance de l’aquarium en litres. Utilise ses dimensions intérieures.', `${cubic(baseArea * height)} = ${format(baseArea * height / 1000)} L`),
    question('Combien de litres d’eau sont déjà dans l’aquarium ?', `${cubic(baseArea * water)} = ${format(baseArea * water / 1000)} L`),
    question('Combien de litres peut-on encore ajouter ?', format(baseArea * (height - water) / 1000) + ' L'),
  ] }
}

export function waterDisplacement(baseLength: number, baseWidth: number, before: number, rise: number): MeasurementWorkshop {
  const after = before + rise
  const scale = 2
  return {
    values: [baseLength, baseWidth, before, rise], width: 158, height: 65, calculationDraft: true, marks: [
    text(33, 8, 'Avant'), text(112, 8, 'Après immersion'),
    ...tank(10, before * scale), ...tank(89, after * scale, true),
    { kind: 'line', points: [[60, 52 - before * scale], [60, 52]], endMarks: true },
    { kind: 'line', points: [[139, 52 - after * scale], [139, 52]], endMarks: true },
    text(62, 53 - before * scale / 2, before + ' cm', 'start'),
    text(143, 53 - after * scale / 2, after + ' cm', 'start'),
    text(74, 61, `Base intérieure de chaque récipient : ${baseLength} cm × ${baseWidth} cm`),
  ], questions: [
    question('De combien de centimètres le niveau de l’eau monte-t-il ?', `${after} − ${before} = ${rise} cm`),
    question('La pierre est entièrement immergée. Calcule le volume d’eau déplacée.', `${baseLength} × ${baseWidth} × ${rise} = ${cubic(baseLength * baseWidth * rise)}`),
    question('Quel est le volume de la pierre ? Explique ta réponse.',
      `${cubic(baseLength * baseWidth * rise)}. La pierre occupe la place de l’eau déplacée.`),
  ] }
}

export function compareBalls(radius: number): MeasurementWorkshop {
  const balls = [[30, 10, radius], [101, 20, 2 * radius]] as const
  return {
    values: [radius], width: 144, height: 60, calculationDraft: true, marks: balls.flatMap(([x, r, value], i) => [
    { kind: 'circle' as const, at: [x, 32] as Point, radius: r, outline: true, fill: i ? blue : coral },
    line(ellipse(x, 32, r, r * 0.22, Math.PI, 2 * Math.PI), true),
    line(ellipse(x, 32, r, r * 0.22, 0, Math.PI)),
    { kind: 'line' as const, points: [[x - r, 32], [x + r, 32]] as Point[], endMarks: true },
    point(x, 32), text(x, 35 + r, 'Ø ' + (value * 2) + ' cm'), text(x, 8, i ? 'Boule B' : 'Boule A'),
  ]), questions: [
    question('Quels sont les rayons des deux boules ?', `A : ${radius} cm · B : ${2 * radius} cm`),
    question('Calcule leurs volumes avec π ≈ 3,14. Arrondis au centième si nécessaire.', `A ≈ ${cubic(4 * 3.14 * radius ** 3 / 3)} · B ≈ ${cubic(4 * 3.14 * (2 * radius) ** 3 / 3)}`),
    question('Par combien le volume est-il multiplié quand le rayon double ?', '8', ['2', '4', '8']),
  ] }
}

export const volumeWorkshops = {
  units: 'volumes-unites-cubiques',
  prism: 'volumes-prisme-triangulaire',
  cylinder: 'volumes-cylindre-diametre',
  pyramid: 'volumes-pyramide',
  assembly: 'volumes-assemblage',
  cutout: 'volumes-decoupe',
  capacity: 'volumes-capacite-aquarium',
  displacement: 'volumes-immersion',
  balls: 'volumes-boules-comparer',
} as const

export const volumeWorkshopDefinitions = {
  [volumeWorkshops.units]: ['volumes', 'Compter et convertir les unités cubiques', 'Observez les couches pour retrouver le nombre de petits cubes.',
    (rng: Rng) => cubicUnits(pick(rng, [0.5, 1.25, 1.8, 2, 2.6, 3.75]), pick(rng, ['dm', 'm']), int(rng, 0, 1) === 0)],
  [volumeWorkshops.prism]: ['volumes', 'Volume d’un prisme à base triangulaire', 'Repérez la base triangulaire et la distance entre les deux bases.',
    (rng: Rng) => triangularPrism(int(rng, 4, 9), int(rng, 3, 7), int(rng, 4, 12))],
  [volumeWorkshops.cylinder]: ['volumes', 'Volume d’un cylindre à partir du diamètre', 'Lisez les dimensions sur le cylindre. Prenez π ≈ 3,14.',
    (rng: Rng) => cylindricalTank(int(rng, 5, 14), int(rng, 5, 12))],
  [volumeWorkshops.pyramid]: ['volumes', 'Comparer un prisme et une pyramide', 'Les solides ont la même hauteur et des bases carrées identiques.',
    (rng: Rng) => comparePyramid(int(rng, 3, 8), int(rng, 2, 4) * 3)],
  [volumeWorkshops.assembly]: ['volumes', 'Assembler deux pavés droits', 'Repérez les deux parties et calculez le volume de l’ensemble.',
    (rng: Rng) => steppedSolid(int(rng, 10, 14), int(rng, 3, 6), int(rng, 3, 6), int(rng, 4, 7), int(rng, 3, 6))],
  [volumeWorkshops.cutout]: ['volumes', 'Calculer le volume après une découpe', 'Les pointillés montrent le contour du morceau retiré.',
    (rng: Rng) => notchedSolid(int(rng, 10, 15), int(rng, 4, 7), int(rng, 8, 12), int(rng, 3, 5), int(rng, 3, 5))],
  [volumeWorkshops.capacity]: ['volumes', 'Combien de litres dans l’aquarium ?', 'Les cotes représentent les dimensions intérieures de l’aquarium.',
    (rng: Rng) => aquariumCapacity(int(rng, 3, 6) * 10, int(rng, 2, 4) * 10, int(rng, 3, 5) * 10, int(rng, 2, 5) * 5)],
  [volumeWorkshops.displacement]: ['volumes', 'Mesurer le volume d’une pierre par immersion', 'On plonge la pierre dans le même récipient. Toute la pierre est sous l’eau.',
    (rng: Rng) => waterDisplacement(int(rng, 8, 15), int(rng, 5, 10), int(rng, 7, 11), int(rng, 1, 3))],
  [volumeWorkshops.balls]: ['volumes', 'Comparer les volumes de deux boules', 'Lisez les diamètres, puis appliquez la formule du volume de la boule.',
    (rng: Rng) => compareBalls(int(rng, 2, 6))],
} as const

export const volumeGlossaryDiagrams: Readonly<Partial<Record<string, MeasurementWorkshop>>> = {
  'volumes/unites-cubes': cubicUnits(1, 'dm'),
  'volumes/prisme': triangularPrism(6, 4, 8),
  'volumes/pyramide': comparePyramid(4, 9),
  'volumes/assemblage': steppedSolid(10, 4, 3, 4, 2),
  'volumes/decoupe': notchedSolid(10, 4, 5, 6, 2),
  'volumes/contenance': aquariumCapacity(40, 20, 30, 25),
  'volumes/immersion': waterDisplacement(10, 8, 8, 2),
}
