import { fleSourceDomain } from '@/fle/domains'
import { isIsometryExercise } from '@/math/isometry'
import { isSanteOrderType } from '@/sante/phrases'
import { isCalligraphieType } from '@/calligraphie/generate'
import { getAcmActivity } from '@/acm/catalog'
import { isJeuxType } from '@/jeux/templates'
import { isPhraseLibreEditable } from '@/francais/PhraseLibreEditor'
import { parsePhraseType } from '@/francais/phrase'
import { isGrammarTheoryType } from '@/francais/grammar-theory'
import { isTcfConsignesType, isTpfFamilyDomain, tcfSlotByTypeId, tcfTypeByTypeId } from '@/tcf/catalog'
import { isTpmFamilyConsignesType } from '@/tpm/informations'
import { isAlphaEditableQuestionKind, parseAlphaType } from '@/alphabetisation/kinds'
import { parseSoutienType } from '@/francais/soutien/kinds'
import { audioOrderKind } from '@/francais/soutien/audio-order'
import { isGrammaireExerciseType, isGrammaireTheoryType } from '@/grammaire/types'
import { grammarScenarioFor } from '@/grammaire/exercises/parcours'
import { isGrammarOralVisualType } from '@/grammaire/exercises/communication'
import { isWordVocabType } from '@/grammaire/exercises/word-vocab'
import { isProtectedGrammarCo, type GrammarPresentation } from '@/grammaire/curriculum/types'
import { isLogistiqueReferenceType, logistiqueTypeForDomain } from '@/logistique/catalog'
import { LOGISTIQUE_PQ_DOMAIN } from '@/logistique/domains'
import { isFalcProblem } from '@/math/falc-problems'
import { isGeometryStoryProblem } from '@/math/geometry-story-problems'
import { isVieScolaireTheoryType, isVieScolaireType } from '@/vie-scolaire/types'
import { isSchoolKind } from '@/vie-scolaire/catalog'
import { isSocieteTheoryType, isSocieteType, isSocieteVocabType } from '@/societe/types'
import { isSanteExerciseType, isSanteTheoryType, santePracticeForType } from '@/sante/catalog'
import { isLogiqueType } from '@/logique/types'
import { isReperageCadrans, isReperageConstruire, isReperageDroites, isReperageFormes } from '@/math/coord-reperage'
import { isTransformationExercise } from '@/math/coord-transformations'
import { isAreaExercise, isPerimeterExercise, isVolumeExercise } from '@/math/mesures'
import { isMathReferenceType } from '@/math/theory-lessons'
import { hasNumericExerciseFields } from '@/math/libre-numeric-exercises'
import { isConstructionExercise } from '@/math/libre-constructions'
import { hasEditableTextExercise } from '@/math/libre-text-exercises'
import { isSchoolAlgebraExercise } from '@/math/libre-algebra'
import { isSpatialLibreExercise } from '@/math/libre-spatial-exercises'
import { isGuidedColumnType } from '@/math/guided-practice'
import { COUNT_COLLECTIONS } from '@/math/counting-collections'
import type { Domain } from '@/math/types'
import type { SheetFormat } from '../sheet-format'

const INLINE_TYPES = new Set([
  'addition-ligne', 'addition-trou', 'soustraction-ligne', 'soustraction-trou',
  'multiplication-ligne', 'multiplication-trou', 'division-ligne', 'division-trou',
])
const COLUMN_TYPES = new Set([
  'addition-colonne', 'addition-colonne-poser', 'soustraction-colonne', 'soustraction-colonne-poser',
  'multiplication-colonne', 'multiplication-colonne-poser', 'multiplication-2chiffres', 'multiplication-2chiffres-poser',
  'division-colonne', 'division-colonne-poser', 'decimaux-add-colonne', 'decimaux-add-colonne-poser',
  'decimaux-sub-colonne', 'decimaux-sub-colonne-poser', 'decimaux-mul-colonne', 'decimaux-mul-colonne-poser',
  'decimaux-div-colonne', 'decimaux-div-colonne-poser',
])
const CONVERSION_TYPES = new Set([
  'conversions-longueur', 'conversions-aire', 'conversions-volume',
  'conversions-capacite', 'conversions-masse', 'conversions-temps',
])
const NUMERIC_ORDER_TYPES = new Set(['nombres-comparer', 'nombres-ranger', 'decimaux-comparer', 'relatifs-comparer'])
const NUMBER_NOTATION_TYPES = new Set([
  'nombres-chiffres', 'nombres-lettres', 'nombres-position', 'nombres-decompose',
  'nombres-encadrer-10', 'nombres-encadrer-100', 'decimaux-encadrer', 'decimaux-encadrer-dixieme', 'nombres-pair',
])
const TPM_COLUMN_TYPES = new Set([
  'tpm-add-sub-col-3', 'tpm-add-sub-col-4', 'tpm-mul-div-col', 'tpm-dec-add-sub', 'tpm-mul-mixte', 'tpm-div-mixte',
])
const TPM_STRUCTURED_TYPES = new Set([
  'tpm-frac-color', 'tpm-frac-read',
  'tpm-rect-peri-aire', 'tpm-para-peri-aire', 'tpm-tri-peri-aire', 'tpm-rhombus-peri-aire', 'tpm-trap-peri-aire', 'tpm-circle-peri-aire',
])

export function isTestColumnType(exerciseType: string): boolean {
  return TPM_COLUMN_TYPES.has(exerciseType) || /^tcm-(?:csc-ex1[01]|cfr-ex(?:0[7-9]|10))$/.test(exerciseType)
}

function structuredMathProfile(domain: Domain, type: string) {
  if ((domain === 'algèbre' || domain === 'tpm') && type === COUNT_COLLECTIONS) return 'quantites-collection'
  if ((domain === 'algèbre' || domain === 'tpm') && isGuidedColumnType(type) || isTestColumnType(type)) return 'calcul-en-colonnes'
  if (domain === 'tpm' && (type === 'tpm-operations' || type === 'tpm-quatre-ops')) return 'calcul-en-ligne'
  if (domain === 'tpm' && type === 'tpm-conversions-mixte') return 'conversion'
  if ((domain === 'algèbre' || domain === 'géométrie' || domain === 'tpm') &&
    (hasEditableTextExercise(type) || isSchoolAlgebraExercise(type) || type === 'perimetres-composees') ||
    domain === 'tpm' && /^tpm-(priorite-ops|expressions-reduire|expressions-evaluer|equations)$/.test(type) ||
    domain === 'tcm-csc' && /^tcm-csc-ex2[2-4]$/.test(type) ||
    domain === 'tcm-cfr' && /^tcm-cfr-ex1[45]$/.test(type)) return 'calcul-structure'
  if ((domain === 'géométrie' || domain === 'tpm') && isSpatialLibreExercise(type) ||
    domain === 'tpm' && type === 'tpm-proportion-kg') return 'calcul-structure'
  if ((domain === 'algèbre' || domain === 'géométrie' || domain === 'tpm' || domain === 'tcm-cfr') &&
    hasNumericExerciseFields(type) ||
    (domain === 'géométrie' || domain === 'tpm') && (isConstructionExercise(type) || isIsometryExercise(type)) ||
    domain === 'tpm' && ['tpm-ops-decimales', 'tpm-puissances-mixte', 'tpm-relatifs-ops', 'tpm-fractions-mixte'].includes(type) ||
    domain === 'tcm-csc' && /^tcm-csc-ex(?:0[1-3]|09|1[235-79]|20)$/.test(type) ||
    domain === 'tcm-cfr' && /^tcm-cfr-ex(?:0[126]|11|18|20|27|28)$/.test(type)) return 'calcul-structure'
  if ((domain === 'algèbre' || domain === 'tpm') && (
    /^(addition|soustraction)-(tableau(?:-entetes|-melange)?|decompose)$/.test(type) ||
    ['nombres-compter-formes', 'fractions-colorier', 'fractions-lire-figure'].includes(type)) ||
    (domain === 'géométrie' || domain === 'tpm') &&
    ['mesures-segments', 'figures-nommer', 'figures-proprietes'].includes(type) ||
    domain === 'tpm' && TPM_STRUCTURED_TYPES.has(type) ||
    domain === 'tcm-csc' && /^tcm-csc-ex(?:08|14|18)$/.test(type) ||
    domain === 'tcm-cfr' && /^tcm-cfr-ex(?:05|12|13|16|17|19|2[2-6])$/.test(type)) return 'calcul-structure'
  return null
}

export function isInlineArithmetic(domain: Domain, exerciseType: string): boolean {
  return (domain === 'algèbre' || domain === 'tpm') && INLINE_TYPES.has(exerciseType)
}

export function liveEditorProfile(domain: Domain, exerciseType: string, format: SheetFormat, grammarPresentation?: GrammarPresentation) {
  domain = fleSourceDomain(domain, exerciseType)
  if (domain === 'acm' && format === 'a4-portrait' && getAcmActivity(exerciseType)) return 'activite-manuelle'
  if (domain === 'santé' && santePracticeForType(exerciseType)?.kind === 'relier') return 'association-sante'
  if (domain === 'santé' && isSanteOrderType(exerciseType)) return 'mots-dans-l-ordre'
  if (domain === 'vie-scolaire' && isSchoolKind(exerciseType, 'ordre')) return 'mots-dans-l-ordre'
  if (domain === 'vie-scolaire' && isSchoolKind(exerciseType, 'relier')) return 'association-sante'
  if (domain === 'santé') {
    const practice = santePracticeForType(exerciseType)
    if (practice) return practice.kind === 'ecouter' ? 'activite-sante' : 'question-simple'
    if (isSanteExerciseType(exerciseType)) return 'activite-sante'
  }
  if (domain === 'vie-scolaire' && isSchoolKind(exerciseType, 'lexique')) return 'vocabulaire-illustre'
  if (domain === 'société') {
    if (/^societe-.+-(ce|co|po|pe)$/.test(exerciseType)) return 'activite-societe'
    if (isSocieteVocabType(exerciseType)) return 'vocabulaire-illustre'
  }
  if (domain === 'grammaire') {
    if (grammarScenarioFor(exerciseType)) return 'parcours-grammaire'
    if (isGrammarOralVisualType(exerciseType)) return 'oral-grammaire'
    if (isWordVocabType(exerciseType)) return 'vocabulaire-illustre'
  }
  if (format === 'a4-portrait') {
    if (isTpfFamilyDomain(domain) && isTcfConsignesType(exerciseType)) return 'informations-tcf'
    if (isTpmFamilyConsignesType(exerciseType)) return 'theorie'
  }
  if (format === 'a4-portrait' || domain === 'algèbre' || domain === 'géométrie') {
    const structured = structuredMathProfile(domain, exerciseType)
    if (structured) return structured
  }
  const geometry = domain === 'géométrie' || domain === 'tpm'
  if (geometry && isPerimeterExercise(exerciseType)) return 'perimetre'
  if (geometry && isAreaExercise(exerciseType)) return 'aire'
  if (geometry && isVolumeExercise(exerciseType)) return 'volume'
  if (isInlineArithmetic(domain, exerciseType)) return 'calcul-en-ligne'
  if ((domain === 'algèbre' || domain === 'tpm') && COLUMN_TYPES.has(exerciseType)) return 'calcul-en-colonnes'
  if (geometry && CONVERSION_TYPES.has(exerciseType)) return 'conversion'
  if (domain === 'algèbre' && NUMERIC_ORDER_TYPES.has(exerciseType)) return 'ordre-numerique'
  if ((domain === 'algèbre' || domain === 'tpm') && NUMBER_NOTATION_TYPES.has(exerciseType) ||
    domain === 'tpm' && (exerciseType === 'tpm-decompose-99' || exerciseType === 'tpm-decompose-9999')) return 'notation-numerique'
  if ((domain === 'algèbre' || domain === 'tpm') && exerciseType === 'nombres-suite' ||
    domain === 'tpm' && ['tpm-suite', 'tpm-grandes-suites', 'tpm-suites-6'].includes(exerciseType) ||
    domain === 'tcm-csc' && ['tcm-csc-ex04', 'tcm-csc-ex05'].includes(exerciseType)) return 'suite-numerique'
  const logistics = logistiqueTypeForDomain(exerciseType, domain)
  if (domain === 'grammaire' && isGrammaireTheoryType(exerciseType) ||
    domain === 'français' && isGrammarTheoryType(exerciseType) ||
    domain === 'santé' && (isSanteTheoryType(exerciseType) || exerciseType === 'sante-pharmacie-vocabulaire-a1' ||
      exerciseType === 'sante-soins-vocabulaire-a1' && format === 'a4-portrait') ||
    (domain === 'algèbre' || geometry) && isMathReferenceType(exerciseType) ||
    domain === 'société' && isSocieteTheoryType(exerciseType) ||
    domain === 'vie-scolaire' && isVieScolaireTheoryType(exerciseType) ||
    logistics && isLogistiqueReferenceType(exerciseType)) return 'theorie'
  if (domain === 'logique' && isLogiqueType(exerciseType)) return 'logique-visuelle'
  const wordKind = domain === 'alphabetisation' ? parseAlphaType(exerciseType)?.kind
    : domain === 'soutien-fr' ? parseSoutienType(exerciseType)?.kind : undefined
  if (wordKind === 'lettres' || wordKind === 'lettres-maj' || wordKind === 'lettres-min' ||
    wordKind === 'souligner-maj' || wordKind === 'souligner-min') return 'lettres-et-graphèmes'
  if (wordKind === 'lire-grille' || wordKind === 'lire-cursive') return 'lecture-en-grille'
  if (wordKind === 'entourer') return 'mots-a-entourer'
  if (wordKind === 'syllabes' || wordKind === 'syllabes-cv' || wordKind === 'syllabes-long') return 'grille-syllabique'
  if (wordKind === 'dictee' || wordKind === 'dictee-mots') return 'dictee-de-mots'
  if (wordKind === 'lire' || wordKind === 'lire-phrases') return 'lecture-de-phrases'
  if (wordKind === 'ordre' || wordKind === 'ordre-phrases') return 'mots-dans-l-ordre'
  if (isAlphaEditableQuestionKind(wordKind)) return 'questions-alphabetisation'
  if (wordKind === 'compter') return 'sons-a-compter'
  if (wordKind === 'determinants') return 'determinants'
  if (wordKind === 'lettres-phrase') return 'lettres-dans-phrase'
  if (wordKind === 'relier') return 'syllabes-a-relier'
  if (wordKind === 'mots-meles') return 'mots-meles'
  if (audioOrderKind(wordKind)) return 'association-audio'
  if (wordKind === 'syllabe-son' || wordKind === 'syllabe-son-qr' || wordKind === 'syllabes-prononcer') return 'syllabes-audio'
  if (wordKind === 'ecouter' || wordKind === 'ecouter-image') return 'ecoute-de-mots'
  if (logistics || domain === LOGISTIQUE_PQ_DOMAIN || domain === 'alicia' && exerciseType === 'alicia-voca-phrase' ||
    domain === 'algèbre' && isFalcProblem(exerciseType) || geometry && isGeometryStoryProblem(exerciseType) || domain === 'société' && isSocieteType(exerciseType) ||
    domain === 'vie-scolaire' && isVieScolaireType(exerciseType)) return 'question-simple'
  if (domain === 'grammaire' && isGrammaireExerciseType(exerciseType)) {
    if (isProtectedGrammarCo(exerciseType)) return 'audio-grammaire'
    if (grammarPresentation) return 'grammaire-graduee'
  }
  if (isTpfFamilyDomain(domain)) {
    const slot = tcfSlotByTypeId[exerciseType] ?? tcfTypeByTypeId[exerciseType]
    if (slot?.competence === 'CE') return 'document'
    if (slot?.competence === 'CO') return 'audio-qcm'
    if (slot?.competence === 'PE') return 'production-ecrite'
    if (slot?.competence === 'PO') return 'production-orale'
  }
  if (wordKind === 'mots') return 'mots-illustres'
  if (wordKind === 'completer') return 'mot-a-trou'
  if (domain === 'gattegno') {
    if (parsePhraseType(exerciseType)?.kind === 'svc') return 'syntaxe-gattegno'
    if (/^phrase-tableau-(categories|mots|vide)$/.test(exerciseType)) return 'tableau-gattegno'
    if (isPhraseLibreEditable(exerciseType)) return 'phrase'
  }
  if (domain === 'tpm' && (NUMERIC_ORDER_TYPES.has(exerciseType) || exerciseType === 'tpm-comparer' || exerciseType === 'tpm-ranger') ||
    domain === 'tcm-csc' && ['tcm-csc-ex06', 'tcm-csc-ex07', 'tcm-csc-ex25'].includes(exerciseType) ||
    domain === 'tcm-cfr' && (exerciseType === 'tcm-cfr-ex03' || exerciseType === 'tcm-cfr-ex04')) return 'ordre-numerique'
  if (format === 'a4-portrait') {
    if (geometry && (isReperageConstruire(exerciseType) || isReperageDroites(exerciseType))) return 'questions-de-reperage'
    if (geometry && (isReperageFormes(exerciseType) || isReperageCadrans(exerciseType))) return 'points-de-reperage'
    if (geometry && isTransformationExercise(exerciseType)) return 'symetrie'
    if (domain === 'calligraphie' && isCalligraphieType(exerciseType)) return 'calligraphie'
    if (domain === 'jeux' && isJeuxType(exerciseType)) return 'cartes'
  }
  return null
}

type LiveEditorProfile = ReturnType<typeof liveEditorProfile>

export function isTcfLiveProfile(profile: LiveEditorProfile): boolean {
  return profile === 'document' || profile === 'audio-qcm' || profile === 'audio-grammaire' ||
    profile === 'production-ecrite' || profile === 'production-orale' || profile === 'activite-sante' ||
    profile === 'activite-societe' || profile === 'oral-grammaire'
}

export function isCalculationProfile(profile: LiveEditorProfile): boolean {
  return profile === 'calcul-en-ligne' || profile === 'calcul-en-colonnes' || profile === 'conversion' ||
    profile === 'ordre-numerique' || profile === 'notation-numerique' || profile === 'suite-numerique' || profile === 'calcul-structure'
}

export function isFigureMeasureProfile(profile: LiveEditorProfile): boolean {
  return profile === 'perimetre' || profile === 'aire' || profile === 'volume'
}

export function hasFlatRegeneration(profile: LiveEditorProfile): boolean {
  return isCalculationProfile(profile) || profile === 'logique-visuelle' || profile === 'question-simple' ||
    profile === 'mots-dans-l-ordre' || profile === 'questions-alphabetisation' || profile === 'syntaxe-gattegno' ||
    profile === 'vocabulaire-illustre' || isFigureMeasureProfile(profile)
}

export function usesIndependentHalves(profile: LiveEditorProfile): boolean {
  return hasFlatRegeneration(profile) || isIndependentListProfile(profile) || profile === 'association-audio'
}

export function opensWithoutOverlay(profile: LiveEditorProfile): boolean {
  return isTcfLiveProfile(profile) || hasFlatRegeneration(profile) || profile === 'calligraphie' || profile === 'cartes' || profile === 'phrase' ||
    profile === 'mots-illustres' || profile === 'mot-a-trou' || profile === 'theorie' ||
    profile === 'question-simple' || profile === 'grammaire-graduee' || profile === 'questions-de-reperage' || profile === 'mots-dans-l-ordre' ||
    isIndependentListProfile(profile) || profile === 'association-audio' || profile === 'symetrie' ||
    profile === 'points-de-reperage' || profile === 'tableau-gattegno' || profile === 'activite-manuelle' ||
    profile === 'parcours-grammaire' || profile === 'informations-tcf' || profile === 'association-sante' || profile === 'quantites-collection'
}

export function isWordListProfile(profile: LiveEditorProfile): boolean {
  return profile === 'lettres-et-graphèmes' || profile === 'grille-syllabique' ||
    profile === 'dictee-de-mots' || profile === 'lecture-de-phrases' || isAlphaWordGridProfile(profile)
}

export function isAlphaWordGridProfile(profile: LiveEditorProfile): boolean {
  return profile === 'lecture-en-grille' || profile === 'mots-a-entourer'
}

export function isIndependentListProfile(profile: LiveEditorProfile): boolean {
  return isWordListProfile(profile) || profile === 'syllabes-audio' || profile === 'sons-a-compter' ||
    profile === 'determinants' || profile === 'ecoute-de-mots' || profile === 'lettres-dans-phrase' ||
    profile === 'syllabes-a-relier' || profile === 'mots-meles'
}

export function writesNativePayload(profile: LiveEditorProfile, patch: object): boolean {
  if (profile === 'parcours-grammaire') return Object.hasOwn(patch, 'grammarScenarioExercises')
  if (isTcfLiveProfile(profile)) return Object.hasOwn(patch, 'tcfExercise')
  if (profile === 'calligraphie') return Object.hasOwn(patch, 'calliText')
  if (profile === 'cartes') return Object.hasOwn(patch, 'gameEntries') || Object.hasOwn(patch, 'gameText') ||
    Object.hasOwn(patch, 'gameSeriesName') || Object.hasOwn(patch, 'gameSource')
  if (profile === 'mots-illustres') return Object.hasOwn(patch, 'soutienMotsEntries')
  if (profile === 'mot-a-trou') return Object.hasOwn(patch, 'soutienCompleterEntries')
  if (profile === 'questions-de-reperage') return Object.hasOwn(patch, 'coordQuestionsLibre')
  if (profile === 'points-de-reperage') return Object.hasOwn(patch, 'coordMarks') || Object.hasOwn(patch, 'coordLibre')
  if (profile === 'symetrie') return Object.hasOwn(patch, 'coordMarks')
  return profile === 'phrase' && (Object.hasOwn(patch, 'phraseItems') || Object.hasOwn(patch, 'phraseInstruction'))
}
