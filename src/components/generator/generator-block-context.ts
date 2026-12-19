import { fleSourceDomain } from '@/fle/domains'
import { FRACTION_STRIPS } from '@/math/fraction-exercises'
import { FIGURE_PROPERTIES } from '@/math/figures-school'
import { geometryStoryQuestionLimit, isGeometryStoryProblem } from '@/math/geometry-story-problems'
import { isSingleMeasurementScene } from '@/math/measurement-pictures'
import { PERCENTAGE_BENCHMARKS } from '@/math/percentage-practice'
import { PROPORTION_TABLE } from '@/math/proportion-worksheet'
import { READ_TEMPERATURE, RELATIVE_LINE, TEMPERATURE_VARIATION } from '@/math/relative-practice'
import { DECIMAL_EQUAL_RESULTS, FRACTION_CHOICE_TRACK, FRACTION_NUMBER_LINE, FRACTION_PARTITION, isDecimalSurfaceCalculation } from '@/math/worksheet-practice'
import { BASE_TEN_EXCHANGES, COLOR_BEAMS_MAX_DISCS, colorBeamsVariant, comparisonWorkshopVariant, NUMBER_PLACEMENT_MAX_QUESTIONS } from '@/math/numeracy-workshop'
import { isLogistiqueReferenceType, logistiquePresentationFor, logistiqueType } from '@/logistique/catalog'
import { logistiqueModuleCapacities } from '@/logistique/generate'
import { LOGISTIQUE_PQ_DOMAIN } from '@/logistique/domains'
import { logistiquePqExerciseType, logistiquePqInterviewDocuments, logistiquePqInterviewSubject } from '@/logistique-pq/catalog'
import { isOralComprehensionExercise } from '@/components/generator/page-helpers'
import { grammarEligibleCount } from '@/grammaire/curriculum/generate'
import { maxQuestionsFor } from '@/components/generator/generator-derived'
import { APPLE_TREE_LETTERS, CONFETTI_BOWL_LETTERS, COUNT_COLLECTIONS, COUNT_COLLECTION_SUPPORT_MAX, COUNT_TEN_GROUP_MAX, countingCollectionQuestionLimit, isCountingCollectionSupportTemplate } from '@/math/counting-collections'
import { cscQuestionLimit } from '@/tcm-csc/catalog'
import { groupedProblemQuestionLimit } from '@/math/grouped-problems'
import {
  defaultCalliPhraseCount,
  defaultCalliWordCount,
  isCalliPhrasesType,
  normalizeCalliFields,
  parseCalliLines,
} from '@/calligraphie/defaults'
import { frTopicFromCalliTopic, isCalliLibreTopic } from '@/calligraphie/topics'
import {
  defaultVocabSelected,
  defaultVocabSubgroup,
  isVocabLearnType,
  isVocabPoolType,
  isVocabProductionType,
  vocabLearnWordsFor,
  vocabSubgroupsFor,
  type VocabWordEntry,
} from '@/francais/vocab-learn'
import { isGrammarTheoryType } from '@/francais/grammar-theory'
import { isGrammaireExerciseType, isGrammaireTheoryType } from '@/grammaire/types'
import {
  resolveGramSubthemeAll,
  subthemesForTopicAll,
} from '@/grammaire/exercises'
import { soutienBankById } from '@/francais/soutien/banks'
import { audioOrderKind, defaultAudioOrderCapacity } from '@/francais/soutien/audio-order'
import { type1WordPool, type1Words } from '@/francais/soutien/generate'
import { parseAlphaType } from '@/alphabetisation/kinds'
import { resolveAlphaSelection } from '@/alphabetisation/themes'
import { parseSoutienType } from '@/francais/soutien/kinds'
import { resolveSoutienSelection } from '@/francais/soutien/themes'
import {
  composerGivenCount,
  composerPointCapacity,
  isReperageCadrans,
  isReperageComposer,
  isReperageConstruire,
  isReperageDroites,
  isReperageFormes,
  isReperagePage,
  resolveAxesGrid,
} from '@/math/coord-reperage'
import {
  isTransformationCentrale,
  isTransformationExercise,
} from '@/math/coord-transformations'
import { DIFFICULTY_OPTIONS } from '@/math/difficulty'
import { isCfrGuidedType } from '@/math/cfr-guided-practice'
import { exerciseTypeById, isQuadExercise } from '@/math/catalog'
import { santeDefinitionFormatFor } from '@/sante/pratique-catalogue'
import { isBodyListening, SANTE_PAIN_FORM_TYPE, santePracticeForType } from '@/sante/catalog'
import { isSanteOrderType } from '@/sante/phrases'
import { anatomyVocabulary } from '@/sante/anatomie'
import { santePracticeMaxCount } from '@/sante/pratique'
import { BODY_GAME_QUESTION_COUNT, BODY_GAME_TYPE } from '@/sante/jeu-corps'
import { santeReadingBank } from '@/sante/reading'
import {
  AREA_QUAD_FIGURES,
  PERI_QUAD_FIGURES,
  VOLUME_QUAD_FIGURES,
} from '@/math/mesures'
import { isTpfFamilyDomain, tcfNiveauForConfig } from '@/tcf/catalog'
import { isTpmDomain } from '@/tpm/test'
import { isTcmCfrDomain } from '@/tcm-cfr/test'
import { isTpmFamilyConsignesType } from '@/tpm/informations'
import { defaultEntriesFor } from '@/jeux/defaults'
import { entriesToText } from '@/jeux/parse'
import { templateFor } from '@/jeux/templates'
import type { ExerciseBlock, PageConfig, WorksheetPage } from '@/math/types'

/** Drapeaux et dérivés du bloc / page actifs (purs). */
export function deriveBlockContext(
  activePage: PageConfig,
  activeBlock: ExerciseBlock,
  activeSheet: WorksheetPage | undefined,
  safeBlockIndex: number,
  questionsOverflow: boolean,
) {
const isReperage = isReperagePage(activeBlock.exerciseType) && !isCfrGuidedType(activeBlock.exerciseType)
const isPhraseChart =
  activeBlock.topic === 'phrase-tableaux' || activeBlock.exerciseType.startsWith('phrase-tableau-')
const isVocabLearn = isVocabLearnType(activeBlock.exerciseType)
const isVocabPool = isVocabPoolType(activeBlock.exerciseType)
const isVocabProd = isVocabProductionType(activeBlock.exerciseType)
const isGramTheory =
  isGrammarTheoryType(activeBlock.exerciseType) ||
  isGrammaireTheoryType(activeBlock.exerciseType)
const isGrammaireDomain = fleSourceDomain(activePage.domain, activeBlock.exerciseType) === 'grammaire'
const isGrammaireExercise =
  isGrammaireDomain && isGrammaireExerciseType(activeBlock.exerciseType)
const isLogique = activePage.domain === 'logique'
const gramSubthemes = isGrammaireDomain ? subthemesForTopicAll(activeBlock.topic) : []
const gramSubtheme = isGrammaireDomain
  ? resolveGramSubthemeAll(activeBlock.topic, activeBlock.exerciseType)
  : undefined
const isPhraseDomain = activePage.domain === 'gattegno'
const isJeuxDomain = activePage.domain === 'jeux'
const isCalliDomain = activePage.domain === 'calligraphie'
const isSoutienFr = activePage.domain === 'soutien-fr' && !isGrammaireDomain
const isAlphabetisation = activePage.domain === 'alphabetisation'
const isTpm = isTpmDomain(activePage.domain)
const isTcmCfr = isTcmCfrDomain(activePage.domain)
const isTcmCsc = activePage.domain === 'tcm-csc'
/** TPM / TCM CFR / TCM CSC : test multi-pages packé, UI simplifiée + mode libre dédié. */
const isTpmLike = isTpm || isTcmCfr || isTcmCsc
const isTcf = isTpfFamilyDomain(activePage.domain)
/** Page 1 Informations (TPM / CFR / CSC) : pas de Questions ni Colonnes. */
const isTpmInfoPage = isTpmFamilyConsignesType(activeBlock.exerciseType)
const tcfNiveau = tcfNiveauForConfig(activePage.domain, activeBlock.difficulty)
const soutienParsed = isSoutienFr
  ? parseSoutienType(activeBlock.exerciseType)
  : isAlphabetisation
    ? parseAlphaType(activeBlock.exerciseType)
    : null
const alphaParsed = isAlphabetisation ? parseAlphaType(activeBlock.exerciseType) : null
const soutienKind = soutienParsed?.kind
const soutienSelection = isSoutienFr
  ? resolveSoutienSelection(activeBlock.topic, activeBlock.exerciseType)
  : isAlphabetisation
    ? resolveAlphaSelection(activeBlock.topic, activeBlock.exerciseType)
    : null
const isSoutienMots = soutienKind === 'mots'
const isSoutienMotsMeles = soutienKind === 'mots-meles'
const isSoutienCompleter = soutienKind === 'completer'
const isSoutienEcouter =
  soutienKind === 'ecouter' ||
  soutienKind === 'ecouter-image' ||
  soutienKind === 'syllabe-son' ||
  soutienKind === 'syllabe-son-qr' ||
  soutienKind === 'lettres-phrase'
const isSoutienRelier = soutienKind === 'relier'
const isSoutienLignes =
  soutienKind === 'lettres' ||
  soutienKind === 'lettres-maj' ||
  soutienKind === 'lettres-min' ||
  soutienKind === 'syllabes' ||
  soutienKind === 'syllabes-cv' ||
  soutienKind === 'syllabes-long'
/** Types 4–11 / 15 : le champ compte des mots (pas des « questions » génériques). */
const isMarkLetter = soutienKind === 'souligner-maj' || soutienKind === 'souligner-min'
const isSoutienMotsCount =
  isMarkLetter ||
  soutienKind === 'relier' ||
  soutienKind === 'completer' ||
  soutienKind === 'ecouter' ||
  soutienKind === 'ecouter-image' ||
  soutienKind === 'syllabe-son' ||
  soutienKind === 'syllabe-son-qr' ||
  soutienKind === 'lettres-phrase' ||
  soutienKind === 'determinants' ||
  soutienKind === 'dictee' ||
  soutienKind === 'dictee-mots' ||
  soutienKind === 'associer-audio' ||
  soutienKind === 'associer-image' ||
  soutienKind === 'associer-syllabe' ||
  soutienKind === 'syllabes-prononcer'
/** Type 6 / 8 / 9 : colonnes (Alpha type 6 = 2–3 ; sinon 1–3). */
const isSoutienCols123 =
  soutienKind === 'completer' ||
  soutienKind === 'ecouter' ||
  soutienKind === 'syllabe-son' ||
  soutienKind === 'syllabe-son-qr'
/** Type 7 : grille images 3–5 colonnes. */
const isSoutienCols345 = soutienKind === 'ecouter-image'
/** Type 1 Alpha : 12 mots sur 3 ou 4 colonnes. */
const isAlphaMotsCols = isAlphabetisation && soutienKind === 'mots'
/** Types 10–11 Alpha : lecture de syllabes 4 / 5 / 6 colonnes. */
const isAlphaSyllabeTableCols =
  isAlphabetisation &&
  (soutienKind === 'syllabes-cv' || soutienKind === 'syllabes-long')
/** Type 12 Alpha : prononcer 1 ou 2 colonnes. */
const isAlphaPrononcerCols = isAlphabetisation && soutienKind === 'syllabes-prononcer'
/** Types sans option colonnes. */
const hideColumnsOption =
  isGeometryStoryProblem(activeBlock.exerciseType) ||
  [DECIMAL_EQUAL_RESULTS, FIGURE_PROPERTIES, PERCENTAGE_BENCHMARKS, PROPORTION_TABLE, READ_TEMPERATURE, RELATIVE_LINE, TEMPERATURE_VARIATION].includes(activeBlock.exerciseType) || isDecimalSurfaceCalculation(activeBlock.exerciseType) ||
  isSingleMeasurementScene(activeBlock.exerciseType) ||
  [FRACTION_CHOICE_TRACK, FRACTION_NUMBER_LINE, FRACTION_PARTITION, FRACTION_STRIPS].includes(activeBlock.exerciseType) ||
  activeBlock.exerciseType === BASE_TEN_EXCHANGES || activeBlock.exerciseType === 'nombres-groupements' ||
  (fleSourceDomain(activePage.domain, activeBlock.exerciseType) === 'santé' && activeBlock.exerciseType !== SANTE_PAIN_FORM_TYPE) ||
  isPhraseDomain ||
  isTransformationExercise(activeBlock.exerciseType) ||
  Boolean(isGrammaireDomain && activeBlock.grammarLevel) ||
  soutienKind === 'lettres-maj' ||
  soutienKind === 'lettres-min' ||
  isMarkLetter ||
  soutienKind === 'lettres' ||
  soutienKind === 'syllabes' ||
  soutienKind === 'associer-syllabe' ||
  soutienKind === 'associer-audio' ||
  soutienKind === 'associer-image' ||
  soutienKind === 'mots' && !isAlphabetisation
const soutienBank =
  isSoutienFr || isAlphabetisation
    ? soutienBankById(
        soutienParsed?.bankId ??
          alphaParsed?.bankId ??
          soutienSelection?.sound.bankId ??
          'a',
      )
    : undefined
const soutienType1Words = soutienBank ? type1Words(soutienBank) : []
/** Pool complet du son (au-delà des 16 défauts) pour le mode libre type 1. */
const soutienType1WordPool = soutienBank ? type1WordPool(soutienBank) : []
const calliFrTopic = isCalliDomain ? frTopicFromCalliTopic(activeBlock.topic) : undefined
const calliIsLibre = isCalliDomain && isCalliLibreTopic(activeBlock.topic)
const calliIsPhrases = isCalliDomain && isCalliPhrasesType(activeBlock.exerciseType)
const vocabSubgroups = isVocabPool
  ? vocabSubgroupsFor(activeBlock.topic)
  : calliFrTopic
    ? vocabSubgroupsFor(calliFrTopic)
    : []
const activeVocabSubgroup =
  activeBlock.vocabSubgroup ??
  vocabSubgroups[0]?.id ??
  (calliFrTopic ? defaultVocabSubgroup(calliFrTopic) : defaultVocabSubgroup(activeBlock.topic))
const vocabBankWords = isVocabPool
  ? vocabLearnWordsFor(activeBlock.topic, activeVocabSubgroup)
  : calliFrTopic
    ? vocabLearnWordsFor(calliFrTopic, activeVocabSubgroup)
    : []
const vocabCustomWords = (activeBlock.vocabCustomEntries ?? []) as VocabWordEntry[]
const vocabLearnWords = [...vocabBankWords, ...vocabCustomWords].sort((a, b) =>
  a.label.localeCompare(b.label, 'fr'),
)
const vocabSelectedIds =
  activeBlock.vocabSelected ??
  (isVocabPool
    ? defaultVocabSelected(
        activeBlock.topic,
        activeBlock.vocabRows ?? 3,
        activeBlock.vocabCols ?? 3,
        activeVocabSubgroup,
      )
    : [])
const usesCefrLevel =
  (isVocabPool && !isVocabLearn) ||
  isCalliDomain ||
  activeBlock.exerciseType.includes('-com-ecrite') ||
  activeBlock.exerciseType.includes('-com-orale')
const vocabDifficultyOptions = usesCefrLevel
  ? [
      { value: 'facile' as const, label: 'A1 · Simple' },
      { value: 'moyen' as const, label: 'A2 · Moyen' },
      { value: 'avance' as const, label: 'B1 · Avancé' },
    ]
  : DIFFICULTY_OPTIONS
const calliDefaultCount = calliIsPhrases
  ? defaultCalliPhraseCount(activeBlock.calliSize)
  : defaultCalliWordCount(activeBlock.calliSize)
const calliFields = normalizeCalliFields(parseCalliLines(activeBlock.calliText), calliDefaultCount)
const jeuxTemplate = isJeuxDomain ? templateFor(activeBlock.exerciseType) : null
const jeuxText =
  activeBlock.gameText ??
  entriesToText(activeBlock.exerciseType, activeBlock.gameEntries ?? defaultEntriesFor(activeBlock.exerciseType))
const isCadrans = isReperageCadrans(activeBlock.exerciseType)
const isComposer = isReperageComposer(activeBlock.exerciseType)
const isFormes = isReperageFormes(activeBlock.exerciseType)
const isDroites = isReperageDroites(activeBlock.exerciseType)
const isConstruire = isReperageConstruire(activeBlock.exerciseType)
const isTransform = isTransformationExercise(activeBlock.exerciseType)
const isTransformCentrale = isTransformationCentrale(activeBlock.exerciseType)
const composerCapacity = isComposer ? composerPointCapacity(resolveAxesGrid(activeBlock)) : undefined
const baseMaxQuestions = composerCapacity === undefined ? maxQuestionsFor({
  isComposer,
  isFormes,
  isTransform,
  isReperage,
  soutienKind,
}) : composerCapacity - composerGivenCount(activeBlock, composerCapacity)
const activeSheetBlock = activeSheet?.blocks.find((block, index) => (block.sourceBlockIndex ?? index) === safeBlockIndex)
const logistics = logistiqueType(activeBlock.exerciseType)
const logisticsCap = logistics && !isLogistiqueReferenceType(logistics.id) ?
  activeBlock.logistiqueEvaluation?.mode === 'histoire' && activeSheetBlock?.bankQuestionCap !== undefined
    ? activeSheetBlock.bankQuestionCap
    : [...logistiqueModuleCapacities(
      logistics, activeBlock.logistiqueSelection?.modules ?? [logistics.module], activeBlock.logistiqueBankRevision,
      logistiquePresentationFor(activeBlock),
    ).values()].reduce((sum, count) => sum + count, 0)
  : undefined
const bankQuestionCap = logisticsCap ?? activeSheetBlock?.bankQuestionCap
const syllablePairCap = isSoutienRelier && bankQuestionCap !== undefined ? Math.max(1, bankQuestionCap) : undefined
const alphaWordBankCap = (isMarkLetter || soutienKind === 'dictee-mots' || soutienKind === 'ordre-phrases' ||
  soutienKind === 'lire-grille' || soutienKind === 'lire-cursive') && bankQuestionCap !== undefined
  ? Math.max(1, Math.min(baseMaxQuestions, bankQuestionCap)) : undefined
const audioSeriesCap = soutienBank && audioOrderKind(soutienKind) ? Math.max(1, defaultAudioOrderCapacity(soutienBank, soutienKind)) : undefined
const santePractice = santePracticeForType(activeBlock.exerciseType)
const pqMaxQuestions = activePage.domain === LOGISTIQUE_PQ_DOMAIN
  ? logistiquePqInterviewDocuments.has(activeBlock.exerciseType)
    ? logistiquePqInterviewSubject(activeBlock.exerciseType, activeBlock.logistiquePqInterviewSubject).questions.length
    : logistiquePqExerciseType(activeBlock.exerciseType)?.maxCount
  : undefined
const maxQuestions = pqMaxQuestions ?? (logisticsCap === undefined ? undefined : Math.max(1, logisticsCap))
  ?? (santeReadingBank(activeBlock.exerciseType) ? bankQuestionCap : undefined)
  ?? (isSanteOrderType(activeBlock.exerciseType) ? Math.max(1, bankQuestionCap ?? 20) : undefined)
  ?? (activeBlock.exerciseType === BODY_GAME_TYPE ? BODY_GAME_QUESTION_COUNT : undefined)
  ?? (isBodyListening(activeBlock.exerciseType) ? (activeBlock.santeListeningTrack === 'phrases' ? anatomyVocabulary.corps.length : 3) : undefined)
  ?? (santePractice ? santePracticeMaxCount({ ...santePractice, kind: santePractice.kind === 'definition'
    ? santeDefinitionFormatFor(activeBlock.santeDefinitionFormat) : santePractice.kind }) : undefined)
  ?? (activeBlock.exerciseType === COUNT_COLLECTIONS && isCountingCollectionSupportTemplate(activeBlock.countingCollectionTemplate) ? COUNT_COLLECTION_SUPPORT_MAX : undefined)
  ?? (activeBlock.exerciseType === COUNT_COLLECTIONS && activeBlock.countingCollectionTemplate === 'pommier-le-plus-charge' ? APPLE_TREE_LETTERS.length : undefined)
  ?? (activeBlock.exerciseType === COUNT_COLLECTIONS && activeBlock.countingCollectionTemplate === 'groupes-de-dix' ? COUNT_TEN_GROUP_MAX : undefined)
  ?? (activeBlock.exerciseType === COUNT_COLLECTIONS && activeBlock.countingCollectionTemplate === 'bols-de-confettis' ? CONFETTI_BOWL_LETTERS.length : undefined)
  ?? (activeBlock.exerciseType === COUNT_COLLECTIONS ? countingCollectionQuestionLimit(activeBlock.countingCollectionTemplate) : undefined)
  ?? (colorBeamsVariant(activeBlock.exerciseType, activeBlock.numeracyVariant) ? COLOR_BEAMS_MAX_DISCS : undefined)
  ?? (comparisonWorkshopVariant(activeBlock.exerciseType, activeBlock.numeracyVariant) === 'place' ? NUMBER_PLACEMENT_MAX_QUESTIONS : undefined)
  ?? geometryStoryQuestionLimit(activeBlock.exerciseType, activeBlock.geometryWorkshopVariant, activeBlock.problemSelection)
  ?? groupedProblemQuestionLimit(activeBlock.exerciseType, activeBlock.problemSelection)
  ?? exerciseTypeById[activeBlock.exerciseType]?.maxCount
  ?? cscQuestionLimit(activeBlock.exerciseType)
  ?? audioSeriesCap
  ?? syllablePairCap
  ?? alphaWordBankCap
  ?? (isGrammaireDomain && activeBlock.grammarLevel
  ? Math.max(1,Math.min(50,grammarEligibleCount(activeBlock)))
  : activePage.domain === 'gattegno' && bankQuestionCap != null
  ? Math.min(baseMaxQuestions, bankQuestionCap)
  : baseMaxQuestions)
const bankOverflow =
  Boolean(bankQuestionCap != null) &&
  (isOralComprehensionExercise(activeBlock.exerciseType) ||
    activeBlock.exerciseType.includes('-com-ecrite')) &&
  activeBlock.count > (bankQuestionCap ?? 0)
const questionsInputOverflow = questionsOverflow || bankOverflow
  const isQuadType = isQuadExercise(activeBlock.exerciseType)
  const isNumberLibreDomain = activePage.domain === 'algèbre' || activePage.domain === 'géométrie'
  const quadPool = activeBlock.exerciseType.startsWith('volumes-')
    ? VOLUME_QUAD_FIGURES
    : activeBlock.exerciseType.startsWith('aires-')
      ? AREA_QUAD_FIGURES
      : PERI_QUAD_FIGURES

  return {
    isReperage,
    isPhraseChart,
    isVocabLearn,
    isVocabPool,
    isVocabProd,
    isGramTheory,
    isGrammaireDomain,
    isGrammaireExercise,
    isLogique,
    gramSubthemes,
    gramSubtheme,
    isPhraseDomain,
    isJeuxDomain,
    isCalliDomain,
    isSoutienFr,
    isAlphabetisation,
    isTpm,
    isTcmCfr,
    isTcmCsc,
    isTpmLike,
    isTcf,
    isTpmInfoPage,
    tcfNiveau,
    soutienParsed,
    soutienKind,
    soutienSelection,
    isSoutienMots,
    isSoutienMotsMeles,
    isSoutienCompleter,
    isSoutienEcouter,
    isSoutienRelier,
    isSoutienLignes,
    isSoutienMotsCount,
    isSoutienCols123,
    isSoutienCols345,
    isAlphaMotsCols,
    isAlphaSyllabeTableCols,
    isAlphaPrononcerCols,
    hideColumnsOption,
    soutienBank,
    soutienType1Words,
    soutienType1WordPool,
    calliFrTopic,
    calliIsLibre,
    calliIsPhrases,
    vocabSubgroups,
    activeVocabSubgroup,
    vocabBankWords,
    vocabCustomWords,
    vocabLearnWords,
    vocabSelectedIds,
    usesCefrLevel,
    vocabDifficultyOptions,
    calliDefaultCount,
    calliFields,
    jeuxTemplate,
    jeuxText,
    isCadrans,
    isComposer,
    isFormes,
    isDroites,
    isConstruire,
    isTransform,
    isTransformCentrale,
    maxQuestions,
    activeSheetBlock,
    bankQuestionCap,
    bankOverflow,
    questionsInputOverflow,
    isQuadType,
    isNumberLibreDomain,
    quadPool,
  }
}
