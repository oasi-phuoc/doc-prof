import { exercisesFor, gradeFor, scoreFor, TCF_COMPETENCES, TCF_COMPETENCE_DETAILS,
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

export function groupProgress(data: Results, candidates: Candidate[], tests: Test[]) {
  const rows = candidates.map(person => ({ person, scores: progressFor(data, person, tests) }))
  const complete = rows.filter(row => row.scores.every(score => score.percentage !== null))
  const latest = rows.flatMap(({ scores }) => scores.at(-1)?.change ?? [])
  return {
    rows,
    complete: complete.length,
    averages: tests.map((_, index) => average(complete.flatMap(({ scores }) => scores[index].percentage ?? []))),
    lastChange: average(latest),
    up: latest.filter(value => value > 0).length,
    down: latest.filter(value => value < 0).length,
    stable: latest.filter(value => value === 0).length,
    missing: candidates.length - latest.length,
  }
}

function exercisesByLabel(test: Test) {
  const index = new Map<string, Exercise | null>()
  for (const exercise of test.exercises) {
    const label = exercise.label.normalize('NFC').trim().replace(/\s+/g, ' ').toLocaleLowerCase('fr-CH')
    index.set(label, index.has(label) ? null : exercise)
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
