export const LEVELS = ['CSC', 'CFR', 'EPL', 'APL'] as const
export const TEST_TYPES = ['TCF', 'TCM'] as const
export const TCF_COMPETENCES = ['CO', 'CE', 'PO', 'PE'] as const
export const TCF_COMPETENCE_DETAILS = {
  CO: { label: 'Compréhension orale', color: '#2463b6' },
  CE: { label: 'Compréhension écrite', color: '#147562' },
  PO: { label: 'Production orale', color: '#b55218' },
  PE: { label: 'Production écrite', color: '#963b81' },
} as const
export const MAX_RESULTS_BYTES = 1_600_000
export const MAX_POINT_LENGTH = 8
const maxPointValue = 10 ** MAX_POINT_LENGTH - 1

export type Level = typeof LEVELS[number]
export type TestType = typeof TEST_TYPES[number]
export type Semester = 1 | 2
export type TcfCompetence = typeof TCF_COMPETENCES[number]
export type Candidate = { id: string; givenName: string; familyName: string; className: string; level: Level }
export type Exercise = { id: string; label: string; max: number; semester: Semester | null; competence?: TcfCompetence | null }
export type Test = { id: string; title: string; kind: TestType; date: string; threshold: number; exercises: Exercise[] }
export type Mark = { points: Record<string, number>; grade: string; confirmedOverMax?: Record<string, number> }
export type Results = { year: string; candidates: Candidate[]; tests: Test[]; marks: Record<string, Record<string, Mark>> }
export type ResultsSnapshot = { revision: number; data: Results | null }
export type Period = 'global' | Semester | TcfCompetence
export type Group = { id: string; label: string; candidates: Candidate[] }

const fr = new Intl.Collator('fr-CH', { numeric: true, sensitivity: 'base' })
const numbers = new Intl.NumberFormat('fr-CH', { maximumFractionDigits: 2 })

export const formatNumber = (value: number) => numbers.format(value)
export const fullName = (candidate: Candidate) => [candidate.familyName, candidate.givenName].join(' ')
export const sortedCandidates = (candidates: Candidate[]) => [...candidates].sort((a, b) =>
  fr.compare(a.className, b.className) || fr.compare(fullName(a), fullName(b)))
export const classesOf = (candidates: Candidate[]) => [...new Set(candidates.map(c => c.className))].sort(fr.compare)
export const emptyMark = (): Mark => ({ points: {}, grade: '' })

export function academicYear(now = new Date()) {
  const start = now.getFullYear() - Number(now.getMonth() < 7)
  return start + '–' + (start + 1)
}

export function emptyResults(year: string): Results {
  return { year, candidates: [], tests: [], marks: {} }
}

export function isTcfCompetence(value: unknown): value is TcfCompetence {
  return TCF_COMPETENCES.some(competence => competence === value)
}

export function exerciseCompetence(item: Exercise): TcfCompetence | undefined {
  if (item.competence !== undefined) return item.competence ?? undefined
  const words: readonly string[] = item.label.match(/[\p{L}\p{N}]+/gu) ?? []
  const label = words.join(' ').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
  const matched = TCF_COMPETENCES.filter(competence => words.includes(competence) ||
    label.includes(TCF_COMPETENCE_DETAILS[competence].label.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()))
  return matched.length === 1 ? matched[0] : undefined
}

export function exercisesFor(test: Test, period: Period) {
  if (period === 'global') return test.exercises
  return test.exercises.filter(item => typeof period === 'number' ? item.semester === period : exerciseCompetence(item) === period)
}

export function exercisesInDisplayOrder(test: Test) {
  if (test.kind !== 'TCF') return test.exercises
  return [...TCF_COMPETENCES.flatMap(competence => exercisesFor(test, competence)),
    ...test.exercises.filter(item => !exerciseCompetence(item))]
}

export function scoreFor(exercises: Exercise[], mark?: Mark) {
  let max = 0
  let earned = 0
  let entered = 0
  for (const item of exercises) {
    max += item.max
    const value = mark?.points[item.id]
    if (value !== undefined) {
      earned += value
      entered++
    }
  }
  const percentage = entered === exercises.length && max > 0 ? earned / max * 100 : null
  return { earned, max, entered, total: exercises.length, percentage }
}

export const gradeOnSix = (earned: number, max: number) => 1 + 5 * Math.min(earned / max, 1)

export function gradeFor(score: ReturnType<typeof scoreFor>) {
  return score.percentage === null ? '' : formatNumber(gradeOnSix(score.earned, score.max))
}

export function calculateGrades(data: Results): Results {
  const marks = { ...data.marks }
  for (const test of data.tests) {
    const group = marks[test.id]
    if (!group) continue
    marks[test.id] = Object.fromEntries(Object.entries(group).map(([id, mark]) => [id, {
      ...mark, grade: gradeFor(scoreFor(test.exercises, mark)),
    }]))
  }
  return { ...data, marks }
}

export function groupScores(groups: Group[], test: Test, period: Period, marks: Record<string, Mark>) {
  const exercises = exercisesFor(test, period)
  return groups.map(group => {
    const values = group.candidates.flatMap(candidate => {
      const { percentage } = scoreFor(exercises, marks[candidate.id])
      return percentage === null ? [] : [percentage]
    })
    return {
      id: group.id, label: group.label, candidates: group.candidates.length,
      entered: values.length, acquired: values.filter(value => value + 1e-9 >= test.threshold).length,
      mean: values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : null,
    }
  })
}

export function competenceScores(groups: Group[], test: Test, marks: Record<string, Mark>) {
  return TCF_COMPETENCES.map(competence => ({
    competence, hasExercises: exercisesFor(test, competence).length > 0,
    rows: groupScores(groups, test, competence, marks),
  }))
}

export function exerciseScores(test: Test, period: Period, marks: Record<string, Mark>, candidates: Candidate[]) {
  return exercisesFor(test, period).map(item => {
    let entered = 0
    let acquired = 0
    let earned = 0
    for (const candidate of candidates) {
      const points = marks[candidate.id]?.points[item.id]
      if (points === undefined) continue
      entered++
      earned += points
      if (points / item.max * 100 + 1e-9 >= test.threshold) acquired++
    }
    return {
      id: item.id, label: item.label, max: item.max, entered, acquired, total: candidates.length,
      mean: entered ? earned / entered : null,
    }
  })
}

const object = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value)
const id = (value: unknown): value is string => typeof value === 'string' && /^[a-f0-9-]{36}$/i.test(value)
const text = (value: unknown, max: number): value is string => typeof value === 'string' && value.length <= max && !/[\r\n\u0000]/.test(value)
const named = (value: unknown, max: number): value is string => text(value, max) && Boolean(value.trim()) && value === value.trim()
const numeric = (value: unknown, min: number, max: number): value is number =>
  typeof value === 'number' && Number.isFinite(value) && value >= min && value <= max
const unique = (values: string[]) => new Set(values).size === values.length

export function isLevel(value: unknown): value is Level {
  return LEVELS.some(level => level === value)
}
export function isYear(value: unknown): value is string { return named(value, 24) }

function candidate(value: unknown): value is Candidate {
  return object(value) && id(value.id) && named(value.givenName, 60) && named(value.familyName, 60) &&
    named(value.className, 50) && isLevel(value.level)
}
function exercise(value: unknown): value is Exercise {
  return object(value) && id(value.id) && named(value.label, 80) && numeric(value.max, 0.01, 999) &&
    (value.semester === null || value.semester === 1 || value.semester === 2) &&
    (value.competence == null || isTcfCompetence(value.competence))
}
function test(value: unknown): value is Test {
  return object(value) && id(value.id) && named(value.title, 100) &&
    TEST_TYPES.some(type => type === value.kind) && typeof value.date === 'string' &&
    (value.date === '' || /^\d{4}-\d{2}-\d{2}$/.test(value.date)) &&
    numeric(value.threshold, 1, 100) && Array.isArray(value.exercises) && value.exercises.length > 0 &&
    value.exercises.length <= 160 && value.exercises.every(exercise) && unique(value.exercises.map(item => item.id))
}
function validMark(value: unknown, maximums: Map<string, number>): value is Mark {
  if (!object(value) || !text(value.grade, 20) || !object(value.points)) return false
  const { points, confirmedOverMax } = value
  if (confirmedOverMax !== undefined && (!object(confirmedOverMax) ||
    !Object.entries(confirmedOverMax).every(([key, point]) => Object.hasOwn(points, key) && points[key] === point))) return false
  return Object.entries(points).every(([key, point]) => {
    const max = maximums.get(key)
    return max !== undefined && (numeric(point, 0, max) ||
      numeric(point, 0, maxPointValue) && confirmedOverMax?.[key] === point)
  })
}

export function validResults(value: unknown): value is Results {
  if (!object(value) || !isYear(value.year) || !Array.isArray(value.candidates) || value.candidates.length > 3000 ||
      !value.candidates.every(candidate) || !Array.isArray(value.tests) || value.tests.length > 100 ||
      !value.tests.every(test) || !object(value.marks)) return false
  const candidates = new Set(value.candidates.map(row => row.id))
  const tests = new Map(value.tests.map(row => [row.id, new Map(row.exercises.map(item => [item.id, item.max]))]))
  return candidates.size === value.candidates.length && tests.size === value.tests.length &&
    Object.entries(value.marks).every(([testId, group]) => {
      const maximums = tests.get(testId)
      return maximums && object(group) &&
        Object.entries(group).every(([candidateId, mark]) => candidates.has(candidateId) && validMark(mark, maximums))
    })
}

export function readPointValue(raw: string) {
  const trimmed = raw.trim()
  if (!trimmed) return undefined
  if (!/^\d+(?:[.,]\d{1,2})?$/.test(trimmed)) return null
  const value = Number(trimmed.replace(',', '.'))
  return value <= maxPointValue ? value : null
}

export function readPoints(raw: string, max: number, confirmed?: number) {
  const value = readPointValue(raw)
  return typeof value === 'number' && value > max && confirmed !== value ? null : value
}

export function parseRoster(source: string): { rows: Omit<Candidate, 'id'>[]; invalid: number[] } {
  const rows: Omit<Candidate, 'id'>[] = []
  const invalid: number[] = []
  for (const [index, line] of source.replace(/^\uFEFF/, '').split(/\r?\n/).entries()) {
    if (!line.trim()) continue
    const unquoted = line.replace(/"(?:[^"]|"")*"/g, '')
    const separator = unquoted.includes('\t') ? '\t' : unquoted.includes(';') ? ';' : ','
    const cells: string[] = []
    let quoted = false
    let cell = ''
    for (let at = 0; at < line.length; at++) {
      const char = line[at]
      if (char === '"' && quoted && line[at + 1] === '"') { cell += '"'; at++ }
      else if (char === '"') quoted = !quoted
      else if (char === separator && !quoted) { cells.push(cell.trim()); cell = '' }
      else cell += char
    }
    cells.push(cell.trim())
    const [familyName, givenName, className, rawLevel] = cells.map(cell => cell.replace(/^'(?=\s*[=+\-@])/u, ''))
    if (!rows.length && !invalid.length && ['nom', 'nom de famille'].includes(familyName?.toLowerCase() ?? '') &&
        ['prénom', 'prenom'].includes(givenName?.toLowerCase() ?? '')) continue
    const level = rawLevel?.toUpperCase()
    if (quoted || cells.length !== 4 || !named(familyName, 60) || !named(givenName, 60) ||
        !named(className, 50) || !isLevel(level)) invalid.push(index + 1)
    else rows.push({ familyName, givenName, className, level })
  }
  return { rows, invalid }
}
