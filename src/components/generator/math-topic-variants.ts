import { PRIORITY_PLACE_GROUPS, priorityPlacementDefaults } from '@/math/priority-calculation'
import { supportsComparisonAnswerFormat } from '@/math/comparison'
import { ADDITION_COLUMN, SUBTRACTION_COLUMN, schoolColumnVariants } from '@/math/column-arith'
import { ADDITION_TABLE, SUBTRACTION_TABLE, operationTableVariants } from '@/math/op-table'
import { ADDITION_MENTAL, SUBTRACTION_MENTAL, mentalArithmeticVariants, pictureMathTypes } from '@/math/arithmetic-pictures'
import { COUNT_COLLECTIONS, COUNTING_CASES, countingCollectionDefaultCount } from '@/math/counting-collections'
import { COMPLETE_FIGURES, SHAPE_REASONS, TARGET_SHAPES, type TargetShape } from '@/math/figure-construction'
import { FRISE_TYPE } from '@/logique/frise'
import { SUPERPOSITION_WORKSHOP, WORKSHOP_VARIANTS, type GeometryWorkshopType } from '@/math/geometry-workshop'
import { isometryVariants } from '@/math/isometry'
import { AXIAL_SYMMETRY_ON_AXES, AXIAL_SYMMETRY_VARIANTS, CENTRAL_SYMMETRY_ON_AXES, CENTRAL_SYMMETRY_VARIANTS } from '@/math/coord-transformations'
import { solidViewVariants } from '@/math/solid-view-models'
import { DICE_TOTALS } from '@/math/illustrated-arithmetic'
import { NUMERACY_VARIANTS, type NumeracyVariantType } from '@/math/numeracy-workshop'
import { UNDERSTAND_PROBLEM } from '@/math/problem-study'
import { GRID_TRAILS, SNACK_TABLE } from '@/math/reperage-games'
import { geometryPractice, quadrantVariants } from '@/math/geometry-curriculum-practice'
import type { ExerciseBlock } from '@/math/types'

// La liste de sélection et les pages suivent exactement le même ordre.
export function mathTopicVariants(type: string): Partial<ExerciseBlock>[] {
  return mathTopicOptions(type).map(([, settings]) => settings)
}

export function mathTopicOptions(type: string): [label: string, settings: Partial<ExerciseBlock>][] {
  if (supportsComparisonAnswerFormat(type)) return [
    ['Trait pour écrire le symbole', { numeracyVariant: 'ligne' }], ['Symboles à entourer', { numeracyVariant: 'pastilles' }],
  ]
  const numeracy = NUMERACY_VARIANTS[type as NumeracyVariantType]
  if (numeracy) return Object.entries(numeracy).map(([numeracyVariant, label]) => [label, {
    numeracyVariant,
    ...(type === PRIORITY_PLACE_GROUPS && priorityPlacementDefaults(numeracyVariant)),
  }])
  const workshop = type === AXIAL_SYMMETRY_ON_AXES ? AXIAL_SYMMETRY_VARIANTS
    : type === CENTRAL_SYMMETRY_ON_AXES ? CENTRAL_SYMMETRY_VARIANTS
    : WORKSHOP_VARIANTS[type as GeometryWorkshopType] ?? isometryVariants(type) ?? solidViewVariants(type)
  if (workshop) return Object.entries(workshop).map(([geometryWorkshopVariant, label]) => [label, {
    geometryWorkshopVariant,
    ...(type === SUPERPOSITION_WORKSHOP ? { count: 2 } : {}),
  }])
  switch (type) {
    case COUNT_COLLECTIONS:
      return COUNTING_CASES.map(({ id, title }) => [title, { countingCollectionTemplate: id, count: countingCollectionDefaultCount(id) }])
    case ADDITION_COLUMN:
    case SUBTRACTION_COLUMN:
      return (['poses', 'a-poser'] as const).map(additionColumnVariant => [
        schoolColumnVariants(type)[additionColumnVariant].label, { additionColumnVariant },
      ])
    case ADDITION_TABLE:
    case SUBTRACTION_TABLE:
      return (['cells', 'headers', 'mixed'] as const).map(additionTableVariant => [
        operationTableVariants(type)[additionTableVariant].label, { additionTableVariant },
      ])
    case GRID_TRAILS:
      return [['Le pirate', { reperageVariant: 'pirate' }], ['Le damier', { reperageVariant: 'damier' }]]
    case geometryPractice.coordinates:
      return Object.entries(quadrantVariants).map(([reperageVariant, { label }]) => [label, { reperageVariant }])
    case 'reperage-lire':
      return [['Lire les codes des cases', { reperageVariant: 'lire' }], ['Placer des formes', { reperageVariant: 'placer' }]]
    case SNACK_TABLE:
      return [['Filles', { reperageVariant: 'filles' }], ['Garçons', { reperageVariant: 'garcons' }]]
    case COMPLETE_FIGURES:
      return [['Figures à compléter', { figureCompletionVariant: 'classique', count: 3 }],
        ['Figures dans les nuages', { figureCompletionVariant: 'nuages', count: 4 }]]
    case SHAPE_REASONS:
      return (Object.keys(TARGET_SHAPES) as TargetShape[]).map(targetShape => [TARGET_SHAPES[targetShape], { targetShape }])
    case ADDITION_MENTAL:
    case SUBTRACTION_MENTAL:
      return (['decomposition', 'compenser', 'dizaine'] as const).map(additionMentalVariant => [
        mentalArithmeticVariants(type)[additionMentalVariant].label, { additionMentalVariant },
      ])
    case pictureMathTypes.thirty:
    case pictureMathTypes.blackjackSubtract:
      return [['2 cartes', { blackjackCards: 2 }], ['4 cartes', { blackjackCards: 4 }]]
    case pictureMathTypes.pyramid:
    case pictureMathTypes.productPyramid:
      return [['Base donnée', { pyramidVariant: 'base' }], ['À trous', { pyramidVariant: 'trous' }]]
    case DICE_TOTALS:
      return [['Tina gagne toujours', { diceOutcome: 'wins' }], ['Tina perd toujours', { diceOutcome: 'loses' }]]
    case UNDERSTAND_PROBLEM:
      return [['Images', { problemChoiceFormat: 'images' }], ['Texte', { problemChoiceFormat: 'texte' }]]
    case FRISE_TYPE:
      return [['Formes et couleurs', { friseMode: 'formes', count: 7 }], ['Bandes quadrillées', { friseMode: 'quadrillage', count: 1 }]]
    default:
      return [['', {}]]
  }
}
