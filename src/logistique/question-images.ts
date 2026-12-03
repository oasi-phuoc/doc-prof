import type { MathItem } from '@/math/types'

export const LOGISTIQUE_MAX_QUESTION_IMAGES = 4

export function logistiqueQuestionImages(item: Pick<MathItem, 'logistiqueImage' | 'logistiqueAdditionalImages'>) {
  return [...(item.logistiqueImage ? [item.logistiqueImage] : []), ...(item.logistiqueAdditionalImages ?? [])]
}

export function logistiqueQuestionImageUrl(src: string, base: string): string {
  return src.startsWith('data:') ? src : base + src.replace(/^\//, '')
}
