import type { SavedFiche } from '@/fiches/recipe'
import { LOGISTIQUE_PQ_EXERCISE_TYPES, logistiquePqWorkDetails } from '@/logistique-pq/catalog'
import { logistiqueTypeForDomain, validLogistiqueSelection } from '@/logistique/catalog'
import { exerciseTypeById, isArchivedMathPractice, topicsForDomain, typesForTopic } from '@/math/catalog'
import type { Domain, ExerciseBlock } from '@/math/types'
import { authorized, subject, type Access } from './policy'

function knownActivity(domain: Domain, block: ExerciseBlock, evaluation: boolean) {
  const { topic, exerciseType } = block
  if (domain === 'logistique-pq') {
    return !evaluation && !block.libreItems && logistiquePqWorkDetails.has(exerciseType) &&
      LOGISTIQUE_PQ_EXERCISE_TYPES.some(type => type.topic === topic && type.id === exerciseType)
  }
  if (domain === 'logistique-eva') {
    const type = logistiqueTypeForDomain(exerciseType, domain)
    return evaluation && type?.topic === topic && ['verification', 'maths', 'situation'].includes(type.kind) &&
      validLogistiqueSelection(type, block.logistiqueSelection)
  }
  return topicsForDomain(domain, exerciseType).some(item => item.id === topic) &&
    (typesForTopic(topic).some(type => type.id === exerciseType) ||
      (isArchivedMathPractice(exerciseType) && exerciseTypeById[exerciseType].topic === topic))
}

/** Input comes from the library after inspectFicheRecipe and its domain migrations. */
export function accessibleWorksheet(access: Access, { recipe, domains }: SavedFiche) {
  if (!domains.length || !domains.every(domain => authorized(access, { domain }))) return false
  for (const pages of [recipe.pages, recipe.libreSnapshot ?? []]) {
    for (const page of pages) {
      const { domain } = page
      if (!authorized(access, { domain }) || (page.extraBlocks != null && !Array.isArray(page.extraBlocks))) return false
      if (domain === 'logistique-pq' && (pages.length !== 1 || page.extraBlocks?.length)) return false
      for (const block of [page, ...page.extraBlocks ?? []]) {
        if (!block || typeof block !== 'object' || typeof block.topic !== 'string' ||
          typeof block.exerciseType !== 'string' || ('domain' in block && block.domain !== domain)) return false
        if (block !== page && 'extraBlocks' in block) return false
        if (!authorized(access, { domain, topic: block.topic, exerciseType: block.exerciseType })) return false
        if (subject(domain) && !knownActivity(domain, block, recipe.evalMode)) return false
      }
    }
  }
  return recipe.pages.some(page => subject(page.domain))
}
