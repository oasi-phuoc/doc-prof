import { nounTitle } from './entrainement/genre-nombre'
import { greetingPages, greetingTopic, type GreetingPage } from './salutations'
import { programme } from './b1/programme'
import { accordPages, accordTopics, accordViews, type Accord } from './enchante/accords'
import { courses, pages, partsFor, sequence, type Course, type Page, type Sheet } from '@/grammaire/theory/fle/course'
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
  | { kind: 'page'; lesson: Course; sheet: Sheet; page: Page; greeting?: GreetingPage }
  | { kind: 'drill'; lesson: Course; sheet: Sheet }
  | { kind: 'b1'; lesson: 'B1'; part: 'guide' | 'words' | 'practice' | 'genre-nombre' | 'task' }
  | { kind: 'b1'; lesson: 'B1'; part: 'point'; index: number; notion: string }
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
  if (id === greetingTopic) {
    for (const [greeting,label,category] of greetingPages) {
      addActivity(id, 'salutations-' + greeting, label, category,
        { kind: 'page', lesson, sheet: lesson.sheets[0]!, page: 'theory', greeting })
    }
  }
  const parts = partsFor(lesson)
  for (const { page, sheet } of sequence(lesson)) {
    // Le guide et son script ne font jamais partie d'une fiche élève.
    if (page === 'guide') continue
    const category = parts.find(part => part.views.includes(page))!.label as Category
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

for (const [id, lesson] of Object.entries(programme)) {
  fleTopics.push({ id, domain: 'fle-b1', label: Number(id.slice(-2)) + '. ' + lesson.title })
  const content = { kind: 'b1', lesson: 'B1' } as const
  addActivity(id, 'guide', 'Guide pédagogique', 'Vocabulaire', { ...content, part: 'guide' })
  addActivity(id, 'words', 'Les mots pour agir', 'Vocabulaire', { ...content, part: 'words' })
  addActivity(id, 'practice', 'Je retrouve les mots', 'Vocabulaire', { ...content, part: 'practice' })
  addActivity(id, 'genre-nombre', nounTitle, 'Vocabulaire', { ...content, part: 'genre-nombre' })
  lesson.points.forEach(([notion], index) =>
    addActivity(id, 'point-' + (index+1), 'La règle en situation', 'Grammaire', { ...content, part: 'point', index, notion }))
  addActivity(id, 'task', 'Je passe à l’action', 'Communication', { ...content, part: 'task' })
  addSkills(id, 'B1')
}

// Les anciens identifiants et le sélecteur de ressources de tout le niveau restent disponibles.
fleTopics.push({ id: 'fle-b1-communication', domain: 'fle-b1', label: 'Bibliothèque B1 · Toutes les ressources' })
addSkills('fle-b1-communication', 'B1')

const byId = new Map(fleTypes.map(activity => [activity.id, activity]))
export const fleActivity = (id: string) => byId.get(id)
