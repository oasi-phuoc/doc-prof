import type { Domain } from '@/math/types'
import { TCM_CSC_DOMAIN } from './catalog'

export const TCM_CSC_DOCUMENT_TITLE = 'Test de connaissance de mathématiques — CSC'
export const TCM_CSC_MAX_SCORE = 100
export const CSC_SEQUENCE_POINTS = 1.5
export const CSC_ORDER_POINTS = 2
export const CSC_PROBLEM_POINTS = 2
export const CSC_PATTERN_POINTS = 1.5

const figureRule = '3 points. −1 pt par erreur (trait incorrect).'
const orderRule = '−1 pt jusqu’à 2 erreurs. Au-delà, 0 pt.'
const spellingRule = '0,5 pt si le mot est mal écrit mais que la prononciation reste correcte.'
const onePointPerAnswer = { pointsPerQuestion: 1, text: '1 pt par réponse.' }
const problemRule = {
  pointsPerQuestion: CSC_PROBLEM_POINTS,
  text: '1 point pour le calcul\n0,5 point pour le résultat\n0,5 point pour la réponse',
}

const correctionRules: Readonly<Partial<Record<string, { pointsPerQuestion: number; text: string }>>> = {
  'tcm-csc-ex01': { pointsPerQuestion: 1, text: '1 pt par nombre.' },
  'tcm-csc-ex02': { pointsPerQuestion: 1.5, text: '1 pt par calcul et 0,5 pt par résultat correct.' },
  'tcm-csc-ex03': { pointsPerQuestion: 1, text: '1 pt par réponse. −1 pt par réponse non entourée.' },
  'tcm-csc-ex07': { pointsPerQuestion: 0.5, text: '0,5 pt par réponse.' },
  'tcm-csc-ex08': onePointPerAnswer,
  'tcm-csc-ex09': { pointsPerQuestion: 1, text: `1 pt par signe. ${spellingRule}` },
  'tcm-csc-ex10': onePointPerAnswer,
  'tcm-csc-ex11': { pointsPerQuestion: 1.5, text: '0,5 pt pour le calcul posé et 1 pt par résultat.' },
  'tcm-csc-ex12': { pointsPerQuestion: 3, text: figureRule },
  'tcm-csc-ex13': { pointsPerQuestion: 3, text: figureRule },
  'tcm-csc-ex14': { pointsPerQuestion: 5, text: '1 pt par réponse. Marge d’erreur de ± 1 mm.' },
  'tcm-csc-ex15': { pointsPerQuestion: 1, text: '0,5 pt pour relier et 0,5 pt pour la couleur.' },
  'tcm-csc-ex16': { pointsPerQuestion: CSC_PATTERN_POINTS, text: '1,5 pt par réponse.' },
  'tcm-csc-ex17': { pointsPerQuestion: 1, text: `1 pt par forme. ${spellingRule}` },
  'tcm-csc-ex18': { pointsPerQuestion: 1.5, text: '1,5 pt pour la réponse.' },
  'tcm-csc-ex19': onePointPerAnswer,
  'tcm-csc-ex20': onePointPerAnswer,
  'tcm-csc-ex22': problemRule,
  'tcm-csc-ex23': problemRule,
  'tcm-csc-ex24': problemRule,
}

export function cscCorrectionRule(exerciseType: string, pointsPerQuestion: number): string | undefined {
  if ((exerciseType === 'tcm-csc-ex04' || exerciseType === 'tcm-csc-ex05') && [1, CSC_SEQUENCE_POINTS].includes(pointsPerQuestion)) {
    return `${String(pointsPerQuestion).replace('.', ',')} pt par ligne · −0,5 pt par erreur`
  }
  if (['tcm-csc-ex06', 'tcm-csc-ex25', 'tcm-cfr-ex03', 'tpm-ranger'].includes(exerciseType) && [1, CSC_ORDER_POINTS].includes(pointsPerQuestion)) {
    return `${pointsPerQuestion === 1 ? '1 point' : `${CSC_ORDER_POINTS} points`}. ${orderRule}`
  }
  const rule = correctionRules[exerciseType]
  return rule?.pointsPerQuestion === pointsPerQuestion ? rule.text : undefined
}

export function isTcmCscDomain(domain: Domain | undefined): boolean {
  return domain === TCM_CSC_DOMAIN
}

export function isTcmCscConsignesType(exerciseType: string | undefined): boolean {
  return exerciseType === 'tcm-csc-consignes'
}
