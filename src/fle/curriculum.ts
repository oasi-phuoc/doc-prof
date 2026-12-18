import type { Domain, ExerciseBlock, Topic } from '@/math/types'
import { SANTE_BODY_STAND_TYPE } from '@/sante/catalog'
import { BODY_GAME_TYPE } from '@/sante/jeu-corps'
import { healthActivity, healthActivities } from './health'
import { BODY_WRITING_TYPE } from '@/sante/production-corps'
import { SOCIETE_TOPICS } from '@/societe/catalog'
import { schoolActivities, schoolActivity } from './school'
import type { LessonActivity } from './lesson-activity'
import { fleLevelForDomain, isFleDomain, type FleDomain } from './domains'

export function lessonActivities(topic: string) {
  return [...healthActivities(topic), ...schoolActivities(topic)]
}

// Les anciennes fiches portent encore le sous-thème de la banque d’origine.
export function lessonTopic(level: LessonActivity['level'], id: string, topic: string) {
  return (schoolActivity(level, id) ?? healthActivity(level, id, topic))?.type.topic ?? topic
}

export function fleTypeAtLevel(domain: FleDomain, id: string) {
  if (id.startsWith('vie-scolaire-')) return Boolean(schoolActivity(fleLevelForDomain(domain), id))
  if (!id.startsWith('sante-')) return true
  return Boolean(healthActivity(fleLevelForDomain(domain), id))
}

export function fleCurriculumTopics(domain: FleDomain): Topic[] {
  const level = fleLevelForDomain(domain)
  return [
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
