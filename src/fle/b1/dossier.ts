import { grammarUnit } from '../grammaire/questions'
import { grammarVersion } from '../grammaire/banks'
import { fleTypes } from '../catalog'
import { lessonSupplements, supplementDefaults } from '../grammar'
import { fleResources } from '../generate'
import type { ExerciseBlock, ExerciseType } from '@/math/types'
import { situationId } from './programme'

// Inclure une activité par notion, sans imprimer toutes les variantes du menu.
// Le support choisi reste prioritaire sur les suggestions pour les autres compétences.
export function dossierB1(block: ExerciseBlock) {
  const types = fleTypes.filter(t => t.topic === block.topic)
  const extras = lessonSupplements(block.topic)
  const used = new Set<string>()
  const selected = block.fleResourceKey
  if (selected) used.add(situationId(selected))
  const pages: { type: ExerciseType, options?: Partial<ExerciseBlock> }[] = []
  for (const type of types) {
    if (type.kind === 'skill') {
      const key = type.id === block.exerciseType ? selected : undefined
      const choices = fleResources(type, key)
      const choice = choices.find(c => c.key === key) ?? choices.find(c => !used.has(situationId(c.key))) ?? choices[0]
      if (choice) used.add(situationId(choice.key))
      pages.push({ type, options: { fleResourceKey: choice?.key } })
    } else {
      pages.push(type.kind === 'b1' && type.part === 'point'
        ? { type, options:{ fleDossier:{part:'grammaire', ...grammarVersion(grammarUnit(type,''))} } }
        : { type })
      if (type.kind !== 'b1' || type.part !== 'point') continue
      const group = extras.filter(entry => entry.notion === type.notion)
      const chosen = group.find(entry => entry.type.id === block.exerciseType)
      if (chosen && !chosen.bank) pages.push({ type: chosen.type, options: { topic: block.topic } })
      const practice = chosen?.bank ? chosen : group.find(entry => entry.bank)
      if (practice) pages.push({ type: practice.type, options: { ...supplementDefaults(practice), topic: block.topic } })
    }
  }
  return pages
}
