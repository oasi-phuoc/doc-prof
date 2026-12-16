import { PRIORITY_PLACE_GROUPS, priorityPlacementDefaults } from '@/math/priority-calculation'
import { supportsComparisonAnswerFormat } from '@/math/comparison'
import { ADDITION_COLUMN, SUBTRACTION_COLUMN } from '@/math/column-arith'
import { ADDITION_TABLE, SUBTRACTION_TABLE } from '@/math/op-table'
import { ADDITION_MENTAL, SUBTRACTION_MENTAL, pictureMathTypes } from '@/math/arithmetic-pictures'
import { COUNT_COLLECTIONS, COUNTING_CASES, countingCollectionDefaultCount } from '@/math/counting-collections'
import { COMPLETE_FIGURES, SHAPE_REASONS, TARGET_SHAPES, type TargetShape } from '@/math/figure-construction'
import { FRISE_TYPE } from '@/logique/frise'
import { SUPERPOSITION_WORKSHOP, WORKSHOP_VARIANTS, type GeometryWorkshopType } from '@/math/geometry-workshop'
import { isometryVariants } from '@/math/isometry'
import { AXIAL_SYMMETRY_ON_AXES, AXIAL_SYMMETRY_VARIANTS, CENTRAL_SYMMETRY_ON_AXES, CENTRAL_SYMMETRY_VARIANTS } from '@/math/coord-transformations'
import { solidViewVariants } from '@/math/solid-view-models'
import { DICE_TOTALS } from '@/math/illustrated-arithmetic'
import { numberDrawingTemplates } from '@/math/number-drawing-templates'
import { CONNECT_NUMBERS } from '@/math/number-reading'
import { NUMERACY_VARIANTS, type NumeracyVariantType } from '@/math/numeracy-workshop'
import { UNDERSTAND_PROBLEM } from '@/math/problem-study'
import { GRID_TRAILS, SNACK_TABLE } from '@/math/reperage-games'
import { geometryPractice, quadrantVariants } from '@/math/geometry-curriculum-practice'
import type { ExerciseBlock } from '@/math/types'

export function mathTopicVariants(type: string): Partial<ExerciseBlock>[] {
  if (supportsComparisonAnswerFormat(type)) return [{ numeracyVariant: 'ligne' }, { numeracyVariant: 'pastilles' }]
  const numeracy = NUMERACY_VARIANTS[type as NumeracyVariantType]
  if (numeracy) return Object.keys(numeracy).map(numeracyVariant => ({
    numeracyVariant,
    ...(type === PRIORITY_PLACE_GROUPS && priorityPlacementDefaults(numeracyVariant)),
  }))
  const workshop = type === AXIAL_SYMMETRY_ON_AXES ? AXIAL_SYMMETRY_VARIANTS
    : type === CENTRAL_SYMMETRY_ON_AXES ? CENTRAL_SYMMETRY_VARIANTS
    : WORKSHOP_VARIANTS[type as GeometryWorkshopType] ?? isometryVariants(type) ?? solidViewVariants(type)
  if (workshop) return Object.keys(workshop).map(geometryWorkshopVariant => ({
    geometryWorkshopVariant,
    ...(type === SUPERPOSITION_WORKSHOP ? { count: 2 } : {}),
  }))
  switch (type) {
    case COUNT_COLLECTIONS:
      return COUNTING_CASES.map(({ id }) => ({ countingCollectionTemplate: id, count: countingCollectionDefaultCount(id) }))
    case ADDITION_COLUMN:
    case SUBTRACTION_COLUMN:
      return [{ additionColumnVariant: 'poses' }, { additionColumnVariant: 'a-poser' }]
    case ADDITION_TABLE:
    case SUBTRACTION_TABLE:
      return [{ additionTableVariant: 'cells' }, { additionTableVariant: 'headers' }, { additionTableVariant: 'mixed' }]
    case GRID_TRAILS:
      return [{ reperageVariant: 'pirate' }, { reperageVariant: 'damier' }]
    case geometryPractice.coordinates:
      return Object.keys(quadrantVariants).map(reperageVariant => ({ reperageVariant }))
    case 'reperage-lire':
      return [{ reperageVariant: 'lire' }, { reperageVariant: 'placer' }]
    case SNACK_TABLE:
      return [{ reperageVariant: 'filles' }, { reperageVariant: 'garcons' }]
    case COMPLETE_FIGURES:
      return [{ figureCompletionVariant: 'classique', count: 3 }, { figureCompletionVariant: 'nuages', count: 4 }]
    case SHAPE_REASONS:
      return (Object.keys(TARGET_SHAPES) as TargetShape[]).map(targetShape => ({ targetShape }))
    case ADDITION_MENTAL:
    case SUBTRACTION_MENTAL:
      return [{ additionMentalVariant: 'decomposition' }, { additionMentalVariant: 'compenser' }, { additionMentalVariant: 'dizaine' }]
    case pictureMathTypes.thirty:
    case pictureMathTypes.blackjackSubtract:
      return [{ blackjackCards: 2 }, { blackjackCards: 4 }]
    case pictureMathTypes.pyramid:
    case pictureMathTypes.productPyramid:
      return [{ pyramidVariant: 'base' }, { pyramidVariant: 'trous' }]
    case DICE_TOTALS:
      return [{ diceOutcome: 'wins' }, { diceOutcome: 'loses' }]
    case UNDERSTAND_PROBLEM:
      return [{ problemChoiceFormat: 'images' }, { problemChoiceFormat: 'texte' }]
    case FRISE_TYPE:
      return [{ friseMode: 'formes', count: 7 }, { friseMode: 'quadrillage', count: 1 }]
    case CONNECT_NUMBERS:
      return numberDrawingTemplates.map(({ id }) => ({ numberDrawingTemplateId: id }))
    default:
      return [{}]
  }
}
