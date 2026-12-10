export const groupedProblemFamilies = {
  'problemes-additions-soustractions': 'Additions et soustractions',
  'problemes-multiplications-divisions': 'Multiplications et divisions',
  'problemes-argent': 'Argent',
  'problemes-horaires': 'Heures et durées',
  'problemes-toutes-operations': 'Toutes les opérations',
} as const

export type GroupedProblemFamily = keyof typeof groupedProblemFamilies

export const isGroupedProblem = (type: string): type is GroupedProblemFamily => Object.hasOwn(groupedProblemFamilies, type)
