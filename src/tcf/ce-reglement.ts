import { shuffle, type Rng } from '@/math/rng'
import PANNEAUX from './content/ce-reglement.json'

export const TCF_REGLEMENT_TYPE = 'tcf-ce-reglement'
export const TCF_REGLEMENT_INSTRUCTION = 'Reliez chaque image à la phrase qui lui correspond.'
export const DEFAULT_REGLEMENT_COUNT = 5
export const MAX_REGLEMENT_COUNT = 10
export const REGLEMENT_SIGNS: readonly (ReglementPair & { variantOf?: string })[] = PANNEAUX
export const REGLEMENT_IMAGE_CHOICES = REGLEMENT_SIGNS.map(({ text, src }) => ({ label: text, src, theme: 'Règlement' }))

export type ReglementPair = { id: string; src: string; text: string }

export function reglementCount(count?: number): number {
  return count != null && Number.isFinite(count) ? Math.max(1, Math.min(MAX_REGLEMENT_COUNT, Math.floor(count))) : DEFAULT_REGLEMENT_COUNT
}

export function reglementExercise(rng: Rng, count?: number, texts?: Record<string, string>, images?: Record<string, string>) {
  const signs: ReglementPair[] = []
  const usedRules = new Set<string>()
  const limit = reglementCount(count)
  for (const { id, src, text, variantOf } of shuffle(rng, REGLEMENT_SIGNS)) {
    const rule = variantOf ?? id
    if (usedRules.has(rule)) continue
    usedRules.add(rule)
    signs.push({ id, text: texts?.[id] ?? text, src: images?.[id] || src })
    if (signs.length === limit) break
  }
  const sheets: Array<{ signs: ReglementPair[]; descriptions: ReglementPair[] }> = []
  for (let index = 0; index < signs.length; index += DEFAULT_REGLEMENT_COUNT) {
    const group = signs.slice(index, index + DEFAULT_REGLEMENT_COUNT)
    const descriptions = shuffle(rng, group)
    if (group.length > 1 && descriptions.every((sign, position) => sign.id === group[position].id)) {
      descriptions.push(descriptions.shift()!)
    }
    sheets.push({ signs: group, descriptions })
  }
  return sheets
}
