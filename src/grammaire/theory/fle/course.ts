import lessons from './cours.json'
import a1 from './a1.json'
import a2 from './a2.json'

export const fleSheets = [...a1, ...a2]
export type Sheet = typeof fleSheets[number]
export const courses = lessons.map(lesson => ({
  ...lesson, sheets: fleSheets.filter(sheet => sheet.course === lesson.id),
}))
export type Course = typeof courses[number]

export const pages = {
  guide: 'Guide pédagogique',
  words: 'Les mots en images',
  images: 'QCM images',
  theory: 'Théorie',
  scenes: 'QCM images en contexte',
  text: 'QCM texte',
  write: 'Écrire en situation',
  dialogue: 'QCM phrases',
  task: 'Les quatre compétences',
} as const
export type Page = keyof typeof pages

export const parts: { label: string; views: Page[] }[] = [
  { label: 'Présentation', views: ['guide'] },
  { label: 'Vocabulaire', views: ['words', 'images'] },
  { label: 'Grammaire', views: ['theory', 'scenes', 'text', 'write'] },
  { label: 'Communication', views: ['dialogue', 'task'] },
]

// Une même rotation conserve le corrigé de la fiche à l’impression.
// La bonne réponse est stockée avec l'énoncé, indépendamment de sa position à l'écran.
export function choices(row: string[], offset: number) {
  const [prompt, answer, ...others] = row
  const all = [answer, ...others]
  const start = offset % all.length
  return { prompt, answer, options: [...all.slice(start), ...all.slice(0, start)] }
}

export function sequence(course: Course) {
  return parts.flatMap(({ views }) =>
    views[0] === 'theory'
      ? course.sheets.flatMap(sheet => views.map(page => ({ page, sheet })))
      : views.map(page => ({ page, sheet: course.sheets[0] })))
}
