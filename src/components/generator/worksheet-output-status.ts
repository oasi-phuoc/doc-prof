import { completeLogistiquePrompt } from '@/logistique/libre'
import { exerciseStartIndex, pageBlocks } from '@/math/page-model'
import type { ExerciseBlock, MathItem, PageConfig, WorksheetPage } from '@/math/types'
import { isSocieteCoType } from '@/societe/types'
import { hasTcfCorrectionsToReview, isTcfSubjectIncomplete } from '@/tcf/libre-questions'
import { blockItemsForConfig } from './sheet-items'

function missingPrompt(item: MathItem): boolean {
  if (!item.libreCorrectionPending) return false
  if (item.logistiqueSource || item.logistiqueLocalModule) return !completeLogistiquePrompt(item)
  if (item.layout === 'phrase-order') return !item.tokens?.length || item.tokens.some(({ text }) => !text.trim())
  if (item.layout === 'determinant-fill') return !item.determinantFills?.length ||
    item.determinantFills.some(({ parts }) => !parts.some((part) => 'blank' in part) ||
      !parts.some((part) => 't' in part && /\p{L}/u.test(part.t)))
  return !item.prompt?.trim()
}

function inspectActivity(block: ExerciseBlock) {
  const usesSocieteStatements = block.grammarCoFormat === 'true-false' && isSocieteCoType(block.exerciseType)
  return {
    tcfReview: hasTcfCorrectionsToReview(block.tcfExercise),
    tcfSubjectIncomplete: !usesSocieteStatements && isTcfSubjectIncomplete(block.tcfExercise),
    usesSocieteStatements,
    missingSocieteStatement: usesSocieteStatements && Boolean(block.societeCoStatements?.some(({ text }) => !text.trim())),
    leftReview: Boolean(block.grammarSnapshot?.libreCorrectionsPending?.length ||
      block.coordQuestionsLibre?.some(({ correctionPending }) => correctionPending) ||
      block.libreItems?.some(({ libreCorrectionPending }) => libreCorrectionPending)),
    leftIncomplete: Boolean(block.coordQuestionsLibre?.some(({ correctionPending, prompt }) => correctionPending && !prompt.trim()) ||
      block.libreItems?.some(missingPrompt)),
    rightReview: Boolean(block.a5RightLibre?.items.some(({ libreCorrectionPending }) => libreCorrectionPending)),
    rightIncomplete: Boolean(block.a5RightLibre?.items.some(missingPrompt)),
  }
}

const checkedActivities = new WeakMap<ExerciseBlock, ReturnType<typeof inspectActivity>>()

export function worksheetOutputStatus(pages: readonly PageConfig[], worksheets: readonly WorksheetPage[], doubleA5: boolean) {
  let correctionsToReview = false
  let incompletePrint: { configIndex: number; exerciseIndex: number; message: string } | undefined
  for (const [configIndex, page] of pages.entries()) {
    for (const [exerciseIndex, block] of pageBlocks(page).entries()) {
      let checks = checkedActivities.get(block)
      if (!checks) {
        checks = inspectActivity(block)
        checkedActivities.set(block, checks)
      }
      const replacesTcf = checks.usesSocieteStatements ||
        (checks.tcfReview || checks.tcfSubjectIncomplete) && page.domain === 'grammaire' && block.grammarCoFormat === 'true-false' &&
        blockItemsForConfig(worksheets, configIndex, exerciseIndex)?.items.some(({ grammarCoTrueFalse }) => grammarCoTrueFalse)
      const missingSubject = checks.usesSocieteStatements ? checks.missingSocieteStatement : checks.tcfSubjectIncomplete && !replacesTcf
      if (!incompletePrint && (missingSubject || checks.leftIncomplete || doubleA5 && checks.rightIncomplete)) {
        const number = block.exerciseNo ?? exerciseStartIndex(pages, configIndex) + exerciseIndex
        incompletePrint = {
          configIndex, exerciseIndex,
          message: `Page ${configIndex + 1} · Exercice ${number}. Complétez la question ou le support avant d’imprimer.`,
        }
      }
      if (checks.leftReview || checks.tcfReview && !replacesTcf || doubleA5 && checks.rightReview) correctionsToReview = true
      if (incompletePrint && correctionsToReview) return { incompletePrint, correctionsToReview }
    }
  }
  return { incompletePrint, correctionsToReview }
}
