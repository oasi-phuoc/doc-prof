import { fmt } from './column-arith'
import { PERCENTAGE_FRUITS, PERCENTAGE_PRODUCTS, percentageCollectionDetails, percentageFruitCollection, percentagePracticeAnswer, percentageProductIndex } from './percentage-practice'
import { createRng } from './rng'
import { operationPropertyAnswer, PROPERTY_JUDGMENT_FORM_COUNT } from './operation-properties'
import { pythagorasAnswer, validTriangle } from './pythagoras'
import { powerPracticeAnswer } from './power-practice'
import { control, numericQuestionModel } from './libre-question-values'
import { LINE_DECIMAL_SCALE, lineFields, lineValueField, readLineFields } from './libre-number-line'
import { DECIMAL_DIGIT_PLACES, DECIMAL_PLACE_VALUE, decimalPlaceRows, readDecimalPlaceRows } from './worksheet-practice'
import { compositeShapes, objectShapeExamples, visualShapeName, visualShapeSolution, vocabularyShapes } from './visual-shapes'
import { shapeVocabularyPrompts } from './shape-vocabulary-prompts'
import type { MathItem } from './types'
import { fractionStripPractice, fractionChoiceAxis, fractionChoiceItem, fractionTrackPractice, calculationPlacementRows, completePriorityGrid, crossedNumberAnswer, crossedNumberGrid, decimalCalculationPractice, decimalComparisonPractice, EQUAL_RESULTS_MAX_CARDS, EQUAL_RESULTS_MIN_CARDS, DECIMAL_SURFACE_OPERAND_MAX, DECIMAL_SURFACE_SUM_MAX, decimalSurfacePractice, integerTrackLabels, isIntegerTrackPractice, largeNumberPlacementRows, type PracticeTrack, type WorksheetPractice } from './worksheet-practice'

const product = (numbers: number[]) => numbers.reduce((total, n) => total * n, 1)

export function withWorksheetPractice(item: MathItem, worksheetPractice: WorksheetPractice): MathItem {
  if (worksheetPractice.visualShapes) {
    return { ...item, worksheetPractice, answer: visualShapeName(visualShapeSolution(worksheetPractice.visualShapes)) }
  }
  if (worksheetPractice.pythagoras) {
    return { ...item, worksheetPractice, answer: pythagorasAnswer(worksheetPractice.pythagoras) }
  }
  if (worksheetPractice.operationProperty) {
    return { ...item, worksheetPractice, answer: operationPropertyAnswer(worksheetPractice.operationProperty) }
  }
  if (worksheetPractice.percentage) {
    return { ...item, worksheetPractice, answer: percentagePracticeAnswer(worksheetPractice.percentage) }
  }
  if (worksheetPractice.power) {
    return { ...item, worksheetPractice, answer: powerPracticeAnswer(worksheetPractice.power) }
  }
  return { ...item, worksheetPractice, answer: worksheetPractice.rows?.map(row => row.answer).join(' · ') ||
    (worksheetPractice.arithmeticGrid && crossedNumberAnswer(worksheetPractice.arithmeticGrid)) ||
    worksheetPractice.pyramid?.values.flat().join(' · ') || worksheetPractice.priority?.values.map(value =>
      fmt(worksheetPractice.priority!.decimals ? value / 100 : value)).join(' · ') ||
    (worksheetPractice.track ? worksheetPractice.track.points.map(point => `${point.label} = ${point.at}`).join(' · ') : item.answer) }
}

export function worksheetPracticeValueEditor(item: MathItem, type: string) {
  const practice = item.worksheetPractice
  if (!practice) return undefined
  const model = numericQuestionModel(item, true)
  const update = (changes: Partial<WorksheetPractice>) => withWorksheetPractice(item, { ...practice, ...changes })
  const visual = practice.visualShapes
  if (visual) {
    const objects = Object.keys(objectShapeExamples) as (keyof typeof objectShapeExamples)[]
    const pieces = Object.keys(compositeShapes) as (keyof typeof compositeShapes)[]
    const all = [...new Set([...pieces, ...objects.map(id => objectShapeExamples[id].shape), ...vocabularyShapes, ...visual.options])]
    const vocabularyChoices = visual.kind === 'vocabulary' ? [...new Set([...vocabularyShapes, visual.shape])] : vocabularyShapes
    const correct = visualShapeSolution(visual)
    const incorrect = visual.options.filter(option => option !== correct)
    const options = (label: string, value: number, options: string[]) =>
      ({ ...control(label, value, 0, options.length - 1), options })
    return model([
      visual.kind === 'object'
        ? options('Objet', objects.indexOf(visual.object), objects.map(id => objectShapeExamples[id].label))
        : visual.kind === 'assembly'
          ? options('Contour assemblé', pieces.indexOf(visual.shape), pieces.map(visualShapeName))
          : options('Forme à reconnaître', vocabularyChoices.findIndex(shape => shape === visual.shape), vocabularyChoices.map(visualShapeName)),
      ...incorrect.map((shape, i) => options('Autre silhouette ' + (i + 1), all.indexOf(shape), all.map(visualShapeName))),
    ], ([selection, ...distractors], position) => {
      let next: typeof visual
      if (visual.kind === 'object') {
        next = { ...visual, object: objects[selection!]! }
      } else if (visual.kind === 'assembly') {
        next = { ...visual, shape: pieces[selection!]! }
      } else {
        const shape = vocabularyShapes[selection!]
        next = shape && shape !== visual.shape ? { ...visual, shape, prompt: shapeVocabularyPrompts[shape][0]! } : visual
      }
      const target = visualShapeSolution(next)
      const wrong = distractors.map(i => all[i]!)
      if (position > 0 && wrong[position - 1] === target) wrong[position - 1] = incorrect[position - 1]!
      const used = new Set([target])
      const chosen = wrong.map(candidate => {
        const available = used.has(candidate) ? all.find(shape => !used.has(shape))! : candidate
        used.add(available)
        return available
      })
      chosen.splice(visual.options.indexOf(correct), 0, target)
      return update({ visualShapes: { ...next, options: chosen } })
    })
  }
  const digits = type === DECIMAL_PLACE_VALUE ? readDecimalPlaceRows(practice.rows) : undefined
  if (digits) {
    const placeNames = DECIMAL_DIGIT_PLACES.slice().reverse()
    return model([
      { ...control('Nombre à observer', digits.numberHundredths / 100, 0, 9999.99, false), step: 0.01 },
      { ...control('Position du chiffre à identifier', digits.place, 0, placeNames.length - 1), options: placeNames },
      { ...control('Nombre à écrire en centièmes', digits.fractionHundredths / 100, 0, 9999.99, false), step: 0.01 },
      control('Nombre où placer la virgule', digits.commaDigits, 10, 9999),
      control('Nombre de chiffres avant la virgule', digits.commaAfter, 1, 3),
      control('Nombre auquel ajouter un zéro', digits.endingDigits),
    ], ([decimal, place, fraction, comma, commaAfter, ending]) => {
      const numberHundredths = Math.round(decimal! * 100)
      const fractionHundredths = Math.round(fraction! * 100)
      if (numberHundredths / 100 !== decimal || fractionHundredths / 100 !== fraction) return 'Saisissez au plus deux chiffres après la virgule.'
      const number = String(numberHundredths).padStart(3, '0')
      const sequence = String(comma)
      const uniqueAt = (text: string, index: number) => text[index] !== undefined && text.indexOf(text[index]!) === text.lastIndexOf(text[index]!)
      if (!uniqueAt(number, number.length - place! - 1)) return 'Choisissez une position dont le chiffre apparaît une seule fois dans le nombre.'
      if (!uniqueAt(sequence, commaAfter!)) return 'Le chiffre des dixièmes doit apparaître une seule fois dans le nombre où placer la virgule.'
      return update({ rows: decimalPlaceRows({ numberHundredths, place: place!, fractionHundredths,
        commaDigits: comma!, commaAfter: commaAfter!, endingDigits: ending! }) })
    })
  }
  const pythagoras = practice.pythagoras
  if (pythagoras) {
    const measure = (label: string, value: number) => control(label, value, .1, 99, false)
    const tenths = (values: number[]) => values.every(value => Math.abs(value * 10 - Math.round(value * 10)) < 1e-7)
    const decimalError = 'Choisissez des longueurs qui ont au plus un chiffre après la virgule.'
    const angle = (turn: number) => control('Orientation du triangle (°)', turn, 0, 359)
    const alphabet = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ']
    const labelControls = (labels: readonly string[]) => labels.map((label, index) => ({
      ...control(index === 0 ? 'Sommet opposé à l’hypoténuse' : 'Sommet ' + (index + 1), alphabet.indexOf(label), 0, 25), options: alphabet,
    }))
    const labelsAt = (values: number[], labels: readonly [string, string, string], position: number) => {
      const suffix = values.slice(-3)
      const next = suffix.map(value => alphabet[value]!) as [string, string, string]
      const i = position - values.length + 3
      if (i >= 0) {
        const duplicate = next.findIndex((label, index) => index !== i && label === next[i])
        if (duplicate >= 0) next[duplicate] = labels[i]!
      }
      return next
    }
    switch (pythagoras.kind) {
      case 'identify':
      case 'equation':
        return model([measure('Premier côté de l’angle droit', pythagoras.a), measure('Second côté de l’angle droit', pythagoras.b),
          angle(pythagoras.turn), ...labelControls(pythagoras.labels)], (values, position) => {
          const [a, b, turn] = values
          if (!tenths([a!, b!])) return decimalError
          return update({ pythagoras: { ...pythagoras, a: a!, b: b!, turn: turn!, labels: labelsAt(values, pythagoras.labels, position) } })
        })
      case 'squares':
        return model([measure('Côté du carré A', pythagoras.sides[0]), measure('Côté du carré B', pythagoras.sides[1])], ([a, b]) => {
          if (!tenths([a!, b!])) return decimalError
          const c = Math.hypot(a!, b!)
          if (!tenths([c])) return 'Choisissez deux mesures qui donnent une hypoténuse exacte au dixième.'
          return update({ pythagoras: { ...pythagoras, sides: [a!, b!, Math.round(c * 10) / 10] } })
        })
      case 'context':
      case 'length':
        return model([measure('Côté connu de l’angle droit', pythagoras.a),
          measure(pythagoras.missing === 'leg' ? 'Hypoténuse' : 'Autre côté de l’angle droit', pythagoras.given),
          ...(pythagoras.kind === 'length' ? [angle(pythagoras.turn), ...labelControls(pythagoras.labels)] : [])], (values, position) => {
          const [a, given, turn] = values
          if (!tenths([a!, given!])) return decimalError
          if (pythagoras.missing === 'leg' && given! <= a!) return 'L’hypoténuse doit être plus longue que le côté connu.'
          return update({ pythagoras: { ...pythagoras, a: a!, given: given!,
            ...(pythagoras.kind === 'length' ? { turn: turn!, labels: labelsAt(values, pythagoras.labels, position) } : {}),
          } })
        })
      case 'check':
        return model([...pythagoras.sides.map((side, i) => measure(i === 2 ? 'Plus grand côté' : `Côté ${i + 1}`, side)),
          angle(pythagoras.turn), ...labelControls(pythagoras.labels)], (values, position) => {
          const [a, b, c, turn] = values
          if (!tenths([a!, b!, c!])) return decimalError
          if (!validTriangle([a!, b!, c!])) return 'Vérifiez le plus grand côté et choisissez trois longueurs qui forment un triangle.'
          return update({ pythagoras: { ...pythagoras, sides: [a!, b!, c!], turn: turn!, labels: labelsAt(values, pythagoras.labels, position) } })
        })
      case 'grid':
        return model([control('Déplacement horizontal', pythagoras.columns, 2, 9),
          control('Déplacement vertical', pythagoras.rows, 2, 9)], ([columns, rows]) =>
          update({ pythagoras: { ...pythagoras, columns: columns!, rows: rows!, round: !Number.isInteger(Math.hypot(columns!, rows!)) } }))
    }
  }
  const property = practice.operationProperty
  if (property) {
    const save = (next: typeof property) => update({ operationProperty: next })
    switch (property.kind) {
      case 'arrays':
        return model([control('Rangées', property.rows, 2, 9), control('Pommes par rangée', property.columns, 2, 9)],
          ([rows, columns]) => rows === columns ? 'Choisissez deux nombres différents pour montrer l’échange des facteurs.'
            : save({ ...property, rows: rows!, columns: columns! }))
      case 'group':
        return model([control('Premier nombre', property.a, 1, 999), control('Deuxième nombre', property.b, 1, 99),
          control('Dernier nombre', property.c, 1, 999)], ([a, b, c]) => save({ ...property, a: a!, b: b!, c: c! }))
      case 'split-grid':
      case 'distribution':
      case 'problem': {
        const picture = property.kind === 'split-grid'
        const removing = property.kind === 'problem' ? property.scenario === 'seats' : property.subtract
        return model([control(picture ? 'Rangées' : 'Facteur commun', property.a, 2, picture ? 6 : 99),
          control(picture ? 'Colonnes de départ' : 'Premier nombre', property.b, 2, picture ? removing ? 12 : 6 : 99),
          control(picture ? 'Colonnes à ajouter ou à enlever' : 'Deuxième nombre', property.c, 1, picture ? removing ? 11 : 6 : 99)],
          ([a, b, c]) => removing && c! >= b! ? 'Le nombre retiré doit être inférieur au nombre de départ.'
            : save({ ...property, a: a!, b: b!, c: c! }))
      }
      case 'identity':
        return model([control('Nombre de départ', property.a, 2, 9999)], ([a]) => save({ ...property, a: a! }))
      case 'inverse':
        return model([control('Nombre de départ', property.a, 2, 999), control('Nombre ajouté ou multiplié', property.b, 2, 99)],
          ([a, b]) => save({ ...property, a: a!, b: b! }))
      case 'compensation':
        return model([control(property.divide ? 'Dividende simplifié' : 'Premier terme', property.a, 2, 999),
          control(property.divide ? 'Diviseur simplifié' : 'Terme à soustraire', property.b, 2, 999),
          control(property.divide ? 'Facteur de simplification' : 'Nombre ajouté aux deux', property.shift, 1, 100)], ([a, b, shift]) => {
          if (property.divide && a! % b!) return 'Choisissez des nombres qui donnent un quotient entier.'
          if (!property.divide && a! < b!) return 'Le premier terme doit être supérieur ou égal au terme à soustraire.'
          return save({ ...property, a: a!, b: b!, shift: shift! })
        })
      case 'judgment':
        return model([control('Premier nombre', property.a, 6, 99), control('Deuxième nombre', property.b, 3, 20),
          control('Numéro de l’égalité', property.form + 1, 1, PROPERTY_JUDGMENT_FORM_COUNT)], ([a, b, form]) => {
          if (a! < b! + 2) return 'Le premier nombre doit dépasser le deuxième d’au moins 2.'
          if (form === 6 && b! % 2) return 'Choisissez un deuxième nombre pair pour cette égalité.'
          return save({ ...property, a: a!, b: b!, form: form! - 1 })
        })
    }
  }
  const percentage = practice.percentage
  if (percentage) {
    const rateField = (rate: number, min = 0) => control('Pourcentage', rate, min, 100, false)
    const totalField = (total: number) => control('Quantité totale', total, 1, 9_999)
    switch (percentage.kind) {
      case 'grid':
        return model([control('Cases coloriées sur 100', percentage.rate, 0, 100)], ([rate]) =>
          update({ percentage: { ...percentage, rate: rate! } }))
      case 'collection': {
        const { target, other, total, count } = percentageCollectionDetails(percentage)
        const fruit = PERCENTAGE_FRUITS[target].plural
        return model([control('Total de fruits', total, 2, 30),
          control(fruit[0]!.toUpperCase() + fruit.slice(1), count, 0, 30)], ([newTotal, newCount]) => {
          if (newCount! > newTotal!) return 'Le nombre de fruits demandés doit être inférieur ou égal au total.'
          if (newCount! * 10_000 % newTotal!) return 'Choisissez un total qui donne un pourcentage exact à deux décimales au maximum.'
          const rng = createRng(newTotal! * 31 + newCount!)
          return update({ percentage: percentageFruitCollection(rng, target, other, newTotal!, newCount!) })
        })
      }
      case 'benchmarks':
        return model([totalField(percentage.total), control('Pourcentage à calculer', percentage.rate, 11, 99)],
          ([total, rate]) => update({ percentage: { ...percentage, total: total!, rate: rate! } }))
      case 'missing':
        return percentage.missing === 'taux'
          ? model([totalField(percentage.total), control('Part', percentage.part, 0, 9_999)], ([total, part]) => {
            if (part! > total!) return 'La part doit être inférieure ou égale au total.'
            if (part! * 10_000 % total!) return 'Choisissez un pourcentage exact à deux décimales au maximum.'
            return update({ percentage: { ...percentage, total: total!, part: part!, rate: part! * 100 / total! } })
          })
          : model([control('Part', percentage.part, 1, 9_999), rateField(percentage.rate, 1)], ([part, rate]) => {
            const rateHundredths = Math.round(rate! * 100)
            if (rateHundredths / 100 !== rate || part! * 10_000 % rateHundredths) {
              return 'Choisissez deux valeurs qui donnent un total entier, avec au plus deux décimales pour le taux.'
            }
            return update({ percentage: { ...percentage, part: part!, rate: rate!, total: part! * 10_000 / rateHundredths } })
          })
      case 'discount':
        return model([{ ...control('Article', percentageProductIndex(percentage.product), 0, PERCENTAGE_PRODUCTS.length - 1),
          options: PERCENTAGE_PRODUCTS.map(({ name }) => name) }, control('Prix initial en CHF', percentage.initial, 1, 9_999),
        control('Remise en %', percentage.rate, 0, 100)], ([product, initial, rate]) =>
          update({ percentage: { ...percentage, product: PERCENTAGE_PRODUCTS[product!]!.image, initial: initial!, rate: rate! } }))
    }
  }
  const power = practice.power
  if (power) {
    switch (power.kind) {
      case 'square':
      case 'cube':
        return model([control('Cases sur un côté', power.side, 2, power.kind === 'cube' ? 5 : power.root ? 10 : Math.max(10, power.side))],
          ([side]) => update({ power: { ...power, side: side! } }))
      case 'notation':
      case 'missing':
        return model([control('Base', power.base, 2, 12), control('Exposant', power.exponent, 2, 6)],
          ([base, exponent]) => update({ power: { ...power, base: base!, exponent: exponent! } }))
      case 'root-bounds':
        return model([control('Nombre sous la racine', power.radicand, 2, 9999)], ([radicand]) =>
          Number.isInteger(Math.sqrt(radicand!)) ? 'Choisissez un nombre qui n’est pas un carré parfait.'
            : update({ power: { ...power, radicand: radicand! } }))
    }
  }
  const equalResults = practice.equalResults
  if (equalResults) {
    return model([control('Nombre de cartes', equalResults.count, EQUAL_RESULTS_MIN_CARDS, EQUAL_RESULTS_MAX_CARDS)],
      ([count]) => update({ equalResults: { ...equalResults, count: count! } }))
  }
  const surface = practice.decimalSurface
  if (surface && practice.grids?.[0]) {
    const { parts, bands, color } = practice.grids[0]
    return model([
      { ...control('Parties dans le carré', parts === 10 ? 0 : 1, 0, 1), options: ['10', '100'] },
      control('Parties coloriées', bands, 0, parts),
    ], ([kind, shaded]) => {
      const nextParts = kind === 0 ? 10 : 100
      return update(decimalSurfacePractice(nextParts, Math.round(shaded! * nextParts / parts), surface, color))
    })
  }
  if (practice.fractionStrip) {
    const strip = practice.fractionStrip
    return model([control('Numérateur', strip.numerator, 1, 30), control('Dénominateur', strip.parts, 2, 10)],
      ([numerator, parts]) => numerator! > 3 * parts! ? 'Choisissez une fraction qui représente au plus trois unités.'
        : update(fractionStripPractice({ ...strip, numerator: numerator!, parts: parts! })))
  }
  if (practice.arithmeticGrid) {
    const { values: previous, columnTotals, operator } = practice.arithmeticGrid
    const columns = columnTotals.length
    const cells = previous.flatMap((row, y) => row.map((value, x) => control(`Ligne ${y + 1} · colonne ${x + 1}`, value, 1, 999)))
    if (operator === '÷') {
      return model(cells, numbers => {
        const values = previous.map((_, y) => numbers.slice(y * columns, (y + 1) * columns))
        const grid = crossedNumberGrid(values, operator)
        if ([...grid.rowTotals, ...grid.columnTotals].some(value => !Number.isInteger(value))) {
          return 'Les divisions doivent être sans reste sur chaque ligne et chaque colonne.'
        }
        return update({ rows: undefined, arithmeticGrid: grid })
      })
    }
    return model([control('Nombre de lignes', previous.length, 1, 4), control('Nombre de colonnes', columns, 1, 4), ...cells],
      ([height, width, ...numbers]) => {
        const used = new Set(numbers)
        let next = 2
        const values = Array.from({ length: height! }, (_, y) => Array.from({ length: width! }, (_, x) => {
          if (y < previous.length && x < columns) return numbers[y * columns + x]!
          while (used.has(next)) next++
          return next++
        }))
        return update({ rows: undefined, arithmeticGrid: crossedNumberGrid(values) })
      })
  }
  if (practice.pyramid) {
    const pyramid = practice.pyramid
    const multiply = type.startsWith('multiplication-')
    return model(pyramid.values[0]!.map((value, i) => control(`Case de la base ${i + 1}`, value, 1, 99)), numbers => {
      const values = [numbers]
      for (let size = numbers.length - 1; size > 0; size--) {
        const previous = values.at(-1)!
        values.push(previous.slice(1).map((value, index) => multiply ? value * previous[index]! : value + previous[index]!))
      }
      return values.at(-1)![0]! > 999_999 ? 'Choisissez des nombres plus petits pour que le résultat tienne dans l’alvéole.'
        : update({ pyramid: { ...pyramid, values } })
    })
  }
  if (practice.priority) {
    const priority = practice.priority
    const scale = priority.decimals ? 100 : 1
    return model(priority.printed.map((i, index) => control(`Nombre de départ ${index + 1}`, priority.values[i]! / scale, 0, 999, !priority.decimals)), entries => {
      const values = completePriorityGrid(priority.printed, entries.map(value => Math.round(value * scale)))
      return values ? update({ priority: { ...priority, values } })
        : 'Choisissez des nombres de départ qui donnent des résultats positifs ou nuls.'
    })
  }
  const surfaceTrack = practice.track && practice.grids?.length && type.startsWith('decimaux-surfaces-') ? practice.track : undefined
  if (surfaceTrack) {
    const scale = 100
    const compare = type === 'decimaux-surfaces-comparer'
    const subtract = type === 'decimaux-surfaces-soustraction'
    const first = surfaceTrack.points[0]!.at
    const second = surfaceTrack.points[1]?.at ?? first
    return numericQuestionModel(item, true)([
      ...lineFields(surfaceTrack.start / scale, surfaceTrack.end / scale, (surfaceTrack.step ?? 1) / scale, scale),
      control(compare ? 'Nombre A' : 'Départ', first / scale, 0,
        compare ? 4 : subtract ? DECIMAL_SURFACE_SUM_MAX : DECIMAL_SURFACE_OPERAND_MAX, false),
      control(compare ? 'Nombre B' : 'Arrivée', second / scale, 0, compare ? 4 : DECIMAL_SURFACE_SUM_MAX, false),
    ], values => {
      const axis = readLineFields(values, scale)
      if (typeof axis === 'string') return axis
      const { start, end, step, targets: [a, b] } = axis
      if (a! < start || a! > end || b! < start || b! > end) return 'La droite doit contenir les deux nombres.'
      if (!compare && (subtract ? b! > a! : b! < a!)) {
        return subtract ? 'L’arrivée doit être inférieure ou égale au départ.' : 'L’arrivée doit être supérieure ou égale au départ.'
      }
      const difference = Math.abs(b! - a!)
      if (!compare && (difference > DECIMAL_SURFACE_OPERAND_MAX * scale ||
        (!subtract && a! > DECIMAL_SURFACE_OPERAND_MAX * scale))) {
        return subtract ? 'Retirez au maximum 3 unités.' : 'Choisissez deux nombres compris entre 0 et 3.'
      }
      const data = compare ? decimalComparisonPractice(a!, b!)
        : decimalCalculationPractice(a!, difference, subtract, practice.grids?.[0]?.color)
      const labels = integerTrackLabels(start, end, step).map(({ at }) => ({ at, text: fmt(at / scale) }))
      return update({ ...data, track: { ...data.track!, start, end, step, labelEvery: step * 5, labels } })
    })
  }
  if (practice.grids?.length || practice.partitions?.length) {
    const grids = practice.grids ?? []
    const partitions = practice.partitions ?? []
    const gridFields = grids.flatMap((grid, i) => [
      control(`Grille ${i + 1} · parties colorées`, grid.bands, 0, grid.parts * 4),
      ...(grid.removed ? [control(`Grille ${i + 1} · parties à retirer`, grid.removed, 0, grid.parts * 4)] : []),
    ])
    return model([...gridFields, ...partitions.flatMap(({ label, widths, shade }) => [
      control(`Bande ${label} · parts coloriées`, shade, 0, widths.length),
      ...widths.map((width, index) => control(`Bande ${label} · largeur ${index + 1}`, width, 1, 30, false)),
    ])], numbers => {
      let position = 0
      const nextGrids = grids.map(grid => {
        const bands = numbers[position++]!
        const removed = grid.removed ? numbers[position++]! : undefined
        return { ...grid, bands, removed, units: Math.max(1, Math.ceil((bands + (removed ?? 0)) / grid.parts)) }
      })
      const nextPartitions = partitions.map(partition => {
        const shade = numbers[position++]!
        const widths = numbers.slice(position, position + partition.widths.length)
        position += widths.length
        return { ...partition, shade, widths }
      })
      return update({ ...(grids.length && { grids: nextGrids }), ...(partitions.length && { partitions: nextPartitions }) })
    })
  }
  if (practice.track && isIntegerTrackPractice(type)) {
    const { track, trackProducts, trackOperator } = practice
    const fields = trackProducts
      ? trackProducts.flatMap(([a, b], i) => [
          control(`${track.points[i]!.label} · ${trackOperator ? 'dividende' : 'premier facteur'}`, a, trackOperator ? 0 : 1, trackOperator ? Number.MAX_SAFE_INTEGER : 999),
          control(`${track.points[i]!.label} · ${trackOperator ? 'diviseur' : 'second facteur'}`, b, 1, 999),
        ])
      : track.points.map(({ at, label }) => lineValueField(`Nombre ${label}`, at))
    return numericQuestionModel(item, true)([...lineFields(track.start, track.end, track.step ?? 1), ...fields], values => {
      const axis = readLineFields(values)
      if (typeof axis === 'string') return axis
      const { start, end, step, targets } = axis
      const factors = trackProducts?.map((_, i): [number, number] => [targets[2 * i]!, targets[2 * i + 1]!])
      const points = track.points.map((point, i) => {
        const operands = factors?.[i]
        const at = !operands ? targets[i]! : trackOperator ? operands[0] / operands[1] : product(operands)
        return { ...point, at }
      })
      if (new Set(points.map(({ at }) => at)).size < points.length ||
          points.some(({ at }) => !Number.isInteger(at) || at < start || at > end || !factors && (at - start) % step !== 0)) {
        return 'Choisissez des bornes compatibles avec le pas et des positions distinctes sur la droite.'
      }
      const nextTrack = { ...track, start, end, step, points, labelEvery: step * 5, labels: integerTrackLabels(start, end, step) }
      return update({ track: nextTrack, trackProducts: factors,
        rows: factors ? calculationPlacementRows(factors, points, trackOperator) : largeNumberPlacementRows(points) })
    })
  }
  if (practice.track && practice.decimalTrackScale) {
    const track = practice.track
    const previousScale = practice.decimalTrackScale
    const scale = LINE_DECIMAL_SCALE
    return numericQuestionModel(item, true)([
      ...lineFields(track.start / previousScale, track.end / previousScale, (track.step ?? 1) / previousScale, scale),
      ...track.points.map(({ at, label }) => lineValueField('Nombre ' + label, at / previousScale, scale)),
    ], values => {
      const axis = readLineFields(values, scale)
      if (typeof axis === 'string') return axis
      const { start, end, step, targets } = axis
      const points = track.points.map((point, index) => ({ ...point, at: targets[index]! }))
      if (new Set(points.map(point => point.at)).size !== points.length ||
          points.some(({ at }) => at <= start || at >= end || (at - start) % step !== 0)) {
        return 'Placez chaque lettre sur une graduation différente de la droite.'
      }
      const labels = integerTrackLabels(start, end, step).map(({ at }) => ({ at, text: fmt(at / scale) }))
      return update({ decimalTrackScale: scale, track: { start, end, step, labelEvery: 5 * step, points, labels },
        rows: largeNumberPlacementRows(points, scale) })
    })
  }
  if (practice.track && (practice.fractionTrack || practice.fractionChoice)) {
    const track = practice.track
    return numericQuestionModel(item, true)([
      control('Min de la droite', track.start / track.labelEvery, 0, 300),
      control('Max de la droite', track.end / track.labelEvery, 1, 300),
      control('Pas (1 / dénominateur)', track.labelEvery, 2, 300),
      ...track.points.map(({ at, label }) => control('Numérateur de ' + label, at, 0, 90_000)),
    ], ([start, end, parts, ...values]) => {
      const axis = fractionChoiceAxis(start!, end!, parts!)
      if (start! >= end! || axis.end - axis.start > 300 ||
          new Set(values).size !== values.length || values.some(at => at < axis.start || at > axis.end)) {
        return 'Choisissez des graduations distinctes sur une droite de 1 à 300 intervalles.'
      }
      const nextTrack = { ...axis, points: track.points.map((point, i) => ({ ...point, at: values[i]! })) }
      return practice.fractionChoice ? fractionChoiceItem(nextTrack, item) : update(fractionTrackPractice(nextTrack))
    })
  }
  const tracks = practice.tracks ?? (practice.track ? [practice.track] : [])
  if (tracks.length) {
    const labels = tracks.flatMap((track, i) => [
      ...lineFields(track.start, track.end, track.step ?? 1).map(field =>
        tracks.length < 2 ? field : { ...field, label: `Droite ${i + 1} · ${field.label}` }),
      ...track.points.map(point => lineValueField(`Droite ${i + 1} · point ${point.label}`, point.at)),
    ])
    return numericQuestionModel(item, true)(labels, numbers => {
      let position = 0
      const updated: PracticeTrack[] = []
      for (const track of tracks) {
        const count = track.points.length + 3
        const axis = readLineFields(numbers.slice(position, position + count))
        position += count
        if (typeof axis === 'string') return axis
        const { start, end, step, targets } = axis
        if (targets.some(at => at < start || at > end)) return 'La droite doit contenir tous les points.'
        const points = track.points.map((point, i) => ({ ...point, at: targets[i]! }))
        updated.push({ ...track, start, end, step, points, labels: track.labels.filter(label => label.at >= start && label.at <= end) })
      }
      return update(practice.tracks ? { tracks: updated } : { track: updated[0] })
    })
  }
}
