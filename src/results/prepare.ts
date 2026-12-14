import type { FicheRecipe } from '@/fiches/recipe'
import { buildPage } from '@/math/generate'
import { PAGE_SEED_STEP } from '@/math/rng'
import type { PageConfig } from '@/math/types'
import { buildTcmCfrTestPages } from '@/tcm-cfr/test'
import { buildTcmCscTestPages } from '@/tcm-csc/pages'
import { blockPointsTotal, sumPointWeights } from '@/tpm/test'
import { isA5DoubleFormat, pageForA5Half } from '@/components/generator/sheet-format'
import { tcfSlotByTypeId, tcfTypeByTypeId } from '@/tcf/catalog'
import type { Exercise, TestType } from './model'

export function recipeTestType(recipe: FicheRecipe): TestType | undefined {
  if (recipe.bookKind || !recipe.pages.length) return undefined
  for (const kind of ['TCF', 'TCM'] as const) {
    if (recipe.pages.every(page => page.domain.startsWith(kind.toLowerCase() + '-'))) return kind
  }
}

function exercises(pages: PageConfig[], seed: number, defaultPoints: number) {
  let number = 1
  return pages.flatMap((config, index) => {
    const page = buildPage(config, seed + index * PAGE_SEED_STEP, number, seed)
    const scored = page.blocks.flatMap(block => {
      const perQuestion = block.pointsPerQuestion ?? defaultPoints
      const value = block.pointsWeights ? sumPointWeights(block.pointsWeights, perQuestion) : blockPointsTotal(block.items, perQuestion)
      const max = Math.round(value * 100) / 100
      if (max <= 0 || block.exerciseIndex <= 0) return []
      const label = block.title.replace(/^Exercice\s+\d+\s*[.·:–—-]?\s*/i, '').trim()
      const position = block.exerciseIndex
      const competence = config.domain.startsWith('tcf-')
        ? (tcfSlotByTypeId[block.exerciseType] ?? tcfTypeByTypeId[block.exerciseType])?.competence
        : undefined
      return [{
        id: crypto.randomUUID(), label: ('Ex. ' + position + (label ? ' · ' + label : '')).slice(0, 80).trim(),
        semester: null, max, ...(competence && { competence }),
      } satisfies Exercise]
    })
    number += page.blocks.filter(block => block.exerciseIndex > 0).length
    return scored
  })
}

export function exercisesFromRecipe(recipe: FicheRecipe) {
  const pages = recipe.libreMode && recipe.libreSnapshot ? recipe.libreSnapshot : recipe.pages
  return exercises(isA5DoubleFormat(recipe.sheetFormat) ? pages.map(page => pageForA5Half(page, 'left')) : pages, recipe.seed, recipe.pointsPerQuestion)
}

export function exercisesFromTcm(level: 'CSC' | 'CFR') {
  return exercises(level === 'CSC' ? buildTcmCscTestPages() : buildTcmCfrTestPages(), 1, 1)
}
