import { GRAMMAIRE_EXERCISE_TYPES, GRAMMAIRE_TOPICS } from '../../catalog'
import { grammarBankFor } from '../../curriculum/registry'
import type { GrammarLevel } from '../../curriculum/types'
import { grammarSkillGroups, grammarSkillSupports, grammarSupportKey,
  type GrammarSkill, type GrammarSkillSupport, type GrammarSupportOptions } from '../../exercises/skill-banks'
import type { Course, Sheet } from './course'
import recommendations from './supports.json'
import exercises from './entrainements.json'
import previous from './anciens-entrainements.json'

export { fleSkills as skills } from '@/fle/catalog'
const byLesson: Record<string, Record<GrammarSkill, string[]>> = recommendations
const legacy: Record<string, string[]> = previous
const bySheet: Record<string, string[]> = exercises

export type CommunicationChoice = {
  kind: 'communication'
  key: string
  skill: GrammarSkill
  source: GrammarSupportOptions['source']
  support: GrammarSkillSupport
}

// Les leçons ne conservent que des clés. Le générateur, la préécoute et
// le sélecteur lisent tous la même version du texte et des enregistrements.
let index: Map<string, CommunicationChoice> | undefined
function communicationIndex() {
  if (index) return index
  const entries = new Map<string, CommunicationChoice>()
  for (const topic of GRAMMAIRE_TOPICS) {
    for (const group of grammarSkillGroups(topic.id)) {
      for (const { source, supports } of grammarSkillSupports(group)) {
        for (const support of supports) {
          const key = grammarSupportKey(source, support)
          entries.set(key, { kind: 'communication', key, skill: group.skill, source, support })
        }
      }
    }
  }
  index = entries
  return entries
}

export function communicationChoices(lesson: Course | 'B1', skill: GrammarSkill, wholeLevel = false) {
  const all = communicationIndex()
  const level = lesson === 'B1' ? lesson : lesson.level
  const candidates = lesson === 'B1' || wholeLevel ? Array.from(all.values())
    : (byLesson[lesson.id]?.[skill] ?? []).map(key => all.get(key))
  return candidates.filter((item): item is CommunicationChoice =>
    item?.skill === skill && (item.support.level === level ||
      wholeLevel && item.support.kind === 'communication' &&
      (level === 'A1' || level === 'A2' && item.support.level === 'A1–A2')))
}

export function listeningTracks(support: GrammarSkillSupport) {
  if (support.kind !== 'audio') return []
  const { audio, audios } = support.entry.exercise.support
  return [...new Set([audio, ...audios ?? []].filter((url): url is string => Boolean(url)))]
}

export function grammarChoices(sheet: Sheet, savedKey?: string) {
  // Un choix explicite d’une fiche enregistrée reste imprimable après le tri.
  const keys = bySheet[sheet.id] ?? []
  const choices = savedKey && legacy[sheet.id]?.includes(savedKey) ? [savedKey, ...keys] : keys
  return choices.flatMap(key => {
    const type = GRAMMAIRE_EXERCISE_TYPES.find(t => t.id === key)
    const bank = grammarBankFor(key, sheet.level as GrammarLevel)
    return type && bank ? [{ kind: 'grammar' as const, key, type, bank }] : []
  })
}

export type FleChoice = CommunicationChoice | ReturnType<typeof grammarChoices>[number]
