import type { ExerciseBlock, PageConfig } from '@/math/types'

// Avant l’intégration, les sélecteurs des fiches FLE mélangeaient les niveaux.
// Conserver uniquement le support déjà choisi en plus des choix du niveau actuel.
export function retainedSchoolSupport(block: ExerciseBlock) {
  if (!block.topic.startsWith('vie-scolaire-')) return
  return block.exerciseType.endsWith('-co') ? block.grammarCoAudioId : block.schoolSupportId
}

const scheduleDefaults: Readonly<Record<string, string>> = {
  ce: 'vie-scolaire-horaires-ce',
  pe: 'vie-scolaire-horaires-pe',
  po: 'vie-scolaire-horaires-po-revenir-chercher-un-livre',
}

function normalizeScheduleBlock<T extends ExerciseBlock>(block: T): T {
  const kind = /^vie-scolaire-horaires-(theorie|lexique|pratique|co|ce|pe|po)$/.exec(block.exerciseType)?.[1]
  if (!kind) return block
  const topic = 'vie-scolaire-heure'
  return {
    ...block,
    topic,
    exerciseType: `${topic}-${kind}`,
    ...(kind === 'co' && { grammarCoAudioId: block.grammarCoAudioId ?? 'horaires-1' }),
    ...(scheduleDefaults[kind] && { schoolSupportId: block.schoolSupportId ?? scheduleDefaults[kind] }),
  }
}

export function normalizeSchoolPage(page: PageConfig): PageConfig {
  return { ...normalizeScheduleBlock(page), extraBlocks: page.extraBlocks?.map(normalizeScheduleBlock) }
}
