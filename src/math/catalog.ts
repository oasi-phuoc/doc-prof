import { CASE_BOARD_SHAPES, COMPOSER_INSTRUCTION, DEFAULT_CASE_BOARD_SHAPES } from './coord-reperage'
import { REAL_MAP_INSTRUCTION } from './real-map-practice'
import { ADDITION_COLUMN, ADDITION_COLUMN_VARIANTS, LEGACY_ADDITION_COLUMN, SUBTRACTION_COLUMN, LEGACY_SUBTRACTION_COLUMN, schoolColumnVariants } from './column-arith'
import { PERCENTAGE_NOTION, percentageNotionInstruction } from './percentage-practice'
import { ADDITION_TABLE, ADDITION_TABLE_VARIANTS, LEGACY_ADDITION_TABLES, SUBTRACTION_TABLE, LEGACY_SUBTRACTION_TABLES, operationTableVariants } from './op-table'
import { NUMBER_RIDDLE_MAX_QUESTIONS } from './number-riddles'
import { measurementWorkshopTypes } from './measurement-workshop'
import { isAreaExercise } from './area-practice'
import { measurementSkills, READ_CAPACITY_SCALE, READ_MASS_SCALE } from './measurement-practice'
import { ESTIMATE_QUOTIENTS_ON_TRACK, worksheetPracticeTypes } from './worksheet-practice'
import { DECIMAL_TENTH_BOUNDS, DECIMAL_UNIT_BOUNDS } from './number-intervals'
import { PYTHAGORAS_TOPIC } from './pythagoras'
import { OPERATION_PROPERTIES_TOPIC } from './operation-properties'
import { POWER_CHAINS, POWER_PROBLEMS } from './power-templates'
import { POWER_CUBES, POWER_ROOT_BOUNDS, PRIORITIES_EXERCISE, PRIORITIES_TOPIC, ROOT_CUBES, ROOTS_TOPIC } from './power-practice'
import { NUMBER_CROSSWORDS_TOPIC } from './number-crosswords'
import { ROOT_COMBINE, ROOT_ESTIMATE, ROOT_SIGNED, rootPracticeTypes } from './root-practice'
import { archivedPriorityPracticeTypes, priorityPracticeTypes } from './priority-practice'
import { algebraWorksheetTypes, algebraSituationType } from './algebra-worksheet'
import { proportionWorksheetTypes } from './proportion-worksheet'
import { EQUATION_GRAPHS, equationWorksheetTypes } from './equation-worksheet'
import { CHART_TOPIC, chartExerciseTypes } from './reading-charts'
import { falcProblemTypes } from './falc-problems'
import { COMMON_NUMBER_LISTS } from './common-number-lists'
import { COMPARISON_TOPIC, comparisonTypes } from './comparison'
import { ADDITION_MENTAL, ADDITION_MENTAL_VARIANTS, chocolateDivisionInstruction, LEGACY_HEXAGON_ADDITION, pictureMathTypes, SUBTRACTION_MENTAL } from './arithmetic-pictures'
import { BUTTERFLY_INSTRUCTION, LADYBUG_INSTRUCTION, MAX_CLOSEST_QUESTIONS, mentalTypes, MIN_CLOSEST_QUESTIONS, squirrelInstruction, TRAIL_MAX_COUNT } from './mental-practice'
import { countingTypes } from './counting'
import { MEASUREMENT_TOPIC, TIME_MEASUREMENT_TOPIC, measurementTypes } from './measurement-pictures'
import { additionPicturePractices, comparisonPractices, countingPractices, decompositionPractices, legacyAdditionMazePractice, legacyMultiplicationPicturePractices, legacyPyramidBricksPractice, legacyTwentyCardsPractice, measurementPractices, multiplicationPicturePractices, subtractionBlackjackPractice, subtractionPicturePractices } from './picture-exercise-catalog'
import { LOGISTIQUE_EVALUATION_DOMAIN, LOGISTIQUE_PQ_DOMAIN } from '@/logistique/domains'
import { LOGISTIQUE_PQ_EXERCISE_TYPES, LOGISTIQUE_PQ_TOPICS } from '@/logistique-pq/catalog'
import { archivedShapeUnits, ADDITION_BRIDGE_THEORY, ADDITION_THEORY, ARCHIVED_CAPACITY_THEORY, ARCHIVED_EQUATION_ADDITION_THEORY, ARCHIVED_ROOT_CUBIC_THEORY, ARCHIVED_CONVERSION_THEORIES, ARCHIVED_COUNT_SHAPES_THEORY, ARCHIVED_EXPRESSION_THEORIES, ARCHIVED_POWER_THEORIES, ARCHIVED_MULTIPLES_COMMON_THEORY, ARCHIVED_NUMBER_COMPARISON_THEORY, ARCHIVED_OBJECT_SHAPES_THEORY, ARCHIVED_RELIEF_THEORY, ARCHIVED_RELATIVE_OPERATIONS_THEORY, ARCHIVED_ROUNDING_HUNDRED_THEORY, ARCHIVED_SUBTRACTION_FORWARD_THEORY, ARCHIVED_TURNED_SHAPES_THEORY, ARCHIVED_WRITE_NUMBERS_THEORY, MATH_THEORY_PREFIX, mathTheoryLessons, mathTheoryUnitForType, mathTheoryUnitsByTopic, SUBTRACTION_JUMPS_THEORY } from './theory-lessons'
import { CONNECT_NUMBERS, CONNECT_INSTRUCTION, NUMBER_DRAWING_COUNT } from './number-reading'
import { COUNT_COLLECTIONS, COUNTING_CASES } from './counting-collections'
import { DIVISION_PICTURE_MAX_QUESTIONS, divisionPictureInstruction, ILLUSTRATED_DIVISION } from './illustrated-division'
import { GRID_TRAILS, SNACK_TABLE } from './reperage-games'
import { TOWN_MAP } from './town-map'
import { PARK_PERIMETER } from './park-perimeter'
import { PERIMETER_CIRCLE, PERIMETER_FIGURES, PERIMETER_MISSING } from './mesures'
import { reperageExercises, reperagePracticeTypes } from './reperage-practice'
import { geometryPractice, QUADRANT_DEFAULT_POINTS, QUADRANT_INSTRUCTION, QUADRANT_MAX_POINTS } from './geometry-curriculum-practice'
import { BASE_TEN_EXCHANGES, COLOR_BEAMS_MAX_DISCS, COMPARISON_WORKSHOP, DECIMAL_NUMBER_LINE, COMPARISON_WORKSHOP_EXERCISES, comparisonWorkshopExercise, LARGE_COLLECTIONS, LEGACY_COMPARISON_HUNDREDS_BOUNDS, NUMBER_PLACEMENT_MAX_QUESTIONS, NUMBER_RIDDLES, NUMBER_SEQUENCES_TOPIC, NUMBER_TAGS, THROWING_GAME, THROWING_GAME_MAX_QUESTIONS, SORT_NUMBERS } from './numeracy-workshop'
import { CIRCLE_SHAPE_WORKSHOP, COPY_FIGURES_WORKSHOP, DESCRIPTION_WORKSHOP, MOSAIC_WORKSHOP, POINT_CLOUD_WORKSHOP, RIGHT_ANGLE_WORKSHOP, SUPERPOSITION_WORKSHOP, SYMMETRY_QUESTIONS_PER_SHEET, SYMMETRY_WORKSHOP } from './geometry-workshop'
import { REFLECTION_GRID_EXERCISE, REFLECTION_QUESTIONS_PER_SHEET } from './isometry'
import { AXIAL_SYMMETRY_ON_AXES, CENTRAL_SYMMETRY_ON_AXES } from './coord-transformations'
import { CLASSIFY_ANGLES } from './geometry-practice'
import { FIGURE_PROPERTIES } from './figures-school'
import { geometryStoryTypes } from './geometry-story-problems'
import { COMPLETE_FIGURES, COMPLETE_GRID_SQUARES, SHAPE_REASONS } from './figure-construction'
import { BAG_ADD, BAG_MAX_MOVED, BAG_MAX_START, BAG_SUBTRACT, CALCULATION_CHAIN, DICE_TOTALS, FISHING_ADDITION, FISHING_DIVISION, FISHING_MULTIPLICATION, fishingInstruction, MISSING_NUMBER_TYPES, MISSING_SIGNS, PICTURE_ADDITIONS, PICTURE_ADDITION_MAX_TOTAL, SUBTRACTION_TARGETS, subtractionTargetInstruction, SUM_BUBBLES } from './illustrated-arithmetic'
import { isProblemStudyType, PROBLEM_CHOICE_COUNT, PROBLEM_READING_COUNT, READ_PROBLEM, READ_PROBLEM_INSTRUCTION, UNDERSTAND_PROBLEM, UNDERSTAND_PROBLEM_INSTRUCTION } from './problem-study'
import { COMPLEX_PROBLEMS, complexProblemOptions } from './complex-problems'
import { groupedProblemFamilies, isGroupedProblemSource, problemFamilyDefaultCount } from './grouped-problems'
import { SHEEP_PEN_SUBTRACTION, SUBTRACTION_IMAGES, SUBTRACTION_IMAGE_MAX_TOTAL } from './subtraction-objects'
import { subtractionTheories } from './subtraction-theory'
import { MIXED_PROPERTIES, SHAPE_PROPERTIES_REVIEW, SHAPE_PROPERTIES_TOPIC, shapePropertyType, shapeStudies } from './shape-properties'
import { DECIMAL_LINE_PRACTICE, LENGTH_PRACTICE, PLACE_VALUE_PRACTICE, SHAPE_PRACTICE } from './fundamental-practice'
import { SHORT_PROBLEM_DISTANCES, SHORT_PROBLEM_HOURS, SHORT_PROBLEM_PRICES } from './short-problems'
import { ALGEBRA_GLOSSARY, FORMES_VOCABULARY, GEOMETRY_GLOSSARY, LEGACY_ALGEBRA_GLOSSARY, LEGACY_GEOMETRY_GLOSSARY, MATH_TOPIC_GLOSSARY_PREFIX, isMathTopicGlossary, mathGlossaryBank, mathGlossaryCompletionType } from './glossary-banks'
import { SCHOOL_NAMING_COUNT } from './figures-school'
import { SHAPE_ASSEMBLY } from './visual-shapes'
import { CFR_GUIDED_TYPES } from './cfr-guided-practice'
import { ASSEMBLE_SOLID, ASSEMBLE_SOLID_PLAN, CAMERA_VIEWS, COMPARE_SOLID_PLANS, COMPLETE_SOLID_PLAN, DRAW_SOLID_VIEWS, GRID_COORDINATE_INSTRUCTION, SIDE_VIEW, TOP_VIEW } from './spatial-reasoning'
import { ARCHIVED_ASSEMBLE_SOLID_THEORY, ARCHIVED_HIDDEN_CUBES_THEORY, ARCHIVED_SOLID_TOP_THEORY, ARCHIVED_THREE_SOLID_VIEWS_THEORY } from './theory-lessons'
import {
  ADDITION_CARRY_TYPE,
  MEASUREMENT_RULER,
  REAL_MAP_TYPE,
  RECTANGLE_MEASURES_TYPE,
  RULER_QUESTIONS_PER_SHEET,
  RULER_SEGMENT_TYPE,
  SUBTRACTION_EXCHANGE_TYPE,
  TRANSLATION_PRACTICE_TYPE,
} from './guided-practice'
import { PHRASE_THEME_DEFS } from '@/francais/phrase-themes'
import type { Difficulty, Domain, ExerciseType, FrenchTrack, Topic } from './types'
import {
  ALPHABETISATION_EXERCISE_TYPES,
  ALPHABETISATION_TOPICS,
} from '@/alphabetisation/catalog'
import { SOUTIEN_KINDS } from '@/francais/soutien/kinds'
import { allSoutienBankDefs } from '@/francais/soutien/themes'
import { defaultCalliText } from '@/calligraphie/defaults'
import { DEFAULT_CALLI_FONT, DEFAULT_CALLI_SIZE } from '@/calligraphie/fonts'
import { CALLI_LIBRE_TOPIC, calligraphieTopics as calliTopicList } from '@/calligraphie/topics'
import { healthActivities } from '@/fle/health'
import { fleTopics, fleTypes } from '@/fle/catalog'
import { fleCurriculumTopics, fleTypeAtLevel } from '@/fle/curriculum'
import { isFleDomain, isSchoolGrammar } from '@/fle/domains'
import { GRAMMAIRE_EXERCISE_TYPES, GRAMMAIRE_TOPICS } from '@/grammaire/catalog'
import { defaultEntriesFor } from '@/jeux/defaults'
import { entriesToText } from '@/jeux/parse'
import { JEUX_LIBRE_TOPIC, isJeuxTopicId, jeuxTopicsFromFr } from '@/jeux/topics'
import { ACM_EXERCISE_TYPES, ACM_TOPICS } from '@/acm/catalog'
import { TPF_PLACEMENT_TYPES, tpfPlacementTask } from '@/tcf/tpf-placement'
import { TCF_REGLEMENT_TYPE } from '@/tcf/ce-reglement'
import { logistiqueEligibleCount } from '@/logistique/generate'
import { isLogistiqueDomain, isLogistiqueReferenceType, logistiqueTopics, logistiqueType, logistiqueTypeForDomain, logistiqueTypes } from '@/logistique/catalog'
import { LOGIQUE_EXERCISE_TYPES, LOGIQUE_TOPICS } from '@/logique/catalog'
import { SANTE_EXERCISE_TYPES, SANTE_TOPICS } from '@/sante/catalog'
import { SCHOOL_EXERCISE_TYPES, SCHOOL_TOPICS } from '@/vie-scolaire/catalog'
import { SOCIETE_EXERCISE_TYPES, SOCIETE_TOPICS } from '@/societe/catalog'
import {
  TCF_EXERCISE_TYPES,
  TCF_TOPICS,
  isTpfFamilyDomain,
  tcfDifficultyFromNiveau,
  tpfNiveauxForDomain,
} from '@/tcf/catalog'
import { TCM_CFR_EXERCISE_TYPES, TCM_CFR_TOPICS } from '@/tcm-cfr/catalog'
import { TCM_CSC_EXERCISE_TYPES, TCM_CSC_TOPICS } from '@/tcm-csc/catalog'
import { VOCABULAIRE_EXERCISE_TYPES, VOCABULAIRE_TOPICS } from '@/vocabulaire/catalog'
import { ALICIA_VOCA_TOPIC, ALICIA_VOCA_TYPE } from '@/alicia/voca'

// Thèmes proposés uniquement lors de l’ouverture des fiches qui les utilisent.
const legacyAlgebraGlossaryTopic: Topic = { id: 'glossaire-algebre', label: 'Glossaire', domain: 'algèbre' }
const legacyGeometryGlossaryTopic: Topic = { id: 'glossaire-geometrie', label: 'Glossaire', domain: 'géométrie' }
const legacyOperationPropertiesTopic: Topic = { id: OPERATION_PROPERTIES_TOPIC, label: 'Propriétés des opérations', domain: 'algèbre' }
const legacyPrioritiesTopic: Topic = { id: PRIORITIES_TOPIC, label: 'Priorités des opérations', domain: 'algèbre' }
const legacyTimeMeasurementTopic: Topic = { id: TIME_MEASUREMENT_TOPIC, label: 'Heures et durées', domain: 'géométrie' }

export const topics: Topic[] = [
  ALICIA_VOCA_TOPIC,
  { id: 'tpm-info', label: 'Informations', domain: 'tpm' },
  ...TCF_TOPICS,
  { id: 'nombres', label: 'Nombres naturels', domain: 'algèbre' },
  { id: COMPARISON_TOPIC, label: 'Comparaison', domain: 'algèbre' },
  { id: NUMBER_SEQUENCES_TOPIC, label: 'Suite de nombres', domain: 'algèbre' },
  { id: 'addition', label: 'Additions', domain: 'algèbre' },
  { id: 'soustraction', label: 'Soustractions', domain: 'algèbre' },
  { id: 'estimation', label: 'Estimation et arrondi', domain: 'algèbre' },
  { id: 'multiplication', label: 'Multiplications', domain: 'algèbre' },
  { id: 'division', label: 'Divisions', domain: 'algèbre' },
  { id: 'problemes', label: 'Problèmes', domain: 'algèbre' },
  { id: 'multiples', label: 'Multiples et diviseurs', domain: 'algèbre' },
  { id: 'fractions', label: 'Fractions', domain: 'algèbre' },
  { id: 'decimaux', label: 'Nombres décimaux', domain: 'algèbre' },
  { id: 'proportionnalite', label: 'Pourcentages et proportions', domain: 'algèbre' },
  { id: 'relatifs', label: 'Nombres relatifs', domain: 'algèbre' },
  { id: NUMBER_CROSSWORDS_TOPIC, label: 'Nombres croisés', domain: 'algèbre' },
  { id: 'puissances', label: 'Puissances', domain: 'algèbre' },
  { id: ROOTS_TOPIC, label: 'Racines', domain: 'algèbre' },
  { id: PRIORITIES_TOPIC, label: 'Priorités des opérations', domain: 'algèbre' },
  { id: 'expressions', label: 'Expressions algébriques', domain: 'algèbre' },
  { id: 'equations', label: 'Équations', domain: 'algèbre' },
  { id: 'fonctions', label: 'Fonctions', domain: 'algèbre' },
  { id: CHART_TOPIC, label: 'Lecture de graphiques', domain: 'algèbre' },
  { id: 'figures', label: 'Formes', domain: 'géométrie' },
  { id: MEASUREMENT_TOPIC, label: 'Grandeurs et mesures', domain: 'géométrie' },
  { id: 'reperage', label: 'Repérage dans le plan', domain: 'géométrie' },
  { id: 'transformations', label: 'Isométrie', domain: 'géométrie' },
  { id: 'vues-solides', label: 'Vues solides', domain: 'géométrie' },
  { id: SHAPE_PROPERTIES_TOPIC, label: 'Propriétés des formes', domain: 'géométrie' },
  { id: 'conversions', label: 'Conversions d’unités', domain: 'géométrie' },
  { id: 'perimetres', label: 'Périmètres', domain: 'géométrie' },
  { id: 'aires', label: 'Aires', domain: 'géométrie' },
  { id: 'volumes', label: 'Volumes', domain: 'géométrie' },
  { id: PYTHAGORAS_TOPIC, label: 'Pythagore', domain: 'géométrie' },
  ...ALPHABETISATION_TOPICS,
  { id: 'soutien-voyelles', label: 'Voyelles', domain: 'soutien-fr' },
  { id: 'soutien-consonnes-i', label: 'Consonnes I', domain: 'soutien-fr' },
  { id: 'soutien-consonnes-ii', label: 'Consonnes II', domain: 'soutien-fr' },
  { id: 'soutien-consonnes-iii', label: 'Consonnes III', domain: 'soutien-fr' },
  { id: 'soutien-sons-complexes', label: 'Sons complexes', domain: 'soutien-fr' },
  { id: 'phrase-tableaux', label: 'Tableaux Gattegno', domain: 'gattegno' },
  ...PHRASE_THEME_DEFS.map(theme => ({ id: theme.topic, label: theme.label, domain: 'gattegno' as const })),
  // —— Grammaire FALC (théorie SCAI) ——
  ...fleTopics,
  ...GRAMMAIRE_TOPICS,
  // —— Vocabulaire / Société / Santé / ACM (squelettes) ——
  ...VOCABULAIRE_TOPICS,
  ...SOCIETE_TOPICS,
  ...SCHOOL_TOPICS,
  ...SANTE_TOPICS,
  ...ACM_TOPICS,
  ...LOGIQUE_TOPICS,
  ...logistiqueTopics,
  ...LOGISTIQUE_PQ_TOPICS,
  // —— TCM CSC / TCM CFR (stubs vides, pas une copie de TPM) ——
  ...TCM_CSC_TOPICS,
  ...TCM_CFR_TOPICS,
  // —— Grilles de cartes (thèmes FR + Libre) ——
  ...jeuxTopicsFromFr,
  // —— Calligraphie (thèmes FR + Libre) ——
  ...calliTopicList,
]

export const topicById = Object.fromEntries(
  [...topics, legacyAlgebraGlossaryTopic, legacyGeometryGlossaryTopic, legacyOperationPropertiesTopic, legacyTimeMeasurementTopic]
    .map((topic) => [topic.id, topic]),
) as Record<string, Topic>
export const algebraTopics = topics.filter((topic) => topic.domain === 'algèbre')
export const geometryTopics = topics.filter((topic) => topic.domain === 'géométrie')
export const alphabetisationTopics = topics.filter((topic) => topic.domain === 'alphabetisation')
/** @deprecated Alias — domaine renommé Alphabétisation. */
export const lectureTopics = alphabetisationTopics
export const soutienFrTopics = topics.filter((topic) => topic.domain === 'soutien-fr')
export const gattegnoTopics = topics.filter((topic) => topic.domain === 'gattegno')
export const grammaireTopics = topics.filter((topic) => topic.domain === 'grammaire')
export const vocabulaireTopics = topics.filter((topic) => topic.domain === 'vocabulaire')
export const societeTopics = topics.filter((topic) => topic.domain === 'société')
export const santeTopics = topics.filter((topic) => topic.domain === 'santé')
export const acmTopics = topics.filter((topic) => topic.domain === 'acm')
export const logiqueTopics = topics.filter((topic) => topic.domain === 'logique')
export const tcmCscTopics = topics.filter((topic) => topic.domain === 'tcm-csc')
export const tcmCfrTopics = topics.filter((topic) => topic.domain === 'tcm-cfr')
export const jeuxTopics = topics.filter((topic) => topic.domain === 'jeux')
export const calligraphieTopics = topics.filter((topic) => topic.domain === 'calligraphie')
/** TPF / TCF : un thème par compétence (CE, CO, PE, PO) — banque commune. */
export const tcfTopics = topics.filter((topic) => topic.domain === 'tpf')
/** Thèmes maths utilisables dans le TPM (intro + algèbre + géométrie). */
export const tpmTopics = [
  ...topics.filter((topic) => topic.domain === 'tpm'),
  ...algebraTopics,
  ...geometryTopics,
]

/** Ordre des thèmes dans le générateur, y compris à l’ouverture d’un domaine. */
export function topicsForDomain(domain: Domain, currentType?: string): Topic[] {
  if (domain === 'soutien-fr') return [...soutienFrTopics,
    ...grammaireTopics.filter(t => isSchoolGrammar(t.id)).map(t => ({ ...t, domain, label: 'HarmoS · ' + t.label }))]
  if (isFleDomain(domain)) return [...fleTopics.filter(topic => topic.domain === domain), ...fleCurriculumTopics(domain)]
  if (isTpfFamilyDomain(domain)) return tcfTopics
  const currentTopic = currentType ? exerciseTypeById[currentType]?.topic : undefined
  if ((domain === 'algèbre' || domain === 'tpm') && currentTopic === OPERATION_PROPERTIES_TOPIC) {
    return [...(domain === 'tpm' ? tpmTopics : algebraTopics), legacyOperationPropertiesTopic]
  }
  if ((domain === 'géométrie' || domain === 'tpm') && currentTopic === TIME_MEASUREMENT_TOPIC) {
    return [...(domain === 'tpm' ? tpmTopics : geometryTopics), legacyTimeMeasurementTopic]
  }
  if (domain === 'tpm') return currentTopic === PRIORITIES_TOPIC
    ? [...tpmTopics, legacyPrioritiesTopic] : tpmTopics
  if (domain === 'français') return algebraTopics
  if (domain === 'algèbre' && currentType === LEGACY_ALGEBRA_GLOSSARY) return [...algebraTopics, legacyAlgebraGlossaryTopic]
  if (domain === 'géométrie' && currentType === LEGACY_GEOMETRY_GLOSSARY) return [...geometryTopics, legacyGeometryGlossaryTopic]
  const topicDomain = domain === LOGISTIQUE_EVALUATION_DOMAIN
    ? logistiqueTypeForDomain(currentType ?? '', domain)?.domain ?? 'logistique-afp'
    : domain
  return topics.filter((topic) => topic.domain === topicDomain)
}

const t = (
  id: string,
  topic: string,
  label: string,
  description: string,
  instruction: string,
  visual: ExerciseType['visual'],
  extra: Partial<ExerciseType> = {},
): ExerciseType => ({ id, topic, label, description, instruction, visual, ...extra,
  ...(topic === 'perimetres' && { preferredColumns: 1 }),
})

const theoryType = (id: string, topic: string, title: string) =>
  t(id, topic, title, '', '', 'texte', {
    preferredColumns: 1, preferredCount: 1, maxCount: 1, supportsNumberRange: false,
  })

const additionTheoryType = ({ id, content }: (typeof ADDITION_THEORY)[keyof typeof ADDITION_THEORY]) =>
  theoryType(id, 'addition', content.title)

const geometryWorkshopType = (id: string, topic: string, label: string, description: string, count = 1, maximum = count) =>
  t(id, topic, label, description, '', 'geo', { preferredColumns: 1, preferredCount: count, maxCount: maximum, supportsNumberRange: false })

const choiceNumberType = (topic: keyof typeof MISSING_NUMBER_TYPES) =>
  t(MISSING_NUMBER_TYPES[topic], topic, 'Choisir le nombre', 'Compléter un calcul en choisissant parmi quatre nombres.',
    'Calcule. Entoure le nombre qui complète le calcul.', 'trou',
    { preferredColumns: topic === 'addition' || topic === 'soustraction' ? 3 : 2, preferredCount: topic === 'addition' || topic === 'soustraction' ? 12 : 10,
      maxCount: 25, supportsNumberRange: false })

const closestResultType = (id: string, topic: string, label: string, operation: 'soustraction' | 'multiplication' | 'division') =>
  t(id, topic, label, `Associer chaque ${operation} à son résultat approché.`,
    `Pour chaque ${operation}, coloriez le nombre le plus proche du résultat. Vous pouvez aussi noter la lettre dans la case.`,
    'texte', { preferredColumns: 1, preferredCount: MIN_CLOSEST_QUESTIONS, maxCount: MAX_CLOSEST_QUESTIONS, supportsNumberRange: operation === 'division' ? undefined : false })

const bagExerciseOptions = { preferredColumns: 1, preferredCount: 5, maxCount: 24, supportsNumberRange: false } satisfies Partial<ExerciseType>

const subtractionTheoryTypes = subtractionTheories.map(({ id, lesson }) =>
  theoryType(id, 'soustraction', lesson.title))

// Ces types restent résolus par leur identifiant pour les fiches déjà enregistrées.
const archivedWorksheetPracticeIds = new Set([
  POWER_CUBES, POWER_CHAINS, POWER_PROBLEMS, ROOT_CUBES, POWER_ROOT_BOUNDS,
  'nombres-encadrements-et-intervalles', 'nombres-droite-indice-manquant', LEGACY_HEXAGON_ADDITION,
  'estimation-remplacer-nombres-ronds', 'estimation-placer-resultats', 'estimation-nombres-cibles',
  'decimaux-placer-droite', 'decimaux-correspondances', 'decimaux-monnaie-rendue',
  'multiplication-multiples-et-trous', 'multiplication-livraisons-carrelage',
])
const archivedComparisonIds = new Set<string>([comparisonTypes.symbol, comparisonTypes.boys,
  comparisonTypes.ascending, comparisonTypes.descending, comparisonTypes.tickets, 'comparaison-balancoires'])
const archivedCountingIds = new Set<string>([countingTypes.bubbles, countingTypes.interval, countingTypes.decimalArrow,
  countingTypes.choice, countingTypes.dots, countingTypes.tiles])

const comparisonWorkshopPractices = Object.entries(COMPARISON_WORKSHOP_EXERCISES).map(([variant, label]) => {
  const bounds = variant === 'encadrer-10' || variant === 'encadrer-100'
  const between = variant === 'entre'
  const type = geometryWorkshopType(
    comparisonWorkshopExercise(variant), COMPARISON_TOPIC, label, label,
    variant === 'faisceaux' ? COLOR_BEAMS_MAX_DISCS : bounds || between ? 12 : variant === 'ranger' ? 3 : 6,
    variant === 'faisceaux' ? COLOR_BEAMS_MAX_DISCS : variant === 'place' ? NUMBER_PLACEMENT_MAX_QUESTIONS : 24,
  )
  return bounds || between ? { ...type, preferredColumns: 2 } : type
})

const retiredRootExercises = new Set([ROOT_COMBINE, ROOT_ESTIMATE, ROOT_SIGNED])

const archivedMeasurementWorkshopIds = new Set([geometryPractice.piles, 'mesures-perimetres-segments'])

const archivedMathPractices = [
  ...archivedShapeUnits.map(({ id, topic, label }) => theoryType(id, topic, label)),
  ...shapeStudies.map((study) => t(
    shapePropertyType(study), SHAPE_PROPERTIES_TOPIC, study.name, 'Observer une forme et décrire ses propriétés.',
    'Observez la forme. Complétez ses propriétés.', 'geo',
    { preferredColumns: 1, preferredCount: 1, maxCount: 1, supportsNumberRange: false },
  )),
  t('conversions-durees-composees', 'conversions', 'Composer et décomposer des durées', 'Passer des heures et minutes aux minutes ou des minutes et secondes aux secondes.', 'Convertissez chaque durée dans les unités demandées.', 'texte', { preferredColumns: 2, preferredCount: 6, supportsNumberRange: false }),
  t('transformations-tracer-axes', 'transformations', 'Trouver les axes de symétrie', 'Tracer tous les axes d’une figure, si elle en a.', 'Tracez les axes et écrivez leur nombre.', 'geo', { preferredColumns: 2, preferredCount: 4, maxCount: 4, supportsNumberRange: false }),
  t('transformations-axiale-placer', 'transformations', 'Type 3 — Placer puis symétrie axiale',
    'Un point est déjà placé. Retrouvez les coordonnées des points symétriques.',
    'Placez les points, reliez-les puis écrivez les coordonnées de leurs symétriques.', 'geo', { preferredColumns: 1 }),
  t('transformations-centrale-placer', 'transformations', 'Type 4 — Placer puis symétrie centrale',
    'Un point est déjà placé. Retrouvez les coordonnées des points symétriques.',
    'Placez les points, reliez-les puis écrivez les coordonnées de leurs symétriques.', 'geo', { preferredColumns: 1 }),
  t('conversions-lire-doseur', 'conversions', 'Lire un verre doseur et convertir', 'Lire une contenance en millilitres et l’exprimer en litres.', 'Lisez le niveau du liquide, puis convertissez la quantité en litres.', 'texte', { preferredColumns: 2, preferredCount: 4, supportsNumberRange: false }),
  t('mesures-etalon', 'conversions', 'Comparer avec un étalon', 'Reporter un étalon de longueur et comparer les mesures obtenues.', 'Reportez le modèle le long des bandes A et B, par exemple avec une bande de papier.', 'geo', { preferredColumns: 2, preferredCount: 4, maxCount: 4, supportsNumberRange: false }),
  t('conversions-lire-balance', 'conversions', 'Lire une balance et convertir', 'Lire une masse en kilogrammes et l’exprimer en grammes.', 'Lisez la masse sur le cadran, puis convertissez-la en grammes.', 'texte', { preferredColumns: 2, preferredCount: 4, supportsNumberRange: false }),
  t('mesures-lire-instrument', 'conversions', 'Lire un instrument gradué', 'Lire une balance, un verre doseur ou un minuteur.', 'Lisez la mesure. Écrivez le nombre et son unité.', 'geo', { preferredColumns: 2, preferredCount: 3, maxCount: 4, supportsNumberRange: false }),
  t('mesures-segments', 'conversions', 'Mesurer des segments à la règle', 'Mesurer des segments à taille réelle puis comparer leurs longueurs.', 'Mesurez chaque segment et répondez aux questions.', 'geo', { preferredColumns: 1, preferredCount: 1, maxCount: 1 }),
  t(RULER_SEGMENT_TYPE, 'conversions', 'Lire un segment sur une règle', 'Calculer une longueur avec les deux graduations d’une règle dessinée.', 'Trouvez la longueur de chaque segment.', 'geo', { preferredColumns: 1, preferredCount: 2, maxCount: 2, supportsNumberRange: false }),
  t(LENGTH_PRACTICE, 'conversions', 'Additionner des cm et des mm', 'Convertir en millimètres puis additionner deux longueurs.', 'Calculez chaque longueur totale en mm.', 'texte', { preferredColumns: 1, preferredCount: 2, maxCount: 2, supportsNumberRange: false }),
  t('conversions-lire-regle', 'conversions', 'Lire une longueur et la convertir', 'Lire un segment sur une règle dessinée en cm, puis changer d’unité.', 'Soustrayez les deux lectures. Convertissez la longueur dans l’unité demandée.', 'texte', { preferredColumns: 1, preferredCount: 4, supportsNumberRange: false }),
  t('perimetres-carre', 'perimetres', 'Carré', 'Périmètre d’un carré.', 'Calculez le périmètre.', 'geo', { figure: 'square', preferredColumns: 2 }),
  t('perimetres-rectangle', 'perimetres', 'Rectangle', 'Périmètre d’un rectangle.', 'Calculez le périmètre.', 'geo', { figure: 'rectangle', preferredColumns: 2 }),
  t('perimetres-triangle', 'perimetres', 'Triangle', 'Périmètre d’un triangle (tous types).', 'Calculez le périmètre.', 'geo', { figure: 'triangle', preferredColumns: 2 }),
  t('perimetres-parallelogramme', 'perimetres', 'Parallélogramme', 'Périmètre d’un parallélogramme.', 'Calculez le périmètre.', 'geo', { figure: 'parallelogram', preferredColumns: 2 }),
  t('perimetres-losange', 'perimetres', 'Losange', 'Périmètre d’un losange.', 'Calculez le périmètre.', 'geo', { figure: 'rhombus', preferredColumns: 2 }),
  t('perimetres-trapeze', 'perimetres', 'Trapèze', 'Périmètre d’un trapèze.', 'Calculez le périmètre.', 'geo', { figure: 'trapezoid', preferredColumns: 2 }),
  t('perimetres-quadrilatere', 'perimetres', 'Quadrilatère', 'Périmètre des quadrilatères (sauf le cercle). Hasard ou choix des formes.', 'Calculez le périmètre.', 'geo', { preferredColumns: 2 }),
  t('perimetres-carre-manquant', 'perimetres', 'Côté du carré', 'Retrouver le côté à partir du périmètre.', 'Calculez le côté.', 'geo', { figure: 'square', preferredColumns: 2 }),
  t('perimetres-rectangle-manquant', 'perimetres', 'Largeur du rectangle', 'Retrouver une dimension à partir du périmètre.', 'Calculez la largeur.', 'geo', { figure: 'rectangle', preferredColumns: 2 }),
  t('perimetres-triangle-manquant', 'perimetres', 'Côté du triangle', 'Retrouver un côté à partir du périmètre.', 'Calculez le côté demandé.', 'geo', { figure: 'triangle', preferredColumns: 2 }),
  t('perimetres-parallelogramme-manquant', 'perimetres', 'Côté du parallélogramme', 'Retrouver un côté à partir du périmètre.', 'Calculez le côté demandé.', 'geo', { figure: 'parallelogram', preferredColumns: 2 }),
  t('perimetres-losange-manquant', 'perimetres', 'Côté du losange', 'Retrouver le côté à partir du périmètre.', 'Calculez le côté.', 'geo', { figure: 'rhombus', preferredColumns: 2 }),
  t('perimetres-trapeze-manquant', 'perimetres', 'Côté du trapèze', 'Retrouver un côté à partir du périmètre.', 'Calculez le côté demandé.', 'geo', { figure: 'trapezoid', preferredColumns: 2 }),
  t('perimetres-quadrilatere-manquant', 'perimetres', 'Côté de quadrilatère', 'Retrouver un côté d’un quadrilatère à partir du périmètre.', 'Calculez le côté demandé.', 'geo', { preferredColumns: 2 }),
  t('perimetres-cercle-manquant', 'perimetres', 'Rayon du cercle', 'Retrouver le rayon à partir du périmètre.', 'Calculez le rayon. Prenez π = 3,14.', 'geo', { figure: 'circle', preferredColumns: 2 }),
  t(
    'perimetres-melange',
    'perimetres',
    'Tout mélanger',
    'Toutes les formes, au hasard : périmètre ou côté manquant.',
    'Calculez le périmètre ou la mesure demandée.',
    'geo',
    { preferredColumns: 2 },
  ),
  t(COMPLETE_SOLID_PLAN, 'vues-solides', 'Plan d’un solide', 'Compléter le plan à partir du solide ou dessiner le solide à partir du plan.', 'Observez le solide. Écrivez le nombre de cubes de chaque pile dans la case correspondante.', 'geo', { preferredColumns: 1, preferredCount: 1, maxCount: 1, supportsNumberRange: false }),
  t(ASSEMBLE_SOLID, 'vues-solides', 'Dessiner le solide d’après ses vues', 'Construire un assemblage de cubes sur un quadrillage isométrique.', 'Lisez les trois vues. Dessinez les piles sur le quadrillage. Chaque pile a une seule couleur.', 'texte', { preferredColumns: 1, preferredCount: 2, maxCount: 4, supportsNumberRange: false }),
  ...rootPracticeTypes.filter(({ id }) => retiredRootExercises.has(id)),
  ...equationWorksheetTypes.filter(({ id }) => id === EQUATION_GRAPHS),
  theoryType(ARCHIVED_EQUATION_ADDITION_THEORY, 'equations', mathTheoryUnitForType(ARCHIVED_EQUATION_ADDITION_THEORY)!.label),
  theoryType(ARCHIVED_ROOT_CUBIC_THEORY, ROOTS_TOPIC, mathTheoryUnitForType(ARCHIVED_ROOT_CUBIC_THEORY)!.label),
  ...archivedPriorityPracticeTypes,
  ...ARCHIVED_POWER_THEORIES.map(id => theoryType(id, 'puissances', mathTheoryUnitForType(id)!.label)),
  t('puissances-10', 'puissances', 'Puissances de 10', 'Écrire 10³ ou 0,01.', 'Écrivez le nombre demandé.', 'ligne'),
  t('expressions-developper', 'expressions', 'Développement', 'Développer 3(x + 4).', 'Développez, puis réduisez si besoin.', 'ligne', { preferredColumns: 2 }),
  t('expressions-equivalentes', 'expressions', 'Vérifier des expressions équivalentes', 'Développer ou trouver un contre-exemple.', 'Comparez les deux expressions et justifiez votre réponse.', 'texte', { preferredColumns: 2, preferredCount: 6, supportsNumberRange: false }),
  t('expressions-evaluer-avances', 'expressions', 'Évaluer (puissances)', 'Évaluer avec des carrés et des cubes.', 'Évaluez les expressions avec des puissances. Les expressions utilisent les mêmes valeurs.', 'ligne', { preferredColumns: 2 }),
  t('expressions-tuiles', 'expressions', 'Réduire à l’aide de tuiles algébriques', 'Rassembler les tuiles du même type et annuler les opposés.', 'Réunissez les deux groupes. Écrivez l’expression réduite qui représente les tuiles.', 'texte', { preferredColumns: 2, preferredCount: 4, supportsNumberRange: false }),
  algebraSituationType,
  t('expressions-lire-dessin', 'expressions', 'Écrire une expression d’après un dessin', 'Traduire des sachets et des jetons en expression.', 'Chaque sachet contient x jetons. Écrivez une expression pour le nombre total de jetons.', 'texte', { preferredColumns: 2, preferredCount: 4, supportsNumberRange: false }),
  t('expressions-traduire', 'expressions', 'Écrire une expression d’après une consigne', 'Traduire une suite d’opérations et placer les parenthèses.', 'Écrivez une expression avec la lettre x pour chaque consigne.', 'texte', { preferredColumns: 2, preferredCount: 6, supportsNumberRange: false }),
  t('expressions-coefficients', 'expressions', 'Repérer le coefficient', 'Repérer le nombre qui multiplie x ou x².', 'Indiquez le coefficient demandé, avec son signe.', 'texte', { preferredColumns: 2, preferredCount: 6, supportsNumberRange: false }),
  t('expressions-programme', 'expressions', 'Suivre un programme de calcul', 'Lire une machine de calcul et évaluer son expression.', 'Suivez les flèches. Écrivez l’expression de sortie, puis calculez sa valeur pour le nombre donné.', 'texte', { preferredColumns: 2, preferredCount: 4, supportsNumberRange: false }),
  ...ARCHIVED_EXPRESSION_THEORIES.map(id => theoryType(id, 'expressions', mathTheoryUnitForType(id)!.label)),
  t('equations-systeme-add', 'equations', 'Systèmes (addition)', 'Combinaison linéaire.', 'Résolvez le système. Écrivez le développement, puis l’ensemble solution.', 'texte', { preferredColumns: 1 }),
  ...reperagePracticeTypes.filter(({ id }) => id === reperageExercises.positiveAxes),
  ...measurementSkills.filter(({ id }) => id === READ_MASS_SCALE || id === READ_CAPACITY_SCALE),
  ...measurementPractices.filter(({ id }) => id === measurementTypes.liquid),
  t(DECIMAL_TENTH_BOUNDS, 'decimaux', 'Encadrer au dixième', 'Encadrer un nombre décimal entre deux dixièmes consécutifs.', 'Écrivez les deux dixièmes consécutifs qui encadrent chaque nombre.', 'ligne', { preferredColumns: 2, preferredCount: 6, maxCount: 12, supportsNumberRange: false }),
  t('addition-trou', 'addition', 'En ligne avec des trous', 'Compléter 46 + ? = 83 ou ? + 37 = 83.', 'Complétez le nombre manquant.', 'trou'),
  t('soustraction-trou', 'soustraction', 'En ligne avec des trous', 'Compléter 83 − ? = 46 ou ? − 37 = 46.', 'Complétez le nombre manquant.', 'trou'),
  t('multiplication-trou', 'multiplication', 'En ligne avec des trous', 'Compléter 7 × ? = 56.', 'Complétez le nombre manquant.', 'trou', { preferredCount: 12 }),
  t('division-trou', 'division', 'En ligne avec des trous', 'Compléter 56 ÷ ? = 8.', 'Complétez le nombre manquant.', 'trou'),
  t('multiplication-colonne-poser', 'multiplication', 'En colonnes à poser × 1 chiffre', 'Poser le calcul dans le tableau.', 'Posez les nombres, puis calculez.', 'colonne-vide', { preferredColumns: 3, preferredCount: 6 }),
  t('multiplication-2chiffres-poser', 'multiplication', 'En colonnes à poser × 2 chiffres', 'Poser le calcul dans le tableau vide, puis les deux produits partiels.', 'Posez les nombres, écrivez les deux produits partiels, puis additionnez.', 'colonne-vide', { preferredColumns: 3, preferredCount: 6 }),
  t('division-colonne-poser', 'division', 'En colonnes (à poser)', 'Poser dividende et diviseur dans la grille, puis diviser.', 'Posez la division, puis calculez le quotient et le reste.', 'colonne-vide', { preferredColumns: 2, preferredCount: 4 }),
  ...legacyMultiplicationPicturePractices,
  t(mentalTypes.marbles, 'multiplication', 'Billes de couleur', 'Compter des billes en multipliant le nombre de groupes.',
    'Pour chaque couleur, compte les groupes et les billes dans un groupe. Écris le calcul et le total.', 'texte',
    { preferredColumns: 1, preferredCount: 1, maxCount: 8, supportsNumberRange: false }),
  t(mentalTypes.pastries, 'multiplication', 'Petits gâteaux sur un plateau', 'Retrouver combien de gâteaux tenaient sur un plateau plein.',
    'Au départ, toutes les rangées étaient pleines. Combien de gâteaux y avait-il sur chaque plateau ?',
    'texte', { preferredColumns: 1, preferredCount: 2, maxCount: 8, supportsNumberRange: false }),
  t(mentalTypes.chocolates, 'multiplication', 'Boîte de chocolats', 'Calculer la capacité d’une boîte rectangulaire.',
    'Compte les lignes et les colonnes. Combien de chocolats y avait-il dans chaque boîte pleine ?',
    'texte', { preferredColumns: 1, preferredCount: 2, maxCount: 8, supportsNumberRange: false }),
  ...comparisonWorkshopPractices.filter(({ id }) => id === SORT_NUMBERS || id === LEGACY_COMPARISON_HUNDREDS_BOUNDS),
  ...countingPractices.filter(({ id }) => archivedCountingIds.has(id)),
  ...['compter', 'denombrement'].map(topic => {
    const id = MATH_TOPIC_GLOSSARY_PREFIX + topic
    const count = mathGlossaryBank(id)!.length
    return t(id, 'nombres', 'Glossaire', 'Notions du thème avec des définitions et des illustrations.', '', 'texte',
      { preferredCount: count, maxCount: count, preferredColumns: 1, supportsNumberRange: false })
  }),
  t(DECIMAL_LINE_PRACTICE, 'decimaux', 'Lire des décimaux sur une droite', 'Trouver le décimal sous une flèche, avec un pas de 0,1 ou de 0,01.', 'Lisez le nombre indiqué par chaque flèche.', 'texte', { preferredColumns: 1, preferredCount: 2, maxCount: 2, supportsNumberRange: false }),
  t(LEGACY_ADDITION_COLUMN, 'addition', 'En colonnes (à poser)', 'Poser les nombres dans le tableau.',
    ADDITION_COLUMN_VARIANTS['a-poser'].instruction, 'colonne-vide', { preferredColumns: 3, preferredCount: 12 }),
  ...Object.entries(LEGACY_ADDITION_TABLES).map(([id, variant]) => {
    const { label, instruction } = ADDITION_TABLE_VARIANTS[variant]
    return t(id, 'addition', label, instruction, instruction, 'ligne', { preferredColumns: 2, preferredCount: 4 })
  }),
  t(LEGACY_SUBTRACTION_COLUMN, 'soustraction', 'En colonnes (à poser)', 'Poser les nombres dans le tableau.',
    schoolColumnVariants(SUBTRACTION_COLUMN)['a-poser'].instruction, 'colonne-vide', { preferredColumns: 3, preferredCount: 12 }),
  ...Object.entries(LEGACY_SUBTRACTION_TABLES).map(([id, variant]) => {
    const { label, instruction } = operationTableVariants(SUBTRACTION_TABLE)[variant]
    return t(id, 'soustraction', label, instruction, instruction, 'ligne', { preferredColumns: 2, preferredCount: 4 })
  }),
  legacyAdditionMazePractice,
  legacyPyramidBricksPractice,
  legacyTwentyCardsPractice,
  additionTheoryType(ADDITION_THEORY.decomposition),
  ...decompositionPractices.addition,
  decompositionPractices.subtraction,
  decompositionPractices.subtractionRound,
  theoryType(ARCHIVED_ROUNDING_HUNDRED_THEORY, 'estimation', mathTheoryUnitForType(ARCHIVED_ROUNDING_HUNDRED_THEORY)!.label),
  theoryType(ARCHIVED_SUBTRACTION_FORWARD_THEORY, 'soustraction', mathTheoryUnitForType(ARCHIVED_SUBTRACTION_FORWARD_THEORY)!.label),
  theoryType(SUBTRACTION_JUMPS_THEORY, 'soustraction', mathTheoryUnitForType(SUBTRACTION_JUMPS_THEORY)!.label),
  ...worksheetPracticeTypes.filter(({ id }) => archivedWorksheetPracticeIds.has(id)),
  ...comparisonPractices.filter(({ id }) => archivedComparisonIds.has(id)),
  t(mentalTypes.pond, COMPARISON_TOPIC, 'Nénuphars · Traverser l’étang', 'Tracer un chemin avec des résultats inférieurs à 50 ou supérieurs à 100.',
    'Trace un chemin pour les grenouilles. Le résultat de chaque calcul du chemin doit être plus petit que 50 ou plus grand que 100. Avance en haut, en bas, à gauche ou à droite.',
    'texte', { preferredColumns: 1, preferredCount: 1, maxCount: TRAIL_MAX_COUNT, supportsNumberRange: false }),
  geometryWorkshopType(COMPARISON_WORKSHOP, COMPARISON_TOPIC, 'Comparer et classer', 'Comparer par écarts, place, intervalles ou ordre.', COLOR_BEAMS_MAX_DISCS, 24),
  geometryWorkshopType(comparisonWorkshopExercise('encadrer'), COMPARISON_TOPIC, 'Encadrer par 10 ou 100', 'Encadrer entre deux graduations.', 6, 24),
  theoryType(ARCHIVED_WRITE_NUMBERS_THEORY, 'nombres', mathTheoryUnitForType(ARCHIVED_WRITE_NUMBERS_THEORY)!.label),
  theoryType(ARCHIVED_MULTIPLES_COMMON_THEORY, 'multiples', mathTheoryUnitForType(ARCHIVED_MULTIPLES_COMMON_THEORY)!.label),
  theoryType(ARCHIVED_RELATIVE_OPERATIONS_THEORY, 'relatifs', mathTheoryUnitForType(ARCHIVED_RELATIVE_OPERATIONS_THEORY)!.label),
  ...ARCHIVED_CONVERSION_THEORIES.map(id => theoryType(id, 'conversions', mathTheoryUnitForType(id)!.label)),
  t('multiples-diviseurs', 'multiples', 'Lister les diviseurs', 'Trouver tous les diviseurs d’un nombre.', 'Écrivez tous les diviseurs, du plus petit au plus grand.', 'texte'),
  theoryType(ARCHIVED_COUNT_SHAPES_THEORY, 'nombres', mathTheoryUnitForType(ARCHIVED_COUNT_SHAPES_THEORY)!.label),
  theoryType(ARCHIVED_NUMBER_COMPARISON_THEORY, COMPARISON_TOPIC, mathTheoryUnitForType(ARCHIVED_NUMBER_COMPARISON_THEORY)!.label),
  t(
    'nombres-compter-formes',
    'nombres',
    'Compter les formes',
    'Cadre d’icônes N&B (notes, trèfles, cœurs…) placées au hasard sans se toucher ; deux styles distracteurs à ignorer.',
    'Comptez le nombre de formes.',
    'geo',
    { preferredColumns: 2 },
  ),
  theoryType(ARCHIVED_TURNED_SHAPES_THEORY, 'figures', mathTheoryUnitForType(ARCHIVED_TURNED_SHAPES_THEORY)!.label),
  theoryType(ARCHIVED_OBJECT_SHAPES_THEORY, 'figures', mathTheoryUnitForType(ARCHIVED_OBJECT_SHAPES_THEORY)!.label),
  theoryType(ARCHIVED_CAPACITY_THEORY, MEASUREMENT_TOPIC, mathTheoryUnitForType(ARCHIVED_CAPACITY_THEORY)!.label),
  theoryType(ARCHIVED_RELIEF_THEORY, 'reperage', mathTheoryUnitForType(ARCHIVED_RELIEF_THEORY)!.label),
  t('reperage-placer', 'reperage', 'Placer des formes', 'Dessiner les formes aux emplacements indiqués.',
    'Dessinez chaque forme à l’emplacement indiqué.', 'geo', { preferredColumns: 1, preferredCount: DEFAULT_CASE_BOARD_SHAPES, maxCount: CASE_BOARD_SHAPES }),
  t(SHAPE_PRACTICE, 'figures', 'Reconnaître une forme tournée', 'Reconnaître un triangle, un rectangle ou un carré, même tourné.', 'Nommez chaque forme.', 'texte', { preferredColumns: 2, preferredCount: 2, maxCount: 2, supportsNumberRange: false }),
  t('reperage-grille-carree', 'reperage', 'Se repérer sur un quadrillage carré', 'Lire des cases et dessiner des symboles sur une grille carrée.', 'Lisez la lettre de la colonne, puis le numéro de la ligne.', 'texte', { preferredColumns: 1, preferredCount: 1, maxCount: 1, supportsNumberRange: false }),
  t('reperage-grille-rectangulaire', 'reperage', 'Se repérer sur un quadrillage rectangulaire', 'Lire des cases sur une grille plus large que haute.', 'Lisez la lettre de la colonne, puis le numéro de la ligne.', 'texte', { preferredColumns: 1, preferredCount: 1, maxCount: 1, supportsNumberRange: false }),
  t('reperage-plan-trajet-court', 'reperage', 'Trouver un trajet plus court', 'Choisir un trajet minimum sur un plan en évitant les cases barrées.', 'Sur le plan, les cases hachurées sont fermées.', 'geo', { preferredColumns: 1, preferredCount: 1, maxCount: 1, supportsNumberRange: false }),
  t('reperage-plan-orientation', 'reperage', 'S’orienter sur un plan illustré', 'Décrire la position d’un lieu par rapport à un autre.', 'Sur le plan, le nord est en haut.', 'geo', { preferredColumns: 1, preferredCount: 1, maxCount: 1, supportsNumberRange: false }),
  t('reperage-plan-cases', 'reperage', 'Lire les cases d’un plan illustré', 'Associer des lieux à des cases et utiliser des codes lettres et chiffres.', 'Lisez la lettre en haut du plan et le nombre à gauche.', 'geo', { preferredColumns: 1, preferredCount: 1, maxCount: 1, supportsNumberRange: false }),
  t(PLACE_VALUE_PRACTICE, 'nombres', 'Lire les groupements', 'Lire des centaines, dizaines et unités, avec un zéro si une colonne est vide.', 'Écrivez chaque nombre.', 'texte', { preferredColumns: 1, preferredCount: 2, maxCount: 2, supportsNumberRange: false }),
  t(ADDITION_CARRY_TYPE, 'addition', 'Addition avec retenue', 'Compléter des additions posées après un exemple illustré.', 'Calculez chaque addition.', 'colonne', { preferredColumns: 2, preferredCount: 2, maxCount: 2, supportsNumberRange: false }),
  t(SUBTRACTION_EXCHANGE_TYPE, 'soustraction', 'Soustraction avec échange', 'Calculer une différence en échangeant une dizaine ou une centaine.', 'Calculez chaque soustraction.', 'colonne', { preferredColumns: 2, preferredCount: 2, maxCount: 2, supportsNumberRange: false }),
  t(TRANSLATION_PRACTICE_TYPE, 'transformations', 'Translation', 'Déplacer les sommets d’un triangle sur un quadrillage.', 'Faites glisser le triangle.', 'texte', { preferredColumns: 1, preferredCount: 1, maxCount: 1, supportsNumberRange: false }),
  ...CFR_GUIDED_TYPES.map((type) => ({ ...type, label: type.label.replace(/, pas à pas$/u, '') })),
  ...reperagePracticeTypes.filter(({ id }) => id === reperageExercises.alignment),
  ...measurementWorkshopTypes.filter(({ id }) => archivedMeasurementWorkshopIds.has(id)),
  ...[ARCHIVED_SOLID_TOP_THEORY, ARCHIVED_THREE_SOLID_VIEWS_THEORY, ARCHIVED_ASSEMBLE_SOLID_THEORY, ARCHIVED_HIDDEN_CUBES_THEORY]
    .map(id => theoryType(id, 'vues-solides', mathTheoryUnitForType(id)!.label)),
  t('figures-plan-piles', 'vues-solides', 'Lire le plan d’un empilement', 'Compter les piles et les cubes, puis dessiner la vue de dessus.', 'Lisez le plan. Le chiffre indique le nombre de cubes dans une pile.', 'geo', { preferredColumns: 1, preferredCount: 1, maxCount: 2, supportsNumberRange: false }),
  t(COMPARE_SOLID_PLANS, 'vues-solides', 'Comparer les vues de deux solides', 'Déduire les vues à partir des hauteurs et comparer le nombre de cubes.', 'Lisez les deux plans. Pour chaque direction, écrivez « même vue » ou « vue différente ». Comptez les cubes de chaque solide.', 'geo', { preferredColumns: 1, preferredCount: 1, maxCount: 4, supportsNumberRange: false }),
]

export function isArchivedMathPractice(typeId: string) {
  return archivedMathPractices.some(({ id }) => id === typeId)
}

export const exerciseTypes: ExerciseType[] = [
  t(
    'tpm-consignes',
    'tpm-info',
    'Consignes du test',
    'Page d’informations et consignes du test de placement de mathématiques.',
    'Lisez les consignes avant de commencer le test.',
    'texte',
    { preferredColumns: 1 },
  ),
  t(
    'tpm-comparer',
    'tpm-info',
    'Comparer (10–100)',
    'Comparer des nombres entre 10 et 100 (<, =, >).',
    'Comparez les nombres. Écrivez <, = ou >.',
    'ligne',
    { preferredColumns: 2 },
  ),
  t(
    'tpm-suite',
    'tpm-info',
    'Suites (jusqu’à 100)',
    'Compléter une suite de 5 nombres (maximum 100).',
    'Complétez les termes manquants.',
    'suite',
    { preferredColumns: 1 },
  ),
  t(
    'tpm-operations',
    'tpm-info',
    'Additions et soustractions',
    'Trois additions et trois soustractions (résultat ou opérande manquant), nombres entre 10 et 100.',
    'Effectuez les opérations.',
    'ligne',
    { preferredColumns: 2, maxCount: 6 },
  ),
  t(
    'tpm-quatre-ops',
    'tpm-info',
    'Calcul mixte (+ − × ÷)',
    'Additions, soustractions, multiplications et divisions en ligne (templates à trous).',
    'Effectuez les calculs.',
    'ligne',
    { preferredColumns: 2, maxCount: 6 },
  ),
  t(
    'tpm-add-sub-col-3',
    'tpm-info',
    'Colonnes (+ / −) 3 chiffres',
    'Une addition et une soustraction en colonnes (nombres à 3 chiffres, grille à 4 colonnes).',
    'Effectuez les calculs en colonnes.',
    'colonne',
    { preferredColumns: 2 },
  ),
  t(
    'tpm-decompose-99',
    'tpm-info',
    'Décomposer (11–99)',
    'Décomposer un nombre entre 11 et 99 en dizaines et unités.',
    'Décomposez chaque nombre en dizaines et unités.\nExemple : 43 = 40 + 3',
    'ligne',
    { preferredColumns: 1 },
  ),
  t(
    'tpm-grandes-suites',
    'tpm-info',
    'Grandes suites',
    'Compléter des suites (écarts 100–200 puis 200–400, multiples de 5).',
    'Complétez les termes manquants.',
    'suite',
    { preferredColumns: 1 },
  ),
  t(
    'tpm-decompose-9999',
    'tpm-info',
    'Décomposer (1000–9999)',
    'Décomposer un nombre à 4 chiffres avec un 0 aux centaines ou aux dizaines.',
    'Décomposez chaque nombre en milliers, centaines, dizaines et unités.\nExemple : 2345 = 2000 + 300 + 40 + 5',
    'ligne',
    { preferredColumns: 1 },
  ),
  t(
    'tpm-add-sub-col-4',
    'tpm-info',
    'Colonnes (+ / −) 4 chiffres',
    'Une addition et une soustraction en colonnes (nombres à 4 chiffres, grille à 5 colonnes).',
    'Effectuez les calculs en colonnes.',
    'colonne',
    { preferredColumns: 2 },
  ),
  t(
    'tpm-mul-div-col',
    'tpm-info',
    'Multiplication et division en colonnes',
    'Une multiplication (3 chiffres × 3–9) et une division (4 chiffres ÷ 3–9, sans reste).',
    'Effectuez les calculs en colonnes.',
    'colonne',
    { preferredColumns: 2 },
  ),
  t(
    'tpm-rect-peri-aire',
    'tpm-info',
    'Rectangle (périmètre et aire)',
    'Rectangle coté : calculer le périmètre et l’aire.',
    'Calculez le périmètre et l’aire.',
    'geo',
    { figure: 'rectangle', preferredColumns: 1 },
  ),
  t(
    'tpm-para-peri-aire',
    'tpm-info',
    'Parallélogramme (périmètre et aire)',
    'Parallélogramme coté (base, côté, hauteur) : calculer le périmètre et l’aire.',
    'Calculez le périmètre et l’aire.',
    'geo',
    { figure: 'parallelogram', preferredColumns: 1 },
  ),
  t(
    'tpm-tri-peri-aire',
    'tpm-info',
    'Triangle (périmètre et aire)',
    'Triangle quelconque coté (a, b, c, h) : calculer le périmètre et l’aire.',
    'Calculez le périmètre et l’aire.',
    'geo',
    { figure: 'triangle', preferredColumns: 1 },
  ),
  t(
    'tpm-rhombus-peri-aire',
    'tpm-info',
    'Losange (périmètre et aire)',
    'Losange coté (c, d₁, d₂) : calculer le périmètre et l’aire.',
    'Calculez le périmètre et l’aire.',
    'geo',
    { figure: 'rhombus', preferredColumns: 1 },
  ),
  t(
    'tpm-trap-peri-aire',
    'tpm-info',
    'Trapèze (périmètre et aire)',
    'Trapèze isocèle coté (a, b, c, h) : calculer le périmètre et l’aire.',
    'Calculez le périmètre et l’aire.',
    'geo',
    { figure: 'trapezoid', preferredColumns: 1 },
  ),
  t(
    'tpm-circle-peri-aire',
    'tpm-info',
    'Cercle (périmètre et aire)',
    'Cercle avec diamètre : calculer le périmètre et l’aire (π = 3,14).',
    'Calculez le périmètre et l’aire. (π = 3,14)',
    'geo',
    { figure: 'circle', preferredColumns: 1 },
  ),
  t(
    'tpm-suites-6',
    'tpm-info',
    'Suites (6 termes)',
    'Suites à 6 termes (4 trous, 2 visibles consécutifs) : grands nombres puis décimaux.',
    'Complétez les suites numériques.',
    'suite',
    { preferredColumns: 1 },
  ),
  t(
    'tpm-ranger',
    'tpm-info',
    'Trier des nombres',
    '5 grands nombres puis 5 décimaux ; une question croissant, l’autre décroissant (ordre tiré au hasard).',
    'Écrivez les nombres dans l’ordre demandé.',
    'ligne',
    { preferredColumns: 1 },
  ),
  t(
    'tpm-dec-add-sub',
    'tpm-info',
    'Additions et soustractions décimales',
    'À poser : + et − décimaux (grille vide 6 col.). Soustraction : 1er nombre 1–2 déc., 2e une décimale de plus.',
    'Posez les nombres dans la grille, puis calculez.',
    'colonne-vide',
    { preferredColumns: 2 },
  ),
  t(
    'tpm-mul-mixte',
    'tpm-info',
    'Multiplications à poser (entier et décimal)',
    'À poser : × entière (3 × 2 chiffres) et × décimale (4 chiffres × 1,1–9,9), grille vide 6 col.',
    'Posez les nombres dans la grille, puis calculez.',
    'colonne-vide',
    { preferredColumns: 2 },
  ),
  t(
    'tpm-div-mixte',
    'tpm-info',
    'Divisions posées (entier et décimal)',
    'Une division entière (4 chiffres ÷ 12–19) et une décimale (4 chiffres, 2–3 déc. avec un 0 ÷ 3–9), grilles 4+4.',
    'Effectuez les divisions en colonnes.',
    'colonne',
    { preferredColumns: 2 },
  ),
  t(
    'tpm-frac-color',
    'tpm-info',
    'Colorier les fractions',
    'Formes simples (mêmes limites que TCM CFR) : colorier la fraction indiquée.',
    'Coloriez les parties pour représenter la fraction demandée.',
    'geo',
    { preferredColumns: 2 },
  ),
  t(
    'tpm-frac-read',
    'tpm-info',
    'Lire les fractions',
    'Formes simples (mêmes limites que TCM CFR) : lire la fraction coloriée.',
    'Observez les formes coloriées et écrivez la fraction représentée.',
    'geo',
    { preferredColumns: 2 },
  ),
  t(
    'tpm-ops-decimales',
    'tpm-info',
    'Opérations décimales',
    'Une addition, une soustraction, deux multiplications et deux divisions avec décimaux (en ligne).',
    'Effectuez les opérations.',
    'ligne',
    { preferredColumns: 2 },
  ),
  t(
    'tpm-puissances-mixte',
    'tpm-info',
    'Puissances et racines (mixte)',
    'Puissance (base 1–9), racine carrée (≤ 144), décimal × 10ⁿ, entier ÷ 10ⁿ.',
    'Calculez.',
    'ligne',
    { preferredColumns: 2 },
  ),
  t(
    'tpm-priorite-ops',
    'tpm-info',
    'Priorité des opérations',
    'Deux expressions : () [] avec + − × ÷ ; puis fractions empilées et puissances (50 modèles).',
    'Calculez en respectant les priorités.',
    'ligne',
    { preferredColumns: 1 },
  ),
  t(
    'tpm-relatifs-ops',
    'tpm-info',
    'Opérations avec relatifs',
    'Quatre opérations (+ − × ÷) sur relatifs : positifs écrits (+n) ; +/− en 10–99 ; ×/÷ (10–25)×(1–9).',
    'Calculez.',
    'ligne',
    { preferredColumns: 2 },
  ),
  t(
    'tpm-fractions-mixte',
    'tpm-info',
    'Fractions (réduire et calculer)',
    'Réduire (avec ou sans trou), puis + − × ÷ ; multiplication et division avec au moins un relatif.',
    'Réduisez ou calculez. Simplifiez si possible.',
    'ligne',
    { preferredColumns: 2 },
  ),
  t(
    'tpm-expressions-reduire',
    'tpm-info',
    'Réduction d’expressions',
    'Q1 : somme de monômes sans puissance ; Q2 : produit avec exactement deux · (trois facteurs : monômes / parenthèses), 50 modèles, sans puissance dans l’énoncé.',
    'Réduisez chaque expression.',
    'ligne',
    { preferredColumns: 1 },
  ),
  t(
    'tpm-expressions-evaluer',
    'tpm-info',
    'Évaluer des expressions (3 variables)',
    'Q1 : sans puissance ni fraction (≥ 6 termes) ; Q2 : avec puissances et fractions empilées (binômes possibles), ≥ 6 termes dont 2 hors fraction. 50 modèles par question.',
    'Évaluez chaque expression avec les trois valeurs indiquées.',
    'ligne',
    { preferredColumns: 1 },
  ),
  t(
    'tpm-equations',
    'tpm-info',
    'Résoudre des équations',
    'Q1 : x d’un seul côté (gauche ou droite), sans fraction — 50 modèles. Q2 : x des deux côtés, fractions possibles — 50 modèles. Grille sous l’équation, 1 colonne.',
    'Résolvez chaque équation.',
    'ligne',
    { preferredColumns: 1 },
  ),
  t(
    'tpm-conversions-mixte',
    'tpm-info',
    'Conversions d’unités (mixte)',
    'Quatre conversions : masse (kg), capacité (L), temps (h), aire (m²) ou volume (m³). Entier ou décimal au hasard.',
    'Convertissez.',
    'ligne',
    { preferredColumns: 2 },
  ),
  t(
    'tpm-proportion-kg',
    'tpm-info',
    'Pourcentage et règle de trois',
    '1) p % de n est égal à … (p ∈ {10,20,25,40,60,75,80}, n 101–999 non multiple de 10) ; 2) n kg de … → p francs / m kg → ____ (25 produits).',
    'Complétez.',
    'texte',
    { preferredColumns: 1 },
  ),
  countingPractices.find(({ id }) => id === countingTypes.french)!,
  t(CONNECT_NUMBERS, 'nombres', 'Compter jusqu’à 100', 'Relier les nombres dans l’ordre pour faire apparaître un dessin.',
    CONNECT_INSTRUCTION, 'geo', { preferredColumns: 1, preferredCount: 1, maxCount: NUMBER_DRAWING_COUNT, supportsNumberRange: false }),
  t(COUNT_COLLECTIONS, 'nombres', 'Dénombrer des collections', 'Compter, dessiner, entourer et comparer des collections illustrées.',
    '', 'geo', { preferredColumns: 1, preferredCount: 1, maxCount: COUNTING_CASES.length, supportsNumberRange: false }),
  geometryWorkshopType(BASE_TEN_EXCHANGES, 'nombres', 'Échanges et groupements', 'Compter des blocs et de l’argent ou faire des échanges.', 4, 24),
  geometryWorkshopType(NUMBER_TAGS, 'nombres', 'Relier les étiquettes', 'Associer des écritures différentes du même nombre.', 8, 24),
  geometryWorkshopType(LARGE_COLLECTIONS, 'nombres', 'Compter en images', 'Compter les carrés disposés sur une grille.'),
  geometryWorkshopType(THROWING_GAME, 'nombres', 'Jeu de lancers', 'Calculer les points obtenus dans des cases de 1, 10 et 100 points.', 1, THROWING_GAME_MAX_QUESTIONS),
  geometryWorkshopType(NUMBER_RIDDLES, 'nombres', 'Qui suis-je ?', 'Identifier un nombre avec des indices sur ses chiffres.', 3, NUMBER_RIDDLE_MAX_QUESTIONS),
  ...comparisonWorkshopPractices.filter(({ id }) => id !== SORT_NUMBERS && id !== LEGACY_COMPARISON_HUNDREDS_BOUNDS),
  t('nombres-chiffres', 'nombres', 'Écrire en chiffres', 'Le nombre est écrit en lettres, on l’écrit en chiffres.', 'Écrivez chaque nombre en chiffres.', 'texte', { preferredColumns: 1 }),
  t('nombres-lettres', 'nombres', 'Écrire en lettres', 'Le nombre est écrit en chiffres, on l’écrit en lettres (Suisse romande).', 'Écrivez chaque nombre en lettres.', 'texte', { preferredColumns: 1 }),
  t('nombres-groupements', 'nombres', 'Compter par groupements', 'Lire une collection de plaques, barres et unités mélangées.', 'Écris le total d’unités et le nombre de dizaines complètes.', 'geo', { preferredColumns: 1, preferredCount: 2, maxCount: 12, supportsNumberRange: false }),
  t('nombres-intercaler', NUMBER_SEQUENCES_TOPIC, 'Intercaler un nombre', 'Trouver un nombre strictement compris entre deux bornes.', 'Écrivez un nombre strictement compris entre les deux bornes.', 'ligne', { preferredColumns: 2, preferredCount: 6, maxCount: 10 }),
  t('nombres-position', 'nombres', 'Valeur positionnelle', 'Retrouver le chiffre des unités, dizaines, centaines…', 'Écrivez les chiffres demandés.', 'texte', { preferredColumns: 1 }),
  t('nombres-decompose', 'nombres', 'Décomposer', 'Écrire un nombre en sommes de puissances de 10 (milliers… unités).', 'Décomposez chaque nombre.', 'ligne', { preferredColumns: 1 }),
  t('nombres-comparer', COMPARISON_TOPIC, 'Comparer', 'Choisir le symbole correct : <, = ou >.', 'Entourez le bon symbole.', 'ligne', { preferredColumns: 3, preferredCount: 15 }),
  t('nombres-encadrer-10', NUMBER_SEQUENCES_TOPIC, 'Encadrer (pas de 10)', 'Encadrer un nombre entre deux dizaines consécutives.', 'Complétez l’encadrement par pas de 10.', 'ligne', { preferredColumns: 2 }),
  t('nombres-encadrer-100', NUMBER_SEQUENCES_TOPIC, 'Encadrer (pas de 100)', 'Encadrer un nombre entre deux centaines consécutives.', 'Complétez l’encadrement par pas de 100.', 'ligne', { preferredColumns: 2 }),
  t('nombres-pair', 'nombres', 'Pairs et impairs', 'Reconnaître un nombre pair ou impair.', 'Coloriez la pastille correcte.', 'ligne', { preferredColumns: 2, preferredCount: 10 }),
  t('nombres-ranger', NUMBER_SEQUENCES_TOPIC, 'Ranger', 'Ranger cinq nombres dans l’ordre croissant ou décroissant.', 'Rangez les nombres dans l’ordre demandé.', 'suite', { preferredColumns: 1 }),
  t('nombres-suite', NUMBER_SEQUENCES_TOPIC, 'Suites de nombres', 'Compléter une suite numérique de pas fixe.', 'Complète les suites.', 'suite', { preferredColumns: 1, preferredCount: 4, maxCount: 24, supportsNumberRange: false }),

  t('nombres-droite-graduee', NUMBER_SEQUENCES_TOPIC, 'Lire une droite graduée', 'Déterminer la valeur d’une graduation à partir de deux repères.', 'Écris les nombres indiqués par les flèches.', 'ligne', { preferredColumns: 1, preferredCount: 4, maxCount: 12, supportsNumberRange: false }),
  additionTheoryType(ADDITION_THEORY.introduction),
  t(PICTURE_ADDITIONS, 'addition', 'Additions en images', `Additionner deux groupes d’objets, avec un total de ${PICTURE_ADDITION_MAX_TOTAL} au maximum.`, 'Compte les objets. Écris le total.', 'ligne', { preferredColumns: 1, preferredCount: 6, maxCount: 10, supportsNumberRange: false }),
  t(BAG_ADD, 'addition', 'Addition en images II', `Ajouter de 1 à ${BAG_MAX_MOVED} sucreries au contenu d’un sac de 1 à ${BAG_MAX_START} sucreries.`,
    'Lis le nombre sur le sac. Compte les sucreries dans le cadre. Écris le total.', 'ligne',
    bagExerciseOptions),
  t(SUM_BUBBLES, 'addition', 'Addition en images III', 'Reconnaître les additions qui font 10.',
    'Colorie toutes les bulles qui font 10.', 'ligne',
    { preferredColumns: 1, preferredCount: 1, maxCount: 1, supportsNumberRange: false }),
  t(FISHING_ADDITION, 'addition', 'La pêche aux résultats', 'Relier une addition à son résultat.',
    fishingInstruction(), 'ligne', { preferredColumns: 1, preferredCount: 1, maxCount: 1, supportsNumberRange: false }),
  ...additionPicturePractices,
  t(mentalTypes.squirrel, 'addition', 'Écureuil', 'Trouver le chemin jusqu’au nid.',
    squirrelInstruction(),
    'texte', { preferredColumns: 1, preferredCount: 1, maxCount: 1, supportsNumberRange: false }),
  t('addition-ligne', 'addition', 'En ligne', 'Calculer 46 + 37 = ?', 'Calculez chaque addition.', 'ligne',
    { preferredColumns: 2, preferredCount: 12 }),
  t(DICE_TOTALS, 'addition', 'Compléter les dés', 'Compléter deux lancers pour que Tina gagne ou perde.',
    'Tina joue avec Ali. Elle gagne toujours. Complète les dés.', 'ligne',
    { preferredColumns: 2, preferredCount: 10, maxCount: 24, supportsNumberRange: false }),
  theoryType(ADDITION_BRIDGE_THEORY, 'addition', 'Passer par la dizaine suivante'),
  t(
    ADDITION_MENTAL,
    'addition',
    'Calcul mental',
    'Séparer dizaines et unités, les regrouper, puis écrire le résultat.',
    ADDITION_MENTAL_VARIANTS.decomposition.instruction,
    'ligne',
    { preferredColumns: 1 },
  ),
  additionTheoryType(ADDITION_THEORY.trou),
  choiceNumberType('addition'),
  additionTheoryType(ADDITION_THEORY.colonne),
  t(ADDITION_COLUMN, 'addition', 'En colonnes', 'Effectuer des additions en colonnes, avec des nombres posés ou à poser.',
    ADDITION_COLUMN_VARIANTS.poses.instruction, 'colonne', { preferredColumns: 3, preferredCount: 12 }),
  t('addition-comparer', 'addition', 'Comparer des sommes', 'Comparer 12 + 8 et 15 + 4.',
    'Comparez les sommes. Écrivez <, = ou > sur le trait.', 'ligne', { preferredColumns: 2 }),
  t(ADDITION_TABLE, 'addition', 'Tableau à compléter', 'Compléter les sommes ou les en-têtes.',
    ADDITION_TABLE_VARIANTS.cells.instruction, 'ligne', { preferredColumns: 2, preferredCount: 4 }),

  subtractionTheoryTypes[0]!,
  t(SHEEP_PEN_SUBTRACTION, 'soustraction', 'Soustractions en images I', 'Trouver combien de moutons restent dans l’enclos.',
    'Comptez les moutons dans chaque enclos. Le loup a mangé le nombre de moutons indiqué dans sa bulle. Écrivez la soustraction pour trouver combien de moutons restent.', 'ligne',
    { preferredColumns: 1, preferredCount: 2, maxCount: 2, supportsNumberRange: false }),
  t(SUBTRACTION_IMAGES, 'soustraction', 'Soustractions en images II', `Compter ce qui reste en partant de 0 à ${SUBTRACTION_IMAGE_MAX_TOTAL} objets.`, 'Regardez les objets barrés. Comptez les objets qui restent. Complétez chaque soustraction.', 'ligne', {
    preferredColumns: 1, preferredCount: 6, maxCount: 8, supportsNumberRange: false,
  }),
  t(BAG_SUBTRACT, 'soustraction', 'Soustractions en images III', `Retirer jusqu’à ${BAG_MAX_MOVED} sucreries du contenu d’un sac de 1 à ${BAG_MAX_START} sucreries.`,
    'Lisez le nombre sur le sac. Comptez les sucreries dans le cadre. Soustrayez-les du total. Écrivez le résultat.', 'ligne',
    bagExerciseOptions),
  t(SUBTRACTION_TARGETS, 'soustraction', 'Tir au but', 'Repérer les soustractions qui donnent le résultat demandé.',
    subtractionTargetInstruction(), 'ligne',
    { preferredColumns: 1, preferredCount: 1, maxCount: 1, supportsNumberRange: false }),
  t(CALCULATION_CHAIN, 'soustraction', 'Chaînes de calcul', 'Enchaîner des additions et des soustractions.',
    'Suivez les flèches. Effectuez chaque calcul. Écrivez le résultat dans le maillon suivant.', 'ligne',
    { preferredColumns: 1, preferredCount: 3, maxCount: 15, supportsNumberRange: false }),
  t(MISSING_SIGNS, 'soustraction', '=, + ou − ?', 'Retrouver les signes qui rendent une égalité vraie.',
    'Écris les signes =, + ou − entre les nombres. L’égalité doit être correcte.', 'ligne',
    { preferredColumns: 2, preferredCount: 12, maxCount: 25, supportsNumberRange: false }),
  ...subtractionPicturePractices,
  t('soustraction-ligne', 'soustraction', 'En ligne', 'Calculer 83 − 46 = ?', 'Calculez chaque soustraction.', 'ligne', { preferredColumns: 2, preferredCount: 12 }),
  subtractionTheoryTypes[1]!,
  subtractionBlackjackPractice,
  t(
    SUBTRACTION_MENTAL,
    'soustraction',
    'Calcul mental',
    'Séparer dizaines et unités, les regrouper, puis écrire le résultat.',
    'Effectuez les calculs comme dans l’exemple.',
    'ligne',
    { preferredColumns: 1 },
  ),
  subtractionTheoryTypes[2]!,
  choiceNumberType('soustraction'),
  subtractionTheoryTypes[3]!,
  t(SUBTRACTION_COLUMN, 'soustraction', 'En colonnes', 'Effectuer des soustractions en colonnes, avec des nombres posés ou à poser.',
    schoolColumnVariants(SUBTRACTION_COLUMN).poses.instruction, 'colonne', { preferredColumns: 3, preferredCount: 12 }),
  t('soustraction-comparer', 'soustraction', 'Comparer des différences', 'Comparer 90 − 12 et 88 − 8.',
    'Comparez les différences. Écrivez <, = ou > sur le trait.', 'ligne', { preferredColumns: 2 }),
  t(SUBTRACTION_TABLE, 'soustraction', 'Tableau à compléter', 'Compléter les différences ou les en-têtes.',
    operationTableVariants(SUBTRACTION_TABLE).cells.instruction, 'ligne', { preferredColumns: 2, preferredCount: 4 }),

  ...comparisonPractices.filter(({ id }) => !archivedComparisonIds.has(id)),
  t(mentalTypes.sums, COMPARISON_TOPIC, 'Estimer des sommes · Vrai ou faux', 'Comparer et estimer des sommes.',
    'Coche Vrai ou Faux pour chaque phrase. Fais-le sans poser les calculs.',
    'texte', { preferredColumns: 1, preferredCount: 5, maxCount: 25, supportsNumberRange: false }),
  ...countingPractices.filter(({ id }) => id !== countingTypes.french && !archivedCountingIds.has(id)),
  ...measurementPractices.filter(({ id }) => id !== measurementTypes.liquid),
  ...measurementSkills.filter(({ id }) => id !== READ_MASS_SCALE && id !== READ_CAPACITY_SCALE),
  ...worksheetPracticeTypes.filter(({ id }) => id !== ESTIMATE_QUOTIENTS_ON_TRACK && !archivedWorksheetPracticeIds.has(id)),
  closestResultType(mentalTypes.closestProducts, 'multiplication', 'Calculs organisés et produits approchés', 'multiplication'),
  ...measurementWorkshopTypes.filter(({ id }) => !archivedMeasurementWorkshopIds.has(id)),
  ...chartExerciseTypes,

  t('estimation-dizaine', 'estimation', 'Arrondir à la dizaine', 'Arrondir 47 à la dizaine la plus proche.', 'Arrondissez à la dizaine la plus proche.', 'ligne',
    { preferredColumns: 3, preferredCount: 15 }),
  t('estimation-centaine', 'estimation', 'Arrondir à la centaine', 'Arrondir 382 à la centaine la plus proche.', 'Arrondissez à la centaine la plus proche.', 'ligne'),
  t('estimation-somme', 'estimation', 'Estimer une somme', 'Estimer 48 + 33 à la dizaine.', 'Estimez le résultat à la dizaine la plus proche.', 'ligne',
    { preferredColumns: 3, preferredCount: 15 }),
  t('estimation-difference', 'estimation', 'Estimer une différence', 'Estimer 91 − 28 à la dizaine.', 'Estimez le résultat à la dizaine la plus proche.', 'ligne',
    { preferredColumns: 3, preferredCount: 15 }),
  closestResultType(mentalTypes.closest, 'estimation', 'Résultats les plus proches', 'soustraction'),
  t(mentalTypes.differences, 'estimation', 'Estimer des différences · Vrai ou faux', 'Comparer et estimer des différences.',
    'Coche Vrai ou Faux. Tu peux utiliser un ordre de grandeur ou regarder le chiffre des unités.',
    'texte', { preferredColumns: 1, preferredCount: 7, maxCount: 25, supportsNumberRange: false }),

  ...multiplicationPicturePractices,
  t(FISHING_MULTIPLICATION, 'multiplication', 'La chasse aux oiseaux', 'Associer des produits de dizaines à leurs résultats.',
    fishingInstruction(undefined, '×'), 'texte',
    { preferredColumns: 1, preferredCount: 1, maxCount: 1 }),
  t(mentalTypes.butterfly, 'multiplication', 'Papillons et fleurs', 'Associer les fleurs et les papillons qui portent le même résultat.',
    BUTTERFLY_INSTRUCTION, 'texte', { preferredColumns: 1, preferredCount: 1, maxCount: 1 }),
  t('multiplication-ligne', 'multiplication', 'En ligne (tables)', 'Calculer 7 × 8 = ?', 'Calculez chaque produit.', 'ligne', { preferredCount: 12 }),
  t('multiplication-addition-iteree', 'multiplication', 'Transformer une addition répétée', 'Reconnaître des termes identiques puis écrire et calculer la multiplication correspondante.', 'Écrivez le nombre de cartes × le nombre sur une carte, puis calculez.', 'ligne', { preferredColumns: 1, preferredCount: 8 }),
  choiceNumberType('multiplication'),
  t('multiplication-colonne', 'multiplication', 'En colonnes × 1 chiffre', 'Nombres déjà posés, multiplicateur à 1 chiffre.', 'Effectuez les multiplications en colonnes.', 'colonne', { preferredColumns: 3, preferredCount: 6 }),
  t('multiplication-2chiffres', 'multiplication', 'En colonnes × 2 chiffres', 'Produits partiels (unités puis dizaines), puis addition.', 'Effectuez les multiplications en colonnes. Écrivez les deux produits partiels, puis additionnez.', 'colonne', { preferredColumns: 3, preferredCount: 6 }),

  t(ILLUSTRATED_DIVISION, 'division', 'Division en image', 'Partager des crayons, des boules de glace ou des billes en groupes égaux.',
    divisionPictureInstruction(), 'texte', { preferredColumns: 1, preferredCount: 3, maxCount: DIVISION_PICTURE_MAX_QUESTIONS }),
  t(FISHING_DIVISION, 'division', 'La grande chasse', 'Associer des divisions exactes à leurs quotients.',
    fishingInstruction(undefined, '÷'), 'texte', { preferredColumns: 1, preferredCount: 1, maxCount: 1 }),
  t(pictureMathTypes.chocolateDivision, 'division', 'Les plaques de chocolat', 'Trouver combien de fois on peut manger la même quantité de chocolat.',
    chocolateDivisionInstruction(), 'texte', { preferredColumns: 1, preferredCount: 2, maxCount: DIVISION_PICTURE_MAX_QUESTIONS }),
  t(mentalTypes.ladybugs, 'division', 'Coccinelles et feuilles', 'Associer chaque division à son reste.',
    LADYBUG_INSTRUCTION, 'texte', { preferredColumns: 1, preferredCount: 1, maxCount: 1 }),
  t('division-ligne', 'division', 'En ligne', 'Calculer 56 ÷ 7 = ?', 'Calculez chaque quotient.', 'ligne'),
  choiceNumberType('division'),
  t('division-colonne', 'division', 'En colonnes', 'Division posée en grille (dividende, étapes, quotient, reste).', 'Effectuez les divisions en colonnes. Écrivez les étapes, le quotient et le reste.', 'colonne', { preferredColumns: 2, preferredCount: 4 }),
  closestResultType(mentalTypes.closestQuotients, 'division', 'Calcul organisé', 'division'),
  worksheetPracticeTypes.find(({ id }) => id === ESTIMATE_QUOTIENTS_ON_TRACK)!,

  theoryType(`${MATH_THEORY_PREFIX}problemes`, 'problemes', 'Théorie'),
  ...falcProblemTypes,
  t(COMPLEX_PROBLEMS, 'problemes', 'Problèmes complexes', 'Combiner plusieurs données et justifier une solution.',
    '', 'texte', { preferredColumns: 1, preferredCount: 1, maxCount: complexProblemOptions.length, supportsNumberRange: false }),
  t(mentalTypes.move, 'problemes', 'Déménagement · Le moins de trajets', 'Répartir les caisses en respectant une charge maximale.', '', 'texte',
    { preferredColumns: 1, preferredCount: 1, maxCount: 25, supportsNumberRange: false }),
  t(READ_PROBLEM, 'problemes', 'Lire un problème', 'Reconnaître les textes qui demandent un calcul.', READ_PROBLEM_INSTRUCTION, 'texte',
    { preferredColumns: 2, preferredCount: 8, maxCount: PROBLEM_READING_COUNT, supportsNumberRange: false }),
  t(UNDERSTAND_PROBLEM, 'problemes', 'Comprendre le problème', 'Choisir la réponse en texte ou en images.', UNDERSTAND_PROBLEM_INSTRUCTION, 'texte',
    { preferredColumns: 1, preferredCount: 6, maxCount: PROBLEM_CHOICE_COUNT, supportsNumberRange: false }),
  ...Object.entries(groupedProblemFamilies).map(([id, label]) => t(id, 'problemes', label,
    'Résoudre les problèmes de la famille.', 'Lisez chaque problème.\nÉcrivez votre calcul.\nRépondez par une phrase.', 'texte',
    { preferredColumns: 1, preferredCount: problemFamilyDefaultCount(id), supportsNumberRange: false })),
  t('problemes-addition', 'problemes', 'Addition', 'Petits problèmes d’addition.', 'Lisez le problème. Écrivez le calcul et la réponse.', 'texte', { preferredColumns: 1 }),
  t('problemes-soustraction', 'problemes', 'Soustraction', 'Petits problèmes de soustraction.', 'Lisez le problème. Écrivez le calcul et la réponse.', 'texte', { preferredColumns: 1 }),
  t('problemes-add-sub', 'problemes', 'Addition et soustraction', 'Problèmes mêlant additions et soustractions.', 'Lisez le problème. Écrivez le calcul et la réponse.', 'texte', { preferredColumns: 1 }),
  t('problemes-multiplication', 'problemes', 'Multiplication', 'Problèmes de multiplication.', 'Lisez le problème. Écrivez le calcul et la réponse.', 'texte', { preferredColumns: 1 }),
  t('problemes-division', 'problemes', 'Division', 'Problèmes de division.', 'Lisez le problème. Écrivez le calcul et la réponse.', 'texte', { preferredColumns: 1 }),
  t('problemes-melange', 'problemes', 'Tout mélanger', 'Problèmes avec les quatre opérations.', 'Lisez le problème. Écrivez le calcul et la réponse.', 'texte', { preferredColumns: 1 }),

  t('problemes-donnees-utiles', 'problemes', 'Choisir les données et l’opération', 'Repérer les données utiles à la question et proposer une opération.', 'Notez les deux données utiles. Écrivez l’opération qui permet de répondre, sans l’effectuer.', 'texte', { preferredColumns: 1, preferredCount: 4, maxCount: 5, supportsNumberRange: false }),
  t('problemes-lire-menu', 'problemes', 'Lire un menu et calculer en CHF', 'Prélever les prix d’une commande puis calculer le total ou la monnaie à rendre.', 'Utilisez les prix du menu pour calculer. Écrivez votre démarche.', 'texte', { preferredColumns: 1, preferredCount: 2, maxCount: 2, supportsNumberRange: false }),
  t(SHORT_PROBLEM_HOURS, 'problemes', 'Calculer une durée', 'Trouver la durée d’un trajet à partir des horaires de départ et d’arrivée.', 'Écrivez votre calcul. Répondez par une phrase.', 'texte', { preferredColumns: 1, preferredCount: 2, maxCount: 2, supportsNumberRange: false }),
  t(SHORT_PROBLEM_PRICES, 'problemes', 'Calculer un prix total', 'Additionner deux prix en francs suisses.', 'Écrivez votre calcul. Répondez par une phrase.', 'texte', { preferredColumns: 1, preferredCount: 2, maxCount: 2, supportsNumberRange: false }),
  t(SHORT_PROBLEM_DISTANCES, 'problemes', 'Calculer une distance', 'Additionner les distances d’un trajet et comparer deux trajets.', 'Écrivez votre calcul. Répondez par une phrase.', 'texte', { preferredColumns: 1, preferredCount: 2, maxCount: 2, supportsNumberRange: false }),

  t(COMMON_NUMBER_LISTS, 'multiples', 'Compléter les listes', 'Trouver le PPMC ou le PGDC à partir de deux listes.',
    'Complétez les deux listes dans l’ordre croissant. Écrivez le résultat sur la ligne.', 'texte', { preferredCount: 4, preferredColumns: 1 }),
  t('multiples-reconnaitre', 'multiples', 'Vrai ou faux', 'Reconnaître un multiple ou un diviseur.', 'Cochez « Vrai » ou « Faux » pour chaque énoncé.', 'ligne', { preferredCount: 8 }),
  t('multiples-pgcd', 'multiples', 'PGDC', 'Plus grand diviseur commun de deux nombres.', 'Calculez le PGDC.', 'ligne'),
  t('multiples-ppcm', 'multiples', 'PPMC', 'Plus petit multiple commun positif de deux nombres.', 'Calculez le PPMC.', 'ligne'),

  t('fractions-identifier', 'fractions', 'Lire une fraction', 'Donner le numérateur ou le dénominateur.', 'Complétez.', 'ligne', { preferredCount: 5, preferredColumns: 1 }),
  t('fractions-colorier', 'fractions', 'Colorier une fraction', 'Représenter une fraction en coloriant des parts égales.', 'Coloriez la fraction indiquée.', 'geo', { preferredColumns: 2, preferredCount: 10, maxCount: 10 }),
  t('fractions-lire-figure', 'fractions', 'Lire une fraction sur une figure', 'Écrire la fraction représentée par les parts coloriées.', 'Écrivez la fraction représentée.', 'geo', { preferredColumns: 2, preferredCount: 10, maxCount: 10 }),
  t('fractions-vers-decimal', 'fractions', 'Passer à l’écriture décimale', 'Passer de l’écriture fractionnaire à l’écriture décimale exacte.', 'Écrivez chaque fraction sous forme décimale.', 'ligne', { preferredColumns: 2, preferredCount: 8 }),
  t('fractions-equivalentes', 'fractions', 'Fractions équivalentes', 'Amplifier ou réduire : 2/5 = ?/10 ou 6/15 = ?/5.', 'Complétez la fraction équivalente.', 'ligne', { preferredColumns: 3, preferredCount: 12 }),
  t('fractions-simplifier', 'fractions', 'Simplifier', 'Réduire une fraction.', 'Simplifiez chaque fraction.', 'ligne', { preferredColumns: 3, preferredCount: 12 }),
  t('fractions-comparer', 'fractions', 'Comparer', 'Comparer deux fractions.', 'Écrivez <, = ou > sur le trait.', 'ligne', { preferredColumns: 2 }),
  t('fractions-add', 'fractions', 'Additionner', 'Additionner deux fractions.', 'Calculez et simplifiez si possible.', 'ligne'),
  t('fractions-sub', 'fractions', 'Soustraire', 'Soustraire deux fractions.', 'Calculez et simplifiez si possible.', 'ligne'),
  t('fractions-mul', 'fractions', 'Multiplier', 'Produit de deux fractions.', 'Calculez et simplifiez si possible.', 'ligne'),
  t('fractions-div', 'fractions', 'Diviser', 'Division de deux fractions.', 'Calculez et simplifiez si possible.', 'ligne'),

  t('decimaux-comparer', 'decimaux', 'Comparer', 'Comparer 3,8 et 3,75.', 'Entourez le bon symbole.', 'ligne', { preferredColumns: 3, preferredCount: 12 }),
  t(DECIMAL_UNIT_BOUNDS, 'decimaux', 'Encadrer', 'Encadrer un nombre décimal à l’unité ou au dixième.', 'Écrivez les deux entiers consécutifs qui encadrent chaque nombre.', 'ligne', { preferredColumns: 2, preferredCount: 6, maxCount: 12, supportsNumberRange: false }),
  t(DECIMAL_NUMBER_LINE, 'decimaux', 'Lire une droite graduée', 'Déterminez la valeur d’une graduation à partir des repères décimaux.', 'Écrivez les nombres indiqués par les flèches.', 'ligne', { preferredColumns: 1, preferredCount: 7, maxCount: 12, supportsNumberRange: false }),
  t('decimaux-add-colonne', 'decimaux', 'Addition en colonne (nombres posés)', 'Additions de décimaux déjà alignés.', 'Calculez les additions en colonnes.', 'colonne', { preferredColumns: 2 }),
  t('decimaux-add-colonne-poser', 'decimaux', 'Addition en colonne à poser', 'Poser puis additionner des décimaux.', 'Posez les nombres, puis calculez.', 'colonne-vide', { preferredColumns: 2 }),
  t('decimaux-sub-colonne', 'decimaux', 'Soustraction en colonne (nombres posés)', 'Soustractions de décimaux déjà alignés.', 'Calculez les soustractions en colonnes.', 'colonne', { preferredColumns: 2 }),
  t('decimaux-sub-colonne-poser', 'decimaux', 'Soustraction en colonne à poser', 'Poser puis soustraire des décimaux.', 'Posez les nombres, puis calculez.', 'colonne-vide', { preferredColumns: 2 }),
  t('decimaux-mul-colonne', 'decimaux', 'Multiplication en colonne (nombres posés)', 'Multiplier avec des facteurs décimaux (nombres posés).', 'Calculez les multiplications en colonnes.', 'colonne', { preferredColumns: 2, preferredCount: 6 }),
  t('decimaux-mul-colonne-poser', 'decimaux', 'Multiplication en colonne à poser', 'Poser une multiplication avec des facteurs décimaux, puis calculer.', 'Posez les nombres, puis calculez.', 'colonne-vide', { preferredColumns: 2, preferredCount: 6 }),
  t('decimaux-div-colonne', 'decimaux', 'Division en colonne (nombres posés)', 'Diviser un nombre décimal par un entier de 1 à 9.', 'Effectuez les divisions en colonnes.', 'colonne', { preferredColumns: 2, preferredCount: 4 }),
  t('decimaux-div-colonne-poser', 'decimaux', 'Division en colonne à poser', 'Poser une division par un entier de 1 à 9, puis calculer.', 'Posez la division, puis calculez.', 'colonne-vide', { preferredColumns: 2, preferredCount: 4 }),
  t('decimaux-mul-ligne', 'decimaux', 'Multiplication en ligne (facteurs)', 'Astuces × 0,5 · 0,25 · 0,2 · 0,1…', 'Calculez.', 'ligne'),
  t('decimaux-div-ligne', 'decimaux', 'Division en ligne (facteurs)', 'Astuces ÷ 0,5 · 0,25 · 0,2 · 0,1…', 'Calculez.', 'ligne'),

  t(PERCENTAGE_NOTION, 'proportionnalite', 'Notion de pourcentage', 'Convertir entre un pourcentage et une fraction.', percentageNotionInstruction(), 'ligne'),
  t('proportion-de', 'proportionnalite', 'Pourcentage d’un nombre', 'Calculer 20 % de 80.', 'Calculez.', 'ligne', { preferredCount: 10 }),
  t('proportion-var', 'proportionnalite', 'Augmentation et réduction', 'Augmenter ou diminuer d’un pourcentage.', 'Calculez le nouveau montant.', 'ligne', { preferredCount: 10 }),
  t('proportion-problemes', 'proportionnalite', 'Problèmes', 'Situations de proportionnalité.', 'Lisez le problème. Écrivez le calcul et la réponse.', 'texte', { preferredColumns: 1 }),
  ...proportionWorksheetTypes,

  t('relatifs-droite', 'relatifs', 'Lire sur une droite graduée', 'Trouver les nombres indiqués par les flèches.', 'Écrivez dans chaque case le nombre indiqué par la flèche.', 'texte', { preferredColumns: 1, preferredCount: 6 }),
  t('relatifs-temperature', 'relatifs', 'Lire un thermomètre', 'Lire des températures au-dessus et en dessous de zéro.', 'Écrivez dans chaque case la température indiquée, en degrés Celsius.', 'texte', { preferredColumns: 2, preferredCount: 6 }),
  t('relatifs-comparer', 'relatifs', 'Comparer', 'Comparer (−7) et (−3).', 'Entourez le bon symbole.', 'ligne', { preferredColumns: 2 }),
  t('relatifs-deplacements', 'relatifs', 'Additionner sur une droite graduée', 'Suivre le déplacement indiqué sur la droite.', 'Repérez le départ. Suivez le déplacement pour trouver la somme.', 'texte', { preferredColumns: 2, preferredCount: 6 }),
  t('relatifs-addition', 'relatifs', 'Additionner', 'Calculer (−8) + (+5).', 'Calculez les sommes.', 'ligne'),
  t('relatifs-soustraction-droite', 'relatifs', 'Soustraire sur une droite graduée', 'Suivre le déplacement pour trouver la différence.',
    'Repérez le départ. Suivez le déplacement pour trouver la différence.', 'texte', { preferredColumns: 2, preferredCount: 6 }),
  t('relatifs-soustraction', 'relatifs', 'Soustraire', 'Calculer (+3) − (−2).', 'Calculez les différences.', 'ligne'),
  t('relatifs-variation-temperature', 'relatifs', 'Variation de température', 'Soustraire la température du matin à celle de l’après-midi.', 'Soustrayez la température du matin à celle de l’après-midi. Écrivez le calcul et la variation en degrés Celsius.', 'texte', { preferredColumns: 1, preferredCount: 3 }),
  t('relatifs-terme-manquant', 'relatifs', 'Trouver le nombre manquant', 'Compléter une addition ou une soustraction de nombres relatifs.', 'Écrivez le nombre qui complète chaque égalité.', 'ligne', { preferredColumns: 2, preferredCount: 8 }),
  t('relatifs-add', 'relatifs', 'Additions et soustractions mélangées', 'Réviser les deux opérations avec des nombres relatifs.', 'Calculez.', 'ligne'),
  t('relatifs-mul', 'relatifs', 'Multiplication et division', 'Calculer (−6) × (+3).', 'Calculez.', 'ligne'),
  t('relatifs-facteur-diviseur-manquant', 'relatifs', 'Trouver le facteur ou le diviseur manquant',
    'Compléter une multiplication ou une division de nombres relatifs.', 'Écrivez le nombre qui complète chaque égalité.',
    'ligne', { preferredColumns: 2, preferredCount: 8 }),

  t('puissances-calcul', 'puissances', 'Calculer une puissance', 'Calculer 3², 2⁴.', 'Calculez.', 'ligne', { preferredCount: 12, preferredColumns: 3 }),
  t('puissances-racine', ROOTS_TOPIC, 'Calculer une racine carrée', 'Calculer √81.', 'Calculez.', 'ligne', { preferredCount: 12, preferredColumns: 3 }),
  ...rootPracticeTypes.filter(({ id }) => !retiredRootExercises.has(id)),
  t(PRIORITIES_EXERCISE, PRIORITIES_TOPIC, 'Calculer dans le bon ordre', 'Calculer une expression avec des signes de groupement.',
    'Calculez en respectant les priorités. Écrivez les étapes de votre calcul.', 'ligne', { preferredColumns: 1, preferredCount: 5, maxCount: 100 }),
  ...priorityPracticeTypes,

  t('expressions-substituer', 'expressions', 'Évaluer (1 variable)', 'Calculer des expressions pour une même valeur, ex. t = 3.', 'Calculez le résultat.', 'ligne', { preferredColumns: 1, preferredCount: 5, maxCount: 100 }),
  t('expressions-evaluer-2var', 'expressions', 'Évaluer (2 variables)', 'Évaluer cinq expressions avec les mêmes valeurs de deux lettres.', 'Évaluez les expressions avec deux variables. Les expressions utilisent les mêmes valeurs.', 'ligne', { preferredColumns: 1, preferredCount: 5, maxCount: 100 }),
  t('expressions-evaluer-3var', 'expressions', 'Évaluer (3 variables)', 'Évaluer cinq expressions avec les mêmes valeurs de trois lettres.', 'Évaluez les expressions avec trois variables. Les expressions utilisent les mêmes valeurs.', 'ligne', { preferredColumns: 1, preferredCount: 5, maxCount: 100 }),
  t('expressions-produits', 'expressions', 'Simplifier les produits', 'Simplifier les produits et regrouper les termes semblables.',
    'Simplifiez chaque produit, puis regroupez les termes semblables.', 'ligne', { preferredColumns: 1, preferredCount: 5 }),
  t('expressions-reduire', 'expressions', 'Réduction', 'Réduire 3x + 5x − 2.', 'Réduisez chaque expression.', 'ligne', { preferredColumns: 1, preferredCount: 5 }),
  t('expressions-distribuer', 'expressions', 'Distribuer un facteur', 'Développer un produit avec un seul facteur devant la parenthèse.', 'Multipliez chaque terme de la parenthèse par le facteur et écrivez l’expression développée.', 'ligne', { preferredColumns: 1, preferredCount: 4 }),
  t('expressions-rectangle', 'expressions', 'Développer avec l’aire d’un rectangle', 'Utiliser quatre sous-rectangles pour développer un produit de deux sommes.', 'Écrivez l’aire de chaque partie dans le rectangle, puis écrivez l’aire totale sous forme développée et réduite.', 'texte', { preferredColumns: 1, preferredCount: 4, supportsNumberRange: false }),
  t('expressions-double-distribuer', 'expressions', 'Distribuer deux parenthèses', 'Développer un produit de deux expressions avec des sommes ou des différences.', 'Écrivez les quatre produits. Additionnez-les, puis réduisez l’expression.', 'ligne', { preferredColumns: 1, preferredCount: 4 }),
  t('expressions-factoriser', 'expressions', 'Factorisation', 'Factoriser 6x + 9.', 'Factorisez.', 'ligne', { preferredColumns: 1 }),
  t('expressions-factoriser-litteral', 'expressions', 'Factoriser avec une lettre commune', 'Faire apparaître un facteur commun comme 3x.', 'Factorisez en mettant le plus grand facteur commun, nombre et lettre, devant la parenthèse.', 'ligne', { preferredColumns: 1, preferredCount: 6 }),
  t('expressions-identites', 'expressions', 'Identités remarquables', 'Développer des produits, des carrés et des cubes.', 'Développez et réduisez chaque expression.', 'ligne', { preferredColumns: 1, preferredCount: 6 }),
  ...algebraWorksheetTypes,

  t('equations-simple', 'equations', 'Équations simples', 'Résoudre x + 7 = 15.', 'Résolvez l’équation. Écrivez le développement, puis la valeur de x.', 'ligne', { preferredColumns: 1 }),
  t('equations-deux-cotes', 'equations', 'Inconnue des deux côtés', 'Résoudre 3x + 2 = x + 10.', 'Résolvez l’équation. Écrivez le développement, puis la valeur de x.', 'ligne', { preferredColumns: 1 }),
  t('equations-fractions', 'equations', 'Avec fractions', 'Résoudre x/2 + 3 = 7.', 'Résolvez l’équation. Écrivez le développement, puis la valeur de x.', 'ligne', { preferredColumns: 1 }),
  t('equations-systeme', 'equations', 'Systèmes à deux inconnues', 'Deux équations, deux inconnues.', 'Résolvez le système. Écrivez le développement, puis l’ensemble solution.', 'texte', { preferredColumns: 1 }),
  ...equationWorksheetTypes.filter(({ id }) => id !== EQUATION_GRAPHS),

  t('figures-nommer', 'figures', 'Nommer des figures', 'Reconnaître des figures planes de différentes tailles et orientations.', 'Écrivez le nom de chaque figure.', 'geo',
    { preferredColumns: 2, preferredCount: SCHOOL_NAMING_COUNT, maxCount: SCHOOL_NAMING_COUNT }),
  t(SHAPE_REASONS, SHAPE_PROPERTIES_TOPIC, 'Justifier la forme', 'Expliquer pourquoi une figure ne correspond pas à une forme choisie.',
    '', 'geo', { preferredColumns: 2, preferredCount: 4, maxCount: 16, supportsNumberRange: false }),
  t(COMPLETE_GRID_SQUARES, 'figures', 'Compléter des carrés sur le quadrillage', 'Tracer les trois côtés manquants de sept carrés.',
    'On a dessiné un côté de chaque carré. Dessine les trois autres côtés. Place tous les sommets sur les points du quadrillage.',
    'geo', { preferredColumns: 1, preferredCount: 1, maxCount: 1, supportsNumberRange: false }),
  t(COMPLETE_FIGURES, SHAPE_PROPERTIES_TOPIC, 'Figures à compléter', 'Finir de tracer un rectangle, un carré et un triangle rectangle.',
    '', 'geo', { preferredColumns: 1, preferredCount: 3, maxCount: 4, supportsNumberRange: false }),
  geometryWorkshopType(RIGHT_ANGLE_WORKSHOP, SHAPE_PROPERTIES_TOPIC, 'Angles droits', 'Estimer, repérer et tracer des angles droits.'),
  geometryWorkshopType(CIRCLE_SHAPE_WORKSHOP, 'figures', 'Entourer les figures', 'Reconnaître des cercles, des carrés, des rectangles ou des triangles rectangles.'),
  geometryWorkshopType(MOSAIC_WORKSHOP, 'figures', 'Colorier les figures', 'Distinguer carrés, autres rectangles et triangles dans une mosaïque.'),
  geometryWorkshopType(DESCRIPTION_WORKSHOP, SHAPE_PROPERTIES_TOPIC, 'Associer une figure à sa description', 'Retrouver dix figures à partir de leurs propriétés.'),
  geometryWorkshopType(POINT_CLOUD_WORKSHOP, 'figures', 'Figures dans les nuages de points', 'Relier des points pour dessiner des carrés et des rectangles.'),
  geometryWorkshopType(COPY_FIGURES_WORKSHOP, 'transformations', 'Six figures sur un quadrillage', 'Recopier six figures avec des sommets sur les intersections.'),
  t(FIGURE_PROPERTIES, SHAPE_PROPERTIES_TOPIC, 'Comparer les propriétés en tableau', 'Compter les angles, les côtés, les paires de côtés parallèles, les axes de symétrie et les sommets.',
    'Observez chaque figure. Écrivez le nombre demandé dans chaque colonne. Écrivez 0 s’il n’y en a pas.', 'geo',
    { preferredColumns: 1, preferredCount: 8, maxCount: 8, supportsNumberRange: false }),

  t('fonctions-regle', 'fonctions', 'Retrouver la règle de calcul', 'Déduire une règle à partir de valeurs d’entrée et de sortie.', 'Écrivez la règle qui donne y à partir de x. Elle est de la forme y = ax + b.', 'texte', { preferredColumns: 2, preferredCount: 6, maxCount: 8 }),
  t('fonctions-graphe-tableau', 'fonctions', 'Passer du graphique au tableau', 'Lire les valeurs sur un graphique ou tracer le graphique à partir du tableau.', 'Suivez la consigne pour chaque tableau et graphique.', 'texte', { preferredColumns: 2, preferredCount: 2, maxCount: 4, supportsNumberRange: false }),
  t('fonctions-proportion-affine', 'fonctions', 'Reconnaître un prix proportionnel', 'Distinguer prix proportionnel et prix avec des frais fixes.', 'Écrivez le calcul du prix. Expliquez s’il est proportionnel.', 'texte', { preferredColumns: 2, preferredCount: 2, maxCount: 2, supportsNumberRange: false }),
  t('fonctions-calculer-images', 'fonctions', 'Calculer une image', 'Remplacer x dans f(x) et effectuer le calcul.', 'Dans chaque expression, remplacez x par la valeur demandée. Écrivez le calcul.', 'texte', { preferredColumns: 2, preferredCount: 6, supportsNumberRange: false }),
  t('fonctions-chercher-antecedent', 'fonctions', 'Calculer un antécédent', 'Résoudre une équation à partir d’une image donnée.', 'Écrivez et résolvez l’équation qui donne l’antécédent.', 'texte', { preferredColumns: 2, preferredCount: 6, supportsNumberRange: false }),
  t('fonctions-antecedents-carre', 'fonctions', 'Trouver les antécédents avec un carré', 'Distinguer zéro, un ou deux antécédents réels.', 'Isolez x² dans chaque équation. Vérifiez combien d’antécédents existent.', 'texte', { preferredColumns: 2, preferredCount: 6, supportsNumberRange: false }),
  t('fonctions-completer-tableau', 'fonctions', 'Compléter un tableau à partir d’une formule', 'Calculer f(x) pour plusieurs valeurs de x.', 'Appliquez la formule donnée. Écrivez chaque image dans la ligne f(x).', 'texte', { preferredColumns: 2, preferredCount: 6, supportsNumberRange: false }),
  t('fonctions-lire-courbe', 'fonctions', 'Lire des images et des antécédents sur un graphique', 'Se déplacer entre les deux axes et la courbe.', 'Utilisez les graduations du graphique pour répondre à chaque question.', 'texte', { preferredColumns: 2, preferredCount: 4, supportsNumberRange: false }),
  t('fonctions-tracer-droite', 'fonctions', 'Tracer le graphique d’une fonction', 'Tracer une droite ou une parabole.', 'Placez les points nécessaires et tracez le graphique.', 'texte', { preferredColumns: 2, preferredCount: 2, supportsNumberRange: false }),
  t('fonctions-coefficients-droite', 'fonctions', 'Retrouver la formule d’une droite', 'Lire l’ordonnée à l’origine et calculer la pente entre deux points.', 'Lisez les coordonnées des deux points marqués. Calculez a et lisez b, puis écrivez f(x) = ax + b.', 'texte', { preferredColumns: 2, preferredCount: 4, supportsNumberRange: false }),
  t('fonctions-comparer-tarifs', 'fonctions', 'Comparer deux tarifs', 'Trouver à quelle durée deux prix deviennent égaux.', 'Écrivez une formule pour chaque tarif, puis comparez-les.', 'texte', { preferredColumns: 1, preferredCount: 4, supportsNumberRange: false }),
  t('fonctions-type', 'fonctions', 'Reconnaître le type de fonction', 'Identifier une fonction constante, linéaire, affine ou une parabole.', 'Observez chaque support, puis justifiez votre choix.', 'texte', { preferredColumns: 2, preferredCount: 4, supportsNumberRange: false }),
  t('figures-patrons-cube', 'figures', 'Reconnaître un patron de cube', 'Décider si six carrés peuvent être pliés en cube sans recouvrement.', 'Indiquez si chaque figure peut être pliée pour former un cube.', 'geo', { preferredColumns: 2, preferredCount: 6, maxCount: 8 }),
  t('figures-tracer-droites', SHAPE_PROPERTIES_TOPIC, 'Tracer des droites à l’équerre', 'Construire une parallèle ou une perpendiculaire passant par un point donné.', 'Tracez chaque droite avec une règle et une équerre.', 'geo', { preferredColumns: 1, preferredCount: 2, maxCount: 2, supportsNumberRange: false }),
  t('figures-vues-solide', 'vues-solides', 'Associer les trois vues', 'Associer trois dessins aux vues de face, du côté droit et du dessus.', 'Regardez le solide. Suivez les deux flèches. Écrivez une lettre pour chaque vue.', 'geo', { preferredColumns: 1, preferredCount: 2, maxCount: 4, supportsNumberRange: false }),
  t(ASSEMBLE_SOLID_PLAN, 'vues-solides', 'Dessiner le solide', 'Construire les piles en lisant leurs hauteurs.', 'Lisez la hauteur de chaque pile sur le plan. Dessinez les piles sur le quadrillage. Suivez les couleurs du plan.', 'geo', { preferredColumns: 1, preferredCount: 1, maxCount: 4, supportsNumberRange: false }),
  t('figures-solide-depuis-vues', 'vues-solides', 'Retrouver le solide', 'Identifier un solide parmi trois modèles grâce à ses vues.', 'Comparez la place et la couleur des cubes. Cochez le solide qui correspond aux vues.', 'geo', { preferredColumns: 1, preferredCount: 2, maxCount: 4, supportsNumberRange: false }),
  t('figures-points-de-vue', 'figures', 'Associer une image à un point de vue', 'Reconnaître ce qu’on voit en regardant un lieu depuis différents côtés.', 'Sur le plan, les flèches indiquent dans quel sens on regarde.', 'geo', { preferredColumns: 1, preferredCount: 1, maxCount: 1, supportsNumberRange: false }),
  t(SIDE_VIEW, 'vues-solides', 'Choisir la vue de côté', 'Comparer quatre vues d’un plateau de cubes colorés.', 'Placez-vous au départ de la flèche. Regardez dans son sens. Cochez la bonne vue.', 'texte', { preferredColumns: 1, preferredCount: 4, maxCount: 8, supportsNumberRange: false }),
  t(TOP_VIEW, 'vues-solides', 'Choisir la vue de dessus', 'Retrouver les places et les couleurs des piles.', 'Imaginez que vous regardez le plateau d’en haut. Gardez le fond du plateau en haut du dessin. Cochez la bonne vue.', 'texte', { preferredColumns: 1, preferredCount: 4, maxCount: 8, supportsNumberRange: false }),
  t(CAMERA_VIEWS, 'vues-solides', 'Associer les vues aux flèches', 'Reconnaître les vues de face et depuis un coin d’un assemblage.', 'Regardez les flèches autour de l’assemblage. Sous chaque image, écrivez le numéro de la flèche qui donne cette vue.', 'texte', { preferredColumns: 1, preferredCount: 2, maxCount: 8, supportsNumberRange: false }),
  t(DRAW_SOLID_VIEWS, 'vues-solides', 'Dessiner les trois vues', 'Dessiner les vues de face, du côté droit et du dessus sur trois quadrillages.', 'Suivez les flèches. Dessinez les trois vues. Pour chaque cube visible, coloriez un carreau de la même couleur.', 'texte', { preferredColumns: 1, preferredCount: 2, maxCount: 4, supportsNumberRange: false }),
  t(CLASSIFY_ANGLES, SHAPE_PROPERTIES_TOPIC, 'Classer les angles', 'Reconnaître les angles aigus, droits, plats, obtus et rentrants.', 'Regardez l’ouverture de chaque angle. Cochez une seule case par ligne.', 'geo', { preferredColumns: 1, preferredCount: 8, maxCount: 8, supportsNumberRange: false }),
  t('figures-reproduire', 'transformations', 'Reproduire sur quadrillage', 'Recopier une figure en s’aidant du quadrillage.', 'Reproduisez le modèle en comptant les carreaux.', 'geo', { preferredColumns: 1, preferredCount: 1, maxCount: 2 }),
  t('figures-agrandir', 'transformations', 'Agrandir sur quadrillage', 'Reproduire une silhouette sur un quadrillage aux carreaux deux fois plus grands.', 'Reproduisez le modèle sur le grand quadrillage. Comptez le même nombre de carreaux.', 'geo', { preferredColumns: 1, preferredCount: 1, maxCount: 2 }),
  geometryWorkshopType(SUPERPOSITION_WORKSHOP, MEASUREMENT_TOPIC, 'Superposer les figures',
    'Reconnaître des figures de mêmes dimensions par déplacement ou retournement.', 2, 4),
  t(MEASUREMENT_RULER, MEASUREMENT_TOPIC, 'Lire les graduations', 'Lisez la longueur en mm, cm ou dm sur une règle de 10, 20 ou 30 cm.', 'Écrivez la longueur de chaque segment dans l’unité indiquée.', 'geo', {
    preferredColumns: 1, preferredCount: RULER_QUESTIONS_PER_SHEET, maxCount: RULER_QUESTIONS_PER_SHEET, supportsNumberRange: false,
  }),
  t('conversions-longueur', 'conversions', 'Longueurs', 'km, hm, dam, m, dm, cm, mm.', 'Convertissez.', 'ligne', { preferredColumns: 2 }),
  t('mesures-comparer-grandeurs', 'conversions', 'Comparer des mesures', 'Comparer des masses, des capacités ou des durées exprimées dans deux unités.', 'Comparez les mesures avec <, = ou >.', 'ligne', { preferredColumns: 2, preferredCount: 9, maxCount: 12, supportsNumberRange: false }),
  t('conversions-aire', 'conversions', 'Aires', 'km², hm², dam², m², dm², cm², mm².', 'Convertissez.', 'ligne', { preferredColumns: 2 }),
  t('conversions-volume', 'conversions', 'Volumes', 'km³, hm³, dam³, m³, dm³, cm³, mm³.', 'Convertissez.', 'ligne', { preferredColumns: 2 }),
  t('conversions-capacite', 'conversions', 'Capacités', 'L, dL, cL, mL.', 'Convertissez.', 'ligne', { preferredColumns: 2 }),
  t('conversions-masse', 'conversions', 'Masses', 't, kg, g, mg.', 'Convertissez.', 'ligne', { preferredColumns: 2 }),
  t('conversions-temps', 'conversions', 'Temps', 'h, min, s.', 'Convertissez.', 'ligne', { preferredColumns: 2 }),
  t('conversions-tableau-longueur', 'conversions', 'Tableau des longueurs', 'Placer les chiffres du kilomètre au millimètre.', 'Placez les chiffres dans le tableau, puis écrivez la mesure dans l’unité demandée.', 'texte', { preferredColumns: 1, preferredCount: 5, supportsNumberRange: false }),
  t('conversions-tableau-masse', 'conversions', 'Tableau des masses', 'Convertir entre tonnes, kilogrammes, grammes et milligrammes.', 'Placez les chiffres dans le tableau, puis écrivez la mesure dans l’unité demandée.', 'texte', { preferredColumns: 1, preferredCount: 5, supportsNumberRange: false }),
  t('conversions-tableau-capacite', 'conversions', 'Tableau des capacités', 'Convertir du kilolitre au millilitre.', 'Placez les chiffres dans le tableau, puis écrivez la mesure dans l’unité demandée.', 'texte', { preferredColumns: 1, preferredCount: 5, supportsNumberRange: false }),
  t('conversions-tableau-aire', 'conversions', 'Tableau des aires', 'Utiliser deux cases par unité d’aire.', 'Placez les chiffres dans le tableau, puis écrivez l’aire dans l’unité demandée.', 'texte', { preferredColumns: 1, preferredCount: 5, supportsNumberRange: false }),
  t('conversions-tableau-volume', 'conversions', 'Tableau des volumes', 'Utiliser trois cases par unité de volume.', 'Placez les chiffres dans le tableau, puis écrivez le volume dans l’unité demandée.', 'texte', { preferredColumns: 1, preferredCount: 5, supportsNumberRange: false }),
  t('conversions-carres-quadrilles', 'conversions', 'Convertir l’aire d’un rectangle', 'Utiliser les côtés indiqués pour calculer une aire dans une unité plus petite.', 'Convertissez les deux longueurs, puis calculez l’aire dans l’unité demandée.', 'texte', { preferredColumns: 2, preferredCount: 4, supportsNumberRange: false }),
  t('conversions-cubes', 'conversions', 'Convertir le volume d’un pavé droit', 'Calculer un volume à partir de trois dimensions.', 'Convertissez les trois longueurs, puis calculez le volume dans l’unité demandée.', 'texte', { preferredColumns: 2, preferredCount: 4, supportsNumberRange: false }),
  t('conversions-volume-capacite', 'conversions', 'Volumes et capacités', 'Convertir des m³, dm³ ou cm³ en litres et sous-multiples du litre, et inversement.', 'Convertissez.', 'ligne', { preferredColumns: 2, preferredCount: 8, supportsNumberRange: false }),
  t('conversions-frise-duree', 'conversions', 'Calculer une durée sur une frise', 'Calculer le temps écoulé entre deux horaires, parfois jusqu’au lendemain.', 'Lisez les horaires. Écrivez la durée en minutes, puis en heures et minutes.', 'texte', { preferredColumns: 2, preferredCount: 4, supportsNumberRange: false }),
  t('conversions-vitesse', 'conversions', 'Convertir une vitesse', 'Passer des mètres par seconde aux kilomètres par heure et inversement.', 'Convertissez les vitesses. Si nécessaire, arrondissez au millième.', 'texte', { preferredColumns: 2, preferredCount: 6, supportsNumberRange: false }),
  t('conversions-problemes', 'conversions', 'Résoudre des problèmes de conversion', 'Convertir les unités avant ou après un calcul dans une situation concrète.', 'Écrivez le calcul et la réponse dans l’unité demandée.', 'texte', { preferredColumns: 1, preferredCount: 3, supportsNumberRange: false }),

  t(PERIMETER_FIGURES, 'perimetres', 'Périmètre des figures', 'Calculez le périmètre de la forme choisie ou d’un mélange de figures.', 'Calculez le périmètre de chaque figure.', 'geo', { preferredColumns: 2 }),
  t(PERIMETER_CIRCLE, 'perimetres', 'Cercle', 'Périmètre = 2πr. Prenez π = 3,14.', 'Calculez le périmètre. Prenez π = 3,14.', 'geo', { figure: 'circle', preferredColumns: 2 }),
  t(PARK_PERIMETER, 'perimetres', 'Calculer les périmètres dans le parc', 'Calculez des longueurs de contour sur le plan d’un parc.',
    'Observez le contour indiqué sur le plan. Utilisez les mesures données et écrivez vos calculs.', 'geo',
    { preferredColumns: 1, preferredCount: 1, maxCount: 1, supportsNumberRange: false }),
  t(PERIMETER_MISSING, 'perimetres', 'Côté manquant', 'Retrouvez la longueur d’un côté à partir du périmètre.', 'Calculez la longueur de chaque côté demandé.', 'geo', { preferredColumns: 2 }),
  t(
    'perimetres-composees',
    'perimetres',
    'Figures composées',
    'Périmètre de figures assemblées (polygones, encoches, arcs). Traits égaux et côtés à déduire.',
    'Calculez le périmètre de chaque figure. Les mêmes marques indiquent des longueurs égales. Prenez π = 3,14 si besoin.',
    'geo',
    { preferredColumns: 2 },
  ),

  t('aires-carre', 'aires', 'Carré', 'Aire d’un carré.', 'Calculez l’aire.', 'geo', { figure: 'square', preferredColumns: 2 }),
  t('aires-rectangle', 'aires', 'Rectangle', 'Aire d’un rectangle.', 'Calculez l’aire.', 'geo', { figure: 'rectangle', preferredColumns: 2 }),
  t(RECTANGLE_MEASURES_TYPE, 'aires', 'Périmètre et aire du même rectangle', 'Distinguer le tour en cm et la surface en cm².', 'Calculez les deux mesures de chaque rectangle.', 'texte', { preferredColumns: 1, preferredCount: 2, maxCount: 2, supportsNumberRange: false }),
  t('aires-triangle', 'aires', 'Triangle', 'Aire = (b × h) / 2 (tous types).', 'Calculez l’aire.', 'geo', { figure: 'triangle', preferredColumns: 2 }),
  t('aires-parallelogramme', 'aires', 'Parallélogramme', 'Aire = b × h.', 'Calculez l’aire.', 'geo', { figure: 'parallelogram', preferredColumns: 2 }),
  t('aires-losange', 'aires', 'Losange', 'Aire = c × h.', 'Calculez l’aire.', 'geo', { figure: 'rhombus', preferredColumns: 2 }),
  t('aires-trapeze', 'aires', 'Trapèze', 'Aire = (B + b) × h / 2.', 'Calculez l’aire.', 'geo', { figure: 'trapezoid', preferredColumns: 2 }),
  t('aires-quadrilatere', 'aires', 'Quadrilatère', 'Aire des quadrilatères (sauf le disque). Hasard ou choix des formes.', 'Calculez l’aire.', 'geo', { preferredColumns: 2 }),
  t('aires-disque', 'aires', 'Disque', 'Aire = πr². Prenez π = 3,14.', 'Calculez l’aire. Prenez π = 3,14.', 'geo', { figure: 'circle', preferredColumns: 2 }),
  t('aires-carre-manquant', 'aires', 'Côté du carré', 'Retrouver le côté à partir de l’aire.', 'Calculez le côté.', 'geo', { figure: 'square', preferredColumns: 2 }),
  t('aires-rectangle-manquant', 'aires', 'Largeur du rectangle', 'Retrouver la largeur à partir de l’aire.', 'Calculez la largeur.', 'geo', { figure: 'rectangle', preferredColumns: 2 }),
  t('aires-triangle-manquant', 'aires', 'Hauteur du triangle', 'Retrouver la hauteur à partir de l’aire.', 'Calculez la hauteur.', 'geo', { figure: 'triangle', preferredColumns: 2 }),
  t('aires-parallelogramme-manquant', 'aires', 'Hauteur du parallélogramme', 'Retrouver la hauteur à partir de l’aire.', 'Calculez la hauteur.', 'geo', { figure: 'parallelogram', preferredColumns: 2 }),
  t('aires-losange-manquant', 'aires', 'Hauteur du losange', 'Retrouver la hauteur à partir de l’aire.', 'Calculez la hauteur.', 'geo', { figure: 'rhombus', preferredColumns: 2 }),
  t('aires-trapeze-manquant', 'aires', 'Hauteur du trapèze', 'Retrouver la hauteur à partir de l’aire.', 'Calculez la hauteur.', 'geo', { figure: 'trapezoid', preferredColumns: 2 }),
  t('aires-quadrilatere-manquant', 'aires', 'Côté de quadrilatère', 'Retrouver une mesure d’un quadrilatère à partir de l’aire.', 'Calculez la mesure demandée.', 'geo', { preferredColumns: 2 }),
  t('aires-disque-manquant', 'aires', 'Rayon du disque', 'Retrouver le rayon à partir de l’aire.', 'Calculez le rayon. Prenez π = 3,14.', 'geo', { figure: 'circle', preferredColumns: 2 }),
  t('aires-melange', 'aires', 'Mélanger', 'Toutes les formes, au hasard : aire ou mesure manquante.', 'Calculez l’aire ou la mesure demandée.', 'geo', { preferredColumns: 2 }),
  t('aires-composees-quadrillage', 'aires', 'Aire d’une figure composée', 'Trouver une aire en découpant ou en complétant une figure.', 'Écrivez le calcul de l’aire de chaque figure.', 'geo', { preferredColumns: 2, preferredCount: 4, maxCount: 4, supportsNumberRange: false }),
  t('aires-perimetres-comparer', 'aires', 'Comparer les aires et les périmètres', 'Comparer des figures de même aire ou de même périmètre.', 'Comparez l’aire et le périmètre des figures.', 'geo', { preferredColumns: 2, preferredCount: 2, maxCount: 2, supportsNumberRange: false }),

  ...geometryStoryTypes,
  t('volumes-cube', 'volumes', 'Cube', 'Volume d’un cube.', 'Calculez le volume.', 'geo', { figure: 'cube', preferredColumns: 2 }),
  t('volumes-pave', 'volumes', 'Pavé droit', 'Volume L × l × h.', 'Calculez le volume.', 'geo', { figure: 'cuboid', preferredColumns: 2 }),
  t('volumes-quadrilatere', 'volumes', 'Cube ou pavé droit', 'Calculer le volume d’un cube ou d’un pavé droit.', 'Calculez le volume.', 'geo', { preferredColumns: 2 }),
  t('volumes-cylindre', 'volumes', 'Cylindre', 'Volume = πr²h. Prenez π = 3,14.', 'Calculez le volume. Prenez π = 3,14.', 'geo', { figure: 'cylinder', preferredColumns: 2 }),
  t('volumes-cone', 'volumes', 'Cône', 'Volume = πr²h / 3. Prenez π = 3,14.', 'Calculez le volume. Prenez π = 3,14.', 'geo', { figure: 'cone', preferredColumns: 2 }),
  t('volumes-sphere', 'volumes', 'Boule', 'Volume = 4πr³ / 3. Prenez π = 3,14.', 'Calculez le volume. Prenez π = 3,14.', 'geo', { figure: 'sphere', preferredColumns: 2 }),
  t('volumes-cube-manquant', 'volumes', 'Arête du cube', 'Retrouver l’arête à partir du volume.', 'Calculez l’arête.', 'geo', { figure: 'cube', preferredColumns: 2 }),
  t('volumes-pave-manquant', 'volumes', 'Hauteur du pavé', 'Retrouver la hauteur à partir du volume.', 'Calculez la hauteur.', 'geo', { figure: 'cuboid', preferredColumns: 2 }),
  t('volumes-quadrilatere-manquant', 'volumes', 'Dimension du cube ou du pavé', 'Retrouver une arête du cube ou la hauteur du pavé droit.', 'Calculez la mesure demandée.', 'geo', { preferredColumns: 2 }),
  t('volumes-cylindre-manquant', 'volumes', 'Hauteur du cylindre', 'Retrouver la hauteur à partir du volume.', 'Calculez la hauteur. Prenez π = 3,14.', 'geo', { figure: 'cylinder', preferredColumns: 2 }),
  t('volumes-cone-manquant', 'volumes', 'Hauteur du cône', 'Retrouver la hauteur à partir du volume.', 'Calculez la hauteur. Prenez π = 3,14.', 'geo', { figure: 'cone', preferredColumns: 2 }),
  t('volumes-melange', 'volumes', 'Mélanger', 'Tous les solides, au hasard.', 'Calculez le volume ou la mesure demandée.', 'geo', { preferredColumns: 2 }),

  t('reperage-lire', 'reperage', 'Sur le quadrillage', 'Lire les codes des cases ou placer les formes indiquées.',
    'Écrivez le code de la case de chaque forme.', 'geo', { preferredColumns: 1, preferredCount: DEFAULT_CASE_BOARD_SHAPES, maxCount: CASE_BOARD_SHAPES }),
  t('reperage-cadrans-lire', 'reperage', 'Lire les 4 cadrans', 'Lire les coordonnées de points dans le plan (axes et cadrans).', 'Écrivez les coordonnées de chaque point.', 'geo', { preferredColumns: 1 }),
  t('reperage-cadrans-placer', 'reperage', 'Placer dans les 4 cadrans', 'Placer des points sur un repère vide à partir des coordonnées.', 'Placez chaque point à l’emplacement indiqué.', 'geo', { preferredColumns: 1 }),
  t('reperage-cadrans-libre', 'reperage', 'Composer les points', 'Trouvez l’origine du repère à partir des points donnés, puis lisez les coordonnées des autres points.', COMPOSER_INSTRUCTION, 'geo', { preferredColumns: 1 }),
  t(
    'reperage-droites',
    'reperage',
    'Lire les droites',
    'Lire intersections, intercepts et positions de droites colorées sur un repère.',
    'Observez les droites du repère. Répondez aux questions.',
    'geo',
    { preferredColumns: 1 },
  ),
  t(
    'reperage-construire',
    'reperage',
    'Construire sur le repère',
    'Grille vide avec deux points donnés : tracer droites, parallèles, figures et symétries.',
    'Placez les points demandés. Tracez les droites et les figures.',
    'geo',
    { preferredColumns: 1 },
  ),

  t(
    AXIAL_SYMMETRY_ON_AXES,
    'transformations',
    'Symétrie axiale',
    'Construire le symétrique d’une figure donnée ou de points à placer par rapport à Ox ou Oy.',
    'La figure fermée est donnée. Construisez son image par la symétrie axiale demandée.',
    'geo',
    { preferredColumns: 1 },
  ),
  t(
    CENTRAL_SYMMETRY_ON_AXES,
    'transformations',
    'Symétrie centrale sur des axes',
    'Construire le symétrique d’une figure donnée ou de points à placer par rapport à Ω.',
    'La figure fermée est donnée. Construisez son image par la symétrie centrale de centre Ω.',
    'geo',
    { preferredColumns: 1 },
  ),
  geometryWorkshopType(SYMMETRY_WORKSHOP, 'transformations', 'Axes de symétrie', 'Repérer les figures symétriques ou tracer leurs axes sur un quadrillage.', SYMMETRY_QUESTIONS_PER_SHEET, 2 * SYMMETRY_QUESTIONS_PER_SHEET),
  t(REFLECTION_GRID_EXERCISE, 'transformations', 'Reproduit par symétrie', 'Tracer le reflet d’une silhouette sur un quadrillage.', 'Dessinez le reflet de la silhouette de l’autre côté de l’axe.', 'geo', { preferredColumns: 1, preferredCount: REFLECTION_QUESTIONS_PER_SHEET, maxCount: REFLECTION_QUESTIONS_PER_SHEET }),
  t('transformations-translation', 'transformations', 'Reproduit par translation', 'Déplacer chaque sommet d’une figure selon le même déplacement.', 'Construisez l’image de la figure en suivant le déplacement indiqué.', 'geo', { preferredColumns: 1, preferredCount: 1, maxCount: 2 }),
  t('transformations-quart-tour', 'transformations', 'Reproduire par rotation', 'Tourner une silhouette de 90° sur un quadrillage.', 'Suivez le sens indiqué pour reproduire la figure après un quart de tour.', 'geo', { preferredColumns: 1, preferredCount: 1, maxCount: 2 }),
  t('transformations-demi-tour-quadrillage', 'transformations', 'Reproduit par symétrie centrale', 'Construire le symétrique d’un modèle par rapport à un point.', 'Faites tourner la figure d’un demi-tour autour du point O.', 'geo', { preferredColumns: 1, preferredCount: 1, maxCount: 2, supportsNumberRange: false }),
  t(REAL_MAP_TYPE, 'reperage', 'Lire un plan ou une carte', 'Repérer des lieux et tracer un trajet sur un plan quadrillé.', REAL_MAP_INSTRUCTION, 'texte', { preferredColumns: 1, preferredCount: 1, maxCount: 1, supportsNumberRange: false }),
  t(TOWN_MAP, 'reperage', 'Plan de la vallée', 'Trouvez les lieux, utilisez les points cardinaux et comparez les trajets sur un plan illustré.', 'Observez le plan et répondez aux questions.', 'geo', { preferredColumns: 1, preferredCount: 1, maxCount: 1, supportsNumberRange: false }),
  geometryWorkshopType(GRID_TRAILS, 'reperage', 'Parcours avec des flèches', 'Suivre un trajet sur un quadrillage ou retrouver le départ sur un damier.', 1, 12),
  geometryWorkshopType(SNACK_TABLE, 'reperage', 'Le goûter', 'Retrouver les prénoms autour de la table à l’aide des indices.', 1, 1),
  ...reperagePracticeTypes.filter(({ id }) => id !== reperageExercises.positiveAxes && id !== reperageExercises.alignment),
  t(geometryPractice.coordinates, 'reperage', 'Lire et placer dans un repère', 'Retrouver les coordonnées de points dans un cadran.',
    QUADRANT_INSTRUCTION, 'geo', { preferredColumns: 1, preferredCount: QUADRANT_DEFAULT_POINTS, maxCount: QUADRANT_MAX_POINTS, supportsNumberRange: false }),
  t('reperage-grille-oblique', 'reperage', 'Se repérer sur un quadrillage en biais', 'Suivre les colonnes en biais pour retrouver les cases.', GRID_COORDINATE_INSTRUCTION, 'texte', { preferredColumns: 1, preferredCount: 1, maxCount: 1, supportsNumberRange: false }),
  t('reperage-grille-circulaire', 'reperage', 'Se repérer sur des cercles', 'Lire et placer des symboles au croisement d’une ligne et d’un cercle.', GRID_COORDINATE_INSTRUCTION, 'texte', { preferredColumns: 1, preferredCount: 1, maxCount: 1, supportsNumberRange: false }),
  t(MIXED_PROPERTIES, SHAPE_PROPERTIES_TOPIC, 'Compléter les propriétés · formes mixtes',
    'Choisissez une forme par question ou laissez le générateur mélanger les figures planes et les solides.',
    'Complétez les propriétés de chaque forme dessinée.', 'geo',
    { preferredColumns: 1, preferredCount: 3, maxCount: shapeStudies.length, supportsNumberRange: false }),
  t(SHAPE_PROPERTIES_REVIEW, SHAPE_PROPERTIES_TOPIC, 'Deviner la forme', 'Identifier une forme à partir de ses propriétés.',
    'Lisez les indices. Écrivez le nom le plus précis de la forme.', 'texte',
    { preferredColumns: 1, preferredCount: 6, maxCount: 12, supportsNumberRange: false }),
  ...Object.entries(mathTheoryLessons)
    .filter(([topic]) => topic !== 'addition' && topic !== 'soustraction' && topic !== 'problemes' && topic !== COMPARISON_TOPIC)
    .map(([topic, lesson]) => theoryType(`${MATH_THEORY_PREFIX}${topic}`, topic, lesson.title)),
  ...Object.values(mathTheoryUnitsByTopic).flat().map(({ id, topic, label }) =>
    theoryType(id, topic, label),
  ),
  t(LEGACY_ALGEBRA_GLOSSARY, legacyAlgebraGlossaryTopic.id, 'Mots du glossaire', 'Définitions et schémas des termes d’algèbre (opérations, nombres…).', 'Lisez chaque mot, sa définition et son éventuel schéma.', 'texte', { preferredColumns: 2, maxCount: ALGEBRA_GLOSSARY.length }),
  t(LEGACY_GEOMETRY_GLOSSARY, legacyGeometryGlossaryTopic.id, 'Mots du glossaire', 'Définitions et schémas des termes de géométrie (droite, segment, angle…).', 'Lisez chaque mot, sa définition et son éventuel schéma.', 'texte', { preferredColumns: 2, maxCount: GEOMETRY_GLOSSARY.length }),

  // —— Alphabétisation (ex-Lecture) ——
  ...ALPHABETISATION_EXERCISE_TYPES,

  // —— Gattegno (grammaire en couleur) ——
  t('phrase-tableau-categories', 'phrase-tableaux', 'Tableau des catégories', 'Tableau Gattegno avec les noms de catégories.', 'Repérez les catégories de la grammaire en couleur.', 'texte', { preferredColumns: 1 }),
  t('phrase-tableau-mots', 'phrase-tableaux', 'Tableau des mots', 'Tableau Gattegno avec des exemples de mots.', 'Repérez les mots selon leur catégorie.', 'texte', { preferredColumns: 1 }),
  t('phrase-tableau-vide', 'phrase-tableaux', 'Tableau vide', 'Structure vide du tableau Gattegno.', 'Observez la structure du tableau.', 'texte', { preferredColumns: 1 }),

  // —— Grilles de cartes (types partagés ; le thème porte le lexique) ——
  t(
    'jeux-vocabulaire',
    JEUX_LIBRE_TOPIC,
    'Vocabulaire',
    '9 cartes image / mot (grille 3×3), recto-verso.',
    '',
    'texte',
    { preferredColumns: 1 },
  ),
  t(
    'jeux-devinettes',
    JEUX_LIBRE_TOPIC,
    'Devinettes',
    '9 cartes : mot + image au recto, une phrase-indice au verso.',
    '',
    'texte',
    { preferredColumns: 1 },
  ),
  t(
    'jeux-memory',
    JEUX_LIBRE_TOPIC,
    'Mémory',
    '4 paires image / mot (grille 3×3) ; verso série.',
    '',
    'texte',
    { preferredColumns: 1 },
  ),
  t(
    'jeux-loto',
    JEUX_LIBRE_TOPIC,
    'Loto',
    '15 grilles 3×3, verso thème, lot animateur 27 mots (image à gauche, mot à droite).',
    '',
    'texte',
    { preferredColumns: 1 },
  ),
  t(
    'jeux-intrus',
    JEUX_LIBRE_TOPIC,
    'Intrus',
    'Mots du thème · 9 cartes (4 + 1 intrus) ; verso série.',
    '',
    'texte',
    { preferredColumns: 1 },
  ),
  t(
    'jeux-dominos',
    JEUX_LIBRE_TOPIC,
    'Dominos',
    '16 dominos image / mot (grille 2×8) ; verso série.',
    '',
    'texte',
    { preferredColumns: 1 },
  ),

  // —— Calligraphie (types partagés ; le thème porte le lexique) ——
  t(
    'calli-mots',
    CALLI_LIBRE_TOPIC,
    'Mots',
    'Mots (ou phrases saisies) sur une bande 4 lignes — même hauteur qu’une bande phrases ; Générer tire des mots.',
    'Recopiez chaque ligne en écriture cursive sur la même bande.',
    'texte',
    { preferredColumns: 1 },
  ),
  t(
    'calli-phrases',
    CALLI_LIBRE_TOPIC,
    'Juste phrases',
    'Phrase modèle sur 4 lignes, puis bande vide pour recopier (4 / 5 / 6 blocs selon la taille).',
    'Recopiez chaque phrase en écriture cursive.',
    'texte',
    { preferredColumns: 1 },
  ),
  // Alias historiques (anciennes fiches / URLs).
  t(
    'calli-6-lignes',
    CALLI_LIBRE_TOPIC,
    'Mots',
    'Mots (ou phrases saisies) sur une bande 4 lignes — même hauteur qu’une bande phrases ; Générer tire des mots.',
    'Recopiez chaque ligne en écriture cursive sur la même bande.',
    'texte',
    { preferredColumns: 1 },
  ),
  t(
    'calli-4-lignes',
    CALLI_LIBRE_TOPIC,
    'Juste phrases',
    'Phrase modèle sur 4 lignes, puis bande vide pour recopier (4 / 5 / 6 blocs selon la taille).',
    'Recopiez chaque phrase en écriture cursive.',
    'texte',
    { preferredColumns: 1 },
  ),
  ...TCF_EXERCISE_TYPES,
  ...TPF_PLACEMENT_TYPES,
  ...fleTypes,
  ...GRAMMAIRE_EXERCISE_TYPES,
  ...VOCABULAIRE_EXERCISE_TYPES,
  ALICIA_VOCA_TYPE,
  ...SOCIETE_EXERCISE_TYPES,
  ...SCHOOL_EXERCISE_TYPES,
  ...SANTE_EXERCISE_TYPES,
  ...ACM_EXERCISE_TYPES,
  ...LOGIQUE_EXERCISE_TYPES,
  ...logistiqueTypes,
  ...LOGISTIQUE_PQ_EXERCISE_TYPES,
  ...TCM_CSC_EXERCISE_TYPES,
  ...TCM_CFR_EXERCISE_TYPES,
]

for (const { id: topic, domain } of [...algebraTopics, ...geometryTopics, legacyTimeMeasurementTopic]) {
  const id = MATH_TOPIC_GLOSSARY_PREFIX + topic
  const bank = mathGlossaryBank(id)
  if (!bank) continue
  if (topic === 'figures') {
    const vocabularyCount = mathGlossaryBank(FORMES_VOCABULARY)!.length
    exerciseTypes.push(t(FORMES_VOCABULARY, topic, 'Vocabulaire des formes', 'Les formes planes et leurs noms sur une page.',
      '', 'texte', { preferredColumns: 1, preferredCount: vocabularyCount, maxCount: vocabularyCount, supportsNumberRange: false }))
  }
  const description = domain === 'algèbre' ? 'Notions du thème avec des définitions et des exemples.'
    : 'Notions du thème avec des définitions et des illustrations.'
  exerciseTypes.push(t(id, topic, 'Glossaire', description,
    '', 'texte', { preferredColumns: 1, preferredCount: bank.length, maxCount: bank.length, supportsNumberRange: false }))
  if (domain === 'géométrie') {
    archivedMathPractices.push(t(mathGlossaryCompletionType(topic), topic, 'Compléter le glossaire', 'Retrouver les termes du thème à partir de leurs définitions.',
      'Lisez chaque définition. Écrivez le mot qui convient.', 'texte',
      { preferredColumns: 1, preferredCount: Math.min(8, bank.length), maxCount: bank.length, supportsNumberRange: false }))
  }
}

/** Soutien FR, pour chaque lettre et son de la progression. */
for (const def of allSoutienBankDefs()) {
  for (const kind of SOUTIEN_KINDS) {
    exerciseTypes.push(
      t(
        `soutien-${def.sound.bankId}-${kind.id}`,
        def.themeId,
        kind.label,
        kind.description.replace('le son', `le son ${def.sound.phoneme}`),
        kind.instruction,
        'texte',
        { preferredColumns: kind.preferredColumns, ...(kind.id === 'mots' && { preferredCount: 12 }), ...(kind.id === 'memo-son' && {
          preferredCount: 1, maxCount: 1, supportsNumberRange: false,
        }) },
      ),
    )
  }
}

for (const theme of PHRASE_THEME_DEFS) {
  exerciseTypes.push(
    t(
      `${theme.topic}-svc`,
      theme.topic,
      'S-V-C : sujet, verbe et complément',
      'Repérer le sujet et le verbe dans une phrase.',
      'Entourez le sujet et soulignez le verbe.',
      'texte',
    ),
    t(
      `${theme.topic}-colorier`,
      theme.topic,
      'Colorier les pastilles',
      'Phrase avec pastilles à colorier selon la catégorie Gattegno.',
      'Coloriez chaque mot selon sa catégorie.',
      'texte',
      { preferredColumns: 1 },
    ),
    t(
      `${theme.topic}-ordre`,
      theme.topic,
      'Remettre dans l’ordre',
      'Mots colorés à remettre dans l’ordre pour former la phrase.',
      'Mettez dans l’ordre les mots. Pensez à la majuscule et au point.',
      'texte',
      { preferredColumns: 1 },
    ),
    t(
      `${theme.topic}-construire`,
      theme.topic,
      'Écrire selon les pastilles',
      'Verbe donné + séquence de pastilles logique pour écrire une phrase.',
      'Écrivez les phrases selon la couleur du mot.',
      'texte',
      { preferredColumns: 1 },
    ),
    t(
      `${theme.topic}-images`,
      theme.topic,
      'Écrire une phrase en images',
      'Images de pronoms, d’actions et de vocabulaire pour créer des phrases en contexte.',
      'Écrivez une phrase à partir des images. Ajoutez les mots nécessaires.',
      'texte',
      { preferredColumns: 1 },
    ),
    t(
      `${theme.topic}-ecrire`,
      theme.topic,
      'Production écrite',
      'Consigne de production avec lignes pour écrire des phrases.',
      'Écrivez des phrases.',
      'texte',
      { preferredColumns: 1 },
    ),
  )
}

export const exerciseTypeById = Object.fromEntries(
  [...exerciseTypes, ...archivedMathPractices].map((type) => [type.id, type]),
) as Record<string, ExerciseType>

const JEUX_CARD_TYPE_IDS = [
  'jeux-vocabulaire',
  'jeux-devinettes',
  'jeux-memory',
  'jeux-loto',
  'jeux-intrus',
  'jeux-dominos',
] as const

const hiddenFigureTypes = new Set([SHAPE_ASSEMBLY, 'figures-patrons-cube', 'figures-points-de-vue'])

export function typesForTopic(topic: string, track?: FrenchTrack): ExerciseType[] {
  if (topic.startsWith('calli-')) {
    const mots = exerciseTypeById['calli-mots']
    const phrases = exerciseTypeById['calli-phrases']
    if (mots && phrases) {
      return [
        { ...mots, topic },
        { ...phrases, topic },
      ]
    }
  }
  if (isJeuxTopicId(topic)) {
    return JEUX_CARD_TYPE_IDS.map((id) => exerciseTypeById[id])
      .filter((type): type is ExerciseType => Boolean(type))
      .map((type) => ({ ...type, topic }))
  }
  const choices = exerciseTypes.filter((type) => type.topic === topic && (track == null || type.track === track) &&
    (topic !== 'figures' || !hiddenFigureTypes.has(type.id)))
  const health = healthActivities(topic)
  if (health.length && topic === 'fle-b1-communication') return [...choices, ...health.map(row => row.type)]
  if (health.length) {
    // Les quatre compétences de synthèse terminent toujours la leçon.
    return [...choices.slice(0, -4), ...health.map(row => row.type), ...choices.slice(-4)]
  }
  const units = track == null && Object.hasOwn(mathTheoryUnitsByTopic, topic) ? mathTheoryUnitsByTopic[topic] : undefined
  if (!units) return choices

  const ordered = units.flatMap(({ id, exercises }) => [id, ...exercises].map((typeId) => exerciseTypeById[typeId]!))
  const orderedIds = new Set(ordered.map(({ id }) => id))
  // La théorie intégrale conserve son identifiant pour les fiches enregistrées.
  const topicChoices = [...ordered, ...choices.filter(({ id }) => id !== `${MATH_THEORY_PREFIX}${topic}` && !orderedIds.has(id))]
  if (geometryTopics.some(({ id }) => id === topic)) {
    const review = (id: string) => id !== FORMES_VOCABULARY && isMathTopicGlossary(id)
    return [...topicChoices.filter(({ id }) => !review(id)), ...topicChoices.filter(({ id }) => review(id))]
  }
  if (topic === 'problemes') {
    const hidden = new Set([READ_PROBLEM, UNDERSTAND_PROBLEM, COMPLEX_PROBLEMS, mentalTypes.move, 'problemes-donnees-utiles',
      'problemes-mots-pour-calculer', 'problemes-mots-pour-le-dire'])
    const others = topicChoices.filter(({ id }) => !id.startsWith(MATH_THEORY_PREFIX) && !isGroupedProblemSource(id) && !hidden.has(id))
    return [exerciseTypeById[READ_PROBLEM]!, exerciseTypeById[UNDERSTAND_PROBLEM]!,
      ...Object.keys(groupedProblemFamilies).map(id => exerciseTypeById[id]!), exerciseTypeById[COMPLEX_PROBLEMS]!,
      ...others.filter(({ id }) => !Object.hasOwn(groupedProblemFamilies, id))]
  }
  return topicChoices
}

export function isQuadExercise(typeId: string): boolean {
  return typeId.includes('-quadrilatere')
}

export function isDraftPadExercise(typeId: string): boolean {
  return (
    (typeId.includes('problemes') && !isProblemStudyType(typeId)) ||
    logistiqueType(typeId)?.kind === 'maths' ||
    typeId.startsWith('equations-') ||
    typeId.startsWith('perimetres-') ||
    (typeId.startsWith('aires-') && !isAreaExercise(typeId) &&
      typeId !== 'aires-composees-quadrillage' && typeId !== 'aires-perimetres-comparer' && typeId !== RECTANGLE_MEASURES_TYPE) ||
    typeId.startsWith('volumes-') ||
    // TPM : géométrie périmètre/aire, priorité, réduction, évaluation, équations.
    // Pas de grille pour ops décimales / puissances / relatifs / fractions (ex. 26, 27, 29, 30).
    typeId.includes('peri-aire') ||
    typeId === 'tpm-expressions-reduire' ||
    typeId === 'tpm-expressions-evaluer' ||
    typeId === 'tpm-equations' ||
    typeId === 'expressions-substituer' ||
    typeId === 'tpm-priorite-ops' ||
    typeId === 'tcm-cfr-ex14' ||
    typeId === 'tcm-cfr-ex15' ||
    typeId === 'tcm-cfr-ex22' ||
    typeId === 'tcm-cfr-ex23' ||
    typeId === 'tcm-cfr-ex24' ||
    typeId === 'tcm-cfr-ex25' ||
    typeId === 'tcm-cfr-ex26'
    || /^tcm-csc-ex(?:22|23|24)$/.test(typeId)
  )
}

export function firstTypeFor(domain: Domain, topic?: string, track?: FrenchTrack): ExerciseType {
  const firstTopic = topicsForDomain(domain)[0]!.id
  const selectedTopic = topic ?? firstTopic
  if (isFleDomain(domain)) {
    return typesForTopic(selectedTopic).find(type => fleTypeAtLevel(domain, type.id)) ?? typesForTopic(firstTopic)[0]!
  }
  if (domain === LOGISTIQUE_EVALUATION_DOMAIN) {
    return logistiqueTypes.find((type) => type.topic === selectedTopic && !isLogistiqueReferenceType(type.id) && logistiqueEligibleCount(type.id) > 0)
      ?? logistiqueTypes.find((type) => type.diploma === 'AFP' && type.kind === 'maths')!
  }
  if (isLogistiqueDomain(domain)) {
    const types = logistiqueTypes.filter((type) => type.domain === domain && type.topic === selectedTopic)
    return types.find((type) => logistiqueEligibleCount(type.id) > 0)
      ?? types[0] ?? logistiqueTypes.find((type) => type.domain === domain)!
  }
  const list = typesForTopic(selectedTopic, track).filter(type => domain === 'tcf-csc' || type.id !== TCF_REGLEMENT_TYPE)
  const tpfType = domain === 'tpf' ? list.find((type) => tpfPlacementTask(type.id)) : undefined
  return tpfType ?? list[0] ?? typesForTopic(selectedTopic)[0] ?? typesForTopic(firstTopic)[0]!
}

export function defaultPage(domain: Domain = 'algèbre'): PageConfigLike {
  const type = firstTypeFor(domain)
  const count =
    type.id === FORMES_VOCABULARY ? type.preferredCount! :
    domain === 'jeux' ||
    domain === 'calligraphie' ||
    domain === 'alicia' ||
    isTpfFamilyDomain(domain) ||
    isFleDomain(domain) || domain === 'grammaire' ||
    isLogistiqueDomain(domain) ||
    domain === 'vocabulaire' ||
    domain === 'société' ||
    domain === 'vie-scolaire' ||
    domain === 'santé' ||
    domain === 'acm' ||
    domain === 'tcm-csc' ||
    domain === 'tcm-cfr'
      ? 1
      : domain === 'logique'
        ? 6
        : domain === 'alphabetisation' || domain === 'soutien-fr' || domain === 'gattegno'
          ? 6
          : isDraftPadExercise(type.id)
              ? 2
              : 8
  const gameEntries = domain === 'jeux' ? defaultEntriesFor(type.id) : undefined
  const calliText = domain === 'calligraphie' ? defaultCalliText(type.id) : undefined
  return {
    domain,
    topic: type.topic,
    exerciseType: type.id,
    difficulty: isTpfFamilyDomain(domain)
      ? tcfDifficultyFromNiveau(tpfNiveauxForDomain(domain)[0]!)
      : domain === 'algèbre' || domain === 'géométrie' ? 'facile' : 'moyen',
    count: domain === LOGISTIQUE_PQ_DOMAIN ? (type.preferredCount ?? 1) : count,
    columns: type.preferredColumns ?? 2,
    track: type.track,
    problemDraftGrids: isDraftPadExercise(type.id)
      ? Array.from({ length: count }, () => true)
      : undefined,
    oralAnswerModes: type.id.includes('-com-orale')
      ? Array.from({ length: count }, () => 'qcm' as const)
      : undefined,
    gameEntries,
    gameText: gameEntries ? entriesToText(type.id, gameEntries) : undefined,
    calliText,
    calliFont: domain === 'calligraphie' ? DEFAULT_CALLI_FONT : undefined,
    calliSize: domain === 'calligraphie' ? DEFAULT_CALLI_SIZE : undefined,
  }
}

type PageConfigLike = {
  domain: Domain
  topic: string
  exerciseType: string
  difficulty: Difficulty
  count: number
  columns: number
  track?: FrenchTrack
  problemDraftGrids?: boolean[]
  oralAnswerModes?: Array<'qcm' | 'text' | 'images'>
  gameEntries?: Array<{
    text: string
    imageSrc?: string
    clues?: string[]
    category?: string
    isIntrus?: boolean
    isTrue?: boolean
  }>
  gameText?: string
  calliText?: string
  calliFont?: string
  calliSize?: string
}
