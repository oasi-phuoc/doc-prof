import type { ExerciseBlock, ExerciseType } from '@/math/types'
import { GRAMMAIRE_EXERCISE_TYPES } from '../catalog'
import { GRAMMAR_ACTIVE_BANKS } from '../curriculum/registry'
import type { GrammarBank, GrammarLevel, GrammarUnit } from '../curriculum/types'
import { ALL_GRAM_SUBTHEMES } from './catalog-exercises'
import { grammarCoEntries, type GrammarCoEntry } from './co-bank'
import { GRAMMAR_CO_LEVELS, grammarCoThemeForType, type GrammarCoLevel } from './co-themes'
import { grammarCommunicationSupports, isCommunicationKind } from './communication'
import { parseGramExerciseType } from './subthemes'

const SKILL_LABELS = {
  CO: 'Compréhension orale (CO)',
  CE: 'Compréhension écrite (CE)',
  PE: 'Production écrite (PE)',
  PO: 'Production orale (PO)',
}
export type GrammarSkill = keyof typeof SKILL_LABELS

type Source = {
  type: ExerciseType
  subthemeId: string
  label: string
}
type Support = { id: string; label: string }
export type GrammarSkillSupport = Support & (
  | { kind: 'audio'; level: GrammarCoLevel; entry: GrammarCoEntry }
  | { kind: 'graded'; level: GrammarLevel; bank: GrammarBank }
  | { kind: 'communication'; level: 'A0–A1' | 'A1–A2' }
)

type SupportSource = Source & { getSupports: () => GrammarSkillSupport[] }
export type GrammarSkillGroup = {
  skill: GrammarSkill
  menuType: ExerciseType
  sources: SupportSource[]
}
export type GrammarSupportOptions = { source: Source; supports: GrammarSkillSupport[] }

function groupBy<T>(rows: readonly T[], keyFor: (row: T) => string): Map<string, T[]> {
  const groups = new Map<string, T[]>()
  for (const row of rows) {
    const key = keyFor(row)
    const group = groups.get(key)
    if (group) group.push(row)
    else groups.set(key, [row])
  }
  return groups
}

const banksByType = groupBy(GRAMMAR_ACTIVE_BANKS, ({ activityId }) => activityId)
const subthemeLabels = new Map(ALL_GRAM_SUBTHEMES.map(({ id, label }) => [id, label]))
const menuByTopic = new Map<string, Map<GrammarSkill, GrammarSkillGroup>>()

function gradedSkill(bank: GrammarBank): GrammarSkill | undefined {
  if (bank.presentations.includes('document-set')) return 'CE'
  if (bank.presentations.includes('open-written')) return 'PE'
  if (bank.presentations.includes('open-oral') ||
    bank.presentations.includes('scenario-set') && ('openScenario' in bank ? bank.openScenario : bank.units.every(unit => unit.kind === 'scenario' && unit.contract === 'open'))) return 'PO'
  return undefined
}

function preview(text: string) {
  const oneLine = text.trim().replace(/\s+/g, ' ')
  return oneLine.length > 105 ? `${oneLine.slice(0, 104).trimEnd()}…` : oneLine
}

function supportTitle(unit: GrammarUnit, repeated: boolean) {
  if (unit.source.partition === 'po-illustree-a1' || unit.source.partition === 'po-illustree-a2') {
    return preview(unit.prompt.split('\n', 1)[0]!)
  }
  if (unit.kind === 'scenario') return preview(unit.situation)
  if (unit.kind === 'production' && unit.mode === 'oral' && unit.imageSupports?.length === 4) {
    return preview(unit.prompt.split('\n', 1)[0]!)
  }
  if (unit.kind === 'reading' && repeated) return preview(`${unit.prompt} · ${unit.text}`)
  return preview(unit.prompt)
}

function gradedSupports(banks: GrammarBank[]): GrammarSkillSupport[] {
  return banks.flatMap(bank => {
    const titles = groupBy(bank.units, ({ prompt }) => prompt)
    return bank.units.map(unit => ({
      kind: 'graded',
      id: unit.id,
      label: supportTitle(unit, titles.get(unit.prompt)!.length > 1),
      level: bank.level,
      bank,
    }))
  })
}

function addSource(skill: GrammarSkill, type: ExerciseType, subthemeId: string, getSupports: SupportSource['getSupports'], audio = false) {
  const topic = type.topic
  const skills = menuByTopic.get(topic) ?? new Map<GrammarSkill, GrammarSkillGroup>()
  const group = skills.get(skill) ?? {
    skill,
    menuType: { ...type, id: `gram-banque-${topic.slice(5)}-${skill.toLowerCase()}`, label: SKILL_LABELS[skill] },
    sources: [],
  }
  const subtheme = subthemeLabels.get(subthemeId)
  const label = audio ? subtheme ?? type.label : [subtheme, type.label].filter(Boolean).join(' · ')
  group.sources.push({ type, subthemeId, label, getSupports })
  skills.set(skill, group)
  menuByTopic.set(topic, skills)
}

for (const type of GRAMMAIRE_EXERCISE_TYPES) {
  const theme = grammarCoThemeForType(type.id)
  if (theme) {
    addSource('CO', type, theme.subId, () => GRAMMAR_CO_LEVELS.flatMap(level =>
      grammarCoEntries(theme.id, level).map(entry => ({
        kind: 'audio', id: entry.exercise.id, level, entry,
        label: entry.exercise.scene ?? entry.source.filename.replace(/\.mp3$/i, ''),
      }))), true)
    continue
  }
  const banks = banksByType.get(type.id)
  const bank = banks?.[0]
  if (bank && banks) {
    const skill = gradedSkill(bank)
    if (skill) addSource(skill, type, bank.subthemeId, () => gradedSupports(banks))
    continue
  }
  const parsed = parseGramExerciseType(type.id)
  if (!parsed || !isCommunicationKind(parsed.kindId)) continue
  const supports = grammarCommunicationSupports(parsed.subId, parsed.kindId)
  if (!supports.length) continue
  const skill = parsed.kindId === 'communication-ce' ? 'CE' : parsed.kindId === 'communication-pe' ? 'PE' : 'PO'
  const level = parsed.kindId === 'communication-po-sequence' ? 'A0–A1' : 'A1–A2'
  addSource(skill, type, parsed.subId, () => supports.map(({ id, title }) =>
    ({ kind: 'communication', id, label: title, level })))
}

export function grammarSkillGroups(topic: string): GrammarSkillGroup[] {
  const groups = menuByTopic.get(topic)
  if (!groups) return []
  return (Object.keys(SKILL_LABELS) as GrammarSkill[]).flatMap(skill =>
    groups.has(skill) ? [groups.get(skill)!] : [])
}

export function grammarSkillGroupForType(topic: string, typeId: string) {
  const coTheme = grammarCoThemeForType(typeId)
  return grammarSkillGroups(topic).find(group => group.sources.some(({ type, subthemeId }) =>
    type.id === typeId || group.skill === 'CO' && subthemeId === coTheme?.subId))
}

export function grammarSkillMenuChoices(topic: string, types: ExerciseType[]): ExerciseType[] {
  const groups = grammarSkillGroups(topic)
  const sources = new Set(groups.flatMap(group => group.sources.map(({ type }) => type.id)))
  return [...types.filter(({ id }) => !sources.has(id)), ...groups.map(({ menuType }) => menuType)]
}

export function grammarTypeForMenu(topic: string, id: string, subthemeId?: string): ExerciseType | undefined {
  const group = grammarSkillGroups(topic).find(({ menuType }) => menuType.id === id)
  if (!group) return undefined
  const local = group.sources.filter(source => source.subthemeId === subthemeId)
  const sources = local.length ? local : group.sources
  const oral = group.skill === 'PO'
    ? sources.find(({ type }) => banksByType.get(type.id)?.some(bank => bank.presentations.includes('open-oral')))
    : undefined
  return (oral ?? sources[0])?.type
}

const optionCache = new WeakMap<GrammarSkillGroup, GrammarSupportOptions[]>()
export function grammarSkillSupports(group: GrammarSkillGroup): GrammarSupportOptions[] {
  const cached = optionCache.get(group)
  if (cached) return cached
  const options = group.sources.map(({ getSupports, ...source }) => {
    const entries = getSupports()
    const duplicates = groupBy(entries, ({ level, label }) => `${level}:${label}`)
    const supports = entries.map(entry => {
      const matches = duplicates.get(`${entry.level}:${entry.label}`)!
      return matches.length === 1 ? entry : { ...entry, label: `${entry.label} (${matches.indexOf(entry) + 1})` }
    })
    return { source, supports }
  })
  optionCache.set(group, options)
  return options
}

export function grammarSupportKey(source: Source, support: GrammarSkillSupport): string {
  return `${source.type.id}:${support.level}:${support.id}`
}

export function grammarChosenSupport(block: ExerciseBlock, groups: GrammarSupportOptions[]): string | undefined {
  const theme = grammarCoThemeForType(block.exerciseType)
  const row = groups.find(({ source }) => source.type.id === block.exerciseType || source.subthemeId === theme?.subId)
  const audioLevel = block.grammarCoLevel ?? row?.supports.find(({ kind }) => kind === 'audio')?.level
  const hit = row?.supports.find(support => support.kind === 'audio'
    ? support.level === audioLevel &&
      support.id === (block.grammarCoAudioId ?? block.tcfExercise?.id)
    : support.id === block.grammarSupportId && (support.kind !== 'graded' || support.level === block.grammarLevel))
    ?? row?.supports.find(support => support.kind === 'audio' && support.level === audioLevel)
  return row && hit ? grammarSupportKey(row.source, hit) : undefined
}
