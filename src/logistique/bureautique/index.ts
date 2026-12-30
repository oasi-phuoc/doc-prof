import type { LogistiqueLesson } from '../illustrated-course'
import type { LogistiqueDiploma } from '../catalog'
import { bases } from './bases'
import { word } from './word'
import { excel } from './excel'
import { powerpoint } from './powerpoint'
import { onenote } from './onenote'

// Les libellés courts apparaissent sur le schéma. Leur ordre fixe les repères
// de l'écran et de la liste, même quand une fiche est imprimée seule.
export type Action = [target: string, instruction: string]
export type Screen = 'windows' | 'files' | 'portal' | 'teams' | 'mail' | 'drive' | 'word' | 'excel' | 'slides' | 'notes'
export type Sheet = [
  screen: Screen, title: string, purpose: string, actions: [Action, Action, Action],
  result: string[], advice: string,
]
export type Guide = {
  screen: Screen
  index: number
  count: number
  actions: Sheet[3]
  result: string[]
}
const courses: Record<string, Sheet[]> = { '804': bases, '805': word, '806': excel, '807': powerpoint, '808': onenote }

export function officeLessons(code: string, diploma: LogistiqueDiploma): LogistiqueLesson[] {
  const pages = courses[code]!
  return pages.map(([screen, subtitle, lead, actions, result, advice], i) => ({
    code, diploma, subtitle, lead, pictures: [],
    title: names[screen],
    flow: actions.map(([label]) => label),
    guide: { screen, index: i + 1, count: pages.length, actions, result },
    example: { title: 'Résultat attendu', body: result.join(' · ') },
    warning: { title: 'À retenir', body: advice },
  }))
}

const names: Record<Screen, string> = {
  windows: 'Windows', files: 'Explorateur de fichiers', portal: 'ENT et Microsoft 365',
  teams: 'Teams', mail: 'Outlook', drive: 'OneDrive', word: 'Word',
  excel: 'Excel', slides: 'PowerPoint', notes: 'OneNote',
}
