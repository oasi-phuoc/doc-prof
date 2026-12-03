import type { Domain, ExerciseBlock } from '@/math/types'
import { isCalculationProfile, liveEditorProfile } from './profiles'
import type { SheetFormat } from '../sheet-format'
import { COLUMN_GAP_PX_MAX, QUESTION_GAP_PX_MAX, validActivityGap } from '@/math/activity-spacing'

export type SpacingPreferences = Pick<ExerciseBlock, 'questionGapPx' | 'columnGapPx'>

export function spacingPreferenceKey(owner: string | undefined, domain: Domain, type: string, format: SheetFormat): string | undefined {
  if (!owner) return undefined
  const profile = format === 'a4-portrait' && (domain === 'algèbre' || domain === 'géométrie')
    ? liveEditorProfile(domain, type, format) : null
  const activity = isCalculationProfile(profile) ? profile : `${format}:${domain}:${type}`
  return `doc-prof:libre:espacement:v1:${encodeURIComponent(owner)}:${activity}`
}

export function readSpacingPreferences(key: string | undefined): SpacingPreferences {
  if (!key) return {}
  try {
    const stored: SpacingPreferences | null = JSON.parse(localStorage.getItem(key) ?? 'null')
    return {
      questionGapPx: validActivityGap(stored?.questionGapPx, QUESTION_GAP_PX_MAX) ? stored.questionGapPx : undefined,
      columnGapPx: validActivityGap(stored?.columnGapPx, COLUMN_GAP_PX_MAX) ? stored.columnGapPx : undefined,
    }
  } catch {
    return {}
  }
}

export function rememberSpacingPreferences(key: string | undefined, patch: SpacingPreferences) {
  if (!key) return
  try {
    localStorage.setItem(key, JSON.stringify({ ...readSpacingPreferences(key), ...patch }))
  } catch {
    // Les réglages appliqués restent dans la fiche si les préférences locales sont indisponibles.
  }
}

export function spacingSectionOpen(key: string | undefined): boolean {
  if (!key) return false
  try {
    return localStorage.getItem(`${key}:section`) === 'open'
  } catch {
    return false
  }
}

export function rememberSpacingSection(key: string | undefined, open: boolean) {
  if (!key) return
  try {
    if (open) localStorage.setItem(`${key}:section`, 'open')
    else localStorage.removeItem(`${key}:section`)
  } catch {
    // L'ouverture de la section reste possible sans le stockage local.
  }
}
