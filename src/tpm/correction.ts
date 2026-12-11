import { cscCorrectionRule } from '@/tcm-csc/test'
import { formatPointsLabel } from './test'

export function mathCorrectionInstruction(exerciseType: string, pointsPerQuestion: number): string {
  return cscCorrectionRule(exerciseType, pointsPerQuestion) ?? `${formatPointsLabel(pointsPerQuestion)} par réponse.`
}
