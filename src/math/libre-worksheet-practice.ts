import { fmt } from './column-arith'
import { control, numericQuestionModel } from './libre-question-values'
import type { MathItem } from './types'
import { fractionStripPractice, fractionChoiceAxis, fractionChoiceItem, fractionTrackPractice, calculationPlacementRows, completePriorityGrid, crossedNumberAnswer, crossedNumberGrid, integerTrackLabels, isIntegerTrackPractice, largeNumberPlacementRows, type PracticeTrack, type WorksheetPractice } from './worksheet-practice'

const product = (numbers: number[]) => numbers.reduce((total, n) => total * n, 1)

export function withWorksheetPractice(item: MathItem, worksheetPractice: WorksheetPractice): MathItem {
  return { ...item, worksheetPractice, answer: worksheetPractice.rows?.map(row => row.answer).join(' · ') ||
    (worksheetPractice.arithmeticGrid && crossedNumberAnswer(worksheetPractice.arithmeticGrid)) ||
    worksheetPractice.pyramid?.values.flat().join(' · ') || worksheetPractice.priority?.values.map(value =>
      fmt(worksheetPractice.priority!.decimals ? value / 100 : value)).join(' · ') ||
    (worksheetPractice.track ? worksheetPractice.track.points.map(point => `${point.label} = ${point.at}`).join(' · ') : item.answer) }
}

export function worksheetPracticeValueEditor(item: MathItem, type: string) {
  const practice = item.worksheetPractice
  if (!practice) return undefined
  const model = numericQuestionModel(item)
  const update = (changes: Partial<WorksheetPractice>) => withWorksheetPractice(item, { ...practice, ...changes })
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
    const step = track.step ?? 1
    const fields = trackProducts
      ? trackProducts.flatMap(([a, b], i) => [
          control(`${track.points[i]!.label} · ${trackOperator ? 'dividende' : 'premier facteur'}`, a, trackOperator ? 0 : 1, trackOperator ? Number.MAX_SAFE_INTEGER : 999),
          control(`${track.points[i]!.label} · ${trackOperator ? 'diviseur' : 'second facteur'}`, b, 1, 999),
        ])
      : track.points.map(({ at, label }) => control(`Point ${label}`, at, 0, Number.MAX_SAFE_INTEGER))
    return model([control('Début de la droite', track.start, 0, Number.MAX_SAFE_INTEGER),
      control('Fin de la droite', track.end, 0, Number.MAX_SAFE_INTEGER), ...fields], ([start, end, ...values]) => {
      const factors = trackProducts?.map((_, i): [number, number] => [values[2 * i]!, values[2 * i + 1]!])
      const points = track.points.map((point, i) => {
        const operands = factors?.[i]
        const at = !operands ? values[i]! : trackOperator ? operands[0] / operands[1] : product(operands)
        return { ...point, at }
      })
      const span = end! - start!
      if (span <= 0 || span % step !== 0 || span / step > 300 ||
          new Set(points.map(({ at }) => at)).size < points.length ||
          points.some(({ at }) => !Number.isInteger(at) || at < start! || at > end! || !factors && (at - start!) % step !== 0)) {
        return 'Choisissez des bornes compatibles avec le pas et des positions distinctes sur la droite.'
      }
      const nextTrack = { ...track, start: start!, end: end!, points, labels: integerTrackLabels(start!, end!, step) }
      return update({ track: nextTrack, trackProducts: factors,
        rows: factors ? calculationPlacementRows(factors, points, trackOperator) : largeNumberPlacementRows(points) })
    })
  }
  if (practice.track && practice.decimalTrackScale) {
    const track = practice.track
    const scale = practice.decimalTrackScale
    return model([control('Début de la droite', track.start / scale, 0, 9999, false),
      control('Pas', (track.step ?? 1) / scale, 1 / scale, 100, false),
      ...track.points.map(({ at, label }) => control('Point ' + label, at / scale, 0, 9999, false))],
    (values, position) => {
      const scaled = values.map(value => Math.round(value * scale))
      if (scaled.some((value, index) => value / scale !== values[index])) return 'Respectez la précision de la graduation.'
      const [start, step, ...positions] = scaled
      const previousStep = track.step ?? 1
      const end = start! + (track.end - track.start) / previousStep * step!
      const points = track.points.map((point, index) => ({
        ...point, at: position < 2 ? start! + (point.at - track.start) / previousStep * step! : positions[index]!,
      }))
      if (new Set(points.map(point => point.at)).size !== points.length ||
          points.some(({ at }) => at <= start! || at >= end || (at - start!) % step! !== 0)) {
        return 'Placez chaque lettre sur une graduation différente de la droite.'
      }
      const labels = integerTrackLabels(start!, end, step!).map(({ at }) => ({ at, text: fmt(at / scale) }))
      return update({ track: { start: start!, end, step, labelEvery: 5 * step!, points, labels },
        rows: largeNumberPlacementRows(points, scale) })
    })
  }
  if (practice.fractionTrack && practice.track) {
    const track = practice.track
    return model(track.points.map(point => control('Point ' + point.label + ' · numérateur', point.at, track.start, track.end)), values => {
      if (new Set(values).size !== values.length) return 'Choisissez une graduation différente par lettre.'
      return update(fractionTrackPractice({ ...track, points: track.points.map((point, index) => ({ ...point, at: values[index]! })) }))
    })
  }
  if (practice.fractionChoice && practice.track) {
    const track = practice.track
    const point = track.points[0]!
    return model([
      control('Début de la droite', track.start / track.labelEvery, 0, 4),
      control('Fin de la droite', track.end / track.labelEvery, 1, 5),
      control('Dénominateur', track.labelEvery, 2, 12),
      control('Numérateur de ' + point.label, point.at, 1, 60),
    ], ([start, end, parts, at]) => {
      if (start! >= end! || at! < start! * parts! || at! > end! * parts!) return 'Choisissez des bornes qui contiennent la fraction.'
      return fractionChoiceItem({ ...fractionChoiceAxis(start!, end!, parts!), points: [{ ...point, at: at! }] }, item)
    })
  }
  const tracks = practice.tracks ?? (practice.track ? [practice.track] : [])
  if (tracks.length) {
    const labels = tracks.flatMap((track, i) => [control(`Droite ${i + 1} · début`, track.start, -999_999, 999_999, false),
      control(`Droite ${i + 1} · fin`, track.end, -999_999, 999_999, false),
      ...track.points.map(point => control(`Droite ${i + 1} · point ${point.label}`, point.at, -999_999, 999_999, false))])
    return model(labels, numbers => {
      let position = 0
      const updated: PracticeTrack[] = []
      for (const track of tracks) {
        const start = numbers[position++]!
        const end = numbers[position++]!
        const points = track.points.map(point => ({ ...point, at: numbers[position++]! }))
        if (end <= start || (end - start) / (track.step ?? 1) > 300 || points.some(point => point.at < start || point.at > end)) {
          return 'Choisissez une droite contenant tous les points, avec au plus 300 graduations.'
        }
        updated.push({ ...track, start, end, points, labels: track.labels.filter(label => label.at >= start && label.at <= end) })
      }
      return update(practice.tracks ? { tracks: updated } : { track: updated[0] })
    })
  }
}
