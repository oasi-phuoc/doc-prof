import { numericQuestionModel, control } from './libre-question-values'
import { lcm } from './column-arith'
import { areaHalfCells, buildFirstQuadrant, buildMissingPile, cubeLayers,
  geometryPractice, measureWithTwoUnits, planScale, readProtractor, reduceOnGrid, sharedPerimeter,
  TWO_UNITS_MAX_LENGTH, TWO_UNITS_MAX_REFERENCE_LENGTH, twoUnitWorkshopData } from './geometry-curriculum-practice'
import { buildContours, contourBank, contourValues } from './geometry-contours'
import { BALANCE_WEIGHTS, buildAlignedPoints, buildAreasToSort, buildBalanceWeights, buildBrokenRoutes, buildFloorboards,
  buildHiddenSides, buildLineRelationships, buildMetamorphosis, buildPolygonMeasures, buildQuadrilateralClassification,
  elapsedTime, lineRelationshipNames, MEASURE_ELAPSED_TIME, MEASURE_SQUARE_UNITS, quadrilateralNames, squareUnits,
  type DrawingMark, type MeasurementWorkshop } from './measurement-workshop'
import { aquariumCapacity, compareBalls, comparePyramid, cubicUnits, cylindricalTank, notchedSolid,
  steppedSolid, triangularPrism, volumeWorkshops, waterDisplacement } from './volume-workshops'
import type { MathItem } from './types'

type Polygon = Extract<DrawingMark, { points: unknown }>
const firstPolygon = (saved: MeasurementWorkshop) => saved.marks.find((mark): mark is Polygon => mark.kind === 'polygon')
const polygons = ({ marks }: MeasurementWorkshop) => marks.filter((mark): mark is Polygon => mark.kind === 'polygon')
const angleOf = ({ points }: Polygon) => Math.atan2(points[1]![1] - points[0]![1], points[1]![0] - points[0]![0]) * 180 / Math.PI

type Field =
  | { label: string; min: number; max: number; integer: boolean }
  | { label: string; options: readonly string[] }
type Setup = {
  fields: Field[]
  build: (values: number[], position: number) => MeasurementWorkshop | string
  recover?: (saved: MeasurementWorkshop) => number[]
}
const field = (label: string, min = 1, max = 999, integer = true): Field => ({ label, min, max, integer })
const choice = (label: string, options: readonly string[]): Field => ({ label, options })
const length = (name: string, unit = 'cm', max = 999) => field(name + ' (' + unit + ')', .01, max, false)
const labels = (workshop: MeasurementWorkshop, unit: string) => workshop.marks.flatMap(mark =>
  mark.kind === 'text' && mark.text.endsWith(' ' + unit) ? [Number(mark.text.slice(0, -unit.length - 1).replace(',', '.'))] : [])
const letters = (count: number) => Array.from({ length: count }, (_, i) => String.fromCharCode(65 + i))

function replaceChoice(values: number[], position: number, previous: number[]) {
  const next = values[position]!
  const duplicate = values.findIndex((value, index) => index !== position && value === next)
  return duplicate < 0 ? values : values.with(duplicate, previous[position]!)
}

const setups: Partial<Record<string, Setup>> = {
  [geometryPractice.protractor]: {
    fields: [field('Mesure de l’angle (°)', 5, 175), choice('Côté du zéro', ['À gauche', 'À droite'])],
    build: ([degrees, right]) => readProtractor(degrees!, Boolean(right)),
    recover: ({ questions }) => [parseInt(questions[1]?.solution ?? ''), Number(questions[0]?.solution === 'À droite')],
  },
  [geometryPractice.scale]: {
    fields: [length('Distance réelle pour 1 cm', 'm', 9999), length('AB sur le plan'), length('BC sur le plan')],
    build: ([scale, a, b]) => planScale(scale!, a!, b!),
    recover: saved => [Number(saved.questions[0]?.solution.match(/×\s*(\d+)/u)?.[1]), ...labels(saved, 'cm')],
  },
  [geometryPractice.sharedPerimeter]: {
    fields: [length('Longueur de l’enclos A', 'm'), length('Longueur de l’enclos B', 'm'), length('Côté commun', 'm')],
    build: ([a, b, side]) => sharedPerimeter(a!, b!, side!),
    recover: saved => labels(saved, 'm'),
  },
  [geometryPractice.halfCells]: {
    fields: [field('Carreaux sur un côté', 2, 12), choice('Orientation du triangle', ['À gauche', 'À droite'])],
    build: ([size, right]) => areaHalfCells(size!, Boolean(right)),
    recover: saved => {
      const polygon = firstPolygon(saved)
      return [Number(saved.questions[1]?.solution), Number(polygon?.points[1]?.[0] === polygon?.points[2]?.[0])]
    },
  },
  [geometryPractice.layers]: {
    fields: [field('Rangées', 1, 6), field('Cubes dans la couche du milieu', 1, 24), field('Cubes dans la couche du haut', 0, 24)],
    build: ([rows, middle, top]) => top! <= middle! && middle! <= rows! * 4 ? cubeLayers(rows!, middle!, top!)
      : 'Une couche doit tenir sur la couche située en dessous.',
    recover: saved => (saved.questions[0]?.solution.match(/\d+/g) ?? []).map((text, i) => Number(text) / (i === 0 ? 4 : 1)),
  },
  [geometryPractice.piles]: {
    fields: [...Array.from({ length: 9 }, (_, i) => field('Hauteur en ' + 'ABC'[i % 3] + (1 + Math.floor(i / 3)), 0, 9)),
      choice('Case à compléter', ['A1', 'B1', 'C1', 'A2', 'B2', 'C2', 'A3', 'B3', 'C3'])],
    build: values => {
      const heights = values.slice(0, 9)
      return heights[values[9]!] ? buildMissingPile(heights, values[9]!) : 'Choisissez une pile qui contient au moins un cube.'
    },
    recover: saved => {
      const printed = saved.marks.flatMap(mark => mark.kind === 'text' && /^(?:\d+|\?)$/.test(mark.text) ? [mark.text] : [])
      return [...printed.map(text => text === '?' ? parseInt(saved.questions[1]?.solution ?? '') : Number(text)), printed.indexOf('?')]
    },
  },
  [geometryPractice.coordinates]: {
    fields: letters(3).flatMap(label => [field('Abscisse de ' + label, 0, 6), field('Ordonnée de ' + label, 0, 6)]),
    build: ([a, b, c, d, e, f]) => new Set([`${a},${b}`, `${c},${d}`, `${e},${f}`]).size === 3
      ? buildFirstQuadrant([a!, b!], [c!, d!], [e!, f!]) : 'Placez les trois points à des positions différentes.',
    recover: saved => [saved.questions[0]?.solution, saved.questions[1]?.prompt].flatMap(text => (text?.match(/\d+/g) ?? []).map(Number)),
  },
  [geometryPractice.reduction]: {
    fields: [field('Facteur de réduction', 2, 3), choice('Sens de la figure', ['Vers la gauche', 'Vers la droite'])],
    build: ([factor, direction]) => reduceOnGrid(factor!, direction ? 1 : -1),
    recover: saved => {
      const polygon = firstPolygon(saved)
      const [a, b] = polygon?.points ?? []
      return [Math.abs((a?.[0] ?? 0) - (b?.[0] ?? 0)) / 14, (a?.[0] ?? 0) < (b?.[0] ?? 0) ? 1 : -1]
    },
  },
  [MEASURE_SQUARE_UNITS]: {
    fields: [field('Colonnes du rectangle A', 2, 9), field('Rangées du rectangle A', 3, 10)],
    build: ([width, height]) => squareUnits(width!, height!),
    recover: saved => {
      const polygon = firstPolygon(saved)
      return [((polygon?.points[1]?.[0] ?? 0) - 8) / 8, ((polygon?.points[2]?.[1] ?? 0) - 8) / 8]
    },
  },
  [MEASURE_ELAPSED_TIME]: {
    fields: [field('Heure de départ', 0, 22), field('Minutes du départ', 0, 59), field('Minutes de l’arrivée', 1, 59)],
    build: ([hour, start, end]) => elapsedTime(hour!, start!, end!),
    recover: saved => saved.marks.flatMap(mark => {
      const time = mark.kind === 'text' ? /^(\d+) h (\d+)$/.exec(mark.text) : null
      return time ? [Number(time[1]), Number(time[2])] : []
    }).filter((_, i) => i !== 2),
  },
  [BALANCE_WEIGHTS]: {
    fields: [...letters(3).map(label => length('Masse du poids ' + label, 'g', 5000)),
      choice('Plateau de l’objet', ['À droite', 'À gauche'])],
    build: values => buildBalanceWeights(values.slice(0, 3), Boolean(values[3])),
    recover: saved => [...saved.marks.flatMap(mark => mark.kind === 'text' && /^\d+$/.test(mark.text) ? [Number(mark.text)] : []),
      Number(saved.marks.some(mark => mark.kind === 'text' && mark.text === 'Objet' && mark.at[0] === 28))],
  },
  'grandeurs-comparer-trajets': {
    fields: [field('Premier segment du trajet A (mm)', 4, 90), field('Deuxième segment du trajet A (mm)', 2, 90), field('Longueur du trajet B (mm)', 16, 115)],
    build: ([a, b, c]) => a! + b! > c! && a! * .6 + b! <= 101 && a! <= 54 ? buildBrokenRoutes(a!, b!, c!)
      : 'Gardez le trajet A plus long et les deux tracés à l’intérieur du cadre.',
    recover: saved => {
      const [a, b] = saved.marks.flatMap(mark => mark.kind === 'line' && mark.points.length === 3 ? [mark.points] : [])
      const distance = (points: (typeof a)[number][], i: number) =>
        Math.round(Math.hypot(points[i + 1]![0] - points[i]![0], points[i + 1]![1] - points[i]![1]))
      return a && b ? [distance(a, 0), distance(a, 1), distance(b, 0) + distance(b, 1)] : []
    },
  },
  'grandeurs-mesurer-plancher': {
    fields: [field('Longueur de l’espace (mm)', 5, 102), ...letters(4).map(label => field('Longueur de la planche ' + label + ' (mm)', 2, 85))],
    build: ([target, ...values]) => {
      const boards = values.slice(0, 4)
      return boards.some((a, i) => boards.slice(i + 1).some(b => a + b === target))
        ? buildFloorboards(boards, target!, [17, 22, 25, 30]) : 'Deux planches doivent pouvoir remplir exactement l’espace.'
    },
    recover: saved => {
      const target = saved.marks.find((mark): mark is Polygon => mark.kind === 'line' && Boolean(mark.endMarks))
      return target ? [target.points[1]![0] - target.points[0]![0],
        ...saved.marks.flatMap(mark => mark.kind === 'polygon' ? [mark.points[1]![0] - mark.points[0]![0]] : [])] : []
    },
  },
  'figures-droites-a-comparer': {
    fields: [...letters(4).map(label => choice('Droites ' + label, lineRelationshipNames)),
      ...letters(4).map(label => field('Orientation de la paire ' + label + ' (°)', -40, 40))],
    build: values => buildLineRelationships(values.slice(0, 4), values.slice(4)),
    recover: saved => {
      const types = saved.questions[0]?.solution.split(/\s{2,}/u).map(text =>
        lineRelationshipNames.findIndex(name => text.trim().endsWith('· ' + name))) ?? []
      const lines = saved.marks.filter((mark): mark is Polygon => mark.kind === 'line' && !mark.solution)
      return [...types, ...lines.filter((_, i) => i % 2 === 0).map(mark => Math.round(angleOf(mark)))]
    },
  },
  'figures-points-et-intersection': {
    fields: [choice('Orientation', ['Pente vers le haut', 'Pente vers le bas']),
      ...['E', 'F', 'G'].flatMap(label => [field('Colonne de ' + label + ' depuis I', -5, 5), field('Rangée de ' + label + ' depuis I', -3, 3)])],
    build: ([orientation, ...values]) => {
      const occupied = new Set(['-3,3', '3,-3', '-4,-2', '4,2', '0,0'])
      for (let i = 0; i < values.length; i += 2) {
        const key = values.slice(i, i + 2).join(',')
        if (occupied.has(key)) return 'Placez chaque point à une position différente.'
        occupied.add(key)
      }
      return buildAlignedPoints(orientation! * 2 - 1, values)
    },
    recover: saved => {
      const points = saved.marks.flatMap(mark => mark.kind === 'circle' && !mark.solution ? [mark.at] : [])
      const slope = points[0]![1] > points[1]![1] ? 1 : -1
      return [slope, ...points.slice(4, 7).flatMap(([x, y]) => [(x - 58) / 8, (y - 34) / (8 * slope)])]
    },
  },
  'figures-familles-quadrilateres': {
    fields: [...letters(8).map(label => choice('Figure ' + label, quadrilateralNames)),
      ...letters(8).map(label => field('Rotation de la figure ' + label + ' (°)', -30, 30))],
    build: values => buildQuadrilateralClassification(values.slice(0, 8), values.slice(8)),
    recover: saved => {
      const shapes = saved.questions[0]?.solution.split(/\s{2,}/u).map(text =>
        quadrilateralNames.indexOf(text.trim().slice(4))) ?? []
      if (shapes.length !== 8 || shapes.some(value => value < 0)) return []
      const base = polygons(buildQuadrilateralClassification(shapes, Array(8).fill(0)))
      return [...shapes, ...polygons(saved).map((mark, i) => Math.round((angleOf(mark) - angleOf(base[i]!) + 540) % 360 - 180))]
    },
  },
  'mesures-perimetres-caches': {
    fields: [length('Côté du carré orange'), length('Longueur du rectangle violet'),
      length('Largeur du rectangle violet'), length('Longueur du rectangle vert')],
    build: ([side, a, b, c]) => c! < a! + b! ? buildHiddenSides(side!, a!, b!, c!)
      : 'Le rectangle vert doit avoir une largeur supérieure à zéro.',
    recover: saved => {
      const [length, width, side, green] = labels(saved, 'cm')
      return [side!, length!, width!, green!]
    },
  },
  'mesures-perimetres-segments': {
    fields: [field('Coefficient du triangle aux côtés 6, 8 et 10 mm', 1, 6), field('Largeur du rectangle (cm)', 1, 6), field('Hauteur du rectangle (cm)', 1, 12)],
    build: ([a, x, y]) => buildPolygonMeasures(a!, x!, y!),
    recover: saved => {
      const [a, rect] = polygons(saved)
      return [(a!.points[1]![0] - a!.points[0]![0]) / 6,
        (rect!.points[1]![0] - rect!.points[0]![0]) / 10, (rect!.points[2]![1] - rect!.points[1]![1]) / 10]
    },
  },
  'mesures-aires-papiers-a-trier': {
    fields: letters(6).flatMap(label => [field('Hauteur de ' + label + ' (cm)', 1, 3), field('Largeur de ' + label + ' (cm)', 1, 5)]),
    build: values => {
      const sizes = letters(6).map((_, i) => values.slice(2 * i, 2 * i + 2))
      return new Set(sizes.map(([a, b]) => a! * b!)).size === sizes.length ? buildAreasToSort(sizes)
        : 'Choisissez des aires différentes pour pouvoir les ranger strictement.'
    },
    recover: saved => polygons(saved).flatMap(({ points: [a, b, c] }) => [
      Math.round(Math.hypot(c![0] - b![0], c![1] - b![1]) / 10),
      Math.round(Math.hypot(b![0] - a![0], b![1] - a![1]) / 10),
    ]),
  },
  'mesures-aires-metamorphoses': {
    fields: [field('Largeur en carreaux', 3, 6), field('Hauteur en carreaux', 2, 10),
      choice('Figure de départ', ['Parallélogramme', 'Losange', 'Triangle', 'Triangle rectangle']), length('Aire d’un carreau', 'cm²')],
    build: ([width, height, shape, area]) => height! % 2 === 0 ? buildMetamorphosis(width!, height!, shape!, area!)
      : 'Choisissez une hauteur paire pour tracer la découpe sur le quadrillage.',
    recover: saved => {
      const first = firstPolygon(saved)
      if (!first) return []
      const points = first.points
      const height = (Math.max(...points.map(([, y]) => y)) - Math.min(...points.map(([, y]) => y))) / 8
      const shape = points.length === 4 ? points[0]![1] === points[1]![1] ? 0 : 1
        : points[0]![0] === points.at(-1)![0] ? 3 : 2
      const width = (Math.max(...points.map(([x]) => x)) - Math.min(...points.map(([x]) => x))) / 8
      return [shape === 0 ? width - 2 : width, height, shape, Number(saved.questions[0]?.prompt.match(/vaut (\d+)/u)?.[1])]
    },
  },
  [volumeWorkshops.units]: {
    fields: [field('Quantité dans la grande unité', .01, 999, false), choice('Grande unité', ['dm³', 'm³']),
      choice('Sens de conversion', ['Vers la grande unité', 'Vers la petite unité'])],
    build: ([quantity, unit, smaller]) => cubicUnits(quantity!, unit ? 'm' : 'dm', Boolean(smaller)),
    recover: saved => {
      const answer = saved.questions[2]?.solution ?? ''
      const smaller = answer.includes('×')
      const amount = Number((smaller ? answer.split('×')[0] : answer.split('=')[1]?.split(' ')[1] ?? '').trim().replace(',', '.'))
      return [amount, Number(saved.questions[1]?.prompt.endsWith('m³ ?') && !saved.questions[1]?.prompt.endsWith('dm³ ?')), Number(smaller)]
    },
  },
  [volumeWorkshops.prism]: {
    fields: [length('Base du triangle'), length('Hauteur du triangle'), length('Longueur du prisme')],
    build: ([a, b, c]) => triangularPrism(a!, b!, c!),
    recover: saved => { const [b, a, c] = labels(saved, 'cm'); return [a!, b!, c!] },
  },
  [volumeWorkshops.cylinder]: {
    fields: [length('Diamètre de la base'), length('Hauteur')],
    build: ([a, b]) => cylindricalTank(a!, b!),
    recover: saved => labels(saved, 'cm'),
  },
  [volumeWorkshops.pyramid]: {
    fields: [length('Côté de la base'), length('Hauteur commune')],
    build: ([a, b]) => comparePyramid(a!, b!),
    recover: saved => { const [height, , side] = labels(saved, 'cm'); return [side!, height!] },
  },
  [volumeWorkshops.assembly]: {
    fields: [length('Longueur du pavé A'), length('Profondeur commune'), length('Hauteur du pavé A'),
      length('Longueur du pavé B'), length('Hauteur du pavé B')],
    build: ([a, b, c, d, e]) => d! <= a! ? steppedSolid(a!, b!, c!, d!, e!) : 'Le pavé du haut doit tenir sur le pavé du bas.',
    recover: saved => { const [c, e, a, d, b] = labels(saved, 'cm'); return [a!, b!, c!, d!, e!] },
  },
  [volumeWorkshops.cutout]: {
    fields: [length('Longueur du pavé'), length('Profondeur'), length('Hauteur du pavé'),
      length('Longueur du morceau retiré'), length('Hauteur du morceau retiré')],
    build: ([a, b, c, d, e]) => d! < a! && e! < c! ? notchedSolid(a!, b!, c!, d!, e!) : 'La découpe doit rester à l’intérieur du pavé.',
    recover: saved => { const [c, a, b, d, e] = labels(saved, 'cm'); return [a!, b!, c!, d!, e!] },
  },
  [volumeWorkshops.capacity]: {
    fields: [length('Longueur du fond'), length('Profondeur du fond'), length('Hauteur de la cuve'), length('Hauteur d’eau')],
    build: ([a, b, c, d]) => d! <= c! ? aquariumCapacity(a!, b!, c!, d!) : 'L’eau doit rester dans l’aquarium.',
    recover: saved => { const [c, d, a, b] = labels(saved, 'cm'); return [a!, b!, c!, d!] },
  },
  [volumeWorkshops.displacement]: {
    fields: [length('Longueur du fond'), length('Largeur du fond'), length('Niveau d’eau avant', 'cm', 19), length('Montée de l’eau', 'cm', 19)],
    build: ([a, b, c, d]) => c! + d! <= 19.5 ? waterDisplacement(a!, b!, c!, d!) : 'L’eau doit rester sous le bord du récipient.',
    recover: saved => (saved.questions[1]?.solution.match(/\d+/g) ?? []).slice(0, 3).map(Number).with(2, labels(saved, 'cm')[0]!)
      .concat(parseInt(saved.questions[0]?.solution.split('=')[1] ?? '')),
  },
  [volumeWorkshops.balls]: {
    fields: [length('Rayon de la petite boule')],
    build: ([radius]) => compareBalls(radius!),
    recover: saved => [parseInt(saved.questions[0]?.solution.split(':')[1] ?? '')],
  },
}

export function measurementWorkshopGeometryEditor(item: MathItem, type: string) {
  const activity = item.measurementWorkshop
  if (!activity) return
  if (type === geometryPractice.units) {
    const data = twoUnitWorkshopData(activity)
    if (!data) return
    const { lengths, multiple, index } = data
    const step = lcm(...lengths)
    const editsReferences = index === 0
    const controls = [control('Longueur à mesurer (mm)', step * multiple, 1, TWO_UNITS_MAX_LENGTH)]
    if (editsReferences) controls.push(
      control('Longueur de l’unité A (mm)', lengths[0], 1, TWO_UNITS_MAX_REFERENCE_LENGTH),
      control('Longueur de l’unité B (mm)', lengths[1], 1, TWO_UNITS_MAX_REFERENCE_LENGTH),
    )
    return numericQuestionModel(item, true)(controls, ([length, first, second]) => {
      const units: [number, number] = editsReferences ? [first!, second!] : lengths
      const commonLength = lcm(...units)
      if (units[0] === units[1]) return 'Choisissez deux unités de longueurs différentes.'
      if (commonLength > TWO_UNITS_MAX_LENGTH) return 'Choisissez des unités qui couvrent une même longueur entière sur la fiche.'
      const workshop = measureWithTwoUnits(units, Math.round(length! / commonLength), index)
      return { measurementWorkshop: workshop, answer: workshop.questions.map(({ solution }) => solution).join(' · ') }
    })
  }
  if (type === geometryPractice.contours) {
    const values = contourValues(activity)
    if (![4, 5].includes(values.length) || values.some(value => !contourBank[value])) return
    const names = contourBank.map(({ name }) => name)
    return numericQuestionModel(item, true)(letters(values.length).map((letter, index) => ({
      ...control('Contour ' + letter, values[index]!, 0, names.length - 1), options: names,
    })), (next, position) => {
      const ordered = replaceChoice(next, position, values)
      const families = ordered.map(index => contourBank[index]!.family)
      if (families.filter(family => family === 'open').length !== 1 || !families.includes('curved') ||
        !families.some(family => family === 'convex' || family === 'concave')) {
        return 'Gardez une ligne ouverte, un contour courbe fermé et au moins un polygone.'
      }
      const measurementWorkshop = buildContours(ordered)
      return { measurementWorkshop, answer: measurementWorkshop.questions.map(({ solution }) => solution).join(' · ') }
    })
  }
  const setup = setups[type]
  if (!setup) return
  const values = activity.values ?? setup.recover?.(activity)
  if (!values || values.length < setup.fields.length || values.some(value => !Number.isFinite(value))) return
  let previous = values.slice(0, setup.fields.length)
  if (type === geometryPractice.reduction || type === 'figures-points-et-intersection') {
    const position = type === geometryPractice.reduction ? 1 : 0
    previous = previous.with(position, Number(previous[position]! > 0))
  }
  return numericQuestionModel(item, true)(setup.fields.map((field, i) => 'options' in field
    ? { ...control(field.label, previous[i]!, 0, field.options.length - 1), options: field.options }
    : control(field.label, previous[i]!, field.min, field.max, field.integer)), (next, position) => {
    const inputs = type === 'figures-familles-quadrilateres' && position < 8
      ? [...replaceChoice(next.slice(0, 8), position, previous), ...next.slice(8)] : next
    const workshop = setup.build(inputs, position)
    if (typeof workshop === 'string') return workshop
    return { measurementWorkshop: workshop, answer: workshop.questions.map(({ solution }) => solution).join(' · ') }
  })
}
