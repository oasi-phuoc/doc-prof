import { PRIORITY_PLACE_GROUPS, priorityPlacementDefaults } from '@/math/priority-calculation'
import { logistiqueType } from '@/logistique/catalog'
import { isSanteType } from '@/sante/types'
import { SANTE_BODY_LISTEN_TYPE, santePracticeForType } from '@/sante/catalog'
import { BODY_GAME_QUESTION_COUNT, BODY_GAME_TYPE } from '@/sante/jeu-corps'
import { isSchoolKind } from '@/vie-scolaire/catalog'
import { isSocieteCoType } from '@/societe/types'
import { logistiqueEligibleCount } from '@/logistique/generate'
import {
  isCalliPhrasesType,
} from '@/calligraphie/defaults'
import {
  DEFAULT_CALLI_FONT,
  DEFAULT_CALLI_SIZE,
} from '@/calligraphie/fonts'
import {
  initialCalliText,
  isCalligraphieType,
} from '@/calligraphie/generate'
import { frTopicFromCalliTopic } from '@/calligraphie/topics'
import { frTopicFromJeuxTopic, isJeuxLibreTopic } from '@/jeux/topics'
import {
  defaultVocabSelected,
  defaultVocabSubgroup,
  isVocabLearnType,
  isVocabPoolType,
  isVocabProductionType,
  vocabLearnWordsFor,
} from '@/francais/vocab-learn'
import { isGrammarTheoryType } from '@/francais/grammar-theory'
import { parseGramExerciseType } from '@/grammaire/exercises/subthemes'
import { defaultGrammarPilot, grammarUsesGradedDefault } from '@/grammaire/curriculum/registry'
import { QUI_SUIS_JE_DEFAULT_COUNT, isQuiSuisJeKind } from '@/grammaire/exercises/qui-suis-je'
import {
  NATIONALITE_DEFAULT_COUNT,
  isNationaliteKind,
} from '@/grammaire/exercises/nationalite'
import {
  PROVENANCE_DEFAULT_COUNT,
  isProvenanceKind,
} from '@/grammaire/exercises/provenance'
import {
  FAMILLE_DEFAULT_COUNT,
  isFamilleKind,
} from '@/grammaire/exercises/famille'
import { isGrammaireExerciseType, isGrammaireTheoryType } from '@/grammaire/types'
import { isGrammarCoType, grammarCoThemeForType } from '@/grammaire/exercises/co-themes'
import { defaultGrammarCoLevel, grammarCoEntries } from '@/grammaire/exercises/co-bank'
import { isGrammarReadingType } from '@/grammaire/exercises/reading-types'
import { parseAlphaType } from '@/alphabetisation/kinds'
import { parseSoutienType } from '@/francais/soutien/kinds'
import { defaultThemeGameContent, isGameBankType } from '@/jeux/bank'
import { defaultEntriesFor } from '@/jeux/defaults'
import { DEFAULT_GAME_FONT_SIZE } from '@/jeux/font-size'
import { entriesToText } from '@/jeux/parse'
import { isJeuxType } from '@/jeux/templates'
import {
  AXES_DEFAULT_COLS, ISOMETRY_GRID_SIZE, READING_GRID_CELL_MM, READING_GRID_SIZE,
  AXES_DEFAULT_ROWS,
  DEFAULT_CELL_MM,
  DEFAULT_FORMES_CELL_MM,
  DEFAULT_UNIT_SQUARES,
  isReperageCadrans,
  isReperageConstruire,
  isReperageDroites,
  isReperageFormes,
} from '@/math/coord-reperage'
import { isTransformationExercise } from '@/math/coord-transformations'
import { isDraftPadExercise } from '@/math/catalog'
import { COUNT_COLLECTIONS, DEFAULT_COUNTING_COLLECTION_TEMPLATE } from '@/math/counting-collections'
import type { ExerciseBlock, ExerciseType } from '@/math/types'
import { tcfPeSlotDefaults } from '@/tcf/pe-defaults'
import { tcfNiveauFromDifficulty } from '@/tcf/catalog'

/**
 * Relâche le contenu figé par le mode libre.
 * Sans ça, après sortie du panneau libre, refresh et changement de type
 * restent bloqués (libreItems / tcfExercise / banques soutien écrasent le tirage).
 */
export function clearLibreContentFreeze(): Partial<ExerciseBlock> {
  return {
    libreItems: undefined,
    a5RightLibre: undefined,
    libreInstruction: undefined,
    santeMatchEdits: undefined,
    tcfExercise: undefined,
    grammarScenarioExercises: undefined,
    grammarCoStatementSelection: undefined,
    tcfBankId: undefined,
    tcfAudioSlots: undefined,
    tcfQuestionCount: undefined,
    tcfQuestionPoints: undefined,
    tcfAudioPickMode: undefined,
    tcfPointsDetail: undefined,
    soutienMotsLibre: false,
    soutienMotsEntries: undefined,
    soutienCompleterLibre: false,
    soutienCompleterEntries: undefined,
  }
}

export function applyType(type: ExerciseType, prev?: ExerciseBlock): Partial<ExerciseBlock> {
  const santePractice = santePracticeForType(type.id)
  const logisticsKind = logistiqueType(type.id)?.kind
  const isProblem = type.id.includes('problemes') || logisticsKind === 'maths'
  const isOpTable =
    type.id.startsWith('addition-tableau') || type.id.startsWith('soustraction-tableau')
  const isDecompose = type.id.endsWith('-decompose')
  const isEquation = type.id.startsWith('equations-')
  const isLongMul = type.id.startsWith('multiplication-2chiffres')
  const isDivisionCol = type.id.startsWith('division-colonne')
  const isLectureDense = type.id.endsWith('-entourer') || type.id.endsWith('-cocher')
  const isAlphabetisation = type.topic.startsWith('alpha-')
  const isSoutienFr = type.topic.startsWith('soutien-')
  const alphaKind = isAlphabetisation ? parseAlphaType(type.id)?.kind : undefined
  const soutienKind = isSoutienFr ? parseSoutienType(type.id)?.kind : undefined
  const isSoutienOrder = soutienKind === 'ordre'
  const wasSoutienOrder = parseSoutienType(prev?.exerciseType ?? '')?.kind === 'ordre'
  const isPhrase = type.topic.startsWith('phrase-')
  const keepPhraseSettings = wasSoutienOrder ? isSoutienOrder : isPhrase
  const isPhraseChart = type.id.startsWith('phrase-tableau-')
  const isFormes = isReperageFormes(type.id)
  const isCadrans = isReperageCadrans(type.id)
  const isDroites = isReperageDroites(type.id)
  const isConstruire = isReperageConstruire(type.id)
  const isTransform = isTransformationExercise(type.id)
  const gridSize = isTransform ? ISOMETRY_GRID_SIZE : type.id === 'reperage-cadrans-lire' ? READING_GRID_SIZE : undefined
  const isGeoCalc = isDraftPadExercise(type.id) && !isProblem && !isEquation
  const isFrenchCom = type.track === 'com'
  const isComQcm =
    type.id.includes('-com-orale') || type.id.includes('-com-ecrite')
  const isTheory = isGrammarTheoryType(type.id) || isGrammaireTheoryType(type.id)
  const isGramEx = isGrammaireExerciseType(type.id)
  const gramParsed = isGramEx ? parseGramExerciseType(type.id) : null
  const grammarCoTheme = grammarCoThemeForType(type.id)
  const grammarCoLevel = grammarCoTheme
    ? prev?.grammarCoLevel && grammarCoEntries(grammarCoTheme.id,prev.grammarCoLevel).length>0
      ? prev.grammarCoLevel : defaultGrammarCoLevel(grammarCoTheme.id)
    : undefined
  const quiSuisJeCount =
    gramParsed && gramParsed.subId === 'a1' && isQuiSuisJeKind(gramParsed.kindId)
      ? QUI_SUIS_JE_DEFAULT_COUNT[gramParsed.kindId]
      : gramParsed && gramParsed.subId === 'a3' && isNationaliteKind(gramParsed.kindId)
        ? NATIONALITE_DEFAULT_COUNT[gramParsed.kindId]
        : gramParsed && gramParsed.subId === 'a6' && isProvenanceKind(gramParsed.kindId)
          ? PROVENANCE_DEFAULT_COUNT[gramParsed.kindId]
          : gramParsed && gramParsed.subId === 'famille' && isFamilleKind(gramParsed.kindId)
            ? FAMILLE_DEFAULT_COUNT[gramParsed.kindId]
            : undefined
  const isFrenchLang = type.track === 'voc' || type.track === 'gram'
  const isVocabLearn = isVocabLearnType(type.id)
  const isVocabPool = isVocabPoolType(type.id)
  const isVocabProd = isVocabProductionType(type.id)
  const isJeux = isJeuxType(type.id)
  const isCalli = isCalligraphieType(type.id)
  const isCountIcons = type.id === 'nombres-compter-formes'
  const vocabSubgroup =
    prev?.topic === type.topic && prev.vocabSubgroup
      ? prev.vocabSubgroup
      : defaultVocabSubgroup(type.topic)
  const bankIds = new Set(
    vocabLearnWordsFor(type.topic, vocabSubgroup).map((word) => word.id),
  )
  const preservedSelected =
    prev?.topic === type.topic && prev.vocabSelected?.length
      ? prev.vocabSelected.filter((id) => bankIds.has(id) || id.startsWith('custom-'))
      : []
  const vocabSelected =
    preservedSelected.length > 0
      ? preservedSelected
      : defaultVocabSelected(type.topic, 3, 3, vocabSubgroup)
  const vocabCustomEntries =
    prev?.topic === type.topic ? prev.vocabCustomEntries : undefined
  const preservedGame =
    prev?.exerciseType === type.id && prev.gameEntries?.length
      ? prev.gameEntries
      : undefined
  const jeuxFrTopic = isJeux ? frTopicFromJeuxTopic(type.topic) : undefined
  const themeGame =
    isJeux && isGameBankType(type.id) && jeuxFrTopic
      ? defaultThemeGameContent(type.id, jeuxFrTopic)
      : isJeux && isGameBankType(type.id) && isJeuxLibreTopic(type.topic)
        ? null
        : isJeux && isGameBankType(type.id)
          ? defaultThemeGameContent(type.id)
          : null
  const gameEntries =
    preservedGame ??
    (themeGame?.gameEntries ?? (isJeux ? defaultEntriesFor(type.id) : undefined))
  const gameText =
    prev?.exerciseType === type.id && prev.gameText != null
      ? prev.gameText
      : gameEntries
        ? entriesToText(type.id, gameEntries)
        : undefined
  const gameSource =
    prev?.exerciseType === type.id && prev.gameSource
      ? prev.gameSource
      : isJeux && isJeuxLibreTopic(type.topic)
        ? 'libre'
        : themeGame?.gameSource
  const gameTopic =
    prev?.exerciseType === type.id && prev.gameTopic
      ? prev.gameTopic
      : jeuxFrTopic ?? themeGame?.gameTopic
  const gameSelectedIds =
    prev?.exerciseType === type.id && prev.gameSelectedIds?.length
      ? prev.gameSelectedIds
      : themeGame?.gameSelectedIds
  const seriesDefaults: Record<string, string> = {
    'jeux-vocabulaire': 'Vocabulaire',
    'jeux-devinettes': 'Devinettes',
    'jeux-memory': 'Mémory',
    'jeux-intrus': 'Intrus',
    'jeux-loto': 'Loto',
    'jeux-dominos': 'Dominos',
  }
  const usesSeriesIdentity =
    type.id === 'jeux-memory' ||
    type.id === 'jeux-intrus' ||
    type.id === 'jeux-loto' ||
    type.id === 'jeux-vocabulaire' ||
    type.id === 'jeux-devinettes' ||
    type.id === 'jeux-dominos'
  const gameBackColor =
    prev?.exerciseType === type.id ? prev.gameBackColor : undefined
  const gameSeriesName =
    prev?.exerciseType === type.id && prev.gameSeriesName
      ? prev.gameSeriesName
      : seriesDefaults[type.id]
  return {
    countingFrenchCase: prev?.exerciseType === type.id ? prev?.countingFrenchCase : undefined,
    countingChoiceCount: prev?.exerciseType === type.id ? prev.countingChoiceCount : undefined,
    countingCollectionTemplate: type.id === COUNT_COLLECTIONS
      ? prev?.exerciseType === type.id ? prev.countingCollectionTemplate : DEFAULT_COUNTING_COLLECTION_TEMPLATE
      : undefined,
    countingCollectionQuantities: prev?.exerciseType === type.id
      ? prev.countingCollectionQuantities : undefined,
    numberDrawingMode: prev?.exerciseType === type.id ? prev.numberDrawingMode : undefined,
    numberDrawingTemplateId: prev?.exerciseType === type.id ? prev.numberDrawingTemplateId : undefined,
    exerciseType: type.id,
    fleVocabulary: prev?.exerciseType === type.id ? prev.fleVocabulary : undefined,
    fleQuestions: prev?.exerciseType === type.id ? prev.fleQuestions : undefined,
    fleDossier: prev?.exerciseType === type.id ? prev.fleDossier : undefined,
    fleSelection: prev?.exerciseType === type.id ? prev.fleSelection : undefined,
    fleResourceKey: prev?.exerciseType === type.id ? prev.fleResourceKey : undefined,
    coordReadCount: prev?.exerciseType === type.id ? prev.coordReadCount : undefined,
    coordPlaceCount: prev?.exerciseType === type.id ? prev.coordPlaceCount : undefined,
    mathTheoryStepNumbering: prev?.exerciseType === type.id ? prev.mathTheoryStepNumbering : undefined,
    sheetTitle: prev?.exerciseType === type.id ? prev.sheetTitle : undefined,
    activityLayout: prev?.exerciseType === type.id ? prev.activityLayout : undefined,
    answerLineHeightPx: prev?.exerciseType === type.id ? prev.answerLineHeightPx : undefined,
    sionMapBackground: prev?.exerciseType === type.id ? prev.sionMapBackground : undefined,
    realMapId: prev?.exerciseType === type.id ? prev.realMapId : undefined,
    realMapColumns: prev?.exerciseType === type.id ? prev.realMapColumns : undefined,
    realMapRows: prev?.exerciseType === type.id ? prev.realMapRows : undefined,
    realMapNotation: prev?.exerciseType === type.id ? prev.realMapNotation : undefined,
    realMapQuestionCount: prev?.exerciseType === type.id ? prev.realMapQuestionCount : undefined,
    realMapSeparatePages: prev?.exerciseType === type.id ? prev.realMapSeparatePages : undefined,
    solidPlanPiles: prev?.exerciseType === type.id ? prev.solidPlanPiles : undefined,
    solidViewDoublePerspective: prev?.exerciseType === type.id ? prev.solidViewDoublePerspective : undefined,
    realMapQuestionSelection: prev?.exerciseType === type.id ? prev.realMapQuestionSelection : undefined,
    positionSceneSelection: prev?.exerciseType === type.id ? prev.positionSceneSelection : undefined,
    parkPerimeterScene: prev?.exerciseType === type.id ? prev.parkPerimeterScene : undefined,
    townMapScene: prev?.exerciseType === type.id ? prev.townMapScene : undefined,
    townMapQuestionCount: prev?.exerciseType === type.id ? prev.townMapQuestionCount : undefined,
    townMapQuestionTypes: prev?.exerciseType === type.id ? prev.townMapQuestionTypes : undefined,
    townMapPresentation: prev?.exerciseType === type.id ? prev.townMapPresentation : undefined,
    libreId: undefined,
    logistiqueBankRevision: undefined,
    logistiqueTheoryView: undefined,
    logistiqueWorkshop: logisticsKind === 'atelier' && prev?.logistiqueWorkshop
      ? { ...prev.logistiqueWorkshop, edits: prev.exerciseType === type.id ? prev.logistiqueWorkshop.edits : undefined }
      : undefined,
    logistiqueSelection: undefined,
    logistiqueEvaluation: undefined,
    logistiqueGapMode: undefined,
    logistiquePresentation: undefined,
    logistiqueWordingMode: undefined,
    logistiquePqInterviewSubject: prev?.exerciseType === type.id ? prev.logistiquePqInterviewSubject : undefined,
    topic: type.topic,
    track: type.track,
    ...(isSoutienOrder ? { verbGroup: (wasSoutienOrder ? prev?.verbGroup : undefined) ?? 'mixte' }
      : wasSoutienOrder ? { verbGroup: undefined } : {}),
    phrasePolarity: keepPhraseSettings ? prev?.phrasePolarity : undefined,
    phraseSentenceType: keepPhraseSettings ? prev?.phraseSentenceType : undefined,
    phraseVoice: keepPhraseSettings ? prev?.phraseVoice : undefined,
    phraseCategories: keepPhraseSettings ? prev?.phraseCategories : undefined,
    phraseImageLabels: type.id.endsWith('-images') ? prev?.phraseImageLabels : undefined,
    phraseImageShownCategories: type.id.endsWith('-images') ? prev?.phraseImageShownCategories : undefined,
    grammarCoLevel,
    grammarVocabRecall: prev?.exerciseType === type.id ? prev.grammarVocabRecall : undefined,
    completionPresentation: prev?.exerciseType === type.id ? prev.completionPresentation : undefined,
    grammarCoFormat: (isGrammarCoType(type.id) || isSocieteCoType(type.id) || isSchoolKind(type.id, 'co')) && prev?.exerciseType === type.id ? prev.grammarCoFormat : undefined,
    grammarCoAudioId: (isGrammarCoType(type.id) || isSchoolKind(type.id, 'co')) && prev?.exerciseType===type.id ? prev.grammarCoAudioId : undefined,
    societeSupportId: prev?.exerciseType === type.id ? prev.societeSupportId : undefined,
    societeCoStatements: prev?.exerciseType === type.id ? prev.societeCoStatements : undefined,
    grammarLevel: undefined,
    grammarActivityId: undefined,
    grammarPresentation: undefined,
    grammarBankRevision: undefined,
    grammarSupportId: undefined,
    grammarSnapshot: undefined,
    grammarPreview: undefined,
    grammarDocumentCount: undefined,
    grammarPageBreakAfterQuestionIds: undefined,
    ...(grammarUsesGradedDefault(type.id) ? defaultGrammarPilot(type.id) : {}),
    columns: type.preferredColumns ?? 2,
    problemSelection: prev?.exerciseType === type.id ? prev.problemSelection : undefined,
    problemHelp: prev?.exerciseType === type.id ? prev.problemHelp : undefined,
    problemTextLevel: prev?.exerciseType === type.id ? prev.problemTextLevel : undefined,
    ...(prev?.exerciseType !== type.id && {
      numberLibre: undefined, numberMin: undefined, numberMax: undefined, numberResultMax: undefined,
      numberSecondMin: undefined, numberSecondMax: undefined, numberDecimals: undefined,
      numberDecimalPlaces: undefined, numberSecondDecimalPlaces: undefined,
      numberDecimalPlacesMin: undefined, numberSecondDecimalPlacesMin: undefined,
    }),
    ...clearLibreContentFreeze(),
    santeDefinitionFormat: undefined,
    santeDiagramFormat: undefined,
    numeracyVariant: prev?.exerciseType === type.id ? prev.numeracyVariant : undefined,
    decimalLineKnownCount: prev?.exerciseType === type.id ? prev.decimalLineKnownCount : undefined,
    divisionWithRemainder: prev?.exerciseType === type.id ? prev.divisionWithRemainder : undefined,
    beamNumberCount: prev?.exerciseType === type.id ? prev.beamNumberCount : undefined,
    comparisonNumberCount: prev?.exerciseType === type.id ? prev.comparisonNumberCount : undefined,
    comparisonPlainNumbers: prev?.exerciseType === type.id ? prev.comparisonPlainNumbers : undefined,
    comparisonGridRows: prev?.exerciseType === type.id ? prev.comparisonGridRows : undefined,
    comparisonGridColumns: prev?.exerciseType === type.id ? prev.comparisonGridColumns : undefined,
    doughBalanceCount: prev?.exerciseType === type.id ? prev.doughBalanceCount : undefined,
    sequenceIncrement: prev?.exerciseType === type.id ? prev.sequenceIncrement : undefined,
    sequenceStepDisplay: prev?.exerciseType === type.id ? prev.sequenceStepDisplay : undefined,
    reperageVariant: prev?.exerciseType === type.id ? prev.reperageVariant : undefined,
    geometryWorkshopVariant: prev?.exerciseType === type.id ? prev.geometryWorkshopVariant : undefined,
    geometryWorkshopFigureCount: prev?.exerciseType === type.id ? prev.geometryWorkshopFigureCount : undefined,
    geometryWorkshopCorrectCount: prev?.exerciseType === type.id ? prev.geometryWorkshopCorrectCount : undefined,
    geometryWorkshopDecoyCount: prev?.exerciseType === type.id ? prev.geometryWorkshopDecoyCount : undefined,
    shapeAnswerFormat: prev?.exerciseType === type.id ? prev.shapeAnswerFormat : undefined,
    vocabularyShape: prev?.exerciseType === type.id ? prev.vocabularyShape : undefined,
    figureCompletionVariant: prev?.exerciseType === type.id ? prev.figureCompletionVariant : undefined,
    friseMode: prev?.exerciseType === type.id ? prev.friseMode : undefined,
    propertyShapes: prev?.exerciseType === type.id ? prev.propertyShapes : undefined,
    shapeTheoryDetailed: prev?.exerciseType === type.id ? prev.shapeTheoryDetailed : undefined,
    targetShape: prev?.exerciseType === type.id ? prev.targetShape : undefined,
    diceOutcome: prev?.exerciseType === type.id ? prev.diceOutcome : undefined,
    chainLoopCount: prev?.exerciseType === type.id ? prev.chainLoopCount : undefined,
    bubbleCount: prev?.exerciseType === type.id ? prev.bubbleCount : undefined,
    bubbleTarget: prev?.exerciseType === type.id ? prev.bubbleTarget : undefined,
    fishingRodCount: prev?.exerciseType === type.id ? prev.fishingRodCount : undefined,
    fishingDecoyCount: prev?.exerciseType === type.id ? prev.fishingDecoyCount : undefined,
    butterflyFlowerCount: prev?.exerciseType === type.id ? prev.butterflyFlowerCount : undefined,
    butterflyDecoyCount: prev?.exerciseType === type.id ? prev.butterflyDecoyCount : undefined,
    blackjackTarget: prev?.exerciseType === type.id ? prev.blackjackTarget : undefined,
    blackjackCards: prev?.exerciseType === type.id ? prev.blackjackCards : undefined,
    squirrelColumns: prev?.exerciseType === type.id ? prev.squirrelColumns : undefined,
    squirrelRows: prev?.exerciseType === type.id ? prev.squirrelRows : undefined,
    additionMentalVariant: prev?.exerciseType === type.id ? prev.additionMentalVariant : undefined,
    beeColumns: prev?.exerciseType === type.id ? prev.beeColumns : undefined,
    subtractionPathColumns: prev?.exerciseType === type.id ? prev.subtractionPathColumns : undefined,
    subtractionPathRows: prev?.exerciseType === type.id ? prev.subtractionPathRows : undefined,
    keyCount: prev?.exerciseType === type.id ? prev.keyCount : undefined,
    doorCount: prev?.exerciseType === type.id ? prev.doorCount : undefined,
    doorDecoyCount: prev?.exerciseType === type.id ? prev.doorDecoyCount : undefined,
    closestDecoyCount: prev?.exerciseType === type.id ? prev.closestDecoyCount : undefined,
    closestGroupCount: prev?.exerciseType === type.id ? prev.closestGroupCount : undefined,
    feederBagCount: prev?.exerciseType === type.id ? prev.feederBagCount : undefined,
    feederDecoyCount: prev?.exerciseType === type.id ? prev.feederDecoyCount : undefined,
    beeRows: prev?.exerciseType === type.id ? prev.beeRows : undefined,
    additionColumnVariant: prev?.exerciseType === type.id ? prev.additionColumnVariant : undefined,
    additionColumnDigits: prev?.exerciseType === type.id ? prev.additionColumnDigits : undefined,
    additionTableVariant: prev?.exerciseType === type.id ? prev.additionTableVariant : undefined,
    pyramidShape: prev?.exerciseType === type.id ? prev.pyramidShape : undefined,
    pyramidColumns: prev?.exerciseType === type.id ? prev.pyramidColumns : undefined,
    pyramidLevels: prev?.exerciseType === type.id ? prev.pyramidLevels : undefined,
    pyramidVariant: prev?.exerciseType === type.id ? prev.pyramidVariant : undefined,
    lineTermCount: prev?.exerciseType === type.id ? prev.lineTermCount : undefined,
    repeatedAdditionCardCount: prev?.exerciseType === type.id ? prev.repeatedAdditionCardCount : undefined,
    lineRoundPair: prev?.exerciseType === type.id ? prev.lineRoundPair : undefined,
    problemChoiceFormat: undefined,
    frisePalette: undefined,
    santePainFormat: prev?.exerciseType === type.id ? prev.santePainFormat : undefined,
    santePainComprehensionFormat: prev?.exerciseType === type.id ? prev.santePainComprehensionFormat : undefined,
    santePeLines: prev?.exerciseType === type.id ? prev.santePeLines : undefined,
    santeBodyGameLevel: type.id === BODY_GAME_TYPE ? 'A1' : undefined,
    santeBodyTextId: undefined,
    schoolSupportId: undefined,
    santeBodyGameFormat: undefined,
    santeListeningTrack: undefined,
    santeListeningFormat: undefined,
    santeListeningPhrases: undefined,
    santeDiseaseIds: prev?.exerciseType === type.id ? prev.santeDiseaseIds : undefined,
    ...(type.id === COUNT_COLLECTIONS && prev?.exerciseType === type.id
      ? { count: prev.count }
      : type.preferredCount != null
      ? { count: type.preferredCount }
      : logisticsKind
      ? { count: Math.max(1, Math.min(
          { 'objectifs-apercu': 1, theorie: 1, atelier: 1, glossaire: 1, maths: 6, verification: 10, situation: 2 }[logisticsKind],
          logistiqueEligibleCount(type.id),
        )) }
      : isDecompose
      ? { count: 6, columns: 1 }
      : isOpTable
      ? { count: 2 }
      : isProblem || isEquation
      ? { count: 2 }
      : isDivisionCol
        ? { count: 3 }
        : isLongMul
          ? { count: 4 }
          : isPhraseChart || isVocabLearn || isJeux || isCalli || isTheory
            ? { count: 1 }
            : isGramEx
              ? { count: /-curriculum-[es]$/.test(type.id)?1:type.id.includes('-curriculum-')?2:quiSuisJeCount ?? (isGrammarReadingType(type.id) ? 5 : 6) }
            : isVocabPool
              ? { count: Math.min(6, Math.max(2, vocabSelected.length)) }
              : isPhrase
                ? { count: 6 }
                : isLectureDense
                  ? { count: 4 }
                  : alphaKind === 'mots' || soutienKind === 'mots'
                    ? { count: 12, columns: 3 }
                    : alphaKind === 'lettres-maj' || alphaKind === 'lettres-min'
                      ? { count: 5, columns: 1 }
                      : alphaKind === 'souligner-maj' || alphaKind === 'souligner-min'
                        ? { count: 8, columns: 1 }
                        : alphaKind === 'ecouter'
                          ? { count: 8, columns: 2 }
                          : alphaKind === 'ecouter-image'
                            ? { count: 12, columns: 4 }
                            : alphaKind === 'syllabe-son-qr' || alphaKind === 'syllabe-son'
                              ? { count: 18 }
                              : alphaKind === 'associer-syllabe'
                                ? { count: 2, columns: 1 }
                                : alphaKind === 'associer-audio' ||
                                    alphaKind === 'associer-image'
                                  ? { count: 2, columns: 1 }
                                  : alphaKind === 'syllabes-cv' ||
                                      alphaKind === 'syllabes-long'
                                    ? { count: 6, columns: 5 }
                                    : alphaKind === 'syllabes-prononcer'
                                      ? { count: 10, columns: 2 }
                                    : soutienKind === 'lettres'
                                      ? { count: 5 }
                                      : soutienKind === 'syllabes'
                                        ? { count: 3 }
                                        : soutienKind === 'relier' ||
                                            soutienKind === 'completer'
                                          ? { count: 12 }
                                          : soutienKind === 'ecouter'
                                            ? { count: 9 }
                                            : soutienKind === 'ecouter-image'
                                              ? { count: 15 }
                                              : soutienKind === 'syllabe-son'
                                                ? { count: 18 }
                                                : soutienKind === 'lettres-phrase'
                                                  ? { count: 8 }
                                                  : soutienKind === 'determinants'
                                                    ? { count: 8 }
                                                    : soutienKind === 'ordre'
                                                    ? { count: 9 }
                                                  : soutienKind === 'dictee'
                                                    ? { count: 8 }
                                                    : soutienKind === 'compter'
                                                      ? { count: 9 }
                                                      : soutienKind === 'lire'
                                                        ? { count: 19 }
                                                      : soutienKind === 'associer-audio' ||
                                                          soutienKind === 'associer-image'
                                                        ? { count: 2 }
                                                        : isAlphabetisation || isSoutienFr
                                                          ? { count: 6 }
                                          : isGeoCalc || isCountIcons
                                            ? { count: 2 }
                                            : isFrenchCom
                                              ? { count: 4 }
                                              : isFrenchLang
                                                ? { count: 6 }
                                                : isFormes
                                                  ? { count: 5 }
                                                  : isCadrans
                                                    ? { count: 6 }
                                                    : isDroites || isConstruire
                                                      ? { count: 5 }
                                                      : isTransform
                                                        ? { count: 4 }
                                                        : {}),
    ...(isVocabPool
      ? {
          columns: 1,
          vocabSelected,
          vocabSubgroup,
          vocabCustomEntries,
          vocabRows: isVocabLearn ? (prev?.vocabRows ?? 3) : undefined,
          vocabCols: isVocabLearn ? (prev?.vocabCols ?? 3) : undefined,
          vocabLineCh: isVocabProd
            ? (prev?.vocabLineCh ?? (type.id.includes('phrase') || type.id.includes('dictee') ? 32 : 12))
            : undefined,
        }
      : {
          vocabRows: undefined,
          vocabCols: undefined,
          vocabSelected: undefined,
          vocabSubgroup: undefined,
          vocabCustomEntries: undefined,
          vocabLineCh: undefined,
        }),
    ...(isJeux
      ? {
          columns: 1,
          gameEntries,
          gameText,
          gameSource,
          gameTopic,
          gameSelectedIds,
          gameBackColor: usesSeriesIdentity ? gameBackColor : undefined,
          gameSeriesName: usesSeriesIdentity ? gameSeriesName : undefined,
          gameBorderId:
            prev?.exerciseType === type.id
              ? (prev.gameBorderRectoId ?? prev.gameBorderId)
              : undefined,
          gameBorderRectoId:
            prev?.exerciseType === type.id
              ? (prev.gameBorderRectoId ?? prev.gameBorderId)
              : undefined,
          gameBorderVersoId:
            prev?.exerciseType === type.id
              ? (prev.gameBorderVersoId ?? prev.gameBorderId)
              : undefined,
          gameFontSize:
            prev?.exerciseType === type.id
              ? (prev.gameFontSize ?? DEFAULT_GAME_FONT_SIZE)
              : DEFAULT_GAME_FONT_SIZE,
          gameAlpha:
            type.id === 'jeux-vocabulaire'
              ? prev?.exerciseType === type.id
                ? Boolean(prev.gameAlpha)
                : false
              : undefined,
        }
      : {
          gameEntries: undefined,
          gameText: undefined,
          gameSource: undefined,
          gameTopic: undefined,
          gameSelectedIds: undefined,
          gameBackColor: undefined,
          gameSeriesName: undefined,
          gameBorderId: undefined,
          gameBorderRectoId: undefined,
          gameBorderVersoId: undefined,
          gameFontSize: undefined,
          gameAlpha: undefined,
        }),
    ...(soutienKind === 'mots'
      ? {
          soutienMotsLibre:
            prev?.exerciseType === type.id ? Boolean(prev.soutienMotsLibre) : false,
          soutienMotsEntries:
            prev?.exerciseType === type.id ? prev.soutienMotsEntries : undefined,
        }
      : {
          soutienMotsLibre: undefined,
          soutienMotsEntries: undefined,
        }),
    ...(soutienKind === 'completer'
      ? {
          soutienCompleterLibre:
            prev?.exerciseType === type.id ? Boolean(prev.soutienCompleterLibre) : false,
          soutienCompleterEntries:
            prev?.exerciseType === type.id ? prev.soutienCompleterEntries : undefined,
        }
      : {
          soutienCompleterLibre: undefined,
          soutienCompleterEntries: undefined,
        }),
    ...(soutienKind === 'relier' || soutienKind === 'completer'
      ? {
          columns:
            prev?.exerciseType === type.id
              ? Math.min(2, Math.max(1, prev.columns ?? 2))
              : 2,
        }
      : soutienKind === 'ecouter' || soutienKind === 'syllabe-son'
        ? {
            columns:
              prev?.exerciseType === type.id
                ? Math.min(3, Math.max(1, prev.columns ?? 3))
                : 3,
          }
        : soutienKind === 'ecouter-image'
          ? {
              columns:
                prev?.exerciseType === type.id
                  ? Math.min(5, Math.max(3, prev.columns ?? 5))
                  : 5,
            }
          : {}),
    ...(isCalli
      ? (() => {
          const topic = type.topic.startsWith('calli-')
            ? type.topic
            : prev?.topic?.startsWith('calli-')
              ? prev.topic
              : type.topic
          const frTopic = frTopicFromCalliTopic(topic)
          const subgroup =
            prev?.topic === topic && prev.vocabSubgroup
              ? prev.vocabSubgroup
              : frTopic
                ? defaultVocabSubgroup(frTopic)
                : undefined
          const sameKind =
            prev != null &&
            isCalligraphieType(prev.exerciseType) &&
            isCalliPhrasesType(prev.exerciseType) === isCalliPhrasesType(type.id)
          const keepText =
            sameKind && prev.topic === topic && prev.calliText != null && prev.calliText !== ''
          return {
            columns: 1,
            topic,
            vocabSubgroup: subgroup,
            calliText: keepText
              ? prev.calliText
              : initialCalliText({
                  exerciseType: type.id,
                  topic,
                  difficulty: prev?.difficulty ?? 'moyen',
                  calliSize: prev?.calliSize ?? DEFAULT_CALLI_SIZE,
                  vocabSubgroup: subgroup,
                }),
            calliFont:
              prev != null && isCalligraphieType(prev.exerciseType) && prev.calliFont
                ? prev.calliFont
                : DEFAULT_CALLI_FONT,
            calliSize:
              prev != null && isCalligraphieType(prev.exerciseType) && prev.calliSize
                ? prev.calliSize
                : DEFAULT_CALLI_SIZE,
          }
        })()
      : { calliText: undefined, calliFont: undefined, calliSize: undefined }),
    ...(isFormes
      ? {
          coordLibre: false,
          coordCols: 7,
          coordRows: 7,
          coordAxis: 'letters' as const,
          coordMarks: [],
          coordRange: undefined,
          coordCellMm: DEFAULT_FORMES_CELL_MM,
          coordUnitSquares: undefined,
        }
      : isCadrans || isDroites || isConstruire || isTransform
        ? {
            coordLibre:
              isCadrans || isTransform || isDroites || isConstruire ? false : undefined,
            coordQuestionsLibre: undefined,
            coordCols: gridSize ?? AXES_DEFAULT_COLS,
            coordRows: gridSize ?? AXES_DEFAULT_ROWS,
            coordAxis: undefined,
            coordMarks: isCadrans || isTransform ? [] : undefined,
            coordGivenCount: undefined,
            coordRange: undefined,
            coordCellMm: gridSize ? READING_GRID_CELL_MM : DEFAULT_CELL_MM,
            coordUnitSquares: DEFAULT_UNIT_SQUARES,
            coordOriginCol: undefined,
            coordOriginRow: undefined,
          }
        : {
            coordLibre: undefined,
            coordQuestionsLibre: undefined,
            coordCols: undefined,
            coordRows: undefined,
            coordAxis: undefined,
            coordMarks: undefined,
            coordGivenCount: undefined,
            coordRange: undefined,
            coordCellMm: undefined,
            coordUnitSquares: undefined,
          }),
    continueOnNextPage: isComQcm || isTheory ? (prev?.continueOnNextPage ?? isTheory) : undefined,
    ...(isSanteType(type.id) && type.id !== prev?.exerciseType
      ? { tcfFormModes: undefined, tcfPageBreakAfter: undefined, tcfQuestionPageBreakBefore: undefined }
      : {}),
    ...(santePractice && type.id !== prev?.exerciseType ? { count: santePractice.defaultCount, columns: 1 } : {}),
    ...(type.id === BODY_GAME_TYPE && type.id !== prev?.exerciseType ? { count: BODY_GAME_QUESTION_COUNT } : {}),
    ...(type.id === SANTE_BODY_LISTEN_TYPE && type.id !== prev?.exerciseType ? { count: 3 } : {}),
    oralAnswerModes: type.id.includes('-com-orale')
      ? resizeOralAnswerModes(prev?.oralAnswerModes, 4)
      : undefined,
    ...(tcfPeSlotDefaults(type.id, tcfNiveauFromDifficulty(prev?.difficulty)) ?? {}),
    ...(type.id === PRIORITY_PLACE_GROUPS && priorityPlacementDefaults(prev?.exerciseType === type.id ? prev.numeracyVariant : undefined)),
  }
}

export function resizeDraftGrids(prev: boolean[] | undefined, count: number, fallback = true): boolean[] {
  return Array.from({ length: count }, (_, i) => prev?.[i] ?? fallback)
}

export function resizeOralAnswerModes(
  prev: Array<'qcm' | 'text' | 'images'> | undefined,
  count: number,
): Array<'qcm' | 'text' | 'images'> {
  return Array.from({ length: count }, (_, i) => prev?.[i] ?? 'qcm')
}

export function isProblemExercise(typeId: string): boolean {
  return isDraftPadExercise(typeId)
}

export function isOralComprehensionExercise(typeId: string): boolean {
  return typeId.includes('-com-orale')
}

export function cycleOralMode(
  current: 'qcm' | 'text' | 'images',
  imagesAvailable: boolean,
): 'qcm' | 'text' | 'images' {
  if (current === 'qcm') return 'text'
  if (current === 'text') return imagesAvailable ? 'images' : 'qcm'
  return 'qcm'
}
