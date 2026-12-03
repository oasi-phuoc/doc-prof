import { isWordVocabType, wordVocabInstruction } from '@/grammaire/exercises/word-vocab'
import { grammarCoStatements } from '@/grammaire/exercises/co-true-false'
import { hasSocieteAtlasQuestions } from '@/societe/atlas'
import { isSocieteCoType, isSocieteVocabType } from '@/societe/types'
import { isSchoolKind } from '@/vie-scolaire/catalog'
import { vieScolaireAudiosForType } from '@/vie-scolaire/generate'
import { isMathReferenceType, mathTheoryTopic } from '@/math/theory-lessons'
import { isTransformationExercise } from '@/math/coord-transformations'
import { isMathProblemHelpType } from '@/math/problem-help'
import { grammarOrderHasSentenceFilters } from '@/grammaire/curriculum/types'
import { TcfCeFormatControl, TcfCeTextFontControl } from './TcfCeFormatControl'
import { PhrasePolarityControl } from './PhrasePolarityControl'
import {PhraseFormControls} from './PhraseFormControls'
import { PhraseCategoryControls } from './PhraseCategoryControls'
import { PhraseImageLabelControls } from './PhraseImageLabelControls'
import { GrammarCoLevelControl } from './GrammarCoLevelControl'
import { GrammarLevelControl } from './GrammarLevelControl'
import { grammarSupportChange, GrammarSupportPicker } from './GrammarSupportPicker'
import { CurriculumSupportPicker } from './CurriculumSupportPicker'
import { canReplaceActivitySupport } from './SupportBankSelect'
import { grammarBankFor } from '@/grammaire/curriculum/registry'
import { grammarEligibleCount } from '@/grammaire/curriculum/generate'
import { grammarCoThemeForType } from '@/grammaire/exercises/co-themes'
import { defaultGrammarCoLevel, grammarCoEntries, hasGrammarCoTheme } from '@/grammaire/exercises/co-bank'
import { grammarSkillGroupForType, grammarSkillSupports, grammarTypeForMenu } from '@/grammaire/exercises/skill-banks'
import { grammarScenarioFor, grammarScenarios } from '@/grammaire/exercises/parcours'
import { isNegativePhraseTheme, isPhraseThemeId } from '@/francais/phrase-themes'
import { phraseSelection } from '@/francais/phrase-options'
import { ACCESS_DOMAIN_OPTIONS, ACTIVE_DOMAIN_OPTIONS } from '@/access'
import { SelectBox } from '@/components/generator/SelectBox'
import { applyType, clearLibreContentFreeze } from '@/components/generator/page-helpers'
import { DIFFICULTY_OPTIONS } from '@/math/difficulty'
import { isLogistiqueDomain, isLogistiqueReferenceType, logistiqueSubthemes, logistiqueType, logistiqueTypeForDomain, logistiqueTypeForSubtheme, type LogistiqueDiploma } from '@/logistique/catalog'
import { LOGISTIQUE_BANKS, LOGISTIQUE_EVALUATION_DOMAIN } from '@/logistique/domains'
import { logistiqueEligibleCount } from '@/logistique/generate'
import { LogistiqueEvaluationFields } from './LogistiqueEvaluationFields'
import { exerciseTypeById } from '@/math/catalog'
import { isSanteTheoryType, SANTE_BODY_LISTEN_TYPE, SANTE_PAIN_COMPREHENSION_TYPE, SANTE_PAIN_FORM_TYPE, SANTE_PAIN_LISTENING_TYPE, SANTE_PAIN_SITUATION_LISTENING_TYPE, santeActivityByType, santeActivityCompetence, santeActivityLevel, santeLevelsForTopic, santePainChoiceFormat, santePracticeForType } from '@/sante/catalog'
import { SANTE_DISEASES_THEORY, santeDiseases, selectedSanteDiseases } from '@/sante/maladies'
import { isSanteOrderType, SIMPLE_SANTE_PHRASE_CATEGORIES } from '@/sante/phrases'
import { fixedSanteThemeLevels } from '@/sante/soins-topics'
import { anatomyLabel, anatomyVocabulary } from '@/sante/anatomie'
import { BODY_GAME_TYPE } from '@/sante/jeu-corps'
import { AcmActivityPicker } from '@/acm/AcmActivityPicker'
import {
  centeredOrigin,
  isReperageCadrans,
  isReperageComposer,
  isReperageFormes,
  remapMarksToOrigin,
  resolveAxesGrid,
} from '@/math/coord-reperage'
import { QUAD_SHAPE_LABELS } from '@/math/mesures'
import { TcfCoAudioSlotsPicker, tcfCoAudioSlotCount } from '@/tcf/co-audio-slots'
import { TcfActivityPicker } from '@/tcf/TcfActivityPicker'
import { TCF_B1_DOMAIN, tcfMenuLabel, tcfSlotShownInMenu } from '@/tcf/catalog'
import { tcfTaggedSlotKind } from '@/tcf/tagged-picker'
import { tpfPlacementTask } from '@/tcf/tpf-placement'
import type { TcfNiveau } from '@/tcf/types'
import type { Dispatch, SetStateAction } from 'react'
import type {
  Difficulty,
  Domain,
  ExerciseBlock,
  Figure,
  PageConfig,
  PhraseVerbGroup,
  WorksheetPage,
} from '@/math/types'
import { resolveAlphaSelection } from '@/alphabetisation/themes'
import { resolveSoutienSelection } from '@/francais/soutien/themes'
import { parseSoutienType } from '@/francais/soutien/kinds'
import type { InstitutionalHeader } from '@/components/math/PrintDocumentChrome'
import { supportsActivityDifficulty } from './activity-settings'
import { ceArtFor } from '@/tcf/ce-art'
import { blockItemsForConfig, tcfExerciseOnConfig } from './sheet-items'
import { applyAssociationDialogueSlot, tcfExerciseAudios, type TcfAudioEntry } from '@/tcf/audio-bank'
import { isGroupedTcfAudio, replaceTcfAudioTrack } from '@/tcf/co-regeneration'
import { checkTcfSupport, identifyTcfQuestions } from '@/tcf/libre-questions'
import { keepTcfQuestionSettings } from '@/tcf/assessment'

export type DomainThemeTypeFieldsProps = {
  isJeuxDomain: boolean
  isCalliDomain: boolean
  evalMode: boolean
  setEvalMode: Dispatch<SetStateAction<boolean>>
  institutional: InstitutionalHeader
  setInstitutional: Dispatch<SetStateAction<InstitutionalHeader>>
  pointsPerQuestion: number
  setPointsPerQuestion: Dispatch<SetStateAction<number>>
  sheetTotalPoints: number
  worksheets: WorksheetPage[]
  pageIndex: number
  isTpmLike: boolean
  mathAssessment?: 'standard' | 'custom' | null
  frenchAssessment?: 'standard' | 'custom' | null
  onChooseAssessmentActivity?: (patch: Partial<ExerciseBlock>) => void
  activePage: PageConfig
  changeDomain: (next: Domain, diploma?: LogistiqueDiploma) => void
  allowedDomains: Domain[]
  accessAccount: string | null
  isTcf: boolean
  tcfNiveau: TcfNiveau
  soutienSelection:
    | ReturnType<typeof resolveSoutienSelection>
    | ReturnType<typeof resolveAlphaSelection>
  activeBlock: ExerciseBlock
  changeTopic: (topic: string, typeId?: string) => void
  available: Array<{ id: string; label: string }>
  isSoutienFr: boolean
  isAlphabetisation: boolean
  changeSoutienLetter: (letterId: string) => void
  changeSoutienSound: (soundId: string) => void
  isGrammaireDomain: boolean
  isLogique: boolean
  gramSubthemes: Array<{ id: string; label: string }>
  gramSubtheme: { id: string; label: string } | undefined
  changeGramSubtheme: (subId: string) => void
  isPhraseDomain: boolean
  isPhraseChart: boolean
  libreMode: boolean
  setVerbGroup: (next: PhraseVerbGroup) => void
  safeBlockIndex: number
  updatePage: (patch: Partial<ExerciseBlock>) => void
  applyQuestionIncrease: (patch: Partial<ExerciseBlock>) => boolean
  typeChoices: Array<{ id: string; label: string }>
  activeAsPage: PageConfig
  isReperage: boolean
  isVocabLearn: boolean
  isGramTheory: boolean
  isNumberLibreDomain: boolean
  isQuadType: boolean
  quadPool: Figure[]
}

export function DomainThemeTypeFields(p: DomainThemeTypeFieldsProps) {
  const {
    isJeuxDomain,
    isCalliDomain,
    evalMode,
    setEvalMode,
    institutional,
    setInstitutional,
    pointsPerQuestion,
    setPointsPerQuestion,
    sheetTotalPoints,
    worksheets,
    pageIndex,
    isTpmLike,
    mathAssessment,
    frenchAssessment,
    onChooseAssessmentActivity,
    activePage,
    changeDomain,
    allowedDomains,
    isTcf,
    tcfNiveau,
    soutienSelection,
    activeBlock,
    changeTopic,
    available,
    isSoutienFr,
    isAlphabetisation,
    changeSoutienLetter,
    changeSoutienSound,
    isGrammaireDomain,
    isLogique,
    gramSubthemes,
    gramSubtheme,
    changeGramSubtheme,
    isPhraseDomain,
    isPhraseChart,
    libreMode,
    setVerbGroup,
    safeBlockIndex,
    updatePage,
    applyQuestionIncrease,
    typeChoices,
    activeAsPage,
    isReperage,
    isVocabLearn,
    isGramTheory,
    isNumberLibreDomain,
    isQuadType,
    quadPool,
  } = p
  const readingQuestionCount = isGrammaireDomain && activeBlock.grammarPresentation === 'document-set'
    ? blockItemsForConfig(worksheets, pageIndex, safeBlockIndex)?.items
      .filter(item => item.grammar?.readingPart?.kind === 'question').length
    : undefined
  const santeLevels = activePage.domain === 'santé' && !fixedSanteThemeLevels[activeBlock.topic]
    ? santeLevelsForTopic(activeBlock.topic) : []
  const santeMenuLevel = santeLevels.length > 1 ? santeActivityLevel(activeBlock.exerciseType) ?? santeLevels[0] : santeLevels[0]
  const santeBodyGame = activeBlock.exerciseType === BODY_GAME_TYPE
  const santeLevel = santeBodyGame ? activeBlock.santeBodyGameLevel ?? 'A1' : santeMenuLevel
  const levelTypeChoices = santeMenuLevel
    ? typeChoices.filter((type) => type.id === activeBlock.exerciseType || santeActivityLevel(type.id) === santeMenuLevel ||
      Boolean(santeActivityCompetence(type.id)))
    : typeChoices
  const visibleTypeChoices = activePage.domain === 'santé' ? levelTypeChoices.filter((type) => {
    const competence = santeActivityCompetence(type.id)
    if (!competence) return true
    const choices = levelTypeChoices.filter(choice => santeActivityCompetence(choice.id) === competence)
    const representative = choices.find(choice => choice.id === activeBlock.exerciseType) ??
      choices.find(choice => santeActivityLevel(choice.id) === santeMenuLevel) ?? choices[0]
    return representative?.id === type.id
  }) : levelTypeChoices
  const santePractice = santePracticeForType(activeBlock.exerciseType)
  const definitionFormat = activeBlock.santeDefinitionFormat ?? 'definition-qcm'
  const diagramFormat = activeBlock.santeDiagramFormat ?? 'texte'
  const painFormat = activeBlock.santePainFormat ?? 'texte'
  const painChoiceFormat = santePainChoiceFormat(activeBlock)
  const santeWriting = libreMode && activePage.domain === 'santé' && santeActivityCompetence(activeBlock.exerciseType) === 'PE'
    ? blockItemsForConfig(worksheets, pageIndex, safeBlockIndex)?.items.find(item => item.tcf?.kind === 'ecriture')?.tcf : undefined
  const santeBodyListen = activeBlock.exerciseType === SANTE_BODY_LISTEN_TYPE
  const listeningTrack = activeBlock.santeListeningTrack ?? 'echauffement'
  const listeningTopic = santeBodyListen && listeningTrack === 'phrases' ? 'corps'
    : santePractice?.kind === 'ecouter' ? santePractice.anatomy : undefined
  const showTcfBank = isTcf && frenchAssessment !== 'standard'
  const tcfAudioSlotCount = tcfCoAudioSlotCount(activeBlock.exerciseType)
  const shownTcf = isTcf ? tcfExerciseOnConfig(worksheets, pageIndex, safeBlockIndex) ?? activeBlock.tcfExercise : undefined
  function changeTcfSource(patch: Partial<ExerciseBlock>) {
    const next = { ...clearLibreContentFreeze(), tcfScenario: undefined, tcfFormModes: undefined, tcfPageBreakAfter: undefined,
      tcfQuestionPageBreakBefore: undefined, ...patch }
    if (onChooseAssessmentActivity) {
      onChooseAssessmentActivity(next)
      return
    }
    if (canReplaceActivitySupport(activeBlock)) updatePage(next)
  }
  const editableAssociation = shownTcf?.type_exercice === 'association_images' && shownTcf.support.audios?.length ? shownTcf : undefined
  const replaceableTracks = isGroupedTcfAudio(shownTcf) ? shownTcf.support.audios : editableAssociation?.support.audios
  function changeTcfAudioSlot(entries: readonly TcfAudioEntry[], index: number) {
    if (editableAssociation && index < (editableAssociation.support.audios?.length ?? 0)) {
      for (const entry of entries) {
        const next = applyAssociationDialogueSlot(editableAssociation, entry, index)
        if (next === editableAssociation) continue
        updatePage({ tcfExercise: checkTcfSupport(editableAssociation, next),
          tcfAudioSlots: tcfExerciseAudios(next), tcfAudioPickMode: 'libre' })
        return true
      }
      window.alert('Aucune piste compatible avec les situations actuelles.')
      return true
    }
    const entry = entries[0]
    if (!entry || !isGroupedTcfAudio(shownTcf) || index >= shownTcf.support.audios.length) return false
    if (activeBlock.tcfExercise?.questions.some(({ audio, libreLocked }, position) =>
      audio === index + 1 || (audio == null && shownTcf.type_exercice === 'six_courts' && (position === index || libreLocked))) &&
        !window.confirm('Remplacer cette piste et ses questions modifiées ou verrouillées ?')) return true
    const current = identifyTcfQuestions(shownTcf)
    const next = replaceTcfAudioTrack(current, entry, index)
    updatePage({ ...keepTcfQuestionSettings(current, next, activeBlock), tcfExercise: next,
      tcfAudioSlots: tcfExerciseAudios(next), tcfAudioPickMode: 'libre',
      ...(frenchAssessment === 'custom' ? { tcfQuestionPoints: undefined } : {}),
    })
    return true
  }
  const logisticsDomain = isLogistiqueDomain(activePage.domain)
  const dedicatedEvaluation = activePage.domain === LOGISTIQUE_EVALUATION_DOMAIN
  const logisticsSubthemes = logisticsDomain ? logistiqueSubthemes(activeBlock.topic) : []
  const logisticsType = logistiqueType(activeBlock.exerciseType)
  const logisticsModule = logisticsType?.module
  const mixedActivity = logisticsDomain && evalMode && logisticsType && !isLogistiqueReferenceType(logisticsType.id)
  const subthemes = logisticsDomain ? logisticsSubthemes : gramSubthemes
  const subthemeId = logisticsDomain
    ? logisticsSubthemes.find((entry) => entry.code === logisticsModule)?.id
    : gramSubtheme?.id
  const changeSubtheme = (id: string) => {
    if (!logisticsDomain) {
      changeGramSubtheme(id)
      return
    }
    const type = logistiqueTypeForSubtheme(id, activeBlock.exerciseType)
    if (!type || !logistiqueTypeForDomain(type.id, activePage.domain) || type.topic !== activeBlock.topic) return
    if ((activeBlock.libreItems?.length || activeBlock.logistiqueEvaluation?.story) &&
      !window.confirm('Changer de sous-thème remplacera les modifications de cette activité. Continuer ?')) return
    updatePage(applyType(type, activeBlock))
  }
  const grammarCoTheme = grammarCoThemeForType(activeBlock.exerciseType)
  const grammarSkill = isGrammaireDomain ? grammarSkillGroupForType(activeBlock.topic, activeBlock.exerciseType) : undefined
  const grammarScenario = isGrammaireDomain ? grammarScenarioFor(activeBlock.exerciseType) : undefined
  const grammarCoBank = grammarSkill?.skill === 'CO' ? grammarSkillSupports(grammarSkill) : []
  const schoolAudios = vieScolaireAudiosForType(activeBlock.exerciseType)
  const fixedListening = isSocieteCoType(activeBlock.exerciseType) || schoolAudios.length > 0
  const grammarOrderBank=activeBlock.grammarLevel?grammarBankFor(activeBlock.exerciseType,activeBlock.grammarLevel):undefined
  const isGrammarOrder = isGrammaireDomain && activeBlock.grammarPresentation==='order' && (!grammarOrderBank||grammarOrderHasSentenceFilters(grammarOrderBank.units))
  const isSoutienOrder = isSoutienFr && parseSoutienType(activeBlock.exerciseType)?.kind === 'ordre'
  const isSanteOrder = isSanteOrderType(activeBlock.exerciseType)
  const showVerbAndFormControls = (isPhraseDomain && !isPhraseChart) || isSoutienOrder || isSanteOrder
  const showPhraseParameters = showVerbAndFormControls || isGrammarOrder
  const selectedVerbGroup = activeBlock.verbGroup && activeBlock.verbGroup !== 'libre'
    ? activeBlock.verbGroup : isSoutienOrder || isSanteOrder ? 'mixte' : 'er'
  const keepSyntax = isPhraseDomain && activeBlock.exerciseType.endsWith('-svc') && Boolean(activeBlock.libreItems?.length)
  const showGrammarCoLevel = grammarCoTheme && (activeBlock.exerciseType.endsWith('-co-theme') || hasGrammarCoTheme(grammarCoTheme.id))
  const grammarCoLevel = activeBlock.grammarCoLevel ?? (grammarCoTheme ? defaultGrammarCoLevel(grammarCoTheme.id) : 'A1')
  const grammarCoAudios = grammarCoTheme ? grammarCoEntries(grammarCoTheme.id,grammarCoLevel) : []
  const ceSupport = activePage.domain === 'santé' || isTcf && activeBlock.exerciseType.startsWith('tcf-ce')
    ? blockItemsForConfig(worksheets, pageIndex, safeBlockIndex)?.items.find((item) => item.tcf?.kind === 'support')?.tcf
    : undefined
  const ceCanUseImage = ceSupport?.kind === 'support' && ceSupport.exercise.competence === 'CE' && Boolean(ceArtFor(ceSupport.exercise))
  const canToggleCeFormat = (activePage.domain === 'tcf-csc' || activePage.domain === 'santé') && ceCanUseImage
  const ceShowsImage = canToggleCeFormat && activeBlock.tcfCeFormat === 'image'
  const showDocumentPoints = evalMode && !isTpmLike && !isTcf && worksheets.some(({ blocks }) =>
    blocks.some(({ items, pointsPerQuestion }) => pointsPerQuestion == null && items.some((item) =>
      item.layout !== 'theory' && !item.noPoints && item.points == null)))
  const selectedGrammarCoAudio = grammarCoAudios.find(({ exercise }) =>
    exercise.id === (activeBlock.grammarCoAudioId ?? activeBlock.tcfExercise?.id)) ?? grammarCoAudios[0]
  const availableTrueFalse = selectedGrammarCoAudio ? grammarCoStatements(selectedGrammarCoAudio.exercise).length : 0
  const placementTask = activePage.domain === 'tpf' ? tpfPlacementTask(activeBlock.exerciseType) : undefined
  const showModeSwitch = !mathAssessment && !frenchAssessment && !logisticsDomain && activePage.domain !== 'acm' && activePage.domain !== 'société' && !isJeuxDomain && !isCalliDomain
  return (
    <>
              {(showModeSwitch || (logisticsDomain && showDocumentPoints)) && (
              <div className="mode-toggle-block activity-document-mode">
                {showModeSwitch && <>
                <b>Mode de la fiche</b>
                <div className="mode-toggle" role="group" aria-label="Mode de la fiche">
                  <button
                    type="button"
                    className={!evalMode ? 'active' : ''}
                    aria-pressed={!evalMode}
                    onClick={() => setEvalMode(false)}
                  >
                    Exercice
                  </button>
                  <button
                    type="button"
                    className={evalMode ? 'active' : ''}
                    aria-pressed={evalMode}
                    onClick={() => {
                      setEvalMode(true)
                      if (!institutional.documentTitle.trim()) {
                        setInstitutional((current) => ({ ...current, documentTitle: 'Évaluation' }))
                      }
                    }}
                  >
                    Évaluation
                  </button>
                </div>
                </>}
                {showDocumentPoints && (
                  <label>
                    Points par question
                    <input
                      className="pill-input"
                      type="number"
                      min={1}
                      max={20}
                      value={pointsPerQuestion}
                      onChange={(event) =>
                        setPointsPerQuestion(Math.max(1, Math.min(20, Number(event.target.value) || 1)))
                      }
                    />
                    <small className="muted">Total document {sheetTotalPoints} pts</small>
                  </label>
                )}
              </div>
              )}

              <div className="activity-route-fields">
              {allowedDomains.length > 1 && <SelectBox label="Domaine" value={activePage.domain} onChange={(value) => changeDomain(value as Domain)}>
                {(activePage.domain === 'vocabulaire' ? ACCESS_DOMAIN_OPTIONS : ACTIVE_DOMAIN_OPTIONS)
                  .filter((domain) => allowedDomains.includes(domain.id)).map(
                  (domain) => (
                    <option value={domain.id} key={domain.id} disabled={domain.id === 'vocabulaire'}>
                      {domain.label}
                    </option>
                  ),
                )}
              </SelectBox>}
              {isTcf && (showTcfBank || onChooseAssessmentActivity) && <TcfActivityPicker
                typeId={activeBlock.exerciseType} niveau={tcfNiveau} sameLevel={activePage.domain === TCF_B1_DOMAIN}
                placement={Boolean(placementTask)} bankId={activeBlock.tcfBankId}
                firstAudio={activeBlock.tcfAudioSlots?.[0]} exercise={shownTcf}
                normalSettings={!libreMode && showTcfBank && !placementTask ? {
                  scenario: activeBlock.tcfScenario,
                  questionCount: activeBlock.tcfQuestionCount,
                  filterThemes: tcfAudioSlotCount == null && tcfTaggedSlotKind(activeBlock.exerciseType, tcfNiveau) == null &&
                    (shownTcf?.competence === 'PE' || shownTcf?.competence === 'PO'),
                  onQuestionCount: (count) => {
                    if (canReplaceActivitySupport(activeBlock)) updatePage({ tcfQuestionCount: count, tcfExercise: undefined })
                  },
                } : undefined}
                onChange={changeTcfSource}
              />}
              {grammarSkill && <GrammarSupportPicker group={grammarSkill} block={activeBlock} onChange={updatePage} />}
              {activePage.domain !== 'santé' && (
                <CurriculumSupportPicker domain={activePage.domain} block={activeBlock} onChange={updatePage} />
              )}
              {grammarScenario && <SelectBox label="Parcours" value={grammarScenario.type.id} onChange={(id) => {
                const next = grammarScenarioFor(id)
                if (next && canReplaceActivitySupport(activeBlock)) updatePage(applyType(next.type, activeBlock))
              }}>
                {grammarScenarios.map(({ type }) => <option key={type.id} value={type.id}>{type.label}</option>)}
              </SelectBox>}
              {dedicatedEvaluation && <SelectBox label="Diplôme" value={logisticsType?.diploma ?? 'AFP'}
                onChange={(value) => changeDomain(LOGISTIQUE_EVALUATION_DOMAIN, value as LogistiqueDiploma)}>
                {LOGISTIQUE_BANKS.map(({ diploma }) => <option key={diploma} value={diploma}>{diploma}</option>)}
              </SelectBox>}
              {mixedActivity ? (
                <LogistiqueEvaluationFields key={logisticsType.id} type={logisticsType}
                  themes={available} activeBlock={activeBlock} updatePage={updatePage} defaultPoints={pointsPerQuestion}
                  applyQuestionIncrease={applyQuestionIncrease}
                  items={blockItemsForConfig(worksheets, pageIndex, safeBlockIndex)?.items ?? []} />
              ) : isTpmLike || frenchAssessment || available.length < 2 ? null : (
                <SelectBox
                  label={isTcf ? 'Compétence' : 'Thème'}
                  value={soutienSelection?.theme.id ?? activeBlock.topic}
                  onChange={changeTopic}
                >
                  {available.map((topic) => {
                    const levels = activePage.domain !== 'santé' ? ''
                      : (fixedSanteThemeLevels[topic.id] ?? santeLevelsForTopic(topic.id).join('/'))
                    return <option value={topic.id} key={topic.id}>{levels ? `${levels} - ${topic.label}` : topic.label}</option>
                  })}
                </SelectBox>
              )}
              {(isSoutienFr || isAlphabetisation) && soutienSelection && soutienSelection.theme.letters.length > 1 ? (
                <SelectBox
                  label={
                    isAlphabetisation && activePage.topic === 'alpha-phrases'
                      ? 'Histoire'
                      : isAlphabetisation && activePage.topic === 'alpha-mots'
                        ? 'Leçon'
                        : 'Lettre'
                  }
                  value={soutienSelection.letter.id}
                  onChange={changeSoutienLetter}
                >
                  {soutienSelection.theme.letters.map((letter) => (
                    <option value={letter.id} key={letter.id}>
                      {isAlphabetisation ? letter.label : letter.letterUpper}
                    </option>
                  ))}
                </SelectBox>
              ) : null}
              {!mixedActivity && (isGrammaireDomain || logisticsDomain) && subthemes.length > 1 ? (
                <SelectBox
                  label="Sous-thème"
                  value={subthemeId ?? subthemes[0]!.id}
                  onChange={changeSubtheme}
                >
                  {subthemes.map((sub) => (
                    <option value={sub.id} key={sub.id}>
                      {sub.label}
                    </option>
                  ))}
                </SelectBox>
              ) : null}
              {(isSoutienFr || isAlphabetisation) &&
              soutienSelection &&
              soutienSelection.letter.sounds.length > 1 ? (
                <div className="mode-toggle-block">
                  <b>Son</b>
                  <div
                    className={`mode-toggle is-${Math.min(4, soutienSelection.letter.sounds.length)}`}
                    role="group"
                    aria-label="Son de la lettre"
                  >
                    {soutienSelection.letter.sounds.map((sound) => (
                      <button
                        key={sound.id}
                        type="button"
                        className={soutienSelection.sound.id === sound.id ? 'active' : ''}
                        onClick={() => changeSoutienSound(sound.id)}
                      >
                        {sound.label}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}
              {showVerbAndFormControls ? (
                <div className="mode-toggle-block">
                  <b>{keepSyntax ? 'Verbes du prochain tirage' : 'Verbes'}</b>
                  <div className="mode-toggle is-4" role="group" aria-label="Groupe de verbes">
                    {([['er', '1er'], ['ir', '2e'], ['autres', '3e'], ['mixte', 'Mixte']] as const).map(([group, label]) =>
                      <button key={group} type="button" aria-pressed={selectedVerbGroup === group}
                        className={selectedVerbGroup === group ? 'active' : ''}
                        onClick={() => isSoutienOrder || isSanteOrder
                          ? updatePage({ ...clearLibreContentFreeze(), verbGroup: group })
                          : setVerbGroup(group)}
                      >{label}</button>,
                    )}
                  </div>
                </div>
              ) : null}
              {showPhraseParameters ? (
                <PhrasePolarityControl
                  value={activeBlock.phrasePolarity ?? (isPhraseDomain && isNegativePhraseTheme(activeBlock.topic) ? 'negative' : 'positive')}
                  canSelect={isGrammarOrder ? phrasePolarity => grammarEligibleCount({...activeBlock,phrasePolarity}) > 0 : undefined}
                  onChange={phrasePolarity => {
                    if (activeBlock.grammarLevel && activeBlock.libreItems?.length && !window.confirm('Ces filtres remplaceront les modifications manuelles de cet exercice. Continuer ?')) return
                    const countCap = isGrammarOrder
                      ? grammarEligibleCount({...activeBlock,phrasePolarity})
                      : activeBlock.count
                    updatePage({
                      ...(keepSyntax ? {} : clearLibreContentFreeze()),
                      phrasePolarity,
                      ...(activeBlock.grammarLevel?{grammarSnapshot:undefined}:{}),
                      count: isGrammarOrder ? Math.max(1, Math.min(activeBlock.count, countCap)) : activeBlock.count,
                      ...(isPhraseDomain ? { phraseItems: undefined, phraseInstruction: undefined } : {}),
                    })
                  }}
                />
              ) : null}
              {showVerbAndFormControls && <PhraseFormControls
                sentenceType={activeBlock.phraseSentenceType ?? 'declarative'} voice={activeBlock.phraseVoice ?? 'active'}
                onSentenceType={(phraseSentenceType) => updatePage(keepSyntax ? { phraseSentenceType } : {
                  ...clearLibreContentFreeze(), phraseSentenceType,
                  verbGroup: activeBlock.verbGroup === 'libre' ? 'er' : activeBlock.verbGroup,
                  phraseItems: undefined, phraseInstruction: undefined,
                })}
                onVoice={(phraseVoice) => updatePage(keepSyntax ? { phraseVoice } : {
                  ...clearLibreContentFreeze(), phraseVoice,
                  verbGroup: activeBlock.verbGroup === 'libre' ? 'er' : activeBlock.verbGroup,
                  phraseItems: undefined, phraseInstruction: undefined,
                })} />}
              {showPhraseParameters ? (
                <PhraseCategoryControls
                  value={isSanteOrder ? { ...SIMPLE_SANTE_PHRASE_CATEGORIES, ...activeBlock.phraseCategories } : activeBlock.phraseCategories}
                  onChange={phraseCategories => {
                    if (activeBlock.grammarLevel && activeBlock.libreItems?.length && !window.confirm('Ces filtres remplaceront les modifications manuelles de cet exercice. Continuer ?')) return
                    const cap = isPhraseThemeId(activeBlock.topic)
                      ? phraseSelection(activeBlock.topic, activeBlock.verbGroup ?? 'er', phraseCategories).frames.length
                      : isGrammarOrder
                        ? grammarEligibleCount({...activeBlock,phraseCategories})
                        : activeBlock.count
                    updatePage({
                      ...(keepSyntax ? {} : clearLibreContentFreeze()),
                      phraseCategories,
                      ...(activeBlock.grammarLevel?{grammarSnapshot:undefined}:{}),
                      ...(keepSyntax ? {} : { count: Math.max(1, Math.min(activeBlock.count, cap)) }),
                      ...(isPhraseDomain ? { phraseItems: undefined, phraseInstruction: undefined } : {}),
                    })
                  }}
                />
              ) : null}
              {isPhraseDomain&&activeBlock.exerciseType.endsWith('-images')&&<PhraseImageLabelControls labels={activeBlock.phraseImageLabels} shown={activeBlock.phraseImageShownCategories} onLabels={phraseImageLabels=>updatePage({phraseImageLabels})} onShown={phraseImageShownCategories=>updatePage({phraseImageShownCategories})}/>}
              {santeLevels.length > 1 ? (
                <div className="mode-toggle-block">
                  <b>Niveau</b>
                  <div className={`mode-toggle is-${santeLevels.length}`} role="group" aria-label="Niveau">
                    {santeLevels.map((level) => (
                      <button key={level} type="button" aria-pressed={santeLevel === level}
                        className={santeLevel === level ? 'active' : ''}
                        onClick={() => {
                          if (santeLevel === level) return
                          const family = activeBlock.exerciseType.replace(/-(?:a1|a2|b1)$/, '')
                          const matching = typeChoices.filter((type) => santeActivityLevel(type.id) === level)
                          const next = matching.find((type) => type.id.replace(/-(?:a1|a2|b1)$/, '') === family) ?? matching[0]
                          const type = next && exerciseTypeById[next.id]
                          if (type) updatePage(applyType(type, activeBlock))
                        }}>{level}</button>
                    ))}
                  </div>
                </div>
              ) : null}
              {activePage.domain === 'acm' ? (
                <AcmActivityPicker
                  key={`${pageIndex}:${safeBlockIndex}:${activeBlock.topic}`}
                  exerciseType={activeBlock.exerciseType}
                  choices={typeChoices}
                  onChange={(value) => {
                    const type = exerciseTypeById[value]
                    if (type && value !== activeBlock.exerciseType) updatePage(applyType(type, activeBlock))
                  }}
                />
              ) : isTpmLike || frenchAssessment || visibleTypeChoices.length <= 1 && !grammarSkill ? null : (
              <SelectBox
                label={isTcf ? 'Exercice' : 'Type d’exercice'}
                value={grammarSkill?.menuType.id ?? activeBlock.exerciseType}
                onChange={(value) => {
                  const groupedType = isGrammaireDomain ? grammarTypeForMenu(activeBlock.topic, value, gramSubtheme?.id) : undefined
                  const type = groupedType ?? exerciseTypeById[value]
                  if (!type || type.id === activeBlock.exerciseType || value === grammarSkill?.menuType.id) return
                  if (placementTask && tpfPlacementTask(value)) {
                    changeTopic(type.topic, value)
                    return
                  }
                  const editedReference = (logisticsDomain || isMathReferenceType(activeBlock.exerciseType)) &&
                    (activeBlock.libreItems?.length || activeBlock.logistiqueEvaluation?.story)
                  const editedFigure = isTransformationExercise(activeBlock.exerciseType) && activeBlock.coordLibre && activeBlock.coordMarks?.length
                  if ((editedReference || editedFigure) &&
                      !window.confirm('Changer de type remplacera les modifications de cette activité. Continuer ?')) return
                  if (
                    (isReperageFormes(value) && isReperageFormes(activeBlock.exerciseType)) ||
                    (isReperageCadrans(value) && isReperageCadrans(activeBlock.exerciseType))
                  ) {
                    const fromComposer = isReperageComposer(activeBlock.exerciseType)
                    const toComposer = isReperageComposer(value)
                    if (fromComposer !== toComposer && isReperageCadrans(value)) {
                      const grid = resolveAxesGrid(activeAsPage, activeBlock.difficulty)
                      const unit = grid.unitSquares
                      const stored = {
                        col: activeBlock.coordOriginCol ?? grid.cols / 2,
                        row: activeBlock.coordOriginRow ?? grid.rows / 2,
                      }
                      const center = centeredOrigin(grid.cols, grid.rows)
                      const remapped = fromComposer
                        ? remapMarksToOrigin(activeBlock.coordMarks ?? [], stored, center, unit)
                        : activeBlock.coordMarks
                      updatePage({
                        ...clearLibreContentFreeze(),
                        exerciseType: value,
                        topic: type.topic,
                        track: type.track,
                        coordLibre: activeBlock.coordLibre,
                        coordMarks: remapped,
                        coordOriginCol: toComposer ? center.col : undefined,
                        coordOriginRow: toComposer ? center.row : undefined,
                      })
                      return
                    }
                    updatePage({
                      ...clearLibreContentFreeze(),
                      exerciseType: value,
                      topic: type.topic,
                      track: type.track,
                      coordLibre: activeBlock.coordLibre,
                    })
                    return
                  }
                  const patch = applyType(type, activeBlock)
                  if (mixedActivity && !isLogistiqueReferenceType(value) && activeBlock.logistiqueSelection) {
                    patch.logistiqueSelection = { modules: activeBlock.logistiqueSelection.modules }
                  }
                  updatePage(patch)
                }}
              >
                {visibleTypeChoices
                  .filter((type) => !isTcf || tcfSlotShownInMenu(type.id, tcfNiveau))
                  .map((type) => {
                    const pending = logisticsDomain && logistiqueEligibleCount(type.id) === 0
                    return (
                      <option value={type.id} key={type.id} disabled={pending && isLogistiqueReferenceType(type.id)}>
                        {tcfMenuLabel(type.id, tcfNiveau) ?? (!santeActivityCompetence(type.id) ? santeActivityByType.get(type.id)?.label : undefined) ?? type.label}{pending ? ' (à compléter)' : ''}
                      </option>
                    )
                  })}
              </SelectBox>
              )}
              {activePage.domain === 'santé' && (
                <CurriculumSupportPicker domain={activePage.domain} block={activeBlock} onChange={updatePage} />
              )}
              {santeWriting?.kind === 'ecriture' && (
                <label className="libre-field is-line">
                  <span>Nombre de lignes</span>
                  <input className="libre-line-input" type="number" min={1} max={24} step={1}
                    value={activeBlock.santePeLines ?? santeWriting.nbLignes}
                    onChange={(event) => {
                      const value = event.currentTarget.valueAsNumber
                      if (Number.isInteger(value) && value >= 1 && value <= 24) updatePage({ santePeLines: value })
                    }} />
                </label>
              )}
              {listeningTopic && (
                <SelectBox label="Pistes à inclure (facultatif)" multipleValues={activeBlock.santeListeningPhrases ?? []}
                  onChange={(id) => {
                    const selected = activeBlock.santeListeningPhrases ?? []
                    const pistes = selected.includes(id) ? selected.filter((entry) => entry !== id) : [...selected, id]
                    updatePage({ santeListeningPhrases: pistes.length ? pistes : undefined, tcfFormModes: undefined,
                      count: pistes.length || Math.min(5, anatomyVocabulary[listeningTopic].filter(({ audio }) => audio).length),
                    })
                  }}>
                  {anatomyVocabulary[listeningTopic].filter(({ audio }) => audio).map((term) => (
                    <option key={term.id} value={term.id}>{anatomyLabel(term)}</option>
                  ))}
                </SelectBox>
              )}
              {activeBlock.exerciseType === SANTE_DISEASES_THEORY && (() => {
                const selected = selectedSanteDiseases(activeBlock.santeDiseaseIds).map(({ id }) => id)
                return <SelectBox label="Maladies à inclure" multipleValues={selected} onChange={(id) => {
                  const ids = selected.includes(id) ? selected.filter((value) => value !== id) : [...selected, id]
                  if (ids.length) updatePage({ ...clearLibreContentFreeze(), santeDiseaseIds: ids })
                }}>
                  {santeDiseases.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
                </SelectBox>
              })()}
              {santeBodyGame && (
                <>
                  <div className="mode-toggle-block">
                    <b>Niveau de lecture</b>
                    <div className="mode-toggle is-2" role="group" aria-label="Niveau de lecture">
                      {(['A1', 'A2'] as const).map((level) => <button key={level} type="button"
                        aria-pressed={santeLevel === level} className={santeLevel === level ? 'active' : undefined}
                        onClick={() => {
                          if (santeLevel !== level) updatePage({ santeBodyGameLevel: level, santeBodyTextId: undefined,
                            tcfExercise: undefined, libreItems: undefined, tcfFormModes: undefined })
                        }}>{level}</button>)}
                    </div>
                  </div>
                </>
              )}
              {santePractice?.kind === 'reperes' && (
                <div className="mode-toggle-block">
                  <b>Format des réponses</b>
                  <div className="mode-toggle" role="group" aria-label="Format des réponses">
                    {([['texte', 'Texte à écrire'], ['qcm', 'QCM']] as const)
                      .map(([format, label]) => <button key={format} type="button" aria-pressed={diagramFormat === format}
                        className={diagramFormat === format ? 'active' : undefined}
                        onClick={() => {
                          if (diagramFormat !== format) updatePage({ santeDiagramFormat: format, libreItems: undefined })
                        }}>{label}</button>)}
                  </div>
                </div>
              )}
              {activeBlock.exerciseType === SANTE_PAIN_FORM_TYPE && (
                <div className="mode-toggle-block">
                  <b>Format des réponses</b>
                  <div className="mode-toggle is-2" role="group" aria-label="Format des réponses">
                    {([['texte', 'Texte'], ['qcm', 'QCM']] as const).map(([format, label]) => (
                      <button key={format} type="button" aria-pressed={painFormat === format}
                        className={painFormat === format ? 'active' : undefined}
                        onClick={() => updatePage({ santePainFormat: format })}>{label}</button>
                    ))}
                  </div>
                </div>
              )}
              {(activeBlock.exerciseType === SANTE_PAIN_COMPREHENSION_TYPE || activeBlock.exerciseType === SANTE_PAIN_LISTENING_TYPE ||
                activeBlock.exerciseType === SANTE_PAIN_SITUATION_LISTENING_TYPE) && (
                <div className="mode-toggle-block">
                  <b>Format du QCM</b>
                  <div className="mode-toggle is-2" role="group" aria-label="Format du QCM">
                    {([['texte', 'Texte'], ['images', 'Image']] as const).map(([format, label]) => (
                      <button key={format} type="button" aria-pressed={painChoiceFormat === format}
                        className={painChoiceFormat === format ? 'active' : undefined}
                        onClick={() => updatePage({ santePainComprehensionFormat: format })}>{label}</button>
                    ))}
                  </div>
                </div>
              )}
              {santePractice?.kind === 'definition' && (
                <div className="mode-toggle-block">
                  <b>Format des définitions</b>
                  <div className="mode-toggle is-4" role="group" aria-label="Format des définitions">
                    {([['definition-qcm', 'QCM'], ['definition-images', 'QCM image'], ['definition', 'Écrire'], ['definition-relier', 'Relier']] as const)
                      .map(([format, label]) => <button key={format} type="button" aria-pressed={definitionFormat === format}
                        className={definitionFormat === format ? 'active' : undefined}
                        onClick={() => {
                          if (definitionFormat !== format) updatePage({ santeDefinitionFormat: format, libreItems: undefined,
                            ...(format === 'definition-relier' && activeBlock.count > 8 ? { count: 8 } : {}),
                          })
                        }}>{label}</button>)}
                  </div>
                </div>
              )}
              </div>
              {isGrammaireDomain && showGrammarCoLevel ? (
                <GrammarCoLevelControl
                  value={grammarCoLevel}
                  a1Available={grammarCoBank.some(({ supports }) => supports.some(support => support.level === 'A1'))}
                  a2Available={grammarCoBank.some(({ supports }) => supports.some(support => support.level === 'A2'))}
                  onChange={level => {
                    const eligible = grammarCoBank.filter(({ supports }) => supports.some(support => support.level === level))
                    const row = eligible.find(({ source }) => source.subthemeId === grammarCoTheme.subId) ?? eligible[0]
                    const support = row?.supports.find(support => support.level === level)
                    if (row && support && canReplaceActivitySupport(activeBlock)) updatePage(grammarSupportChange(activeBlock, row.source, support))
                  }}
                />
              ) : null}
              {(mathTheoryTopic(activeBlock.exerciseType) || isSanteTheoryType(activeBlock.exerciseType) && activeBlock.exerciseType !== SANTE_DISEASES_THEORY) && (
                <SelectBox label="Numérotation des étapes" value={activeBlock.mathTheoryStepNumbering ?? 'circle'}
                  onChange={(value) => updatePage({ mathTheoryStepNumbering: value === 'plain' ? 'plain' : 'circle' })}>
                  <option value="circle">Numéros dans des cercles</option>
                  <option value="plain">Numéros simples en gras</option>
                </SelectBox>
              )}
              {isGrammaireDomain ? <GrammarLevelControl block={activeBlock} readingQuestionCount={readingQuestionCount} onChange={updatePage}/> : null}
              {(isGrammaireDomain && isWordVocabType(activeBlock.exerciseType)) ||
                isSocieteVocabType(activeBlock.exerciseType) || isSchoolKind(activeBlock.exerciseType, 'lexique') ? (
                <SelectBox label="Présentation" value={activeBlock.grammarVocabRecall ? 'recall' : 'learn'}
                  onChange={(value) => {
                    const recall = value === 'recall'
                    if (isGrammaireDomain && isWordVocabType(activeBlock.exerciseType)) {
                      const current = activeBlock.libreInstruction
                      const usesDefault = current === wordVocabInstruction(Boolean(activeBlock.grammarVocabRecall))
                      updatePage({ grammarVocabRecall: recall, ...(usesDefault ? { libreInstruction: undefined } : {}) })
                    } else updatePage({ ...clearLibreContentFreeze(), grammarVocabRecall: recall })
                  }}>
                  <option value="learn">Lire les mots</option>
                  <option value="recall">Retrouver les mots</option>
                </SelectBox>
              ) : null}
              {hasSocieteAtlasQuestions(activeBlock.exerciseType) || isSchoolKind(activeBlock.exerciseType, 'pratique') ? (
                <SelectBox label="Présentation" value={activeBlock.completionPresentation ?? 'choice'}
                  onChange={(value) => updatePage({ ...clearLibreContentFreeze(), completionPresentation: value === 'gap' ? 'gap' : 'choice' })}>
                  <option value="choice">QCM</option>
                  <option value="gap">Lacune</option>
                </SelectBox>
              ) : null}
              {(isGrammaireDomain && availableTrueFalse > 0) || fixedListening ? (
                <SelectBox label="Présentation" value={activeBlock.grammarCoFormat ?? 'questions'}
                  onChange={(value) => updatePage({
                    ...(isSocieteCoType(activeBlock.exerciseType) || selectedGrammarCoAudio
                      ? { libreItems: undefined, libreInstruction: undefined } : clearLibreContentFreeze()),
                    grammarCoFormat: value === 'true-false' ? 'true-false' : 'questions',
                    count: fixedListening ? activeBlock.count : Math.max(1, Math.min(activeBlock.count,
                      value === 'true-false' ? availableTrueFalse : (selectedGrammarCoAudio?.exercise.questions.length ?? 1))),
                    ...(selectedGrammarCoAudio ? {} : { tcfPageBreakAfter: undefined }),
                  })}>
                  <option value="questions">Questions</option>
                  <option value="true-false">Vrai ou faux</option>
                </SelectBox>
              ) : null}
              {(libreMode && ceSupport?.kind === 'support' && ceSupport.exercise.competence === 'CE' && !ceShowsImage) || placementTask?.competence === 'CE' ? <TcfCeTextFontControl value={activeBlock.tcfCeTextFont} onChange={tcfCeTextFont => updatePage({ tcfCeTextFont })} /> : null}
              {canToggleCeFormat ? (
                <TcfCeFormatControl value={activeBlock.tcfCeFormat ?? 'texte'}
                  onChange={(tcfCeFormat) => updatePage(activePage.domain === 'santé' ? { tcfCeFormat } : { tcfCeFormat, libreItems: undefined })} />
              ) : null}
              {showTcfBank && tcfAudioSlotCount != null && tcfAudioSlotCount > 1 ? (
                <TcfCoAudioSlotsPicker
                  niveau={tcfNiveau}
                  sameLevel={activePage.domain === TCF_B1_DOMAIN}
                  typeId={activeBlock.exerciseType}
                  slots={replaceableTracks ?? (shownTcf?.competence === 'CO' ? tcfExerciseAudios(shownTcf) : activeBlock.tcfAudioSlots)}
                  expanded={libreMode}
                  replaceableTrackCount={replaceableTracks?.length ?? 0}
                  onPickAudio={changeTcfAudioSlot}
                  onChange={changeTcfSource}
                />
              ) : null}
              {activePage.domain === 'acm' ||
              activePage.domain === 'santé' ||
              isReperage ||
              isPhraseDomain ||
              isJeuxDomain ||
              isCalliDomain ||
              isVocabLearn ||
              isGramTheory ||
              isMathReferenceType(activeBlock.exerciseType) ||
              isGrammaireDomain ||
              logisticsDomain ||
              isLogique ||
              isSoutienFr ||
              isAlphabetisation ||
              isTcf ||
              isTpmLike ||
              (!libreMode && (activeBlock.libreItems?.length || activeBlock.numberLibre)) ||
              !supportsActivityDifficulty(activeBlock.exerciseType, activeBlock.count) ? null : (
                <SelectBox label={activeBlock.libreItems?.length ? 'Niveau du prochain tirage' : 'Niveau'} value={activeBlock.difficulty ?? 'moyen'}
                  onChange={(value) => updatePage({ difficulty: value as Difficulty })}>
                  {DIFFICULTY_OPTIONS.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
                </SelectBox>
              )}
              {isNumberLibreDomain && isMathProblemHelpType(activeBlock.exerciseType) && (
                <button
                  type="button"
                  className="button small secondary"
                  aria-pressed={Boolean(activeBlock.problemHelp)}
                  onClick={() => updatePage({ problemHelp: !activeBlock.problemHelp })}
                >
                  {activeBlock.problemHelp ? 'Masquer l’aide illustrée' : 'Afficher l’aide illustrée'}
                </button>
              )}
              {isQuadType ? (
                <div className="quad-libre-block">
                  <div className="mode-toggle-block">
                    <b>Formes</b>
                    <div className="mode-toggle">
                      <button
                        type="button"
                        className={!activeBlock.quadLibre ? 'active' : ''}
                        onClick={() => updatePage({ quadLibre: false, quadShapes: undefined })}
                      >
                        Hasard
                      </button>
                      <button
                        type="button"
                        className={activeBlock.quadLibre ? 'active' : ''}
                        onClick={() =>
                          updatePage({
                            quadLibre: true,
                            quadShapes: activeBlock.quadShapes?.length ? activeBlock.quadShapes : [...quadPool],
                          })
                        }
                      >
                        Choisir
                      </button>
                    </div>
                  </div>
                  {activeBlock.quadLibre ? (
                    <div className="quad-shape-list">
                      {quadPool.map((figure) => {
                        const selected = (activeBlock.quadShapes ?? quadPool).includes(figure)
                        return (
                          <button
                            key={figure}
                            type="button"
                            className={selected ? 'active' : ''}
                            aria-pressed={selected}
                            onClick={() => {
                              const current = activeBlock.quadShapes ?? [...quadPool]
                              const next = selected
                                ? current.filter((item) => item !== figure)
                                : [...current, figure]
                              updatePage({ quadShapes: next.length ? next : [figure] })
                            }}
                          >
                            {QUAD_SHAPE_LABELS[figure] ?? figure}
                          </button>
                        )
                      })}
                    </div>
                  ) : null}
                </div>
              ) : null}

    </>
  )
}
