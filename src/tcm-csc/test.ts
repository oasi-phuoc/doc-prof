import type { Domain } from '@/math/types'
import { TCM_CSC_DOMAIN } from './catalog'

export const TCM_CSC_DOCUMENT_TITLE = 'Test de connaissance de mathématiques — CSC'
export const TCM_CSC_MAX_SCORE = 92.5
export const CSC_PROBLEM_POINTS = 2

const figureRule = '3 points. Retirez 1 point par erreur.'
const sequenceRule = '1 point par ligne. Retirez 0,5 point par erreur.'
const orderRule = '1 point. Retirez 1 point pour deux erreurs. Au-delà, donnez 0 point.'
const spellingRule = 'Retirez 0,5 point si le mot est mal écrit et que sa prononciation reste correcte.'
const problemRule = {
  pointsPerQuestion: CSC_PROBLEM_POINTS,
  text: '1 point pour le calcul, 0,5 point pour le résultat et 0,5 point pour la réponse.',
}

const correctionRules: Readonly<Partial<Record<string, { pointsPerQuestion: number; text: string }>>> = {
  'tcm-csc-ex02': { pointsPerQuestion: 1.5, text: '1 point pour le calcul et 0,5 point pour la réponse correcte.' },
  'tcm-csc-ex04': { pointsPerQuestion: 1, text: sequenceRule },
  'tcm-csc-ex05': { pointsPerQuestion: 1, text: sequenceRule },
  'tcm-csc-ex06': { pointsPerQuestion: 1, text: orderRule },
  'tcm-csc-ex07': { pointsPerQuestion: 0.5, text: 'Retirez 0,5 point par erreur.' },
  'tcm-csc-ex09': { pointsPerQuestion: 1, text: `1 point par signe. ${spellingRule}` },
  'tcm-csc-ex11': { pointsPerQuestion: 1.5, text: '0,5 point pour le calcul correctement posé dans les cases et 1 point pour le résultat.' },
  'tcm-csc-ex12': { pointsPerQuestion: 3, text: figureRule },
  'tcm-csc-ex13': { pointsPerQuestion: 3, text: figureRule },
  'tcm-csc-ex14': { pointsPerQuestion: 5, text: '1 point par réponse correcte. Marge d’erreur de ± 1 mm.' },
  'tcm-csc-ex15': { pointsPerQuestion: 1, text: '1 point par paire correctement reliée avec la bonne couleur.' },
  'tcm-csc-ex17': { pointsPerQuestion: 1, text: `1 point par forme. ${spellingRule}` },
  'tcm-csc-ex22': problemRule,
  'tcm-csc-ex23': problemRule,
  'tcm-csc-ex24': problemRule,
  'tcm-csc-ex25': { pointsPerQuestion: 1, text: orderRule },
}

export function cscCorrectionRule(exerciseType: string, pointsPerQuestion: number): string | undefined {
  const rule = correctionRules[exerciseType]
  return rule?.pointsPerQuestion === pointsPerQuestion ? rule.text : undefined
}

export function isTcmCscDomain(domain: Domain | undefined): boolean {
  return domain === TCM_CSC_DOMAIN
}

export function isTcmCscConsignesType(exerciseType: string | undefined): boolean {
  return exerciseType === 'tcm-csc-consignes'
}
