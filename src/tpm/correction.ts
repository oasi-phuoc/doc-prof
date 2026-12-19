import type { WorksheetBlock } from '@/math/types'
import { cscCorrectionRule } from '@/tcm-csc/test'
import { blockPointsTotal, formatPointsLabel, sumPointWeights } from './test'

export function mathCorrectionInstruction(exerciseType: string, pointsPerQuestion: number): string {
  return cscCorrectionRule(exerciseType, pointsPerQuestion) ?? `${formatPointsLabel(pointsPerQuestion)} par réponse.`
}

export function worksheetBlockPoints(block: WorksheetBlock, defaultPoints: number) {
  const points = block.pointsPerQuestion ?? defaultPoints
  return block.pointsWeights ? sumPointWeights(block.pointsWeights, points) : blockPointsTotal(block.items, points)
}

export function defaultMarkingRule(block: WorksheetBlock, defaultPoints: number) {
  return /^(?:tpm|tcm-csc|tcm-cfr)-/.test(block.exerciseType)
    ? mathCorrectionInstruction(block.exerciseType, block.pointsPerQuestion ?? defaultPoints) : undefined
}
