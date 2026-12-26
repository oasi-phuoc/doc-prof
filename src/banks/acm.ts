import { types, topics } from 'virtual:acm-menu'
import { acm } from './load'
import type { ExerciseBlock } from '@/math/types'
export const ACM_DOMAIN = 'acm'
export const ACM_TOPICS = topics
export const ACM_DEFAULT_TOPIC = topics[0].id
export const ACM_EXERCISE_TYPES = types
const activityIds = new Set(types.map(type => type.id))
export const getAcmActivity = (id: string) =>
  id === 'acm-placeholder' || activityIds.has(id) ? acm.read().getAcmActivity(id) : undefined
export function normalizeLegacyAcmBlock<T extends ExerciseBlock>(block: T): T {
  if (block.exerciseType !== 'acm-placeholder') return block
  return { ...block, topic: ACM_DEFAULT_TOPIC, exerciseType: types[0].id, count: 1, columns: 1 }
}
