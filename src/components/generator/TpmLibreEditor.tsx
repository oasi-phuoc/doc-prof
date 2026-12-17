import { ActivityCheckIcon } from './ActivityCheckIcon'
import { PARK_PERIMETER, PARK_PERIMETER_VARIANTS } from '@/math/park-perimeter'
import { parkScenesForVariant } from '@/math/park-perimeter-scenes'
import { isometryItems, isometryModelsFor } from '@/math/isometry'
import { DECIMAL_PLACE_VALUE, FRACTION_CHOICE_TRACK, fractionChoiceTracksAreDistinct } from '@/math/worksheet-practice'
import { NumberEntry } from '@/components/generator/NumberEntry'
import { ActivityInstruction, ActivityQuestions, QuestionLockIcon, QuestionRemoveIcon, UnlockedQuestionsRefresh } from './ActivityQuestions'
import { updateInlineCalculation, type InlineCalculation } from '@/components/generator/libre/arithmetic'
import { updateColumnCalculation } from '@/components/generator/libre/column-calculation'
/**
 * Éditeur libre TPM / TCM CFR / TCM CSC :
 * Numérotation à gauche, champs à droite et corrigés en lecture seule.
 */
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { TcmCscFields } from './TcmCscFields'
import { hasCscFields } from '@/tcm-csc/recalculate'
import type { AlgebraGiven, ArithOp, ExerciseBlock, Figure, FigureDims, MathItem, MissingPos } from '@/math/types'
import { fmt } from '@/math/column-arith'
import { matchingArithmeticTotal } from '@/math/illustrated-arithmetic'
import { isScoredItem } from '@/tpm/test'
import type { ShapeKind } from '@/components/math/FractionShape'
import {
  buildSymmetryFigure,
  SYMMETRY_FIGURE_LABELS,
  SYMMETRY_TEMPLATES,
  type SymRotation,
} from '@/tcm-cfr/symetrie'
import {
  METRO_MAPS,
  allMetroCells,
  buildMetroQuestion,
  generateMetroQuestions,
  hydrateMetroQuestion,
  inferMetroQuestionKind,
  metroCrossingWarning,
  metroMapLabel,
  type MetroQuestion,
  type MetroQuestionKind,
} from '@/tcm-cfr/metro'
import {
  COUNT_ICON_OPTIONS,
  countIconMeta,
  rebuildCountIconsItem,
} from '@/math/count-icons'
import { createRng, int, randomSeed } from '@/math/rng'
import { generateItems } from '@/math/generate-items'
import type { CountIconKind } from '@/math/types'
import { RefreshIcon } from '@/components/generator/WorksheetSheet'
import { fractionPartsFromItem, fractionTermFr } from '@/tpm/fraction-words'
import { hasMeasureDims, recalcTpmLibreItem } from '@/tpm/libre-recalc'
import { DIGIT_PLACE_LABELS, availableDigitPlaces } from '@/math/digit-positions'
import { numberQuestion } from './libre/number-notation'
import { numberSequence } from './libre/number-sequence'
import { withWorksheetPractice } from '@/math/libre-worksheet-practice'
import { DIVISION_MOSAIC, editMosaicCalculation } from '@/math/product-mosaic'
import { buildDecompose, decomposeAnswer, decomposeError } from '@/math/decompose'
import { algebraProblemOptions, rollAlgebraProblem } from '@/math/word-problems'
import type { ProblemValueBounds } from '@/math/problem-number-source'
import { groupedProblemItems, groupedProblemOperationFilter, groupedProblemOptions, isGroupedProblem } from '@/math/grouped-problems'
import { geometryStoryItems, geometryStoryOptions, isGeometryStoryProblem } from '@/math/geometry-story-problems'
import { listFalcProblems, withoutWrittenProblemTitle } from '@/math/falc-problems'
import { COMPLEX_PROBLEMS, complexProblemItems, complexProblemOptions } from '@/math/complex-problems'
import { redrawShortProblem, shortProblemOptions } from '@/math/short-problems'
import { isWrittenProblem } from '@/math/problem-help'
import { problemReadingText, problemTextLevelFor } from '@/math/problem-statement'
import { problemNumberSource } from '@/math/problem-number-source'
import { opTableAnswer, opTableCell, opTableError } from '@/math/op-table'
import { mulAudioParts, numberAudioParts } from '@/tcm-cfr/audio-nombres'
import { clampFracShapeCfr } from '@/math/fraction-shapes'
import { FIGURE_PROPERTIES, schoolFigureChoices } from '@/math/figures-school'
import { numericExerciseFields } from '@/math/libre-numeric-exercises'
import { constructionEditor, type MathEditorModel } from '@/math/libre-constructions'
import { problemNumberEditor, textExerciseEditor } from '@/math/libre-text-exercises'
import { spatialExerciseEditor } from '@/math/libre-spatial-exercises'
import { isSchoolAlgebraExercise, isSharedExpression, updateSchoolAlgebra } from '@/math/libre-algebra'
import { geometryImageChoices } from '@/math/geometry-practice'
import { MASS_CONVERSION_UNITS } from '@/math/conversions'
import { compositeTemplateItem, compositeTemplateLabels } from '@/math/perimetre-compose'
import { COORD_SHAPE_LABEL, COORD_SHAPES, formatCellCoord } from '@/math/coord-reperage'
import {
  CONVERT_FAMILY_OPTIONS,
  convertValue,
  inferConvertFamily,
  unitSelectOptions,
  unitsForFamily,
  type ConvertFamily,
} from '@/tpm/convert-units'
import { parseFrNumber, parseRelatifNumber, parseRelatifPrompt } from '@/tpm/libre-parse'
import {
  equationKindForTemplate,
  equationTemplateById,
  fillEquationTemplateWithVars,
  TPM_EQUATIONS_Q1,
  TPM_EQUATIONS_Q2,
} from '@/tpm/equations'
import {
  evaluerKindForTemplate,
  evaluerTemplateById,
  fillEvaluerTemplateWithVars,
  TPM_EVALUER_Q1,
  TPM_EVALUER_Q2,
} from '@/tpm/evaluer'
import {
  fillPrioriteTemplate,
  fillPrioriteTemplateWithVars,
  prioriteKeysInPattern,
  prioriteTemplateById,
  TPM_PRIORITE_FRAC_POW,
  TPM_PRIORITE_OPS,
} from '@/tpm/priorite'
import {
  fillReduireQ1WithVars,
  fillReduireQ2WithVars,
  reduireTemplateById,
  TPM_REDUIRE_Q2,
} from '@/tpm/reduire'
import { TPM_PROPORTION_KG_TEMPLATES } from '@/tpm/proportion-kg'
import {
  isCfrProblemExercise,
  problemOptionsForExercise,
  rebuildProblemItems,
  rollProblemItems,
} from '@/tcm-cfr/problems'
import {
  applyNamedFigure,
  NAMED_FIGURE_OPTIONS,
  namedFigureKey,
} from '@/tpm/libre-recalc'

const NUM_1_100_LIST_ID = 'tpm-libre-num-1-100'
const NUM_1_100_OPTIONS = Array.from({ length: 100 }, (_, i) => String(i + 1))
const NUM_1_12_LIST_ID = 'tpm-libre-num-1-12'
const NUM_1_12_OPTIONS = Array.from({ length: 12 }, (_, i) => String(i + 1))

function normalizeQuestionPoints(value: number): number | undefined {
  return Number.isFinite(value) ? Math.round(Math.max(0, Math.min(100, value)) * 2) / 2 : undefined
}

/** Graine locale pour re-tirer un problème choisi en mode libre. */
let libreProblemRoll = 1

function clampInt1to100(n: number): number {
  return Math.max(1, Math.min(100, Math.round(n)))
}

function clampInt1to12(n: number): number {
  return Math.max(1, Math.min(12, Math.round(n)))
}

/** Facteurs a×b (ex. 2 : tables 1–12) depuis left/right ou les fichiers audio. */
function mulFactorsFromItem(item: MathItem): { a: number; b: number } {
  const left = parseFrNumber(item.left ?? '')
  const right = parseFrNumber(item.right ?? '')
  if (left != null && right != null) {
    return { a: clampInt1to12(left), b: clampInt1to12(right) }
  }
  const nums = (item.audioParts ?? [])
    .map((p) => {
      const m = /\/nombre\/(\d+)\.mp3$/.exec(p)
      return m ? Number(m[1]) : null
    })
    .filter((n): n is number => n != null && n >= 1 && n <= 12)
  if (nums.length >= 2) return { a: nums[0]!, b: nums[nums.length - 1]! }
  return { a: 2, b: 2 }
}

const OPS: ArithOp[] = ['+', '−', '×', '÷']
const FRAC_KINDS: { value: ShapeKind; label: string }[] = [
  { value: 'rect', label: 'rectangle' },
  { value: 'square', label: 'carré' },
  { value: 'triangle', label: 'triangle' },
  { value: 'circle', label: 'cercle' },
  { value: 'semicircle', label: 'demi-cercle' },
  { value: 'quartercircle', label: 'quart de cercle' },
  { value: 'hexagon', label: 'hexagone' },
]

/** Corrigé / réponse : cadre gris non modifiable. */
function CorrigeBox({
  value,
  ariaLabel,
  wide,
  compact,
}: {
  value: string
  ariaLabel: string
  wide?: boolean
  compact?: boolean
}) {
  return (
    <div
      className={`libre-corrige-box${wide ? ' is-wide' : ''}${compact ? ' is-num' : ''}`}
      aria-label={ariaLabel}
      role="status"
    >
      {value?.trim() ? value : '\u00a0'}
    </div>
  )
}

function LineInput({
  value,
  onChange,
  ariaLabel,
  wide,
  answer,
  compact,
}: {
  value: string
  onChange: (v: string) => void
  ariaLabel: string
  wide?: boolean
  /** Corrigé : affichage gris, non éditable. */
  answer?: boolean
  compact?: boolean
}) {
  if (answer) {
    return <CorrigeBox value={value} ariaLabel={ariaLabel} wide={wide} compact={compact} />
  }
  return (
    <input
      className={`libre-line-input${wide ? ' is-wide' : ''}${compact ? ' is-num' : ''}`}
      type="text"
      value={value}
      aria-label={ariaLabel}
      onChange={(e) => onChange(e.target.value)}
    />
  )
}

/**
 * Champ nombre : brouillon local (effacement / retour arrière possibles).
 * Au blur ou à la touche Entrée, une saisie numérique vide prend la valeur 1.
 */
function NumInput({
  value,
  onCommit,
  ariaLabel,
  compact,
  wide,
  min,
  max,
  step = 1,
  applyWhileTyping = false,
  transient,
  validate,
  listId,
}: {
  value: string
  onCommit: (next: string) => void
  ariaLabel: string
  compact?: boolean
  wide?: boolean
  min?: number
  max?: number
  step?: number
  applyWhileTyping?: boolean
  transient?: { value?: string; write: (value: string | null) => void }
  validate?: (value: number) => string | undefined
  /** datalist partagée (ex. 1–100) : choisir ou saisir. */
  listId?: string
}) {
  const [draft, setDraft] = useState(value)
  const inputRef = useRef<HTMLInputElement>(null)
  const displayed = transient?.value ?? draft
  const number = parseFrNumber(displayed)
  const error = applyWhileTyping && number !== null && number >= (min ?? -Infinity) && displayed !== value
    ? validate?.(number) : undefined

  useEffect(() => {
    if (!applyWhileTyping || document.activeElement !== inputRef.current) setDraft(value)
  }, [applyWhileTyping, transient?.value, value])

  const update = (raw: string, commit: boolean, finish = false) => {
    const entered = parseFrNumber(raw) ?? 1
    if (!finish && min !== undefined && entered < min) {
      setDraft(raw.replace('.', ','))
      transient?.write(null)
      return
    }
    const bounded = Math.min(max ?? Infinity, Math.max(min ?? -Infinity, entered))
    const next = step > 1 && min !== undefined
      ? Math.min(max ?? Infinity, min + Math.round((bounded - min) / step) * step) : bounded
    const text = next === entered && raw ? raw.replace('.', ',') : fmt(next)
    setDraft(text)
    if (!commit) return
    const error = validate?.(next)
    transient?.write(error ? text : null)
    if (!error && text !== value) onCommit(text)
  }

  const input = (
    <NumberEntry
      ref={inputRef}
      className={`pill-input libre-number-input${wide ? ' is-wide' : ''}${compact ? ' is-num' : ''}`}
      inputMode="decimal"
      lang="fr-CH"
      list={listId}
      min={min}
      max={max}
      step={step}
      value={displayed.replace(/[\s'’]/g, '').replace(/^\+/, '').replace(/^−/, '-').replace(',', '.')}
      aria-label={ariaLabel}
      aria-invalid={error ? true : undefined}
      data-applied-value={applyWhileTyping ? value : undefined}
      onChange={event => update(event.currentTarget.value, applyWhileTyping)}
      onBlur={({ currentTarget }) => {
        if (currentTarget.validity.badInput) setDraft(value)
        else if (!applyWhileTyping || currentTarget.valueAsNumber !== parseFrNumber(value)) {
          update(currentTarget.value, true, true)
        }
      }}
      onKeyDown={(event) => {
        if (event.key !== 'Enter') return
        event.preventDefault()
        event.currentTarget.blur()
      }}
    />
  )

  return (
    <>
      {input}
      {error && <small className="libre-field-error" role="alert">{error}</small>}
    </>
  )
}

/** Suite de nombres : un champ par nombre, + pour ajouter, × pour retirer. */
function NumberListEditor({
  values,
  onChange,
  ariaLabel,
  min = 1,
  max = 12,
  live,
}: {
  values: string[]
  onChange: (next: string[]) => void
  ariaLabel: string
  min?: number
  max?: number
  live?: {
    fixedLength: boolean
    field: (index: number) => ReturnType<typeof transientInput>
    validate: (value: number, index: number) => string | undefined
  }
}) {
  const list = values.length > 0 ? values : ['']
  const numbers = new Set(list.map(parseFrNumber))
  return (
    <div className="libre-number-list" role="group" aria-label={ariaLabel}>
      {list.map((v, i) => (
        <span key={i} className="libre-number-chip">
          <NumInput
            compact
            value={v}
            ariaLabel={`${ariaLabel} ${i + 1}`}
            applyWhileTyping={Boolean(live)}
            transient={live?.field(i)}
            validate={live ? (value) => live.validate(value, i) : undefined}
            onCommit={(next) => {
              const copy = [...list]
              copy[i] = next
              onChange(copy)
            }}
          />
          {!live?.fixedLength && <button
            type="button"
            className="libre-num-remove"
            aria-label={`Supprimer le nombre ${i + 1}`}
            disabled={list.length <= min}
            onClick={() => {
              list.forEach((_, position) => live?.field(position)?.write(null))
              onChange(list.filter((_, j) => j !== i))
            }}
          >
            ×
          </button>}
        </span>
      ))}
      {!live?.fixedLength && <button
        type="button"
        className="libre-num-add"
        aria-label="Ajouter un nombre"
        disabled={list.length >= max}
        onClick={() => {
          let fresh = 0
          if (live) while (numbers.has(fresh)) fresh += 1
          onChange([...list, live ? String(fresh) : ''])
        }}
      >
        +
      </button>}
    </div>
  )
}

function LineSelect({
  value,
  onChange,
  options,
  ariaLabel,
}: {
  value: string
  onChange: (v: string) => void
  options: { value: string; label: string }[]
  ariaLabel: string
}) {
  return (
    <select
      className="libre-line-input is-select"
      value={value}
      aria-label={ariaLabel}
      onChange={(e) => onChange(e.target.value)}
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  )
}

function Field({
  label,
  children,
}: {
  label?: string
  children: ReactNode
}) {
  return (
    <label className="libre-field is-line">
      {label ? <span>{label}</span> : null}
      {children}
    </label>
  )
}

const EQUATION_TEMPLATE_LABELS = new Map<string, string>()
function equationTemplateLabel(t: { id: string; build: (rng: ReturnType<typeof createRng>) => { equation: string } }): string {
  const cached = EQUATION_TEMPLATE_LABELS.get(t.id)
  if (cached) return cached
  const label = `${t.id} — ${t.build(createRng(t.id.length * 1009 + 17)).equation}`
  EQUATION_TEMPLATE_LABELS.set(t.id, label)
  return label
}

/** Complète problemTemplateId / problemVars pour ex.32–34 (et 28) si absents. */
function hydrateAlgebraTemplateItem(item: MathItem, exerciseType: string, index: number): MathItem {
  const needs =
    !item.problemTemplateId ||
    !item.problemVars ||
    Object.keys(item.problemVars).length === 0 ||
    !item.problemVarDefs?.length
  if (!needs) return item

  if (exerciseType === 'tpm-expressions-reduire' || item.labels?.includes('reduire')) {
    const isQ2 =
      item.labels?.includes('q2') ||
      (item.problemTemplateId != null && item.problemTemplateId !== 'sum') ||
      (item.prompt ?? '').includes('·')
    if (isQ2) {
      const tpl = reduireTemplateById(item.problemTemplateId ?? '') ?? TPM_REDUIRE_Q2[index % TPM_REDUIRE_Q2.length]!
      return (
        fillReduireQ2WithVars(tpl, {
          k0: tpl.slots[0] === 'paren' ? 1 : 0,
          k1: tpl.slots[1] === 'paren' ? 1 : 0,
          k2: tpl.slots[2] === 'paren' ? 1 : 0,
          c0: 5,
          c1: 4,
          c2: 2,
          c0a: 3,
          c0b: 2,
          c1a: 3,
          c1b: 2,
          c2a: 3,
          c2b: 2,
          p0: 0,
          p1: 1,
          p2: tpl.slots[2] === 'const' ? -1 : 0,
          nLetters: 3,
          L0: 0,
          L1: 1,
          L2: 2,
          ...(item.problemVars ?? {}),
        }) ?? item
      )
    }
    return (
      fillReduireQ1WithVars({
        n: 4,
        L0: 0,
        L1: 1,
        t0: 3,
        t1: -2,
        t2: 5,
        t3: 1,
        p0: 0,
        p1: 0,
        p2: 1,
        p3: -1,
        ...(item.problemVars ?? {}),
      }) ?? item
    )
  }

  if (exerciseType === 'tpm-equations' || item.labels?.includes('equations')) {
    const kind =
      item.labels?.includes('q2') || (item.problemTemplateId ?? '').startsWith('q2') || index === 1
        ? 'q2'
        : 'q1'
    const pool = kind === 'q2' ? TPM_EQUATIONS_Q2 : TPM_EQUATIONS_Q1
    const tpl = equationTemplateById(item.problemTemplateId ?? '') ?? pool[0]!
    const built =
      fillEquationTemplateWithVars(tpl, item.problemVars ?? {}) ??
      tpl.build(createRng(index * 997 + 13))
    const keys = Object.keys(built.vars).sort((a, b) => a.localeCompare(b))
    return {
      ...item,
      problemTemplateId: tpl.id,
      problemVars: built.vars,
      problemVarDefs: keys.map((k) => ({
        key: k,
        label: k === 'x' ? 'Solution x' : `Paramètre ${k}`,
        editOn: 'both' as const,
      })),
      labels: ['equations', kind],
      prompt: built.equation,
      development: built.development,
      operations: built.operations,
      calcAnswer: built.development.join('\n'),
      responseAnswer: `x = ${fmt(built.x)}`,
      answer: fmt(built.x),
      unknowns: ['x'],
    }
  }

  if (exerciseType === 'tpm-expressions-evaluer' || item.labels?.includes('evaluer')) {
    const kind =
      item.labels?.includes('q2') || (item.problemTemplateId ?? '').startsWith('q2') || index === 1
        ? 'q2'
        : 'q1'
    const pool = kind === 'q2' ? TPM_EVALUER_Q2 : TPM_EVALUER_Q1
    const tpl = evaluerTemplateById(item.problemTemplateId ?? '') ?? pool[index % pool.length]!
    const letters = (item.unknowns?.length === 3
      ? (item.unknowns as [string, string, string])
      : ['x', 'y', 'z']) as [string, string, string]
    const baseVars: Record<string, number> = {
      [letters[0]]: 3,
      [letters[1]]: -2,
      [letters[2]]: 4,
      a: 2,
      b: 3,
      c: 4,
      d: 5,
      e: 2,
      f: 3,
      ...(item.problemVars ?? {}),
    }
    const filled = fillEvaluerTemplateWithVars(tpl, letters, baseVars, false)
    if (!filled) return item
    const coefKeys = Object.keys(filled.vars).filter((k) => 'abcdefghij'.includes(k))
    const letterKeys = [...filled.letters]
    const keys = [...coefKeys, ...letterKeys]
    return {
      ...item,
      problemTemplateId: tpl.id,
      problemVars: filled.vars,
      problemVarDefs: keys.map((k) => ({
        key: k,
        label: letterKeys.includes(k) ? `Valeur ${k}` : `Coeff. ${k}`,
        editOn: 'both' as const,
      })),
      unknowns: letterKeys,
      labels: ['evaluer', kind],
      prompt: filled.prompt,
      answer: filled.answer,
      development: filled.development,
      calcAnswer: filled.development.join('\n'),
    }
  }

  if (exerciseType === 'tpm-priorite-ops' || item.labels?.includes('priorite')) {
    const byId = prioriteTemplateById(item.problemTemplateId ?? '')
    const kind =
      byId?.kind ??
      (item.labels?.includes('frac-pow') || index === 1 ? 'frac-pow' : 'ops')
    const pool = kind === 'frac-pow' ? TPM_PRIORITE_FRAC_POW : TPM_PRIORITE_OPS
    const tpl = byId && pool.some((t) => t.id === byId.id) ? byId : pool[0]!
    const filled =
      fillPrioriteTemplateWithVars(tpl, item.problemVars ?? {}) ??
      fillPrioriteTemplate(tpl, createRng(index * 1009 + 28))
    if (!filled) return item
    const keys = prioriteKeysInPattern(tpl.pattern)
    return {
      ...item,
      problemTemplateId: tpl.id,
      problemVars: Object.fromEntries(keys.map((k) => [k, filled.vars[k] ?? 2])),
      problemVarDefs: keys.map((k) => ({
        key: k,
        label: 'pqr'.includes(k) ? `Exposant ${k}` : `Valeur ${k}`,
        editOn: 'both' as const,
      })),
      labels: ['priorite', tpl.kind],
      prompt: filled.prompt,
      answer: filled.answer,
      development: filled.development,
      calcAnswer: filled.development.join('\n'),
    }
  }

  return item
}

type TransientArithmeticInputs = {
  fields: Record<string, string>
  write: (id: string, value: string | null) => void
}

function transientInput(transient: TransientArithmeticInputs | undefined, item: MathItem, field: string) {
  if (!transient || !item.libreId) return undefined
  const id = `${item.libreId}:${field}`
  return { value: transient.fields[id], write: (value: string | null) => transient.write(id, value) }
}

function isInlineOperation(item: MathItem, exerciseType: string): item is MathItem & Required<Pick<MathItem, 'op' | 'a' | 'b'>> {
  return item.layout === 'inline' && Boolean(item.op) && item.a != null && item.b != null &&
    !exerciseType.includes('ex11') && !item.labels?.includes('relatif') &&
    !item.labels?.some((label) => label.startsWith('frac-')) &&
    exerciseType !== 'tpm-relatifs-ops' && exerciseType !== 'tpm-fractions-mixte' &&
    !/\/\s*\d/.test(item.prompt ?? '')
}

type ParkSelection = Pick<ExerciseBlock, 'numeracyVariant' | 'parkPerimeterScene'>

function ParkQuestionFields({ settings, change }: { settings: ParkSelection; change: (selection: ParkSelection) => void }) {
  const variant = settings.numeracyVariant ?? 'terrain'
  const plans = parkScenesForVariant(variant)
  const plan = plans.find(({ id }) => id === settings.parkPerimeterScene)
  return <>
    <Field label="Question">
      <LineSelect ariaLabel="Question sur le parc" value={variant}
        options={Object.entries(PARK_PERIMETER_VARIANTS).map(([value, label]) => ({ value, label }))}
        onChange={value => change({ numeracyVariant: value,
          parkPerimeterScene: parkScenesForVariant(value).find(({ id }) => id === plan?.id)?.id })} />
    </Field>
    <Field label="Plan">
      <LineSelect ariaLabel="Plan du parc" value={plan?.id ?? ''}
        options={[{ value: '', label: 'Aléatoire' }, ...plans.map(({ id, label }) => ({ value: id, label }))]}
        onChange={value => change({ numeracyVariant: variant, parkPerimeterScene: value || undefined })} />
    </Field>
  </>
}

type ProblemSettings = ParkSelection & Pick<ExerciseBlock, 'geometryWorkshopVariant' | 'problemSelection' | 'difficulty' | 'problemTextLevel'>

function ValidateQuestion({ number }: { number: number }) {
  const [validated, setValidated] = useState(false)
  useEffect(() => {
    if (!validated) return
    const timer = setTimeout(() => setValidated(false), 1500)
    return () => clearTimeout(timer)
  }, [validated])
  return <button type="button" className="libre-item-reroll validate-question" data-validated={validated}
    aria-label={`Valider la question ${number}`} title="Valider les valeurs"
    onPointerDown={event => event.preventDefault()}
    onClick={event => {
      const card = event.currentTarget.closest('.libre-item-card')
      if (!card) return
      // Les champs non immédiats appliquent le brouillon à la sortie du champ, comme avec Entrée.
      const active = document.activeElement
      if (active instanceof HTMLElement && card.contains(active)) active.blur()
      requestAnimationFrame(() => {
        if (!card.isConnected) return
        const invalid = card.querySelector<HTMLElement>('[aria-invalid="true"], input:invalid, [role="alert"]')
        if (invalid) invalid.focus()
        setValidated(!invalid)
      })
    }}>
    <ActivityCheckIcon />
    <span className="visually-hidden" role="status">{validated ? 'Valeurs validées' : ''}</span>
  </button>
}

export function TpmLibreEditor({
  instruction,
  items,
  givens,
  exerciseType,
  problemSettings,
  problemDecimalPlaces,
  problemBounds,
  liveArithmetic = false,
  fixedTest = false,
  assessmentPoints,
  onChangeQuantity,
  onChangeParkQuestion,
  onRegenerate,
  maxQuestions,
  transient,
  onChangeInstruction,
  onChangeItems,
}: {
  instruction: string
  items: MathItem[]
  givens?: AlgebraGiven[]
  exerciseType: string
  problemSettings?: ProblemSettings
  problemDecimalPlaces?: number
  problemBounds?: ProblemValueBounds
  liveArithmetic?: boolean
  fixedTest?: boolean
  assessmentPoints?: number
  onChangeParkQuestion?: (selection: ParkSelection) => void
  onChangeQuantity?: (index: number, key: string, value: number) => void
  onRegenerate?: (target?: string | readonly string[]) => void
  maxQuestions?: number
  transient?: TransientArithmeticInputs
  onChangeInstruction: (value: string) => void
  onChangeItems: (items: MathItem[]) => void
}) {
  const canSetPoints = assessmentPoints !== undefined && assessmentPoints > 0
  const patch = (index: number, next: MathItem) => {
    if (liveArithmetic && next.geoDualPads && next.dims !== items[index]?.dims) {
      const recalculated = recalcTpmLibreItem(next, exerciseType)
      const invalidDims = Object.values(next.dims ?? {}).some((value) => typeof value === 'number' && value <= 0)
      if (invalidDims || recalculated.propertyLines?.some(({ answer }) => /^(?:[-−]|0(?:[,.]0+)?\s)/.test(answer))) {
        window.alert('Vérifiez que toutes les dimensions et les mesures calculées sont positives.')
        return
      }
      next = recalculated
    }
    onChangeItems(items.map((item, i) => i === index ? {
      ...next, libreId: next.libreId ?? item.libreId, libreLocked: next.libreLocked ?? item.libreLocked,
    } : item))
  }

  const rerollItem = (index: number) => {
    if (onRegenerate) {
      const item = items[index]
      if (item?.libreId && !item.libreLocked) onRegenerate(item.libreId)
      return
    }
    const seed = randomSeed()
    const practice = items[index]?.isometry
    if (practice) {
      const used = new Set(items.map(item => item.isometry?.modelId))
      const next = isometryItems(exerciseType, items.length + 1, createRng(seed), practice.variant, practice.reflectionAxis)
        ?.items.find(item => !used.has(item.isometry?.modelId))
      if (next) patch(index, { ...next, points: items[index]?.points })
      return
    }
    if (isGroupedProblem(exerciseType)) {
      const [next] = groupedProblemItems(exerciseType, 1, createRng(seed), 'facile', undefined, problemDecimalPlaces, problemBounds)
      if (next) patch(index, { ...next, points: items[index]?.points })
      return
    }
    if (isGeometryStoryProblem(exerciseType)) {
      const used = new Set(items.map(item => item.problemTemplateId))
      const variant = items[index]?.geometryStory?.source.variant
      const candidates = geometryStoryItems(exerciseType, items.length + 1, createRng(seed), variant, undefined, storyRange(problemBounds))
      const next = candidates.find(item => item.geometryStory && !used.has(item.problemTemplateId))
        ?? candidates.find(item => item.problemTemplateId === items[index]?.problemTemplateId)
      if (next) patch(index, { ...next, points: items[index]?.points })
      return
    }
    const batch = generateItems(exerciseType, Math.max(items.length, index + 1), createRng(seed), 'moyen', undefined, undefined, seed)
    const next = batch[index]
    if (!next) return
    onChangeItems(items.map((item, i) => (i === index ? next : item)))
  }

  // Hydrate ex.28 / 32–34 : modèle + variables visibles dès l’ouverture du mode libre.
  useEffect(() => {
    if (
      exerciseType !== 'tpm-priorite-ops' &&
      exerciseType !== 'tpm-expressions-reduire' &&
      exerciseType !== 'tpm-expressions-evaluer' &&
      exerciseType !== 'tpm-equations'
    ) {
      return
    }
    let changed = false
    const next = items.map((item, index) => {
      const hydrated = hydrateAlgebraTemplateItem(item, exerciseType, index)
      if (hydrated !== item) changed = true
      return hydrated
    })
    if (changed) onChangeItems(next)
  }, [exerciseType, items, onChangeItems])

  function moveItem(index: number, offset: number) {
    const next = [...items]
    const [item] = next.splice(index, 1)
    if (!item) return
    next.splice(index + offset, 0, item)
    onChangeItems(next)
  }

  function duplicateItem(index: number) {
    const source = items[index]
    if (!source) return
    const copy = { ...source, libreId: crypto.randomUUID(), libreLocked: undefined }
    onChangeItems([...items.slice(0, index + 1), copy, ...items.slice(index + 1)])
  }

  const withProps = exerciseType.includes('ex16')
  const groupedProblem = liveArithmetic && isCfrProblemExercise(exerciseType)
  const canRegenerate = onRegenerate && items.some(({ libreLocked }) => !libreLocked) &&
    (!groupedProblem || items.every(({ libreLocked }) => !libreLocked))
  const inlineCalculations = items.every((item) => isInlineOperation(item, exerciseType))

  const onlyItem = liveArithmetic && items.length === 1 ? items[0] : undefined
  const objectModel = onlyItem && mathValueEditor(onlyItem, exerciseType)
  const objects = objectModel?.objects
  const sharedFields = objects && objectModel?.controls.flatMap((_, position) =>
    objects.groups.some(group => group.includes(position)) ? [] : [position])
  const questionPoints = (item: MathItem, index: number) => canSetPoints && isScoredItem(item) && (
    <label className="libre-field">
      <span>Points de la question {index + 1}</span>
      <NumberEntry className="pill-input" min={0} max={100} step={0.5}
        value={item.points ?? assessmentPoints} onChange={event => {
          const points = normalizeQuestionPoints(event.currentTarget.valueAsNumber)
          if (points !== undefined) patch(index, { ...item, points })
        }} />
    </label>
  )
  function selectionActions(selected: readonly MathItem[]) {
    const unlocked = selected.filter(({ libreLocked }) => !libreLocked)
    const scored = canSetPoints ? selected.filter(isScoredItem) : []
    const pointsValue = scored[0]?.points ?? assessmentPoints
    const mixedPoints = scored.some(({ points }) => (points ?? assessmentPoints) !== pointsValue)
    return (
      <div className="activity-question-batch">
        {scored.length > 0 && <label className="libre-field is-line">
          <span>Points par question notée de la sélection</span>
          <NumberEntry className="pill-input" min={0} max={100} step={0.5}
            value={mixedPoints ? '' : pointsValue} placeholder={mixedPoints ? 'Plusieurs valeurs' : undefined}
            onChange={(event) => {
              const points = normalizeQuestionPoints(event.currentTarget.valueAsNumber)
              if (points !== undefined) onChangeItems(items.map((item) => scored.includes(item) ? { ...item, points } : item))
            }} />
        </label>}
        <div className="libre-unit-actions" role="group" aria-label="Actions sur la sélection">
          <button type="button" className="button secondary small libre-batch-icon" disabled={!unlocked.length}
            aria-label="Verrouiller la sélection" title="Verrouiller la sélection"
            onClick={() => onChangeItems(items.map((item) => selected.includes(item) ? { ...item, libreLocked: true } : item))}>
            <QuestionLockIcon locked />
          </button>
          <button type="button" className="button secondary small libre-batch-icon" disabled={selected.length === unlocked.length}
            aria-label="Déverrouiller la sélection" title="Déverrouiller la sélection"
            onClick={() => onChangeItems(items.map((item) => selected.includes(item) ? { ...item, libreLocked: false } : item))}>
            <QuestionLockIcon locked={false} />
          </button>
          {onRegenerate && !groupedProblem && <button type="button" className="button secondary small libre-batch-icon" disabled={!unlocked.length}
            aria-label="Régénérer la sélection déverrouillée" title="Régénérer la sélection déverrouillée"
            onClick={() => onRegenerate(unlocked.flatMap(({ libreId }) => libreId ? [libreId] : []))}>
            <RefreshIcon />
          </button>}
          {!fixedTest && <button type="button" className="button secondary small libre-batch-icon"
            disabled={!unlocked.length || unlocked.length === items.length}
            aria-label="Supprimer la sélection déverrouillée" title="Supprimer la sélection déverrouillée"
            onClick={() => {
              if (window.confirm(`Supprimer les questions déverrouillées de la sélection (${unlocked.length}) ?`)) {
                onChangeItems(items.filter((item) => !unlocked.includes(item)))
              }
            }}><QuestionRemoveIcon /></button>}
        </div>
      </div>
    )
  }

  return (
    <div className="quad-libre-block tpm-libre-editor">
      <div className="activity-content-heading">
        <b>Questions</b>
        {canRegenerate && <UnlockedQuestionsRefresh onClick={() => onRegenerate?.()} />}
      </div>
      {!liveArithmetic && (
        <p className="type-hint muted">
          Modifiez les nombres puis validez (✓). Les corrigés se recalculent.
          Le bouton sous le numéro tire d’autres nombres pour cette question.
        </p>
      )}
      <datalist id={NUM_1_100_LIST_ID}>
        {NUM_1_100_OPTIONS.map((n) => (
          <option key={n} value={n} />
        ))}
      </datalist>
      <datalist id={NUM_1_12_LIST_ID}>
        {NUM_1_12_OPTIONS.map((n) => (
          <option key={n} value={n} />
        ))}
      </datalist>
      <ActivityInstruction><label className="libre-field is-line">
        <span>Consigne</span>
        <textarea
          className="libre-line-input is-textarea"
          rows={2}
          value={instruction}
          onChange={(e) => onChangeInstruction(e.target.value)}
        />
      </label></ActivityInstruction>
      {liveArithmetic && isSharedExpression(exerciseType) && givens?.length ? (
        <fieldset>
          <legend>Valeurs communes des lettres</legend>
          <div className="libre-inline-triple">
            {givens.map(({ letter, value }, position) => (
              <Field label={letter} key={letter}>
                <NumInput compact value={fmt(value)} ariaLabel={'Valeur de ' + letter} min={-999} max={999} applyWhileTyping
                  validate={(value) => !Number.isInteger(value) || Math.abs(value) > 999
                    ? 'Choisissez un entier entre −999 et 999.' : undefined}
                  onCommit={(raw) => {
                    const next = parseFrNumber(raw)
                    if (next == null) return
                    const values = givens.map((given, i) => i === position ? { ...given, value: next } : given)
                    const updated = items.map((item) => updateSchoolAlgebra(item, exerciseType, item.prompt ?? '', values))
                    if (updated.every((item) => typeof item !== 'string')) onChangeItems(updated)
                  }} />
              </Field>
            ))}
          </div>
        </fieldset>
      ) : null}
      {onlyItem && objectModel && objects && objects.groups.length > 1 ? <>
        <div className="activity-content-heading">
          <b>{objects.title}</b>
          <button type="button" className="libre-item-reroll" aria-label="Verrou de l’exercice"
            title={onlyItem.libreLocked ? 'Déverrouiller l’exercice' : 'Verrouiller l’exercice'}
            aria-pressed={Boolean(onlyItem.libreLocked)} onClick={() => patch(0, { ...onlyItem, libreLocked: !onlyItem.libreLocked })}>
            <QuestionLockIcon locked={Boolean(onlyItem.libreLocked)} />
          </button>
        </div>
        {sharedFields?.length ? <MathValueFields model={objectModel} item={onlyItem} positions={sharedFields}
          transient={transient} onChange={next => patch(0, next)} /> : null}
        <ActivityQuestions items={objects.groups} objects={objects}
          className="libre-item-list is-tpm" question={(_, index) => ({ number: objects.labels?.[index] })}>
          {(positions, index) => {
            const picture = onlyItem.illustratedArithmetic
            const pair = picture?.kind === 'bubbles' || picture?.kind === 'fishing' ? picture.sums[index] : undefined
            return <li className="libre-item-card">
              <div className="libre-item-body">
                <b>{objects.label} {objects.labels?.[index] ?? index + 1}</b>
                <MathValueFields model={objectModel} item={onlyItem} positions={positions}
                  transient={transient} onChange={next => patch(0, next)} />
                {pair ? <Field label="Résultat"><CorrigeBox value={fmt(matchingArithmeticTotal(...pair, picture?.kind === 'fishing' ? picture.operation : undefined))}
                  ariaLabel={`Résultat du calcul ${index + 1}`} /></Field> : null}
              </div>
            </li>
          }}
        </ActivityQuestions>
        {questionPoints(onlyItem, 0)}
      </> :
      <ActivityQuestions items={items} className={`libre-item-list is-tpm${inlineCalculations ? ' is-inline-calculations' : ''}`}
        selectionActions={liveArithmetic ? selectionActions : undefined}
        question={(item, index) => ({
          id: item.libreId,
          locked: item.libreLocked,
          toggleLock: () => patch(index, { ...item, libreLocked: !item.libreLocked }),
          actions: {
            previous: liveArithmetic && !fixedTest && index > 0 ? () => moveItem(index, -1) : undefined,
            next: liveArithmetic && !fixedTest && index < items.length - 1 ? () => moveItem(index, 1) : undefined,
            duplicate: liveArithmetic && exerciseType !== FRACTION_CHOICE_TRACK && !fixedTest && (maxQuestions == null || items.length < maxQuestions)
              ? () => duplicateItem(index) : undefined,
            remove: liveArithmetic && !fixedTest && !item.libreLocked && items.length > 1
              ? () => onChangeItems(items.toSpliced(index, 1)) : undefined,
          },
        })}>
        {(item, index) => (
          <li key={item.libreId ?? `tpm-libre-${index}`} data-libre-id={item.libreId} className="libre-item-card is-tpm-row">
            <div className="libre-item-num-col">
              <span className="libre-item-num is-accent">{index + 1}.</span>
              <div className="question-value-actions">
                <ValidateQuestion number={index + 1} />
                {!groupedProblem && <button
                  type="button"
                  className="libre-item-reroll no-print"
                  aria-label={`Autres nombres pour la question ${index + 1}`}
                  title="Autres nombres au hasard"
                  disabled={Boolean(item.libreLocked)}
                  onClick={() => rerollItem(index)}
                >
                  <RefreshIcon />
                </button>}
              </div>
            </div>
            <div className="libre-item-body">
              {exerciseType === PARK_PERIMETER && problemSettings && onChangeParkQuestion &&
                <ParkQuestionFields settings={problemSettings} change={onChangeParkQuestion} />}
              {item.countingCase && onChangeQuantity ? <>
                {item.countingCase.quantityFields?.map(({ key, label, value, min, max, step, choices }) => (
                  <Field key={key} label={label}>
                    {choices ? <LineSelect value={String(value)} ariaLabel={label}
                      options={choices.map(choice => ({ value: String(choice), label: String(choice) }))}
                      onChange={selected => onChangeQuantity(index, key, Number(selected))} /> : (
                      <NumInput value={String(value)} ariaLabel={label} min={min} max={max} step={step}
                        onCommit={next => onChangeQuantity(index, key, Number(next))} />
                    )}
                  </Field>
                ))}
                <Field label="Corrigé"><CorrigeBox value={item.answer} ariaLabel={`Corrigé ${index + 1}`} /></Field>
              </> : renderFields(item, index, patch, withProps, exerciseType, onChangeItems, items, liveArithmetic, transient, fixedTest, givens, problemDecimalPlaces, problemBounds, problemSettings)}
              {questionPoints(item, index)}
            </div>
          </li>
        )}
      </ActivityQuestions>}
      {items.length === 0 ? (
        <p className="type-hint muted">Aucun item — générez d’abord un contenu.</p>
      ) : null}
    </div>
  )
}

const MEASURE_DIM_FIELDS: { key: keyof FigureDims; label: string }[] = [
  { key: 'side', label: 'Côté' },
  { key: 'length', label: 'Longueur' },
  { key: 'width', label: 'Largeur' },
  { key: 'base', label: 'Base' },
  { key: 'height', label: 'Hauteur' },
  { key: 'a', label: 'Côté a' },
  { key: 'b', label: 'Côté b' },
  { key: 'c', label: 'Côté c' },
  { key: 'top', label: 'Base a' },
  { key: 'bottom', label: 'Base b' },
  { key: 'radius', label: 'Rayon' },
  { key: 'diameter', label: 'Diamètre' },
  { key: 'd1', label: 'Diagonale d₁' },
  { key: 'd2', label: 'Diagonale d₂' },
]

const SCHOOL_FIGURES: { figure: Figure; label: string }[] = [
  { figure: 'square', label: 'carré' },
  { figure: 'rectangle', label: 'rectangle' },
  { figure: 'triangle', label: 'triangle' },
  { figure: 'trapezoid', label: 'trapèze' },
  { figure: 'parallelogram', label: 'parallélogramme' },
  { figure: 'rhombus', label: 'losange' },
  { figure: 'circle', label: 'cercle' },
  { figure: 'oval', label: 'ovale' },
  { figure: 'pentagon', label: 'pentagone' },
  { figure: 'cube', label: 'cube' },
  { figure: 'cuboid', label: 'pavé droit' },
  { figure: 'cylinder', label: 'cylindre' },
  { figure: 'cone', label: 'cône' },
  { figure: 'sphere', label: 'sphère' },
]

const POW_SUP = ['', '¹', '²', '³', '⁴'] as const
const POW_EXP_OPTS = [1, 2, 3, 4].map((n) => ({ value: String(n), label: String(n) }))
const PCT_OPTS = [10, 20, 25, 40, 60, 75, 80].map((n) => ({
  value: String(n),
  label: `${n} %`,
}))

function mathValueEditor(item: MathItem, exerciseType: string) {
  return constructionEditor(item, exerciseType) ?? textExerciseEditor(item, exerciseType) ?? spatialExerciseEditor(item, exerciseType)
}

function MosaicCalculationInput({ value, label, onCommit }: {
  value: string; label: string; onCommit: (next: string) => string | undefined
}) {
  const [draft, setDraft] = useState(value)
  const [error, setError] = useState<string>()
  useEffect(() => setDraft(value), [value])
  return <>
    <input className="libre-line-input" value={draft} aria-label={label} aria-invalid={Boolean(error)}
      onChange={event => { setDraft(event.target.value); setError(undefined) }}
      onBlur={() => { if (draft !== value) setError(onCommit(draft)) }}
      onKeyDown={event => { if (event.key === 'Enter') event.currentTarget.blur() }} />
    {error && <small className="type-hint" role="alert">{error}</small>}
  </>
}

function MathValueFields({ model, item, transient, onChange, positions = model.controls.map((_, index) => index) }: {
  model: MathEditorModel; item: MathItem; transient?: TransientArithmeticInputs
  onChange: (item: MathItem) => void; positions?: readonly number[]
}) {
  const drafts = model.useDrafts ? model.controls.map((_, index) => transientInput(transient, item, 'tracé-' + index)) : undefined
  const values = drafts?.map(draft => draft?.value === undefined ? null : parseFrNumber(draft.value))
  const commit = (next: MathItem) => {
    drafts?.forEach(draft => { if (draft?.value !== undefined) draft.write(null) })
    onChange(next)
  }
  return <div className="libre-inline-triple" data-property-shape={item.propertyShape} data-drawing-settings={item.numberDrawing && positions[0] === 0 || undefined}>
    {positions.map(position => {
      const { label, value, min, max, integer, options, step } = model.controls[position]!
      const pending = drafts?.[position]
      const pendingResult = options && pending?.value !== undefined
        ? model.change(position, Number(pending.value), values) : undefined
      return <Field key={position} label={label}>
        {options ? <><LineSelect value={pending?.value ?? String(value)} ariaLabel={label}
          options={options.map((label, index) => ({ label, value: String(index) }))}
          onChange={selected => {
            const next = model.change(position, Number(selected), values)
            if (typeof next === 'string') pending?.write(selected)
            else commit(next)
          }} />
          {typeof pendingResult === 'string' && <small className="libre-field-error" role="alert">{pendingResult}</small>}
        </> : (
          <NumInput compact value={fmt(value)} ariaLabel={label} applyWhileTyping
            min={min} max={max} step={step ?? (integer === false ? 0.01 : 1)}
            transient={transientInput(transient, item, 'tracé-' + position)}
            validate={number => {
              const next = model.change(position, number, values)
              return typeof next === 'string' ? next : undefined
            }}
            onCommit={raw => {
              const number = parseFrNumber(raw)
              if (number == null) return
              const next = model.change(position, number, values)
              if (typeof next !== 'string') commit(next)
            }} />
        )}
      </Field>
    })}
  </div>
}

function storyRange(bounds?: ProblemValueBounds) {
  if (bounds) return { min: bounds.min ?? 1, max: bounds.max ?? 30, decimals: false }
}

function redrawProblemValues(model: MathEditorModel, bounds?: ProblemValueBounds): MathItem | undefined {
  const rng = createRng(randomSeed())
  const ranges = model.controls.map(({ value, min, max, step = 1 }) => ({
    value, step,
    low: Math.ceil(Math.max(min ?? 0, bounds?.min ?? 0, value * .65 - step) / step - 1e-8),
    high: Math.floor(Math.min(max ?? Infinity, bounds?.max ?? Infinity, value * 1.35 + step) / step + 1e-8),
  }))
  for (let attempt = 0; attempt < 48; attempt++) {
    const values = ranges.map(({ value, step, low, high }) => low < high ? Number((int(rng, low, high) * step).toFixed(6)) : value)
    const changed = values.map((value, i) => Math.abs(value - ranges[i]!.value) > 1e-8 ? i : -1).filter(i => i >= 0)
    if (!changed.length) continue
    const position = changed[0]!
    const rebuilt = model.change(position, values[position]!, attempt < 32 ? values : undefined)
    if (typeof rebuilt !== 'string' && !/NaN|Infinity/u.test(rebuilt.calcAnswer ?? '')) return rebuilt
  }
}

function renderFields(
  item: MathItem,
  index: number,
  patch: (i: number, next: MathItem) => void,
  withProps: boolean,
  exerciseType: string,
  onChangeItems: (items: MathItem[]) => void,
  items: MathItem[] = [],
  liveArithmetic = false,
  transient?: TransientArithmeticInputs,
  fixedTest = false,
  givens?: AlgebraGiven[],
  problemDecimalPlaces?: number,
  problemBounds?: ProblemValueBounds,
  problemSettings?: ProblemSettings,
) {
  const notation = liveArithmetic ? numberQuestion(item, exerciseType) : undefined
  const numeric = liveArithmetic ? numericExerciseFields(item, exerciseType) : undefined
  if (numeric) {
    return (
      <>
        <div className="libre-inline-triple">
          {numeric.fields.map(({ label, value, min, max, integer }, position) => (
            <Field key={label} label={label}>
              <NumInput compact value={fmt(value)} ariaLabel={label} applyWhileTyping
                min={min} max={max} step={integer ? 1 : 0.01}
                transient={transientInput(transient, item, 'valeur-' + position)}
                validate={(number) => {
                  const next = numeric.change(position, number)
                  return 'error' in next ? next.error : undefined
                }}
                onCommit={(raw) => {
                  const value = parseFrNumber(raw)
                  if (value == null) return
                  const next = numeric.change(position, value)
                  if ('item' in next) patch(index, next.item)
                }} />
            </Field>
          ))}
        </div>
        <Field label="Corrigé"><CorrigeBox value={item.answer} ariaLabel={'Corrigé ' + (index + 1)} /></Field>
      </>
    )
  }
  const series = liveArithmetic ? numberSequence(item, exerciseType, index) : undefined
  const problemNumbers = item.layout === 'text' ? problemNumberSource(item) : undefined
  let construction = liveArithmetic && !problemNumbers && !(exerciseType === 'nombres-suite' && series)
    ? mathValueEditor(item, exerciseType) : undefined
  const practice = liveArithmetic ? item.worksheetPractice : undefined
  if (practice) {
    if (construction && practice.fractionChoice) {
      const model = construction
      construction = { ...model, change(position, value, drafts) {
        const next = model.change(position, value, drafts)
        if (typeof next === 'string') return next
        const tracks = items.with(index, next).flatMap(({ worksheetPractice: data }) => data?.track ? [data.track] : [])
        return fractionChoiceTracksAreDistinct(tracks) ? next : 'Chaque fraction doit correspondre à une seule droite.'
      } }
    }
    const editRow = (indexRow: number, changes: { question?: string; answer?: string }) => patch(index,
      withWorksheetPractice(item, { ...practice, rows: practice.rows?.map((row, i) => i === indexRow ? { ...row, ...changes } : row) }))
    const mosaic = practice.mosaic
    const surface = practice.grids?.length && practice.track && exerciseType.startsWith('decimaux-surfaces-')
    const editRows = !surface && !(construction && exerciseType === DECIMAL_PLACE_VALUE) && !practice.arithmeticGrid &&
      !practice.fractionChoice && !practice.fractionTrack && !practice.fractionStrip && !practice.equalResults
    return <>
      {construction && <MathValueFields model={construction} item={item} transient={transient} onChange={next => patch(index, next)} />}
      {!editRows && !mosaic && construction && <Field label="Corrigé"><CorrigeBox value={item.answer} ariaLabel={`Corrigé ${index + 1}`} /></Field>}
      {editRows && practice.rows?.map(({ question, answer }, i) => <details className="phrase-settings" key={i} open={!construction || undefined}>
        <summary>Énoncé et corrigé {i + 1}</summary>
        <Field label="Énoncé"><LineInput value={question} wide ariaLabel={`Énoncé ${i + 1}`}
          onChange={value => editRow(i, { question: value })} /></Field>
        <Field label="Corrigé"><LineInput value={answer} wide ariaLabel={`Corrigé ${i + 1}`}
          onChange={value => editRow(i, { answer: value })} /></Field>
      </details>)}
      {mosaic && 'legend' in mosaic && <details className="phrase-settings"><summary>Cases de la mosaïque</summary>
        {mosaic.values.map((row, y) => <details className="phrase-settings" key={y}>
          <summary>Ligne {y + 1}</summary>
          <div className="libre-inline-triple">
            {row.map(({ text }, x) => <Field label={`Colonne ${x + 1}`} key={x}>
              <MosaicCalculationInput value={text} label={`Mosaïque ligne ${y + 1}, colonne ${x + 1}`} onCommit={value => {
                const next = editMosaicCalculation(mosaic, y, x, value, exerciseType === DIVISION_MOSAIC)
                if (typeof next === 'string') return next
                patch(index, withWorksheetPractice(item, { ...practice, mosaic: next }))
              }} />
            </Field>)}
          </div>
        </details>)}
      </details>}
      {mosaic && !('legend' in mosaic) && <details className="phrase-settings"><summary>Cases de la mosaïque</summary>
        {mosaic.values.map((row, y) => <div className="libre-sequence-cells" key={y}>
          {row.map(({ text, filled }, x) => {
            const edit = (changes: { text?: string; filled?: boolean }) => patch(index, withWorksheetPractice(item,
              { ...practice, mosaic: { values: mosaic.values.map((line, lineIndex) => lineIndex === y
                ? line.map((cell, colIndex) => colIndex === x ? { ...cell, ...changes } : cell) : line) } }))
            return <div className="libre-sequence-cell" key={x}>
              <LineInput value={text} ariaLabel={`Mosaïque ligne ${y + 1}, colonne ${x + 1}`} onChange={text => edit({ text })} />
              <label><input type="checkbox" checked={filled} onChange={event => edit({ filled: event.currentTarget.checked })} /> Corrigé</label>
            </div>
          })}
        </div>)}
      </details>}
    </>
  }
  if (liveArithmetic && item.problemStudy) {
    const study = item.problemStudy
    const options = item.options ?? []
    const correct = options.indexOf(item.answer)
    return <>
      <Field label="Énoncé"><textarea className="libre-line-input is-textarea" aria-label="Énoncé" rows={3}
        value={item.prompt ?? ''} onChange={event => patch(index, { ...item, prompt: event.target.value })} /></Field>
      {study.kind === 'recognise' ? <Field label="Corrigé"><LineSelect value={item.answer} ariaLabel="Corrigé"
        options={['Problème mathématique', 'Autre texte'].map(value => ({ value, label: value }))}
        onChange={answer => patch(index, { ...item, answer })} /></Field> : <>
        {options.map((option, i) => <div className="libre-inline-triple" key={i}>
          <Field label={`Choix ${i + 1}`}><LineInput wide value={option} ariaLabel={`Choix ${i + 1}`}
            onChange={value => patch(index, { ...item, options: options.with(i, value), answer: correct === i ? value : item.answer })} /></Field>
          <Field label="Objets illustrés"><NumInput value={String(study.quantities[i] ?? 0)} ariaLabel={`Quantité du choix ${i + 1}`}
            min={0} max={100}
            validate={value => Number.isInteger(value) && value >= 0 && value <= 100 ? undefined : 'Saisissez un entier de 0 à 100.'}
            onCommit={raw => {
              const value = parseFrNumber(raw)
              if (value === null || i > 1) return
              const quantities: [number, number] = [...study.quantities]
              quantities[i] = value
              const text = option.replace(/\d+/, String(value))
              patch(index, { ...item, options: options.with(i, text), answer: correct === i ? text : item.answer,
                problemStudy: { ...study, quantities } })
            }} /></Field>
        </div>)}
        <Field label="Bonne réponse"><LineSelect value={String(Math.max(0, correct))} ariaLabel="Bonne réponse"
          options={options.map((_, i) => ({ label: `Choix ${i + 1}`, value: String(i) }))}
          onChange={value => patch(index, { ...item, answer: options[Number(value)] ?? '' })} /></Field>
      </>}
    </>
  }
  if (construction && !isWrittenProblem(item)) return <>
    <MathValueFields model={construction} item={item} transient={transient}
      positions={item.numberDrawing ? [0, 1, 2] : undefined} onChange={next => patch(index, next)} />
    {item.numberDrawing && <details className="phrase-settings">
      <summary>Nombres des points</summary>
      <MathValueFields model={construction} item={item} transient={transient}
        positions={construction.controls.slice(3).map((_, i) => i + 3)} onChange={next => patch(index, next)} />
    </details>}
    <Field label="Corrigé"><CorrigeBox value={item.answer} ariaLabel={'Corrigé ' + (index + 1)} /></Field>
  </>
  if (liveArithmetic && isSchoolAlgebraExercise(exerciseType)) {
    const field = transientInput(transient, item, 'expression')
    const prompt = field?.value ?? item.prompt ?? ''
    const result = field?.value == null ? undefined : updateSchoolAlgebra(item, exerciseType, prompt, givens)
    return (
      <>
        <Field label={item.layout === 'equation' ? 'Équation' : 'Expression'}>
          <textarea className="libre-line-input is-textarea" rows={item.systemBrace ? 3 : 2}
            aria-label={(item.layout === 'equation' ? 'Équation ' : 'Expression ') + (index + 1)} value={prompt}
            onChange={(event) => {
              const text = event.target.value
              const next = updateSchoolAlgebra(item, exerciseType, text, givens)
              field?.write(typeof next === 'string' ? text : null)
              if (typeof next !== 'string') patch(index, next)
            }} />
        </Field>
        {typeof result === 'string' && <small className="libre-field-error" role="alert">{result}</small>}
        <Field label="Corrigé"><CorrigeBox value={item.answer} ariaLabel={'Corrigé ' + (index + 1)} /></Field>
      </>
    )
  }
  if (liveArithmetic && item.exerciseImage && geometryImageChoices(exerciseType).length) {
    const choices = geometryImageChoices(exerciseType)
    return (
      <>
        <Field label="Figure">
          <LineSelect value={item.exerciseImage.id} ariaLabel={'Figure ' + (index + 1)}
            options={choices.map((choice) => ({ value: choice.exerciseImage!.id, label: 'Figure ' + choice.exerciseImage!.id }))}
            onChange={(id) => {
              const replacement = choices.find((choice) => choice.exerciseImage!.id === id)
              if (replacement) patch(index, { ...item, ...replacement })
            }} />
        </Field>
        <Field label="Corrigé"><CorrigeBox value={item.answer} ariaLabel={'Corrigé ' + (index + 1)} /></Field>
      </>
    )
  }
  if (liveArithmetic && item.compositeScene) {
    return (
      <>
        <Field label="Figure composée">
          <LineSelect value={String(item.compositeTemplate ?? '')} ariaLabel={'Figure composée ' + (index + 1)}
            options={[{ value: '', label: 'Figure du tirage' }, ...compositeTemplateLabels.map((label, i) => ({ value: String(i), label }))]}
            onChange={(value) => {
              if (!value) return
              const next = compositeTemplateItem(Number(value), createRng(++libreProblemRoll), 'moyen')
              if (next) patch(index, { ...item, ...next })
            }} />
        </Field>
        <Field label="Périmètre"><CorrigeBox value={item.answer} ariaLabel={'Corrigé ' + (index + 1)} /></Field>
      </>
    )
  }
  if (notation) {
    const input = transientInput(transient, item, 'nombre')
    const applied = parseFrNumber(notation.value)
    const digitPlaces = notation.digitPlaces ?? []
    return <>
      <Field label="Nombre">
        <NumInput value={notation.value} ariaLabel={`Nombre ${index + 1}`} applyWhileTyping
          transient={input} validate={notation.validate}
          onCommit={(raw) => {
            const value = parseFrNumber(raw)
            if (value !== null) patch(index, notation.apply(value))
          }} />
      </Field>
      {applied !== null && digitPlaces.map((place, slot) => {
        const available = availableDigitPlaces(applied).filter(candidate => candidate === place || !digitPlaces.includes(candidate))
        return (
          <Field key={slot} label={`Position ${slot + 1}`}>
            <LineSelect value={String(place)} ariaLabel={`Position ${slot + 1} du nombre ${index + 1}`}
              options={available.map(candidate => ({ value: String(candidate), label: DIGIT_PLACE_LABELS[candidate] }))}
              onChange={(value) => {
                const selected = available.find(candidate => String(candidate) === value)
                if (selected === undefined) return
                const nextPlaces = digitPlaces.map((current, currentSlot) => currentSlot === slot ? selected : current)
                const pending = input?.value ? parseFrNumber(input.value) : null
                const usable = pending !== null && Number.isInteger(pending) && pending <= 9999 && pending >= 10 ** Math.max(...nextPlaces)
                if (usable) input?.write(null)
                patch(index, notation.apply(usable ? pending : applied, nextPlaces))
              }} />
          </Field>
        )
      })}
      <Field label="Corrigé">
        <CorrigeBox value={item.answer} ariaLabel={`Corrigé ${index + 1}`} />
      </Field>
    </>
  }
  if (series) {
    const { start, step, blanks } = series
    if (exerciseType === 'nombres-suite') return <>
      <Field label="Sens de la suite">
        <LineSelect ariaLabel="Sens de la suite" value={step < 0 ? 'decroissant' : 'croissant'}
          options={[{ value: 'croissant', label: 'Croissant' }, { value: 'decroissant', label: 'Décroissant' }]}
          onChange={() => {
            const last = series.terms.length - 1
            patch(index, series.apply(start + last * step, -step, blanks.map(position => last - position)))
          }} />
      </Field>
      <Field label="Pas de la suite">
        <NumInput value={fmt(Math.abs(step))} ariaLabel="Pas de la suite" applyWhileTyping transient={transientInput(transient, item, 'pas')}
          validate={value => value <= 0 ? 'Indiquez un pas positif.' : series.validate(start, Math.sign(step) * value)}
          onCommit={value => patch(index, series.apply(start, Math.sign(step) * parseFrNumber(value)!))} />
      </Field>
      <div className="libre-sequence-cells" role="group" aria-label={`Cases de la suite ${index + 1}`}>
        {series.terms.map((term, position) => {
          const blank = blanks.includes(position)
          return <div className="libre-sequence-cell" key={position}>
            <Field label={`Case ${position + 1}`}>
              <NumInput compact value={term} ariaLabel={`Valeur de la case ${position + 1}`} applyWhileTyping
                transient={transientInput(transient, item, `terme-${position}`)}
                validate={value => series.validate(value - position * step, step)}
                onCommit={value => patch(index, series.apply(parseFrNumber(value)! - position * step, step))} />
            </Field>
            <label><input type="checkbox" checked={!blank} aria-label={`Afficher la case ${position + 1} sur la fiche élève`}
              disabled={blank ? blanks.length <= 1 : blanks.length >= series.terms.length - 1}
              onChange={() => patch(index, series.apply(start, step, blank ? blanks.filter(entry => entry !== position)
                : [...blanks, position].sort((a, b) => a - b)))} /> Visible</label>
          </div>
        })}
      </div>
      <p className="type-hint muted">Modifier une case recalcule la suite avec le même pas.</p>
    </>
    return <>
      <div className="libre-inline-triple" role="group" aria-label={`Suite ${index + 1}`}>
        <Field label="Premier terme">
          <NumInput value={fmt(start)} ariaLabel="Premier terme" applyWhileTyping transient={transientInput(transient, item, 'premier-terme')}
            validate={(value) => series.validate(value, step)}
            onCommit={(value) => patch(index, series.apply(parseFrNumber(value)!, step))} />
        </Field>
        <Field label="Pas de la suite">
          <NumInput value={fmt(step)} ariaLabel="Pas de la suite" applyWhileTyping transient={transientInput(transient, item, 'pas')}
            validate={(value) => series.validate(start, value)}
            onCommit={(value) => patch(index, series.apply(start, parseFrNumber(value)!))} />
        </Field>
      </div>
      {!fixedTest && <div className="libre-unit-actions" role="group" aria-label="Termes à compléter">
        {series.terms.map((term, position) => {
          const blank = blanks.includes(position)
          return <button type="button" key={position} className="button secondary small" aria-pressed={blank}
            aria-label={`Terme ${position + 1} à compléter`}
            disabled={blank ? blanks.length <= 1 : blanks.length >= series.terms.length - 2}
            onClick={() => patch(index, series.apply(start, step, blank
              ? blanks.filter((entry) => entry !== position) : [...blanks, position].sort((a, b) => a - b)))}>
            {term}
          </button>
        })}
      </div>}
      <Field label="Corrigé">
        <CorrigeBox value={item.answer} ariaLabel={`Corrigé ${index + 1}`} />
      </Field>
    </>
  }
  if (hasCscFields(item, exerciseType)) return <TcmCscFields item={item} typeId={exerciseType} live={liveArithmetic} change={(next) => patch(index, next)} />
  if (liveArithmetic && exerciseType === 'tcm-cfr-ex06') {
    const names: Record<ArithOp, string> = { '+': 'plus', '−': 'moins', '×': 'fois', '÷': 'diviser' }
    return (
      <>
        <Field label="Signe">
          <LineSelect value={item.op ?? '+'} ariaLabel={'Signe ' + (index + 1)}
            options={OPS.map((op) => ({ value: op, label: op }))}
            onChange={(op) => patch(index, { ...item, op: op as ArithOp, prompt: op, answer: names[op as ArithOp] })} />
        </Field>
        <Field label="Corrigé"><CorrigeBox value={item.answer} ariaLabel={'Corrigé ' + (index + 1)} /></Field>
      </>
    )
  }
  if (item.decompose) {
    const calc = item.decompose
    const applyNums = (a: number, b: number) => {
      const next = buildDecompose(calc.op, a, b)
      patch(index, {
        ...item,
        op: next.op,
        a: next.a,
        b: next.b,
        result: next.result,
        decompose: next,
        answer: decomposeAnswer(next),
        libreError: decomposeError(next),
      })
    }
    return (
      <>
        <div className="libre-inline-triple is-op" role="group" aria-label={`Décomposition ${index + 1}`}>
          <Field label="1er nombre">
            <NumInput
              compact
              value={fmt(calc.a)}
              ariaLabel={`Premier nombre ${index + 1}`}
              onCommit={(raw) => {
                const n = parseFrNumber(raw)
                if (n == null) return
                applyNums(n, calc.b)
              }}
            />
          </Field>
          <Field label="2e nombre">
            <NumInput
              compact
              value={fmt(calc.b)}
              ariaLabel={`Second nombre ${index + 1}`}
              onCommit={(raw) => {
                const n = parseFrNumber(raw)
                if (n == null) return
                applyNums(calc.a, n)
              }}
            />
          </Field>
        </div>
        {item.libreError ? (
          <p className="libre-field-error" role="alert">
            {item.libreError}
          </p>
        ) : null}
        <Field label="Corrigé">
          <CorrigeBox value={decomposeAnswer(calc)} ariaLabel={`Corrigé ${index + 1}`} />
        </Field>
      </>
    )
  }

  if (item.opTable) {
    const table = item.opTable
    const apply = (next: typeof table) => {
      patch(index, {
        ...item,
        op: next.op,
        opTable: next,
        answer: opTableAnswer(next),
        libreError: opTableError(next),
      })
    }
    const toggle = (on: boolean) => (on ? 'À saisir' : 'Donné')
    return (
      <div className="libre-op-table" role="group" aria-label={`Tableau ${index + 1}`}>
        <LineSelect
          value={table.op}
          ariaLabel={`Opération ${index + 1}`}
          options={[
            { value: '+', label: '+' },
            { value: '−', label: '−' },
          ]}
          onChange={(op) => apply({ ...table, op: op === '−' ? '−' : '+' })}
        />
        {table.cols.map((col, c) => (
          <div key={`col-${c}`} className="libre-op-slot">
            <NumInput
              compact
              value={fmt(col)}
              ariaLabel={`En-tête colonne ${c + 1}`}
              onCommit={(raw) => {
                const n = parseFrNumber(raw)
                if (n == null) return
                const cols = table.cols.map((value, i) => (i === c ? n : value))
                apply({ ...table, cols })
              }}
            />
            <button
              type="button"
              className={`libre-seq-toggle${table.colBlank[c] ? ' is-on' : ''}`}
              aria-pressed={table.colBlank[c]}
              onClick={() => {
                const colBlank = table.colBlank.map((value, i) => (i === c ? !value : value))
                apply({ ...table, colBlank })
              }}
            >
              {toggle(Boolean(table.colBlank[c]))}
            </button>
          </div>
        ))}
        {table.rows.flatMap((row, r) => [
          <div key={`row-${r}`} className="libre-op-slot">
            <NumInput
              compact
              value={fmt(row)}
              ariaLabel={`En-tête ligne ${r + 1}`}
              onCommit={(raw) => {
                const n = parseFrNumber(raw)
                if (n == null) return
                const rows = table.rows.map((value, i) => (i === r ? n : value))
                apply({ ...table, rows })
              }}
            />
            <button
              type="button"
              className={`libre-seq-toggle${table.rowBlank[r] ? ' is-on' : ''}`}
              aria-pressed={Boolean(table.rowBlank[r])}
              onClick={() => {
                const rowBlank = table.rowBlank.map((value, i) => (i === r ? !value : value))
                apply({ ...table, rowBlank })
              }}
            >
              {toggle(Boolean(table.rowBlank[r]))}
            </button>
          </div>,
          ...table.cols.map((col, c) => {
            const blank = table.cellBlank[r]?.[c] ?? false
            return (
              <div key={`cell-${r}-${c}`} className="libre-op-slot">
                <span className="libre-op-given">{fmt(opTableCell(table.op, row, col))}</span>
                <button
                  type="button"
                  className={`libre-seq-toggle${blank ? ' is-on' : ''}`}
                  aria-pressed={blank}
                  onClick={() => {
                    const cellBlank = table.cellBlank.map((line, i) =>
                      i === r ? line.map((value, j) => (j === c ? !value : value)) : line,
                    )
                    apply({ ...table, cellBlank })
                  }}
                >
                  {toggle(blank)}
                </button>
              </div>
            )
          }),
        ])}
        {item.libreError ? (
          <p className="libre-field-error" role="alert">
            {item.libreError}
          </p>
        ) : null}
      </div>
    )
  }

  // TPM ex. 1 — compter les icônes : cible, 2 distracteurs, quantités.
  if (
    item.layout === 'count-icons' ||
    exerciseType === 'nombres-compter-formes' ||
    item.countIcons
  ) {
    const scene = item.countIcons
    const targetKind = (scene?.targetKind ?? 'notes') as CountIconKind
    const distractorA = (scene?.distractorA ??
      COUNT_ICON_OPTIONS.find((o) => o.value !== targetKind)?.value ??
      'star') as CountIconKind
    const distractorB = (scene?.distractorB ??
      COUNT_ICON_OPTIONS.find((o) => o.value !== targetKind && o.value !== distractorA)?.value ??
      'moon') as CountIconKind
    const targetCount = scene?.targetCount ?? 12
    const distractorACount = scene?.distractorACount ?? 6
    const distractorBCount = scene?.distractorBCount ?? 6
    const apply = (next: {
      targetKind?: CountIconKind
      distractorA?: CountIconKind
      distractorB?: CountIconKind
      targetCount?: number
      distractorACount?: number
      distractorBCount?: number
    }) => {
      let t = next.targetKind ?? targetKind
      let a = next.distractorA ?? distractorA
      let b = next.distractorB ?? distractorB
      if (a === t) a = (COUNT_ICON_OPTIONS.find((o) => o.value !== t)?.value ?? 'star') as CountIconKind
      if (b === t || b === a) {
        b = (COUNT_ICON_OPTIONS.find((o) => o.value !== t && o.value !== a)?.value ??
          'moon') as CountIconKind
      }
      const rebuilt = rebuildCountIconsItem(createRng(++libreProblemRoll), {
        targetKind: t,
        distractorA: a,
        distractorB: b,
        targetCount: Math.max(15, Math.min(25, next.targetCount ?? targetCount)),
        distractorACount: Math.max(10, Math.min(20, next.distractorACount ?? distractorACount)),
        distractorBCount: Math.max(10, Math.min(20, next.distractorBCount ?? distractorBCount)),
      })
      patch(index, { ...item, ...rebuilt })
    }
    const otherOpts = COUNT_ICON_OPTIONS.filter((o) => o.value !== targetKind)
    return (
      <div className="libre-frac-stack">
        {exerciseType === 'tcm-csc-ex18' ? (
          <Field label="Taille des formes">
            <LineSelect
              value={String(item.cscTask?.kind === 'large-count' ? item.cscTask.scale ?? 2 : 2)}
              ariaLabel="Taille des formes"
              options={[{ value: '1', label: 'Taille simple' }, { value: '2', label: 'Taille double' }, { value: '3', label: 'Taille triple' }]}
              onChange={(v) => patch(index, { ...item, cscTask: { kind: 'large-count', scale: Number(v) } })}
            />
          </Field>
        ) : null}
        <Field label="Icône à compter">
          <LineSelect
            value={targetKind}
            ariaLabel={`Icône à compter ${index + 1}`}
            options={[...COUNT_ICON_OPTIONS]}
            onChange={(v) => apply({ targetKind: v as CountIconKind })}
          />
        </Field>
        <Field label="Nombre d’icônes à compter">
          <NumInput
            value={String(targetCount)}
            ariaLabel={`Nombre d’icônes à compter ${index + 1}`}
            onCommit={(raw) => {
              const n = parseFrNumber(raw)
              if (n == null) return
              apply({ targetCount: Math.round(n) })
            }}
          />
        </Field>
        <Field label="Icône à ne pas compter (1)">
          <LineSelect
            value={distractorA}
            ariaLabel={`Icône à ne pas compter 1 — item ${index + 1}`}
            options={otherOpts.length ? otherOpts : [...COUNT_ICON_OPTIONS]}
            onChange={(v) => apply({ distractorA: v as CountIconKind })}
          />
        </Field>
        <Field label="Nombre d’icônes (1)">
          <NumInput
            value={String(distractorACount)}
            ariaLabel={`Nombre d’icônes distracteur 1 — item ${index + 1}`}
            onCommit={(raw) => {
              const n = parseFrNumber(raw)
              if (n == null) return
              apply({ distractorACount: Math.round(n) })
            }}
          />
        </Field>
        <Field label="Icône à ne pas compter (2)">
          <LineSelect
            value={distractorB}
            ariaLabel={`Icône à ne pas compter 2 — item ${index + 1}`}
            options={
              COUNT_ICON_OPTIONS.filter((o) => o.value !== targetKind && o.value !== distractorA)
                .length
                ? COUNT_ICON_OPTIONS.filter(
                    (o) => o.value !== targetKind && o.value !== distractorA,
                  )
                : [...COUNT_ICON_OPTIONS]
            }
            onChange={(v) => apply({ distractorB: v as CountIconKind })}
          />
        </Field>
        <Field label="Nombre d’icônes (2)">
          <NumInput
            value={String(distractorBCount)}
            ariaLabel={`Nombre d’icônes distracteur 2 — item ${index + 1}`}
            onCommit={(raw) => {
              const n = parseFrNumber(raw)
              if (n == null) return
              apply({ distractorBCount: Math.round(n) })
            }}
          />
        </Field>
        <Field label="Corrigé">
          <CorrigeBox
            value={`${targetCount} ${countIconMeta(targetKind).label}`}
            ariaLabel={`Corrigé ${index + 1}`}
          />
        </Field>
      </div>
    )
  }

  // TPM ex. 27 — base / exposant / racine / ×÷ 10^p.
  if (
    exerciseType === 'tpm-puissances-mixte' ||
    item.labels?.some((l) => l === 'power' || l === 'root' || l === 'sci-mul' || l === 'sci-div')
  ) {
    const kind =
      item.labels?.find((l) => l === 'power' || l === 'root' || l === 'sci-mul' || l === 'sci-div') ??
      (item.prompt?.startsWith('√')
        ? 'root'
        : /×\s*10/.test(item.prompt ?? '')
          ? 'sci-mul'
          : /÷\s*10/.test(item.prompt ?? '')
            ? 'sci-div'
            : 'power')
    const a = item.a ?? 2
    const b = item.b ?? 2
    if (kind === 'power') {
      return (
        <div className="libre-frac-stack">
          <div className="libre-inline-triple is-op">
            <Field label="Base">
              <NumInput
                compact
                value={fmt(a)}
                ariaLabel={`Base ${index + 1}`}
                onCommit={(raw) => {
                  const base = parseFrNumber(raw)
                  if (base == null) return
                  const exp = Math.max(2, Math.min(4, Math.round(b)))
                  const safeBase =
                    exp === 4
                      ? Math.max(1, Math.min(5, Math.round(base)))
                      : Math.max(1, Math.min(9, Math.round(base)))
                  patch(index, {
                    ...item,
                    a: safeBase,
                    b: exp,
                    labels: ['power'],
                    prompt: `${safeBase}${POW_SUP[exp] ?? ''} =`,
                    answer: String(safeBase ** exp),
                  })
                }}
              />
            </Field>
            <Field label="Exposant">
              <LineSelect
                value={String(Math.max(2, Math.min(4, Math.round(b))))}
                ariaLabel={`Exposant ${index + 1}`}
                options={POW_EXP_OPTS.filter((o) => o.value !== '1')}
                onChange={(raw) => {
                  const exp = Math.max(2, Math.min(4, Number(raw)))
                  const safeBase =
                    exp === 4
                      ? Math.max(1, Math.min(5, Math.round(a)))
                      : Math.max(1, Math.min(9, Math.round(a)))
                  patch(index, {
                    ...item,
                    a: safeBase,
                    b: exp,
                    labels: ['power'],
                    prompt: `${safeBase}${POW_SUP[exp] ?? ''} =`,
                    answer: String(safeBase ** exp),
                  })
                }}
              />
            </Field>
          </div>
          <Field label="Corrigé">
            <CorrigeBox value={item.answer ?? ''} ariaLabel={`Corrigé ${index + 1}`} />
          </Field>
        </div>
      )
    }
    if (kind === 'root') {
      const under = item.a ?? 4
      return (
        <div className="libre-frac-stack">
          <Field label="Sous le radical (√n)">
            <NumInput
              value={fmt(under)}
              ariaLabel={`Sous le radical ${index + 1}`}
              onCommit={(raw) => {
                const n = parseFrNumber(raw)
                if (n == null || n <= 0) return
                const root = Math.round(Math.sqrt(n))
                const perfect = root * root
                patch(index, {
                  ...item,
                  a: perfect,
                  b: root,
                  labels: ['root'],
                  prompt: `√${perfect} =`,
                  answer: String(root),
                })
              }}
            />
          </Field>
          <Field label="Corrigé (racine)">
            <CorrigeBox value={item.answer ?? ''} ariaLabel={`Corrigé ${index + 1}`} />
          </Field>
        </div>
      )
    }
    if (kind === 'sci-mul') {
      return (
        <div className="libre-frac-stack">
          <div className="libre-inline-triple is-op">
            <Field label="Nombre décimal">
              <NumInput
                compact
                value={fmt(a)}
                ariaLabel={`Décimal ${index + 1}`}
                onCommit={(raw) => {
                  const dec = parseFrNumber(raw)
                  if (dec == null) return
                  const exp = Math.max(1, Math.min(4, Math.round(b)))
                  const tenths = Math.round(dec * 10)
                  patch(index, {
                    ...item,
                    a: tenths / 10,
                    b: exp,
                    labels: ['sci-mul'],
                    prompt: `${fmt(tenths / 10)} × 10${POW_SUP[exp] ?? ''} =`,
                    answer: fmt(tenths * 10 ** (exp - 1)),
                  })
                }}
              />
            </Field>
            <Field label="Exposant de 10">
              <LineSelect
                value={String(Math.max(1, Math.min(4, Math.round(b))))}
                ariaLabel={`Exposant 10 ${index + 1}`}
                options={POW_EXP_OPTS}
                onChange={(raw) => {
                  const exp = Math.max(1, Math.min(4, Number(raw)))
                  const tenths = Math.round(a * 10)
                  patch(index, {
                    ...item,
                    a: tenths / 10,
                    b: exp,
                    labels: ['sci-mul'],
                    prompt: `${fmt(tenths / 10)} × 10${POW_SUP[exp] ?? ''} =`,
                    answer: fmt(tenths * 10 ** (exp - 1)),
                  })
                }}
              />
            </Field>
          </div>
          <Field label="Corrigé">
            <CorrigeBox value={item.answer ?? ''} ariaLabel={`Corrigé ${index + 1}`} />
          </Field>
        </div>
      )
    }
    // sci-div
    return (
      <div className="libre-frac-stack">
        <div className="libre-inline-triple is-op">
          <Field label="Nombre entier">
            <NumInput
              compact
              value={fmt(a)}
              ariaLabel={`Entier ${index + 1}`}
              onCommit={(raw) => {
                const whole = parseFrNumber(raw)
                if (whole == null) return
                const exp = Math.max(1, Math.min(4, Math.round(b)))
                const w = Math.max(100, Math.min(9999, Math.round(whole)))
                patch(index, {
                  ...item,
                  a: w,
                  b: exp,
                  labels: ['sci-div'],
                  prompt: `${w} ÷ 10${POW_SUP[exp] ?? ''} =`,
                  answer: fmt(Number((w / 10 ** exp).toFixed(exp))),
                })
              }}
            />
          </Field>
          <Field label="Exposant de 10">
            <LineSelect
              value={String(Math.max(1, Math.min(4, Math.round(b))))}
              ariaLabel={`Exposant 10 ${index + 1}`}
              options={POW_EXP_OPTS}
              onChange={(raw) => {
                const exp = Math.max(1, Math.min(4, Number(raw)))
                const w = Math.max(100, Math.min(9999, Math.round(a)))
                patch(index, {
                  ...item,
                  a: w,
                  b: exp,
                  labels: ['sci-div'],
                  prompt: `${w} ÷ 10${POW_SUP[exp] ?? ''} =`,
                  answer: fmt(Number((w / 10 ** exp).toFixed(exp))),
                })
              }}
            />
          </Field>
        </div>
        <Field label="Corrigé">
          <CorrigeBox value={item.answer ?? ''} ariaLabel={`Corrigé ${index + 1}`} />
        </Field>
      </div>
    )
  }

  // TPM ex. 31 — pourcentage / règle de trois (variables éditables).
  if (
    exerciseType === 'tpm-proportion-kg' ||
    item.labels?.includes('percent') ||
    item.labels?.includes('kg-francs')
  ) {
    const isPct = item.labels?.includes('percent') || (item.prompt ?? '').includes('% de')
    if (isPct) {
      const pct = item.a ?? 25
      const n = item.b ?? 200
      return (
        <div className="libre-frac-stack">
          <Field label="Pourcentage">
            <LineSelect
              value={String(pct)}
              ariaLabel={`Pourcentage ${index + 1}`}
              options={PCT_OPTS}
              onChange={(raw) => {
                const p = Number(raw)
                const value = (p * n) / 100
                patch(index, {
                  ...item,
                  a: p,
                  b: n,
                  result: value,
                  labels: ['percent'],
                  prompt: `${p} % de ${n} est égal à`,
                  answer: fmt(value),
                  development: [`${p}/100 × ${n}`, fmt(value)],
                })
              }}
            />
          </Field>
          <Field label="Nombre">
            <NumInput
              value={fmt(n)}
              ariaLabel={`Nombre ${index + 1}`}
              onCommit={(raw) => {
                const nn = parseFrNumber(raw)
                if (nn == null || liveArithmetic && nn < 0) return
                const value = (pct * nn) / 100
                patch(index, {
                  ...item,
                  a: pct,
                  b: nn,
                  result: value,
                  labels: ['percent'],
                  prompt: `${pct} % de ${nn} est égal à`,
                  answer: fmt(value),
                  development: [`${pct}/100 × ${nn}`, fmt(value)],
                })
              }}
            />
          </Field>
          <Field label="Corrigé">
            <CorrigeBox value={item.answer ?? ''} ariaLabel={`Corrigé ${index + 1}`} />
          </Field>
        </div>
      )
    }
    const kgA = item.a ?? 15
    const priceA = item.b ?? 30
    const kgB = item.result ?? 28
    const tpl =
      TPM_PROPORTION_KG_TEMPLATES.find((t) => t.id === item.left) ?? TPM_PROPORTION_KG_TEMPLATES[0]!
    const priceB = Math.round(((priceA * kgB) / kgA) * 1000) / 1000
    return (
      <div className="libre-frac-stack">
        <Field label="Produit">
          <LineSelect
            value={tpl.id}
            ariaLabel={`Produit ${index + 1}`}
            options={TPM_PROPORTION_KG_TEMPLATES.map((t) => ({
              value: t.id,
              label: t.product,
            }))}
            onChange={(id) => {
              const next = TPM_PROPORTION_KG_TEMPLATES.find((t) => t.id === id) ?? tpl
              const pb = Math.round(((priceA * kgB) / kgA) * 1000) / 1000
              patch(index, {
                ...item,
                left: next.id,
                labels: ['kg-francs'],
                prompt: `${kgA} kg ${next.ofProduct} → ${priceA} francs\n${kgB} kg ${next.ofProduct} →`,
                answer: `${pb} francs`,
                development: [`(${kgB} × ${priceA}) ÷ ${kgA}`, String(pb)],
              })
            }}
          />
        </Field>
        <div className="libre-inline-triple is-op">
          <Field label="Masse connue (kg)">
            <NumInput
              compact
              value={fmt(kgA)}
              ariaLabel={`Masse A ${index + 1}`}
              onCommit={(raw) => {
                const ka = parseFrNumber(raw)
                if (ka == null || ka === 0 || liveArithmetic && ka < 0) return
                const pb = Math.round(((priceA * kgB) / ka) * 1000) / 1000
                patch(index, {
                  ...item,
                  a: ka,
                  labels: ['kg-francs'],
                  prompt: `${ka} kg ${tpl.ofProduct} → ${priceA} francs\n${kgB} kg ${tpl.ofProduct} →`,
                  answer: `${pb} francs`,
                  development: [`(${kgB} × ${priceA}) ÷ ${ka}`, String(pb)],
                })
              }}
            />
          </Field>
          <Field label="Prix connu (fr)">
            <NumInput
              compact
              value={fmt(priceA)}
              ariaLabel={`Prix A ${index + 1}`}
              onCommit={(raw) => {
                const pa = parseFrNumber(raw)
                if (pa == null || liveArithmetic && pa < 0) return
                const pb = Math.round(((pa * kgB) / kgA) * 1000) / 1000
                patch(index, {
                  ...item,
                  b: pa,
                  labels: ['kg-francs'],
                  prompt: `${kgA} kg ${tpl.ofProduct} → ${pa} francs\n${kgB} kg ${tpl.ofProduct} →`,
                  answer: `${pb} francs`,
                  development: [`(${kgB} × ${pa}) ÷ ${kgA}`, String(pb)],
                })
              }}
            />
          </Field>
          <Field label="Masse cherchée (kg)">
            <NumInput
              compact
              value={fmt(kgB)}
              ariaLabel={`Masse B ${index + 1}`}
              onCommit={(raw) => {
                const kb = parseFrNumber(raw)
                if (kb == null || liveArithmetic && kb < 0) return
                const pb = Math.round(((priceA * kb) / kgA) * 1000) / 1000
                patch(index, {
                  ...item,
                  result: kb,
                  labels: ['kg-francs'],
                  prompt: `${kgA} kg ${tpl.ofProduct} → ${priceA} francs\n${kb} kg ${tpl.ofProduct} →`,
                  answer: `${pb} francs`,
                  development: [`(${kb} × ${priceA}) ÷ ${kgA}`, String(pb)],
                })
              }}
            />
          </Field>
        </div>
        <Field label="Corrigé">
          <CorrigeBox value={item.answer ?? `${priceB} francs`} ariaLabel={`Corrigé ${index + 1}`} />
        </Field>
      </div>
    )
  }

  if (item.layout === 'audio-dictation') {
    if (exerciseType.includes('ex02')) {
      const { a, b } = mulFactorsFromItem(item)
      const commitMul = (na: number, nb: number) => {
        const parts = mulAudioParts(na, nb)
        patch(index, {
          ...item,
          left: String(na),
          right: String(nb),
          answer: String(na * nb),
          audioParts: parts,
          audioSrc: parts[0],
        })
      }
      return (
        <div className="libre-inline-triple">
          <Field label="Nombre 1 (1–12)">
            <NumInput
              compact
              listId={NUM_1_12_LIST_ID}
              value={String(a)}
              ariaLabel={`Facteur 1 question ${index + 1}`}
              onCommit={(raw) => {
                const parsed = parseFrNumber(raw)
                if (parsed == null) return
                commitMul(clampInt1to12(parsed), b)
              }}
            />
          </Field>
          <Field label="Nombre 2 (1–12)">
            <NumInput
              compact
              listId={NUM_1_12_LIST_ID}
              value={String(b)}
              ariaLabel={`Facteur 2 question ${index + 1}`}
              onCommit={(raw) => {
                const parsed = parseFrNumber(raw)
                if (parsed == null) return
                commitMul(a, clampInt1to12(parsed))
              }}
            />
          </Field>
          <Field label="Corrigé">
            <CorrigeBox
              compact
              value={item.answer ?? String(a * b)}
              ariaLabel={`Produit question ${index + 1}`}
            />
          </Field>
        </div>
      )
    }
    const current = parseFrNumber(item.answer ?? '') ?? 1
    return (
      <Field label="Nombre (1–100)">
        <NumInput
          listId={NUM_1_100_LIST_ID}
          value={String(clampInt1to100(current))}
          ariaLabel={`Nombre entendu ${index + 1}`}
          onCommit={(raw) => {
            const parsed = parseFrNumber(raw)
            if (parsed == null) return
            const n = clampInt1to100(parsed)
            const parts = numberAudioParts(n)
            patch(index, {
              ...item,
              answer: String(n),
              audioParts: parts,
              audioSrc: parts[0],
            })
          }}
        />
      </Field>
    )
  }

  if (item.layout === 'sequence') {
    const terms = (item.sequence ?? []).map((t) => (t === '□' ? '' : t))
    const blanks = new Set(item.blankIndexes ?? [])
    const commitSequence = (nextTerms: string[], nextBlanks: number[]) => {
      const sorted = [...nextBlanks].filter((i) => i >= 0 && i < nextTerms.length).sort((a, b) => a - b)
      patch(index, {
        ...item,
        sequence: nextTerms,
        blankIndexes: sorted,
        answer: sorted.map((i) => nextTerms[i] ?? '').join(' ; '),
      })
    }
    return (
      <div className="libre-sequence-row" role="group" aria-label={`Suite ${index + 1}`}>
        {terms.map((term, ti) => {
          const isBlank = blanks.has(ti)
          return (
            <div
              key={`seq-${ti}`}
              className={`libre-seq-chip${isBlank ? ' is-blank' : ''}`}
            >
              <NumInput
                compact
                value={term}
                ariaLabel={isBlank ? `Corrigé terme ${ti + 1}` : `Terme ${ti + 1}`}
                onCommit={(raw) => {
                  const next = [...terms]
                  next[ti] = raw
                  commitSequence(next, [...blanks])
                }}
              />
              <button
                type="button"
                className={`libre-seq-toggle${isBlank ? ' is-on' : ''}`}
                aria-pressed={isBlank}
                aria-label={
                  isBlank
                    ? `Terme ${ti + 1} à saisir — cliquer pour afficher le nombre`
                    : `Terme ${ti + 1} — cliquer pour le faire saisir par l’élève`
                }
                onClick={() => {
                  const nextBlanks = isBlank
                    ? [...blanks].filter((i) => i !== ti)
                    : [...blanks, ti]
                  commitSequence(terms, nextBlanks)
                }}
              >
                {isBlank ? 'À saisir' : 'Nombre'}
              </button>
            </div>
          )
        })}
      </div>
    )
  }

  if (isInlineOperation(item, exerciseType)) {
    const decimalPlaces = exerciseType === 'tpm-ops-decimales' ? 6 : 0
    const op = (item.op ?? '+') as ArithOp
    const missing = (item.missing ?? 'result') as MissingPos
    const a = item.a
    const b = item.b
    const result =
      typeof item.result === 'number'
        ? item.result
        : op === '+'
          ? a + b
          : op === '−'
            ? a - b
            : op === '×'
              ? a * b
              : b !== 0
                ? a / b
                : a
    const computeForward = (na: number, nb: number, nop: ArithOp): number =>
      nop === '+'
        ? na + nb
        : nop === '−'
          ? na - nb
          : nop === '×'
            ? na * nb
            : nb !== 0
              ? na / nb
              : na

    const solveMissing = (
      miss: MissingPos,
      na: number,
      nb: number,
      r: number,
      nop: ArithOp,
    ): { a: number; b: number; r: number } => {
      if (miss === 'a') {
        if (nop === '+') return { a: r - nb, b: nb, r }
        if (nop === '−') return { a: r + nb, b: nb, r }
        if (nop === '×') return { a: nb !== 0 ? r / nb : na, b: nb, r }
        return { a: r * nb, b: nb, r }
      }
      if (miss === 'b') {
        if (nop === '+') return { a: na, b: r - na, r }
        if (nop === '−') return { a: na, b: na - r, r }
        if (nop === '×') return { a: na, b: na !== 0 ? r / na : nb, r }
        return { a: na, b: na !== 0 && r !== 0 ? na / r : nb, r }
      }
      return { a: na, b: nb, r: computeForward(na, nb, nop) }
    }

    function applyOp(next: Partial<InlineCalculation>) {
      if (liveArithmetic) {
        const calculated = updateInlineCalculation({ a, b, result, op, missing }, next, decimalPlaces)
        if ('error' in calculated) {
          window.alert(calculated.error)
          return
        }
        const values = calculated.calculation
        const shown = (key: MissingPos) => values.missing === key ? '□' : fmt(values[key])
        patch(index, {
          ...item, ...values, prompt: `${shown('a')} ${values.op} ${shown('b')} = ${shown('result')}`,
          answer: fmt(values[values.missing]),
        })
        return
      }
      const nop = next.op ?? op
      const miss = next.missing ?? missing
      let na = next.a ?? a
      let nb = next.b ?? b
      let r = next.result ?? result
      const toggleOnly =
        next.missing != null && next.a == null && next.b == null && next.result == null && next.op == null
      const editedMissingCorrige =
        (miss === 'a' && next.a != null) || (miss === 'b' && next.b != null)

      if (!toggleOnly) {
        if (miss === 'result' || editedMissingCorrige) {
          r = computeForward(na, nb, nop)
        } else {
          // Opérande ou résultat visible modifié → résoudre la case « à saisir ».
          const solved = solveMissing(miss, na, nb, r, nop)
          na = solved.a
          nb = solved.b
          r = solved.r
        }
      }

      if (!Number.isFinite(na) || !Number.isFinite(nb) || !Number.isFinite(r)) return
      const leftA = miss === 'a' ? '□' : fmt(na)
      const leftB = miss === 'b' ? '□' : fmt(nb)
      const right = miss === 'result' ? '□' : fmt(r)
      const answer = miss === 'a' ? fmt(na) : miss === 'b' ? fmt(nb) : fmt(r)
      patch(index, {
        ...item,
        a: na,
        b: nb,
        op: nop,
        result: r,
        missing: miss,
        prompt: `${leftA} ${nop} ${leftB} = ${right}`,
        answer,
      })
    }
    const slot = (
      key: MissingPos,
      label: string,
      value: number,
      onCommit: (n: number) => void,
    ) => {
      const isMissing = missing === key
      const id = item.libreId ? `${item.libreId}:${key}` : null
      return (
        <div className={`libre-seq-chip${isMissing ? ' is-blank' : ''}`}>
          {liveArithmetic && key === 'result' && isMissing ? (
            <CorrigeBox value={fmt(value)} ariaLabel={`Corrigé ${label}`} compact />
          ) : <NumInput
            compact
            value={fmt(value)}
            ariaLabel={isMissing ? `Corrigé ${label}` : label}
            applyWhileTyping={liveArithmetic}
            validate={liveArithmetic ? (number) => {
              if (!decimalPlaces && !Number.isSafeInteger(number)) return 'Saisissez un nombre entier.'
              const candidate = updateInlineCalculation({ a, b, result, op, missing }, { [key]: number }, decimalPlaces)
              return 'error' in candidate ? candidate.error : undefined
            } : undefined}
            transient={transient && id ? {
              value: transient.fields[id], write: (text) => transient.write(id, text),
            } : undefined}
            onCommit={(raw) => {
              const n = parseFrNumber(raw)
              if (n == null) return
              onCommit(n)
            }}
          />}
          <button
            type="button"
            className={`libre-seq-toggle${isMissing ? ' is-on' : ''}`}
            aria-pressed={isMissing}
            aria-label={
              isMissing
                ? `${label} à saisir — cliquer pour afficher le nombre`
                : `Faire saisir ${label} par l’élève`
            }
            onClick={() => applyOp({ missing: key })}
          >
            {isMissing ? 'À saisir' : label}
          </button>
        </div>
      )
    }
    return (
      <div className="libre-inline-triple is-op is-eq-line" role="group" aria-label={`Calcul ${index + 1}`}>
        {slot('a', '1ʳᵉ', a, (n) => applyOp({ a: n }))}
        {liveArithmetic && fixedTest ? <span>{op}</span> : <LineSelect
          value={op}
          ariaLabel={`Opération ${index + 1}`}
          options={OPS.map((o) => ({ value: o, label: o }))}
          onChange={(nextOp) => applyOp({ op: nextOp as ArithOp })}
        />}
        {slot('b', '2ᵉ', b, (n) => applyOp({ b: n }))}
        <span className="libre-mul-sign" aria-hidden>
          =
        </span>
        {slot('result', 'Résultat', result, (n) => applyOp({ result: n }))}
      </div>
    )
  }

  if (item.layout === 'order') {
    const sequence = item.sequence ?? []
    const apply = (next: MathItem) => patch(index, liveArithmetic ? recalcTpmLibreItem(next, exerciseType) : next)
    const isCscOrder = exerciseType === 'tcm-csc-ex06' || exerciseType === 'tcm-csc-ex25'
    return (
      <>
        <Field label="Nombres (dans le désordre)">
          <NumberListEditor
            values={sequence}
            ariaLabel={`Nombres ${index + 1}`}
            min={2}
            max={12}
            live={liveArithmetic ? {
              fixedLength: fixedTest,
              field: (position) => transientInput(transient, item, `nombre-${position}`),
              validate: (value, position) => {
                if (value < 0 || (isCscOrder && (!Number.isInteger(value) || value > 100))) {
                  return isCscOrder ? 'Saisissez un entier entre 0 et 100.' : 'Saisissez un nombre positif ou nul.'
                }
                if (sequence.some((text, other) => other !== position && parseFrNumber(text) === value)) return 'Les nombres doivent être distincts.'
                return undefined
              },
            } : undefined}
            onChange={(values) => apply({ ...item, sequence: liveArithmetic && isCscOrder
              ? values.map((value) => String(parseFrNumber(value))) : values })}
          />
        </Field>
        {(!fixedTest || !liveArithmetic) && <Field label="Ordre">
          <LineSelect
            value={item.orderOp ?? '<'}
            ariaLabel={`Ordre ${index + 1}`}
            options={[
              { value: '<', label: 'croissant (<)' },
              { value: '>', label: 'décroissant (>)' },
            ]}
            onChange={(orderOp) =>
              apply({
                ...item,
                orderOp: orderOp as '<' | '>',
                prompt:
                  orderOp === '<'
                    ? 'Du plus petit au plus grand :'
                    : 'Du plus grand au plus petit :',
              })
            }
          />
        </Field>}
        <Field label="Corrigé">
          <LineInput
            answer
            wide
            value={item.answer ?? ''}
            ariaLabel={`Corrigé ${index + 1}`}
            onChange={(answer) => patch(index, { ...item, answer })}
          />
        </Field>
      </>
    )
  }

  if (item.layout === 'compare') {
    const isCscCompare = exerciseType === 'tcm-csc-ex07'
    const validate = (value: number) => {
      if (isCscCompare && (!Number.isInteger(value) || value < 0 || value > 100)) return 'Saisissez un entier entre 0 et 100.'
      if (value < 0 && exerciseType !== 'relatifs-comparer') return 'Saisissez un nombre positif ou nul.'
      return undefined
    }
    function change(side: 'left' | 'right', raw: string) {
      const text = liveArithmetic && isCscCompare ? String(parseFrNumber(raw)) : raw
      const updated = { ...item, [side]: text, ...(side === 'left' ? { prompt: text } : {}) }
      patch(index, liveArithmetic ? recalcTpmLibreItem(updated, exerciseType) : updated)
    }
    return (
      <div className="libre-inline-triple is-compare">
        <NumInput
          compact
          value={item.left ?? ''}
          ariaLabel={`Gauche ${index + 1}`}
          min={exerciseType === 'relatifs-comparer' ? undefined : 0} max={isCscCompare ? 100 : undefined}
          applyWhileTyping={liveArithmetic}
          transient={transientInput(transient, item, 'gauche')}
          validate={validate}
          onCommit={(value) => change('left', value)}
        />
        <CorrigeBox
          compact
          value={item.answer === '=' || item.answer === '<' || item.answer === '>' ? item.answer : '·'}
          ariaLabel={`Corrigé signe ${index + 1}`}
        />
        <NumInput
          compact
          value={item.right ?? ''}
          ariaLabel={`Droite ${index + 1}`}
          min={exerciseType === 'relatifs-comparer' ? undefined : 0} max={isCscCompare ? 100 : undefined}
          applyWhileTyping={liveArithmetic}
          transient={transientInput(transient, item, 'droite')}
          validate={validate}
          onCommit={(value) => change('right', value)}
        />
      </div>
    )
  }

  if (item.layout === 'place-value') {
    if (liveArithmetic) {
      const apply = (prompt: string) => recalcTpmLibreItem({ ...item, prompt }, exerciseType)
      return (
        <>
          <Field label="Nombre">
            <NumInput value={item.prompt ?? ''} ariaLabel={`Nombre ${index + 1}`}
              min={11} max={9999}
              transient={transientInput(transient, item, 'nombre')} applyWhileTyping
              validate={(number) => !Number.isInteger(number) || number < 11 || number > 9999
                ? 'Choisissez un entier entre 11 et 9 999.' : undefined}
              onCommit={(prompt) => patch(index, apply(prompt))} />
          </Field>
          <Field label="Corrigé">
            <CorrigeBox value={item.answer} ariaLabel={`Corrigé ${index + 1}`} />
          </Field>
        </>
      )
    }
    return (
      <>
        <Field label="Nombre">
          <NumInput
            value={item.prompt ?? ''}
            ariaLabel={`Nombre ${index + 1}`}
            onCommit={(prompt) => patch(index, { ...item, prompt })}
          />
        </Field>
        <Field label="Corrigé">
          <LineInput
            answer
            wide
            value={item.answer ?? ''}
            ariaLabel={`Corrigé ${index + 1}`}
            onChange={(answer) => patch(index, { ...item, answer })}
          />
        </Field>
      </>
    )
  }

  if (
    item.layout === 'column' ||
    item.layout === 'column-empty' ||
    item.layout === 'division-column'
  ) {
    if (liveArithmetic) {
      const a = item.a ?? item.dividend ?? 0
      const b = item.b ?? item.divisor ?? 0
      const operand = (side: 'a' | 'b') => {
        const update = (value: number) => updateColumnCalculation(item, exerciseType, side === 'a' ? value : a, side === 'b' ? value : b)
        return (
          <NumInput compact applyWhileTyping value={fmt(side === 'a' ? a : b)}
            ariaLabel={side === 'a' ? 'Premier nombre' : 'Second nombre'}
            step={10 ** -(item.freeOperandPlaces?.[side === 'a' ? 0 : 1] ?? 0)}
            transient={transientInput(transient, item, side)}
            validate={(value) => {
              const candidate = update(value)
              return 'error' in candidate ? candidate.error : undefined
            }}
            onCommit={(raw) => {
              const value = parseFrNumber(raw)
              if (value === null) return
              const candidate = update(value)
              if ('item' in candidate) patch(index, candidate.item)
            }} />
        )
      }
      return (
        <div role="group" aria-label={`Calcul colonne ${index + 1}`}>
          <div className="libre-inline-triple is-op">{operand('a')}<span>{item.op}</span>{operand('b')}</div>
          <Field label="Corrigé"><CorrigeBox value={item.answer} ariaLabel={`Corrigé ${index + 1}`} /></Field>
        </div>
      )
    }
    // CFR 9–10 / TPM 18 : multiplicateur ≤ 99.
    const capsMulB =
      exerciseType.includes('ex09') ||
      exerciseType.includes('ex10') ||
      exerciseType === 'tpm-mul-mixte'
    // CFR 7–8 / TPM 17 : soustraction a > b.
    const requiresSubAgtB =
      exerciseType.includes('ex07') ||
      exerciseType.includes('ex08') ||
      exerciseType === 'tpm-dec-add-sub'
    const columnError = (op: ArithOp, a: number | undefined, b: number | undefined) => {
      if (
        requiresSubAgtB &&
        op === '−' &&
        typeof a === 'number' &&
        typeof b === 'number' &&
        a <= b
      ) {
        return 'Pour une soustraction, le premier nombre doit être plus grand que le second.'
      }
      return undefined
    }
    const clampB = (op: ArithOp, b: number) => (capsMulB && op === '×' && b > 99 ? 99 : b)
    // Aligné comme ex. 12 : a · op · b, corrigé en dessous.
    return (
      <>
        <div
          className="libre-inline-triple is-op"
          role="group"
          aria-label={`Calcul colonne ${index + 1}`}
        >
          <NumInput
            compact
            value={
              item.a != null
                ? fmt(item.a)
                : item.dividend != null
                  ? fmt(item.dividend)
                  : ''
            }
            ariaLabel={`Operande A ${index + 1}`}
            onCommit={(raw) => {
              const a = Number(raw.replace(',', '.'))
              if (!Number.isFinite(a)) return
              const op = (item.op ?? '+') as ArithOp
              const bSrc =
                typeof item.b === 'number'
                  ? item.b
                  : typeof item.divisor === 'number'
                    ? item.divisor
                    : undefined
              const b = typeof bSrc === 'number' ? clampB(op, bSrc) : bSrc
              patch(index, {
                ...item,
                a,
                ...(op === '÷' ? { dividend: a } : {}),
                ...(typeof b === 'number' ? { b, ...(op === '÷' ? { divisor: b } : {}) } : {}),
                libreError: columnError(op, a, typeof b === 'number' ? b : undefined),
                prompt:
                  item.layout === 'column-empty' || item.blankOperands
                    ? `${raw} ${item.op ?? '+'} ${b != null ? fmt(b) : ''}`
                    : item.prompt,
              })
            }}
          />
          <LineSelect
            value={(item.op as string) ?? '+'}
            ariaLabel={`Opération ${index + 1}`}
            options={OPS.map((op) => ({ value: op, label: op }))}
            onChange={(opRaw) => {
              const op = opRaw as ArithOp
              const a =
                typeof item.a === 'number'
                  ? item.a
                  : typeof item.dividend === 'number'
                    ? item.dividend
                    : undefined
              const bSrc =
                typeof item.b === 'number'
                  ? item.b
                  : typeof item.divisor === 'number'
                    ? item.divisor
                    : undefined
              const b = typeof bSrc === 'number' ? clampB(op, bSrc) : bSrc
              patch(index, {
                ...item,
                op,
                ...(typeof a === 'number' ? { a } : {}),
                ...(typeof b === 'number' ? { b } : {}),
                libreError: columnError(op, a, typeof b === 'number' ? b : undefined),
              })
            }}
          />
          <NumInput
            compact
            value={
              item.b != null
                ? fmt(item.b)
                : item.divisor != null
                  ? fmt(item.divisor)
                  : ''
            }
            ariaLabel={`Operande B ${index + 1}`}
            onCommit={(raw) => {
              const parsed = Number(raw.replace(',', '.'))
              if (!Number.isFinite(parsed)) return
              const op = (item.op ?? '+') as ArithOp
              const b = clampB(op, parsed)
              const a =
                typeof item.a === 'number'
                  ? item.a
                  : typeof item.dividend === 'number'
                    ? item.dividend
                    : undefined
              patch(index, {
                ...item,
                b,
                ...(op === '÷' ? { divisor: b } : {}),
                ...(typeof a === 'number' && op === '÷' ? { a, dividend: a } : {}),
                libreError: columnError(op, typeof a === 'number' ? a : undefined, b),
                prompt:
                  item.layout === 'column-empty' || item.blankOperands
                    ? `${a != null ? fmt(a) : ''} ${item.op ?? '+'} ${fmt(b)}`
                    : item.prompt,
              })
            }}
          />
        </div>
        {item.libreError ? (
          <p className="libre-field-error" role="alert">
            {item.libreError}
          </p>
        ) : null}
        <Field label="Corrigé">
          <CorrigeBox value={item.answer ?? ''} ariaLabel={`Corrigé ${index + 1}`} />
        </Field>
      </>
    )
  }

  if (item.layout === 'fraction-shape' && item.fracShape) {
    const fs = item.fracShape
    const applyFrac = (kind: ShapeKind, n: number, d: number) => {
      const clamped = clampFracShapeCfr(kind, n, d)
      const answer = `${clamped.n}/${clamped.d}`
      patch(index, {
        ...item,
        fracShape: {
          ...fs,
          kind,
          ...clamped,
        },
        answer,
        prompt: fs.mode === 'color' ? `Coloriez ${answer}` : item.prompt,
      })
    }
    return (
      <div className="libre-frac-stack" role="group" aria-label={`Fraction ${index + 1}`}>
        <Field label="Forme">
          <LineSelect
            value={fs.kind}
            ariaLabel={`Forme ${index + 1}`}
            options={FRAC_KINDS.map((k) => ({ value: k.value, label: k.label }))}
            onChange={(kind) => applyFrac(kind as ShapeKind, fs.n, fs.d)}
          />
        </Field>
        <div className="libre-inline-triple is-frac">
          <Field label="Parts colorées">
            <NumInput
              compact
              value={String(fs.n)}
              ariaLabel={`Parts colorées ${index + 1}`}
              onCommit={(raw) => {
                const n = Math.round(Number(raw.replace(',', '.')))
                if (!Number.isFinite(n)) return
                applyFrac(fs.kind, n, fs.d)
              }}
            />
          </Field>
          <Field label="Parts totales">
            <NumInput
              compact
              value={String(fs.d)}
              ariaLabel={`Parts totales ${index + 1}`}
              onCommit={(raw) => {
                const d = Math.round(Number(raw.replace(',', '.')))
                if (!Number.isFinite(d)) return
                applyFrac(fs.kind, fs.n, d)
              }}
            />
          </Field>
        </div>
        <Field label="Corrigé">
          <CorrigeBox value={item.answer ?? ''} ariaLabel={`Corrigé ${index + 1}`} />
        </Field>
      </div>
    )
  }

  if (item.isometry) {
    const practice = item.isometry
    return (
      <>
        <Field label="Figure">
          <LineSelect value={practice.modelId} ariaLabel={`Figure ${index + 1}`}
            options={isometryModelsFor(practice.operation).map(({ id, label }) => ({ value: id, label }))}
            onChange={modelId => patch(index, { ...item, isometry: { ...practice, modelId } })} />
        </Field>
        {practice.operation === 'rotate' && <Field label="Sens du quart de tour">
          <LineSelect value={practice.reverse ? 'antihoraire' : 'horaire'} ariaLabel="Sens du quart de tour"
            options={[{ value: 'horaire', label: 'Horaire' }, { value: 'antihoraire', label: 'Antihoraire' }]}
            onChange={value => patch(index, { ...item, isometry: { ...practice, reverse: value === 'antihoraire' } })} />
        </Field>}
      </>
    )
  }

  if (item.layout === 'symmetry-grid' && item.symmetryFigure) {
    const tpl = item.symmetryFigure
    const baseId = tpl.id.replace(/-droite$/, '')
    const rotation = (tpl.rotation ?? 0) as SymRotation
    const applyFigure = (id: string, side: 'left' | 'right', rot: SymRotation) => {
      const next = buildSymmetryFigure(id, side, rot)
      if (!next) return
      patch(index, {
        ...item,
        symmetryFigure: next,
        answer: liveArithmetic && (item.gridRotation || item.cscTask?.kind === 'copy' || !exerciseType.startsWith('tcm-cfr')) ? item.answer : next.id,
      })
    }
    return (
      <>
        {liveArithmetic && item.gridRotation && <Field label="Sens du quart de tour">
          <LineSelect value={item.gridRotation} ariaLabel="Sens du quart de tour"
            options={[{ value: 'clockwise', label: 'Horaire' }, { value: 'counterclockwise', label: 'Antihoraire' }]}
            onChange={(value) => {
              const clockwise = value === 'clockwise'
              patch(index, {
                ...item, gridRotation: clockwise ? 'clockwise' : 'counterclockwise',
                prompt: clockwise ? 'Tournez de 90° dans le sens des aiguilles d’une montre.' : 'Tournez de 90° dans le sens inverse des aiguilles d’une montre.',
                answer: clockwise ? 'Silhouette tournée de 90° dans le sens horaire.' : 'Silhouette tournée de 90° dans le sens antihoraire.',
              })
            }} />
        </Field>}
        <Field label="Figure">
          <LineSelect
            value={baseId}
            ariaLabel={`Figure symétrie ${index + 1}`}
            options={SYMMETRY_TEMPLATES.map((t) => ({
              value: t.id,
              label: SYMMETRY_FIGURE_LABELS[t.id] ?? t.id.replace(/-/g, ' '),
            }))}
            onChange={(id) => applyFigure(id, tpl.side, rotation)}
          />
        </Field>
        <div className="libre-inline-triple is-op">
          <Field label="Côté">
            <LineSelect
              value={tpl.side}
              ariaLabel={`Côté ${index + 1}`}
              options={[
                { value: 'left', label: 'gauche' },
                { value: 'right', label: 'droite' },
              ]}
              onChange={(side) => applyFigure(baseId, side as 'left' | 'right', rotation)}
            />
          </Field>
          <Field label="Rotation">
            <LineSelect
              value={String(rotation)}
              ariaLabel={`Rotation ${index + 1}`}
              options={[
                { value: '0', label: '0° (normal)' },
                { value: '90', label: '+90°' },
                { value: '180', label: '180°' },
                { value: '270', label: '270°' },
              ]}
              onChange={(raw) => {
                const rot = Number(raw) as SymRotation
                applyFigure(baseId, tpl.side, rot)
              }}
            />
          </Field>
        </div>
      </>
    )
  }

  if (item.layout === 'text') {
    const numberEditor = item.complexProblem ? construction
      : problemNumbers ? problemNumberEditor(item, problemNumbers, problemDecimalPlaces)
      : liveArithmetic && isWrittenProblem(item) ? textExerciseEditor(item, exerciseType) : undefined
    const defs = item.problemVarDefs ?? []
    const part = item.problemPart ?? 0
    const editDefs = defs.filter((d) => d.editOn === 'both' || d.editOn === part)
    const vars = item.problemVars ?? {}
    const algebraOptions = algebraProblemOptions(exerciseType)
    const operation = groupedProblemOperationFilter(exerciseType, problemSettings?.problemSelection)
    const groupedOptions = groupedProblemOptions(exerciseType, operation)
    const storyVariant = problemSettings?.geometryWorkshopVariant
    const storyOptions = geometryStoryOptions(exerciseType, storyVariant)
    const complexOptions = exerciseType === COMPLEX_PROBLEMS ? complexProblemOptions : undefined
    const short = !groupedOptions ? item.shortProblem : undefined
    const shortOptions = short && shortProblemOptions(short)
    const fixedOptions = listFalcProblems().filter(({ source }) => source === exerciseType)
    const problemOptions = storyOptions ?? groupedOptions ?? complexOptions ?? shortOptions ?? algebraOptions ??
      (fixedOptions.length ? fixedOptions : problemOptionsForExercise(exerciseType))
    const selectedId = shortOptions?.find(({ variant }) => variant === short?.variant)?.id ?? item.problemTemplateId ??
      fixedOptions.find(({ item: source }) => source.prompt === item.prompt)?.id
    const calculated = liveArithmetic && isWrittenProblem(item)
    const isStory = item.geometryStory
    const level = problemTextLevelFor(isStory ? 'géométrie' : 'algèbre', exerciseType, problemSettings?.problemTextLevel)
    const reading = level === 'a2' && (groupedOptions || item.shortProblem) ? problemReadingText(item, level) : undefined
    const prompt = isStory ? [level === 'a2' ? isStory.a2 : isStory.falc.join('\n'), ...isStory.parts.map(({ question }) => question)].join('\n')
      : reading ? [reading.text, reading.question].filter(Boolean).join('\n')
        : exerciseType.startsWith('problemes-') ? withoutWrittenProblemTitle(item.prompt ?? '') : item.prompt ?? ''
    const replaceProblem = (next: MathItem) => {
      numberEditor?.controls.forEach((_, position) => transientInput(transient, item, 'tracé-' + position)?.write(null))
      patch(index, { ...next, points: item.points })
    }
    const commitVar = (key: string, raw: string) => {
      const n = parseFrNumber(raw)
      if (n == null) return
      const nextVars = { ...vars, [key]: n }
      if (!item.problemTemplateId) return
      const rebuilt = rebuildProblemItems(item.problemTemplateId, nextVars)
      if (rebuilt) onChangeItems(rebuilt.map((part, i) => ({
        ...part, libreId: items[i]?.libreId, libreLocked: items[i]?.libreLocked,
      })))
    }
    return (
      <>
        {problemOptions && part === 0 ? (
          <Field label="Problème dans la banque">
            <LineSelect
              value={problemOptions.some(({ id }) => id === selectedId) ? selectedId! : ''}
              ariaLabel={`Choisir le problème ${index + 1}`}
              options={[
                { value: '', label: 'Aléatoire' },
                ...problemOptions.map((o) => ({ value: o.id, label: o.label })),
              ]}
              onChange={(id) => {
                const rng = createRng(randomSeed())
                const selection = id || problemOptions[int(rng, 0, problemOptions.length - 1)]?.id
                if (!selection) return
                const difficulty = problemSettings?.difficulty ?? 'moyen'
                if (isGeometryStoryProblem(exerciseType)) {
                  const [one] = geometryStoryItems(exerciseType, 1, rng, storyVariant, selection, storyRange(problemBounds))
                  if (one) replaceProblem(one)
                  return
                }
                if (isGroupedProblem(exerciseType)) {
                  const [one] = groupedProblemItems(exerciseType, 1, rng, difficulty, selection, problemDecimalPlaces, problemBounds)
                  if (one) replaceProblem(one)
                  return
                }
                const shortVariant = shortOptions?.find(option => option.id === selection)?.variant
                const one = complexOptions ? complexProblemItems(1, difficulty, rng, selection)[0]
                  : short && shortVariant !== undefined ? redrawShortProblem(short, rng, shortVariant)
                  : fixedOptions.find(({ id }) => id === selection)?.item ?? rollAlgebraProblem(selection, rng)
                if (one) {
                  replaceProblem(one)
                  return
                }
                const rolled = rollProblemItems(selection, rng)
                if (rolled) onChangeItems(rolled.map((part, i) => ({
                  ...part, libreId: items[i]?.libreId, libreLocked: items[i]?.libreLocked,
                })))
              }}
            />
          </Field>
        ) : null}
        {numberEditor
          ? <>
            <MathValueFields model={numberEditor} item={item} transient={transient} onChange={next => patch(index, next)} />
            {calculated && <button type="button" className="button small secondary" onClick={() => {
              const next = redrawProblemValues(numberEditor, problemBounds)
              if (next) replaceProblem(next)
            }}>Tirer de nouvelles valeurs</button>}
          </>
          : editDefs.length > 0 ? (
          <div className="libre-inline-triple is-op">
            {editDefs.map((d) => (
              <Field key={d.key} label={d.label}>
                <NumInput
                  compact
                  value={vars[d.key] != null ? fmt(vars[d.key]!) : ''}
                  ariaLabel={`${d.label} ${index + 1}`}
                  onCommit={(raw) => commitVar(d.key, raw)}
                />
              </Field>
            ))}
          </div>
        ) : null}
        <Field label="Problème / question">
          <textarea
            className="libre-line-input is-textarea"
            rows={3}
            value={prompt}
            aria-label={`Problème ${index + 1}`}
            readOnly={Boolean(calculated || numberEditor || editDefs.length)}
            onChange={(e) => {
              if (calculated || numberEditor || editDefs.length) return
              patch(index, { ...item, prompt: e.target.value })
            }}
          />
        </Field>
        {(item.calcAnswer || !liveArithmetic) && <Field label="Calcul (corrigé)">
          <CorrigeBox value={item.calcAnswer ?? ''} ariaLabel={`Calcul ${index + 1}`} wide />
        </Field>}
        {(item.responseAnswer || !liveArithmetic) && <Field label="Phrase réponse">
          <CorrigeBox value={item.responseAnswer ?? ''} ariaLabel={`Phrase ${index + 1}`} wide />
        </Field>}
        <Field label="Réponse">
          {liveArithmetic && !calculated && !numberEditor && !editDefs.length && !item.problemTemplateId && !item.shortProblem ? (
            <LineInput value={item.answer} wide ariaLabel={`Réponse ${index + 1}`}
              onChange={(answer) => patch(index, { ...item, answer })} />
          ) : <CorrigeBox value={item.answer ?? ''} ariaLabel={'Réponse ' + (index + 1)} />}
        </Field>
      </>
    )
  }

  if (item.layout === 'geo' && item.geoNameCard) {
    return (
      <>
        <Field label="Forme">
          <LineSelect
            value={namedFigureKey(item)}
            ariaLabel={`Forme ${index + 1}`}
            options={NAMED_FIGURE_OPTIONS.map((o) => ({
              value: o.key,
              label: o.label,
            }))}
            onChange={(key) => patch(index, applyNamedFigure(item, key, withProps))}
          />
        </Field>
        {(item.propertyLines ?? []).map((line, li) => (
          <Field key={`prop-${li}`} label={line.label}>
            <CorrigeBox
              value={line.answer}
              ariaLabel={`${line.label} ${index + 1}`}
            />
          </Field>
        ))}
      </>
    )
  }

  if (item.layout === 'segment-measure' && item.segments) {
    if (liveArithmetic) {
      const segments = item.segments
      const apply = (position: number, mm: number, unit: 'cm' | 'mm') => {
        const changed = segments.map((seg, i) => i === position
          ? { ...seg, mm, unit, display: fmt(unit === 'cm' ? mm / 10 : mm) } : seg)
        patch(index, recalcTpmLibreItem({ ...item, segments: changed }, exerciseType))
      }
      return (
        <>
          {segments.map((seg, position) => (
            <div key={position} className="libre-inline-triple">
              <Field label={`Segment ${String.fromCharCode(65 + position)}`}>
                <NumInput value={seg.display} ariaLabel={`Longueur ${position + 1}`} applyWhileTyping
                  min={seg.unit === 'cm' ? 1 : 10} max={seg.unit === 'cm' ? 16 : 160} step={seg.unit === 'cm' ? 0.1 : 1}
                  transient={transientInput(transient, item, `longueur-${position}`)}
                  validate={(value) => {
                    const mm = Math.round(seg.unit === 'cm' ? value * 10 : value)
                    if (mm < 10 || mm > 160) return 'Choisissez une longueur de 10 à 160 mm.'
                    if (segments.some((other, i) => i !== position && other.mm === mm)) return 'Choisissez une longueur différente des autres.'
                  }}
                  onCommit={(raw) => {
                    const value = parseFrNumber(raw)
                    if (value != null) apply(position, Math.round(seg.unit === 'cm' ? value * 10 : value), seg.unit)
                  }} />
              </Field>
              <Field label="Unité">
                <LineSelect value={seg.unit} ariaLabel={`Unité ${position + 1}`}
                  options={[{ value: 'mm', label: 'mm' }, { value: 'cm', label: 'cm' }]}
                  onChange={(unit) => apply(position, seg.mm, unit as 'mm' | 'cm')} />
              </Field>
            </div>
          ))}
          <Field label="Corrigé"><CorrigeBox value={item.answer} ariaLabel={`Corrigé ${index + 1}`} /></Field>
        </>
      )
    }
    return (
      <>
        {item.segments.map((seg, si) => (
          <div key={`seg-${si}`} className="libre-inline-triple">
            <Field label={`Segment ${String.fromCharCode(97 + si)}`}>
              <NumInput
                value={seg.display}
                ariaLabel={`Longueur ${si + 1}`}
                onCommit={(display) => {
                  const segments = item.segments!.map((s, j) =>
                    j === si ? { ...s, display } : s,
                  )
                  patch(index, { ...item, segments })
                }}
              />
            </Field>
            <Field label="Unité">
              <LineSelect
                value={seg.unit}
                ariaLabel={`Unité ${si + 1}`}
                options={[
                  { value: 'mm', label: 'mm' },
                  { value: 'cm', label: 'cm' },
                ]}
                onChange={(unit) => {
                  const segments = item.segments!.map((s, j) =>
                    j === si ? { ...s, unit: unit as 'mm' | 'cm' } : s,
                  )
                  patch(index, { ...item, segments })
                }}
              />
            </Field>
          </div>
        ))}
        {(item.options ?? []).map((q, qi) => {
          const answers = (item.answer ?? '').split(';').map((s) => s.trim())
          while (answers.length < (item.options?.length ?? 0)) answers.push('')
          return (
            <div key={`q-${qi}`} className="libre-inline-triple is-op">
              <Field label={`Question ${qi + 1}`}>
                <LineInput
                  wide
                  value={q}
                  ariaLabel={`Question ${qi + 1}`}
                  onChange={(raw) => {
                    const options = [...(item.options ?? [])]
                    options[qi] = raw
                    patch(index, { ...item, options })
                  }}
                />
              </Field>
              <Field label={`Corrigé ${qi + 1}`}>
                <LineInput
                  answer
                  compact
                  value={answers[qi] ?? ''}
                  ariaLabel={`Corrigé question ${qi + 1}`}
                  onChange={(raw) => {
                    const next = [...answers]
                    next[qi] = raw.trim()
                    patch(index, { ...item, answer: next.join(' ; ') })
                  }}
                />
              </Field>
            </div>
          )
        })}
      </>
    )
  }

  // Ex. 11 — fractions en lettres : n et d sur une ligne → texte FR + fraction.
  if (item.layout === 'inline' && exerciseType.includes('ex11')) {
    const parts = fractionPartsFromItem(item)
    const n = parts?.n ?? 1
    const d = parts?.d ?? 2
    const term = (item.prompt ?? '').replace(/\s*=\s*$/, '') || fractionTermFr(n, d)
    const applyNd = (nn: number, dd: number) => {
      const safeN = Math.max(1, Math.round(nn) || 1)
      const safeD = Math.max(2, Math.round(dd) || 2)
      const nextTerm = fractionTermFr(safeN, safeD)
      patch(index, {
        ...item,
        a: safeN,
        b: safeD,
        prompt: `${nextTerm} =`,
        answer: `${safeN}/${safeD}`,
      })
    }
    return (
      <>
        <div className="libre-inline-triple is-frac">
          <Field label="Numérateur">
            <NumInput
              compact
              value={String(n)}
              ariaLabel={`Numérateur ${index + 1}`}
              onCommit={(raw) => {
                const nn = Number(raw.replace(',', '.'))
                if (!Number.isFinite(nn)) return
                applyNd(nn, d)
              }}
            />
          </Field>
          <Field label="Dénominateur">
            <NumInput
              compact
              value={String(d)}
              ariaLabel={`Dénominateur ${index + 1}`}
              onCommit={(raw) => {
                const dd = Number(raw.replace(',', '.'))
                if (!Number.isFinite(dd)) return
                applyNd(n, dd)
              }}
            />
          </Field>
        </div>
        <Field label="Texte">
          <LineInput
            answer
            wide
            value={term}
            ariaLabel={`Texte ${index + 1}`}
            onChange={() => {}}
          />
        </Field>
        <Field label="Corrigé">
          <LineInput
            answer
            value={item.answer ?? `${n}/${d}`}
            ariaLabel={`Corrigé ${index + 1}`}
            onChange={(answer) => patch(index, { ...item, answer })}
          />
        </Field>
      </>
    )
  }

  if (item.convert) {
    const massConversion = exerciseType === 'conversions-masse'
    const cfrLengthConversion = exerciseType === 'tcm-cfr-ex20'
    const family: ConvertFamily = massConversion ? 'poids' :
      item.convert.family ?? inferConvertFamily(item.convert.from, item.convert.to)
    const fixedUnits: readonly string[] | undefined = massConversion ? MASS_CONVERSION_UNITS :
      cfrLengthConversion ? ['m', 'dm', 'cm', 'mm'] : undefined
    const unitOpts = unitSelectOptions(family).filter(({ value }) => !fixedUnits || fixedUnits.includes(value))
    const applyConvert = (next: {
      value?: string
      from?: string
      to?: string
      family?: ConvertFamily
    }) => {
      const nextFamily = massConversion ? 'poids' : next.family ?? family
      const units = fixedUnits ?? unitsForFamily(nextFamily)
      let from = next.from ?? item.convert!.from
      let to = next.to ?? item.convert!.to
      if (!units.includes(from)) from = units[Math.min(3, units.length - 1)] ?? units[0]!
      if (!units.includes(to) || to === from) {
        to = units.find((u) => u !== from) ?? units[0]!
      }
      const changed = {
        ...item,
        convert: {
          value: next.value ?? item.convert!.value,
          from,
          to,
          family: nextFamily,
        },
      }
      const recalculated = liveArithmetic ? recalcTpmLibreItem(changed, exerciseType) : changed
      patch(index, cfrLengthConversion && liveArithmetic
        ? { ...recalculated, answer: recalculated.answer.replace(' ' + to, ''), prompt: recalculated.prompt + ' □ ' + to }
        : recalculated)
    }
    return (
      <div className="libre-frac-stack" role="group" aria-label={`Conversion ${index + 1}`}>
        <div className="libre-inline-triple is-op">
          <Field label="Valeur">
            <NumInput
              compact
              value={item.convert.value}
              ariaLabel={`Valeur ${index + 1}`}
              applyWhileTyping={liveArithmetic}
              transient={transientInput(transient, item, 'value')}
              validate={liveArithmetic ? (value) => {
                const result = convertValue(value, item.convert!.from, item.convert!.to, family)
                if (value < 0) return 'Saisissez une valeur positive ou nulle.'
                if (result == null || !Number.isFinite(result)) return 'Ces unités ne permettent pas de convertir cette valeur.'
              } : undefined}
              onCommit={(value) => applyConvert({ value })}
            />
          </Field>
          {!liveArithmetic && !massConversion && <Field label="Unité">
            <LineSelect
              value={family}
              ariaLabel={`Famille d’unités ${index + 1}`}
              options={[...CONVERT_FAMILY_OPTIONS]}
              onChange={(fam) => applyConvert({ family: fam as ConvertFamily })}
            />
          </Field>}
        </div>
        <div className="libre-inline-triple is-op">
          <Field label="De">
            <LineSelect
              value={item.convert.from}
              ariaLabel={`Unité départ ${index + 1}`}
              options={unitOpts}
              onChange={(from) => applyConvert({ from })}
            />
          </Field>
          <Field label="Vers">
            <LineSelect
              value={item.convert.to}
              ariaLabel={`Unité arrivée ${index + 1}`}
              options={unitOpts}
              onChange={(to) => applyConvert({ to })}
            />
          </Field>
        </div>
        <Field label="Corrigé">
          <CorrigeBox value={item.answer ?? ''} ariaLabel={`Corrigé conversion ${index + 1}`} />
        </Field>
      </div>
    )
  }

  if (
    item.layout === 'inline' &&
    /\/\s*\d/.test(item.prompt ?? '') &&
    exerciseType !== 'tpm-fractions-mixte' &&
    !item.labels?.some((l) => l.startsWith('frac-'))
  ) {
    const m = (item.prompt ?? '').match(/(-?\d+)\s*\/\s*(-?\d+)/)
    const n = m?.[1] ?? '1'
    const d = m?.[2] ?? '2'
    return (
      <div className="libre-inline-triple">
        <Field label="Numérateur">
          <NumInput
            value={n}
            ariaLabel={`Numérateur ${index + 1}`}
            onCommit={(nn) =>
              patch(index, { ...item, prompt: `${nn}/${d} =` })
            }
          />
        </Field>
        <Field label="Dénominateur">
          <NumInput
            value={d}
            ariaLabel={`Dénominateur ${index + 1}`}
            onCommit={(dd) =>
              patch(index, { ...item, prompt: `${n}/${dd} =` })
            }
          />
        </Field>
        <Field label="Corrigé">
          <LineInput
            answer
            value={item.answer ?? ''}
            ariaLabel={`Corrigé fraction ${index + 1}`}
            onChange={(answer) => patch(index, { ...item, answer })}
          />
        </Field>
      </div>
    )
  }

  if (
    item.layout === 'geo' &&
    item.figure &&
    !item.geoDualPads &&
    !item.geoNameCard &&
    hasMeasureDims(item.dims)
  ) {
    const dims = item.dims ?? {}
    const fields = MEASURE_DIM_FIELDS.filter((field) => dims[field.key] != null)
    return (
      <>
        <div className="libre-inline-triple">
          {fields.map((field) => (
            <Field key={field.key} label={field.label}>
              <NumInput
                compact
                value={fmt(Number(dims[field.key]))}
                ariaLabel={`${field.label} ${index + 1}`}
                onCommit={(raw) => {
                  const v = Number(raw.replace(',', '.'))
                  if (!Number.isFinite(v)) return
                  patch(index, { ...item, dims: { ...dims, [field.key]: v } })
                }}
              />
            </Field>
          ))}
        </div>
        <Field label="Corrigé">
          <CorrigeBox
            value={item.responseAnswer ?? item.answer ?? ''}
            ariaLabel={`Corrigé ${index + 1}`}
          />
        </Field>
      </>
    )
  }

  if (item.layout === 'geo' && item.figure && !item.geoDualPads && !item.geoNameCard) {
    const choices = liveArithmetic ? schoolFigureChoices(exerciseType) : []
    if (choices.length) {
      const choice = choices.find(({ item: option }) => exerciseType === FIGURE_PROPERTIES
        ? option.figure === item.figure && option.dims?.triangleKind === item.dims?.triangleKind && option.dims?.trapezoidKind === item.dims?.trapezoidKind
        : option.answer === item.answer)
      return (
        <>
          <Field label="Forme">
            <LineSelect value={choice?.label ?? ''} ariaLabel={`Forme ${index + 1}`}
              options={choices.map(({ label }) => ({ value: label, label }))}
              onChange={(label) => {
                const next = choices.find((option) => option.label === label)
                if (next) patch(index, { ...item, ...next.item, propertyLines: next.item.propertyLines })
              }} />
          </Field>
          {(item.propertyLines ?? [{ label: 'Corrigé', answer: item.answer }]).map(({ label, answer }) =>
            <Field label={label} key={label}><CorrigeBox value={answer} ariaLabel={`${label} ${index + 1}`} /></Field>)}
        </>
      )
    }
    return (
      <>
        <Field label="Forme">
          <LineSelect
            value={item.figure}
            ariaLabel={`Forme ${index + 1}`}
            options={SCHOOL_FIGURES.map((fig) => ({ value: fig.figure, label: fig.label }))}
            onChange={(figure) => {
              const label = SCHOOL_FIGURES.find((fig) => fig.figure === figure)?.label
              patch(index, {
                ...item,
                figure: figure as Figure,
                ...(item.propertyLines ? {} : { answer: label ?? item.answer }),
              })
            }}
          />
        </Field>
        {item.propertyLines?.length ? (
          item.propertyLines.map((line, li) => (
            <Field key={`prop-${li}`} label={line.label}>
              <CorrigeBox value={line.answer} ariaLabel={`${line.label} ${index + 1}`} />
            </Field>
          ))
        ) : (
          <Field label="Corrigé">
            <CorrigeBox value={item.answer ?? ''} ariaLabel={`Corrigé ${index + 1}`} />
          </Field>
        )}
      </>
    )
  }

  if (item.layout === 'geo' && item.geoDualPads) {
    const dims = item.dims ?? {}
    const isSideFromPerim =
      exerciseType.includes('ex25') ||
      exerciseType.includes('ex26') ||
      dims.perimeter != null ||
      /\[périmètre\]|\[perimetre\]/i.test(item.prompt ?? '')
    if (isSideFromPerim) {
      return (
        <>
          <Field label="Énoncé (utilisez [périmètre] et [côté])">
            <textarea
              className="libre-line-input is-textarea"
              rows={2}
              value={item.prompt ?? ''}
              aria-label={`Énoncé ${index + 1}`}
              onChange={(e) => patch(index, { ...item, prompt: e.target.value })}
            />
          </Field>
          <div className="libre-inline-triple is-op">
            <Field label="Périmètre (cm)">
              <NumInput
                compact
                value={dims.perimeter != null ? fmt(dims.perimeter) : ''}
                ariaLabel={`Périmètre ${index + 1}`}
                onCommit={(raw) => {
                  const perimeter = Number(raw.replace(',', '.'))
                  if (!Number.isFinite(perimeter)) return
                  patch(index, {
                    ...item,
                    dims: { ...dims, perimeter },
                  })
                }}
              />
            </Field>
            {item.figure === 'rectangle' ? (
              <>
                <Field label="Longueur connue">
                  <NumInput
                    compact
                    value={dims.length != null ? fmt(dims.length) : ''}
                    ariaLabel={`Longueur ${index + 1}`}
                    onCommit={(raw) => {
                      const length = Number(raw.replace(',', '.'))
                      if (!Number.isFinite(length)) return
                      patch(index, {
                        ...item,
                        dims: {
                          ...dims,
                          length,
                          width: undefined,
                        },
                      })
                    }}
                  />
                </Field>
                <Field label="Largeur connue">
                  <NumInput
                    compact
                    value={dims.width != null ? fmt(dims.width) : ''}
                    ariaLabel={`Largeur ${index + 1}`}
                    onCommit={(raw) => {
                      const width = Number(raw.replace(',', '.'))
                      if (!Number.isFinite(width)) return
                      patch(index, {
                        ...item,
                        dims: {
                          ...dims,
                          width,
                          length: undefined,
                        },
                      })
                    }}
                  />
                </Field>
              </>
            ) : null}
          </div>
          <Field label="Corrigé (côté)">
            <CorrigeBox value={item.answer ?? ''} ariaLabel={`Corrigé ${index + 1}`} />
          </Field>
        </>
      )
    }
    return (
      <>
        {item.figure === 'square' ? (
          <Field label="Côté">
            <NumInput
              value={dims.side != null ? fmt(dims.side) : dims.length != null ? fmt(dims.length) : ''}
              ariaLabel={`Côté ${index + 1}`}
              onCommit={(raw) => {
                const side = Number(raw.replace(',', '.'))
                if (!Number.isFinite(side)) return
                patch(index, { ...item, dims: { ...dims, side, length: side } })
              }}
            />
          </Field>
        ) : null}
        {item.figure === 'rectangle' ? (
          <div className="libre-inline-triple">
            <Field label="Longueur">
              <NumInput
                value={dims.length != null ? fmt(dims.length) : ''}
                ariaLabel={`Longueur ${index + 1}`}
                onCommit={(raw) => {
                  const length = Number(raw.replace(',', '.'))
                  if (!Number.isFinite(length)) return
                  patch(index, {
                    ...item,
                    dims: { ...dims, length },
                  })
                }}
              />
            </Field>
            <Field label="Largeur">
              <NumInput
                value={dims.width != null ? fmt(dims.width) : ''}
                ariaLabel={`Largeur ${index + 1}`}
                onCommit={(raw) => {
                  const width = Number(raw.replace(',', '.'))
                  if (!Number.isFinite(width)) return
                  patch(index, {
                    ...item,
                    dims: { ...dims, width },
                  })
                }}
              />
            </Field>
          </div>
        ) : null}
        {item.figure === 'triangle' ? (
          <div className="libre-inline-triple">
            {(['a', 'b', 'c', 'height'] as const).map((key) => (
              <Field key={key} label={key === 'height' ? 'Hauteur h' : `Côté ${key}`}>
                <NumInput
                  value={dims[key] != null ? fmt(Number(dims[key])) : ''}
                  ariaLabel={`${key} ${index + 1}`}
                  onCommit={(raw) => {
                    const v = Number(raw.replace(',', '.'))
                    if (!Number.isFinite(v)) return
                    patch(index, {
                      ...item,
                      dims: { ...dims, [key]: v },
                    })
                  }}
                />
              </Field>
            ))}
          </div>
        ) : null}
        {item.figure === 'parallelogram' ? (
          <div className="libre-inline-triple">
            {(
              [
                { key: 'base', label: 'Base' },
                { key: 'side', label: 'Côté' },
                { key: 'height', label: 'Hauteur h' },
              ] as const
            ).map(({ key, label }) => (
              <Field key={key} label={label}>
                <NumInput
                  value={dims[key] != null ? fmt(Number(dims[key])) : ''}
                  ariaLabel={`${label} ${index + 1}`}
                  onCommit={(raw) => {
                    const v = Number(raw.replace(',', '.'))
                    if (!Number.isFinite(v)) return
                    patch(index, { ...item, dims: { ...dims, [key]: v } })
                  }}
                />
              </Field>
            ))}
          </div>
        ) : null}
        {item.figure === 'rhombus' ? (
          <div className="libre-inline-triple">
            {(
              [
                { key: 'side', label: 'Côté c' },
                { key: 'd1', label: 'Diagonale d₁' },
                { key: 'd2', label: 'Diagonale d₂' },
              ] as const
            ).map(({ key, label }) => (
              <Field key={key} label={label}>
                <NumInput
                  value={dims[key] != null ? fmt(Number(dims[key])) : ''}
                  ariaLabel={`${label} ${index + 1}`}
                  onCommit={(raw) => {
                    const v = Number(raw.replace(',', '.'))
                    if (!Number.isFinite(v)) return
                    patch(index, { ...item, dims: { ...dims, [key]: v } })
                  }}
                />
              </Field>
            ))}
          </div>
        ) : null}
        {item.figure === 'trapezoid' ? (
          <div className="libre-inline-triple">
            {(
              [
                { key: 'top', label: 'Base a' },
                { key: 'bottom', label: 'Base b' },
                { key: 'c', label: 'Côté c' },
                { key: 'height', label: 'Hauteur h' },
              ] as const
            ).map(({ key, label }) => (
              <Field key={key} label={label}>
                <NumInput
                  value={
                    key === 'c'
                      ? dims.c != null
                        ? fmt(Number(dims.c))
                        : dims.side != null
                          ? fmt(Number(dims.side))
                          : ''
                      : dims[key] != null
                        ? fmt(Number(dims[key]))
                        : ''
                  }
                  ariaLabel={`${label} ${index + 1}`}
                  onCommit={(raw) => {
                    const v = Number(raw.replace(',', '.'))
                    if (!Number.isFinite(v)) return
                    patch(index, { ...item, dims: { ...dims, [key]: v } })
                  }}
                />
              </Field>
            ))}
          </div>
        ) : null}
        {item.figure === 'circle' ? (
          <Field label="Diamètre">
            <NumInput
              value={dims.diameter != null ? fmt(dims.diameter) : ''}
              ariaLabel={`Diamètre ${index + 1}`}
              onCommit={(raw) => {
                const diameter = Number(raw.replace(',', '.'))
                if (!Number.isFinite(diameter)) return
                patch(index, {
                  ...item,
                  dims: { ...dims, diameter, radius: diameter / 2 },
                })
              }}
            />
          </Field>
        ) : null}
        <Field label="Périmètre">
          <CorrigeBox
            value={item.propertyLines?.find((l) => /Périmètre/i.test(l.label))?.answer ?? ''}
            ariaLabel={`Périmètre ${index + 1}`}
          />
        </Field>
        <Field label="Aire">
          <CorrigeBox
            value={item.propertyLines?.find((l) => /Aire/i.test(l.label))?.answer ?? ''}
            ariaLabel={`Aire ${index + 1}`}
          />
        </Field>
      </>
    )
  }

  if (item.layout === 'coord' && item.coordScene) {
    const scene = item.coordScene
    const cscAxes=item.cscTask?.kind==='coordinates-left'?item.cscTask:undefined
    if (liveArithmetic && cscAxes && scene.variant === 'cells') {
      const applyMarks = (marks: typeof scene.marks) => {
        const coordQuestions = marks.map((mark) => ({
          prompt: COORD_SHAPE_LABEL[mark.kind], answer: formatCellCoord(mark.x, mark.y, scene.axis),
          kind: mark.kind, reply: 'pair' as const,
        }))
        patch(index, { ...item, coordScene: { ...scene, marks }, coordQuestions,
          answer: coordQuestions.map(({ prompt, answer }) => prompt + ' : ' + answer).join(' · ') })
      }
      const axis = (horizontal: boolean) => (
        <Field label={horizontal ? 'Sens horizontal' : 'Sens vertical'}>
          <LineSelect ariaLabel={horizontal ? 'Sens horizontal' : 'Sens vertical'}
            value={horizontal ? cscAxes.xDirection ?? 'left-to-right' : cscAxes.yDirection ?? 'bottom-to-top'}
            options={horizontal ? [
              { value: 'left-to-right', label: 'A à gauche' }, { value: 'right-to-left', label: 'A à droite' },
            ] : [
              { value: 'bottom-to-top', label: '1 en bas' }, { value: 'top-to-bottom', label: '1 en haut' },
            ]}
            onChange={(value) => patch(index, { ...item, cscTask: { ...cscAxes,
              ...(horizontal ? { xDirection: value as 'left-to-right' | 'right-to-left' } :
                { yDirection: value as 'bottom-to-top' | 'top-to-bottom' }),
            } })} />
        </Field>
      )
      return (
        <>
          <div className="libre-inline-triple">{axis(true)}{axis(false)}</div>
          {scene.marks.map((mark, position) => (
            <div key={position} className="libre-inline-triple">
              <Field label={'Forme ' + (position + 1)}>
                <LineSelect ariaLabel={'Forme ' + (position + 1)} value={mark.kind}
                  options={COORD_SHAPES.filter((kind) => kind === mark.kind ||
                    !scene.marks.some((other) => other.kind === kind)).map((value) => ({ value, label: COORD_SHAPE_LABEL[value] }))}
                  onChange={(kind) => applyMarks(scene.marks.map((other, i) =>
                    i === position ? { ...mark, kind: kind as typeof mark.kind } : other))} />
              </Field>
              {(['x', 'y'] as const).map((coordinate) => {
                const label = coordinate === 'x' ? 'Colonne' : 'Ligne'
                const validate = (value: number) => {
                  const max = coordinate === 'x' ? scene.cols : scene.rows
                  if (!Number.isInteger(value) || value < 1 || value > max) return 'Choisissez une case du tableau.'
                  const changed = { ...mark, [coordinate]: value }
                  if (scene.marks.some((other, i) => i !== position && changed.x === other.x && changed.y === other.y)) {
                    return 'Cette case contient déjà une forme.'
                  }
                }
                return (
                  <Field key={coordinate} label={label}>
                    <NumInput compact value={String(mark[coordinate])} ariaLabel={label + ' ' + (position + 1)}
                      applyWhileTyping validate={validate} transient={transientInput(transient, item, coordinate + position)}
                      onCommit={(raw) => {
                        const value = parseFrNumber(raw)
                        if (value != null) applyMarks(scene.marks.map((other, i) =>
                          i === position ? { ...mark, [coordinate]: value } : other))
                      }} />
                  </Field>
                )
              })}
            </div>
          ))}
          <Field label="Corrigé"><CorrigeBox value={item.answer} ariaLabel="Corrigé du repérage" /></Field>
        </>
      )
    }
    const unitSquares = scene.unitSquares === 2 ? 2 : 1
    const positiveCells = liveArithmetic && exerciseType === 'tcm-cfr-ex27' ? scene.cols - (scene.originCol ?? 2) : 24
    const maxUnit = positiveCells / unitSquares
    const step = unitSquares === 2 ? 0.5 : 1
    const clampAxis = (n: number) => {
      const snapped = Math.round(n / step) * step
      return Math.round(Math.max(0, Math.min(maxUnit, snapped)) * 1000) / 1000
    }
    const pair = (x: number, y: number) => `(${fmt(x)} ; ${fmt(y)})`
    const marks = scene.marks ?? []
    const syncFromMarks = (
      nextMarks: NonNullable<typeof scene.marks>,
      scenePatch?: Partial<typeof scene>,
    ) => {
      const place = nextMarks.filter((m) => m.reveal === 'answer')
      const read = nextMarks.filter((m) => m.reveal !== 'answer')
      const coordQuestions = [
        ...place.map((p) => ({
          prompt: `Placez ${p.label ?? ''}${pair(p.x, p.y)}`,
          answer: pair(p.x, p.y),
          reply: 'pair' as const,
        })),
        ...read.map((p) => ({
          prompt: `Écrivez les coordonnées du point ${p.label ?? ''}.`,
          answer: pair(p.x, p.y),
          reply: 'pair' as const,
        })),
      ]
      patch(index, {
        ...item,
        coordScene: { ...scene, ...scenePatch, marks: nextMarks },
        coordQuestions,
        answer: nextMarks.map((p) => `${p.label ?? ''}${pair(p.x, p.y)}`).join(' ; '),
      })
    }
    return (
      <>
        {cscAxes&&<>
          <Field label="Sens horizontal"><LineSelect ariaLabel="Sens de l’axe horizontal" value={cscAxes.xDirection??(item.coordTask==='place'?'right-to-left':'left-to-right')} options={[{value:'left-to-right',label:'A à gauche → lettres vers la droite'},{value:'right-to-left',label:'A à droite → lettres vers la gauche'}]} onChange={value=>patch(index,{...item,cscTask:{...cscAxes,xDirection:value as 'left-to-right'|'right-to-left'}})}/></Field>
          <Field label="Sens vertical"><LineSelect ariaLabel="Sens de l’axe vertical" value={cscAxes.yDirection??(item.coordTask==='place'?'top-to-bottom':'bottom-to-top')} options={[{value:'bottom-to-top',label:'1 en bas → nombres vers le haut'},{value:'top-to-bottom',label:'1 en haut → nombres vers le bas'}]} onChange={value=>patch(index,{...item,cscTask:{...cscAxes,yDirection:value as 'bottom-to-top'|'top-to-bottom'}})}/></Field>
        </>}
        <Field label="Graduation">
          <LineSelect
            value={String(unitSquares)}
            ariaLabel="Type de plan"
            options={[
              { value: '1', label: '1 / carré (1 u = 1 case)' },
              { value: '2', label: '2 / carré (1 u = 2 cases)' },
            ]}
            onChange={(v) => {
              const us = Number(v) as 1 | 2
              const nextMax = positiveCells / us
              const nextStep = us === 2 ? 0.5 : 1
              const snap = (n: number) => {
                const s = Math.round(n / nextStep) * nextStep
                return Math.round(Math.max(0, Math.min(nextMax, s)) * 1000) / 1000
              }
              const nextMarks = marks.map((p) => ({ ...p, x: snap(p.x), y: snap(p.y) }))
              syncFromMarks(nextMarks, {
                unitSquares: us,
                labelStep: liveArithmetic ? 1 : us === 1 ? 2 : 1,
                step: nextStep,
                rangeX: nextMax + (liveArithmetic ? 0 : 1),
                rangeY: nextMax + (liveArithmetic ? 0 : 1),
              })
            }}
          />
        </Field>
        {marks.map((m, mi) => (
          <div key={`mk-${mi}`} className="libre-inline-triple">
            <Field label={`Point ${mi + 1}`}>
              <LineInput
                value={m.label ?? ''}
                ariaLabel={`Lettre ${mi + 1}`}
                onChange={(label) => {
                  const next = marks.map((p, j) => (j === mi ? { ...p, label } : p))
                  syncFromMarks(next)
                }}
              />
            </Field>
            <Field label="x">
              <NumInput
                value={fmt(m.x)}
                ariaLabel={`x ${mi + 1}`}
                onCommit={(raw) => {
                  const parsed = parseFrNumber(raw)
                  if (parsed == null) return
                  const x = clampAxis(parsed)
                  const next = marks.map((p, j) => (j === mi ? { ...p, x } : p))
                  syncFromMarks(next)
                }}
              />
            </Field>
            <Field label="y">
              <NumInput
                value={fmt(m.y)}
                ariaLabel={`y ${mi + 1}`}
                onCommit={(raw) => {
                  const parsed = parseFrNumber(raw)
                  if (parsed == null) return
                  const y = clampAxis(parsed)
                  const next = marks.map((p, j) => (j === mi ? { ...p, y } : p))
                  syncFromMarks(next)
                }}
              />
            </Field>
          </div>
        ))}
      </>
    )
  }

  if (item.layout === 'metro-map' && item.metroQuestions) {
    const map = item.metroMap ?? METRO_MAPS[0]!
    const questions = (item.metroQuestions ?? []).map((q) => hydrateMetroQuestion(q, map))
    const lineOpts = map.lines.map((l) => ({ value: l.name, label: l.name }))
    const cellOpts = allMetroCells(map).map((c) => ({ value: c, label: c }))
    const commitQuestions = (metroQuestions: MetroQuestion[]) => {
      patch(index, {
        ...item,
        metroMap: map,
        metroQuestions,
        answer: metroQuestions.map((m) => m.answer).join(' ; '),
      })
    }
    const moveQuestion = (from: number, to: number) => {
      if (to < 0 || to >= questions.length) return
      const next = [...questions]
      const [row] = next.splice(from, 1)
      if (!row) return
      next.splice(to, 0, row)
      commitQuestions(next)
    }
    const replaceAt = (qi: number, nextQ: MetroQuestion) => {
      const metroQuestions = questions.map((q, i) => (i === qi ? nextQ : q))
      commitQuestions(metroQuestions)
    }
    const kindLabel = (kind: MetroQuestionKind): string => {
      if (kind === 'crossing') return 'Croisement'
      if (kind === 'gare-where') return 'Gare → case'
      if (kind === 'gare-which') return 'Case → gare'
      if (kind === 'path') return 'Parcours'
      return 'Départ / arrivée'
    }
    return (
      <>
        <Field label="Plan">
          <LineSelect
            value={map.id}
            ariaLabel="Plan de métro"
            options={METRO_MAPS.map((m, i) => ({
              value: m.id,
              label: metroMapLabel(m, i),
            }))}
            onChange={(id) => {
              const nextMap = METRO_MAPS.find((m) => m.id === id) ?? METRO_MAPS[0]!
              const metroQuestions = generateMetroQuestions(
                createRng((id.length * 997 + questions.length * 13 + 1) >>> 0),
                nextMap,
              )
              patch(index, {
                ...item,
                metroMap: nextMap,
                metroQuestions,
                answer: metroQuestions.map((m) => m.answer).join(' ; '),
              })
            }}
          />
        </Field>
        <div className="libre-metro-toolbar">
          <button
            type="button"
            className="button secondary"
            onClick={() => {
              const shuffled = [...questions]
              for (let i = shuffled.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1))
                ;[shuffled[i], shuffled[j]] = [shuffled[j]!, shuffled[i]!]
              }
              commitQuestions(shuffled)
            }}
          >
            Mélanger l’ordre
          </button>
        </div>
        {questions.map((q, qi) => {
          const kind = inferMetroQuestionKind(q)
          const names = q.lineNames ?? []
          const crossingWarn =
            kind === 'crossing'
              ? metroCrossingWarning(map, names[0] ?? '', names[1] ?? '')
              : undefined
          return (
            <div
              key={`mq-${qi}`}
              className="libre-metro-question"
              onDragOver={(e) => {
                e.preventDefault()
                e.dataTransfer.dropEffect = 'move'
              }}
              onDrop={(e) => {
                e.preventDefault()
                const from = Number(e.dataTransfer.getData('text/plain'))
                if (!Number.isFinite(from) || from === qi) return
                moveQuestion(from, qi)
              }}
            >
              <div
                className="libre-metro-order"
                aria-label={`Ordre question ${qi + 1}`}
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.setData('text/plain', String(qi))
                  e.dataTransfer.effectAllowed = 'move'
                }}
              >
                <button
                  type="button"
                  className="button secondary libre-metro-move"
                  aria-label={`Monter la question ${qi + 1}`}
                  disabled={qi === 0}
                  onClick={() => moveQuestion(qi, qi - 1)}
                >
                  ↑
                </button>
                <button
                  type="button"
                  className="button secondary libre-metro-move"
                  aria-label={`Descendre la question ${qi + 1}`}
                  disabled={qi >= questions.length - 1}
                  onClick={() => moveQuestion(qi, qi + 1)}
                >
                  ↓
                </button>
              </div>
              <div className="libre-metro-body">
                <p className="libre-metro-kind muted">
                  Q{qi + 1} — {kindLabel(kind)}
                </p>
                <p className="libre-metro-prompt">{q.prompt}</p>
                <div className="libre-inline-triple">
                  {kind === 'crossing' ? (
                    <>
                      <Field label="Métro 1">
                        <LineSelect
                          value={names[0] ?? lineOpts[0]?.value ?? ''}
                          ariaLabel={`Métro 1 question ${qi + 1}`}
                          options={lineOpts}
                          onChange={(name) => {
                            const other =
                              names[1] && names[1] !== name
                                ? names[1]
                                : (lineOpts.find((o) => o.value !== name)?.value ?? name)
                            replaceAt(
                              qi,
                              buildMetroQuestion('crossing', map, {
                                lineNames: [name, other],
                              }),
                            )
                          }}
                        />
                      </Field>
                      <Field label="Métro 2">
                        <LineSelect
                          value={names[1] ?? lineOpts[1]?.value ?? lineOpts[0]?.value ?? ''}
                          ariaLabel={`Métro 2 question ${qi + 1}`}
                          options={lineOpts}
                          onChange={(name) => {
                            const first =
                              names[0] && names[0] !== name
                                ? names[0]
                                : (lineOpts.find((o) => o.value !== name)?.value ?? name)
                            replaceAt(
                              qi,
                              buildMetroQuestion('crossing', map, {
                                lineNames: [first, name],
                              }),
                            )
                          }}
                        />
                      </Field>
                    </>
                  ) : null}
                  {kind === 'gare-where' ? (
                    <Field label="Gare">
                      <LineSelect
                        value={names[0] ?? lineOpts[0]?.value ?? ''}
                        ariaLabel={`Gare question ${qi + 1}`}
                        options={lineOpts}
                        onChange={(name) =>
                          replaceAt(
                            qi,
                            buildMetroQuestion('gare-where', map, { lineNames: [name] }),
                          )
                        }
                      />
                    </Field>
                  ) : null}
                  {kind === 'gare-which' ? (
                    <Field label="Case">
                      <LineSelect
                        value={q.cell ?? cellOpts[0]?.value ?? ''}
                        ariaLabel={`Case question ${qi + 1}`}
                        options={cellOpts}
                        onChange={(cell) =>
                          replaceAt(qi, buildMetroQuestion('gare-which', map, { cell }))
                        }
                      />
                    </Field>
                  ) : null}
                  {kind === 'path' || kind === 'termini' ? (
                    <Field label="Métro">
                      <LineSelect
                        value={names[0] ?? lineOpts[0]?.value ?? ''}
                        ariaLabel={`Métro question ${qi + 1}`}
                        options={lineOpts}
                        onChange={(name) =>
                          replaceAt(qi, buildMetroQuestion(kind, map, { lineNames: [name] }))
                        }
                      />
                    </Field>
                  ) : null}
                  <Field label="Corrigé">
                    <CorrigeBox value={q.answer ?? ''} ariaLabel={`Corrigé métro ${qi + 1}`} />
                  </Field>
                </div>
                {crossingWarn ? (
                  <p className="libre-field-error" role="alert">
                    {crossingWarn}
                  </p>
                ) : null}
              </div>
            </div>
          )
        })}
      </>
    )
  }

  // TPM ex. 32 — réduire : modèle (Q2) / termes (Q1) + variables.
  if (
    item.layout === 'algebra' &&
    (exerciseType === 'tpm-expressions-reduire' || item.labels?.includes('reduire'))
  ) {
    const isQ2 =
      item.labels?.includes('q2') ||
      (item.problemTemplateId != null && item.problemTemplateId !== 'sum')
    if (isQ2) {
      const tpl = reduireTemplateById(item.problemTemplateId ?? '') ?? TPM_REDUIRE_Q2[0]!
      const vars = { ...(item.problemVars ?? {}) }
      const keys = item.problemVarDefs?.map((d) => d.key) ?? Object.keys(vars).filter((k) => k.startsWith('c') || k.startsWith('op'))
      const apply = (nextId: string, nextVars: Record<string, number>) => {
        const nextTpl = reduireTemplateById(nextId) ?? tpl
        const merged = {
          ...nextVars,
          k0: nextTpl.slots[0] === 'paren' ? 1 : 0,
          k1: nextTpl.slots[1] === 'paren' ? 1 : 0,
          k2: nextTpl.slots[2] === 'paren' ? 1 : 0,
          c0: nextVars.c0 ?? 5,
          c1: nextVars.c1 ?? 4,
          c2: nextVars.c2 ?? 2,
          c0a: nextVars.c0a ?? 3,
          c0b: nextVars.c0b ?? 2,
          c1a: nextVars.c1a ?? 3,
          c1b: nextVars.c1b ?? 2,
          c2a: nextVars.c2a ?? 3,
          c2b: nextVars.c2b ?? 2,
          p0: nextVars.p0 ?? 0,
          p1: nextVars.p1 ?? 1,
          p2: nextVars.p2 ?? (nextTpl.slots[2] === 'const' ? -1 : 0),
          p0a: nextVars.p0a ?? 0,
          p0b: nextVars.p0b ?? -1,
          p1a: nextVars.p1a ?? 0,
          p1b: nextVars.p1b ?? -1,
          p2a: nextVars.p2a ?? 0,
          p2b: nextVars.p2b ?? -1,
          nLetters: nextVars.nLetters ?? 3,
          L0: nextVars.L0 ?? 0,
          L1: nextVars.L1 ?? 1,
          L2: nextVars.L2 ?? 2,
        }
        const rebuilt = fillReduireQ2WithVars(nextTpl, merged)
        if (rebuilt) patch(index, { ...item, ...rebuilt })
      }
      return (
        <div className="libre-frac-stack">
          <Field label="Modèle">
            <LineSelect
              value={tpl.id}
              ariaLabel={`Modèle ${index + 1}`}
              options={TPM_REDUIRE_Q2.map((t) => ({
                value: t.id,
                label: `${t.id} — ${t.slots.join(' · ')}`,
              }))}
              onChange={(id) => apply(id, vars)}
            />
          </Field>
          <div className="libre-inline-triple is-op">
            {keys.map((key) => (
              <Field key={key} label={key.startsWith('op') ? `Signe ${key.slice(2)}` : `Coef. ${key.slice(1)}`}>
                <NumInput
                  compact
                  value={vars[key] != null ? String(vars[key]) : ''}
                  ariaLabel={`${key} ${index + 1}`}
                  onCommit={(raw) => {
                    const n = parseFrNumber(raw)
                    if (n == null) return
                    apply(tpl.id, { ...vars, [key]: n })
                  }}
                />
              </Field>
            ))}
          </div>
          <Field label="Corrigé">
            <CorrigeBox value={item.answer ?? ''} ariaLabel={`Corrigé ${index + 1}`} />
          </Field>
        </div>
      )
    }
    // Q1 somme
    const vars = { ...(item.problemVars ?? {}) }
    const keys = item.problemVarDefs?.map((d) => d.key) ?? Object.keys(vars).filter((k) => k.startsWith('t'))
    return (
      <div className="libre-frac-stack">
        <Field label="Modèle">
          <LineSelect
            value="sum"
            ariaLabel={`Modèle ${index + 1}`}
            options={[{ value: 'sum', label: 'sum — somme de monômes' }]}
            onChange={() => {
              const rebuilt = fillReduireQ1WithVars(vars)
              if (rebuilt) patch(index, { ...item, ...rebuilt })
            }}
          />
        </Field>
        <div className="libre-inline-triple is-op">
          {(keys.length ? keys : Object.keys(vars).filter((k) => k.startsWith('t'))).map((key) => (
            <Field key={key} label={`Terme ${Number(key.slice(1)) + 1}`}>
              <NumInput
                compact
                value={vars[key] != null ? String(vars[key]) : ''}
                ariaLabel={`${key} ${index + 1}`}
                onCommit={(raw) => {
                  const n = parseFrNumber(raw)
                  if (n == null) return
                  const rebuilt = fillReduireQ1WithVars({ ...vars, [key]: n })
                  if (rebuilt) patch(index, { ...item, ...rebuilt })
                }}
              />
            </Field>
          ))}
        </div>
        <Field label="Corrigé">
          <CorrigeBox value={item.answer ?? ''} ariaLabel={`Corrigé ${index + 1}`} />
        </Field>
      </div>
    )
  }

  // TPM ex. 34 — équations : modèle + paramètres.
  if (
    item.layout === 'algebra' &&
    (exerciseType === 'tpm-equations' || item.labels?.includes('equations'))
  ) {
    const kind =
      item.labels?.includes('q2') || (item.problemTemplateId ?? '').startsWith('q2')
        ? 'q2'
        : 'q1'
    const pool = kind === 'q2' ? TPM_EQUATIONS_Q2 : TPM_EQUATIONS_Q1
    const tpl = equationTemplateById(item.problemTemplateId ?? '') ?? pool[0]!
    const vars = { ...(item.problemVars ?? {}) }
    const keys = item.problemVarDefs?.map((d) => d.key) ?? Object.keys(vars)
    const apply = (nextId: string, nextVars: Record<string, number>) => {
      const nextTpl = equationTemplateById(nextId) ?? tpl
      const nextKind = equationKindForTemplate(nextTpl.id)
      const filled =
        Object.keys(nextVars).length > 0
          ? (fillEquationTemplateWithVars(nextTpl, nextVars) ??
            nextTpl.build(createRng(++libreProblemRoll)))
          : nextTpl.build(createRng(++libreProblemRoll))
      const vkeys = Object.keys(filled.vars).sort((a, b) => a.localeCompare(b))
      patch(index, {
        ...item,
        problemTemplateId: nextTpl.id,
        problemVars: filled.vars,
        problemVarDefs: vkeys.map((k) => ({
          key: k,
          label: k === 'x' ? 'Solution x' : `Paramètre ${k}`,
          editOn: 'both' as const,
        })),
        labels: ['equations', nextKind],
        prompt: filled.equation,
        development: filled.development,
        operations: filled.operations,
        calcAnswer: filled.development.join('\n'),
        responseAnswer: `x = ${fmt(filled.x)}`,
        answer: fmt(filled.x),
        unknowns: ['x'],
      })
    }
    return (
      <div className="libre-frac-stack">
        <Field label="Modèle">
          <LineSelect
            value={tpl.id}
            ariaLabel={`Modèle ${index + 1}`}
            options={pool.map((t) => ({
              value: t.id,
              label: equationTemplateLabel(t),
            }))}
            onChange={(id) => apply(id, {})}
          />
        </Field>
        <div className="libre-inline-triple is-op">
          {(keys.length ? keys : Object.keys(vars)).map((key) => (
            <Field key={key} label={key === 'x' ? 'Solution x' : `Paramètre ${key}`}>
              <NumInput
                compact
                value={vars[key] != null ? String(vars[key]) : ''}
                ariaLabel={`${key} ${index + 1}`}
                onCommit={(raw) => {
                  const n = parseFrNumber(raw)
                  if (n == null) return
                  apply(tpl.id, { ...vars, [key]: n })
                }}
              />
            </Field>
          ))}
        </div>
        <Field label="Corrigé">
          <CorrigeBox value={item.answer ?? ''} ariaLabel={`Corrigé ${index + 1}`} />
        </Field>
      </div>
    )
  }

  // TPM ex. 33 — évaluer : modèle + coefficients / valeurs des lettres.
  if (
    item.layout === 'algebra' &&
    (exerciseType === 'tpm-expressions-evaluer' || item.labels?.includes('evaluer'))
  ) {
    const kind =
      item.labels?.includes('q2') || (item.problemTemplateId ?? '').startsWith('q2')
        ? 'q2'
        : 'q1'
    const pool = kind === 'q2' ? TPM_EVALUER_Q2 : TPM_EVALUER_Q1
    const tpl =
      evaluerTemplateById(item.problemTemplateId ?? '') ?? pool[0]!
    const letters = (item.unknowns?.length === 3
      ? (item.unknowns as [string, string, string])
      : ['x', 'y', 'z']) as [string, string, string]
    const vars = { ...(item.problemVars ?? {}) }
    const keys = item.problemVarDefs?.map((d) => d.key) ?? Object.keys(vars)
    const applyTpl = (nextId: string, nextVars: Record<string, number>, syncLetters = false) => {
      const nextTpl = evaluerTemplateById(nextId) ?? tpl
      const nextKind = evaluerKindForTemplate(nextTpl.id)
      // En libre : pas de contrainte d’entier (le prof choisit les valeurs).
      const filled = fillEvaluerTemplateWithVars(nextTpl, letters, nextVars, false)
      if (!filled) return
      const coefKeys = Object.keys(filled.vars).filter((k) => 'abcdefghij'.includes(k))
      const letterKeys = [...filled.letters]
      const nextKeys = [...coefKeys, ...letterKeys]
      const rebuilt: MathItem = {
        ...item,
        problemTemplateId: nextTpl.id,
        problemVars: filled.vars,
        problemVarDefs: nextKeys.map((k) => ({
          key: k,
          label: letterKeys.includes(k) ? `Valeur ${k}` : `Coeff. ${k}`,
          editOn: 'both' as const,
        })),
        unknowns: letterKeys,
        labels: ['evaluer', nextKind],
        prompt: filled.prompt,
        answer: filled.answer,
        development: filled.development,
        calcAnswer: filled.development.join('\n'),
      }
      if (!syncLetters) {
        patch(index, rebuilt)
        return
      }
      // Les 3 lettres sont partagées entre Q1 et Q2.
      const letterPatch = Object.fromEntries(letterKeys.map((k) => [k, filled.vars[k]!]))
      onChangeItems(
        (items.length ? items : [item]).map((it, i) => {
          if (i === index) return rebuilt
          if (!it.labels?.includes('evaluer') || !it.problemTemplateId) return it
          const otherTpl = evaluerTemplateById(it.problemTemplateId)
          if (!otherTpl) return it
          const otherLetters = (it.unknowns?.length === 3
            ? (it.unknowns as [string, string, string])
            : letters) as [string, string, string]
          const otherFilled = fillEvaluerTemplateWithVars(
            otherTpl,
            otherLetters,
            { ...(it.problemVars ?? {}), ...letterPatch },
            false,
          )
          if (!otherFilled) return it
          const oCoef = Object.keys(otherFilled.vars).filter((k) => 'abcdefghij'.includes(k))
          const oKeys = [...oCoef, ...otherFilled.letters]
          return {
            ...it,
            problemVars: otherFilled.vars,
            problemVarDefs: oKeys.map((k) => ({
              key: k,
              label: otherFilled.letters.includes(k) ? `Valeur ${k}` : `Coeff. ${k}`,
              editOn: 'both' as const,
            })),
            unknowns: [...otherFilled.letters],
            prompt: otherFilled.prompt,
            answer: otherFilled.answer,
            development: otherFilled.development,
            calcAnswer: otherFilled.development.join('\n'),
          }
        }),
      )
    }
    return (
      <div className="libre-frac-stack">
        <Field label="Modèle">
          <LineSelect
            value={tpl.id}
            ariaLabel={`Modèle ${index + 1}`}
            options={pool.map((t) => ({ value: t.id, label: `${t.id} — ${t.pattern}` }))}
            onChange={(id) => applyTpl(id, vars, false)}
          />
        </Field>
        <div className="libre-inline-triple is-op">
          {keys.map((key) => (
            <Field
              key={key}
              label={letters.includes(key) ? `Valeur ${key}` : `Coeff. ${key}`}
            >
              <NumInput
                compact
                value={vars[key] != null ? String(vars[key]) : ''}
                ariaLabel={`${key} ${index + 1}`}
                onCommit={(raw) => {
                  const n = parseFrNumber(raw)
                  if (n == null) return
                  applyTpl(tpl.id, { ...vars, [key]: n }, letters.includes(key))
                }}
              />
            </Field>
          ))}
        </div>
        <Field label="Corrigé">
          <CorrigeBox value={item.answer ?? ''} ariaLabel={`Corrigé ${index + 1}`} />
        </Field>
      </div>
    )
  }

  // TPM ex. 28 — modèle + variables saisissables.
  if (
    item.layout === 'algebra' &&
    (exerciseType === 'tpm-priorite-ops' || item.labels?.includes('priorite'))
  ) {
    const byId = prioriteTemplateById(item.problemTemplateId ?? '')
    const kind =
      byId?.kind ??
      (item.labels?.includes('frac-pow') || index === 1 ? 'frac-pow' : 'ops')
    const pool = kind === 'frac-pow' ? TPM_PRIORITE_FRAC_POW : TPM_PRIORITE_OPS
    const tpl = byId && pool.some((t) => t.id === byId.id) ? byId : pool[0]!
    const vars = { ...(item.problemVars ?? {}) }
    const keys =
      item.problemVarDefs?.map((d) => d.key) ??
      (Object.keys(vars).length ? Object.keys(vars) : prioriteKeysInPattern(tpl.pattern))
    const applyTpl = (nextId: string, nextVars: Record<string, number>, reroll = false) => {
      const nextTpl = prioriteTemplateById(nextId) ?? tpl
      const filled =
        (!reroll ? fillPrioriteTemplateWithVars(nextTpl, nextVars) : null) ??
        fillPrioriteTemplate(nextTpl, createRng(++libreProblemRoll)) ??
        fillPrioriteTemplateWithVars(nextTpl, {})
      if (!filled) return
      const nextKeys = prioriteKeysInPattern(nextTpl.pattern)
      patch(index, {
        ...item,
        problemTemplateId: nextTpl.id,
        problemVars: Object.fromEntries(nextKeys.map((k) => [k, filled.vars[k] ?? 2])),
        problemVarDefs: nextKeys.map((k) => ({
          key: k,
          label: 'pqr'.includes(k) ? `Exposant ${k}` : `Valeur ${k}`,
          editOn: 'both' as const,
        })),
        labels: ['priorite', nextTpl.kind],
        prompt: filled.prompt,
        answer: filled.answer,
        development: filled.development,
        calcAnswer: filled.development.join('\n'),
      })
    }
    return (
      <div className="libre-frac-stack">
        <Field label="Modèle">
          <LineSelect
            value={tpl.id}
            ariaLabel={`Modèle ${index + 1}`}
            options={pool.map((t) => ({ value: t.id, label: `${t.id} — ${t.pattern}` }))}
            onChange={(id) => applyTpl(id, {}, true)}
          />
        </Field>
        <div className="libre-inline-triple is-op">
          {keys.map((key) => (
            <Field key={key} label={'pqr'.includes(key) ? `Exposant ${key}` : `Valeur ${key}`}>
              <NumInput
                compact
                value={vars[key] != null ? String(vars[key]) : ''}
                ariaLabel={`${key} ${index + 1}`}
                onCommit={(raw) => {
                  const n = parseFrNumber(raw)
                  if (n == null) return
                  applyTpl(tpl.id, { ...vars, [key]: n }, false)
                }}
              />
            </Field>
          ))}
        </div>
        <Field label="Énoncé">
          <CorrigeBox value={item.prompt ?? ''} ariaLabel={`Énoncé ${index + 1}`} />
        </Field>
        <Field label="Corrigé">
          <CorrigeBox value={item.answer ?? ''} ariaLabel={`Corrigé ${index + 1}`} />
        </Field>
      </div>
    )
  }

  // TPM ex. 29 — relatifs : champs valeurs + opération.
  if (
    exerciseType === 'tpm-relatifs-ops' ||
    item.labels?.includes('relatif')
  ) {
    const parsed = parseRelatifPrompt(item.prompt ?? '')
    const op = (item.op ?? parsed?.op ?? '+') as ArithOp
    const a = typeof item.a === 'number' ? item.a : (parsed?.a ?? 10)
    const b = typeof item.b === 'number' ? item.b : (parsed?.b ?? -10)
    const fmtR = (n: number) => (n >= 0 ? `(+${fmt(n)})` : `(−${fmt(Math.abs(n))})`)
    const applyRel = (na: number, nop: ArithOp, nb: number) => {
      if (liveArithmetic && nop === '÷' && nb === 0) return
      const r =
        nop === '+'
          ? na + nb
          : nop === '−'
            ? na - nb
            : nop === '×'
              ? na * nb
              : nb !== 0
                ? na / nb
                : na
      const ans =
        Math.abs(r - Math.round(r)) < 1e-8
          ? Math.round(r) >= 0
            ? `(+${Math.round(r)})`
            : `(−${Math.abs(Math.round(r))})`
          : r >= 0
            ? `(+${fmt(r)})`
            : `(−${fmt(Math.abs(r))})`
      patch(index, {
        ...item,
        a: na,
        b: nb,
        op: nop,
        result: r,
        labels: ['relatif'],
        prompt: `${fmtR(na)} ${nop} ${fmtR(nb)} =`,
        answer: ans,
      })
    }
    return (
      <div className="libre-frac-stack">
        <div className="libre-inline-triple is-op is-eq-line" role="group" aria-label={`Relatif ${index + 1}`}>
          <NumInput
            compact
            value={fmt(a)}
            ariaLabel={`1ʳᵉ valeur ${index + 1}`}
            onCommit={(raw) => {
              const n = parseRelatifNumber(raw) ?? parseFrNumber(raw)
              if (n == null) return
              applyRel(n, op, b)
            }}
          />
          <LineSelect
            value={OPS.includes(op) ? op : '+'}
            ariaLabel={`Opération ${index + 1}`}
            options={OPS.map((o) => ({ value: o, label: o }))}
            onChange={(nextOp) => applyRel(a, nextOp as ArithOp, b)}
          />
          <NumInput
            compact
            value={fmt(b)}
            ariaLabel={`2ᵉ valeur ${index + 1}`}
            onCommit={(raw) => {
              const n = parseRelatifNumber(raw) ?? parseFrNumber(raw)
              if (n == null) return
              applyRel(a, op, n)
            }}
          />
          <span className="libre-mul-sign" aria-hidden>
            =
          </span>
          <CorrigeBox value={item.answer ?? ''} ariaLabel={`Corrigé ${index + 1}`} />
        </div>
      </div>
    )
  }

  // TPM ex. 30 — fractions (réduction / opérations).
  if (
    exerciseType === 'tpm-fractions-mixte' ||
    item.labels?.some((l) => l.startsWith('frac-'))
  ) {
    const gcdFr = (x: number, y: number): number => (y ? gcdFr(y, x % y) : Math.abs(x) || 1)
    const kind =
      item.labels?.find((l) => l.startsWith('frac-')) ??
      (/□/.test(item.prompt ?? '')
        ? 'frac-reduce-partial'
        : item.op
          ? 'frac-op'
          : index === 0
            ? 'frac-reduce-partial'
            : 'frac-reduce')
    if (kind === 'frac-reduce-partial' || kind === 'frac-reduce') {
      const n = item.a ?? 2
      const d = Math.max(1, item.b ?? 4)
      const isPartial = kind === 'frac-reduce-partial' || /□/.test(item.prompt ?? '')
      const missNum =
        item.missing === 'a' ||
        (item.missing !== 'b' && (item.prompt ?? '').includes('□/'))
      const formeValue = !isPartial ? 'full' : missNum ? 'partial-num' : 'partial-den'
      const applyReduce = (nn: number, dd: number, mode: 'full' | 'partial-num' | 'partial-den') => {
        const safeD = Math.max(1, dd)
        const g = gcdFr(nn, safeD)
        const sn = nn / g
        const sd = safeD / g
        if (mode === 'full') {
          patch(index, {
            ...item,
            a: nn,
            b: safeD,
            op: undefined,
            missing: undefined,
            labels: ['frac-reduce'],
            left: String(sn),
            right: String(sd),
            prompt: `${nn}/${safeD} =`,
            answer: sd === 1 ? String(sn) : `${sn}/${sd}`,
          })
          return
        }
        const missIsNum = mode === 'partial-num'
        patch(index, {
          ...item,
          a: nn,
          b: safeD,
          op: undefined,
          missing: missIsNum ? 'a' : 'b',
          labels: ['frac-reduce-partial'],
          left: String(sn),
          right: String(sd),
          prompt: missIsNum ? `${nn}/${safeD} = □/${sd}` : `${nn}/${safeD} = ${sn}/□`,
          answer: missIsNum ? String(sn) : String(sd),
          result: missIsNum ? sn : sd,
        })
      }
      return (
        <div className="libre-frac-stack">
          <div className="libre-frac-stack-v" aria-label={`Fraction ${index + 1}`}>
            <NumInput
              compact
              value={String(n)}
              ariaLabel={`Numérateur ${index + 1}`}
              onCommit={(raw) => {
                const nn = Math.round(Number(raw.replace(',', '.')))
                if (!Number.isFinite(nn)) return
                applyReduce(nn, d, formeValue as 'full' | 'partial-num' | 'partial-den')
              }}
            />
            <span className="libre-frac-bar" aria-hidden />
            <NumInput
              compact
              value={String(d)}
              ariaLabel={`Dénominateur ${index + 1}`}
              onCommit={(raw) => {
                const dd = Math.max(1, Math.round(Number(raw.replace(',', '.'))))
                if (!Number.isFinite(dd)) return
                applyReduce(n, dd, formeValue as 'full' | 'partial-num' | 'partial-den')
              }}
            />
            <LineSelect
              value={formeValue}
              ariaLabel={`Forme ${index + 1}`}
              options={[
                { value: 'full', label: 'Réduction sans case' },
                { value: 'partial-num', label: 'Case numérateur (□ / den)' },
                { value: 'partial-den', label: 'Case dénominateur (num / □)' },
              ]}
              onChange={(raw) =>
                applyReduce(n, d, raw as 'full' | 'partial-num' | 'partial-den')
              }
            />
          </div>
          <Field label="Corrigé">
            <CorrigeBox value={item.answer ?? ''} ariaLabel={`Corrigé ${index + 1}`} />
          </Field>
        </div>
      )
    }
    // frac-op — fraction · op · fraction = réponse
    const op = (item.op ?? '+') as ArithOp
    const n1 = item.a ?? 1
    const n2 = item.b ?? 1
    const d1 = parseFrNumber(item.left ?? '') ?? 2
    const d2 = parseFrNumber(item.right ?? '') ?? 2
    const applyFracOp = (nn1: number, dd1: number, nop: ArithOp, nn2: number, dd2: number) => {
      const safeD1 = Math.max(1, dd1)
      const safeD2 = Math.max(1, dd2)
      let rn = 0
      let rd = 1
      if (nop === '+') {
        rn = nn1 * safeD2 + nn2 * safeD1
        rd = safeD1 * safeD2
      } else if (nop === '−') {
        rn = nn1 * safeD2 - nn2 * safeD1
        rd = safeD1 * safeD2
      } else if (nop === '×') {
        rn = nn1 * nn2
        rd = safeD1 * safeD2
      } else {
        rn = nn1 * safeD2
        rd = safeD1 * nn2
      }
      if (rd === 0) rd = 1
      if (rd < 0) {
        rn = -rn
        rd = -rd
      }
      const gg = gcdFr(rn, rd)
      const sn = rn / gg
      const sd = rd / gg
      const show = (num: number, den: number) =>
        num < 0 ? `−${Math.abs(num)}/${den}` : `${num}/${den}`
      patch(index, {
        ...item,
        op: nop,
        a: nn1,
        b: nn2,
        left: String(safeD1),
        right: String(safeD2),
        labels: ['frac-op'],
        prompt: `${show(nn1, safeD1)} ${nop} ${show(nn2, safeD2)} =`,
        answer: sd === 1 ? String(sn) : show(sn, sd),
      })
    }
    return (
      <div className="libre-frac-stack">
        <div className="libre-frac-op-row" role="group" aria-label={`Opération fraction ${index + 1}`}>
          <div className="libre-frac-stack-v">
            <NumInput
              compact
              value={String(n1)}
              ariaLabel={`Numérateur 1 ${index + 1}`}
              onCommit={(raw) => {
                const n = Math.round(Number(raw.replace(',', '.')))
                if (!Number.isFinite(n)) return
                applyFracOp(n, d1, op, n2, d2)
              }}
            />
            <span className="libre-frac-bar" aria-hidden />
            <NumInput
              compact
              value={String(d1)}
              ariaLabel={`Dénominateur 1 ${index + 1}`}
              onCommit={(raw) => {
                const n = Math.max(1, Math.round(Number(raw.replace(',', '.'))))
                if (!Number.isFinite(n)) return
                applyFracOp(n1, n, op, n2, d2)
              }}
            />
          </div>
          <LineSelect
            value={OPS.includes(op) ? op : '+'}
            ariaLabel={`Opération ${index + 1}`}
            options={OPS.map((o) => ({ value: o, label: o }))}
            onChange={(nextOp) => applyFracOp(n1, d1, nextOp as ArithOp, n2, d2)}
          />
          <div className="libre-frac-stack-v">
            <NumInput
              compact
              value={String(n2)}
              ariaLabel={`Numérateur 2 ${index + 1}`}
              onCommit={(raw) => {
                const n = Math.round(Number(raw.replace(',', '.')))
                if (!Number.isFinite(n)) return
                applyFracOp(n1, d1, op, n, d2)
              }}
            />
            <span className="libre-frac-bar" aria-hidden />
            <NumInput
              compact
              value={String(d2)}
              ariaLabel={`Dénominateur 2 ${index + 1}`}
              onCommit={(raw) => {
                const n = Math.max(1, Math.round(Number(raw.replace(',', '.'))))
                if (!Number.isFinite(n)) return
                applyFracOp(n1, d1, op, n2, n)
              }}
            />
          </div>
          <span className="libre-mul-sign" aria-hidden>
            =
          </span>
          <CorrigeBox value={item.answer ?? ''} ariaLabel={`Corrigé ${index + 1}`} />
        </div>
      </div>
    )
  }

  // Défaut : prompt + answer sans libellé « Énoncé »
  return (
    <>
      <Field>
        <LineInput
          wide
          value={item.prompt ?? item.left ?? ''}
          ariaLabel={`Question ${index + 1}`}
          onChange={(prompt) =>
            patch(index, {
              ...item,
              prompt,
              ...(item.left != null ? { left: prompt } : {}),
            })
          }
        />
      </Field>
      <Field label="Corrigé">
        <LineInput
          answer
          wide
          value={item.answer ?? ''}
          ariaLabel={`Corrigé ${index + 1}`}
          onChange={(answer) => patch(index, { ...item, answer })}
        />
      </Field>
      {item.options && item.options.length > 0 ? (
        <div className="libre-options">
          {item.options.map((opt, oi) => (
            <Field key={`opt-${oi}`} label={String.fromCharCode(65 + oi)}>
              <LineInput
                value={opt}
                ariaLabel={`Choix ${oi + 1}`}
                onChange={(raw) => {
                  const options = [...(item.options ?? [])]
                  options[oi] = raw
                  patch(index, { ...item, options })
                }}
              />
            </Field>
          ))}
        </div>
      ) : null}
    </>
  )
}
