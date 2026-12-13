import { CHART_CHANGE, CHART_DRAW, CHART_GROUPED, CHART_PIE, CHART_SCALE, changeChart, drawChart, groupedChart, pieChart, scaleChart } from './reading-chart-practice'
import { areaPracticeDimensions, buildAreaPractice, isAreaExercise } from './area-practice'
import type { MathEditorModel } from './libre-constructions'
import { control, mathObjects, numericQuestionModel } from './libre-question-values'
import type { MathItem } from './types'
import { beamConnections, COLOR_BEAMS_MIN_CONNECTIONS, FROG_COLORS, hasNumberWorkshopFields, numberBounds, numberWorkshopAnswer, sequenceValues, squareCollection, SQUARE_COLLECTION_MAX_SIDE, type NumberWorkshop } from './numeracy-workshop'
import { buildAngleComparison, buildAreaCutout, buildSplitProducts, buildUnitStrip, MEASURE_UNIT_STRIP, SPLIT_PRODUCTS, splitProductSize, unitStripValues, type MeasurementWorkshop } from './measurement-workshop'
import { buildMeasuredSegments, MAX_MEASURED_SEGMENT_MM, MEASURE_SEGMENTS, measuredSegmentLengths, segmentLabels } from './measured-segments'
import { buildDrawnSegments, restoreDrawnSegments, TRACE_SEGMENTS, traceSegmentNames, traceUnitBounds, traceUnitFactors } from './trace-segments'
import { buildPointsOnLines, restorePointsOnLines, POINTS_ON_LINES, POINT_DISTANCE_MIN, POINT_DISTANCE_MIN_CROSS, POINT_DISTANCE_MAX_CROSS, POINT_DISTANCE_MAX_STRAIGHT } from './points-on-lines'
import { buildFloorboardPuzzle, floorboardPuzzle, FLOORBOARD_PUZZLE, FLOORBOARD_MAX_CORRECT, FLOORBOARD_MAX_DISTRACTORS } from './floorboard-puzzle'
import { BROKEN_LINES, BROKEN_LINE_MAX_SEGMENTS, BROKEN_LINE_MIN_SEGMENTS, buildBrokenLines, drawBrokenLines } from './broken-lines'
import { buildHotelChart, buildRailwayChart, buildRainChart, buildSalaryChart, buildSkiChart, chartExerciseTypes, type ReadingChart } from './reading-charts'
import { numberRiddle } from './number-riddles'
import { createRng } from './rng'
import { hasIllustratedArithmeticValues, illustratedArithmeticValueEditor } from './libre-illustrated-arithmetic'
import { hasPictureMathValues, pictureMathEditor } from './libre-picture-math'
import { measurementPictureEditor } from './libre-measurement-pictures'
import { measurementTypes as pictureTypes } from './measurement-pictures'
import { comparisonValueEditor, hasComparisonValues } from './libre-comparison-values'
import { worksheetPracticeValueEditor } from './libre-worksheet-practice'
import { isWorksheetPractice } from './worksheet-practice'
import { countingValueEditor, hasCountingValues } from './libre-counting-values'
import { hasMentalValues, mentalValueEditor } from './libre-mental-values'
import { LINE_DECIMAL_SCALE, lineFields, lineValueField, readLineFields } from './libre-number-line'
import { measurementWorkshopGeometryEditor } from './libre-measurement-workshops'
import { isMeasurementWorkshop } from './measurement-workshop'

const measurementTypes = new Set([
  MEASURE_SEGMENTS, MEASURE_UNIT_STRIP, TRACE_SEGMENTS,
  POINTS_ON_LINES, 'figures-comparer-angles', 'mesures-aires-decompositions', SPLIT_PRODUCTS,
])

export function hasEditableWorkshop(type: string): boolean {
  return measurementTypes.has(type) || isMeasurementWorkshop(type) || isAreaExercise(type) || Object.values(pictureTypes).some((id) => id === type) ||
    hasNumberWorkshopFields(type) || hasIllustratedArithmeticValues(type) || hasPictureMathValues(type) || hasComparisonValues(type) ||
    isWorksheetPractice(type) || hasCountingValues(type) || hasMentalValues(type) || chartExerciseTypes.some(({ id }) => id === type)
}

export function workshopValueEditor(item: MathItem, type: string): MathEditorModel | undefined {
  const illustrated = illustratedArithmeticValueEditor(item) ?? measurementPictureEditor(item) ?? pictureMathEditor(item) ??
    comparisonValueEditor(item) ?? countingValueEditor(item) ?? worksheetPracticeValueEditor(item, type) ??
    mentalValueEditor(item) ?? measurementWorkshopGeometryEditor(item, type)
  if (illustrated) return illustrated
  const model = numericQuestionModel(item)
  const workshop = item.numberWorkshop
  const updateWorkshop = (numberWorkshop: NumberWorkshop): Partial<MathItem> => ({
    numberWorkshop,
    answer: numberWorkshopAnswer(numberWorkshop),
  })
  if (workshop?.kind === 'sequence') {
    const { values, step, clues } = workshop
    const firstClue = clues[0] ?? 0
    return model([
      { ...control('Sens de la suite', Number(step < 0), 0, 1), options: ['Croissant', 'Décroissant'] },
      control('Premier nombre donné', values[firstClue]!, 0, 10_000),
      control('Pas de la question', Math.abs(step), 1, 100),
    ], ([direction, given, magnitude], position) => {
      if (position === 0) return Number(step < 0) === direction ? updateWorkshop(workshop)
        : updateWorkshop({ ...workshop, step: -step, values: values.toReversed(),
          clues: clues.toReversed().map(index => values.length - 1 - index) })
      const signedStep = direction ? -magnitude! : magnitude!
      const next = sequenceValues(given! - firstClue * signedStep, signedStep, values.length)
      if (next.some(value => value < 0 || value > 10_000)) return 'Gardez tous les nombres de la suite entre 0 et 10 000.'
      return updateWorkshop({ ...workshop, step: signedStep, values: next })
    })
  }
  if (workshop?.kind === 'between') {
    return model([control('Borne basse', workshop.lower), control('Borne haute', workshop.upper),
      control('Exemple de réponse', workshop.answer)], ([lower, upper, answer], position) => {
      if (upper! - lower! < 2) return 'Laissez au moins un entier entre les deux bornes.'
      if (position === 2 && (answer! <= lower! || answer! >= upper!)) return 'Choisissez un nombre entre les bornes.'
      return updateWorkshop({ ...workshop, lower: lower!, upper: upper!, answer: Math.min(upper! - 1, Math.max(lower! + 1, answer!)) })
    })
  }
  if (workshop?.kind === 'sort' || workshop?.kind === 'extreme') {
    return model(workshop.numbers.map((number, index) => control(`Nombre ${index + 1}`, number)), numbers =>
      new Set(numbers).size !== numbers.length ? 'Utilisez des nombres distincts.' : updateWorkshop({ ...workshop, numbers }))
  }
  if (workshop?.kind === 'classification') {
    const boundCount = workshop.ranges.length * 2
    return model([
      ...workshop.ranges.flatMap(({ min, max }, i) => [control(`Minimum de la bulle ${i + 1}`, min), control(`Maximum de la bulle ${i + 1}`, max)]),
      ...workshop.numbers.map((number, index) => control(`Nombre ${index + 1}`, number)),
    ], values => {
      const ranges = workshop.ranges.map((_, i) => ({ min: values[i * 2]!, max: values[i * 2 + 1]! }))
      if (ranges.some(({ min, max }, index) => min > max || ranges.some((other, j) => index !== j && min <= other.max && other.min <= max))) {
        return 'Les bornes doivent former des intervalles distincts.'
      }
      const numbers = values.slice(boundCount)
      if (new Set(numbers).size !== numbers.length) return 'Utilisez des nombres distincts.'
      return updateWorkshop({ ...workshop, ranges, numbers })
    })
  }
  if (type.endsWith('-place') && workshop?.kind === 'group' && workshop.rows?.length) {
    const from = Math.min(...workshop.options.map(({ text }) => Number(text)))
    return model([control('Plus petit nombre proposé', from)], ([value]) => {
      const shift = (text: string) => text.replace(/\d+/g, number => String(Number(number) + value! - from))
      return updateWorkshop({ ...workshop, options: workshop.options.map(option => ({ ...option, text: shift(option.text) })),
        rows: workshop.rows?.map(row => ({ text: shift(row.text), answer: shift(row.answer) })) })
    })
  }
  if (workshop?.kind === 'group' && workshop.riddle) {
    const number = Number(workshop.options.find(option => option.match)?.text)
    return model([control('Nombre à trouver', number, 10, 999)], ([value]) =>
      updateWorkshop(numberRiddle(createRng(value!), workshop.riddleModel ?? 0, value!)))
  }
  if (workshop?.kind === 'bounds') {
    const { number, step } = workshop
    return model([control('Nombre à encadrer', number, 1, 9999)], ([value]) =>
      value! % step === 0 ? `Choisissez un nombre situé entre deux multiples de ${step}.`
        : updateWorkshop({ ...workshop, ...numberBounds(value!, step) }))
  }
  if (workshop?.kind === 'base-ten') {
    const labels = workshop.money ? ['Billets de 100 CHF', 'Billets de 10 CHF', 'Pièces de 1 CHF'] : ['Plaques', 'Barres', 'Cubes']
    return model(workshop.amount.map((count, index) => control(labels[index]!, count, 0, workshop.money ? 22 : 20)), values =>
      updateWorkshop({ ...workshop, amount: [values[0]!, values[1]!, values[2]!] }))
  }
  if (workshop?.kind === 'throws') {
    return model(workshop.players.flatMap(({ name, tokens }) => tokens.map((count, index) =>
      control(`${name} · jetons de ${[100, 10, 1][index]} point${index < 2 ? 's' : ''}`, count, 0, 9))), values =>
      updateWorkshop({ ...workshop, players: workshop.players.map(({ name }, i) => ({
        name, tokens: [values[i * 3]!, values[i * 3 + 1]!, values[i * 3 + 2]!],
      })) }))
  }
  if (workshop?.kind === 'collection') {
    const { number, rows, columns } = squareCollection(workshop.number, workshop.rows, workshop.columns)
    return model([
      control('Nombre de lignes', rows, 1, SQUARE_COLLECTION_MAX_SIDE),
      control('Nombre de colonnes', columns, 1, SQUARE_COLLECTION_MAX_SIDE),
      control('Nombre de carrés', number, 1, rows * columns),
    ], ([nextRows, nextColumns, count]) => updateWorkshop(squareCollection(count!, nextRows!, nextColumns!)))
  }
  if (workshop?.kind === 'tags') {
    return model([control('Nombre à représenter', workshop.number, 100, 999)], ([number]) => {
      const [h, t, u] = String(number).split('').map(Number)
      return updateWorkshop({ ...workshop, number: number!, options: workshop.options.map(option => ({
        ...option, text: option.text.includes('+') ? `${h! * 100} + ${t! * 10} + ${u}`
          : option.match ? `${h! * 10 + t!} dizaines et ${u} unités`
            : `${h} centaines, ${t! + 1} dizaines et ${u} unités`,
      })) })
    })
  }
  if (workshop?.kind === 'axis') {
    const { start, step, divisions, marks, variant, decimalScale = 1 } = workshop
    const scale = decimalScale > 1 ? LINE_DECIMAL_SCALE : 1
    return numericQuestionModel(item, true)([
      ...lineFields(start / decimalScale, (start + divisions * step) / decimalScale, step / decimalScale, scale),
      ...marks.map((value, index) => lineValueField(`Nombre à repérer ${index + 1}`, value / decimalScale, scale)),
    ], values => {
      const axis = readLineFields(values, scale)
      if (typeof axis === 'string') return axis
      const { start, end, step, intervals, targets } = axis
      if (new Set(targets).size !== targets.length || targets.some(value =>
        value <= start || value >= end || ((value - start) % step === 0) === (variant === 'intervalles'))) {
        return 'Choisissez des nombres distincts sur la droite, placés selon le type de repère de l’exercice.'
      }
      return updateWorkshop({ ...workshop, start, step, divisions: intervals, marks: targets,
        decimalScale: scale > 1 ? scale : undefined })
    })
  }
  if (workshop?.kind === 'group' && workshop.consecutiveNumbers) {
    const sequence = workshop.consecutiveNumbers
    return model([control('Premier nombre de la suite', Number(sequence[0]), 100, 997)], ([first]) => {
      const consecutiveNumbers = Array.from({ length: 3 }, (_, i) => String(first! + i))
      const digits = [...sequence.join('')]
      const updatedDigits = [...consecutiveNumbers.join('')]
      return updateWorkshop({ ...workshop, consecutiveNumbers, options: workshop.options.map(option => {
        const index = digits.indexOf(option.text)
        if (index < 0) return option
        digits[index] = ''
        return { ...option, text: updatedDigits[index]! }
      }) })
    })
  }
  if (workshop?.kind === 'group' && workshop.frogs) {
    const bounds = (workshop.clues ?? []).flatMap(clue => [...clue.matchAll(/\d+/g)].map(match => Number(match[0])))
    if (bounds.length !== FROG_COLORS.length * 2) return undefined
    return model([
      ...bounds.map((value, index) => control(`Borne ${index % 2 ? 'haute' : 'basse'} · grenouille ${FROG_COLORS[Math.floor(index / 2)]!.name}`, value, 0, 9999)),
      ...workshop.options.map(({ text }, index) => control(`Mouche ${index + 1}`, Number(text), 0, 999)),
    ], (values) => {
      const ranges = FROG_COLORS.map((frog, i) => ({ ...frog, low: values[2 * i]!, high: values[2 * i + 1]! }))
      const flies = values.slice(bounds.length)
      if (ranges.some(({ low, high }, i) => low >= high || ranges.some((other, j) =>
        j !== i && Math.max(low, other.low) < Math.min(high, other.high)))) {
        return 'Choisissez trois intervalles distincts qui ne se chevauchent pas.'
      }
      if (new Set(flies).size !== flies.length) return 'Donnez un nombre différent à chaque mouche.'
      return updateWorkshop({ ...workshop,
        clues: ranges.map(({ name, low, high }) => `Grenouille ${name} · entre ${low} et ${high}`),
        options: flies.map(value => ({ text: String(value), color: ranges.find(({ low, high }) => low < value && value < high)?.color })),
      })
    })
  }
  if (workshop?.kind === 'group' && workshop.circle) {
    return model(workshop.options.map(({ text }, index) => control(`Nombre ${index + 1}`, Number(text), 0, 999)), numbers => {
      if (new Set(numbers).size !== numbers.length) return 'Utilisez des nombres distincts.'
      const next = { ...workshop, options: workshop.options.map((option, index) => ({ ...option, text: String(numbers[index]!) })) }
      if (workshop.beamPalette && beamConnections(next).length < COLOR_BEAMS_MIN_CONNECTIONS)
        return `Gardez au moins ${COLOR_BEAMS_MIN_CONNECTIONS} liaisons possibles.`
      return updateWorkshop(next)
    }, mathObjects('Nombre', 'Nombres', workshop.options.length))
  }
  if (item.measurementWorkshop) {
    const { marks } = item.measurementWorkshop
    const updated = (measurementWorkshop: MeasurementWorkshop): Partial<MathItem> => ({
      measurementWorkshop,
      answer: measurementWorkshop.questions.map(({ solution }) => solution).join(' · '),
    })
    const area = item.measurementWorkshop.areaPractice
    if (area) {
      const dimensions = areaPracticeDimensions(area.type)
      return model(dimensions.map(([label, min, max], index) => control(label, area.values[index]!, min, max)),
        values => updated(buildAreaPractice({ ...area, values })))
    }
    if (type === SPLIT_PRODUCTS) {
      const size = splitProductSize(item.measurementWorkshop)
      if (!size) return undefined
      const [rows, left, right] = size
      return model([control('Nombre de rangées', rows, 1, 12), control('Colonnes de gauche', left, 1, 28 - right),
        control('Colonnes de droite', right, 1, 28 - left)], ([height, first, second]) =>
        updated(buildSplitProducts(height!, first!, second!, item.measurementWorkshop?.splitProducts?.colors)))
    }
    if (type === MEASURE_SEGMENTS) {
      const values = measuredSegmentLengths(item.measurementWorkshop)
      if (!values) return undefined
      const settings = item.measurementWorkshop.measuredSegments ?? { seed: 1, unit: 'mm' as const, descending: false }
      const { width } = item.measurementWorkshop
      return model(values.map((value, index) => control(`Longueur ${segmentLabels[index]} (mm)`, value, 1, MAX_MEASURED_SEGMENT_MM)),
        values => new Set(values).size !== values.length ? 'Utilisez quatre longueurs différentes pour pouvoir les classer.'
          : updated(buildMeasuredSegments(values, { ...settings, width })), mathObjects('Segment', 'Segments', values.length))
    }
    if (type === MEASURE_UNIT_STRIP) {
      const values = unitStripValues(item.measurementWorkshop)
      if (!values) return undefined
      const [unit, first, second] = values
      const { variant, labels } = item.measurementWorkshop.unitStrip ?? { variant: 0, labels: ['A', 'B'] }
      return model([control('Longueur de la bande unité (mm)', unit, 1, 30),
        control(`Nombre de bandes pour ${labels[0]}`, first, 1, 10),
        control(`Nombre de bandes pour ${labels[1]}`, second, 1, 10)], ([length, a, b]) =>
        Math.max(a!, b!) * length! > 108 ? 'Les segments doivent tenir à leur taille réelle sur la fiche.'
          : updated(buildUnitStrip(length!, a!, b!, variant)))
    }
    if (type === TRACE_SEGMENTS) {
      const data = restoreDrawnSegments(item.measurementWorkshop).drawnSegments
      if (!data) return undefined
      return model(data.segments.map(({ lengthMm, unit }, index) => {
        const [min, max] = traceUnitBounds[unit]
        return control(`Longueur ${traceSegmentNames[index]} (${unit})`, lengthMm / traceUnitFactors[unit], min, max, false)
      }),
      values => {
        const segments = data.segments.map((task, index) =>
          ({ ...task, lengthMm: values[index]! * traceUnitFactors[task.unit] }))
        if (segments.some(task => task.unit === 'mm' && !Number.isInteger(task.lengthMm - .5))) {
          return 'En millimètres, choisissez une longueur qui se termine par ,5.'
        }
        return updated(buildDrawnSegments({ ...data, segments }, item.measurementWorkshop!.width))
      }, mathObjects('Segment', 'Segments', data.segments.length))
    }
    if (type === POINTS_ON_LINES) {
      const pointDistances = restorePointsOnLines(item.measurementWorkshop).pointDistances!
      const { crossing, points, distances, rotation } = pointDistances
      const max = crossing ? POINT_DISTANCE_MAX_CROSS : POINT_DISTANCE_MAX_STRAIGHT
      return model([
        { ...control('Variante', Number(crossing), 0, 1), options: ['Une droite', 'Deux droites'] },
        ...points.map((point, i) => control(`Distance de O à ${point} (mm)`, distances[i]!,
          crossing ? POINT_DISTANCE_MIN_CROSS : POINT_DISTANCE_MIN, max)),
      ], ([variant, first, second]) => {
        const nextMax = variant ? POINT_DISTANCE_MAX_CROSS : POINT_DISTANCE_MAX_STRAIGHT
        const nextMin = variant ? POINT_DISTANCE_MIN_CROSS : POINT_DISTANCE_MIN
        return updated(buildPointsOnLines({ ...pointDistances, crossing: Boolean(variant), rotation: rotation || 30,
          distances: [Math.max(nextMin, Math.min(first!, nextMax)), Math.max(nextMin, Math.min(second!, nextMax))] }))
      })
    }
    if (type === FLOORBOARD_PUZZLE) {
      const puzzle = item.measurementWorkshop.floorboardPuzzle ?? floorboardPuzzle(createRng(27)).floorboardPuzzle!
      return model([
        control('Nombre de planches correctes', puzzle.correctCount, 1, FLOORBOARD_MAX_CORRECT),
        control('Nombre de leurres', puzzle.distractorCount, 0, FLOORBOARD_MAX_DISTRACTORS),
      ], ([correctCount, distractorCount]) => updated(buildFloorboardPuzzle({ ...puzzle, correctCount: correctCount!, distractorCount: distractorCount! })))
    }
    if (type === BROKEN_LINES) {
      const lines = item.measurementWorkshop.brokenLines ?? drawBrokenLines(createRng(27), false).brokenLines!
      return model(lines.counts.map((count, i) => control(`Nombre de segments · ligne ${'AB'[i]}`, count,
        BROKEN_LINE_MIN_SEGMENTS, BROKEN_LINE_MAX_SEGMENTS)), ([a, b]) => updated(buildBrokenLines({ ...lines, counts: [a!, b!] })))
    }
    if (type === 'figures-comparer-angles') {
      const rays = marks.flatMap(mark => mark.kind === 'line' && mark.points.length === 3 ? [mark.points] : [])
      if (rays.length !== 4) return undefined
      const dimensions = rays.map(([start, center, end]) => {
        const direction = ([x, y]: readonly [number, number]) => Math.atan2(center![1] - y, x - center![0]) * 180 / Math.PI
        const rotation = direction(start!)
        const angle = (direction(end!) - rotation + 360) % 360
        return { angle: Math.round(angle), rotation, size: 20 }
      })
      return model(dimensions.map(({ angle }, index) => control(`Angle ${'ABCD'[index]} (degrés)`, angle, 5, 179)),
        values => new Set(values).size !== values.length ? 'Choisissez quatre angles différents pour pouvoir les classer.'
          : updated(buildAngleComparison(values, dimensions)), mathObjects('Angle', 'Angles', dimensions.length))
    }
    if (type === 'mesures-aires-decompositions') {
      const outline = marks.find(mark => mark.kind === 'polygon')
      if (!outline || outline.kind !== 'polygon' || outline.points.length !== 8) return undefined
      const [a, b, c, , , innerBottom, innerTop] = outline.points
      return model([
        control('Largeur de la figure (cm)', (b![0] - a![0]) / 10, 3, 10),
        control('Hauteur de la figure (cm)', (c![1] - a![1]) / 10, 3, 9),
        control('Largeur de la découpe (cm)', (innerBottom![0] - a![0]) / 10, 1, 9),
        control('Hauteur de la découpe (cm)', (innerBottom![1] - innerTop![1]) / 10, 1, 7),
      ], ([w, h, cw, ch]) => cw! >= w! || ch! > h! - 2 ? 'La découpe doit laisser des bandes de chaque côté.'
        : updated(buildAreaCutout(w!, h!, cw!, ch!)))
    }
  }
  if (item.readingChart) {
    const chart = item.readingChart
    const updated = (readingChart: ReadingChart): Partial<MathItem> => ({
      readingChart, answer: readingChart.questions.map(({ answer }) => answer).join(' · '),
    })
    if (type === CHART_SCALE && chart.kind === 'bars') {
      return model([control('Pas entre deux grandes graduations', chart.step, 5, 50),
        ...chart.bars.map(({ label, value }) => control(label, value, 0, 200))], ([step, ...values]) => {
        if (![5, 10, 25, 50].includes(step!) || Math.max(...values) > step! * 5) return 'Choisissez un pas de 5, 10, 25 ou 50 et des valeurs adaptées à cette échelle.'
        if (values.some(value => value % (step! / 5))) return 'Les valeurs doivent tomber sur les petites graduations.'
        return updated(scaleChart(values, step!))
      })
    }
    if (type === CHART_GROUPED && chart.kind === 'grouped') {
      const length = chart.categories.length
      return model(chart.groups.flatMap(group => chart.categories.map((month, index) =>
        control(`${month} · ${group.label}`, group.values[index]!, 0, 30))), values => {
        if (values.some(value => value % 2)) return 'Choisissez des valeurs paires pour tomber sur les graduations.'
        return updated(groupedChart(values.slice(0, length), values.slice(length)))
      })
    }
    if (type === CHART_CHANGE && chart.kind === 'lines') {
      return model([control('Première graduation de température', chart.startAt ?? 0, 0, 26),
        ...chart.series[0]!.points.map(({ x, y }) => control(`${x} h (°C)`, y, 0, 32))], ([start, ...values]) => {
        if (values.some(value => value < start! || value > start! + 14)) return 'Les températures doivent tenir sur l’échelle à partir de la première graduation.'
        return updated(changeChart(values, start!))
      })
    }
    if (type === CHART_PIE && chart.kind === 'pie') {
      return model([control('Nombre de personnes', chart.total, 20, 200),
        ...chart.sectors.filter(sector => !sector.hidden).map(({ label, percent }) => control(`${label} (%)`, percent, 10, 70))],
      ([total, ...percentages]) => {
        const missing = 100 - percentages.reduce((sum, value) => sum + value, 0)
        if (missing < 10 || percentages.some(value => value % 5) || total! % 20) {
          return 'Choisissez un total multiple de 20 et des pourcentages multiples de 5. Laissez au moins 10 % pour le secteur manquant.'
        }
        const hidden = chart.sectors.findIndex(sector => sector.hidden)
        percentages.splice(hidden, 0, missing)
        return updated(pieChart(percentages, total!, hidden))
      })
    }
    if (type === CHART_DRAW && (chart.kind === 'bars' || chart.kind === 'lines')) {
      const values = chart.kind === 'lines'
        ? chart.series[0]!.points.map(({ x, y }) => control(`${x} h (L)`, y, 0, 24))
        : chart.bars.map(({ label, value }) => control(label, value, 0, 24))
      return model(values, numbers => updated(drawChart(numbers, chart.kind === 'lines')))
    }
    if (chart.kind === 'lines' && type === 'graphiques-salaires') {
      const mila = chart.series[0]?.points[1]?.y
      const sami = chart.series[1]?.points[1]?.y
      const hours = Number(chart.questions[0]?.prompt.match(/(\d+) h/)?.[1])
      return model([control('Salaire de Mila (CHF par heure)', mila ?? NaN, 1, 60),
        control('Salaire de Sami (CHF par heure)', sami ?? NaN, 1, 60),
        control('Durée dans la première question (h)', hours, 1, 10)], ([high, low, time]) =>
        updated(buildSalaryChart(high!, low!, time!)))
    }
    if (chart.kind === 'lines' && type === 'graphiques-train-altitudes') {
      const points = chart.series[0]?.points
      if (!points?.length) return undefined
      return model([
        ...points.slice(1).map(point => control(`Distance jusqu’à la gare ${point.name} (km)`, point.x, 1, 250)),
        ...points.map(point => control(`Altitude de la gare ${point.name} (m)`, point.y, 0, 3000)),
      ], values => {
        const distances = [0, ...values.slice(0, points.length - 1)]
        if (distances.some((x, i) => i > 0 && x <= distances[i - 1]!)) return 'Les distances doivent augmenter de gare en gare.'
        return updated(buildRailwayChart(points.map((point, i) => ({
          ...point, x: distances[i]!, y: values[i + points.length - 1]!,
        }))))
      })
    }
    if (chart.kind === 'horizontal' || chart.kind === 'bars') {
      if (type === 'graphiques-stations-ski') {
        return model(chart.bars.map(({ label, value }) => control(`${label} (milliers de visites)`, value, 0, 2000)),
          values => updated(buildSkiChart(chart.bars.map(({ label }, i) => ({ label, value: values[i]! })))))
      }
      if (type === 'graphiques-precipitations') {
        const target = Number(chart.questions[3]?.prompt.match(/(\d+) mm/)?.[1] ?? 100)
        return model([...chart.bars.map(({ label, value }) => control(`${label} (mm)`, value, 0, 300)),
          control('Hauteur à retrouver dans les mois (mm)', target, 0, 300)], values =>
          updated(buildRainChart(chart.bars.map(({ label }, i) => ({ label, value: values[i]! })), values.at(-1))))
      }
      if (type === 'graphiques-nuitees') {
        return model([control('Première année', Number(chart.bars[0]?.label), 1900, 2100),
          ...chart.bars.map(({ label, value }) => control(`Prix en ${label} (CHF)`, value, 1, 200))], ([year, ...prices]) =>
          updated(buildHotelChart(prices.map((value, i) => ({ value, label: String(year! + i) })))))
      }
    }
  }
}
