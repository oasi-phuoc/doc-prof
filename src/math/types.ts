import type { FleDomain } from '@/fle/domains'
import type { GrammarCoStatement } from '@/grammaire/exercises/co-true-false'
import type { GrammarTheoryBlock } from '@/francais/grammar-theory'

export type Domain =
  | 'alicia'
  | 'français'
  | 'algèbre'
  | 'géométrie'
  | 'alphabetisation'
  | 'soutien-fr'
  | 'gattegno'
  | 'jeux'
  | 'calligraphie'
  | FleDomain
  | 'grammaire'
  | 'vocabulaire'
  | 'société'
  | 'vie-scolaire'
  | 'santé'
  | 'acm'
  | 'logique'
  | 'logistique-afp'
  | 'logistique-cfc'
  | 'logistique-eva'
  | 'logistique-pq'
  | 'tpm'
  | 'tcm-csc'
  | 'tcm-cfr'
  | 'tpf'
  | 'tcf-csc'
  | 'tcf-cfr'
  | 'tcf-b1'

export type MathTheoryStepNumbering = 'circle' | 'plain'

/** Catégories grammaire en couleur (Gattegno). */
export type PhraseCategory =
  | 'pronom'
  | 'verbe'
  | 'nom'
  | 'determinant'
  | 'adjectif'
  | 'adverbe'
  | 'preposition'
  | 'conjonction'
  | 'negation'
  | 'interjection'

export type PhraseToken = {
  text: string
  category: PhraseCategory
  /** Passive compound verb; both parts keep the verb colour. */
  verbPart?: 'auxiliary' | 'participle'
  /** Written link of an inverted subject; the pronoun remains a separate word. */
  joinBefore?: '-' | '-t-'
  /** Explicit roles retained when a reviewed question moves words. */
  syntaxRole?: import('@/francais/phrase-forms').PhraseSyntaxRole
}
export type PhraseImageClue = {category:PhraseCategory;label:string;imageSrc?:string}

export type PreviewMode = 'student' | 'answers'
export type ProblemTextLevel = 'a1' | 'a2'
export type ProblemTextPreference = ProblemTextLevel | 'falc'

export type Difficulty = 'facile' | 'moyen' | 'avance'
export type Figure =
  | 'rectangle'
  | 'square'
  | 'triangle'
  | 'cube'
  | 'circle'
  | 'parallelogram'
  | 'trapezoid'
  | 'rhombus'
  | 'cuboid'
  | 'cylinder'
  | 'cone'
  | 'sphere'
  | 'oval'
  | 'pentagon'
  | 'hexagon'
  | 'polygon'
  | 'dart'
  | 'kite'

export type Layout =
  | 'comparison-activity'
  | 'counting-activity'
  | 'picture-math'
  | 'measurement-picture'
  | 'acm'
  | 'grammar'
  | 'inline'
  | 'column'
  | 'column-empty'
  | 'division-column'
  | 'op-table'
  | 'decompose'
  | 'text'
  | 'compare'
  | 'sequence'
  | 'select'
  | 'place-value'
  | 'geo'
  | 'coord'
  | 'audio-dictation'
  | 'csc-task'
  | 'symmetry-grid'
  | 'segment-measure'
  | 'metro-map'
  | 'algebra'
  | 'equation'
  | 'encadrement'
  | 'order'
  | 'letter-grid'
  | 'syllable-table'
  | 'phrase-svc'
  | 'phrase-color'
  | 'phrase-order'
  | 'phrase-build'
  | 'phrase-images'
  | 'phrase-write'
  | 'gattegno-chart'
  | 'vocab-table'
  | 'vocab-match'
  | 'sante-practice'
  | 'vocab-write'
  | 'syllable-complete'
  | 'listen-check'
  | 'syllable-sound'
  | 'syllable-pronounce'
  | 'mark-letter'
  | 'phrase-scramble'
  | 'determinant-fill'
  | 'dictee-grid'
  | 'count-sound'
  | 'read-phrases'
  | 'audio-match'
  | 'audio-order'
  | 'word-search'
  | 'theory'
  | 'glossary'
  | 'card-grid'
  | 'calligraphy'
  | 'count-icons'
  | 'fraction-shape'
  | 'tcf'
  | 'logique'
  | 'societe-support'

/** Icône à compter (SVG N&B plein) — 16 styles TPM ex. 1. */
export type CountIconKind =
  | 'notes'
  | 'club'
  | 'diamond'
  | 'heart'
  | 'spade'
  | 'bolt'
  | 'star'
  | 'moon'
  | 'leaf'
  | 'flower'
  | 'note'
  | 'sun'
  | 'circle'
  | 'triangle'
  | 'cross'
  | 'arrow'

export type CountIconToken = {
  kind: CountIconKind
  /** Position en % dans le cadre (0–100) — centre de cellule grille 10×8. */
  x: number
  y: number
  /** Taille en % du cadre : 33 %–100 % de la largeur d’une cellule (max 10). */
  size: number
  /** Rotation en degrés. */
  rot: number
}

export type CountIconScene = {
  /** Libellé pluriel sous le cadre (ex. « notes »). */
  label: string
  targetKind: CountIconKind
  targetCount: number
  /** Deux styles distracteurs (à ne pas compter). */
  distractorA?: CountIconKind
  distractorB?: CountIconKind
  distractorACount?: number
  distractorBCount?: number
  tokens: CountIconToken[]
}

export type RectangleGrid = {
  width: number
  height: number
  cut?: { width: number; height: number }
}

export type SolidViews = {
  image: string
  views: Array<{ label: string; cells: boolean[][] }>
}

export type CoordShape =
  | 'point'
  | 'circle'
  | 'triangle'
  | 'square'
  | 'diamond'
  | 'star'
  | 'plus'
  | 'heart'
  | 'pentagon'
  | 'hexagon'
  | 'oval'
  | 'crescent'
  | 'arrow'
  | 'cross'
  | 'trapezoid'
  | 'house'

export type CoordVariant = 'cells' | 'polygon' | 'polar' | 'axes'
export type CoordAxis = 'letters' | 'letters-y' | 'numeric'
/** Côté physique d’un carré du tableau, en millimètres. */
export type CoordCellMm = CoordAxesCellMm | CoordFormesCellMm
/** Carrés des repères à cadrans / droites / construction. */
export type CoordAxesCellMm = 3 | 4 | 5 | 6 | 10 | 14
/** Carrés des tableaux de formes (lire / placer). */
export type CoordFormesCellMm = 6 | 8 | 10
/** Nombre de carrés pour une unité de graduation. */
export type CoordUnitSquares = 1 | 2

export type CoordMark = {
  x: number
  y: number
  kind: CoordShape
  label?: string
  /** `answer` : visible seulement au corrigé. */
  reveal?: 'always' | 'answer'
  /** Point donné : coordonnées affichées sur le tableau. */
  given?: boolean
  /** Afficher (x ; y) à côté du point. */
  showCoord?: boolean
}

export type CoordVertex = {
  x: number
  y: number
  label: string
}

export type CoordBoardLayout = {
  slant?: 'left' | 'right'
  columnLabels: 'top' | 'bottom'
  rowLabels: 'left' | 'right'
  listSide: 'left' | 'right'
}

export type CoordScene = {
  variant: CoordVariant
  cols: number
  rows: number
  axis: CoordAxis
  boardLayout?: CoordBoardLayout
  marks: CoordMark[]
  vertices?: CoordVertex[]
  symmetryAxis?: 'x' | 'y'
  /** Étendue du repère (−range à +range) pour le variant `axes` (carré). */
  range?: number
  /** Demi-largeur en unités (repère rectangulaire). */
  rangeX?: number
  /** Demi-hauteur en unités (repère rectangulaire). */
  rangeY?: number
  /** Côté d’un carré, en millimètres (le tableau grandit avec les cases). */
  cellMm?: CoordCellMm
  /** Largeur et hauteur physiques fixes du quadrillage, indépendantes du nombre de cases. */
  gridSizeMm?: number
  /** 1 carré = 1 unité, ou 2 carrés = 1 unité. */
  unitSquares?: CoordUnitSquares
  /** Origine : nombre de carrés depuis le bord gauche. */
  originCol?: number
  /** Origine : nombre de carrés depuis le bord bas. */
  originRow?: number
  /** Masquer axes, labels x/y et graduations (origine à deviner). */
  hideAxes?: boolean
  /** Garder le cadre de construction sans lignes intérieures. */
  hideGrid?: boolean
  /** Masquer uniquement numérotation et libellés x/y (axes visibles). */
  hideAxisLabels?: boolean
  /** Flèches aux extrémités positives des axes. */
  axisArrows?: boolean
  /**
   * Nombre de colonnes avec traits de grille visibles (≤ `cols`).
   * Au-delà : espace pour prolonger l’axe sans traits (ex. 21–22).
   */
  visibleCols?: number
  /** Nombre de lignes avec traits de grille visibles (≤ `rows`). */
  visibleRows?: number
  /** Afficher l’origine (éditeur / corrigé). */
  showOrigin?: boolean
  /**
   * Afficher « 0 » au centre du carré (−1 ; −1) plutôt que « O » sur l’origine.
   * Nécessite une marge d’au moins `unitSquares` cases sous/à gauche de l’origine.
   */
  originZeroInNegCell?: boolean
  /** Pas de la grille (1 ou 0,5). */
  step?: number
  /** Pas des graduations numériques (en unités maths). */
  labelStep?: number
  /** Droites colorées (repérage). */
  lines?: CoordLine[]
  /** Traits et polygones à construire (corrigé). */
  paths?: CoordPath[]
  /** Quadrillage fin type papier millimétré. */
  fineGrid?: boolean
}

export type CoordLineColor = 'violet' | 'orange' | 'green' | 'blue' | 'red' | 'muted' | 'rose'
export type CoordLineStroke = 'solid' | 'dashed' | 'dotted' | 'dashdot' | 'longdash' | 'dense' | 'doubledash'
export type CoordReply = 'pair' | 'text' | 'draw'

export type CoordPath = {
  id: string
  kind: 'line' | 'segment' | 'polygon'
  a?: number
  b?: number
  c?: number
  points?: Array<{ x: number; y: number }>
  stroke?: 'solid' | 'dashed'
  /** Couleur du trait (lisible aussi via style de trait). */
  color?: CoordLineColor
  /** `answer` : visible seulement au corrigé. */
  reveal?: 'always' | 'answer'
}

export type CoordLine = {
  id: string
  name: string
  color: CoordLineColor
  stroke: CoordLineStroke
  /** Droite ax + by + c = 0. */
  a: number
  b: number
  c: number
}

export type CoordQuestion = {
  prompt: string
  answer: string
  choices?: string[]
  kind?: CoordShape
  reply?: CoordReply
  libreId?: string
  correctionPending?: boolean
}

/** Deux colonnes de données (transformations types 3–4), sans bloc questions. */
export type CoordTransformColumns = {
  leftTitle: string
  left: Array<{ label: string; text: string }>
  rightTitle: string
  right: Array<{ label: string; answer: string }>
}

export type AlgebraGiven = { letter: string; value: number }

export type ArithOp = '+' | '−' | '×' | '÷'

/** Un terme de la décomposition. `op` est le signe écrit devant, sauf pour le premier. */
export type DecomposeTerm = { op?: '+' | '−'; value: number }

/** Calcul mental : n op m = quatre termes = deux regroupements = résultat. */
export type DecomposeCalc = {
  op: '+' | '−'
  a: number
  b: number
  parts: [DecomposeTerm, DecomposeTerm, DecomposeTerm, DecomposeTerm]
  partials: [DecomposeTerm, DecomposeTerm]
  result: number
}

/** Tableau à compléter : case = ligne + colonne, ou ligne − colonne. */
export type OpTableVariant = 'cells' | 'headers' | 'mixed'

export type OpTable = {
  op: '+' | '−'
  variant: OpTableVariant
  cols: number[]
  rows: number[]
  /** true : l’élève écrit l’en-tête de colonne. */
  colBlank: boolean[]
  /** true : l’élève écrit l’en-tête de ligne. */
  rowBlank: boolean[]
  /** true : l’élève écrit la case. */
  cellBlank: boolean[][]
}
export type MissingPos = 'a' | 'b' | 'result'

export type Topic = {
  id: string
  label: string
  domain: Domain
}

export type FrenchTrack = 'voc' | 'gram' | 'com'
/** Gattegno : 1er (`er`), 2e (`ir`), 3e (`autres`) ou mixte ; `libre` est historique. */
export type PhraseVerbGroup = 'er' | 'ir' | 'autres' | 'mixte' | 'libre'

export type ExerciseType = {
  id: string
  topic: string
  label: string
  description: string
  instruction: string
  visual: 'ligne' | 'trou' | 'colonne' | 'colonne-vide' | 'texte' | 'geo' | 'suite'
  figure?: Figure
  preferredColumns?: number
  preferredCount?: number
  maxCount?: number
  supportsNumberRange?: false
  /** Filtre Voc / Gram / Com du domaine français. */
  track?: FrenchTrack
}

export type FigureDims = {
  polygon?: { vertices: [number, number][]; sides: number[]; missing?: number }
  side?: number
  length?: number
  width?: number
  height?: number
  base?: number
  radius?: number
  /** Diamètre (cercle TPM / placement). */
  diameter?: number
  top?: number
  bottom?: number
  a?: number
  b?: number
  c?: number
  /** Diagonales du losange (placement / TPM). */
  d1?: number
  d2?: number
  /** Périmètre donné (ex. 25–26 CFR) — placeholder `[périmètre]` dans l’énoncé. */
  perimeter?: number
  perimeterPi?: number
  area?: number
  areaPi?: number
  volume?: number
  volumePi?: number
  unit?: string
  triangleKind?: 'equilateral' | 'isosceles' | 'scalene' | 'right'
  trapezoidKind?: 'rectangle' | 'isosceles' | 'scalene'
  /** Cote à trouver : affichée « ? » sur la figure. */
  ask?: 'side' | 'length' | 'width' | 'height' | 'radius' | 'a' | 'b' | 'c' | 'base' | 'top'
  /** Forme seule : pas de cotes, pas de marque d’angle droit, pas de rayon. */
  bare?: boolean
}

export type DivisionStep = {
  bringDown: string
  product: string
  remainder: string
  /** Colonne de fin (0-based) sous le dividende pour aligner le produit. */
  endCol: number
}

export type LogistiqueGapMode = 'sans-liste' | 'avec-liste'
export type LogistiqueResponsePresentation = 'qcm' | 'qcm-multiple' | 'vrai-faux' | 'lignes-simples' | 'lignes-numerotees' | 'associer-textes'
export type LogistiquePhotoPresentation = 'identifier-photo' | 'decrire-photo'
export type LogistiquePresentation = LogistiqueGapMode | LogistiqueResponsePresentation | LogistiquePhotoPresentation |
  import('@/logistique/tables').LogistiqueTablePresentation | import('@/logistique/visual-exercises').LogistiqueVisualPresentation
export type LogistiqueFormatSelection = LogistiquePresentation | 'tous' | LogistiquePresentation[]
export type LogistiqueResponseLines =
  | { kind: 'simple'; count: number }
  | { kind: 'numbered'; answers: string[]; markers?: number[]; ordered?: boolean; columns?: 2; linesPerAnswer?: number }
export type LogistiqueGaps = { answers: string[]; words?: string[]; distractors?: string[] }
export type LogistiqueGlossaryFigure = { src: string; alt: string; caption?: string }
export type LogistiqueQuestionImage = {
  src: string
  alt: string
  caption: string
  width: 100 | 140 | 180
  placement: 'avant' | 'apres' | 'droite'
  visibility: 'both' | 'answers'
}

export type SpatialPoint = { x: number; y: number }
export type SpatialCamera = 'A' | 'B' | 'C' | 'D'
export type SpatialPractice =
  | {
    map: string
    questions: { prompt: string; answer: string }[]
    mark?: SpatialPoint
    path?: SpatialPoint[]
    cameras?: SpatialCamera[]
    views?: SpatialCamera[]
  }
  | {
    stacks: number[][]
    questions: { prompt: string; answer: string }[]
    drawFootprint: boolean
  }
  | {
    models: string[]
    projections: { label: string; cells: boolean[][] }[]
    questions: { prompt: string; answer: string }[]
  }

export type MathItem = {
  logistiquePqStep?: import('@/logistique-pq/types').InterviewStep
  flePage?: { dossier?: import('@/fle/dossier/parcours').Face; typeId: string; variant: number; face?: 1 | 2; encounter?: import('@/fle/enchante/bank').Draw }
  algebraEvaluationTable?: { expression: string; inputs: string[]; values: string[] }
  aliciaVoca?: import('@/alicia/voca').AliciaVoca
  comparison?: import('./comparison').ComparisonActivity
  counting?: import('./counting').CountingActivity
  pictureMath?: import('./arithmetic-pictures').PictureMathActivity
  measurementWorkshop?: import('./measurement-workshop').MeasurementWorkshop
  worksheetPractice?: import('./worksheet-practice').WorksheetPractice
  readingChart?: import('./reading-charts').ReadingChart
  mentalPractice?: import('./mental-practice').MentalPractice
  complexProblem?: import('./complex-problems').ComplexProblem
  measurement?: import('./measurement-pictures').MeasurementPicture
  santePractice?: import('@/sante/pratique-types').SantePracticeItem
  societeSupport?: import('@/societe/types').SocieteSupport
  logistiqueLesson?: import('@/logistique/illustrated-course').LogistiqueLesson
  logistiqueWorkshopPage?: import('@/logistique/atelier-content').WorkshopPage
  logistiqueSource?: { id: string; module: string; revision: string; theorySection?: string }
  /** Module choisi pour une question rédigée dans la fiche. */
  logistiqueLocalModule?: string
  logistiqueAssessment?: import('@/logistique/evaluation').LogistiqueAssessment
  logistiqueNarrative?: string
  /** Question ajoutée en Libre et conservée par les nouveaux tirages. */
  logistiqueRetained?: boolean
  logistiqueManual?: true
  logistiqueGaps?: LogistiqueGaps
  logistiqueResponseLines?: LogistiqueResponseLines
  logistiqueChoice?: import('@/logistique/choices').LogistiqueChoice
  logistiqueMatching?: true
  logistiqueTable?: import('@/logistique/tables').LogistiqueExerciseTable
  /** Position de départ d’une suite imprimée, en dehors de la recette. */
  logistiqueSubquestionOffset?: number
  logistiqueImage?: LogistiqueQuestionImage
  logistiqueAdditionalImages?: LogistiqueQuestionImage[]
  logistiquePhotoPresentation?: LogistiquePhotoPresentation
  logistiqueVisualExercise?: import('@/logistique/visual-exercises').LogistiqueVisualExercise
  logistiqueWording?: import('@/logistique/wording').LogistiqueWording
  logistiqueGlossaryFigure?: LogistiqueGlossaryFigure
  logistiqueGlossaryEntry?: { term: string; definition: string }
  /** Identité locale d’une occurrence éditée, distincte des identifiants de banque. */
  libreId?: string
  /** Protège l’occurrence du tirage. */
  libreLocked?: boolean
  /** Corrigé à vérifier après une modification manuelle de l’énoncé. */
  libreCorrectionPending?: boolean
  layout: Layout
  acm?: import('@/acm/types').AcmActivity
  acmStepOffset?: number
  grammar?: import('@/grammaire/curriculum/types').GrammarQuestion
  cscTask?: import('@/tcm-csc/task-types').CscTask
  answer: string
  prompt?: string
  figure?: Figure
  dims?: FigureDims
  op?: ArithOp
  a?: number
  b?: number
  c?: number
  result?: number
  intervalMissingMiddle?: boolean
  numberWorkshop?: import('./numeracy-workshop').NumberWorkshop
  trail?: import('./reperage-games').Trail
  reperageVisual?: import('./reperage-practice').ReperageVisual
  townMap?: import('./town-map').TownMapPractice
  parkPerimeter?: import('./park-perimeter').ParkPerimeter
  snackTable?: import('./reperage-games').SnackTable
  gridFrieze?: import('@/logique/frise').GridFrieze[]
  geometryWorkshop?: import('./geometry-workshop').Workshop
  figureConstruction?: import('./figure-construction').FigureConstruction
  propertyShape?: string
  propertyLimit?: number
  shapeReasonTarget?: import('./figure-construction').TargetShape
  figureAppearance?: import('./figures-school').FigureAppearance
  lineOperands?: number[]
  algebraAnswerBelow?: true
  priorityResponse?: 'rewrite' | 'insert-groups' | 'insert-operators'
  repeatedAdditionCards?: true
  commonNumberLists?: import('./common-number-lists').CommonNumberListKind
  additionObject?: import('./addition-theory-content').AdditionObject
  missing?: MissingPos
  digitsA?: string[]
  digitsB?: string[]
  digitsResult?: string[]
  /** Produits partiels (× 2 chiffres) ou lignes de travail (division). */
  digitsPartials?: string[][]
  /** Retenues / emprunts alignés sur les colonnes (même largeur que digitsA). */
  carries?: string[]
  /**
   * Nombre de chiffres après la virgule (colonnes décimales).
   * La virgule s’affiche dans la case des unités (même carré).
   */
  decimalPlaces?: number
  freeOperandPlaces?: [number, number]
  /** Chiffres du reste (division posée). */
  digitsRemainder?: string[]
  /** Met en évidence le trait de calcul sous les opérandes. */
  strongColumnRule?: boolean
  dividend?: number
  divisor?: number
  quotient?: number
  remainder?: number
  divisionSteps?: DivisionStep[]
  /** Hauteur fixe de la grille de division (lignes, y compris le dividende). */
  divisionRows?: number
  left?: string
  right?: string
  sequence?: string[]
  blankIndexes?: number[]
  /** Largeur fixe des cases de suite (ex. 5 chiffres). */
  sequenceDigits?: number
  options?: string[]
  labels?: string[]
  /** Grille de lettres : nombre de colonnes (ex. 10 pour Soutien FR type 2). */
  letterGridCols?: number
  /** Rendu cercles (lecture) ou tableau sans bordure (Soutien FR). */
  letterGridVariant?: 'circles' | 'table'
  letterGridPurpose?: 'reading' | 'circle'
  letterGridFont?: 'script' | 'cursive'
  /** Variante de rendu pour les QCM (orale empilée, cartes vocabulaire). */
  selectVariant?: 'pills' | 'oral' | 'cards' | 'measurement-unit'
  measurementUnitSituation?: string
  /** Bloc de théorie grammaticale (fiche lecture seule). */
  theoryBlock?: GrammarTheoryBlock
  soundMemo?: import('@/francais/soutien/sound-memo').SoundMemo
  mathTheory?: import('./theory-lessons').MathTheoryLesson & { topic: string; stepNumbering?: MathTheoryStepNumbering }
  subtractionObjects?: import('./subtraction-objects').SubtractionObjectGroup
  /** Coupure de page initiale après cette section de théorie, modifiable dans l’aperçu. */
  theoryPageBreakAfter?: boolean
  /** Style des fiches FALC révisées du catalogue Grammaire, y compris en mode Libre. */
  grammarTheoryFalc?: boolean
  grammarTheoryPart?: 'title' | 'discovery' | 'rule' | 'practice'
  studyTheoryRole?: import('@/francais/theory-study').StudyTheoryRole
  studyTheoryWords?: readonly (readonly [string, string])[]
  grammarStudy?: import('@/grammaire/theory/guided-theory').GrammarStudyPresentation
  /** Étape du parcours, conservée avec l’activité dans la fiche enregistrée. */
  grammarScenarioStage?: number
  /** Entrée de glossaire maths (mot + définition + schéma). */
  glossary?: {
    sourceId?: string
    term: string
    definition: string
    figure: string
    example?: string
    completeTerm?: boolean
  }
  /** Mode de réponse orale : QCM texte, trait libre, ou QCM images. */
  answerMode?: 'qcm' | 'text' | 'images'
  /** Images des choix (même ordre que `options`) pour le QCM images. */
  optionImages?: string[]
  /** Chemins audio (QR) alignés sur `options` — Soutien FR type 6. */
  optionAudioSrcs?: string[]
  /** Numérotation des lignes audio après une coupure de page à l’impression. */
  audioRowOffset?: number
  /** true si un QCM images est possible pour cette question. */
  imagesAvailable?: boolean
  /** Grille vide à remplir (poser soi-même les nombres). */
  blankOperands?: boolean
  /** Message d’erreur mode libre (ex. soustraction a ≤ b). */
  libreError?: string
  /** Tableau d’addition ou de soustraction à compléter. */
  opTable?: OpTable
  /** Monnaie à rendre : valeur en centimes et nombre de billets ou de pièces. */
  changeParts?: { cents: number; count: number }[]
  /** Décomposition pour le calcul mental (dizaines et unités). */
  decompose?: DecomposeCalc
  /** Point pour repérage / transformations. */
  point?: { x: number; y: number; label?: string }
  /** Image du point (corrigé ou second point). */
  pointImage?: { x: number; y: number; label?: string }
  /** Grille de repérage (formes, polygone ou polaire). */
  coordScene?: CoordScene
  /** Questions de lecture de coordonnées liées à coordScene. */
  coordQuestions?: CoordQuestion[]
  /** Transformations types 3–4 : points à placer (col. 1) et images (col. 2). */
  coordColumns?: CoordTransformColumns
  /** `place` : tableau vide côté élève, formes visibles au corrigé. */
  coordTask?: 'read' | 'place' | 'construct'
  /** Direction pour le rangement : ___ < ___ < ___ ou ___ > ___ > ___. */
  orderOp?: '<' | '>'
  /** Rangement : nombres donnés en cadres, un cadre au-dessus de chaque trait. */
  orderBoxed?: boolean
  /** Rangement compact (cadres/traits étroits, une ligne — max. ~3 chiffres). */
  orderCompact?: boolean
  calcAnswer?: string
  shortProblem?: import('./short-problems').ShortProblem
  geometryStory?: import('./geometry-story-problems').GeometryStoryProblem
  numberDrawing?: import('./number-reading').NumberDrawing
  countingCase?: import('./counting-collections').CountingCase
  illustratedArithmetic?: import('./illustrated-arithmetic').IllustratedArithmetic
  bagObject?: import('./illustrated-arithmetic').BagObject
  problemStudy?: import('./problem-study').ProblemStudy
  /** Second calcul (layout geo dual : aire à droite). */
  calcAnswerSecondary?: string
  responseAnswer?: string
  /** Infinitive displayed in the theme color after the sentence answer line. */
  responseVerb?: string
  /** Problème CFR (ex. 15–16) : id du modèle pour reconstruire l’énoncé. */
  problemTemplateId?: string
  /** Variables numériques du problème (partagées entre les deux parties). */
  problemVars?: Record<string, number>
  schoolGivens?: AlgebraGiven[]
  /** Métadonnées des champs éditables (libellé + partie). */
  problemVarDefs?: Array<{ key: string; label: string; editOn: 0 | 1 | 'both' }>
  /** Index de la partie (0 = 1ʳᵉ question, 1 = 2ᵉ). */
  problemPart?: 0 | 1
  /** Inconnues à afficher sur les lignes de réponse (équations). */
  unknowns?: string[]
  equationPositiveOnly?: boolean
  equationIsolate?: true
  /** Lignes de développement (corrigé équations, style soutien-scolaire). */
  development?: string[]
  /** Opérations en marge gauche, alignées sur development. */
  operations?: string[]
  /** Afficher le système avec I / II et accolade. */
  systemBrace?: boolean
  /** Valeurs par case pour la décomposition (layout place-value). */
  placeParts?: string[]
  digitPlaces?: readonly import('./digit-positions').DigitPlace[]
  /** Figure composée cotée (périmètre). */
  compositeScene?: CompositeScene
  compositeTemplate?: number
  /** Lignes « libellé : réponse » sans bordure (propriétés des figures). */
  propertyLines?: { label: string; answer: string }[]
  /** Geo : deux cadres de brouillon côte à côte (périmètre / aire). */
  geoDualPads?: boolean
  /** Geo dual : espace réduit de moitié entre la grille et les lignes Périmètre / Aire. */
  geoDualTight?: boolean
  /** Masquer le numéro de question lorsque la numérotation est portée par les sous-questions. */
  hideItemNumber?: boolean
  /** Cadre forme + traits (TCM CFR ex. 16–17) : figure à gauche, réponses à droite. */
  geoNameCard?: boolean
  /**
   * Forme fractionnaire (TPM ex. 21/22, port soutien-scolaire).
   * `mode: 'color'` = fraction donnée, forme à colorier ;
   * `mode: 'read'` = forme précoloriée, fraction à écrire.
   */
  fracShape?: {
    kind: import('@/components/math/FractionShape').ShapeKind
    d: number
    n: number
    copies: number
    multi: boolean
    mode: 'color' | 'read'
  }
  /** Conversion d’unités : valeur et unités de part et d’autre du signe =. */
  convert?: {
    value: string
    from: string
    to: string
    /** Famille (poids, litre, longueur…) — TPM ex. 35 / sélecteur libre. */
    family?:
      | 'poids'
      | 'litre'
      | 'densite'
      | 'longueur'
      | 'aire'
      | 'volume'
      | 'temps'
  }
  /** Enregistrement à écouter (compréhension orale). */
  audioSrc?: string
  /** Playlist audio (dictée de nombres / multiplications) — téléchargeable. */
  audioParts?: string[]
  /** Figure de symétrie axiale (TCM CFR). */
  isometry?: import('./isometry').IsometryPractice
  symmetryFigure?: {
    id: string
    cols: number
    rows: number
    axisX: number
    side: 'left' | 'right'
    /** Rotation horaire de la silhouette (0 = sens normal). */
    rotation?: 0 | 90 | 180 | 270
    polylines: Array<Array<{ x: number; y: number }>>
    /** Points marqués (œil, pompon…) sur des intersections. */
    dots?: Array<{ x: number; y: number }>
  }
  gridRotation?: 'clockwise' | 'counterclockwise'
  exerciseImage?: { kind: 'angles' | 'cube-nets'; id: string }
  numberLine?: { start: number; step: number; intervals: number; target: number; labelAt: number; signed?: boolean; from?: number }
  relativeComparison?: true
  relativeTemperature?: { start: number; end?: number }
  baseTen?: { hundreds: number; tens: number; ones: number; scatterSeed?: number }
  shapePractice?: { kind: 'triangle' | 'carre' | 'rectangle'; angle: number }
  lengthPractice?: { cm: number; mm: number }
  cfrGuided?: import('./cfr-guided-practice').CfrGuidedPractice
  menuPrices?: { label: string; cents: number }[]
  areaFigures?: RectangleGrid[]
  solidViews?: SolidViews
  grammarWordVocab?: { id: string; label: string; image?: string; imageAlt?: string; hideImageInRecall?: boolean; clue?: string; audioSrc?: string; recall: boolean }
  grammarCoTrueFalse?: GrammarCoStatement[]
  grammarCoTranscription?: { title: string; text: string }
  grammarCoStatementOffset?: number
  spatial?: SpatialPractice
  spatialReasoning?: import('./spatial-reasoning').SpatialReasoning
  measureScale?: { kind: 'mass' | 'capacity' | 'duration'; unit: string; step: number; tick: number }
  rulerSegment?: { startMm: number; endMm: number; guided: boolean; unit?: 'mm' | 'cm' | 'dm'; rulerLengthCm?: 10 | 20 | 30 }
  conversionPractice?: import('./conversion-practice').ConversionPractice
  additionCarryPractice?: 'guided' | 'independent'
  subtractionExchange?: { guided: boolean; digits: string[] }
  rectangleMeasures?: { length: number; width: number; guided: boolean }
  translationPractice?: { figure: Array<readonly [number, number]>; vector: readonly [number, number]; guided: boolean }
  sionMap?: RealMapSettings & { target: number; background?: SionMapBackground }
  lengthUnits?: { a: number; b: number }
  functionPairs?: { x: number; y: number; hidden?: boolean; hiddenX?: boolean }[]
  proportionTable?: { coefficient?: number }
  graphPractice?: { pairs: { x: number; y: number }[]; task: 'read' | 'plot'; yStep: number }
  expressionPractice?: import('./expression-practice').ExpressionPractice
  functionExercise?: import('./function-exercises').FunctionExercise
  /** Segments à mesurer à taille réelle. */
  segments?: Array<{ mm: number; unit: 'mm' | 'cm'; display: string; slope?: number }>
  /** Plan de métro (TCM CFR). */
  metroMap?: {
    id: string
    cols: string[]
    rows: number[]
    lines: Array<{ id: string; name: string; color: string; cells: string[] }>
  }
  /** Le plan est connu (éditeur, corrigé) mais n’est pas redessiné. */
  metroMapHidden?: boolean
  metroQuestions?: Array<{
    prompt: string
    answer: string
    /** Numéro affiché quand les questions sont des items séparés. */
    n?: number
    kind?: 'crossing' | 'gare-where' | 'gare-which' | 'path' | 'termini'
    lineNames?: string[]
    cell?: string
  }>
  /** Mots étiquetés (grammaire en couleur). */
  tokens?: PhraseToken[]
  /** Mots à ordonner présentés sans catégories grammaticales. */
  plainPhraseOrder?: true
  phraseQuestion?: boolean
  /** Present when the interrogative words are already included in tokens. */
  phraseQuestionForm?: import('@/francais/phrase-interrogatives').PhraseQuestionForm
  phraseSyntaxRoles?: import('@/francais/phrase-forms').PhraseSyntaxRole[]
  showPhraseComplements?: boolean
  /** Images lexicales et mots de liaison ; le modèle reste dans responseAnswer. */
  phraseImages?: PhraseImageClue[]
  phraseImageLabels?: boolean
  /** Natures affichées quand les mots sont demandés ; absent = toutes. */
  phraseImageShownCategories?: PhraseCategory[]
  /** Séquence de pastilles (type 3). */
  pastilles?: PhraseCategory[]
  /** Nombre de lignes d’écriture (type 4). */
  writeLines?: number
  /** Variante du tableau Gattegno. */
  chartMode?: import('@/francais/gattegno-chart').GattegnoChartMode
  chartCells?: import('@/francais/gattegno-chart').GattegnoChartCells
  /** Tableau de mots à apprendre (image + libellé + audio QR). */
  vocabEntries?: Array<{ id: string; label: string; imageSrc?: string; audioSrc?: string }>
  vocabRows?: number
  vocabCols?: number
  /** Association Voc : mode image ou texte. */
  vocabMatchMode?: 'image' | 'text' | 'syllables'
  /** Graphèmes et prononciation à colorer dans Soutien FR et Alphabétisation. */
  themeGraphemes?: string[]
  themeSound?: string
  /** Paires correctes pour le corrigé (association). */
  vocabPairs?: Array<{ left: string; right: string }>
  /** Longueur du trait de réponse Voc (en caractères approximatifs). */
  vocabLineCh?: number
  /** Mot cible (phrase / dictée). */
  vocabWriteHint?: string
  /** Phrase lue à voix haute (dictée), affichée au corrigé. */
  vocabDictee?: string
  /** Soutien FR type 5 : grille image + Un/Une + mot à trous (syllabe) + QR audio. */
  syllableCompletes?: Array<{
    article: string
    before: string
    blank: string
    after: string
    word: string
    imageSrc?: string
    audioSrc?: string
  }>
  /** Type 8 variante QR : pas d’image, QR audio à la place. */
  syllableSoundQrOnly?: boolean
  /** Alphabétisation : mots encadrés à souligner (sans coloriage du son). */
  markLetterWords?: string[]
  /** Alphabétisation type 13 : mot + syllabes + QR. */
  syllablePronounceRows?: Array<{
    index: number
    word: string
    parts: string[]
    audioSrc?: string
  }>
  /** Syllabes : une seule table script (pas de Playwrite). */
  syllableTableScriptOnly?: boolean
  /** Cadre arrondi autour de chaque syllabe (pas autour du bloc). */
  syllableTableCellFrames?: boolean
  /** Soutien FR type 8 : image + mini-tableau (une case par syllabe). */
  syllableSoundItems?: Array<{
    word: string
    parts: string[]
    /** Index de la syllabe qui porte le son (−1 si aucune). */
    hitIndex: number
    /** Toutes les syllabes qui portent le son (corrigé multi-hits). */
    hitIndices?: number[]
    imageSrc?: string
    audioSrc?: string
  }>
  /** Soutien FR type 9 : phrase + image + trait + lettres mélangées. */
  phraseScrambles?: Array<{
    before: string
    after: string
    word: string
    letters: string
    imageSrc?: string
    /** Audio de la phrase complète (DeniseNeural −25 %). */
    audioSrc?: string
    /** Phrase entière (pour téléchargement / debug). */
    sentence?: string
  }>
  /** Soutien FR type 10 : phrases à compléter (le / la / l’ / les). */
  determinantFills?: Array<{
    parts: Array<{ t: string } | { blank: string }>
    sentence: string
    word?: string
    number?: 'singular' | 'plural'
    correctionPending?: true
  }>
  /** Soutien FR type 11 : mots de dictée (grille 2 colonnes). */
  dicteeWords?: string[]
  /** Soutien FR type 12 : phrases à lire + compter le son. */
  countSoundItems?: Array<{
    phrase: string
    count: number
  }>
  /** Soutien FR type 14 : phrases à lire (voyelle colorée). */
  readPhrases?: string[]
  /** Phrase à lire, sans zone de réponse. */
  readingText?: true
  /** Soutien FR type 15 (ancien) : QR audio + mots à relier. */
  audioMatchRows?: Array<{
    /** Mot entendu (ordre d’écoute / QR). */
    listenWord: string
    audioSrc?: string
    /** Mot affiché sur la même ligne (mélangé). */
    showWord: string
  }>
  /**
   * Soutien FR types 15 / 16 : classer dans l’ordre.
   * 8 QR numérotés + 8 cases réponse (mots ou images).
   */
  audioOrder?: {
    mode: 'words' | 'images'
    clips: Array<{
      word: string
      audioSrc?: string
    }>
    slots: Array<{
      word?: string
      imageSrc?: string
      /** Numéro d’écoute correct (1–8). */
      correctNum: number
    }>
  }
  /** Soutien FR type 17 : mots mêlés. */
  wordSearch?: {
    size: number
    grid: string[][]
    words: string[]
    directions?: import('@/francais/soutien/word-search').WordSearchDirection[]
    placements?: import('@/francais/soutien/word-search').WordSearchPlacement[]
    /** Cellules du corrigé : « r,c ». */
    hitCells?: string[]
  }
  /** Domaine Jeux : une grille de cartes / bandes / plateau. */
  gameBoard?: {
    title?: string
    side?: 'recto' | 'verso'
    cols: number
    rows: number
    kind?:
      | 'cards'
      | 'loto'
      | 'bands'
      | 'plateau'
      | 'die'
      | 'devinettes'
      | 'memory'
      | 'loto-page'
      | 'loto-back'
      | 'loto-call'
      | 'intrus'
      | 'dominos'
      | 'tri'
    backColor?: string
    frameColor?: string
    themeLabel?: string
    panels?: Array<{
      title?: string
      cols: number
      rows: number
      themeLabel?: string
      themeSub?: string
      cards: Array<{
        id: string
        text?: string
        imageSrc?: string
        lines?: string[]
        scatter?: Array<{ text: string; rotate: number; x: number; y: number }>
        variant?: string
        badge?: string
        textRight?: string
        backColor?: string
        frameColor?: string
      }>
    }>
    cards: Array<{
      id: string
      text?: string
      imageSrc?: string
      lines?: string[]
      scatter?: Array<{ text: string; rotate: number; x: number; y: number }>
      /** Corrigé source Intrus ; absent des données publiques du mode jeu. */
      intrusAnswer?: string
      /** Libellé source de l’image d’un domino, sans rendu papier. */
      dominoWord?: string
      variant?: string
      badge?: string
      textRight?: string
      backColor?: string
      frameColor?: string
    }>
  }
  /**
   * Domaine Calligraphie : bandes lignées avec modèle cursif lié.
   * - same-line : mots — une bande 4 lignes (même hauteur qu’une bande phrases)
   * - copy-below : phrases — modèle + bande vide (4 lignes, texte sur la 3e)
   */
  calligraphy?: {
    mode: 'same-line' | 'copy-below'
    ruleLines: 4 | 6
    entries: string[]
    fontId?: string
    sizeId?: string
  }
  /** Compter les formes / icônes dans un cadre (nombres naturels). */
  countIcons?: CountIconScene
  /** TCF : support, question ou zone de réponse (après tirage / mélange). */
  tcf?: import('@/tcf/types').TcfSheetItem
  /** TCF : id de l’exercice de banque affiché (copie modifiable en mode libre). */
  tcfExerciseId?: string
  /** Grille du corrigé PE, portée par le dernier item pour suivre les pages de suite. */
  tcfPeEvaluation?: import('@/tcf/pe-evaluation').PeEvaluation
  /** Domaine Logique : puzzle SVG (suite, intrus, matrice, cubes…). */
  logique?: import('@/logique/types').LogiquePuzzle
  frise?: import('@/logique/frise').Frise
  /** Item non compté dans le total de points (support, message). */
  noPoints?: boolean
  /** Barème propre à l’item (remplace les points par question du bloc). */
  points?: number
}

export type CompositeLabel = {
  /** Ligne de cote horizontale et origine des deux traits de rappel. */
  dimension?: { left: number; right: number; edge: number; line: number }
  x: number
  y: number
  text: string
  anchor?: 'start' | 'middle' | 'end'
}

export type CompositeTick = {
  x: number
  y: number
  angle: number
  n: 1 | 2 | 3
}

export type CompositeRight = {
  x: number
  y: number
  ax: number
  ay: number
  bx: number
  by: number
}

export type CompositeScene = {
  outline: string
  helpers?: Array<{ d: string; dashed?: boolean }>
  labels: CompositeLabel[]
  ticks?: CompositeTick[]
  rights?: CompositeRight[]
}

export type SionMapBackground = 'photo' | 'annotated' | 'simplified' | 'colored'
export type RealMapSettings = {
  cfr?: boolean
  planId?: string
  columns?: number
  rows?: number
  notation?: 'cases' | 'coordinates'
  questionCount?: number
  questionSeed?: number
  questionSelection?: import('./real-map-practice').MapQuestionSelection
}

export type PerimeterOutlineColor = 'black' | 'blue' | 'green' | 'purple' | 'varied'

export type ExerciseBlock = {
  fleQuestions?: import('@/fle/comprehension/questions').Picked
  fleDossier?: import('@/fle/dossier/parcours').Options
  fleVocabulary?: { unit:string, lexiconGroup?:number, words?:import('@/fle/dossier/parcours').Word[] }
  fleResourceKey?: string
  fleSelection?: import('@/fle/enchante/bank').Selection
  countingFrenchCase?: number
  countingChoiceCount?: number
  countingCollectionTemplate?: import('./counting-collections').CountingCollectionTemplate
  countingCollectionQuantities?: Record<string, number>
  numberDrawingMode?: import('./number-reading').NumberDrawingMode
  numberDrawingTemplateId?: string
  /** Identité locale de l’activité éditée. */
  libreId?: string
  /** Contenu édité sur la moitié droite d’une feuille double A5. */
  a5RightLibre?: { id: string; items: MathItem[]; instruction?: string; count?: number }
  /** Publication logistique figée lors de l’enregistrement de la fiche. */
  logistiqueBankRevision?: string
  logistiqueWorkshop?: import('@/logistique/atelier').WorkshopOptions
  logistiqueTheoryView?: 'complet' | 'resume' | 'falc' | import('@/logistique/catalog').LogistiqueTheoryOption
  /** Modules de l’activité en mode Évaluation, avec une répartition facultative. */
  logistiqueSelection?: { modules: string[]; quantities?: Record<string, number> }
  logistiqueEvaluation?: import('@/logistique/evaluation').LogistiqueEvaluation
  logistiqueGapMode?: LogistiqueGapMode
  logistiquePresentation?: LogistiqueFormatSelection
  logistiqueWordingMode?: import('@/logistique/wording').LogistiqueWordingMode
  logistiquePqInterviewSubject?: string
  topic: string
  exerciseType: string
  etreTheoryLayout?: import('@/grammaire/theory/etre-layout').EtreTheoryLayout
  studyTableWidths?: Record<string, number[]>
  mathTheoryStepNumbering?: MathTheoryStepNumbering
  difficulty: Difficulty
  count: number
  columns: number
  /**
   * N° d’exercice forcé (TPM : ids de recette non contigus, ex. 13 puis 15).
   * Si absent, numérotation chronologique.
   */
  exerciseNo?: number
  /** Titre de fiche à la place de « Exercice N » (ex. « Exercice 3 bis »). */
  sheetTitle?: string
  /** Hauteur imprimée d’une ligne de réponse écrite. */
  answerLineHeightPx?: number
  answerLineWidthPx?: number
  answerLineAutoWidth?: boolean
  /** TCM CFR exercice 3 : sens imposé. Absent = les deux sens dans le même exercice. */
  orderAscending?: boolean
  /** TCM CFR exercices 26 et 27 : afficher la forme comme aide. Absent = affichée. */
  geoFigureHelp?: boolean
  /** TCM CSC exercices 1 à 3 : vitesse Denise de la consigne audio. Absent = −25 %. */
  deniseRate?: '-25%' | '-35%' | '-50%'
  /**
   * Points par question pour ce bloc (mode évaluation).
   * Si absent, le total utilise le réglage global de la fiche.
   */
  pointsPerQuestion?: number
  /** Texte du barème affiché uniquement sur le corrigé. */
  correctionInstruction?: string
  correctionPosition?: 'after'
  /** Voc / Gram / Com — domaine français uniquement. */
  track?: FrenchTrack
  /** Groupe de verbes Gattegno ; `libre` reste lisible pour les anciennes fiches. */
  verbGroup?: PhraseVerbGroup
  /** Gattegno: affirmative, negative or a balanced mixture of both banks. */
  phrasePolarity?: import('@/francais/phrase-themes').PhrasePolarity
  phraseSentenceType?: import('@/francais/phrase-forms').PhraseSentenceType
  phraseVoice?: import('@/francais/phrase-forms').PhraseVoice
  /** Optional Gattegno categories; false excludes complete predicates using them. */
  phraseCategories?: import('@/francais/phrase-themes').PhraseCategories
  /** Mots sous les images. Absent ou faux : aucun mot. */
  phraseImageLabels?: boolean
  /** Natures affichées quand les mots sont demandés ; absent = toutes. */
  phraseImageShownCategories?: PhraseCategory[]
  /**
   * Graine locale de l’exercice (bouton refresh sur la fiche).
   * Permet de retirer uniquement ce bloc sans régénérer toute la fiche.
   */
  contentSeed?: number
  /**
   * Graine de la moitié droite en format paysage double A5.
   * Absente = même tirage que `contentSeed` (les deux moitiés identiques).
   */
  contentSeedTwin?: number
  /**
   * Mode libre Gattegno : items édités (mots, catégories, verbes).
   * Si présents, ils remplacent le tirage pour l’affichage / l’impression.
   */
  phraseItems?: MathItem[]
  /** Mode libre : consigne de production écrite (écraser l’instruction tirée). */
  phraseInstruction?: string
  /**
   * Grille de brouillon (problèmes, équations, périmètres / aires / volumes).
   * `true` = avec grille, `false` = cadre blanc seul. Index = n° de question.
   */
  problemDraftGrids?: boolean[]
  problemHelp?: boolean
  problemTextLevel?: ProblemTextPreference
  problemSelection?: string
  numeracyVariant?: string
  decimalLineKnownCount?: number
  divisionWithRemainder?: boolean
  beamNumberCount?: number
  comparisonNumberCount?: number
  comparisonPlainNumbers?: boolean
  comparisonGridRows?: number
  comparisonGridColumns?: number
  doughBalanceCount?: number
  sequenceIncrement?: number
  sequenceStepDisplay?: import('./numeracy-workshop').SequenceStepDisplay
  reperageVariant?: string
  geometryWorkshopVariant?: string
  geometryWorkshopFigureCount?: number
  solidPlanPiles?: number
  solidViewDoublePerspective?: boolean
  geometryWorkshopCorrectCount?: number
  geometryWorkshopDecoyCount?: number
  shapeAnswerFormat?: import('./visual-shapes').ShapeAnswerFormat
  positionSceneSelection?: import('./position-scenes').PositionSceneSelection
  vocabularyShape?: import('./visual-shapes').VocabularyShape
  figureCompletionVariant?: import('./figure-construction').FigureCompletionVariant
  friseMode?: import('@/logique/frise').FriseMode
  propertyShapes?: string[]
  shapeTheoryDetailed?: boolean
  targetShape?: import('./figure-construction').TargetShape
  diceOutcome?: import('./illustrated-arithmetic').DiceOutcome
  chainLoopCount?: number
  bubbleCount?: number
  bubbleTarget?: number
  fishingRodCount?: number
  fishingDecoyCount?: number
  butterflyFlowerCount?: number
  butterflyDecoyCount?: number
  blackjackTarget?: number
  blackjackCards?: 2 | 4
  squirrelColumns?: number
  squirrelRows?: number
  additionMentalVariant?: import('./arithmetic-pictures').AdditionMentalVariant
  beeColumns?: number
  beeRows?: number
  subtractionPathColumns?: number
  subtractionPathRows?: number
  keyCount?: number
  doorCount?: number
  doorDecoyCount?: number
  closestDecoyCount?: number
  closestGroupCount?: number
  feederBagCount?: number
  feederDecoyCount?: number
  additionColumnVariant?: import('./column-arith').AdditionColumnVariant
  additionColumnDigits?: number
  additionTableVariant?: OpTableVariant
  pyramidShape?: import('./arithmetic-pictures').PyramidShape
  pyramidColumns?: number
  pyramidLevels?: number
  pyramidVariant?: import('./arithmetic-pictures').PyramidVariant
  lineTermCount?: import('./line-arithmetic').LineTermCount
  repeatedAdditionCardCount?: number
  lineRoundPair?: boolean
  problemChoiceFormat?: import('./problem-study').ProblemChoiceFormat
  frisePalette?: import('@/logique/frise').FrisePalette
  sionMapBackground?: SionMapBackground
  realMapId?: string
  realMapColumns?: number
  realMapRows?: number
  realMapNotation?: RealMapSettings['notation']
  realMapQuestionCount?: number
  realMapSeparatePages?: boolean
  realMapQuestionSelection?: RealMapSettings['questionSelection']
  realMapTwin?: Pick<RealMapSettings, 'planId' | 'questionSelection'>
  parkPerimeterScene?: string
  townMapScene?: string
  townMapQuestionCount?: number
  townMapQuestionTypes?: (import('./town-map').TownMapQuestionKind | null)[]
  townMapPresentation?: import('./town-map').TownMapPresentation
  /** Formulaire grammaire / TPF : cases lettre à la place des traits. */
  formulaireLetterGrid?: boolean
  /**
   * Grammaire : largeur du trait inline dans l’énoncé (`___`), en px (25–500).
   * Défaut 200. Ignoré si l’énoncé n’a pas de blanc inline.
   */
  inlineBlankPx?: number
  /** Modes de réponse par question (compréhension orale) : QCM / texte / images. */
  oralAnswerModes?: Array<'qcm' | 'text' | 'images'>
  /** Imported grammar listening lots: all current sources are A1; A2 is separate. */
  grammarCoLevel?: 'A1' | 'A2' | 'B1'
  grammarCoAudioId?: string
  grammarCoFormat?: 'questions' | 'true-false'
  grammarCoStatementSelection?: { audioId: string; ids: string[] }
  societeCoStatements?: import('@/grammaire/exercises/co-true-false').GrammarCoStatement[]
  societeSupportId?: string
  grammarVocabRecall?: boolean
  completionPresentation?: 'choice' | 'gap'
  /** Additive non-CO curriculum. Absence preserves the historical generator. */
  grammarLevel?: import('@/grammaire/curriculum/types').GrammarLevel
  grammarActivityId?: string
  grammarPresentation?: import('@/grammaire/curriculum/types').GrammarPresentation
  grammarBankRevision?: string
  /** Document ou sujet explicitement choisi dans la banque de grammaire. */
  grammarSupportId?: string
  grammarSnapshot?: import('@/grammaire/curriculum/types').GrammarSnapshot
  /** Explicit opt-in to editorial pilots, never a claim of teacher approval. */
  grammarPreview?: boolean
  /** Graded CE selects whole documents; count keeps its legacy meaning. */
  grammarDocumentCount?: number
  grammarPageBreakAfterQuestionIds?: string[]
  /**
   * TCF : forme de réponse par item (qcm_texte / qcm_image / lignes).
   * Index = rang de l’item dans le bloc.
   */
  tcfFormModes?: Array<'qcm_texte' | 'qcm_image' | 'lignes' | undefined>
  /**
   * TCF : saut de page après l’item d’index i (questions trop longues).
   */
  tcfPageBreakAfter?: boolean[]
  /** Cadres audio : indices globaux (1-based) des questions à commencer sur une nouvelle page. */
  tcfQuestionPageBreakBefore?: number[]
  /**
   * Compréhension orale / écrite : les questions qui ne tiennent pas sur la fiche
   * continuent sur la page suivante (saut de page automatique).
   */
  continueOnNextPage?: boolean
  /** Mode libre : l’enseignant·e compose le tableau de repérage. */
  coordLibre?: boolean
  /**
   * Mode libre (Lire les droites / Construire) : questions rédigées ou modifiées
   * par l’enseignant·e. Remplacent le tirage automatique des énoncés.
   */
  coordQuestionsLibre?: CoordQuestion[]
  coordCols?: number
  coordRows?: number
  coordAxis?: CoordAxis
  coordBoardLayout?: CoordBoardLayout
  coordReadCount?: number
  coordPlaceCount?: number
  coordSymmetryAxis?: 'x' | 'y'
  coordMarks?: CoordMark[]
  /** Nombre de points dont les coordonnées sont données en composition automatique. */
  coordGivenCount?: number
  /** Étendue à 4 cadrans (−n à +n) ; maximum positif de chaque axe pour le TCM CFR 28. */
  coordRange?: number
  /** Côté du carré en millimètres. */
  coordCellMm?: CoordCellMm
  /** Graduation : 1 ou 2 carrés pour une unité. */
  coordUnitSquares?: CoordUnitSquares
  /** Origine du repère (carrés depuis la gauche / le bas). */
  coordOriginCol?: number
  coordOriginRow?: number
  /** Bornes de nombres libres à la place du niveau. */
  numberLibre?: boolean
  plainInstructionColors?: boolean
  numberMin?: number
  numberMax?: number
  numberSecondMin?: number
  numberSecondMax?: number
  numberResultMax?: number
  numberDecimals?: boolean
  numberDecimalPlacesMin?: number
  numberDecimalPlaces?: number
  numberSecondDecimalPlacesMin?: number
  numberSecondDecimalPlaces?: number
  /** Choix des quadrilatères (sinon tirage au hasard parmi toutes les formes). */
  quadLibre?: boolean
  quadShapes?: Figure[]
  /** Mots à apprendre : lignes du tableau (chaque ligne = images + mots). */
  vocabRows?: number
  /** Mots à apprendre : colonnes du tableau. */
  vocabCols?: number
  /** Ids des mots cochés pour le tableau « Mots à apprendre » et le pool Voc. */
  vocabSelected?: string[]
  /** Sous-groupe de vocabulaire (liste déroulante). */
  vocabSubgroup?: string
  /** Mots ajoutés par l’enseignant·e (hors banque). */
  vocabCustomEntries?: Array<{
    id: string
    label: string
    imageSrc?: string
    audio?: string
    definition: string
    syllables: string[]
    synonym?: string
    antonym?: string
    masculine?: string
    feminine?: string
    subgroup?: string
    sentences: {
      trous: { a1: string[]; a2: string[]; b1: string[] }
      phrase: { a1: string[]; a2: string[]; b1: string[] }
      dictee?: { a1: string[]; a2: string[]; b1: string[] }
    }
  }>
  /** Longueur du trait de réponse (production écrite Voc), en caractères. */
  vocabLineCh?: number
  /** Domaine Jeux : contenu saisi (mots, affirmations, phrases…). */
  gameEntries?: Array<{
    text: string
    imageSrc?: string
    clues?: string[]
    words?: string[]
    category?: string
    isIntrus?: boolean
    isTrue?: boolean
  }>
  /** Domaine Jeux : texte brut du panneau (resync → gameEntries). */
  gameText?: string
  /** Source du contenu Jeux vocabulaire : thème FR, banque lecture, ou libre. */
  gameSource?: 'theme' | 'lecture' | 'libre'
  /** Thème français pour filtrer la banque (mode thème / lecture). */
  gameTopic?: string
  /** Ids cochés dans la banque (mode thème / lecture). */
  gameSelectedIds?: string[]
  /** Couleur du cadre / dos de série Jeux. */
  gameBackColor?: string
  /** Nom de série imprimé au verso des cartes Jeux. */
  gameSeriesName?: string
  /** Bordure personnalisée des cartes (id 01–15), optionnelle — legacy (= recto). */
  gameBorderId?: string
  /** Bordure recto des cartes (id 01–15), optionnelle. */
  gameBorderRectoId?: string
  /** Bordure verso des cartes (id 01–15), optionnelle. */
  gameBorderVersoId?: string
  /** Taille des mots sur les cartes (petit | moyen | grand). */
  gameFontSize?: string
  /** Jeux Vocabulaire : coloriage Alpha (1 couleur = 1 son). */
  gameAlpha?: boolean
  /**
   * Soutien FR type 1 (mots et images) : édition libre
   * (sinon banque de la voyelle).
   */
  soutienMotsLibre?: boolean
  /** Entrées libre type 1 — mot + image (max. 16). */
  soutienMotsEntries?: Array<{ id: string; label: string; imageSrc?: string; imageHidden?: true }>
  /** Soutien FR type 5 : édition libre. */
  soutienCompleterLibre?: boolean
  /** Entrées libre type 5 — article + parties + image. */
  soutienCompleterEntries?: Array<{
    id: string
    article: string
    before: string
    blank: string
    after: string
    word: string
    imageSrc?: string
    imageHidden?: true
  }>
  /**
   * Soutien FR type 9 / 15 : mots à exclure (déjà tirés en types 1 et 5
   * sur la fiche / la série). Rempli par `buildWorksheets`.
   */
  soutienExcludeWords?: string[]
  /**
   * Soutien FR type 16 : mots / images du type 1 de la fiche.
   * Rempli par `buildWorksheets` (même tirage que la page type 1).
   */
  soutienType1Words?: string[]
  /**
   * Soutien FR type 10 : mots du type 5 (compléter) de la fiche.
   * Rempli par `buildWorksheets`.
   */
  soutienType5Words?: string[]
  soutienType5Articles?: Record<string, string>
  /**
   * Soutien FR types 9 / 12 / 14 : niveau des phrases
   * (`all` par défaut = mélange A1 / A2 / B1).
   */
  soutienLevel?: 'all' | 'a1' | 'a2' | 'b1'
  /**
   * Domaine Calligraphie : un mot ou une phrase par ligne
   * (texte brut du panneau enseignant·e).
   */
  calliText?: string
  /** Police cursive liée (id CalliFont). */
  calliFont?: string
  /** Taille d’écriture / espacement des carreaux (petit | moyen | grand). */
  calliSize?: string
  /** TCF : exercice saisi par l’admin (remplace le tirage dans la banque). */
  tcfExercise?: import('@/tcf/types').TcfExercise
  grammarScenarioExercises?: Record<string, import('@/tcf/types').TcfExercise>
  /** TCF : exercice choisi dans la banque (sinon tirage selon la graine). */
  tcfBankId?: string
  /** TCF CSC CE : présentation du document à lire. */
  tcfCeFormat?: import('@/tcf/types').TcfCeFormat
  /** Police du document CE uniquement ; titres d’exercice et questions suivent la fiche. */
  tcfCeTextFont?: import('@/typography/font-families').CeTextFontId
  tcfReglementCount?: number
  tcfReglementReversed?: boolean
  tcfReglementTexts?: Record<string, string>
  tcfReglementImages?: Record<string, string>
  /** TCF : scénario qui limite la banque (id de `TCF_SCENARIOS`). */
  tcfScenario?: string
  /**
   * TCF CO : chemins audio épinglés (slots).
   * Uniquement en mode `libre` ; slot vide → tirage dans le pool tagué.
   */
  tcfAudioSlots?: Array<string | undefined>
  /**
   * TCF CO ex. 3 : nombre de questions tirées du pool (défaut 5).
   * TCF CE : nombre de questions du texte (défaut 5, dans la limite du support).
   */
  tcfQuestionCount?: number
  /**
   * TCF CO / CE : points par question / image (index 0-based).
   * `null` = champ vide (effectif 1 à l’affichage / au barème).
   */
  tcfQuestionPoints?: Array<number | null>
  /**
   * TCF CO / CE / PE : tirage — `aleatoire` (défaut, selon le tag)
   * ou `libre` (choix manuel parmi les entrées du même tag).
   */
  tcfAudioPickMode?: 'aleatoire' | 'libre'
  /** TCF PE : détail libre du barème (texte affiché sous le total de points). */
  tcfPointsDetail?: string
  /**
   * Mode libre global (tous domaines) : items édités à la main.
   * S’ils sont présents, ils remplacent le tirage pour l’affichage / l’impression.
   */
  libreItems?: MathItem[]
  /** Mode libre global : consigne saisie (écrase l’instruction tirée). */
  libreInstruction?: string
  /** Espacements de la grille de l’activité, en pixels CSS. */
  questionGapPx?: number
  /** Espace vertical ajouté entre les rangées de questions, en pixels CSS. */
  questionPaddingPx?: number
  activityLayout?: import('./activity-spacing').ActivityLayout
  perimeterOutlineColor?: PerimeterOutlineColor
  columnGapPx?: number
  columnPaddingPx?: number
  santeMatchEdits?: Record<string, import('@/sante/pratique-types').SanteMatchEdit>
  santeDefinitionFormat?: import('@/sante/pratique-types').SanteDefinitionFormat
  santeDiagramFormat?: import('@/sante/pratique-types').SanteDiagramFormat
  santePainFormat?: import('@/sante/pratique-types').SantePainFormat
  santePainComprehensionFormat?: 'texte' | 'images'
  santePeLines?: number
  santeBodyGameLevel?: import('@/sante/jeu-corps').BodyGameLevel
  santeBodyTextId?: string
  schoolSupportId?: string
  santeBodyGameFormat?: import('@/sante/jeu-corps').BodyGameFormat
  santeListeningFormat?: import('@/sante/pratique-types').SanteListeningFormat
  santeListeningTrack?: import('@/sante/pratique-types').SanteListeningTrack
  santeListeningPhrases?: string[]
  santeDiseaseIds?: string[]
  /** TCM CSC : espace supplémentaire entre les exercices d’une même page, en pixels. */
  exerciseGapPx?: number
  /** TCM CSC suites graphiques : identifiants choisis (vide = tirage). */
  logiqueIds?: string[]
  /** TCM CSC exercice 19 : taille des formes à compter (1, 2 ou 3). Défaut 2. */
  countShapeScale?: 1 | 2 | 3
  /** TCM CSC exercice 19 : nombre total de formes dans le cadre. Vide = tirage. */
  countIconTotal?: number
}

export type WorksheetMargins = Partial<Record<'top' | 'right' | 'bottom' | 'left', number>>

export type PageConfig = ExerciseBlock & {
  worksheetMargins?: WorksheetMargins
  domain: Domain
  /** Indique que la page de consignes ouvre une copie personnalisée du TPM ou du TCM. */
  customMathAssessment?: true
  /** Indique que la page de consignes ouvre une copie personnalisée du TPF ou du TCF. */
  customFrenchAssessment?: true
  /** Format transmis à la génération des deux exemplaires A5. */
  worksheetPaper?: 'a5'
  /** Types d’exercices supplémentaires sur la même feuille A4. */
  extraBlocks?: ExerciseBlock[]
}

export type WorksheetDocument = {
  kind: 'oral' | 'written'
  title?: string
  text: string
  audioSrc?: string
  interviewThemes?: readonly { label: string; focus: string }[]
  pqSteps?: readonly string[]
  pqReview?: { knowledge: readonly string[]; observed: readonly string[]; example: string }
  actionOffset?: number
  actions?: readonly {
    text: string
    image: { src: string; alt: string }
  }[]
}

export type WorksheetBlock = {
  fleQuestionStart?: number
  fleSupport?: 'only' | 'after'
  flePracticeRange?: import('@/fle/grammaire/questions').GrammarBatch
  geometryWorkshopPart?: 'figures' | 'clues'
  realMapPart?: 'map' | 'questions' | 'combined'
  realMapRotated?: boolean
  solidViewDoublePerspective?: boolean
  /** Original block index when manual page breaks distribute exercises across sheets. */
  sourceBlockIndex?: number
  /** Index du document si un exercice CE a été découpé en plusieurs supports. */
  sourceDocumentIndex?: number
  sourceQuestionCount?: number
  plainInstructionColors?: boolean
  exerciseIndex: number
  title: string
  instruction: string
  answerLineHeightPx?: number
  answerLineWidthPx?: number
  answerLineAutoWidth?: boolean
  items: MathItem[]
  compactColumns?: boolean
  columns: number
  questionGapPx?: number
  questionPaddingPx?: number
  activityLayout?: import('./activity-spacing').ActivityLayout
  perimeterOutlineColor?: PerimeterOutlineColor
  columnGapPx?: number
  columnPaddingPx?: number
  exerciseType: string
  intervalStep?: number
  soutienSourceWords?: Pick<ExerciseBlock, 'soutienExcludeWords' | 'soutienType1Words' | 'soutienType5Words' | 'soutienType5Articles'>
  /** Photo et paragraphes successifs qui l’habillent, dans la tranche de la feuille. */
  logistiqueWrappedFigures?: { start: number; end: number; placement: 'gauche' | 'droite' }[]
  /** Schéma et tableau photographique du module 101 sur la même page. */
  logistiqueHistoryComparison?: boolean
  /** Nombre de notions de la source, avant pagination du tableau du glossaire. */
  logistiqueGlossaryLength?: number
  /** Titre FALC repris quand son texte ou son schéma passe sur une autre feuille. */
  logistiqueFalcContinuation?: Extract<GrammarTheoryBlock, { kind: 'heading' }>
  /** Disposition imprimée des listes et tableaux A5, avec l’index du bloc d’origine. */
  logistiqueSourceItemCount?: number
  logistiqueTheorySlices?: { sourceIndex: number; theoryBlock?: GrammarTheoryBlock;
    subquestionRange?: import('@/logistique/tables').LogistiqueTableRange; isLast: boolean }[]
  /** Index des questions dont le contexte figure juste avant, sur une page de suite. */
  logistiqueDetachedNarratives?: number[]
  /** Points par question (propagé depuis ExerciseBlock). */
  pointsPerQuestion?: number
  correctionInstruction?: string
  correctionPosition?: 'after'
  /**
   * Poids de toutes les questions de l’exercice, posé sur la première feuille
   * d’un saut de page. Le badge affiche cette somme ; les feuilles suivantes
   * ne répètent ni le total, ni le titre, ni la consigne.
   * `undefined` dans le tableau = barème courant.
   */
  pointsWeights?: Array<number | undefined>
  givens?: AlgebraGiven[]
  document?: WorksheetDocument
  problemDraftGrids?: boolean[]
  problemHelp?: boolean
  problemTextLevel?: ProblemTextLevel
  additionMentalVariant?: import('./arithmetic-pictures').AdditionMentalVariant
  problemChoiceFormat?: import('./problem-study').ProblemChoiceFormat
  frisePalette?: import('@/logique/frise').FrisePalette
  formulaireLetterGrid?: boolean
  /** TCM CFR exercices 26 et 27 : forme affichée comme aide. */
  geoFigureHelp?: boolean
  /** TCM CSC exercices 1 à 3 : vitesse Denise de la consigne audio. */
  deniseRate?: '-25%' | '-35%' | '-50%'
  /** Largeur du trait inline (px), propagée depuis ExerciseBlock. */
  inlineBlankPx?: number
  oralAnswerModes?: Array<'qcm' | 'text' | 'images'>
  tcfFormModes?: Array<'qcm_texte' | 'qcm_image' | 'lignes' | undefined>
  tcfPageBreakAfter?: boolean[]
  tcfQuestionPageBreakBefore?: number[]
  /**
   * Décalage des index d’items vers la PageConfig d’origine
   * (feuilles « suite » CO/TCF).
   */
  itemOffset?: number
  /** Deux feuilles imprimées pour une même notion. Le contenu éditable reste dans le même item. */
  mathStudyPage?: 1 | 2 | 3
  /** Nombre max de questions distinctes dans la banque du document tiré (CO/CE). */
  bankQuestionCap?: number
  grammarPageBreakAfterQuestionIds?: string[]
  /**
   * Audios du corrigé (à droite du titre Exercice N).
   * Figés à la génération pour survivre aux feuilles « suite » sans item support.
   */
  corrigeAudios?: string[]
}

export type WorksheetPage = PageConfig & {
  fleNumbering?: { title:string, exercises?:number[] }
  logistiqueCompactWording?: true
  title: string
  instruction: string
  items: MathItem[]
  blocks: WorksheetBlock[]
  /** Valeurs partagées (ex. t = 3) pour les évaluations d'expressions. */
  givens?: AlgebraGiven[]
  /** Index de la PageConfig d’origine (aperçu multi-feuilles / suite). */
  configIndex?: number
  /** Feuille de suite (questions débordantes). */
  isContinuation?: boolean
  /** Feuille d’exercices dont la hauteur des rangées peut servir à repaginer l’algèbre. */
  measureMathRows?: boolean
  /** Feuille dédiée à un document de compréhension écrite illustré. */
  cePosterSheet?: boolean
  /** Orientation de la feuille dédiée, selon les proportions du document. */
  cePosterLandscape?: boolean
}
