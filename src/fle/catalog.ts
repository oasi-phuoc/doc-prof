import { accordPages, accordTopics, accordViews, type Accord } from './enchante/accords'
import { courses, pages, sequence, type Course, type Page, type Sheet } from '@/grammaire/theory/fle/course'
import drills from '@/grammaire/theory/fle/entrainements.json'
import type { ExerciseType, Topic } from '@/math/types'
import type { GrammarSkill } from '@/grammaire/exercises/skill-banks'
import type { FleDomain } from './domains'

export const fleSkills = {
  CO: 'Compréhension orale', CE: 'Compréhension écrite',
  PO: 'Production orale', PE: 'Production écrite',
} as const

type Category = 'Vocabulaire' | 'Grammaire' | 'Communication'
type FleContent =
  | { kind: 'page'; lesson: Course; sheet: Sheet; page: Page }
  | { kind: 'drill'; lesson: Course; sheet: Sheet }
  | { kind: 'skill'; lesson: Course | 'B1'; skill: GrammarSkill }
export type FleActivity = ExerciseType & FleContent & { category: Category; accord?: Accord }
export const fleTopics: Topic[] = []
export const fleTypes: FleActivity[] = []
const exercises: Record<string, string[]> = drills

function addActivity(topic: string, suffix: string, label: string, category: Category, content: FleContent, accord?: Accord) {
  const count = content.kind === 'drill' ? 6 : 1
  fleTypes.push({
    id: topic + '-' + suffix, topic, label, category, accord, description: label, instruction: '',
    preferredCount: count, preferredColumns: 1, visual: 'texte', supportsNumberRange: false, ...content,
  })
}

function addSkills(topic: string, lesson: Course | 'B1') {
  for (const skill of Object.keys(fleSkills) as GrammarSkill[]) {
    addActivity(topic, skill.toLowerCase(), fleSkills[skill], 'Communication', { kind: 'skill', lesson, skill })
  }
}

for (const lesson of courses) {
  const id = 'fle-' + lesson.id
  const domain: FleDomain = lesson.level === 'A1' ? 'fle-a1' : 'fle-a2'
  fleTopics.push({ id, domain, label: lesson.n + '. ' + lesson.title })
  for (const { page, sheet } of sequence(lesson)) {
    // Le guide et son script ne font jamais partie d'une fiche élève.
    if (page === 'guide') continue
    const category = page === 'images' || page === 'words' ? 'Vocabulaire'
      : page === 'dialogue' || page === 'task' ? 'Communication' : 'Grammaire'
    const suffix = category === 'Grammaire' ? sheet.id.slice(lesson.id.length + 1) + '-' : ''
    addActivity(id, suffix + page, pages[page], category, { kind: 'page', lesson, sheet, page })
    if (page === 'write' && exercises[sheet.id]?.length) {
      addActivity(id, suffix + 'drill', 'Entraînement', 'Grammaire', { kind: 'drill', lesson, sheet })
    }
  }
  if (lesson.id === 'a1-l01') {
    for (const accord of accordTopics) for (const page of accordViews) {
      const category = page === 'words' || page === 'images' ? 'Vocabulaire' : 'Grammaire'
      addActivity(id, accord + '-' + page, accordPages[page], category,
        { kind: 'page', lesson, sheet: lesson.sheets[0]!, page }, accord)
    }
  }
  addSkills(id, lesson)
}

fleTopics.push({ id: 'fle-b1-communication', domain: 'fle-b1', label: 'Grammaire et communication' })
addSkills('fle-b1-communication', 'B1')

const byId = new Map(fleTypes.map(activity => [activity.id, activity]))
export const fleActivity = (id: string) => byId.get(id)
