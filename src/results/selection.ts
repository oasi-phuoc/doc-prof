import { classesOf, fullName, sortedCandidates, type Candidate } from './model'

export const audiences = {
  all: 'Tous les élèves',
  student: 'Un élève',
  class: 'Une classe',
  students: 'Groupe d’élèves',
  classes: 'Groupe de classes',
} as const

export type Audience = { mode: keyof typeof audiences; ids: string[]; level: string }

export const everyone: Audience = { mode: 'all', ids: [], level: '' }

export function selectRoster(candidates: Candidate[], { mode, level, ids }: Audience) {
  const selected = new Set(ids)
  const byClass = mode === 'class' || mode === 'classes'
  return sortedCandidates(candidates.filter(person => (!level || person.level === level) &&
    (mode === 'all' || selected.has(byClass ? person.className : person.id))))
}

export function rosterLabel(roster: Candidate[]) {
  if (!roster.length) return 'Aucun élève'
  if (roster.length === 1) return [fullName(roster[0]), roster[0].className, roster[0].level].join(' · ')
  const classes = classesOf(roster)
  return `${roster.length} élèves · ${classes.length === 1 ? 'Classe ' + classes[0] : classes.length + ' classes'}`
}

// Le même numéro dans le dossier, la grille et sur la couverture, même après filtrage.
export const rosterNumbers = (candidates: Candidate[]) =>
  new Map(sortedCandidates(candidates).map((person, index) => [person.id, index + 1]))

export function toggleId(ids: string[], id: string, checked: boolean) {
  return checked ? [...ids, id] : ids.filter(item => item !== id)
}
