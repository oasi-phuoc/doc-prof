import { DEFAULT_INSTITUTIONAL } from '@/components/math/PrintDocumentChrome'
import { exerciseCompetence, exercisesFor, formatNumber, TCF_COMPETENCES, TCF_COMPETENCE_DETAILS,
  type Candidate, type Exercise, type Test } from './model'
import { showDate } from './progress'

function maximum(exercises: Exercise[]) {
  return exercises.length ? exercises.reduce((sum, item) => sum + item.max, 0) : null
}

export function coverScale(french?: Test, maths?: Test) {
  const skills = TCF_COMPETENCES.map(key => ({
    label: TCF_COMPETENCE_DETAILS[key].label,
    max: french ? maximum(exercisesFor(french, key)) : null,
  }))
  const unassigned = french?.exercises.filter(item => !exerciseCompetence(item)) ?? []
  const fr = french ? maximum(french.exercises) : null
  const math = maths ? maximum(maths.exercises) : null
  return {
    unassigned: unassigned.length,
    rows: [
      ...skills,
      ...(unassigned.length ? [{ label: 'Autres exercices de français', max: maximum(unassigned) }] : []),
      { label: 'Total de français', max: fr, bold: true },
      { label: 'Total de mathématiques', max: math, bold: true },
      { label: 'Total final', max: fr === null || math === null ? null : fr + math, bold: true },
    ],
  }
}

export type Cover = {
  person: Candidate
  number: number
  year: string
  french?: Test
  maths?: Test
}

type Draw =
  | { type: 'text'; value: string; x: number; y: number; size: number; bold: boolean; width: number }
  | { type: 'line'; x: number; y: number; x2: number; y2: number; stroke: number }
  | { type: 'logo'; x: number; y: number; width: number; height: number }

// Coordonnées en millimètres sur la feuille A3. La reliure est à x = 210.
export function coverDrawing({ person, number, year, french, maths }: Cover) {
  const items: Draw[] = []
  const header = DEFAULT_INSTITUTIONAL
  const left = 225, right = 405
  function text(value: string, x: number, y: number, size: number, width: number, bold = false) {
    items.push({ type: 'text', value, x, y, size, width, bold })
  }
  function line(x: number, y: number, x2: number, y2 = y, stroke = .28) {
    items.push({ type: 'line', x, y, x2, y2, stroke })
  }
  text(header.schoolName, left, 23, 5, 52, true)
  text(year, left, 30, 4.3, 52)
  items.push({ type: 'logo', x: 280, y: 14, width: 12, height: 21.45 })
  ;[header.orgLine1, header.orgLine2, header.orgLine3, header.orgLine4].forEach((label, i) =>
    text(label, 296, 18.5 + i * 5, 3.55, 109, i === 2))
  line(left, 41, right, 41, .55)
  text('Français et mathématiques', left, 55, 7.2, 135, true)
  text('N° ' + number, 374, 55, 6.5, 31, true)
  text('Nom', left, 70, 4.4, 31)
  text(person.familyName, 260, 70, 5.5, 145, true)
  text('Prénom', left, 82, 4.4, 31)
  text(person.givenName, 260, 82, 5.5, 145, true)
  text('Classe', left, 94, 4.4, 31)
  text(person.className, 260, 94, 4.8, 80, true)
  text('Niveau', 352, 94, 4.4, 23)
  text(person.level, 377, 94, 4.8, 28, true)
  line(left, 101, right)
  ;[french, maths].forEach((test, index) => {
    const y = 110 + index * 10
    text(index ? 'TCM' : 'TCF', left, y, 4, 16, true)
    if (test) text(test.title, 242, y, 4, 114)
    else line(242, y + .4, 355)
    if (test?.date) text(showDate(test.date), 364, y, 4, 41)
    else {
      text('Date', 362, y, 3.7, 11)
      line(374, y + .4, right)
    }
  })
  const { rows } = coverScale(french, maths)
  const top = 130
  const headerBottom = top + 12
  const step = 108 / rows.length
  const bottom = headerBottom + 108
  text('Compétences et totaux', 229, top + 8, 4.3, 90, true)
  text('Points obtenus', 328, top + 8, 4.1, 36, true)
  text('Maximum', 377, top + 8, 4.1, 25, true)
  for (const x of [left, 324, 369, right]) line(x, top, x, bottom)
  line(left, top, right)
  rows.forEach((row, i) => {
    const y = headerBottom + i * step
    line(left, y, right, y, row.bold ? .55 : .28)
    text(row.label, 229, y + step / 2 + 1.6, 4.6, 91, Boolean(row.bold))
    if (row.max !== null) text(formatNumber(row.max), 381, y + step / 2 + 1.6, 4.6, 21, Boolean(row.bold))
  })
  line(left, bottom, right, bottom, .55)
  text('Observations', left, 262, 4.2, 38, true)
  line(259, 262, right)
  line(left, 274, right)
  return items
}
