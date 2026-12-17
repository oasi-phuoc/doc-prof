import { jsPDF } from 'jspdf'
import { pdfText } from './pdfText'
import { rosterLabel } from './selection'
import { competenceScores, exerciseCompetence, exerciseScores, exercisesFor, exercisesInDisplayOrder, formatNumber, fullName, gradeFor,
  scoreFor, TCF_COMPETENCES, TCF_COMPETENCE_DETAILS, type Candidate, type Period, type Results, type Semester, type Test } from './model'
import type { ChartRow, ExerciseRow, PrintOptions } from './Charts'
import { compareCompetences, groupProgress, learningSeries, percent, progressionSeries, scaleMaximum,
  type Observation, type Series } from './progress'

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
  progressFixed?: boolean
  progressDetail?: Test
  progressIndicator?: string
  detailPeriod?: Period
}

export function createResultsPdf({ data, test, semester, roster, global, term, competences, skills, options, referenceIds = [],
  progressTests, progressFixed = false, progressDetail, progressIndicator, detailPeriod = 'global' }: Report) {
  const doc = new jsPDF({ format: 'a4', unit: 'mm' })
  const width = 210
  const margin = 15
  const body = width - 2 * margin
  const bottom = 280
  const violet = '#6431ba'
  const teal = '#147363'
  const ink = '#2a2630'
  let y = 20
  let continuation = ''
  const marks = data.marks[test.id] ?? {}
  const references = new Set(referenceIds)
  const format = options.format ?? 'synthesis'
  const synthesis = format !== 'individual'
  const progression = progressTests && progressTests.length > 1 ? progressTests : null
  if (progression?.some(item => item.kind !== test.kind)) throw Error('Choisissez des tests de la même famille.')
  const isTcf = test.kind === 'TCF'
  const exercises = exercisesInDisplayOrder(test)
  const { split, text } = pdfText(doc, ink)

  function page(first = false) {
    if (!first) doc.addPage()
    text('ClairFLE', margin, 14, 12, true, violet)
    const label = progression ? `Progression ${test.kind} · ${data.year}` : `${test.title} · ${data.year}`
    const name = split(label, body - 44, 9)
    text(name[0] ?? label, margin + 44, 14)
    y = 23
    if (continuation) {
      for (const line of split(continuation, body, 10, true)) {
        text(line, margin, y, 10, true)
        y += 4.5
      }
      y += 3
    }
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

  const variation = (value: number | null) => value === null ? '—' : value === 0 ? 'Stable' : `${value > 0 ? '+' : ''}${formatNumber(value)} pts`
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

  function compactDetails(title: string, entries: { label: string; value: string; color?: string; rate?: number }[]) {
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
        if (entry.rate !== undefined) bar(entry.rate, x + column - 25, y + height - 4.5, 22, violet, test.threshold)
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
    for (const line of split(context, body, 9)) {
      text(line, margin, y + 5, 9)
      y += 4
    }
    y += 6
  }

  function progressSkills(selection: Candidate[], previous: Test, latest: Test) {
    const compared = compareCompetences(data, selection, previous, latest)
    if (!compared.length) return
    room(33)
    section('Compétences communes aux deux dernières sessions')
    table(['Compétence', 'Avant', 'Après', 'Écart', 'Élèves'], [77, 22, 22, 40, 19], compared.map(skill => [
      skill.label, percent(skill.before), percent(skill.after), variation(skill.change), String(skill.count),
    ]))
  }

  function plot(sessions: Test[], points: Observation[]) {
    const maximum = scaleMaximum(points)
    for (let start = 0; start < sessions.length; start += 8) {
      const slice = points.slice(start, start + 8)
      room(55)
      const left = margin + 17
      const dx = (body - 17) / slice.length
      const xAt = (i: number) => left + dx * (i + .5)
      const yAt = (mean: number) => y + 37 - 30 * mean / maximum
      for (const n of [0, 1, 2, 3, 4]) {
        const level = n * maximum / 4
        text(percent(level), margin, yAt(level) + 1, 7)
        doc.setLineWidth(.2).setDrawColor('#ded6e9').line(left, yAt(level), width - margin, yAt(level))
      }
      slice.forEach(({ mean }, i) => {
        const previous = slice[i - 1]?.mean
        if (mean === null || previous == null) return
        doc.setDrawColor(violet).setLineWidth(.65).line(xAt(i - 1), yAt(previous), xAt(i), yAt(mean))
      })
      doc.setLineWidth(.2)
      slice.forEach(({ mean, count }, i) => {
        const x = xAt(i)
        const at = mean === null ? y + 22 : yAt(mean)
        if (mean !== null) doc.setFillColor(violet).circle(x, at, 1.15, 'F')
        const value = percent(mean)
        doc.setFont('helvetica', 'bold').setFontSize(8)
        const w = doc.getTextWidth(value)
        doc.setFillColor('#ffffff').rect(x - w / 2 - .5, at - 5.2, w + 1, 3.5, 'F')
        text(value, x - w / 2, at - 2.5, 8, true, violet)
        text('Test ' + (start + i + 1), x - 5, y + 42, 8, true)
        text(dateLabel(sessions[start + i]), x - 7, y + 46, 7)
        text('n = ' + count, x - 4, y + 50, 7)
      })
      y += 54
    }
  }

  function matrix(title: string, rows: Series[], sessions: Test[], group: boolean) {
    if (!rows.length) return
    for (let start = 0; start < sessions.length; start += 5) {
      const entries = sessions.slice(start, start + 5)
      const cell = 118 / entries.length
      function header() {
        section(title)
        entries.forEach((_, index) => text('Test ' + (index + start + 1), margin + 63 + index * cell, y, 8, true))
        y += 2
      }
      room(29)
      header()
      for (const row of rows) {
        const lines = split(row.label, 59, 8, true)
        const height = Math.max(11, lines.length * 3.4 + 3)
        if (room(height)) header()
        lines.forEach((line, n) => text(line, margin + 1, y + 4 + n * 3.4, 8, true))
        entries.forEach((_, index) => {
          const { mean, count } = row.points[start + index]
          const x = margin + 63 + index * cell
          text(percent(mean), x, y + 3.5, 7.5, true)
          if (group && count) text('(' + count + ')', x + 12, y + 3.5, 7)
          if (mean !== null) bar(mean, x, y + 5, cell - 4, teal)
        })
        y += height
      }
    }
  }

  function exerciseChart(entry: Test, people: Candidate[], period: Period = 'global') {
    const stats = exerciseScores({ ...entry, exercises: exercisesInDisplayOrder(entry) }, period, data.marks[entry.id] ?? {}, people)
    if (!stats.length || !people.length) return
    const single = people.length === 1
    const label = split(entry.title + ' · ' + dateLabel(entry) + ' · Seuil ' + percent(entry.threshold), body, 8)
    function header() {
      section('Réussite par exercice')
      for (const line of label) { text(line, margin, y, 8); y += 4 }
      text('Exercice', margin, y, 8, true)
      text('Points obtenus (%)', margin + 74, y, 8, true)
      text(single ? 'Points' : 'Seuil atteint', margin + 128, y, 8, true)
      text(single ? 'Bilan' : 'Élèves évalués', margin + 155, y, 8, true)
      y += 2
    }
    room(38)
    header()
    for (const row of stats) {
      const lines = split(row.label, 70, 8, true)
      const height = Math.max(7.4, 3.4 * lines.length + 2)
      if (room(height)) header()
      lines.forEach((line, i) => text(line, margin, y + 4 + i * 3.4, 8, true))
      const rate = row.mean === null ? null : row.mean / row.max * 100
      if (rate !== null) bar(rate, margin + 74, y + 2, 33, violet, entry.threshold)
      text(percent(rate), margin + 109, y + 4, 8)
      text(!row.entered ? '—' : single ? formatNumber(row.mean!) + ' / ' + formatNumber(row.max)
        : percent(row.acquired / row.entered * 100), margin + 128, y + 4, 8)
      text(single ? !row.entered ? 'Non saisi' : row.acquired ? 'Acquis' : 'À travailler'
        : row.entered + ' / ' + row.total, margin + 155, y + 4, 8)
      y += height
    }
  }

  function progressCharts(summary: ReturnType<typeof groupProgress>, selection: Candidate[], sessions: Test[], fixed: boolean) {
    const { points, classes, cohort, endpoints } = progressionSeries(summary, sessions)
    const learning = learningSeries(data, cohort, sessions)
    const group = selection.length > 1
    room(75)
    section(group ? 'Évolution de la moyenne' : 'Évolution du résultat')
    text('Du premier au dernier test · ' + variation(endpoints.change) + ' · ' + endpoints.count + ' sur ' + selection.length + ' avec les deux résultats', margin, y, 9)
    y += 5
    text((fixed ? 'Même groupe à chaque test' : 'Résultats complets à chaque date') + ' · n = nombre d’élèves évalués · Un tiret indique une donnée manquante.', margin, y, 8)
    y += 3
    plot(sessions, points)
    const curve = learning.indicators.find(item => item.title === progressIndicator)
    if (curve) {
      const lines = split(curve.title, body, 12, true)
      room(61 + lines.length * 5)
      for (const line of lines) { y += 5; text(line, margin, y, 12, true, violet) }
      y += 2
      plot(sessions, curve.points)
    }
    const unit = group ? ' · % (effectif)' : ' · %'
    if (classes.length > 1) matrix('Évolution par classe' + unit, classes, sessions, group)
    matrix('Compétences de français' + unit, learning.competences, sessions, group)
    matrix('Exercices communs' + unit, learning.exercises, sessions, group)
    const detail = sessions.find(entry => entry.id === progressDetail?.id) ?? sessions.at(-1)!
    exerciseChart(detail, selection)
  }

  if (synthesis && progression) {
    const summary = groupProgress(data, roster, progression)
    reportTitle('Progression ' + test.kind, rosterLabel(roster) + ' · ' + progression.length + ' sessions · ' + data.year)
    progressCharts(summary, roster, progression, progressFixed && summary.complete > 0)
    room(30)
    section('Changement au dernier test')
    table(['En hausse', 'Stables', 'En baisse', 'Sans comparaison', 'Écart moyen'], [29, 26, 29, 45, 51], [[
      String(summary.up), String(summary.stable), String(summary.down), String(summary.missing), variation(summary.lastChange),
    ]])
    progressSkills(roster, progression.at(-2)!, progression.at(-1)!)
    for (let offset = 0; offset < progression.length; offset += 5) {
      const entries = progression.slice(offset, offset + 5)
      room(35)
      section('Progression par élève · sessions ' + (offset + 1) + ' à ' + (offset + entries.length))
      table(['Élève · classe', ...entries.map((_, index) => 'Session ' + (offset + index + 1))],
        [50, ...entries.map(() => 130 / entries.length)], summary.rows.map(({ person, scores }) => [
          `${fullName(person)} · ${person.className}`,
          ...scores.slice(offset, offset + entries.length).map(score => score.percentage === null ? (score.entered ? 'Saisie incomplète' : 'Sans résultat') :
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
    exerciseChart(test, roster, detailPeriod)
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
      continuation = ''
      if (synthesis || index > 0) page()
      continuation = rosterLabel([person])
      section('Fiche individuelle')
      reportTitle(fullName(person), `Classe ${person.className} · Niveau ${person.level}`)
      const mark = marks[person.id]

      if (progression) {
        const summary = groupProgress(data, [person], progression)
        const scores = summary.rows[0].scores
        progressCharts(summary, [person], progression, false)
        room(30)
        section('Points et notes par session')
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
        if (!options.points || detailPeriod !== 'global') exerciseChart(test, [person], detailPeriod)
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
            rate: value !== undefined && options.charts ? value / item.max * 100 : undefined,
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
