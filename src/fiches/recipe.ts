import { canAccessLogistiquePq, LOGISTIQUE_EVALUATION_DOMAIN, LOGISTIQUE_PQ_DOMAIN } from '@/logistique/domains'
import { readAccessAccount } from '@/access'
import { ficheUsesLogistiquePq } from '@/logistique-pq/access'
import { normalizeLogistiquePqBlock } from '@/logistique-pq/catalog'
import { canAccessAlicia, ficheUsesAlicia } from '@/alicia/access'
import { fullRecipeAllowed } from '@/fiches/full-access'
import { normalizeLegacyAcmBlock } from '@/acm/catalog'
import { normalizeLegacySanteBlock } from '@/sante/catalog'
import { isLogistiqueDomain, normalizeLogistiqueTheory } from '@/logistique/catalog'
import { freezeLogistiquePages, validLogistiquePages } from '@/logistique/recipe'
import { GRAMMAIRE_EXERCISE_TYPES } from '@/grammaire/catalog'
import { theoryDocByTypeId } from '@/grammaire/theory'
import { isRetiredGrammarType } from '@/grammaire/curriculum/retirement'
import type { InstitutionalHeader } from '@/components/math/PrintDocumentChrome'
import { isSheetFontId, type SheetFontId } from '@/typography/font-ids'
import type { SheetFormat } from '@/components/generator/sheet-format'
import { HEX_COLOR } from '@/components/generator/theme'
import { normalizeLegacyArithmeticVariant } from '@/math/column-arith'
import { normalizeLegacyOperationTable } from '@/math/op-table'
import { DECIMAL_TENTH_BOUNDS, DECIMAL_UNIT_BOUNDS } from '@/math/number-intervals'
import { COMPARISON_BOUNDS, LEGACY_COMPARISON_HUNDREDS_BOUNDS } from '@/math/numeracy-workshop'
import { REDUCTION_EXERCISE, reductionVariant } from '@/math/reduction-practice'
import { expressionEvaluationVariant, isExpressionEvaluation } from '@/math/evaluate-expressions'
import { PRIORITY_PLACE_GROUPS, PRIORITY_REWRITE } from '@/math/priority-calculation'
import { priorityCalculationVariant } from '@/math/priority-calculation-templates'
import { FRACTION_PRIORITIES } from '@/math/fraction-priorities'
import { POWER_ROOT_BOUNDS, POWER_SQUARES, PRIORITIES_EXERCISE, PRIORITIES_THEORY, PRIORITIES_TOPIC, ROOT_SQUARES, ROOTS_TOPIC } from '@/math/power-practice'
import { normalizeLegacyMentalBlock, normalizeLegacyPyramidBlock } from '@/math/arithmetic-pictures'
import type { Domain, PageConfig } from '@/math/types'
import { normalizeLegacyPhraseBlock } from '@/francais/phrase-themes'
import { normalizeGrammarCoBlock } from '@/grammaire/exercises/co-themes'
import { normalizeSocieteBlock } from '@/societe/legacy'
import { normalizeSchoolPage } from '@/vie-scolaire/legacy'
import { freezeGrammarPages, validGrammarRecipePages } from '@/grammaire/curriculum/recipe'
import { readSessionUser } from '@/fiches/session'
import { validLibreMetadata, validLibreRaster } from '@/fiches/libre-metadata'
import { normalizeFicheAuthor } from '@/fiches/author'

/** Recette qui reproduit la fiche imprimée : config, graine, en-tête, points. */
export type FicheRecipe = {
  version: 1
  /** Personne qui a effectué le dernier enregistrement, conservée dans D1 avec la recette. */
  savedBy?: string
  pages: PageConfig[]
  seed: number
  institutional: InstitutionalHeader
  evalMode: boolean
  pointsPerQuestion: number
  libreMode: boolean
  libreSnapshot: PageConfig[] | null
  /** Livre complet : la graine reconstruit toutes les lettres. */
  bookKind?: 'alpha' | 'soutien'
  /** Format de feuille (portrait A4 ou paysage double A5). */
  sheetFormat?: SheetFormat
  sheetFont?: SheetFontId
  tcfObjectBackground?: string
  /** Masque en-tête et pied : exercices seulement. */
  hideChrome?: boolean
  /** Inclut le corrigé à l’impression ; activé par défaut pour les anciennes fiches. */
  printCorrections?: boolean
  /** Remplacements de banque et images raster préparées pour la fiche. */
  imageOverrides?: Record<string, string>
}

export type SavedFiche = {
  id: string
  name: string
  domains: Domain[]
  createdAt: string
  updatedAt: string
  recipe: FicheRecipe
  readOnly?: boolean
}

export type StagedFiche = {
  id: string | null
  name: string
  recipe: FicheRecipe
  notice?: string
  activity?: { pageIndex: number; blockIndex: number }
}

const HISTORY_KEY = 'clairfleFiche'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isPage(value: unknown): value is PageConfig {
  if (!isRecord(value)) return false
  return typeof value.domain === 'string' && typeof value.exerciseType === 'string'
}

/** Ancien domaine TCF → TPF. */
export function migrateTpfToken(value: string): string {
  if (value === 'tcf') return 'tpf'
  return value
}

export function migrateDomainToken(value: string): string {
  return migrateTpfToken(migrateTpmToken(value))
}

/**
 * Ancien code du test principal (`tcm` → `tpm`).
 * TCM CSC et TCM CFR restent `tcm-csc` / `tcm-cfr`.
 */
export function migrateTpmToken(value: string): string {
  if (value === 'tpm-csc' || value.startsWith('tpm-csc-') || value.startsWith('tpm-csc_')) {
    return `tcm${value.slice(3)}`
  }
  if (value === 'tpm-cfr' || value.startsWith('tpm-cfr-') || value.startsWith('tpm-cfr_')) {
    return `tcm${value.slice(3)}`
  }
  if (value === 'tcm_csc') return 'tcm-csc'
  if (value === 'tcm_cfr') return 'tcm-cfr'
  if (
    value === 'tcm-csc' ||
    value.startsWith('tcm-csc-') ||
    value.startsWith('tcm-csc_') ||
    value === 'tcm-cfr' ||
    value.startsWith('tcm-cfr-') ||
    value.startsWith('tcm-cfr_')
  ) {
    return value
  }
  if (value === 'tcm' || value.startsWith('tcm-') || value.startsWith('tcm_')) {
    return `tpm${value.slice(3)}`
  }
  return value
}

function migrateArithmeticSettings<T extends import('@/math/types').ExerciseBlock>(block: T): T {
  const migrated = normalizeLegacyOperationTable(normalizeLegacyArithmeticVariant(normalizeLegacyMentalBlock(normalizeLegacyPyramidBlock(block))))
  if (migrated.exerciseType === 'racines-carres-images' || (migrated.exerciseType === POWER_SQUARES && migrated.numeracyVariant === 'racine')) {
    return { ...migrated, topic: ROOTS_TOPIC, exerciseType: ROOT_SQUARES, numeracyVariant: undefined }
  }
  if (migrated.exerciseType === 'puissances-racine' || migrated.exerciseType === POWER_ROOT_BOUNDS) return { ...migrated, topic: ROOTS_TOPIC }
  if ([PRIORITIES_EXERCISE, PRIORITY_REWRITE, PRIORITY_PLACE_GROUPS].includes(migrated.exerciseType)) {
    return {
      ...migrated, topic: PRIORITIES_TOPIC, numeracyVariant: priorityCalculationVariant(migrated.numeracyVariant),
      numberDecimals: migrated.numberDecimals ?? (migrated.numeracyVariant === 'decimaux' ? true : undefined),
    }
  }
  if (migrated.exerciseType === FRACTION_PRIORITIES) return { ...migrated, numeracyVariant: undefined }
  if (migrated.exerciseType === PRIORITIES_THEORY) return { ...migrated, topic: PRIORITIES_TOPIC }
  if (migrated.exerciseType === REDUCTION_EXERCISE) return { ...migrated, numeracyVariant: reductionVariant(migrated.numeracyVariant) }
  if (isExpressionEvaluation(migrated.exerciseType)) {
    return {
      ...migrated, numeracyVariant: expressionEvaluationVariant(migrated.numeracyVariant),
      numberDecimals: migrated.numberDecimals ?? (migrated.numeracyVariant === 'decimaux' ? true : undefined),
    }
  }
  if (migrated.exerciseType === 'equations-systeme-add') {
    return { ...migrated, exerciseType: 'equations-systeme', numeracyVariant: 'combinaison' }
  }
  if (migrated.exerciseType === LEGACY_COMPARISON_HUNDREDS_BOUNDS) {
    return { ...migrated, exerciseType: COMPARISON_BOUNDS, numeracyVariant: 'encadrer-100' }
  }
  return migrated.exerciseType === DECIMAL_TENTH_BOUNDS
    ? { ...migrated, exerciseType: DECIMAL_UNIT_BOUNDS, numeracyVariant: 'dixieme' }
    : migrated
}

function migratePage(page: PageConfig): PageConfig {
  const extra = page.extraBlocks?.map((block) => {
    const migrated = {
      ...block,
      topic: migrateDomainToken(block.topic),
      exerciseType: migrateDomainToken(block.exerciseType),
    }
    if (page.domain === 'algèbre') return migrateArithmeticSettings(migrated)
    if (isLogistiqueDomain(page.domain)) return normalizeLogistiqueTheory(migrated)
    if (page.domain === LOGISTIQUE_PQ_DOMAIN) return normalizeLogistiquePqBlock(migrated)
    if (page.domain === 'santé') return normalizeLegacySanteBlock(migrated)
    return page.domain === 'gattegno' ? normalizeLegacyPhraseBlock(migrated)
      : page.domain === 'grammaire' ? normalizeGrammarCoBlock(migrated)
      : page.domain === 'acm' ? normalizeLegacyAcmBlock(migrated)
      : page.domain === 'société' ? normalizeSocieteBlock(migrated) : migrated
  })
  const migrated = {
    ...page,
    domain: migrateDomainToken(page.domain) as Domain,
    topic: migrateDomainToken(page.topic),
    exerciseType: migrateDomainToken(page.exerciseType),
    extraBlocks: extra,
  }
  if (migrated.domain === 'algèbre') return migrateArithmeticSettings(migrated)
  if (isLogistiqueDomain(migrated.domain)) return normalizeLogistiqueTheory(migrated)
  if (migrated.domain === LOGISTIQUE_PQ_DOMAIN) return normalizeLogistiquePqBlock(migrated)
  if (migrated.domain === 'vie-scolaire') return normalizeSchoolPage(migrated)
  if (migrated.domain === 'santé') return normalizeLegacySanteBlock(migrated)
  return migrated.domain === 'gattegno' ? normalizeLegacyPhraseBlock(migrated)
    : migrated.domain === 'grammaire' ? normalizeGrammarCoBlock(migrated)
    : migrated.domain === 'acm' ? normalizeLegacyAcmBlock(migrated)
    : migrated.domain === 'société' ? normalizeSocieteBlock(migrated) : migrated
}

export const UNAVAILABLE_GRAMMAR_NOTICE = 'Cette ancienne fiche n’est plus utilisable car un exercice de grammaire n’est plus disponible. Elle doit être supprimée.'
const grammarTypes = new Set(GRAMMAIRE_EXERCISE_TYPES.map(type => type.id))

/** Une sélection figée reste lisible sans sa banque. Sa validité est vérifiée séparément. */
function hasUnavailableGrammar(page: PageConfig): boolean {
  return page.domain === 'grammaire' && [page, ...(page.extraBlocks ?? [])].some(block => {
    const id = normalizeGrammarCoBlock(block).exerciseType
    if (!block.grammarLevel && isRetiredGrammarType(id)) return true
    return !block.grammarSnapshot && !grammarTypes.has(id) && !Object.hasOwn(theoryDocByTypeId, id)
  })
}

export function parseFicheRecipe(value: unknown): FicheRecipe | null {
  const result = inspectFicheRecipe(value)
  return result === 'unavailable-grammar' ? null : result
}

export function inspectFicheRecipe(value: unknown): FicheRecipe | 'unavailable-grammar' | null {
  if (!isRecord(value) || value.version !== 1) return null
  if (!Array.isArray(value.pages) || value.pages.length === 0 || value.pages.length > 60) return null
  if (!value.pages.every(isPage) || !validLibreMetadata(value.pages)) return null
  if (typeof value.seed !== 'number' || !Number.isFinite(value.seed)) return null
  if (!isRecord(value.institutional)) return null
  if (typeof value.evalMode !== 'boolean') return null
  if (typeof value.pointsPerQuestion !== 'number' || !Number.isFinite(value.pointsPerQuestion)) {
    return null
  }
  if (typeof value.libreMode !== 'boolean') return null
  if (value.libreSnapshot !== null) {
    if (!Array.isArray(value.libreSnapshot) || value.libreSnapshot.length > 60 ||
        !value.libreSnapshot.every(isPage) || !validLibreMetadata(value.libreSnapshot)) return null
  }
  const snapshot = (value.libreSnapshot as PageConfig[] | null) ?? null
  if (value.pages.some(hasUnavailableGrammar) || snapshot?.some(hasUnavailableGrammar)) return 'unavailable-grammar'
  const pages = (value.pages as PageConfig[]).map(migratePage)
  if (!validGrammarRecipePages(pages,value.seed) || !validLogistiquePages(pages)) return null
  if (!value.evalMode && pages.some(({ domain }) => domain === LOGISTIQUE_EVALUATION_DOMAIN)) return null
  if (snapshot && (!validGrammarRecipePages(snapshot,value.seed) || !validLogistiquePages(snapshot) ||
      (!value.evalMode && snapshot.some(({ domain }) => domain === LOGISTIQUE_EVALUATION_DOMAIN)))) return null
  const sheetFormat =
    value.sheetFormat === 'a5-double-landscape' || value.sheetFormat === 'a4-portrait'
      ? value.sheetFormat
      : undefined
  const hideChrome = value.hideChrome === true ? true : value.hideChrome === false ? false : undefined
  return {
    version: 1,
    savedBy: normalizeFicheAuthor(value.savedBy) || undefined,
    pages,
    seed: value.seed,
    institutional: value.institutional as InstitutionalHeader,
    evalMode: value.evalMode,
    pointsPerQuestion: value.pointsPerQuestion,
    libreMode: value.libreMode,
    libreSnapshot: snapshot ? snapshot.map(migratePage) : null,
    bookKind: value.bookKind === 'alpha' || value.bookKind === 'soutien' ? value.bookKind : undefined,
    sheetFormat,
    sheetFont: isSheetFontId(value.sheetFont) ? value.sheetFont : undefined,
    tcfObjectBackground: typeof value.tcfObjectBackground === 'string' && HEX_COLOR.test(value.tcfObjectBackground)
      ? value.tcfObjectBackground.toLowerCase() : undefined,
    hideChrome,
    printCorrections: value.printCorrections !== false,
    imageOverrides: isRecord(value.imageOverrides)
      ? Object.fromEntries(Object.entries(value.imageOverrides).filter(([key, image]) =>
          key && typeof image === 'string' && (image.startsWith('/lib/images/') || validLibreRaster(image)))) as Record<string, string>
      : undefined,
  }
}

export function parseStagedFiche(value: unknown): StagedFiche | 'unavailable-grammar' | null {
  if (!isRecord(value)) return null
  if ((value.id !== null && typeof value.id !== 'string') || typeof value.name !== 'string') return null
  const user = readSessionUser()
  if (user ? value.sessionOwner !== user.id : typeof value.sessionOwner === 'string') return null
  const recipe = inspectFicheRecipe(value.recipe)
  const account = readAccessAccount()
  if (!recipe || (!canAccessLogistiquePq(account) && ficheUsesLogistiquePq(value.recipe)) ||
    (!canAccessAlicia(account) && ficheUsesAlicia(value.recipe)) ||
    (account === 'full' && !fullRecipeAllowed(value.recipe))) return null
  if (recipe === 'unavailable-grammar') return recipe
  const activity = value.activity
  const pageIndex = isRecord(activity) ? activity.pageIndex : undefined
  const blockIndex = isRecord(activity) ? activity.blockIndex : undefined
  const page = typeof pageIndex === 'number' && Number.isInteger(pageIndex) ? recipe.pages[pageIndex] : undefined
  const position = page && typeof pageIndex === 'number' && typeof blockIndex === 'number' &&
    Number.isInteger(blockIndex) && blockIndex >= 0 && blockIndex <= (page.extraBlocks?.length ?? 0)
    ? { pageIndex, blockIndex } : undefined
  return { id: value.id, name: value.name, recipe, notice: typeof value.notice === 'string' ? value.notice : undefined,
    ...(position && { activity: position }) }
}

export function buildFicheRecipe(input: {
  savedBy?: string
  pages: PageConfig[]
  seed: number
  institutional: InstitutionalHeader
  evalMode: boolean
  pointsPerQuestion: number
  libreMode: boolean
  libreSnapshot: PageConfig[] | null
  bookKind?: 'alpha' | 'soutien'
  sheetFormat?: SheetFormat
  sheetFont?: SheetFontId
  tcfObjectBackground?: string
  hideChrome?: boolean
  printCorrections?: boolean
  /** Remplacements de banque et images raster préparées pour la fiche. */
  imageOverrides?: Record<string, string>
}): FicheRecipe {
  return { version: 1, ...input, pages:freezeLogistiquePages(freezeGrammarPages(input.pages,input.seed),input.evalMode),
    libreSnapshot:input.libreSnapshot ? freezeLogistiquePages(freezeGrammarPages(input.libreSnapshot,input.seed),input.evalMode) : null }
}

export function domainsOfPages(pages: readonly { domain?: string }[]): Domain[] {
  const domains: Domain[] = []
  for (const page of pages) {
    const domain = page.domain
    if (!domain || domains.includes(domain as Domain)) continue
    domains.push(domain as Domain)
  }
  return domains
}

/** Ouvre le générateur avec cette fiche dans l’historique de navigation. */
export function stageFicheNavigation(fiche: StagedFiche) {
  window.history.pushState({ [HISTORY_KEY]: { ...fiche, sessionOwner: readSessionUser()?.id ?? null } }, '', '/generateur')
}

export function readStagedFiche(): StagedFiche | 'unavailable-grammar' | null {
  if (typeof window === 'undefined') return null
  const state = window.history.state
  if (!isRecord(state)) return null
  return parseStagedFiche(state[HISTORY_KEY])
}

export function rememberFicheOnHistory(fiche: StagedFiche) {
  const current = isRecord(window.history.state) ? window.history.state : {}
  window.history.replaceState({ ...current, [HISTORY_KEY]: { ...fiche, sessionOwner: readSessionUser()?.id ?? null } }, '', window.location.pathname)
}
