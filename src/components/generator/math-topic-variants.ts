import { ADDITION_COLUMN, SUBTRACTION_COLUMN } from '@/math/column-arith'
import { ADDITION_TABLE, SUBTRACTION_TABLE } from '@/math/op-table'
import { ADDITION_MENTAL, SUBTRACTION_MENTAL, pictureMathTypes } from '@/math/arithmetic-pictures'
import { COUNT_COLLECTIONS, COUNTING_CASES, countingCollectionDefaultCount } from '@/math/counting-collections'
import { countingTypes, FRENCH_COUNTING_CASES } from '@/math/counting'
import { COMPLETE_FIGURES, SHAPE_REASONS, TARGET_SHAPES, type TargetShape } from '@/math/figure-construction'
import { FRISE_TYPE } from '@/logique/frise'
import { SUPERPOSITION_WORKSHOP, WORKSHOP_VARIANTS, type GeometryWorkshopType } from '@/math/geometry-workshop'
import { BAG_OBJECTS, BAG_SUBTRACT, DICE_TOTALS, type BagObject } from '@/math/illustrated-arithmetic'
import { numberDrawingTemplates } from '@/math/number-drawing-templates'
import { CONNECT_NUMBERS } from '@/math/number-reading'
import { NUMERACY_VARIANTS, type NumeracyVariantType } from '@/math/numeracy-workshop'
import { UNDERSTAND_PROBLEM } from '@/math/problem-study'
import { GRID_TRAILS, SNACK_TABLE } from '@/math/reperage-games'
import type { ExerciseBlock } from '@/math/types'

export function mathTopicVariants(type: string): Partial<ExerciseBlock>[] {
  const numeracy = NUMERACY_VARIANTS[type as NumeracyVariantType]
  if (numeracy) return Object.keys(numeracy).map(numeracyVariant => ({ numeracyVariant }))
  const workshop = WORKSHOP_VARIANTS[type as GeometryWorkshopType]
  if (workshop) return Object.keys(workshop).map(geometryWorkshopVariant => ({
    geometryWorkshopVariant,
    ...(type === SUPERPOSITION_WORKSHOP ? { count: geometryWorkshopVariant === 'retourner' ? 3 : 4 } : {}),
  }))
  if (type === BAG_SUBTRACT) return [
    { bagObject: undefined },
    ...(Object.keys(BAG_OBJECTS) as BagObject[]).map(bagObject => ({ bagObject })),
  ]
  switch (type) {
    case COUNT_COLLECTIONS:
      return COUNTING_CASES.map(({ id }) => ({ countingCollectionTemplate: id, count: countingCollectionDefaultCount(id) }))
    case ADDITION_COLUMN:
    case SUBTRACTION_COLUMN:
      return [{ additionColumnVariant: 'poses' }, { additionColumnVariant: 'a-poser' }]
    case ADDITION_TABLE:
    case SUBTRACTION_TABLE:
      return [{ additionTableVariant: 'cells' }, { additionTableVariant: 'headers' }, { additionTableVariant: 'mixed' }]
    case 'addition-comparer':
    case 'soustraction-comparer':
      return [{ numeracyVariant: 'ligne' }, { numeracyVariant: 'pastilles' }]
    case 'nombres-comparer':
      return [{ numeracyVariant: 'pastilles' }, { numeracyVariant: 'ligne' }]
    case GRID_TRAILS:
      return [{ reperageVariant: 'pirate' }, { reperageVariant: 'damier' }]
    case SNACK_TABLE:
      // Les deux séries couvrent ensemble les vingt cas de l’option « tous ».
      return [{ reperageVariant: 'filles', count: 10 }, { reperageVariant: 'garcons', count: 10 }]
    case COMPLETE_FIGURES:
      return [{ figureCompletionVariant: 'classique', count: 3 }, { figureCompletionVariant: 'nuages', count: 4 }]
    case SHAPE_REASONS:
      return (Object.keys(TARGET_SHAPES) as TargetShape[]).map(targetShape => ({ targetShape }))
    case ADDITION_MENTAL:
      return [{ additionMentalVariant: 'decomposition' }, { additionMentalVariant: 'compenser' }, { additionMentalVariant: 'dizaine' }]
    case SUBTRACTION_MENTAL:
      return [{ additionMentalVariant: 'decomposition' }, { additionMentalVariant: 'dizaine' }]
    case pictureMathTypes.thirty:
      return [{ blackjackCards: 2 }, { blackjackCards: 4 }]
    case pictureMathTypes.pyramid:
      return [{ pyramidVariant: 'base' }, { pyramidVariant: 'trous' }]
    case DICE_TOTALS:
      return [{ diceOutcome: 'wins' }, { diceOutcome: 'loses' }]
    case UNDERSTAND_PROBLEM:
      return [{ problemChoiceFormat: 'texte' }, { problemChoiceFormat: 'images' }]
    case FRISE_TYPE:
      return [{ friseMode: 'formes', count: 7 }, { friseMode: 'quadrillage', count: 1 }]
    case CONNECT_NUMBERS:
      return numberDrawingTemplates.map(({ id }) => ({ numberDrawingTemplateId: id }))
    case countingTypes.french:
      return Array.from({ length: FRENCH_COUNTING_CASES }, (_, countingFrenchCase) => ({ countingFrenchCase }))
    default:
      return [{}]
  }
}
