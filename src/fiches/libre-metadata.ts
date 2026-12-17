import { ANSWER_LINE_HEIGHT_PX_MAX, ANSWER_LINE_HEIGHT_PX_MIN, ANSWER_LINE_WIDTH_PX_MAX, ANSWER_LINE_WIDTH_PX_MIN,
  COLUMN_GAP_PX_MAX, QUESTION_GAP_PX_MAX, QUESTION_PADDING_PX_MAX, validActivityLayout, validActivityGap } from '../math/activity-spacing.ts'
import { isGroupedProblem } from '../math/grouped-problem-families.ts'
import { LOGISTIQUE_EVALUATION_DOMAIN } from '../logistique/domains.ts'

export const LIBRE_IMAGE_MAX_CHARS = 120_000
export const FICHE_BODY_MAX_CHARS = 800_000

export function validLibreRaster(value: unknown): boolean {
  if (typeof value !== 'string' || value.length > LIBRE_IMAGE_MAX_CHARS) return false
  const parts = /^data:image\/(png|jpeg|webp);base64,([A-Za-z0-9+/]+={0,2})$/.exec(value)
  if (!parts || parts[2].length % 4 !== 0) return false
  const head = atob(parts[2].slice(0, 24))
  if (parts[1] === 'png') return head.startsWith('\x89PNG\r\n\x1a\n')
  if (parts[1] === 'jpeg') return head.startsWith('\xff\xd8\xff')
  return head.startsWith('RIFF') && head.slice(8, 12) === 'WEBP'
}

function record(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function validId(id: unknown): id is string {
  return typeof id === 'string' && /^[a-zA-Z0-9_-]{1,128}$/.test(id)
}

function validTcfMetadata(value: unknown): boolean {
  if (!record(value)) return true
  if (value.libreSupportEdited !== undefined && (value.libreSupportEdited !== true || !record(value.support) ||
    !Array.isArray(value.questions) || !(value.competence === 'PE' || value.competence === 'PO' ||
      value.competence === 'CO' && ['association_images', 'images_a_reconnaitre'].includes(String(value.type_exercice))))) return false
  if (value.libreSupportReview !== undefined && (value.libreSupportEdited !== true || typeof value.libreSupportReview !== 'boolean')) return false
  if (!Array.isArray(value.questions)) return true
  const source = (image: unknown) => typeof image !== 'string' || !/^\s*(blob:|data:)/i.test(image) || validLibreRaster(image)
  if (value.libreSupportEdited && record(value.support)) {
    function sources(images: unknown, withId = false) {
      if (!Array.isArray(images)) return true
      const ids = new Set<string>()
      return images.every((image: unknown) => {
        if (!record(image)) return !withId && source(image)
        if (withId) {
          if (!validId(image.id) || ids.has(image.id)) return false
          ids.add(image.id)
        }
        return source(image.image)
      })
    }
    if (!source(value.support.image) || !sources(value.support.images) || !sources(value.support.mots) ||
      !sources(value.situations, true) || !sources(value.images, true)) return false
    if (Array.isArray(value.support.themes) &&
      value.support.themes.some((theme: unknown) => record(theme) && !sources(theme.images))) return false
  }
  const ids = new Set<string>()
  for (const question of value.questions as unknown[]) {
    if (!record(question)) continue
    if (question.libreId === undefined && question.libreLocked === undefined && question.correctionARevoir === undefined &&
      question.libreSourceKey === undefined) continue
    if (!validId(question.libreId) || ids.has(question.libreId)) return false
    ids.add(question.libreId)
    if (typeof question.enonce !== 'string') return false
    if (!['qcm_texte', 'qcm_image', 'lignes'].includes(String(question.type_reponse))) return false
    if (question.type_reponse !== 'lignes' && (!Array.isArray(question.choix) ||
      !question.choix.every((choice: unknown) => record(choice) && validId(choice.id) &&
        typeof (question.type_reponse === 'qcm_image' ? choice.image : choice.texte) === 'string'))) return false
    if (question.libreLocked !== undefined && typeof question.libreLocked !== 'boolean') return false
    if (question.correctionARevoir !== undefined && typeof question.correctionARevoir !== 'boolean') return false
    if (question.libreSourceKey !== undefined && typeof question.libreSourceKey !== 'string') return false
    if (!source(question.image) || Array.isArray(question.images) && !question.images.every(source)) return false
    if (Array.isArray(question.choix) && question.choix.some((choice: unknown) => record(choice) && !source(choice.image))) return false
    if (record(question.formes) && record(question.formes.qcm_image) && Array.isArray(question.formes.qcm_image.choix) &&
      question.formes.qcm_image.choix.some((choice: unknown) => record(choice) && !source(choice.image))) return false
  }
  return !ids.size || !record(value.support) || source(value.support.image)
}

/** Optional v1 extension. Older v1 readers preserve the fields inside page objects. */
export function validLibreMetadata(pages: readonly unknown[]): boolean {
  const activities = new Set<string>()
  function validItems(items: unknown[], activityId: unknown) {
    const ids = new Set<string>()
    return items.every((item: unknown) => {
      if (!record(item)) return false
      const image = record(item.grammarWordVocab) ? item.grammarWordVocab.image : undefined
      if (typeof image === 'string' && /^\s*(blob:|data:)/i.test(image) && !validLibreRaster(image)) return false
      if (item.libreId !== undefined) {
        if (!validId(item.libreId) || ids.has(item.libreId)) return false
        ids.add(item.libreId)
      }
      if (item.libreCorrectionPending !== undefined &&
        (!validId(activityId) || !validId(item.libreId) || typeof item.libreCorrectionPending !== 'boolean')) return false
      return item.libreLocked === undefined ||
        (validId(activityId) && validId(item.libreId) && typeof item.libreLocked === 'boolean')
    })
  }
  function registerActivity(id: unknown) {
    if (!validId(id) || activities.has(id)) return false
    activities.add(id)
    return true
  }
  function validActivity(block: unknown, allowEmptyRight: boolean) {
    if (!record(block) || !validTcfMetadata(block.tcfExercise)) return false
    if (block.grammarCoStatementSelection !== undefined) {
      const selection = block.grammarCoStatementSelection
      if (!record(selection) || !validId(selection.audioId) || !Array.isArray(selection.ids) ||
        !selection.ids.length || !selection.ids.every(validId) ||
        new Set(selection.ids).size !== selection.ids.length) return false
    }
    if (block.societeSupportId !== undefined && !validId(block.societeSupportId)) return false
    if (block.societeCoStatements !== undefined) {
      const statements = block.societeCoStatements
      if (!Array.isArray(statements) || statements.length !== 3 || statements.some((statement) =>
        !record(statement) || !validId(statement.id) || typeof statement.text !== 'string' ||
        typeof statement.correct !== 'boolean' || typeof statement.evidence !== 'string')) return false
    }
    if (block.grammarScenarioExercises !== undefined &&
      (!record(block.grammarScenarioExercises) || Object.entries(block.grammarScenarioExercises).some(([id, value]) =>
        !validId(id) || !record(value) || value.id !== id || !record(value.support) ||
        !Array.isArray(value.questions) || !validTcfMetadata(value)))) return false
    if (block.questionGapPx !== undefined && !validActivityGap(block.questionGapPx, QUESTION_GAP_PX_MAX)) return false
    if (block.activityLayout !== undefined && !validActivityLayout(block.activityLayout)) return false
    if (block.questionPaddingPx !== undefined && !validActivityGap(block.questionPaddingPx, QUESTION_PADDING_PX_MAX)) return false
    if (block.columnGapPx !== undefined && !validActivityGap(block.columnGapPx, COLUMN_GAP_PX_MAX)) return false
    if (block.sheetTitle !== undefined && typeof block.sheetTitle !== 'string') return false
    if (block.answerLineHeightPx !== undefined && (!validActivityGap(block.answerLineHeightPx, ANSWER_LINE_HEIGHT_PX_MAX) ||
      block.answerLineHeightPx < ANSWER_LINE_HEIGHT_PX_MIN)) return false
    if (block.answerLineWidthPx !== undefined && (!validActivityGap(block.answerLineWidthPx, ANSWER_LINE_WIDTH_PX_MAX) ||
      block.answerLineWidthPx < ANSWER_LINE_WIDTH_PX_MIN)) return false
    if (block.answerLineAutoWidth !== undefined && typeof block.answerLineAutoWidth !== 'boolean') return false
    if (block.santeMatchEdits !== undefined && (!record(block.santeMatchEdits) ||
      Object.entries(block.santeMatchEdits).some(([id, edit]) => !validId(id) || !record(edit) ||
        typeof edit.label !== 'string' || typeof edit.imageSrc !== 'string' ||
        /^\s*(blob:|data:)/i.test(edit.imageSrc) && !validLibreRaster(edit.imageSrc)))) return false
    if (block.santeDefinitionFormat !== undefined && !['definition', 'definition-qcm', 'definition-images', 'definition-relier']
      .some((format) => format === block.santeDefinitionFormat)) return false
    if (block.santeDiagramFormat !== undefined && block.santeDiagramFormat !== 'texte' && block.santeDiagramFormat !== 'qcm') return false
    if (block.santePainFormat !== undefined && block.santePainFormat !== 'texte' && block.santePainFormat !== 'qcm') return false
    if (block.santePainComprehensionFormat !== undefined &&
      block.santePainComprehensionFormat !== 'texte' && block.santePainComprehensionFormat !== 'images') return false
    if (block.santePeLines !== undefined && (!validActivityGap(block.santePeLines, 24) || block.santePeLines < 1)) return false
    if (block.santeBodyGameLevel !== undefined && block.santeBodyGameLevel !== 'A1' && block.santeBodyGameLevel !== 'A2') return false
    if (block.santeBodyTextId !== undefined && !validId(block.santeBodyTextId)) return false
    if (block.schoolSupportId !== undefined && !validId(block.schoolSupportId)) return false
    if (block.santeBodyGameFormat !== undefined && block.santeBodyGameFormat !== 'qcm_texte' && block.santeBodyGameFormat !== 'qcm_image') return false
    if (block.santeListeningFormat !== undefined && block.santeListeningFormat !== 'images' && block.santeListeningFormat !== 'texte') return false
    if (block.santeListeningTrack !== undefined && !['echauffement', 'stand', 'phrases'].some((track) => track === block.santeListeningTrack)) return false
    if (block.santeListeningPhrases !== undefined && (!Array.isArray(block.santeListeningPhrases) ||
      block.santeListeningPhrases.length > 20 || !block.santeListeningPhrases.every(validId))) return false
    if (block.santeDiseaseIds !== undefined && (!Array.isArray(block.santeDiseaseIds) ||
      block.santeDiseaseIds.length > 20 || !block.santeDiseaseIds.every(validId))) return false
    if (Array.isArray(block.coordQuestionsLibre)) {
      const questions = new Set<string>()
      for (const question of block.coordQuestionsLibre as unknown[]) {
        if (!record(question) || (question.libreId === undefined && question.correctionPending === undefined)) continue
        if (!validId(question.libreId) || questions.has(question.libreId) ||
          typeof question.prompt !== 'string' || typeof question.answer !== 'string' ||
          (question.correctionPending !== undefined && typeof question.correctionPending !== 'boolean')) return false
        questions.add(question.libreId)
      }
    }
    if (block.libreId !== undefined && !registerActivity(block.libreId)) return false
    for (const entries of [block.soutienMotsEntries, block.soutienCompleterEntries]) {
      if (Array.isArray(entries) && entries.some((entry: unknown) => record(entry) && entry.libreImage !== undefined &&
        (entry.libreImage !== true || typeof entry.id !== 'string' || !validLibreRaster(entry.imageSrc)))) return false
      if (Array.isArray(entries) && entries.some((entry: unknown) => record(entry) && entry.imageHidden !== undefined &&
        (entry.imageHidden !== true || entry.imageSrc !== undefined || entry.libreImage !== undefined))) return false
    }
    if (block.a5RightLibre !== undefined) {
      const right = block.a5RightLibre
      const rightLimit = typeof block.exerciseType === 'string' && isGroupedProblem(block.exerciseType) ? Infinity : 100
      if (!record(right) || !registerActivity(right.id) || !Array.isArray(right.items) ||
        (!allowEmptyRight && !right.items.length) || right.items.length > rightLimit ||
        (right.count !== undefined && (typeof right.count !== 'number' || !Number.isSafeInteger(right.count) ||
          right.count < 1 || right.count > rightLimit)) ||
        (right.instruction !== undefined && typeof right.instruction !== 'string') || !validItems(right.items, right.id)) return false
    }
    const items = block.libreItems
    return Array.isArray(items) ? validItems(items, block.libreId) : block.libreId === undefined || items === undefined
  }
  const mathCovers: Record<string, string> = { tpm: 'tpm-consignes', 'tcm-csc': 'tcm-csc-consignes', 'tcm-cfr': 'tcm-cfr-consignes' }
  const frenchDomains = ['tpf', 'tcf-csc', 'tcf-cfr', 'tcf-b1']
  return pages.every((page, index) =>
    record(page) && validActivity(page, page.domain === LOGISTIQUE_EVALUATION_DOMAIN) &&
    (page.customMathAssessment === undefined || (index === 0 && page.customMathAssessment === true &&
      typeof page.domain === 'string' && Object.hasOwn(mathCovers, page.domain) && page.exerciseType === mathCovers[page.domain] &&
      pages.length > 1 && pages.every((candidate) => record(candidate) && candidate.domain === page.domain))) &&
    (page.customFrenchAssessment === undefined || (index === 0 && page.customFrenchAssessment === true &&
      typeof page.domain === 'string' && frenchDomains.includes(page.domain) && page.exerciseType === 'tcf-consignes' &&
      pages.length > 1 && pages.every((candidate) => record(candidate) && candidate.domain === page.domain))) &&
    (page.extraBlocks == null || (Array.isArray(page.extraBlocks) && page.extraBlocks.every((block) =>
      record(block) && block.customMathAssessment === undefined && block.customFrenchAssessment === undefined &&
      validActivity(block, page.domain === LOGISTIQUE_EVALUATION_DOMAIN)))),
  )
}
