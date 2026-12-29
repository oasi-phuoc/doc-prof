import { identityOrder, identityPages } from '@/fle/vocabulaire/identite'
import { themeOrder, themePages } from '@/fle/vocabulaire/themes'
import { familyViews, familyPages } from '@/fle/vocabulaire/famille'
import { healthPages, healthUnits } from '@/fle/health-units'
import { pilotPages } from '@/fle/enchante/inscription'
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
  ...identityPages,
  ...familyPages,
  ...themePages,
  ...pilotPages,
  ...healthPages,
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

export function partsFor(course: Course): typeof parts {
  const themes = themeOrder[course.id] ?? []
  const family = familyViews(course.id)
  // Le portrait physique, déjà présent dans les fiches de famille, vient entre lieu et caractère.
  const vocabulary = course.id === 'a1-l21'
    ? [...themes.filter(p=>p.startsWith('descriptionLieu')), ...family, ...themes.filter(p=>p.startsWith('caractere'))]
    : [...themes, ...family]
  if (healthUnits[course.id]) return [
    parts[0]!,
    { label: 'Vocabulaire', views: [...vocabulary, 'healthWords', 'words', 'images'] },
    { label: 'Grammaire', views: ['theory', 'scenes', 'text', 'write', 'healthForms'] },
    { label: 'Communication', views: ['dialogue', 'healthExchange', 'task'] },
  ]
  if (vocabulary.length) return [
    parts[0]!,
    { label: 'Vocabulaire', views: [...vocabulary, 'words', 'images'] },
    ...parts.slice(2),
  ]
  if (course.id !== 'a1-l01') return parts
  return [
    parts[0]!,
    { label: 'Vocabulaire', views: [...identityOrder, 'words', 'spelling', 'ages', 'neighbours', 'trades', 'images'] },
    { label: 'Grammaire', views: ['theory', 'scenes', 'text', 'write', 'verbs'] },
    { label: 'Communication', views: ['dialogue', 'greetings', 'interview', 'task', 'library'] },
  ]
}

export function sequence(course: Course) {
  return partsFor(course).flatMap(({ views }) =>
    views[0] === 'theory'
      ? course.sheets.flatMap(sheet => views.filter(page => page !== 'verbs' || sheet.id === 'a1-l01-2')
        .map(page => ({ page, sheet })))
      : views.map(page => ({ page, sheet: course.sheets[0] })))
}
