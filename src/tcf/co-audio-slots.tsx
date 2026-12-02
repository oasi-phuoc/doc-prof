/**
 * Paramètres CO ex. 1–5 : tirage Aléatoire (tag de l’exercice) ou Libre
 * (listes déroulantes filtrées sur le même tag).
 */
import { useMemo } from 'react'
import { FieldHelp } from '@/components/generator/FieldHelp'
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
import { TCF_SCENARIOS, TCF_SCENARIO_AUTRE, tcfSlotByTypeId } from './catalog'
import { tcfBank, tcfBankAllLevels } from './loader'
import { tcfGroupId, tcfScene } from './sources'
import { TCF_LONG_DEFAULT_QUESTIONS } from './draw-series'
import type { TcfNiveau } from './types'

export type TcfCoAudioKind = 'court' | 'moyen' | 'long' | 'scenario' | 'objet'

export type TcfCoAudioSlotCount = 6 | 3 | 1 | 4

/** Tag / pool audio lié à l’emplacement CO (ou type catalogue legacy). */
export function tcfCoAudioKind(typeId: string): TcfCoAudioKind | null {
  const slot = tcfSlotByTypeId[typeId]
  if (slot?.competence === 'CO' && slot.numero != null) {
    if (slot.numero === 1) return 'court'
    if (slot.numero === 2) return 'moyen'
    if (slot.numero === 3) return 'long'
    if (slot.numero === 4) return 'scenario'
    if (slot.numero === 5) return 'objet'
  }
  if (typeId === 'tcf-co-six-courts') return 'court'
  if (typeId === 'tcf-co-trois-moyens') return 'moyen'
  if (typeId === 'tcf-co-complet') return 'long'
  if (typeId === 'tcf-co-association') return 'scenario'
  if (typeId === 'tcf-co-images') return 'objet'
  return null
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

function entryOptionLabel(entry: TcfAudioEntry): string {
  const scene = tcfScene(entry.exercise)
  if (scene && scene !== entry.label) return entry.label
  return entry.label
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
    list.sort((a, b) => entryOptionLabel(a).localeCompare(entryOptionLabel(b), 'fr', { numeric: true }))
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
  questionCount,
  pickMode = 'aleatoire',
  manual = false,
  replaceableTrackCount = 0,
  onPickAudio,
  onChange,
}: {
  typeId: string
  niveau: TcfNiveau
  sameLevel?: boolean
  slots?: Array<string | undefined>
  questionCount?: number
  /** Défaut Aléatoire : tirage selon le tag ; Libre : menus filtrés sur ce tag. */
  pickMode?: 'aleatoire' | 'libre'
  manual?: boolean
  replaceableTrackCount?: number
  onPickAudio?: (entries: readonly TcfAudioEntry[], index: number) => boolean
  onChange: (patch: {
    tcfAudioSlots?: Array<string | undefined>
    tcfQuestionCount?: number
    tcfAudioPickMode?: 'aleatoire' | 'libre'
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
  const isLibre = manual || pickMode === 'libre'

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

  return (
    <div className="quad-libre-block tcf-editor tcf-co-audio-slots">
      {!manual && <div className="mode-toggle-block" data-control-help>
        <b>Exercice <FieldHelp label="le tirage">La banque propose les audios de la catégorie « {kind} ».</FieldHelp></b>
        <div className="mode-toggle" role="group" aria-label="Tirage des audios : aléatoire ou libre">
          <button
            type="button"
            className={!isLibre ? 'active' : undefined}
            aria-pressed={!isLibre}
            onClick={() =>
              onChange({
                tcfAudioPickMode: 'aleatoire',
                tcfAudioSlots: undefined,
                tcfExercise: undefined,
                tcfBankId: undefined,
                contentSeed: Date.now() % 1_000_000_000,
              })
            }
          >
            Aléatoire
          </button>
          <button
            type="button"
            className={isLibre ? 'active' : undefined}
            aria-pressed={isLibre}
            onClick={() =>
              onChange({
                tcfAudioPickMode: 'libre',
                tcfExercise: undefined,
                tcfBankId: undefined,
                contentSeed: Date.now() % 1_000_000_000,
              })
            }
          >
            Libre
          </button>
        </div>
      </div>}
      {isLibre
        ? current.map((value, i) => (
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
                      <option key={entry.audio} value={entry.audio} disabled={!isCompatible(entry, i)}>
                        {entryOptionLabel(entry)}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </label>
          ))
        : null}
      {kind === 'long' && !manual ? (
        <div className="tcf-field" data-control-help>
          <div className="help-field-heading"><span>Nombre de questions</span>
            <FieldHelp label="le nombre de questions">Le générateur choisit cinq questions dans la banque de l’audio par défaut.</FieldHelp>
          </div>
          <input
            className="pill-input"
            type="number"
            aria-label="Nombre de questions"
            inputMode="numeric"
            min={1}
            max={20}
            step={1}
            value={questionCount ?? TCF_LONG_DEFAULT_QUESTIONS}
            onChange={(event) => {
              const raw = Number(event.target.value)
              if (!Number.isFinite(raw)) return
              const next = Math.max(1, Math.min(20, Math.round(raw)))
              onChange({
                tcfQuestionCount: next,
                tcfExercise: undefined,
                tcfBankId: undefined,
                contentSeed: Date.now() % 1_000_000_000,
              })
            }}
          />
        </div>
      ) : null}
    </div>
  )
}
