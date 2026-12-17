import { formatNumber, exerciseCompetence, exercisesFor, gradeFor, scoreFor, TCF_COMPETENCES, TCF_COMPETENCE_DETAILS,
  type Candidate, type Exercise, type Results, type Test } from './model'

export function sessionDate(date: string) {
  const parsed = new Date(date + 'T00:00:00Z')
  return Number.isNaN(parsed.getTime()) ? null : parsed
}

export function chronologicalTests(tests: Test[]) {
  return [...tests].sort((left, right) => (sessionDate(left.date)?.getTime() ?? Infinity) - (sessionDate(right.date)?.getTime() ?? Infinity))
}

export const delta = (current: number, previous: number) => Math.round((current - previous) * 100) / 100
export const average = (values: number[]) => values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : null

export function progressFor(data: Results, candidate: Candidate, tests: Test[]) {
  let previous: number | null = null
  return tests.map(test => {
    const mark = data.marks[test.id]?.[candidate.id]
    const score = scoreFor(test.exercises, mark)
    const { percentage } = score
    const change = percentage === null || previous === null ? null : delta(percentage, previous)
    previous = percentage
    return { ...score, change, grade: gradeFor(score) }
  })
}

export function groupProgress(data: Results, candidates: Candidate[], tests: Test[], completeOnly = false) {
  const all = candidates.map(person => ({ person, scores: progressFor(data, person, tests) }))
  const complete = all.filter(row => row.scores.every(score => score.percentage !== null))
  const rows = completeOnly ? complete : all
  const latest = rows.flatMap(({ scores }) => scores.at(-1)?.change ?? [])
  return {
    rows,
    complete: complete.length,
    averages: tests.map((_, index) => average(complete.flatMap(({ scores }) => scores[index].percentage ?? []))),
    lastChange: average(latest),
    up: latest.filter(value => value > 0).length,
    down: latest.filter(value => value < 0).length,
    stable: latest.filter(value => value === 0).length,
    missing: rows.length - latest.length,
  }
}

function exercisesByLabel(test: Test) {
  const index = new Map<string, Exercise | null>()
  for (const exercise of test.exercises) {
    const label = exercise.label.normalize('NFC').trim().replace(/\s+/g, ' ').toLocaleLowerCase('fr-CH')
    const key = test.kind === 'TCF' ? (exerciseCompetence(exercise) ?? '') + '|' + label : label
    index.set(key, index.has(key) ? null : exercise)
  }
  return index
}

export function compareCompetences(data: Results, candidates: Candidate[], previous: Test, latest: Test) {
  if (previous.kind === 'TCF' && latest.kind === 'TCF') return TCF_COMPETENCES.map(competence => {
    const first = exercisesFor(previous, competence)
    const last = exercisesFor(latest, competence)
    const scores = candidates.flatMap(person => {
      const before = scoreFor(first, data.marks[previous.id]?.[person.id]).percentage
      const after = scoreFor(last, data.marks[latest.id]?.[person.id]).percentage
      return before === null || after === null ? [] : [{ before, after }]
    })
    const before = average(scores.map(row => row.before))
    const after = average(scores.map(row => row.after))
    return { label: TCF_COMPETENCE_DETAILS[competence].label, count: scores.length, before, after,
      change: before === null || after === null ? null : delta(after, before) }
  })
  const previousExercises = exercisesByLabel(previous)
  return Array.from(exercisesByLabel(latest)).flatMap(([label, exercise]) => {
    const earlier = previousExercises.get(label)
    if (!exercise || !earlier) return []
    const scores = candidates.flatMap(person => {
      const a = data.marks[previous.id]?.[person.id]?.points[earlier.id]
      const b = data.marks[latest.id]?.[person.id]?.points[exercise.id]
      return a === undefined || b === undefined ? [] : [{ before: a / earlier.max * 100, after: b / exercise.max * 100 }]
    })
    const before = average(scores.map(row => row.before))
    const after = average(scores.map(row => row.after))
    return [{ label: exercise.label, count: scores.length, before, after, change: before === null || after === null ? null : delta(after, before) }]
  })
}

export type Observation = { mean: number | null; count: number }
export type Series = { label: string; points: Observation[] }

export function pairedChange(rows: ReturnType<typeof groupProgress>['rows']) {
  const pairs = rows.flatMap(({ scores }) => {
    const first = scores[0]?.percentage
    const last = scores.at(-1)?.percentage
    return scores.length < 2 || first == null || last == null ? [] : [{ first, last }]
  })
  const before = average(pairs.map(pair => pair.first))
  const after = average(pairs.map(pair => pair.last))
  return { before, after, count: pairs.length, change: before === null || after === null ? null : delta(after, before) }
}

// La courbe peut suivre une cohorte fixe ou toutes les copies complètes de chaque session.
// Les écarts restent toujours calculés pour les mêmes personnes aux deux dates.
export function progressionSeries(progress: ReturnType<typeof groupProgress>, tests: Test[]) {
  const { rows } = progress
  function summarize(group: typeof rows): Observation[] {
    return tests.map((_, index) => {
      const values = group.flatMap(({ scores }) => scores[index].percentage ?? [])
      return { mean: average(values), count: values.length }
    })
  }
  const classes = new Map<string, typeof rows>()
  for (const { person } of rows) if (!classes.has(person.className)) classes.set(person.className, [])
  for (const row of rows) classes.get(row.person.className)!.push(row)
  return {
    points: summarize(rows),
    classes: Array.from(classes, ([name, group]) => ({ label: 'Classe ' + name, points: summarize(group) })),
    cohort: rows.map(row => row.person),
    endpoints: pairedChange(rows),
  }
}

export function learningSeries(data: Results, candidates: Candidate[], tests: Test[]) {
  const competences: Series[] = tests[0]?.kind === 'TCF' ? TCF_COMPETENCES.map(key => ({
    label: TCF_COMPETENCE_DETAILS[key].label,
    points: tests.map(test => {
      const exercises = exercisesFor(test, key)
      const values = candidates.flatMap(person => scoreFor(exercises, data.marks[test.id]?.[person.id]).percentage ?? [])
      return { mean: average(values), count: values.length }
    }),
  })) : []
  // Un intitulé ambigu ne peut pas servir à relier deux exercices.
  const tracks = new Map<string, { label: string; points: Map<number, Observation> }>()
  tests.forEach((test, index) => {
    const marks = data.marks[test.id]
    for (const [key, item] of exercisesByLabel(test)) {
      if (!item) continue
      let track = tracks.get(key)
      if (!track) {
        const competence = test.kind === 'TCF' && exerciseCompetence(item)
        track = { label: competence ? competence + ' · ' + item.label : item.label, points: new Map() }
        tracks.set(key, track)
      }
      const values = candidates.flatMap(person => marks?.[person.id]?.points[item.id] ?? [])
      const mean = average(values)
      track.points.set(index, { mean: mean === null ? null : mean / item.max * 100, count: values.length })
    }
  })
  const exercises: Series[] = [...tracks.values()].filter(track => track.points.size >= 2).map(track => ({
    label: track.label, points: tests.map((_, i) => track.points.get(i) ?? { mean: null, count: 0 }),
  }))
  const indicators = [...competences.map(row => ({ ...row, title: 'Compétence · ' + row.label })),
    ...exercises.map(row => ({ ...row, title: 'Exercice · ' + row.label }))]
  return { competences, exercises, indicators }
}

export const percent = (value: number | null) => value === null ? '—' : formatNumber(value) + ' %'
const dateFormat = new Intl.DateTimeFormat('fr-CH', { dateStyle: 'medium', timeZone: 'UTC' })
export function showDate(date: string) {
  const value = sessionDate(date)
  return value ? dateFormat.format(value) : 'Sans date'
}

export function scaleMaximum(points: Observation[]) {
  return Math.max(100, ...points.map(({ mean }) => Math.ceil((mean ?? 0) / 25) * 25))
}
