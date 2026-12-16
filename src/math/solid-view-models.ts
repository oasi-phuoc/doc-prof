import models from './media/solid-views/square-models.json'
import { shuffle, type Rng } from './rng'

export const solidViewSizes = { '3x3': '3 × 3', '4x4': '4 × 4', '5x5': '5 × 5' } as const

export function sampleSolidModels(rng: Rng, variant: string | undefined, count: number) {
  const size = variant && Object.hasOwn(solidViewSizes, variant) ? variant as keyof typeof solidViewSizes : '3x3'
  return shuffle(rng, models[size]).slice(0, count)
}

const solidViewExercises = new Set([
  'figures-vues-solide',
  'vues-solides-dessiner-depuis-plan', 'figures-solide-depuis-vues',
  'vues-solides-cote', 'vues-solides-dessus', 'vues-solides-fleches', 'vues-solides-dessiner',
])

export const solidViewVariants = (type: string) => solidViewExercises.has(type) ? solidViewSizes : undefined
