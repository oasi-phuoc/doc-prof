/**
 * Choix des pistes dans une série CO.
 */
import { useMemo } from 'react'
import { createRng, randomSeed, shuffle } from '@/math/rng'
import { resolveTcfAudioReference } from './audio-replacements'
import {
  tcfCourtAudioEntries,
  tcfLongAudioEntries,
  tcfMoyenAudioEntries,
  tcfObjetAudioEntries,
  tcfScenarioAudioEntries,
  type TcfAudioEntry,
} from './audio-bank'
import { TCF_SCENARIOS, TCF_SCENARIO_AUTRE, tcfCoSlotNumber } from './catalog'
import { tcfBank, tcfBankAllLevels } from './loader'
import { tcfGroupId } from './sources'
import { TCF_LONG_DEFAULT_QUESTIONS } from './draw-series'
import type { TcfNiveau } from './types'

export type TcfCoAudioKind = 'court' | 'moyen' | 'long' | 'scenario' | 'objet'

export type TcfCoAudioSlotCount = 6 | 3 | 1 | 4

/** Tag / pool audio lié à l’emplacement CO (ou type catalogue legacy). */
export function tcfCoAudioKind(typeId: string): TcfCoAudioKind | null {
  switch (tcfCoSlotNumber(typeId)) {
    case 1: return 'court'
    case 2: return 'moyen'
    case 3: return 'long'
    case 4: return 'scenario'
    case 5: return 'objet'
    default: return null
  }
}

export function tcfCoAudioSlotCount(typeId: string): TcfCoAudioSlotCount | null {
  const kind = tcfCoAudioKind(typeId)
  if (kind === 'court') return 6
  if (kind === 'moyen') return 3
  if (kind === 'long' || kind === 'objet') return 1
  if (kind === 'scenario') return 4
  return null
}

/** Nombre de lignes « points » en mode éval (questions ou images). */
export function tcfCoComposeQuestionCount(
  typeId: string,
  questionCount: number | undefined,
): number {
  const kind = tcfCoAudioKind(typeId)
  if (kind === 'court') return 6
  if (kind === 'moyen') return 6
  if (kind === 'long') return Math.max(1, Math.min(20, questionCount ?? TCF_LONG_DEFAULT_QUESTIONS))
  if (kind === 'scenario') return 6 // 4 audios + 2 leurres → 6 images
  if (kind === 'objet') return 5
  return 0
}

/** Libellé d’une ligne de points (question vs image). */
export function tcfCoPointsRowLabel(typeId: string, index: number): string {
  const kind = tcfCoAudioKind(typeId)
  if (kind === 'scenario' || kind === 'objet') return `Image ${index + 1}`
  return `Question ${index + 1}`
}

/** CO ex. 1–5 : points identiques par défaut, différenciables (toggle Identiques / Différents). */
export function tcfCoCanDifferentiatePoints(typeId: string): boolean {
  return tcfCoAudioKind(typeId) != null
}

export function tcfCoAudioPool(kind: TcfCoAudioKind, niveau?: TcfNiveau): TcfAudioEntry[] {
  const all = niveau ? tcfBank(niveau, 'CO') : tcfBankAllLevels('CO')
  if (kind === 'court') return tcfCourtAudioEntries(all)
  if (kind === 'moyen') return tcfMoyenAudioEntries(all)
  if (kind === 'scenario') return tcfScenarioAudioEntries(all)
  if (kind === 'objet') return tcfObjetAudioEntries(all)
  return tcfLongAudioEntries(all)
}

function scenarioLabel(id: string): string {
  return TCF_SCENARIOS.find((s) => s.id === id)?.label ?? TCF_SCENARIO_AUTRE.label
}

type AudioOptGroup = { id: string; label: string; items: TcfAudioEntry[] }

export function tcfCoAudioGroups(entries: TcfAudioEntry[]): AudioOptGroup[] {
  const order = [...TCF_SCENARIOS.map((s) => s.id), TCF_SCENARIO_AUTRE.id]
  const buckets = new Map<string, TcfAudioEntry[]>()
  for (const entry of entries) {
    const id = tcfGroupId(entry.exercise)
    const list = buckets.get(id) ?? []
    list.push(entry)
    buckets.set(id, list)
  }
  for (const list of buckets.values()) {
    list.sort((a, b) => a.label.localeCompare(b.label, 'fr', { numeric: true }))
  }
  return order
    .filter((id) => (buckets.get(id)?.length ?? 0) > 0)
    .map((id) => ({
      id,
      label: scenarioLabel(id),
      items: buckets.get(id)!,
    }))
}

function slotLabel(kind: TcfCoAudioKind, slotCount: number, index: number): string {
  if (kind === 'objet' || (kind === 'long' && slotCount === 1)) return 'Audio'
  if (kind === 'scenario') return `Audio scénario ${index + 1}`
  return `Audio ${index + 1}`
}

export function TcfCoAudioSlotsPicker({
  typeId,
  niveau,
  sameLevel = false,
  slots,
  expanded,
  replaceableTrackCount = 0,
  onPickAudio,
  onChange,
}: {
  typeId: string
  niveau: TcfNiveau
  sameLevel?: boolean
  slots?: Array<string | undefined>
  expanded: boolean
  replaceableTrackCount?: number
  onPickAudio?: (entries: readonly TcfAudioEntry[], index: number) => boolean
  onChange: (patch: {
    tcfAudioSlots?: Array<string | undefined>
    tcfAudioPickMode?: 'libre'
    tcfExercise?: undefined
    tcfBankId?: undefined
    contentSeed?: number
  }) => void
}) {
  const kind = tcfCoAudioKind(typeId)
  const slotCount = tcfCoAudioSlotCount(typeId)
  const level = sameLevel ? niveau : undefined
  const pool = useMemo(() => (kind ? tcfCoAudioPool(kind, level) : []), [kind, level])
  const groups = useMemo(() => tcfCoAudioGroups(pool), [pool])

  if (!kind || !slotCount || pool.length === 0) return null

  const current = Array.from({ length: slotCount }, (_, i) => resolveTcfAudioReference(slots?.[i]) ?? '')

  const byAudio = new Map(pool.map((entry) => [entry.audio, entry]))
  const currentScenes = kind === 'scenario' ? current.map((path) => byAudio.get(path)?.scenarioScene) : []
  function isCompatible(entry: TcfAudioEntry, index: number) {
    return !current.some((path, slot) => {
      if (slot === index || !path) return false
      if (path === entry.audio) return true
      const scene = currentScenes[slot]
      return Boolean(scene && (scene.image === entry.scenarioScene?.image || scene.sceneKey === entry.scenarioScene?.sceneKey))
    })
  }
  const randomCandidates = pool.filter((entry) => !current.includes(entry.audio))
  const setSlot = (index: number, value: string) => {
    if (!value && index < replaceableTrackCount) {
      const compatible = randomCandidates.filter((entry) => isCompatible(entry, index))
      const candidates = shuffle(createRng(randomSeed()), compatible)
      const atLevel = candidates.filter(({ exercise }) => exercise.niveau === niveau)
      const otherLevels = candidates.filter(({ exercise }) => exercise.niveau !== niveau)
      if (candidates.length) onPickAudio?.([...atLevel, ...otherLevels], index)
      return
    }
    const entry = byAudio.get(value)
    if (entry && onPickAudio?.([entry], index)) return
    const next = [...current]
    next[index] = value
    onChange({
      tcfAudioPickMode: 'libre',
      tcfAudioSlots: next.map((v) => v || undefined),
      tcfExercise: undefined,
      tcfBankId: undefined,
      contentSeed: Date.now() % 1_000_000_000,
    })
  }

  const controls = (
    <div className="quad-libre-block tcf-editor tcf-co-audio-slots">
      {current.map((value, i) => (
        <label className="tcf-field" key={`audio-slot-${i}`}>
          <span>{slotLabel(kind, slotCount, i)}</span>
          <select
            className="pill-input"
            aria-label={slotLabel(kind, slotCount, i)}
            value={value}
            onChange={(event) => setSlot(i, event.target.value)}
          >
            <option value="" disabled={i < replaceableTrackCount && !randomCandidates.some((entry) => isCompatible(entry, i))}>
              {i < replaceableTrackCount ? 'Tirer cette piste au hasard' : 'Tout'}
            </option>
            {groups.map((g) => (
              <optgroup key={g.id} label={g.label}>
                {g.items.map((entry) => (
                  <option key={entry.audio} value={entry.audio} disabled={!isCompatible(entry, i)}>{entry.label}</option>
                ))}
              </optgroup>
            ))}
          </select>
        </label>
      ))}
    </div>
  )
  return expanded ? controls : <details className="libre-theory-block">
    <summary>Pistes de la série</summary>
    {controls}
  </details>
}
