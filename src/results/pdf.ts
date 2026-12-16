import { jsPDF } from 'jspdf'
import { competenceScores, exerciseCompetence, exercisesFor, exercisesInDisplayOrder, formatNumber, fullName, gradeFor,
  scoreFor, TCF_COMPETENCES, TCF_COMPETENCE_DETAILS, type Candidate, type Results, type Semester, type Test } from './model'
import type { ChartRow, ExerciseRow, PrintOptions } from './Charts'
import { compareCompetences, groupProgress, progressFor } from './progress'

type Report = {
  data: Results
  test: Test
  semester: Semester
  roster: Candidate[]
  global: ChartRow[]
  term: ChartRow[]
  competences?: ReturnType<typeof competenceScores>
  skills: ExerciseRow[]
  options: PrintOptions
  referenceIds?: string[]
  progressTests?: Test[]
}

export function createResultsPdf({ data, test, semester, roster, global, term, competences, skills, options, referenceIds = [], progressTests }: Report) {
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
  const references = new Set(referenceIds)
  const format = options.format ?? 'synthesis'
  const synthesis = format !== 'individual'
  const progression = progressTests && progressTests.length > 1 ? progressTests : null
  const isTcf = test.kind === 'TCF'
  const exercises = exercisesInDisplayOrder(test)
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

  function page(first = false) {
    if (!first) doc.addPage()
    text('ClairFLE', margin, 14, 12, true, violet)
    const label = progression ? `Progression ${test.kind} · ${data.year}` : `${test.title} · ${data.year}`
    const name = split(label, body - 44, 9)
    text(name[0] ?? label, margin + 44, 14)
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
    y += 5
  }

  function table(headers: string[], widths: number[], rows: string[][]) {
    function heading() {
      doc.setFillColor('#eee8f8').rect(margin, y, body, 6, 'F')
      let x = margin
      headers.forEach((header, index) => {
        text(header, x + 2, y + 4.2, 8, true)
        x += widths[index]!
      })
      y += 6
    }
    room(17)
    heading()
    for (const [index, row] of rows.entries()) {
      const cells = row.map((cell, column) => split(cell, widths[column]! - 4, 8))
      const height = 2.1 + Math.max(1, ...cells.map(cell => cell.length)) * 3.4
      if (room(height)) heading()
      if (index % 2 === 0) doc.setFillColor('#f8f6fb').rect(margin, y, body, height, 'F')
      let x = margin
      cells.forEach((cell, column) => {
        cell.forEach((line, at) => text(line, x + 2, y + 3.8 + at * 3.4, 8))
        x += widths[column]!
      })
      y += height
    }
    y += 3
  }

  const percent = (value: number | null) => value === null ? '—' : formatNumber(value) + ' %'
  const variation = (value: number | null) => value === null ? '—' : value === 0 ? 'Stable' : `${value > 0 ? '+' : ''}${formatNumber(value)} pts de %`
  const dateLabel = (entry: Test) => entry.date ? entry.date.split('-').reverse().join('.') : 'Sans date'
  function bar(value: number | null, x: number, at: number, available: number, color: string, threshold?: number) {
    doc.setFillColor('#ede9f2').roundedRect(x, at, available, 2.1, .8, .8, 'F')
    if (value !== null && value > 0) doc.setFillColor(color).rect(x, at, available * Math.min(value / 100, 1), 2.1, 'F')
    if (threshold !== undefined) {
      const mark = x + available * threshold / 100
      doc.setDrawColor('#584c65').line(mark, at - .65, mark, at + 2.75)
    }
  }

  function compactChart(title: string, rows: { label: string; rate: number | null; extra: string; second?: number | null; color?: string }[], secondLabel?: string) {
    if (rows.length === 0) return
    section(title)
    if (secondLabel) {
      text('Global', margin + 73, y, 8, true)
      text(secondLabel, margin + 126, y, 8, true)
      y += 4
    }
    for (const [index, row] of rows.entries()) {
      const lines = split(row.label, 68, 8, true)
      const height = Math.max(7.4, 3.3 * lines.length + 1.5)
      if (room(height)) text(title + ' (suite)', margin, y - 3, 10, true, violet)
      if (index % 2 === 0) doc.setFillColor('#f8f6fb').rect(margin, y, body, height, 'F')
      lines.forEach((line, lineIndex) => text(line, margin + 2, y + 3.6 + lineIndex * 3.3, 8, true))
      bar(row.rate, margin + 73, y + 2.5, secondLabel ? 30 : 57, row.color ?? violet, progression ? undefined : test.threshold)
      text(percent(row.rate), margin + (secondLabel ? 106 : 134), y + 4.1, 8)
      if (secondLabel) {
        bar(row.second ?? null, margin + 126, y + 2.5, 23, teal, test.threshold)
        text(percent(row.second ?? null), margin + 151, y + 4.1, 8)
      } else text(row.extra, margin + 153, y + 4.1, 8)
      y += height
    }
    y += 3
  }

  function compactDetails(title: string, entries: { label: string; value: string; color?: string }[]) {
    if (!entries.length) return
    section(title)
    const column = (body - 6) / 2
    for (let index = 0; index < entries.length; index += 2) {
      const pair = entries.slice(index, index + 2).map(entry => ({ ...entry, lines: split(entry.label, column - 4, 8, true) }))
      const height = 5.5 + Math.max(...pair.map(entry => entry.lines.length)) * 3.2
      if (room(height)) text(title + ' (suite)', margin, y - 3, 10, true, violet)
      pair.forEach((entry, i) => {
        const x = margin + i * (column + 6)
        doc.setFillColor('#f8f6fb').rect(x, y, column, height - 1, 'F')
        entry.lines.forEach((line, n) => text(line, x + 2, y + 3.5 + n * 3.2, 8, true))
        text(entry.value, x + 2, y + height - 2.3, 8, false, entry.color)
      })
      y += height
    }
  }

  page(true)
  const termExercises = isTcf ? [] : exercisesFor(test, semester)
  function totalFor(person: Candidate, exercises = test.exercises) {
    const score = scoreFor(exercises, marks[person.id])
    if (!score.entered) return '—'
    return formatNumber(score.earned) + ' / ' + formatNumber(score.max) + (score.percentage === null ? ' · en cours' : '')
  }

  function reportTitle(label: string, context: string) {
    for (const line of split(label, body, 16, true)) {
      text(line, margin, y + 4, 16, true, violet)
      y += 6
    }
    text(context, margin, y + 5, 9)
    y += 10
  }

  function progressSkills(selection: Candidate[], previous: Test, latest: Test) {
    const compared = compareCompetences(data, selection, previous, latest)
    if (!compared.length) return
    section('Compétences communes aux deux dernières sessions')
    table(['Compétence', 'Avant', 'Après', 'Écart', 'Élèves'], [77, 22, 22, 40, 19], compared.map(skill => [
      skill.label, percent(skill.before), percent(skill.after), variation(skill.change), String(skill.count),
    ]))
  }

  if (synthesis && progression) {
    const summary = groupProgress(data, roster, progression)
    reportTitle('Progression ' + test.kind, `${roster.length} élèves · ${progression.length} sessions · ${data.year}`)
    compactChart(`Résultats par session · ${summary.complete} parcours complets`, progression.map((entry, index) => ({
      label: `${entry.title} · ${dateLabel(entry)}`, rate: summary.averages[index], extra: '',
    })))
    section('Changement au dernier test')
    table(['En hausse', 'Stables', 'En baisse', 'Sans comparaison', 'Écart moyen'], [29, 26, 29, 45, 51], [[
      String(summary.up), String(summary.stable), String(summary.down), String(summary.missing), variation(summary.lastChange),
    ]])
    progressSkills(roster, progression.at(-2)!, progression.at(-1)!)
    for (let offset = 0; offset < progression.length; offset += 5) {
      const entries = progression.slice(offset, offset + 5)
      section('Progression par élève · sessions ' + (offset + 1) + ' à ' + (offset + entries.length))
      table(['Élève · classe', ...entries.map((_, index) => 'Session ' + (offset + index + 1))],
        [50, ...entries.map(() => 130 / entries.length)], summary.rows.map(({ person, scores }) => [
          `${fullName(person)} · ${person.className}`,
          ...scores.slice(offset, offset + entries.length).map(score => score.percentage === null ? 'Sans résultat' :
            `${percent(score.percentage)}${score.change === null ? '' : '\n' + variation(score.change)}`),
        ]))
      for (const [index, entry] of entries.entries()) {
        const legend = split(`${offset + index + 1}. ${entry.title} · ${dateLabel(entry)}`, body, 8)
        for (const line of legend) { room(4); text(line, margin + 2, y + 2, 8); y += 4 }
      }
    }
  }

  if (synthesis && !progression) reportTitle('Résultats ' + test.kind, `${dateLabel(test)} · Seuil d’acquisition ${formatNumber(test.threshold)} %`)

  if (synthesis && !progression && options.charts) {
    compactChart('Résultats par groupe', global.map(row => ({
      label: `${row.label}${references.has(row.id) ? ' · Repère' : ''} · ${row.entered}/${row.candidates}`,
      rate: row.mean, second: term.find(entry => entry.id === row.id)?.mean, extra: '',
    })), termExercises.length ? `Semestre ${semester}` : undefined)
    if (isTcf) for (const { competence, rows } of competences ?? competenceScores(
      [{ id: 'selection', label: 'Sélection', candidates: roster }], test, marks,
    )) {
      const { label, color } = TCF_COMPETENCE_DETAILS[competence]
      compactChart(label, rows.map(row => ({
        label: `${row.label}${references.has(row.id) ? ' · Repère' : ''}`, rate: row.mean, color, extra: `${row.entered}/${row.candidates}`,
      })))
    }
    if (!isTcf && skills.length && roster.length && !options.points) {
      section(`Acquisition des compétences · semestre ${semester}`)
      table(['Exercice', 'Acquis', 'À travailler', 'Sans points'], [99, 22, 27, 32], skills.map(row => [
        row.label, String(row.acquired), String(row.entered - row.acquired), String(row.total - row.entered),
      ]))
    }
  }

  if (synthesis && !progression && options.totals && roster.length) {
    section('Points et notes')
    if (isTcf) table(['Candidat', 'Classe', 'Total', ...TCF_COMPETENCES, 'Note / 6'], [46, 21, 21, 19, 19, 19, 19, 16],
      roster.map(person => [fullName(person), person.className, totalFor(person),
        ...TCF_COMPETENCES.map(competence => totalFor(person, exercisesFor(test, competence))),
        gradeFor(scoreFor(test.exercises, marks[person.id])) || '—']))
    else table(['Candidat', 'Classe', 'Niveau', 'Total global', 'Semestre ' + semester, 'Note / 6'], [57, 23, 17, 32, 32, 19],
      roster.map(person => [fullName(person), person.className, person.level, totalFor(person), totalFor(person, termExercises), gradeFor(scoreFor(test.exercises, marks[person.id])) || '—']))
  }

  if (synthesis && !progression && options.points && roster.length) {
    section('Barème des exercices')
    table(['N°', 'Exercice', 'Max.', isTcf ? 'Comp.' : 'Sem.', 'Acquisition'], [12, 91, 19, 19, 39], exercises.map((item, index) => {
      const stats = skills.find(row => row.id === item.id)
      return [String(index + 1), item.label, formatNumber(item.max), (isTcf ? exerciseCompetence(item) : item.semester)?.toString() ?? '—',
        stats ? `${stats.acquired}/${stats.entered} acquis · ${stats.total - stats.entered} sans points` : '—']
    }))
    for (let offset = 0; offset < exercises.length; offset += 10) {
      const items = exercises.slice(offset, offset + 10)
      section('Points par exercice · ' + (offset + 1) + ' à ' + (offset + items.length))
      table(['Candidat · classe', ...items.map((_, n) => String(offset + n + 1))],
        [54, ...items.map(() => 126 / items.length)], roster.map(person => [
          `${fullName(person)} · ${person.className}`,
          ...items.map(item => {
            const point = marks[person.id]?.points[item.id]
            return point === undefined ? '—' : formatNumber(point)
          }),
        ]))
    }
  }

  if (format !== 'synthesis') {
    for (const [index, person] of roster.entries()) {
      if (synthesis || index > 0) page()
      section('Fiche individuelle')
      reportTitle(fullName(person), `Classe ${person.className} · Niveau ${person.level}`)
      const mark = marks[person.id]

      if (progression) {
        const scores = progressFor(data, person, progression)
        compactChart('Évolution du résultat', progression.map((entry, i) => ({ label: `${entry.title} · ${dateLabel(entry)}`,
          rate: scores[i].percentage, extra: scores[i].change === null ? '' : variation(scores[i].change),
        })))
        table(['Session', 'Points', 'Résultat', 'Note / 6', 'Écart'], [81, 24, 23, 19, 33], progression.map((entry, i) => {
          const result = scores[i]
          return [`${entry.title} · ${dateLabel(entry)}`, result.entered ? `${formatNumber(result.earned)}/${formatNumber(result.max)}` : '—',
            percent(result.percentage), result.grade || '—', variation(result.change)]
        }))
        progressSkills([person], progression.at(-2)!, progression.at(-1)!)
        continue
      }

      if (options.totals) {
        if (isTcf) table(['Total global', ...TCF_COMPETENCES, 'Note / 6'], [34, 29, 29, 29, 29, 30], [[
          totalFor(person), ...TCF_COMPETENCES.map(competence => totalFor(person, exercisesFor(test, competence))),
          gradeFor(scoreFor(test.exercises, mark)) || '—',
        ]])
        else table(['Total global', 'Semestre 1', 'Semestre 2', 'Note / 6'], [46, 46, 46, 42], [[
          totalFor(person), totalFor(person, exercisesFor(test, 1)), totalFor(person, exercisesFor(test, 2)), gradeFor(scoreFor(test.exercises, mark)) || '—',
        ]])
      }

      if (options.charts) {
        const periods = isTcf ? ['global', ...TCF_COMPETENCES] as const : ['global', 1, 2] as const
        const overview = periods.flatMap(period => {
          const score = scoreFor(exercisesFor(test, period), mark)
          const skill = period !== 'global' && typeof period !== 'number' ? TCF_COMPETENCE_DETAILS[period] : undefined
          return score.max || skill ? [{ label: skill?.label ?? (period === 'global' ? 'Résultat global' : `Semestre ${period}`),
            rate: score.percentage, color: skill?.color, extra: score.max ? `${score.entered}/${score.total} saisis` : '—' }] : []
        })
        const benchmarks = global.filter(row => references.has(row.id) && row.id !== `candidat:${person.id}`)
        compactChart(`Résultats · seuil ${formatNumber(test.threshold)} %`, overview)
        if (benchmarks.length) compactChart('Repères de comparaison', benchmarks.map(row => ({
          label: row.label, rate: row.mean, second: term.find(entry => entry.id === row.id)?.mean, extra: '',
        })), termExercises.length ? `Semestre ${semester}` : undefined)
      }

      if (options.points) {
        compactDetails('Points par exercice', exercises.map(item => {
          const value = mark?.points[item.id]
          const achieved = value !== undefined && value / item.max * 100 + 1e-9 >= test.threshold
          const status = value === undefined ? 'Sans points' : achieved ? 'Acquis' : 'À travailler'
          const classification = isTcf ? exerciseCompetence(item) : item.semester ? 'S' + item.semester : undefined
          return { label: item.label, value: `${value === undefined ? '—' : formatNumber(value)}/${formatNumber(item.max)} pt · ${status}${classification ? ` · ${classification}` : ''}`,
            color: value === undefined ? ink : achieved ? teal : '#993635' }
        }))
      }
    }
  }

  const pages = doc.getNumberOfPages()
  for (let n = 1; n <= pages; n++) {
    doc.setPage(n)
    doc.setDrawColor('#ded6e9').line(margin, 284, width - margin, 284)
    text('ClairFLE  ·  ' + (progression ? 'Progression ' : 'Résultats ') + test.kind, margin, 289, 8)
    text(n + ' / ' + pages, width - margin - 12, 289, 8)
  }
  return doc
}

export async function downloadResults(report: Report) {
  const name = report.test.title.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').slice(0, 80)
  createResultsPdf(report).save(report.progressTests ? `progression-${report.test.kind}.pdf` : 'resultats-' + (name || report.test.kind.toLowerCase()) + '.pdf')
}
