import { lessonTopic } from '@/fle/health'
import { fleTypeAtLevel } from '@/fle/curriculum'
import { fleLevelForDomain, fleSourceDomain, isFleDomain } from '@/fle/domains'
import { LOGISTIQUE_EVALUATION_DOMAIN } from '@/logistique/domains'
import { grammarScenarios } from '@/grammaire/exercises/parcours'
import { exerciseTypeById, isArchivedMathPractice, typesForTopic } from '@/math/catalog'
import { isMathTopicGlossary, mathGlossaryCompletionType } from '@/math/glossary-banks'
import { ALL_PROPERTIES_THEORY, SHAPE_PROPERTIES_TOPIC } from '@/math/shape-properties'
import { isTpfFamilyDomain, TCF_CSC_DOMAIN } from '@/tcf/catalog'
import { TCF_REGLEMENT_TYPE } from '@/tcf/ce-reglement'
import { tpfPlacementTask } from '@/tcf/tpf-placement'
import { blockPointsTotal } from '@/tpm/test'
import {
  ALPHA_LETTER_KINDS,
  ALPHA_SPECIAL_KINDS,
  parseAlphaType,
} from '@/alphabetisation/kinds'
import {
  alphaExerciseTypeId,
  alphaThemeById,
  resolveAlphaSelection,
} from '@/alphabetisation/themes'
import { SOUTIEN_KINDS, parseSoutienType } from '@/francais/soutien/kinds'
import { soutienBankById } from '@/francais/soutien/banks'
import { audioOrderKind, defaultAudioOrderCapacity } from '@/francais/soutien/audio-order'
import { SOUTIEN_LISTEN_MAX, SOUTIEN_SYLLABLE_PAIR_MAX } from '@/francais/soutien/gen-kind-helpers'
import {
  resolveSoutienSelection,
  soutienExerciseTypeId,
} from '@/francais/soutien/themes'
import {
  gramExerciseTypeId,
  resolveGramSubthemeAll,
  subthemesForTopicAll,
} from '@/grammaire/exercises'
import { GRAM_EXERCISE_KINDS } from '@/grammaire/exercises/kinds'
import { GRAMMAR_NEW_PILOT_TYPES, GRAMMAR_ACTIVE_BANKS, grammarBanksForType } from '@/grammaire/curriculum/registry'
import { grammarSkillMenuChoices } from '@/grammaire/exercises/skill-banks'
import { CASE_BOARD_SHAPES, COORD_LETTER_MAX } from '@/math/coord-reperage'
import { TRANSFORM_MAX_POINTS } from '@/math/coord-transformations'
import { isGrammarTheoryType } from '@/francais/grammar-theory'
import { isSocieteTheoryType } from '@/societe/types'
import { isVieScolaireTheoryType } from '@/vie-scolaire/types'
import { mathTheoryTopic, MATH_THEORY_PREFIX } from '@/math/theory-lessons'
import { isLogistiqueDomain, isLogistiqueReferenceType, logistiqueType, logistiqueTypeChoices } from '@/logistique/catalog'
import { isSanteTheoryType, santeActivityCompetence, santeActivityLevel, santeLevelsForTopic } from '@/sante/catalog'
import { fixedSanteThemeLevels } from '@/sante/soins-topics'
import type { SanteLevel } from '@/sante/types'
import type { Domain, ExerciseBlock, WorksheetPage } from '@/math/types'

/** Types d’exercice proposés pour le bloc actif. */
export function typeChoicesForBlock(
  domain: Domain,
  block: Pick<ExerciseBlock, 'exerciseType' | 'topic' | 'track'>,
) {
  if (isLogistiqueDomain(domain)) {
    const choices = logistiqueTypeChoices(block.topic, block.exerciseType)
    return domain === LOGISTIQUE_EVALUATION_DOMAIN ? choices.filter((type) => !isLogistiqueReferenceType(type.id)) : choices
  }
  if (isTpfFamilyDomain(domain)) {
    const types = typesForTopic(block.topic)
    const placement = domain === 'tpf' && Boolean(tpfPlacementTask(block.exerciseType))
    return types.filter((type) => Boolean(tpfPlacementTask(type.id)) === placement &&
      (type.id !== TCF_REGLEMENT_TYPE || domain === TCF_CSC_DOMAIN))
  }
  if (domain === 'soutien-fr') domain = fleSourceDomain(domain, block.exerciseType)
  if (domain === 'soutien-fr') {
    const bankId =
      parseSoutienType(block.exerciseType)?.bankId ??
      resolveSoutienSelection(block.topic, block.exerciseType)?.sound.bankId ??
      'a'
    const bank = soutienBankById(bankId)
    return SOUTIEN_KINDS.filter(({ id }) => !bank || !audioOrderKind(id) ||
      soutienExerciseTypeId(bankId, id) === block.exerciseType || defaultAudioOrderCapacity(bank, id) > 0).map(
      (kind) => exerciseTypeById[soutienExerciseTypeId(bankId, kind.id)],
    ).filter((t): t is NonNullable<typeof t> => Boolean(t))
  }
  if (domain === 'alphabetisation') {
    const bankId =
      parseAlphaType(block.exerciseType)?.bankId ??
      resolveAlphaSelection(block.topic, block.exerciseType)?.sound.bankId ??
      'a'
    const theme = alphaThemeById(block.topic)
    const kinds =
      theme?.mode === 'special'
        ? ALPHA_SPECIAL_KINDS.filter((k) =>
            Boolean(exerciseTypeById[alphaExerciseTypeId(bankId, k.id)]),
          )
        : ALPHA_LETTER_KINDS
    const bank = soutienBankById(bankId)
    return kinds.filter(({ id }) => !bank || !audioOrderKind(id) ||
      alphaExerciseTypeId(bankId, id) === block.exerciseType || defaultAudioOrderCapacity(bank, id) > 0)
      .map((kind) => exerciseTypeById[alphaExerciseTypeId(bankId, kind.id)])
      .filter((t): t is NonNullable<typeof t> => Boolean(t))
  }
  if (domain === 'grammaire') {
    const sub =
      resolveGramSubthemeAll(block.topic, block.exerciseType) ??
      subthemesForTopicAll(block.topic)[0]
    if (!sub) {
      return typesForTopic(block.topic)
    }
    const theory = sub.theoryTypeIds
      .map((id) => exerciseTypeById[id])
      .filter((t): t is NonNullable<typeof t> => Boolean(t))
    const practice = GRAM_EXERCISE_KINDS.map((kind) => {
      const id = gramExerciseTypeId(sub.id, kind.id)
      return exerciseTypeById[id]
    }).filter((t): t is NonNullable<typeof t> => Boolean(t))
    const graded=GRAMMAR_NEW_PILOT_TYPES.filter(type=>grammarBanksForType(type.id).some(bank=>bank.subthemeId===sub.id))
    const scenarios = grammarScenarios
      .filter(scenario => scenario.type.topic === sub.topic && scenario.subthemeId === sub.id)
      .map(scenario => scenario.type)
    if(['c1','c2','c3'].includes(sub.id)){
      const ids=[...new Set(GRAMMAR_ACTIVE_BANKS.filter(b=>b.subthemeId===sub.id).map(b=>b.activityId))]
      return [...theory, ...scenarios, ...ids.map(id=>exerciseTypeById[id]).filter((t):t is NonNullable<typeof t>=>Boolean(t))]
    }
    const choices=[...theory, ...scenarios, ...practice, ...graded]
    if(sub.id==='famille'){
      // Family readings use Photo de famille; writing remains last.
      const available=choices.filter(t=>t.id!=='gram-ex-famille-fam-recit')
      return [...available.filter(t=>t.id!=='gram-ex-famille-fam-pe'),...available.filter(t=>t.id==='gram-ex-famille-fam-pe')]
    }
    return choices
  }
  const choices = typesForTopic(
    isFleDomain(domain) ? lessonTopic(fleLevelForDomain(domain), block.exerciseType, block.topic) : block.topic,
    domain === 'français' ? (block.track ?? 'voc') : undefined,
  )
  if (isFleDomain(domain)) return choices.filter(type => fleTypeAtLevel(domain, type.id))
  if (domain !== 'algèbre' && domain !== 'géométrie') return choices

  const theoryId = `${MATH_THEORY_PREFIX}${block.topic}`
  const theory = choices.find((type) => type.id === theoryId)
  const savedType = exerciseTypeById[block.exerciseType]
  const movedFromFigures = block.topic === 'figures' && savedType &&
    (['vues-solides', SHAPE_PROPERTIES_TOPIC, 'transformations'].includes(savedType.topic) || mathTheoryTopic(savedType.id) === 'figures')
  const review = (id: string) => isMathTopicGlossary(id) || id === mathGlossaryCompletionType(block.topic)
  const practice = savedType && (isArchivedMathPractice(savedType.id) || movedFromFigures) &&
    !choices.some(({ id }) => id === savedType.id)
    ? [...choices.filter(({ id }) => !review(id)), savedType, ...choices.filter(({ id }) => review(id))]
    : choices
  if (theory) return [theory, ...practice.filter((type) => type.id !== theoryId)]
  return savedType?.id === theoryId ? [savedType, ...practice] : practice
}

export function typeMenuChoicesForBlock(domain: Domain, block: Pick<ExerciseBlock, 'exerciseType' | 'topic' | 'track'>) {
  const types = typeChoicesForBlock(domain, block)
  if (isFleDomain(domain)) return types
  const menu = domain === 'grammaire' ? grammarSkillMenuChoices(block.topic, types) : types
  let theoryIndex = 0
  return menu.map(type => isTheoryMenuType(type.id) ? { ...type, label: `Théorie ${romanNumber(++theoryIndex)}${type.id === ALL_PROPERTIES_THEORY ? ' · Toutes les formes' : ''}` } : type)
}

export function isTheoryMenuType(id: string): boolean {
  return Boolean(mathTheoryTopic(id)) || isGrammarTheoryType(id) || isSanteTheoryType(id) ||
    isSocieteTheoryType(id) || isVieScolaireTheoryType(id) || logistiqueType(id)?.kind === 'theorie'
}

function romanNumber(number: number): string {
  const pairs = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'],
    [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']] as const
  let result = ''
  for (const [value, symbol] of pairs) {
    result += symbol.repeat(Math.floor(number / value))
    number %= value
  }
  return result
}

export function santeMenuLevels(topic: string) {
  return fixedSanteThemeLevels[topic] ? [] : santeLevelsForTopic(topic)
}

export function santeLevelForMenu(exerciseType: string, levels: readonly SanteLevel[]) {
  return levels.length > 1 ? santeActivityLevel(exerciseType) ?? levels[0] : levels[0]
}

export function santeTypeMenuChoices<T extends { id: string }>(
  types: readonly T[], exerciseType: string, level: SanteLevel | undefined,
): T[] {
  const choices = types.filter(({ id }) =>
    !level || id === exerciseType || santeActivityLevel(id) === level || santeActivityCompetence(id),
  )
  return choices.filter(({ id }) => {
    const competence = santeActivityCompetence(id)
    if (!competence) return true
    const supports = choices.filter((choice) => santeActivityCompetence(choice.id) === competence)
    const representative = supports.find((choice) => choice.id === exerciseType) ??
      supports.find((choice) => santeActivityLevel(choice.id) === level) ?? supports[0]
    return representative?.id === id
  })
}

type MaxQuestionsFlags = {
  isComposer: boolean
  isFormes: boolean
  isTransform: boolean
  isReperage: boolean
  soutienKind: string | undefined
}

/** Plafond du champ Questions / Mots / Lignes selon le type. */
export function maxQuestionsFor({
  isComposer,
  isFormes,
  isTransform,
  isReperage,
  soutienKind,
}: MaxQuestionsFlags): number {
  if (isComposer) return COORD_LETTER_MAX - 1
  if (isFormes) return CASE_BOARD_SHAPES
  if (isTransform) return TRANSFORM_MAX_POINTS
  if (isReperage) return COORD_LETTER_MAX
  if (soutienKind === 'lettres' || soutienKind === 'lettres-maj' || soutienKind === 'lettres-min')
    return 15
  if (soutienKind === 'syllabes' || soutienKind === 'syllabes-cv' || soutienKind === 'syllabes-long')
    return 10
  if (
    soutienKind === 'souligner-maj' ||
    soutienKind === 'souligner-min' ||
    soutienKind === 'syllabes-prononcer'
  ) {
    return 16
  }
  if (soutienKind === 'relier') return SOUTIEN_SYLLABLE_PAIR_MAX
  if (
    soutienKind === 'completer' ||
    soutienKind === 'syllabe-son' ||
    soutienKind === 'syllabe-son-qr'
  ) {
    return 18
  }
  if (soutienKind === 'ecouter' || soutienKind === 'ecouter-image') return SOUTIEN_LISTEN_MAX
  if (
    soutienKind === 'lettres-phrase' ||
    soutienKind === 'determinants' ||
    soutienKind === 'dictee'
  ) {
    return 16
  }
  if (soutienKind === 'compter' || soutienKind === 'ordre') return 12
  if (soutienKind === 'lire') return 19
  if (
    soutienKind === 'associer-audio' ||
    soutienKind === 'associer-image' ||
    soutienKind === 'associer-syllabe'
  ) {
    return 3
  }
  return 30
}

const scoresBySheet = new WeakMap<WorksheetPage, { pointsPerQuestion: number; score: number }>()

/** Total des points du document (toutes les feuilles de l’aperçu). */
export function sheetTotalPoints(
  previewWorksheets: WorksheetPage[],
  pointsPerQuestion: number,
): number {
  return previewWorksheets.reduce((sum, page) => {
    const previous = scoresBySheet.get(page)
    if (previous?.pointsPerQuestion === pointsPerQuestion) return sum + previous.score
    const score = page.blocks?.length
      ? page.blocks.reduce((total, block) => total + blockPointsTotal(block.items, block.pointsPerQuestion ?? pointsPerQuestion), 0)
      : blockPointsTotal(page.items, page.pointsPerQuestion ?? pointsPerQuestion)
    scoresBySheet.set(page, { pointsPerQuestion, score })
    return sum + score
  }, 0)
}
