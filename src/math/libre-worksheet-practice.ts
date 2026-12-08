import { fmt } from './column-arith'
import { control, numericQuestionModel } from './libre-question-values'
import type { MathItem } from './types'
import type { PracticeTrack, WorksheetPractice } from './worksheet-practice'

const product = (numbers: number[]) => numbers.reduce((total, n) => total * n, 1)

export function withWorksheetPractice(item: MathItem, worksheetPractice: WorksheetPractice): MathItem {
  return { ...item, worksheetPractice, answer: worksheetPractice.rows?.map(row => row.answer).join(' · ') ||
    worksheetPractice.pyramid?.values.flat().join(' · ') || worksheetPractice.priority?.values.map(value =>
      fmt(worksheetPractice.priority!.decimals ? value / 100 : value)).join(' · ') ||
    (worksheetPractice.track ? worksheetPractice.track.points.map(point => `${point.label} = ${point.at}`).join(' · ') : item.answer) }
}

export function worksheetPracticeValueEditor(item: MathItem, type: string) {
  const practice = item.worksheetPractice
  if (!practice) return undefined
  const model = numericQuestionModel(item)
  const update = (changes: Partial<WorksheetPractice>) => withWorksheetPractice(item, { ...practice, ...changes })
  if (practice.arithmeticGrid) {
    const old = practice.arithmeticGrid
    const cols = old.columnTotals.length
    return model(old.values.flatMap((row, y) => row.map((value, x) => control(`Ligne ${y + 1} · colonne ${x + 1}`, value, 1, 999))), numbers => {
      const values = old.values.map((_, i) => numbers.slice(i * cols, (i + 1) * cols))
      const columnTotals = old.columnTotals.map((_, i) => product(values.map(row => row[i]!)))
      const rows = [{ question: `Utilise une fois chacun de ces nombres.   ${numbers.toSorted((a, b) => a - b).join(' · ')}`,
        answer: values.map(line => line.join(' × ')).join(' et ') }]
      return update({ rows, arithmeticGrid: { values, rowTotals: values.map(product), columnTotals } })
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
    return model([3, 4, 8, 9].map((i, index) => control(`Nombre de départ ${index + 1}`, priority.values[i]! / scale, 0, 999, !priority.decimals)), entries => {
      const [a, b, c, d] = entries.map(value => Math.round(value * scale)) as [number, number, number, number]
      const top = a + b, left = a + c, right = b + d, bottom = c + d
      return update({ priority: { ...priority, values: [top + left, top, top + right, a, b, left, a + b + c + d,
        right, c, d, left + bottom, bottom, right + bottom] } })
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
