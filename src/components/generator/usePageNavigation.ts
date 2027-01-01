import { waitForProgressPaint } from './progress-paint'
import { banksFor, prepareDomains } from '@/banks/load'
import { selectedFlePages, selectionFor, selectFleOption, type FlePick } from './fle-selection'
import { dossierB1 } from '@/fle/b1/dossier'
import { lessonB1 } from '@/fle/b1/programme'
import { dossierPages, selectedWords } from '@/fle/dossier/worksheet'
import { dossierActivity, unitFor } from '@/fle/dossier/parcours'
import { lessonActivities, lessonTopic } from '@/fle/curriculum'
import { fleTypeDefaults } from '@/fle/curriculum'
import { fleLevelForDomain, isFleDomain, isSchoolGrammar } from '@/fle/domains'
import { PRIORITY_PLACE_GROUPS } from '@/math/priority-calculation'
import { isInlineArithmetic } from '@/components/generator/libre/profiles'
import { ADDITION_THEORY, isMathReferenceType, MATH_THEORY_PREFIX, mathTheoryUnitForType } from '@/math/theory-lessons'
import { subtractionTheoryForType } from '@/math/subtraction-theory'
import { isTransformationExercise } from '@/math/coord-transformations'
import { hasLockedItems } from '@/components/generator/libre/flat-items'
import type { SpacingPreferences } from '@/components/generator/libre/preferences'
import type { StartWorksheetGeneration } from './useWorksheetGeneration'
import { grammarCoTypeId } from '@/grammaire/exercises/co-themes'
import { linkedGrammarTheoryIds } from '@/grammaire/exercises/catalog-exercises'
import { isGrammaireTheoryType } from '@/grammaire/types'
import { grammarSkillGroupForType, grammarTypeForMenu } from '@/grammaire/exercises/skill-banks'
import type { Dispatch, SetStateAction } from 'react'
import { useEffect, useEffectEvent, useState } from 'react'
import {
  accountCanAccessDomain,
} from '@/access'
import { santeLevelForMenu, santeMenuLevels, santeTypeMenuChoices, typeMenuChoicesForBlock } from '@/components/generator/generator-derived'
import { applyType, isOralComprehensionExercise, isProblemExercise } from '@/components/generator/page-helpers'
import { readingSeries, type ReadingSeriesSelection } from '@/components/generator/reading-series'
import { isAdditionActivity } from '@/fiches/full-access'
import { mathTopicVariants } from '@/components/generator/math-topic-variants'
import {
  defaultPage,
  exerciseTypeById,
  firstTypeFor,
  isArchivedMathPractice,
  isQuadExercise,
  topicById,
  typesForTopic,
} from '@/math/catalog'
import {
  isTpfFamilyDomain,
  tpfDocumentTitle,
  tpfNiveauxForDomain,
} from '@/tcf/catalog'
import { buildTpfFamilyTestPages, tcfConsignesPage } from '@/tcf/generate'
import { tpfPlacementTask } from '@/tcf/tpf-placement'
import { randomSeed } from '@/math/rng'
import { compatibleWorksheetValues, worksheetValueError } from '@/math/worksheet-values'
import { isColumnMultiplication } from '@/math/column-arith'
import { CROSSED_NUMBERS } from '@/math/worksheet-practice'
import { isProblemStudyType } from '@/math/problem-study'
import { isPicturePyramid } from '@/math/arithmetic-pictures'
import {
  buildTpmTestPages,
  isTpmDomain,
  TPM_DOCUMENT_TITLE,
} from '@/tpm/test'
import {
  buildTcmCfrTestPages,
  isTcmCfrDomain,
  TCM_CFR_DOCUMENT_TITLE,
} from '@/tcm-cfr/test'
import { buildTcmCscTestPages } from '@/tcm-csc/pages'
import { isTcmCscDomain, TCM_CSC_DOCUMENT_TITLE } from '@/tcm-csc/test'
import {
  isCalliPhrasesType,
} from '@/calligraphie/defaults'
import { frTopicFromCalliTopic } from '@/calligraphie/topics'
import { defaultVocabSubgroup } from '@/francais/vocab-learn'
import { isJeuxType } from '@/jeux/templates'
import { DEFAULT_GAME_FONT_SIZE } from '@/jeux/font-size'
import { alphaThemeById } from '@/alphabetisation/themes'
import { parseSoutienType } from '@/francais/soutien/kinds'
import {
  resolveSoutienSelection,
  soutienExerciseTypeId,
  soutienThemeById,
} from '@/francais/soutien/themes'
import {
  gramExerciseTypeId,
  resolveGramSubthemeAll,
  subthemesForTopicAll,
} from '@/grammaire/exercises'
import { GRAM_EXERCISE_KINDS } from '@/grammaire/exercises/kinds'
import { isLogistiqueDomain, logistiqueEvaluationType, logistiqueSubthemes, logistiqueType, logistiqueTypeForDomain, logistiqueTypeForSubtheme, type LogistiqueDiploma } from '@/logistique/catalog'
import { LOGISTIQUE_EVALUATION_DOMAIN, LOGISTIQUE_PQ_DOMAIN } from '@/logistique/domains'
import { logistiqueEligibleCount } from '@/logistique/generate'
import { addPageBlock, insertPageBlocks, insertWorksheetPage, pageBlocks, removePageBlock, removeWorksheetPage } from '@/math/page-model'
import type { InstitutionalHeader } from '@/components/math/PrintDocumentChrome'
import type {
  Domain,
  ExerciseBlock,
  ExerciseType,
  PageConfig,
  PreviewMode,
  WorksheetPage,
} from '@/math/types'

export type UsePageNavigationParams = {
  accessAccount: ReturnType<typeof import('@/access').readAccessAccount>
  allowedDomains: Domain[]
  pages: PageConfig[]
  activePage: PageConfig
  activeBlock: ExerciseBlock
  pageIndex: number
  pageExerciseBlocks: readonly ExerciseBlock[]
  spacingForType: (type: string, domain?: Domain) => SpacingPreferences
  worksheets: WorksheetPage[]
  soutienSelection: ReadingSeriesSelection | null
  updatePage: (patch: Partial<PageConfig>) => void
  setPages: Dispatch<SetStateAction<PageConfig[]>>
  setSheetIndex: (index: number) => void
  selectConfigPage: (index: number) => void
  setBlockIndex: Dispatch<SetStateAction<number>>
  setEvalMode: Dispatch<SetStateAction<boolean>>
  setPointsPerQuestion: Dispatch<SetStateAction<number>>
  setMode: Dispatch<SetStateAction<PreviewMode>>
  setInstitutional: Dispatch<SetStateAction<InstitutionalHeader>>
  setSeed: Dispatch<SetStateAction<number>>
  setLibreSnapshot: Dispatch<SetStateAction<PageConfig[] | null>>
  generate: StartWorksheetGeneration
}

function firstFlePage(domain:Domain,type:Parameters<typeof applyType>[0]) {
  if (!isFleDomain(domain)) return applyType(type)
  const block = {...defaultPage(domain),...applyType(type)}
  const menu = selectionFor(domain,block)
  const words = menu?.items.find(i=>i.options?.view === 'lexique')
  return words ? selectFleOption(domain,block,words,false) : {...applyType(type),...fleTypeDefaults(domain,type.id)}
}

export function buildTopicWorksheetPages(
  domain: Domain, block: ExerciseBlock, spacingForType: UsePageNavigationParams['spacingForType'],
  selected?:readonly FlePick[],
): PageConfig[] {
  if (selected) {
    const pages = selectedFlePages(domain,block,selected,spacingForType)
    if (pages) return pages
  }
  if (domain === 'fle-b1' && lessonB1(block.topic)) {
    const defaults = defaultPage(domain)
    return dossierB1(block).map(({type, options}) => ({
      ...defaults, ...applyType(type, block), ...spacingForType(type.id, domain),
      difficulty: block.difficulty, ...options,
    }))
  }
  const activity = isFleDomain(domain) && dossierActivity(block.topic, block.exerciseType)
  if (activity && activity.lesson !== 'B1') {
    return dossierPages({
      ...defaultPage(domain), ...applyType(activity, block), ...spacingForType(activity.id, domain),
      difficulty: block.difficulty, fleSelection: undefined, fleResourceKey: undefined,
    }, activity.lesson, unitFor(activity), block.fleDossier ?? {
      part: 'all', words: selectedWords(activity, block.fleSelection?.rows),
    })
  }
  let choices = typeMenuChoicesForBlock(domain, block).filter(({ id }) => !isArchivedMathPractice(id))
  if (isFleDomain(domain)) {
    const topic = lessonTopic(fleLevelForDomain(domain), block.exerciseType, block.topic)
    const linked = lessonActivities(topic)
    const selected = linked.find(item => item.type.id === block.exerciseType)
    if (selected) choices = linked.filter(item => item.source === selected.source).map(item => item.type)
  }
  if (domain === 'santé') {
    choices = santeTypeMenuChoices(choices, block.exerciseType, santeLevelForMenu(block.exerciseType, santeMenuLevels(block.topic)))
  }
  const topicTheoryId = `${MATH_THEORY_PREFIX}${block.topic}`
  if (choices.some(({ id }) => mathTheoryUnitForType(id)) && topicTheoryId !== ADDITION_THEORY.introduction.id &&
      !subtractionTheoryForType(topicTheoryId)) {
    choices = choices.filter(({ id }) => id !== topicTheoryId)
  }
  if (isLogistiqueDomain(domain)) choices = choices.filter(({ id }) => logistiqueEligibleCount(id) > 0)
  if (!choices.length) return []
  const defaults = defaultPage(domain)
  const subtheme = domain === 'grammaire' ? resolveGramSubthemeAll(block.topic, block.exerciseType)?.id : undefined
  const types = new Map(choices.map((choice) => {
    const type = domain === 'grammaire' ? grammarTypeForMenu(block.topic, choice.id, subtheme) ?? choice : choice
    return [type.id, type] as const
  }))
  // Le type retenu dans une banque de compétence peut relever d’un autre sous-thème.
  // On place sa théorie avant sa première activité dans la fiche générée.
  const ordered = domain === 'grammaire' ? new Map<string, ExerciseType>() : types
  if (domain === 'grammaire') {
    for (const type of types.values()) {
      if (isGrammaireTheoryType(type.id)) continue
      for (const id of linkedGrammarTheoryIds(type.topic, type.id)) {
        if (exerciseTypeById[id]) ordered.set(id, exerciseTypeById[id])
      }
      ordered.set(type.id, type)
    }
    for (const [id, type] of types) if (!ordered.has(id)) ordered.set(id, type)
  }
  const expandVariants = domain === 'algèbre' || domain === 'géométrie'
  return [...ordered.values()].flatMap(type => {
    const config = { ...defaults, ...applyType(type, block), ...fleTypeDefaults(domain, type.id), ...spacingForType(type.id, domain), difficulty: block.difficulty }
    if (!expandVariants) return [config]
    return mathTopicVariants(type.id).map(variant => {
      const page = { ...config, ...variant }
      if (!block.numberLibre || !compatibleWorksheetValues(block, page)) return page
      const withValues = { ...page, numberLibre: true, numberMin: block.numberMin, numberMax: block.numberMax,
        numberSecondMin: block.numberSecondMin,
        numberSecondMax: block.numberSecondMax,
        numberResultMax: block.numberResultMax,
        numberDecimals: block.numberDecimals, numberDecimalPlaces: block.numberDecimalPlaces,
        numberSecondDecimalPlaces: block.numberSecondDecimalPlaces,
        numberDecimalPlacesMin: block.numberDecimalPlacesMin, numberSecondDecimalPlacesMin: block.numberSecondDecimalPlacesMin }
      return worksheetValueError(withValues) ? page : withValues
    })
  })
}

export type WorksheetPlan = {
  kind: 'topic' | 'reading' | 'math-test' | 'french-test'
  pages: PageConfig[]
  title: string
  seed: number
}

function mathAssessmentTemplate(domain: Domain) {
  return isTpmDomain(domain) ? { pages: buildTpmTestPages(), title: TPM_DOCUMENT_TITLE }
    : isTcmCscDomain(domain) ? { pages: buildTcmCscTestPages(), title: TCM_CSC_DOCUMENT_TITLE }
      : isTcmCfrDomain(domain) ? { pages: buildTcmCfrTestPages(), title: TCM_CFR_DOCUMENT_TITLE } : undefined
}

// Préparer les réglages une seule fois. Les tirages des tests de français
// affichés dans le dialogue restent les mêmes au moment de la validation.
export function prepareWorksheetPlan(domain: Domain, block: ExerciseBlock, spacing: UsePageNavigationParams['spacingForType'],
  reading: ReadingSeriesSelection | null, seed = randomSeed()): WorksheetPlan {
  if (isTpfFamilyDomain(domain)) return {
    kind: 'french-test', pages: buildTpfFamilyTestPages(domain, seed), title: tpfDocumentTitle(domain), seed,
  }
  const test = mathAssessmentTemplate(domain)
  if (test) return { kind: 'math-test', ...test, seed }
  const series = readingSeries(domain, reading ?? undefined)
  if (series) return { kind: 'reading', title: series.title, seed, pages: readingSeriesPages(series, spacing) }
  return { kind: 'topic', title: topicById[block.topic]?.label ?? '', seed, pages: buildTopicWorksheetPages(domain, block, spacing) }
}

function readingSeriesPages(series: NonNullable<ReturnType<typeof readingSeries>>, spacing: UsePageNavigationParams['spacingForType']) {
  return series.pages.map(page => ({ ...page, ...spacing(page.exerciseType, page.domain) }))
}

export function usePageNavigation({
  accessAccount,
  allowedDomains,
  pages,
  activePage,
  activeBlock,
  pageIndex,
  pageExerciseBlocks,
  spacingForType,
  worksheets,
  soutienSelection,
  updatePage,
  setPages,
  setSheetIndex,
  selectConfigPage,
  setBlockIndex,
  setEvalMode,
  setPointsPerQuestion,
  setMode,
  setInstitutional,
  setSeed,
  setLibreSnapshot,
  generate,
}: UsePageNavigationParams) {
  function loadReadingSeries(series: NonNullable<ReturnType<typeof readingSeries>>, nextSeed = randomSeed(), next = readingSeriesPages(series, spacingForType)) {
    setSeed(nextSeed)
    selectConfigPage(0)
    setBlockIndex(0)
    setEvalMode(false)
    setMode('student')
    setLibreSnapshot(null)
    setInstitutional((current) => ({ ...current, course: 'Français', documentTitle: series.title }))
    setPages(next)
  }

  function selectReadingSeries(selection: ReadingSeriesSelection): boolean {
    const series = readingSeries(activePage.domain, selection)
    if (!series) return false
    if (pages.some((page) => pageBlocks(page).some(hasLockedItems)) &&
        !window.confirm('Remplacer la fiche et ses questions verrouillées ?')) return true
    loadReadingSeries(series)
    return true
  }

  function loadAssessmentTemplate(next: PageConfig[], course: string, title: string, nextSeed: number) {
    setSeed(nextSeed)
    selectConfigPage(0)
    setBlockIndex(0)
    setPages(next)
    setEvalMode(true)
    setPointsPerQuestion(1)
    setMode('student')
    setLibreSnapshot(null)
    setInstitutional((current) => ({ ...current, course, documentTitle: title }))
  }

  function loadMathAssessment(domain: Domain): boolean {
    const template = mathAssessmentTemplate(domain)
    if (!template) return false
    loadAssessmentTemplate(template.pages, 'Mathématiques', template.title, randomSeed())
    return true
  }

  function prepareSheet() {
    return prepareWorksheetPlan(activePage.domain, activeBlock, spacingForType, soutienSelection)
  }

  function generateSheet(choice: WorksheetPlan | { kind: 'fle', picks: readonly FlePick[], block: ExerciseBlock }) {
    if (pages.some((page) => pageBlocks(page).some(hasLockedItems)) &&
        !window.confirm('Remplacer la fiche et ses questions verrouillées ?')) return false
    void generate(() => {
      const seed = choice.kind === 'fle' ? randomSeed() : choice.seed
      if (choice.kind === 'french-test' || choice.kind === 'math-test') {
        const course = choice.kind === 'french-test' ? 'Français' : 'Mathématiques'
        return { pages: choice.pages, seed, evaluation: true, points: 1,
          apply: () => loadAssessmentTemplate(choice.pages, course, choice.title, seed) }
      }
      if (choice.kind === 'reading') return {
        pages: choice.pages, seed, evaluation: false, apply: () => loadReadingSeries(choice, seed, choice.pages),
      }
      const next = choice.kind === 'fle'
        ? buildTopicWorksheetPages(activePage.domain, choice.block, spacingForType, choice.picks)
        : choice.pages
      return { pages: next, seed, apply: () => {
        setPages(next)
        setSeed(seed)
        setMode('student')
        selectConfigPage(0)
        setBlockIndex(0)
        setLibreSnapshot(null)
      } }
    })
    return true
  }
  /** Prochain type du même thème (même logique que « + Exercice »). */
  const createNextExerciseBlock = (): ExerciseBlock | null => {
    const fle = selectionFor(activePage.domain,activeBlock)
    if (fle) {
      const index = fle.types.indexOf(fle.current)
      const next = fle.types[index+1] ?? fle.current
      return {
        ...defaultPage(activePage.domain), ...selectFleOption(activePage.domain,activeBlock,next),
        ...spacingForType(next.type.id), difficulty:activeBlock.difficulty,
      }
    }
    const currentTypes =
      isFleDomain(activePage.domain) ||
      activePage.domain === 'grammaire' ||
      activePage.domain === 'algèbre' ||
      activePage.domain === 'géométrie' ||
      isLogistiqueDomain(activePage.domain) ||
      isTpfFamilyDomain(activePage.domain)
        ? typeMenuChoicesForBlock(activePage.domain, activeBlock)
        : typesForTopic(
            activeBlock.topic,
            activePage.domain === 'français' ? (activeBlock.track ?? 'voc') : undefined,
          )
    const skill = activePage.domain === 'grammaire' ? grammarSkillGroupForType(activeBlock.topic, activeBlock.exerciseType) : undefined
    const currentId = skill?.menuType.id ?? activeBlock.exerciseType
    const currentIdx = currentTypes.findIndex((type) => type.id === currentId)
    // Grammaire : on avance dans le sous-thème actif. Au dernier type, on reste dessus.
    const nextChoice =
      currentIdx >= 0
        ? currentTypes[Math.min(currentIdx + 1, currentTypes.length - 1)]
        : currentTypes[0] ?? firstTypeFor(activePage.domain, activeBlock.topic, activeBlock.track)
    if (!nextChoice) return null
    const nextType = activePage.domain === 'grammaire'
      ? (nextChoice.id === skill?.menuType.id ? exerciseTypeById[activeBlock.exerciseType] : undefined)
        ?? grammarTypeForMenu(activeBlock.topic, nextChoice.id, resolveGramSubthemeAll(activeBlock.topic, activeBlock.exerciseType)?.id)
        ?? nextChoice
      : nextChoice
    const fields = applyType(nextType, activeBlock)
    const isSoutienNext = nextType.topic.startsWith('soutien-')
    const count = isFleDomain(activePage.domain) || nextType.id === PRIORITY_PLACE_GROUPS || nextType.topic === 'puissances' || isSoutienNext || activePage.domain === LOGISTIQUE_PQ_DOMAIN || ['nombres-pair', 'nombres-comparer', CROSSED_NUMBERS].includes(nextType.id) ||
      isPicturePyramid(nextType.id) || isColumnMultiplication(nextType.id) || isProblemStudyType(nextType.id)
      ? (fields.count ?? nextType.preferredCount ?? 6)
      : Math.min(fields.count ?? 4, 4)
    return {
      topic: nextType.topic,
      exerciseType: nextType.id,
      mathTheoryStepNumbering: fields.mathTheoryStepNumbering,
      beamNumberCount: fields.beamNumberCount,
      comparisonNumberCount: fields.comparisonNumberCount,
      comparisonPlainNumbers: fields.comparisonPlainNumbers,
      comparisonGridRows: fields.comparisonGridRows,
      comparisonGridColumns: fields.comparisonGridColumns,
      doughBalanceCount: fields.doughBalanceCount,
      fishingRodCount: fields.fishingRodCount,
      fishingDecoyCount: fields.fishingDecoyCount,
      butterflyFlowerCount: fields.butterflyFlowerCount,
      butterflyDecoyCount: fields.butterflyDecoyCount,
      sequenceIncrement: fields.sequenceIncrement,
      sequenceStepDisplay: fields.sequenceStepDisplay,
      difficulty: activeBlock.difficulty,
      count,
      ...spacingForType(nextType.id),
      ...fleTypeDefaults(activePage.domain, nextType.id),
      columns: fields.columns ?? nextType.preferredColumns ?? 2,
      track: nextType.track,
      verbGroup: activeBlock.verbGroup,
      phrasePolarity: activeBlock.phrasePolarity,
      phraseSentenceType: activeBlock.phraseSentenceType,
      phraseVoice: activeBlock.phraseVoice,
      phraseCategories: activeBlock.phraseCategories,
      phraseImageLabels: activeBlock.phraseImageLabels,
      phraseImageShownCategories: activeBlock.phraseImageShownCategories,
      grammarCoLevel: fields.grammarCoLevel,
      grammarCoAudioId: fields.grammarCoAudioId,
      grammarCoFormat: fields.grammarCoFormat,
      grammarCoStatementSelection: fields.grammarCoStatementSelection,
      grammarActivityId: fields.grammarActivityId,
      grammarLevel: fields.grammarLevel,
      grammarPresentation: fields.grammarPresentation,
      grammarBankRevision: fields.grammarBankRevision,
      grammarDocumentCount: fields.grammarDocumentCount,
      grammarVocabRecall: fields.grammarVocabRecall,
      completionPresentation: fields.completionPresentation,
      problemDraftGrids: isProblemExercise(nextType.id)
        ? Array.from({ length: count }, () => true)
        : undefined,
      oralAnswerModes: isOralComprehensionExercise(nextType.id)
        ? Array.from({ length: count }, () => 'qcm' as const)
        : undefined,
      continueOnNextPage:
        nextType.id.includes('-com-orale') || nextType.id.includes('-com-ecrite')
          ? (activeBlock.continueOnNextPage ?? false)
          : undefined,
      vocabSelected: fields.vocabSelected,
      vocabSubgroup: fields.vocabSubgroup,
      vocabCustomEntries: fields.vocabCustomEntries,
      vocabRows: fields.vocabRows,
      vocabCols: fields.vocabCols,
      vocabLineCh: fields.vocabLineCh,
      gameEntries: fields.gameEntries,
      gameText: fields.gameText,
      gameSource: fields.gameSource,
      gameTopic: fields.gameTopic,
      gameSelectedIds: fields.gameSelectedIds,
      gameBackColor: fields.gameBackColor,
      gameSeriesName: fields.gameSeriesName,
      gameBorderId:
        (fields.gameBorderRectoId || fields.gameBorderVersoId || fields.gameBorderId) || undefined,
      // '' = aucune bordure explicite (ne pas replier sur gameBorderId).
      gameBorderRectoId:
        fields.gameBorderRectoId !== undefined
          ? fields.gameBorderRectoId
          : fields.gameBorderId,
      gameBorderVersoId:
        fields.gameBorderVersoId !== undefined
          ? fields.gameBorderVersoId
          : fields.gameBorderId,
      gameFontSize: fields.gameFontSize ?? DEFAULT_GAME_FONT_SIZE,
      gameAlpha: fields.gameAlpha,
      soutienMotsLibre: fields.soutienMotsLibre,
      soutienMotsEntries: fields.soutienMotsEntries,
      soutienCompleterLibre: fields.soutienCompleterLibre,
      soutienCompleterEntries: fields.soutienCompleterEntries,
      calliText: fields.calliText,
      calliFont: fields.calliFont,
      calliSize: fields.calliSize,
      coordLibre: fields.coordLibre,
      coordCols: fields.coordCols,
      coordRows: fields.coordRows,
      coordAxis: fields.coordAxis,
      coordBoardLayout: fields.coordBoardLayout,
      coordReadCount: fields.coordReadCount,
      coordPlaceCount: fields.coordPlaceCount,
      coordMarks: fields.coordMarks,
      coordGivenCount: fields.coordGivenCount,
      coordRange: fields.coordRange,
      coordCellMm: fields.coordCellMm,
      coordUnitSquares: fields.coordUnitSquares,
      coordOriginCol: fields.coordOriginCol,
      coordOriginRow: fields.coordOriginRow,
      quadLibre: isQuadExercise(nextType.id) ? activeBlock.quadLibre : undefined,
      quadShapes: isQuadExercise(nextType.id) ? activeBlock.quadShapes : undefined,
    }
  }

  function updateStructure(edit: (current: PageConfig[]) => PageConfig[]) {
    setPages(edit)
    setLibreSnapshot(current => current?.length === pages.length ? edit(current) : current)
  }

  const addPage = () => {
    const newBlock = createNextExerciseBlock()
    if (!newBlock) return
    // Nouvelle page = un seul exercice (le suivant), pas une copie de la page précédente.
    const next: PageConfig = {
      domain: activePage.domain,
      ...newBlock,
      ...(pageIndex + 1 < pages.length && { contentSeed: randomSeed() }),
      ...(isInlineArithmetic(activePage.domain, newBlock.exerciseType) ? { libreId: crypto.randomUUID() } : {}),
      extraBlocks: undefined,
    }
    // Insérée juste après la page active, pas en fin de document.
    updateStructure(current => insertWorksheetPage(current, pageIndex + 1, next))
    selectConfigPage(pageIndex + 1)
    setBlockIndex(0)
  }

  const removePage = (configIdx: number) => {
    const page = pages[configIdx]
    if (page && pageBlocks(page).some(hasLockedItems) &&
      !window.confirm('Retirer cette feuille et ses questions verrouillées ?')) return
    if (!page || pages.length <= 1) return
    updateStructure(current => removeWorksheetPage(current, configIdx))
    selectConfigPage(Math.min(configIdx < pageIndex ? pageIndex - 1 : pageIndex, pages.length - 2))
    setBlockIndex(0)
  }

  function removeExerciseOnPage(blockIndex: number) {
    const block = pageExerciseBlocks[blockIndex]
    if (!block || pageExerciseBlocks.length <= 1) return
    if (hasLockedItems(block) && !window.confirm('Retirer cet exercice et ses questions verrouillées ?')) return
    updateStructure(current => current.map((page, index) =>
      index === pageIndex ? removePageBlock(page, blockIndex) : page))
    setBlockIndex(Math.max(0, blockIndex - 1))
  }

  const addExerciseOnPage = () => {
    const newBlock = createNextExerciseBlock()
    if (!newBlock) return
    const newId = isInlineArithmetic(activePage.domain, newBlock.exerciseType) ? crypto.randomUUID() : undefined
    updateStructure((current) =>
      current.map((page, index) => index === pageIndex
        ? addPageBlock(page, { ...newBlock, ...(newId ? { libreId: newId } : {}) })
        : page),
    )
    setBlockIndex(pageExerciseBlocks.length)
  }

  const addTheoryBeforeExercise = (blockIndex: number) => {
    if (activePage.domain !== 'grammaire' || isGrammaireTheoryType(activeBlock.exerciseType)) return
    const ids = linkedGrammarTheoryIds(activeBlock.topic, activeBlock.exerciseType)
    const theories = ids.flatMap<ExerciseBlock>((id) => {
      const type = exerciseTypeById[id]
      return type ? [{ topic: type.topic, exerciseType: id, count: 1, columns: 1, difficulty: activeBlock.difficulty, exerciseNo: 0 }] : []
    })
    if (!theories.length) return
    updateStructure((current) => current.map((page, index) => {
      if (index !== pageIndex) return page
      const blocks = pageBlocks(page)
      const activity = blocks[blockIndex]
      if (!activity || activity.exerciseType !== activeBlock.exerciseType ||
          ids.includes(blocks[blockIndex - 1]?.exerciseType ?? '')) return page
      return insertPageBlocks(page, blockIndex, theories)
    }))
    selectConfigPage(pageIndex)
    setBlockIndex(blockIndex)
  }

  const [requested, setRequested] = useState<{ next: Domain; diploma?: LogistiqueDiploma; schoolTopic?: string }>()
  const [domainError, setDomainError] = useState(false)
  const [displaying, setDisplaying] = useState<Domain>()

  function changeDomain(next: Domain, diploma?: LogistiqueDiploma) {
    if (requested || displaying || !accountCanAccessDomain(accessAccount, next)) return
    setDomainError(false)
    setRequested({ next, diploma })
  }

  const finishDomainChange = useEffectEvent((request: NonNullable<typeof requested>) => {
    if (!request.schoolTopic) applyDomain(request.next, request.diploma)
    else if (activePage.domain === 'soutien-fr') changeTopic(request.schoolTopic)
  })
  useEffect(() => {
    if (!requested) return
    let active = true
    // Le dialogue doit être peint avant les calculs, même si les banques sont en cache.
    Promise.all([waitForProgressPaint(), prepareDomains([requested.next])]).then(() => {
      if (!active) return
      setRequested(undefined)
      setDisplaying(requested.next)
      finishDomainChange(requested)
    }, () => {
      if (!active) return
      setRequested(undefined)
      setDomainError(true)
    })
    return () => { active = false }
  }, [requested])

  useEffect(() => {
    if (!displaying) return
    let active = true
    void waitForProgressPaint().then(() => { if (active) setDisplaying(undefined) })
    return () => { active = false }
  }, [displaying])

  function applyDomain(next: Domain, diploma?: LogistiqueDiploma) {
    if (!accountCanAccessDomain(accessAccount, next)) return
    const reading = readingSeries(next)
    if (reading && next === activePage.domain) return
    const currentDiploma = logistiqueType(activeBlock.exerciseType)?.diploma
    if (isLogistiqueDomain(next) && next === activePage.domain && (!diploma || diploma === currentDiploma)) return
    const switchesLogistics = isLogistiqueDomain(next) || isLogistiqueDomain(activePage.domain)
    const leavesAssessment = isTpmDomain(activePage.domain) || isTcmCscDomain(activePage.domain) ||
      isTcmCfrDomain(activePage.domain) || isTpfFamilyDomain(activePage.domain)
    const replacesDocument = reading != null || switchesLogistics || leavesAssessment || isTpmDomain(next) || isTcmCscDomain(next) ||
      isTcmCfrDomain(next) || isTpfFamilyDomain(next)
    const replacedPages = replacesDocument ? pages : [activePage]
    if (accountCanAccessDomain(accessAccount, activePage.domain)) {
      const replacesLocks = replacedPages.some((page) => pageBlocks(page).some(hasLockedItems))
      if (replacesLocks) {
        const confirmed = window.confirm(replacesDocument
          ? 'Remplacer la fiche et ses questions verrouillées ?'
          : 'Changer de domaine remplacera cette page et ses questions verrouillées. Continuer ?')
        if (!confirmed) return
      } else if (switchesLogistics && (worksheets.length > 1 || pageExerciseBlocks.length > 1 || activeBlock.libreItems?.length ||
          Object.keys(activeBlock.logistiqueWorkshop?.edits ?? {}).length) &&
        !window.confirm('Changer de domaine remplacera les activités de la fiche en cours. Continuer ?')) return
    }
    if (switchesLogistics) {
      setMode('student')
      setEvalMode(next === LOGISTIQUE_EVALUATION_DOMAIN)
    }
    setBlockIndex(0)
    if (loadMathAssessment(next)) return
    if (isTpfFamilyDomain(next)) {
      setPages([tcfConsignesPage(tpfNiveauxForDomain(next)[0]!, next)])
      selectConfigPage(0)
      setEvalMode(false)
      setPointsPerQuestion(1)
      setMode('student')
      setLibreSnapshot(null)
      setInstitutional((current) => ({ ...current, course: 'Français', documentTitle: tpfDocumentTitle(next) }))
      return
    }
    if (reading) {
      loadReadingSeries(reading)
      return
    }
    const type = next === LOGISTIQUE_EVALUATION_DOMAIN
      ? logistiqueEvaluationType(diploma ?? currentDiploma ?? 'AFP', currentDiploma ? activeBlock.exerciseType : '')
      : firstTypeFor(next)
    const first = firstFlePage(next,type)
    if (replacesDocument) {
      selectConfigPage(0)
      setPages([{ ...defaultPage(next), ...first, ...spacingForType(type.id, next), domain: next }])
    } else {
      updatePage({ domain: next, ...first })
    }
    if (
      next === 'français' ||
      next === 'gattegno' ||
      isFleDomain(next) || next === 'grammaire' ||
      next === 'vocabulaire' ||
      next === 'acm' ||
      next === 'jeux' ||
      next === 'calligraphie'
    ) {
      setInstitutional((current) =>
        current.course === 'Mathématiques' || current.course === 'Logistique' || isFleDomain(next) && current.course === 'Sciences et santé' ? { ...current, course: 'Français' } : current,
      )
    }
    if (isLogistiqueDomain(next) || next === LOGISTIQUE_PQ_DOMAIN) {
      setInstitutional(current => ['Mathématiques', 'Français', 'Sciences et santé'].includes(current.course)
        ? { ...current, course: 'Logistique' } : current)
    }
    if (next === LOGISTIQUE_PQ_DOMAIN) {
      setEvalMode(false)
      setMode('student')
    }
    if (next === 'logique' || next === 'algèbre' || next === 'géométrie') {
      setInstitutional((current) =>
        current.course === 'Logistique' || (next === 'logique' && current.course === 'Français')
          ? { ...current, course: 'Mathématiques' } : current,
      )
    }
    if (
      next === 'acm' ||
      next === 'jeux' ||
      next === 'calligraphie' ||
      next === 'grammaire'
    ) {
      setEvalMode(false)
      setMode('student')
    }
  }

  // Si le domaine actif n’est plus autorisé (grants admin), basculer.
  useEffect(() => {
    if (accountCanAccessDomain(accessAccount, activePage.domain)) return
    const fallback = allowedDomains[0]
    if (!fallback) return
    changeDomain(fallback)
    // eslint-disable-next-line react-hooks/exhaustive-deps -- bascule unique sur domaine / droits
  }, [accessAccount, activePage.domain, allowedDomains])

  // Soutien FR : migrer les anciens topics voyelle (soutien-a…) vers le thème Voyelles.
  useEffect(() => {
    if (activePage.domain !== 'soutien-fr' || isSchoolGrammar(activeBlock.topic)) return
    const sel = resolveSoutienSelection(activeBlock.topic, activeBlock.exerciseType)
    if (!sel) return
    if (activeBlock.topic === sel.theme.id) return
    const kind = parseSoutienType(activeBlock.exerciseType)?.kind ?? 'mots'
    const nextId = soutienExerciseTypeId(sel.sound.bankId, kind)
    if (!exerciseTypeById[nextId]) return
    updatePage({ topic: sel.theme.id, exerciseType: nextId })
    // eslint-disable-next-line react-hooks/exhaustive-deps -- normalisation ponctuelle du topic
  }, [activePage.domain, activeBlock.topic, activeBlock.exerciseType])

  function changeTopic(topic: string, typeId?: string) {
    setDomainError(false)
    if (activePage.domain === 'soutien-fr' && isSchoolGrammar(topic) &&
        banksFor('grammaire').some(bank => !bank.ready())) {
      setRequested({ next: 'grammaire', schoolTopic: topic })
      return
    }
    setRequested(undefined)
    if (accessAccount === 'full' && isAdditionActivity({ topic })) return
    if (activePage.domain === 'tpf' && worksheets.some((sheet) => sheet.domain === 'tpf' && tpfPlacementTask(sheet.exerciseType))) {
      const index = worksheets.findIndex((sheet) => sheet.domain === 'tpf' && sheet.topic === topic &&
        (typeId == null || sheet.exerciseType === typeId))
      if (index >= 0) {
        setSheetIndex(index)
        setBlockIndex(0)
        return
      }
    }
    const editedReference = isMathReferenceType(activeBlock.exerciseType) && activeBlock.libreItems?.length
    const editedFigure = isTransformationExercise(activeBlock.exerciseType) && activeBlock.coordLibre && activeBlock.coordMarks?.length
    if (topic !== activeBlock.topic && (editedReference || editedFigure) &&
        !window.confirm('Changer de thème remplacera les modifications de cette activité. Continuer ?')) return
    if (isLogistiqueDomain(activePage.domain)) {
      const source = logistiqueTypeForDomain(activeBlock.exerciseType, activePage.domain)
      const subtheme = logistiqueSubthemes(topic).find((entry) => entry.domain === source?.domain)
      const type = subtheme && logistiqueTypeForSubtheme(subtheme.id, activeBlock.exerciseType)
      if (!type) return
      if ((activeBlock.libreItems?.length || Object.keys(activeBlock.logistiqueWorkshop?.edits ?? {}).length) &&
        !window.confirm('Changer de thème remplacera les modifications de cette activité. Continuer ?')) return
      updatePage(applyType(type, activeBlock))
      return
    }
    if (activePage.domain === 'calligraphie') {
      const kind = isCalliPhrasesType(activeBlock.exerciseType) ? 'calli-phrases' : 'calli-mots'
      const type = { ...exerciseTypeById[kind]!, topic }
      const frTopic = frTopicFromCalliTopic(topic)
      const subgroup = frTopic ? defaultVocabSubgroup(frTopic) : undefined
      updatePage({
        topic,
        ...applyType(type, { ...activeBlock, topic, vocabSubgroup: subgroup, calliText: undefined }),
        vocabSubgroup: subgroup,
      })
      return
    }
    if (activePage.domain === 'jeux') {
      const kind = isJeuxType(activeBlock.exerciseType) ? activeBlock.exerciseType : 'jeux-vocabulaire'
      const type = { ...exerciseTypeById[kind]!, topic }
      updatePage({
        topic,
        ...applyType(type, { ...activeBlock, topic, gameTopic: undefined, gameEntries: undefined, gameText: undefined, gameSelectedIds: undefined }),
      })
      return
    }
    if (activePage.domain === 'soutien-fr' && isSchoolGrammar(topic)) {
      updatePage(applyType(firstTypeFor('grammaire', topic), activeBlock))
      return
    }
    if (activePage.domain === 'soutien-fr' || activePage.domain === 'alphabetisation') {
      if (topic === soutienSelection?.theme.id) return
      const theme = activePage.domain === 'soutien-fr' ? soutienThemeById(topic) : alphaThemeById(topic)
      const letter = theme?.letters[0]
      const sound = letter?.sounds[0]
      if (theme && letter && sound) selectReadingSeries({ theme, letter, sound })
      return
    }
    if (activePage.domain === 'grammaire') {
      const subs = subthemesForTopicAll(topic)
      const sub = subs[0]
      const theoryId = sub?.theoryTypeIds[0]
      const firstPractice = sub
        ? GRAM_EXERCISE_KINDS.map((k) => gramExerciseTypeId(sub.id, k.id)).find(
            (id) => exerciseTypeById[id],
          )
        : undefined
      const type =
        (theoryId ? exerciseTypeById[theoryId] : undefined) ??
        (firstPractice ? exerciseTypeById[firstPractice] : undefined) ??
        firstTypeFor('grammaire', topic)
      updatePage({ topic, ...applyType(type) })
      return
    }
    if (isFleDomain(activePage.domain)) {
      const type = firstTypeFor(activePage.domain, topic)
      updatePage(firstFlePage(activePage.domain,type))
      return
    }
    const type =
      typesForTopic(topic, activePage.domain === 'français' ? (activeBlock.track ?? 'voc') : undefined)[0] ??
      firstTypeFor(activePage.domain, topic, activeBlock.track)
    updatePage({ topic, ...applyType(type) })
  }

  function changeGramSubtheme(subId: string) {
    if (activePage.domain !== 'grammaire' && !isSchoolGrammar(activeBlock.topic)) return
    const found =
      subthemesForTopicAll(activeBlock.topic).find((s) => s.id === subId) ??
      resolveGramSubthemeAll(activeBlock.topic, `gram-ex-${subId}-fill-conj`)
    if (!found || found.id !== subId) return
    const theoryId = found.theoryTypeIds[0]
    const firstPractice = [grammarCoTypeId(found.id), ...GRAM_EXERCISE_KINDS.map((kind) =>
      gramExerciseTypeId(found.id, kind.id),
    )].find((id) => exerciseTypeById[id])
    const type =
      (theoryId ? exerciseTypeById[theoryId] : undefined) ??
      (firstPractice ? exerciseTypeById[firstPractice] : undefined)
    if (!type) return
    updatePage({ ...applyType(type, { ...activeBlock, topic: found.topic }) })
  }

  function changeSoutienLetter(letterId: string) {
    if (!soutienSelection || letterId === soutienSelection.letter.id) return
    const letter = soutienSelection.theme.letters.find((entry) => entry.id === letterId)
    const sound = letter?.sounds[0]
    if (letter && sound) selectReadingSeries({ theme: soutienSelection.theme, letter, sound })
  }

  function changeSoutienSound(soundId: string) {
    if (!soutienSelection || soundId === soutienSelection.sound.id) return
    const sound = soutienSelection.letter.sounds.find((entry) => entry.id === soundId)
    if (sound) selectReadingSeries({ ...soutienSelection, sound })
  }

  return {
    createNextExerciseBlock,
    addPage,
    removePage,
    removeExerciseOnPage,
    addExerciseOnPage,
    addTheoryBeforeExercise,
    changeDomain, domainLoading: requested?.next ?? displaying, domainError,
    cancelDomain: requested ? () => setRequested(undefined) : undefined,
    changeTopic,
    changeSoutienLetter,
    changeSoutienSound,
    prepareSheet,
    generateSheet,
    changeGramSubtheme,
  }
}
