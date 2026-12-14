import { jsPDF } from 'jspdf'
import { exercisesFor, formatNumber, fullName, scoreFor, type Candidate, type Results, type Semester, type Test } from './model'
import type { ChartRow, ExerciseRow, PrintOptions } from './Charts'

type Report = {
  data: Results
  test: Test
  semester: Semester
  roster: Candidate[]
  global: ChartRow[]
  term: ChartRow[]
  skills: ExerciseRow[]
  options: PrintOptions
}

export function createResultsPdf({ data, test, semester, roster, global, term, skills, options }: Report) {
  const doc = new jsPDF({ format: 'a4', unit: 'mm' })
  const width = 210
  const margin = 15
  const body = width - 2 * margin
  const bottom = 280
  const violet = '#6431ba'
  const teal = '#147363'
  const ink = '#2a2630'
  let y = 20
  const marks = data.marks[test.id] ?? {}
  const latin = /^[\u0020-\u00ff\u0152\u0153\u2013\u2014\u2018-\u201d\u2022\u2026\u20ac\u202f]*$/u
  const canvas = typeof document === 'undefined' ? null : document.createElement('canvas')
  const context = canvas?.getContext('2d')
  const pixelsPerMillimetre = 96 / 25.4
  const font = (size: number, bold: boolean) => (bold ? 'bold ' : '') + (size * 96 / 72) + 'px Arial, sans-serif'

  function split(value: string, available: number, size: number, bold = false) {
    if (!context || latin.test(value)) {
      doc.setFont('helvetica', bold ? 'bold' : 'normal').setFontSize(size)
      return doc.splitTextToSize(value, available) as string[]
    }
    context.font = font(size, bold)
    const lines: string[] = []
    let line = ''
    for (const character of value) {
      if (line && context.measureText(line + character).width > available * pixelsPerMillimetre) {
        lines.push(line.trimEnd())
        line = character.trimStart()
      } else line += character
    }
    if (line) lines.push(line)
    return lines
  }

  function text(value: string, x: number, at: number, size = 9, bold = false, color = ink) {
    if (canvas && context && !latin.test(value)) {
      const resolution = 2
      context.font = font(size, bold)
      const glyph = context.measureText(value)
      const height = size * 96 / 72 * 1.55
      const ascent = size * 96 / 72 * 1.12
      canvas.width = Math.ceil((glyph.width + 3) * resolution)
      canvas.height = Math.ceil(height * resolution)
      context.scale(resolution, resolution)
      context.font = font(size, bold)
      context.textAlign = 'left'
      context.fillStyle = color
      context.fillText(value, 1, ascent)
      doc.addImage(canvas, 'PNG', x, at - ascent / pixelsPerMillimetre,
        canvas.width / resolution / pixelsPerMillimetre, canvas.height / resolution / pixelsPerMillimetre)
    } else {
      doc.setFont('helvetica', bold ? 'bold' : 'normal').setFontSize(size).setTextColor(color)
        .text(value.replace(/\u202f/g, ' '), x, at)
    }
  }

  function page() {
    doc.addPage()
    text('ClairFLE', margin, 14, 12, true, violet)
    const name = split(test.title, body - 44, 9)
    text(name[0] ?? test.title, margin + 44, 14)
    y = 23
  }

  function room(height: number) {
    if (y + height <= bottom) return false
    page()
    return true
  }

  function section(title: string) {
    room(18)
    y += 3
    text(title, margin, y, 13, true, violet)
    y += 6
  }

  function table(headers: string[], widths: number[], rows: string[][]) {
    function heading() {
      doc.setFillColor('#eee8f8').rect(margin, y, body, 8, 'F')
      let x = margin
      headers.forEach((header, index) => {
        text(header, x + 2, y + 5.2, 8, true)
        x += widths[index]!
      })
      y += 8
    }
    room(17)
    heading()
    for (const [index, row] of rows.entries()) {
      const cells = row.map((cell, column) => split(cell, widths[column]! - 4, 8))
      const height = 3 + Math.max(1, ...cells.map(cell => cell.length)) * 3.5
      if (room(height)) heading()
      if (index % 2 === 0) doc.setFillColor('#f8f6fb').rect(margin, y, body, height, 'F')
      let x = margin
      cells.forEach((cell, column) => {
        cell.forEach((line, at) => text(line, x + 2, y + 4 + at * 3.5, 8))
        x += widths[column]!
      })
      y += height
    }
    y += 5
  }

  function chart(title: string, rows: ChartRow[], color: string, termChart: boolean) {
    if (!rows.length) return
    section(title)
    const axisWidth = body - 1
    for (const row of rows) {
      const nameLines = split(row.label, body - 47, 9, true)
      const offset = Math.max(0, nameLines.length - 1) * 3.8
      if (room(17 + offset)) text(title + ' (suite)', margin, y - 3, 10, true, color)
      nameLines.forEach((line, index) => text(line, margin, y + 3.5 + index * 3.8, 9, true))
      text(row.mean === null ? 'Sans résultat complet' : formatNumber(row.mean) + ' %', width - margin - 40, y + 3.5, 8)
      doc.setFillColor('#ede9f2').roundedRect(margin, y + 6 + offset, axisWidth, 3.5, 1, 1, 'F')
      if (row.mean !== null && row.mean > 0) doc.setFillColor(color).rect(margin, y + 6 + offset, axisWidth * row.mean / 100, 3.5, 'F')
      const marker = margin + axisWidth * test.threshold / 100
      doc.setDrawColor('#514a5c').line(marker, y + 5 + offset, marker, y + 10.5 + offset)
      text(row.entered + '/' + row.candidates + ' saisies complètes' + (termChart && row.entered > 0 ? ' · ' + row.acquired + '/' + row.entered + ' acquis' : ''),
        margin, y + 13 + offset, 8)
      y += 16 + offset
    }
    y += 3
  }

  text('ClairFLE', margin, y, 16, true, violet)
  y += 12
  text('Résultats ' + test.kind, margin, y, 24, true)
  y += 8
  const title = split(test.title, body, 12, true)
  title.forEach(line => { text(line, margin, y, 12, true); y += 5 })
  text('Année ' + data.year + (test.date ? ' · Test du ' + test.date.split('-').reverse().join('.') : ''), margin, y + 2)
  y += 8
  text('Seuil d’acquisition · ' + formatNumber(test.threshold) + ' %', margin, y)
  y += 8

  const termExercises = exercisesFor(test, semester)
  if (options.charts) {
    chart('Résultat global du test', global, violet, false)
    if (termExercises.length) {
      chart('Résultat du semestre ' + semester, term, teal, true)
      if (skills.length && roster.length) {
        section('Acquisition par exercice · semestre ' + semester)
        table(['Exercice', 'Acquis', 'Non acquis', 'Sans pointage'], [99, 22, 27, 32], skills.map(row => [
          row.label, String(row.acquired), String(row.entered - row.acquired), String(row.total - row.entered),
        ]))
      }
    }
  }

  function totalFor(person: Candidate, termOnly = false) {
    const score = scoreFor(termOnly ? termExercises : test.exercises, marks[person.id])
    if (!score.entered) return '—'
    return formatNumber(score.earned) + ' / ' + formatNumber(score.max) + (score.percentage === null ? ' · en cours' : '')
  }

  if (options.totals && roster.length) {
    section('Points et notes')
    table(['Candidat', 'Classe', 'Niveau', 'Total global', 'Semestre ' + semester, 'Note'], [57, 23, 17, 32, 32, 19],
      roster.map(person => [fullName(person), person.className, person.level, totalFor(person), totalFor(person, true), marks[person.id]?.grade || '—']))
  }

  if (options.points && roster.length) {
    section('Barème des exercices')
    table(['N°', 'Exercice', 'Maximum', 'Semestre'], [14, 106, 28, 32], test.exercises.map((item, index) => [
      String(index + 1), item.label, formatNumber(item.max) + ' pt', item.semester ? String(item.semester) : 'À classer',
    ]))
    for (let offset = 0; offset < test.exercises.length; offset += 7) {
      const items = test.exercises.slice(offset, offset + 7)
      section('Points par exercice · ' + (offset + 1) + ' à ' + (offset + items.length))
      table(['Candidat', 'Classe', 'Niveau', ...items.map((_, n) => 'Ex. ' + (offset + n + 1))],
        [50, 24, 17, ...items.map(() => 89 / items.length)], roster.map(person => [
          fullName(person), person.className, person.level,
          ...items.map(item => {
            const point = marks[person.id]?.points[item.id]
            return point === undefined ? '—' : formatNumber(point)
          }),
        ]))
    }
  }

  const pages = doc.getNumberOfPages()
  for (let n = 1; n <= pages; n++) {
    doc.setPage(n)
    doc.setDrawColor('#ded6e9').line(margin, 284, width - margin, 284)
    text('ClairFLE  ·  Résultats ' + test.kind, margin, 289, 8)
    text(n + ' / ' + pages, width - margin - 12, 289, 8)
  }
  return doc
}

export async function downloadResults(report: Report) {
  const name = report.test.title.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').slice(0, 80)
  createResultsPdf(report).save('resultats-' + (name || report.test.kind.toLowerCase()) + '.pdf')
}
