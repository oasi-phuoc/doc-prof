import type { Domain, ExerciseBlock, Topic } from '@/math/types'
import { SANTE_BODY_STAND_TYPE, SANTE_EXERCISE_TYPES, SANTE_TOPICS, santeActivityLevel } from '@/sante/catalog'
import { BODY_GAME_TYPE } from '@/sante/jeu-corps'
import { santeSupportLevel } from '@/sante/levels'
import { santeOralBank } from '@/sante/oral'
import { BODY_WRITING_TYPE } from '@/sante/production-corps'
import { santeReadingBank } from '@/sante/reading'
import { santeWritingBank } from '@/sante/writing'
import { SOCIETE_TOPICS } from '@/societe/catalog'
import { SCHOOL_LESSONS } from '@/vie-scolaire/lecons'
import { fleLevelForDomain, isFleDomain, type FleDomain } from './domains'

export const fleSections = [
  { id: 'santé', label: 'Sciences et santé' },
  { id: 'vie-scolaire', label: 'Vie scolaire' },
  { id: 'société', label: 'Société suisse' },
] as const

function healthLevels(id: string) {
  const bank = santeReadingBank(id) ?? santeOralBank(id) ?? santeWritingBank(id)
  if (bank) return new Set(bank.map(entry => santeSupportLevel(entry.niveau)))
  return new Set([santeActivityLevel(id)])
}

const healthTypes = new Map(SANTE_EXERCISE_TYPES.map(({ id }) => [id, healthLevels(id)]))

export function fleTypeAtLevel(domain: FleDomain, id: string) {
  if (!id.startsWith('sante-')) return true
  return healthTypes.get(id)?.has(fleLevelForDomain(domain)) ?? false
}

export function fleCurriculumTopics(domain: FleDomain): Topic[] {
  const level = fleLevelForDomain(domain)
  const health = new Set(SANTE_EXERCISE_TYPES.filter(type => fleTypeAtLevel(domain, type.id)).map(type => type.topic))
  return [
    ...SANTE_TOPICS.filter(topic => health.has(topic.id)).map(topic => ({ ...topic, domain })),
    ...SCHOOL_LESSONS.filter(lesson => lesson.level === level)
      .map(lesson => ({ domain, id: `vie-scolaire-${lesson.id}`, label: lesson.title })),
    // Parcours de fin d’A2. Le libellé indique le niveau d’origine de chaque support.
    ...(level === 'A2' ? SOCIETE_TOPICS.map(topic => ({ ...topic, domain })) : []),
  ]
}

export function fleTypeDefaults(domain: Domain, id: string): Partial<ExerciseBlock> {
  if (!isFleDomain(domain)) return {}
  const level = fleLevelForDomain(domain)
  if (id === BODY_GAME_TYPE || id === BODY_WRITING_TYPE) return { santeBodyGameLevel: level === 'A2' ? 'A2' : 'A1' }
  if (id === SANTE_BODY_STAND_TYPE) return { santeListeningTrack: 'stand', count: 3 }
  return {}
}
