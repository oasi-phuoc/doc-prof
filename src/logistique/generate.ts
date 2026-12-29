import { illustratedLessons } from './illustrated-course'
import { questionHistory, unitSignature } from './distinct'
import { workshopItems } from './atelier-content'
import { pageBlocks } from '@/math/page-model'
import { createRng, shuffle, type Rng } from '@/math/rng'
import type { LogistiqueFormatSelection, LogistiquePresentation, MathItem, PageConfig } from '@/math/types'
import { currentLogistiquePublication, logistiquePublication, type LogistiqueUnit } from './approved-banks'
import { logistiqueVerdicts } from './choices'
import { logistiqueMatchContent } from './matching'
import { logistiqueCasePoints } from './tables'
import { completeLogistiqueGlossaryItem } from './glossary'
import { applyLogistiqueWording, logistiqueWordingMode, type LogistiqueWordingMode } from './wording'
import { isLogistiqueVisualPresentation, logistiqueVisualAnswers, shuffleLogistiqueVisualExercise,
  validLogistiqueVisualExercise } from './visual-exercises'
import { logistiqueStoryModules, logistiqueStoryQuestions, logistiqueStorySelectionCompatible, validLogistiqueEvaluation,
  type LogistiqueEvaluation } from './evaluation'
import {
  isLogistiqueReferenceType, isLogistiqueTheoryOption, logistiquePhotoPath, logistiquePresentationFor, logistiquePresentationLabels, logistiqueType,
  logistiqueTheoryOptionLabels, normalizeLogistiqueTheory, type LogistiqueDiploma, type LogistiqueTheoryOption,
  logistiqueTypeForDomain, logistiqueVisualPath, validLogistiqueFormatSelection, validLogistiquePresentation, validLogistiqueSelection, type LogistiqueType,
} from './catalog'

import { LOGISTIQUE_EVALUATION_DOMAIN } from './domains'

function withAssetBase<T extends { src: string }>(figure: T): T {
  return { ...figure, src: import.meta.env.BASE_URL + figure.src.replace(/^\//, '') }
}

function materializeUnit(unit: LogistiqueUnit, view: PageConfig['logistiqueTheoryView'], diploma: LogistiqueDiploma,
  presentation?: LogistiquePresentation, presentationRng?: Rng): MathItem[] {
  const logistiqueSource = { id: unit.id, module: unit.module, revision: unit.revision,
    ...('theorySection' in unit && unit.theorySection && { theorySection: unit.theorySection }) }
  const documentPoints = 'table' in unit ? logistiqueCasePoints(unit.table) : undefined
  if (unit.kind === 'verification' && unit.photoTask) {
    const { presentation: photoPresentation, image, lines, markers } = unit.photoTask
    return [{ logistiqueSource, layout: 'text', prompt: unit.prompt, answer: unit.answer,
      logistiquePhotoPresentation: photoPresentation, logistiqueImage: image,
      logistiqueResponseLines: unit.numberedAnswers
        ? { kind: 'numbered', answers: [...unit.numberedAnswers], ordered: unit.orderedAnswers,
          ...(markers && { markers: [...markers] }),
          ...(unit.numberedLinesPerAnswer && { linesPerAnswer: unit.numberedLinesPerAnswer }),
          ...(unit.shortAnswers && { columns: 2 }) }
        : { kind: 'simple', count: lines } }]
  }
  switch (unit.kind) {
    case 'objectifs-apercu':
    case 'theorie': {
      if (unit.kind === 'theorie' && unit.falcLayout === 'illustre' && (view === 'falc' || view === 'falc-stockage')) {
        return illustratedLessons(unit, diploma, view).map((logistiqueLesson, index) => ({
          layout: 'theory', prompt: `${unit.id}:${index}`, answer: '', noPoints: true, logistiqueLesson,
        }))
      }
      const blocks = unit.kind === 'objectifs-apercu' ? unit.blocks
        : view === 'resume' ? unit.summaryBlocks ?? []
        : view === 'falc' ? unit.falcBlocks?.[diploma] ?? []
        : isLogistiqueTheoryOption(view) ? unit.optionBlocks?.[view] ?? []
        : unit.blocks
      return blocks.map((block, index) => {
        return {
          layout: 'theory',
          prompt: `${unit.id}:${index}`,
          answer: '',
          theoryBlock: block.kind === 'image' ? withAssetBase(block)
            : block.kind === 'image-row' ? { ...block, cells: block.cells.map(withAssetBase) }
              : block,
        }
      })
    }
    case 'glossaire':
      return unit.blocks.map((theoryBlock, index) => completeLogistiqueGlossaryItem({
        layout: 'theory', prompt: `${unit.id}:${index}`, answer: '', theoryBlock,
      }, unit.module, unit.illustrations, unit.illustrationsVersioned))
    case 'maths':
      return [{
        logistiqueSource,
        layout: 'text',
        prompt: unit.prompt,
        answer: unit.answer,
        calcAnswer: unit.calculation,
        responseAnswer: unit.answer,
        ...(unit.table ? { logistiqueTable: unit.table } : {}),
      }]
    case 'verification':
      if (unit.visualExercise) {
        const logistiqueVisualExercise = presentationRng
          ? shuffleLogistiqueVisualExercise(unit.visualExercise, presentationRng) : unit.visualExercise
        return [{ logistiqueSource, layout: 'text', prompt: unit.prompt,
          answer: logistiqueVisualAnswers(logistiqueVisualExercise), logistiqueVisualExercise }]
      }
      if (unit.pairs) {
        const pairs = [...unit.pairs]
        const definitions = pairs.map(({ right }) => right)
        const shuffled = presentationRng ? shuffle(presentationRng, definitions) : definitions
        const choices = shuffled.every((definition, index) => definition === definitions[index])
          ? [...shuffled.slice(1), shuffled[0]!] : shuffled
        return [{ logistiqueSource, layout: 'vocab-match', prompt: unit.prompt, logistiqueMatching: true,
          ...logistiqueMatchContent(pairs, choices) }]
      }
      if (unit.choice) {
        const options = unit.choice.kind === 'true-false' ? [...logistiqueVerdicts] : [...unit.options ?? []]
        return [{ logistiqueSource, layout: 'select', prompt: unit.prompt, answer: unit.answer,
          options: unit.choice.kind === 'multiple' && presentationRng ? shuffle(presentationRng, options) : options,
          logistiqueChoice: unit.choice }]
      }
      if (unit.table) {
        return [{ logistiqueSource, layout: 'text', prompt: unit.prompt,
          answer: unit.table.questions?.map(({ answer }) => answer).join('\n') ?? unit.answer, logistiqueTable: unit.table,
          ...(documentPoints !== undefined ? { points: documentPoints } : {}) }]
      }
      if (unit.gaps) {
        const answers = [...unit.gaps.answers]
        const distractors = [...(unit.gaps.distractors ?? [])]
        const words = presentationRng ? shuffle(presentationRng, [...answers, ...distractors]) : undefined
        return [{ logistiqueSource, layout: 'text', prompt: unit.prompt, answer: unit.answer, logistiqueGaps: { answers, words, distractors } }]
      }
      if (unit.options?.length) {
        const options = presentationRng ? shuffle(presentationRng, [...unit.options]) : [...unit.options]
        return [{ logistiqueSource, layout: 'select', prompt: unit.prompt, options, answer: unit.answer }]
      }
      return [{ logistiqueSource, layout: 'text', prompt: unit.prompt, answer: unit.answer,
        ...(unit.numberedAnswers ? { logistiqueResponseLines: {
          kind: 'numbered', answers: [...unit.numberedAnswers], ordered: unit.orderedAnswers,
          ...(unit.numberedLinesPerAnswer && { linesPerAnswer: unit.numberedLinesPerAnswer }),
          ...(unit.shortAnswers ? { columns: 2 } : {}),
        } } : unit.responseLineCount || presentation === 'lignes-simples'
          ? { logistiqueResponseLines: { kind: 'simple', count: unit.responseLineCount ?? 2 } } : {}),
      }]
    case 'situation':
      return [{ logistiqueSource, layout: 'text', prompt: unit.prompt,
        answer: unit.table?.questions?.map(({ answer }) => answer).join('\n') ?? unit.answer,
        ...(unit.table ? { logistiqueTable: unit.table } : {}),
        ...(documentPoints !== undefined ? { points: documentPoints } : {}),
      }]
  }
}

function unitItems(unit: LogistiqueUnit, view: PageConfig['logistiqueTheoryView'], diploma: LogistiqueDiploma, presentation: LogistiquePresentation | undefined,
  presentationRng: Rng | undefined, wording: LogistiqueWordingMode): MathItem[] {
  if (unit.kind === 'verification' && unit.variants) {
    const { explanation, visual } = unit.variants
    if (presentation === 'qcm-photos' && visual) {
      const prompt = explanation
        ? (unit.wording?.[wording] ?? unit.prompt) + '\nCochez l’illustration qui convient.'
        : 'Quelle illustration correspond à cette définition ?\n' + unit.prompt.split('\n')[1]
      unit = { ...unit, prompt, wording: undefined, options: undefined, visualExercise: visual }
    } else if (presentation === 'lignes-numerotees' && explanation) {
      const numberedAnswers = [unit.answer, explanation]
      unit = { ...unit, prompt: (unit.wording?.[wording] ?? unit.prompt) + '\n1. Donnez le terme technique. 2. Justifiez votre choix.',
        wording: undefined, answer: numberedAnswers.join('\n'), numberedAnswers, orderedAnswers: true, numberedLinesPerAnswer: 2,
        options: undefined, assessment: unit.assessment && { ...unit.assessment, points: 2 } }
    } else if (!presentation || presentation === 'lignes-simples') {
      unit = { ...unit, options: undefined, responseLineCount: 2 }
    }
  }
  const items = materializeUnit(unit, view, diploma, presentation, presentationRng)
  const hasWording = unit.wording || ('table' in unit && unit.table?.questions?.some((question) => question.wording))
  if (!hasWording && !unit.assessment) return items
  return items.map((item) => {
    if (unit.assessment) {
      const { points, ...logistiqueAssessment } = unit.assessment
      item = { ...item, points, logistiqueAssessment }
    }
    return hasWording ? applyLogistiqueWording({ ...item, logistiqueWording: unit.wording }, wording) : item
  })
}

function hasPresentation(unit: LogistiqueUnit, presentation?: LogistiquePresentation): boolean {
  if (unit.kind === 'verification' && unit.variants) {
    return !presentation || presentation === 'lignes-simples' || presentation === 'qcm' ||
      (presentation === 'lignes-numerotees' && Boolean(unit.variants.explanation)) ||
      (presentation === 'qcm-photos' && Boolean(unit.variants.visual))
  }
  if (unit.kind === 'verification' && unit.photoTask) return unit.photoTask.presentation === presentation
  if (unit.kind === 'verification' && unit.visualExercise) return unit.visualExercise.presentation === presentation
  if ('table' in unit && unit.table) return unit.table.presentation === presentation
  if (unit.kind === 'verification' && unit.gaps) return presentation === 'sans-liste' || presentation === 'avec-liste'
  if (unit.kind === 'verification') {
    if (unit.pairs) return presentation === 'associer-textes'
    if (unit.choice) return presentation === (unit.choice.kind === 'multiple' ? 'qcm-multiple' : 'vrai-faux')
    if (presentation === 'qcm') return Boolean(unit.options?.length && unit.options.includes(unit.answer))
    if (presentation === 'lignes-numerotees') return Boolean(unit.numberedAnswers?.length)
    if (presentation === 'lignes-simples') return !unit.options?.length && !unit.numberedAnswers?.length
  }
  return presentation === undefined
}

type QuestionFormat = LogistiquePresentation | undefined
const allFormats = Object.keys(logistiquePresentationLabels) as LogistiquePresentation[]

function eligibleFormats(type: LogistiqueType, selection?: LogistiqueFormatSelection): QuestionFormat[] {
  if (selection === 'tous') return [...allFormats.filter((format) => validLogistiquePresentation(type, format)), undefined]
  return Array.isArray(selection) ? selection : [selection ?? type.defaultPresentation]
}

function eligibleUnits(type: LogistiqueType, units: readonly LogistiqueUnit[], modules = [type.module], selection?: LogistiqueFormatSelection): LogistiqueUnit[] {
  const codes = new Set(modules)
  const formats = eligibleFormats(type, selection)
  const matching = units.filter((unit) =>
    codes.has(unit.module) && unit.kind === type.kind && unit.approvedFor.includes(type.diploma) &&
    (unit.kind !== 'verification' || (
      (!unit.photoTask || logistiqueVisualPath(unit.photoTask.image.src, type.diploma)) &&
      (!unit.visualExercise || validLogistiqueVisualExercise(unit.visualExercise, (src) => logistiqueVisualPath(src, type.diploma)))
    )) &&
    formats.some((format) => hasPresentation(unit, format)),
  )
  return [...new Map(matching.map((unit) => [unit.id, unit])).values()]
}

export function logistiqueEligibleCount(typeId: string): number {
  const type = logistiqueType(typeId)
  if (type?.kind === 'atelier') return Number(currentLogistiquePublication.units.some(unit =>
    unit.kind === 'theorie' && unit.module === type.module && unit.approvedFor.includes(type.diploma)))
  return type ? eligibleUnits(type, currentLogistiquePublication.units).length : 0
}

export function logistiqueModuleCapacities(
  type: LogistiqueType, modules: string[], revision?: string, presentation?: LogistiqueFormatSelection,
  evaluation?: LogistiqueEvaluation,
) {
  if (evaluation?.mode === 'histoire' && type.kind === 'maths') {
    return new Map(modules.map((code) => [code, logistiqueStoryModules(evaluation.story).some((module) => module === code) ? 1 : 0]))
  }
  const counts = new Map(modules.map((code) => [code, 0]))
  for (const unit of eligibleUnits(type, logistiquePublication(revision)?.units ?? [], modules, presentation)) {
    counts.set(unit.module, (counts.get(unit.module) ?? 0) + 1)
  }
  return counts
}

function randomizePresentation(format: QuestionFormat): boolean {
  return format === 'avec-liste' || format === 'qcm' || format === 'qcm-multiple' ||
    format === 'associer-textes' || isLogistiqueVisualPresentation(format)
}

export function logistiqueQuestionItems(type: LogistiqueType, modules: string[], revision?: string, selection?: LogistiqueFormatSelection,
  wording = logistiqueWordingMode({}, type.diploma)): MathItem[] {
  if (!validLogistiqueSelection(type, { modules }) || !validLogistiqueFormatSelection(type, selection)) return []
  const formats = eligibleFormats(type, selection)
  const rng = createRng(20261127)
  return eligibleUnits(type, logistiquePublication(revision)?.units ?? [], modules, selection).flatMap((unit) => {
    const format = formats.find((candidate) => hasPresentation(unit, candidate))
    return unitItems(unit, undefined, type.diploma, format, randomizePresentation(format) ? rng : undefined, wording)
  })
}

export function logistiqueHasWording(type: LogistiqueType, modules: string[], revision?: string, presentation?: LogistiqueFormatSelection) {
  return eligibleUnits(type, logistiquePublication(revision)?.units ?? [], modules, presentation).some((unit) =>
    unit.wording || ('table' in unit && unit.table?.questions?.some((question) => question.wording)))
}

type FormattedUnit = { unit: LogistiqueUnit; format: QuestionFormat }

function drawMixedFormats(candidates: LogistiqueUnit[], formats: QuestionFormat[], modules: string[], rng: Rng,
  count: number, quantities?: Record<string, number>, distinct = false): FormattedUnit[] {
  const pool = shuffle(rng, candidates).map((unit) => {
    const compatible = formats.filter((format) => hasPresentation(unit, format))
    // Sous « tous », le format habituel ne remplace un format explicite que s’il est le seul disponible.
    return { unit, formats: compatible.some(Boolean) ? compatible.filter(Boolean) : compatible }
  })
  const selected: FormattedUnit[] = []
  const used = new Set<string>()
  const situations = new Set<string>()
  const history = questionHistory()
  const keys = new Map<LogistiqueUnit, readonly string[]>()
  function signature(unit: LogistiqueUnit) {
    const result = keys.get(unit) ?? unitSignature(unit)
    keys.set(unit, result)
    return result
  }
  // Plusieurs anciennes questions explorent des aspects différents du même incident.
  // Commencer par varier les situations, puis reprendre un cas si le quota l’exige.
  function situation(unit: LogistiqueUnit) {
    const prompt = signature(unit)[0] ?? ''
    const end = prompt.indexOf('. ')
    return end >= 42 ? prompt.slice(0, end) : ''
  }
  const remaining = quantities ? { ...quantities } : undefined
  const hasSpace = ({ unit }: { unit: LogistiqueUnit }) => selected.length < count && !used.has(unit.id) &&
    (!remaining || (remaining[unit.module] ?? 0) > 0) && (!distinct || history.accepts(signature(unit)))
  const add = (unit: LogistiqueUnit, format: QuestionFormat) => {
    selected.push({ unit, format })
    if (distinct) {
      history.remember(signature(unit))
      const start = situation(unit)
      if (start) situations.add(start)
    }
    used.add(unit.id)
    if (remaining) remaining[unit.module]!--
  }
  const byFormat = formats.map((format) => ({ format, pool: pool.filter((row) => row.formats.includes(format)) }))
    .filter(({ pool }) => pool.length)
    .sort((a, b) => a.pool.length - b.pool.length)
  const fresh = (row: { unit: LogistiqueUnit }) => hasSpace(row) && (!distinct || !situations.has(situation(row.unit)))
  for (const { format, pool } of byFormat) {
    const choice = pool.find(fresh) ?? pool.find(hasSpace)
    if (choice) add(choice.unit, format)
  }
  for (const accept of [fresh, hasSpace]) {
    for (const choice of pool) {
      if (selected.length >= count) break
      if (accept(choice)) add(choice.unit, choice.formats[0])
    }
  }
  return quantities ? modules.flatMap((code) => selected.filter(({ unit }) => unit.module === code)) : selected
}

export function logistiqueQuestionPhotos(type: LogistiqueType, modules: string[], revision?: string) {
  const publication = logistiquePublication(revision)
  type Photo = { src: string; alt: string; caption: string }
  const catalogues = new Map<string, Photo[]>()
  for (const unit of publication?.units ?? []) {
    if (!modules.includes(unit.module) || unit.kind !== 'theorie' || !unit.approvedFor.includes(type.diploma)) continue
    const photos = unit.blocks.flatMap((block) => block.kind === 'image' ? [block] : block.kind === 'image-row' ? block.cells : [])
    const valid = photos.filter(({ src }) => logistiquePhotoPath(src, type.diploma))
      .map(({ src, alt, caption }) => ({ src, alt, caption }))
    catalogues.set(unit.module, [...new Map(valid.map((photo) => [photo.src, photo])).values()])
  }
  return catalogues
}

export function logistiqueHasSummary(typeId: string, revision?: string): boolean {
  const type = logistiqueType(typeId)
  const publication = logistiquePublication(revision)
  return type?.kind === 'theorie' && Boolean(publication && eligibleUnits(type, publication.units)
    .some((unit) => unit.kind === 'theorie' && unit.summaryBlocks?.length))
}

export function logistiqueHasFalc(typeId: string, revision?: string): boolean {
  const type = logistiqueType(typeId)
  const publication = logistiquePublication(revision)
  return type?.kind === 'theorie' && Boolean(publication && eligibleUnits(type, publication.units)
    .some((unit) => unit.kind === 'theorie' && unit.falcBlocks?.[type.diploma]?.length))
}

export function logistiqueHasTheoryOption(typeId: string, option: LogistiqueTheoryOption, revision?: string): boolean {
  const type = logistiqueType(typeId)
  const publication = logistiquePublication(revision)
  return type?.kind === 'theorie' && type.diploma === 'CFC' && Boolean(publication &&
    eligibleUnits(type, publication.units).some((unit) => unit.kind === 'theorie' && unit.optionBlocks?.[option]?.length))
}

export function logistiqueDocumentTitle(pages: readonly PageConfig[], evalMode = false, includeSelection = true): string {
  const activities = pages.flatMap((page) => pageBlocks(page).flatMap((block) => {
    const type = logistiqueTypeForDomain(block.exerciseType, page.domain)
    if (!type || type.topic !== block.topic) return []
    const selected = (includeSelection && block.logistiqueSelection?.modules) || [type.module]
    const retained = block.libreItems?.flatMap(({ logistiqueSource, logistiqueRetained, logistiqueLocalModule }) => {
      const code = logistiqueLocalModule ?? (logistiqueRetained ? logistiqueSource?.module : undefined)
      return code ? [code] : []
    }) ?? []
    return [{ type, modules: [...selected, ...retained], view: block.logistiqueTheoryView }]
  }))
  const first = activities[0]?.type
  const codes = [...new Set(activities.flatMap(({ modules }) => modules))].sort()
  if (!first || !codes.length) return 'Logistique'
  const dedicated = pages[0]?.domain === LOGISTIQUE_EVALUATION_DOMAIN
  let label = evalMode || dedicated ? 'Évaluation' : 'Exercices'
  if (!dedicated && activities.every(({ type }) => type.kind === first.kind)) {
    label = first.label
    if (first.kind === 'glossaire') label = 'Glossaire'
    if (first.kind === 'theorie' && activities.every(({ view }) => view === 'falc')) label = 'Théorie FALC'
    const view = activities[0]?.view
    if (first.kind === 'theorie' && isLogistiqueTheoryOption(view) && activities.every((entry) => entry.view === view)) {
      label = `Théorie — ${logistiqueTheoryOptionLabels[view]}`
    }
  }
  const list = new Intl.ListFormat('fr-CH').format(codes)
  return `${label} : ${codes.length === 1 ? 'module' : 'modules'} ${list}`
}

export function generateLogistique(
  config: PageConfig,
  seed: number,
  units: readonly LogistiqueUnit[] = logistiquePublication(config.logistiqueBankRevision)?.units ?? [],
  excludedIds?: ReadonlySet<string>,
) {
  const type = logistiqueTypeForDomain(config.exerciseType, config.domain)
  const presentation = logistiquePresentationFor(config)
  if (!type || type.topic !== config.topic ||
      !validLogistiqueSelection(type, config.logistiqueSelection) ||
      !validLogistiqueFormatSelection(type, presentation)) {
    return { title: 'Logistique', instruction: 'Sélection indisponible.', items: [], bankQuestionCap: 0 }
  }

  if (type.kind === 'atelier') {
    const items = workshopItems(type, config.logistiqueWorkshop, seed, units)
    return { title: logistiqueDocumentTitle([config]), instruction: type.description, items,
      bankQuestionCap: items.length ? undefined : 0 }
  }
  const modules = config.logistiqueSelection?.modules ?? [type.module]
  const quantities = config.logistiqueSelection?.quantities
  const count = Number.isFinite(config.count) ? Math.max(1, Math.floor(config.count)) : 1
  const evaluation = config.logistiqueEvaluation
  if (evaluation?.mode === 'histoire') {
    if (type.kind !== 'maths' || presentation !== undefined || !validLogistiqueEvaluation(evaluation) ||
        !evaluation.story || !logistiqueStorySelectionCompatible(modules, quantities, evaluation.story)) {
      return { title: logistiqueDocumentTitle([config], true), instruction: 'Sélectionnez les modules de la trame active.', items: [], bankQuestionCap: 0 }
    }
    const items = logistiqueStoryQuestions(evaluation.story, modules)
      .filter((item) => !excludedIds?.has(item.logistiqueSource!.id))
    return {
      title: logistiqueDocumentTitle([config], true),
      instruction: items.some(({ calcAnswer }) => calcAnswer === undefined)
        ? 'Lisez la situation, puis suivez la consigne de chaque étape.' : type.instruction,
      items: quantities ? items : items.slice(0, count), bankQuestionCap: modules.length,
    }
  }
  // Seule une lecture directe des banques archivées peut encore demander un ancien résumé.
  // Les fiches enregistrées sont déjà normalisées à l’ouverture, quelle que soit leur révision.
  const archive = config.logistiqueBankRevision && config.logistiqueBankRevision !== currentLogistiquePublication.revision
  const view = (archive ? config : normalizeLogistiqueTheory(config)).logistiqueTheoryView
  const eligible = eligibleUnits(type, units, modules, presentation).filter((unit) =>
    view === 'falc' ? unit.kind === 'theorie' && unit.falcBlocks?.[type.diploma]?.length
    : !isLogistiqueTheoryOption(view) ||
      (type.diploma === 'CFC' && unit.kind === 'theorie' && unit.optionBlocks?.[view]?.length))
  const reference = isLogistiqueReferenceType(type.id)
  const candidates = excludedIds?.size ? eligible.filter(({ id }) => !excludedIds.has(id)) : eligible
  const rng = createRng(seed)
  const mixed = presentation === 'tous' || Array.isArray(presentation)
  const wording = logistiqueWordingMode(config, type.diploma)
  const distinct = !reference && !archive && units === currentLogistiquePublication.units
  const selected = mixed || distinct ? drawMixedFormats(candidates, eligibleFormats(type, presentation), modules, rng,
    quantities ? Object.values(quantities).reduce((sum, value) => sum + value, 0) : count, quantities, distinct)
    : (reference ? eligible : quantities
      ? modules.flatMap((code) => shuffle(rng, candidates.filter((unit) => unit.module === code)).slice(0, quantities[code]))
      : shuffle(rng, candidates).slice(0, count)).map((unit) => ({ unit, format: presentation }))
  return {
    title: logistiqueDocumentTitle([config]),
    instruction: eligible.length
      ? reference ? type.description
        : mixed ? 'Suivez la consigne de chaque question.'
        : presentation === 'sans-liste' || presentation === 'avec-liste' ? 'Complétez les textes.' : type.instruction
      : modules.length ? 'Contenu à compléter pour cette sélection.' : 'Sélectionnez au moins un module.',
    items: selected.flatMap(({ unit, format }) => unitItems(unit, view, type.diploma, format,
      randomizePresentation(format) ? rng : undefined,
      wording)),
    bankQuestionCap: reference && eligible.length ? undefined : eligible.length,
  }
}
