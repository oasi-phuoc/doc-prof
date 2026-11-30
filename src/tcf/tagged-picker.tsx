/**
 * Sélecteur CE / PE : Aléatoire (tag de l’exercice) ou Libre (liste filtrée).
 */
import { useMemo } from 'react'
import { FieldHelp } from '@/components/generator/FieldHelp'
import { TCF_CE_DEFAULT_QUESTIONS } from './ce-questions'
import {
  tcfCeTagForSlot,
  tcfPeTagsForSlot,
  type TcfCeTag,
  type TcfPeTag,
} from './content-tags'
import { tcfSlotByTypeId } from './catalog'
import { tcfSlotBank } from './loader'
import { tcfExerciseLabels, tcfScene } from './sources'
import type { TcfExercise, TcfNiveau } from './types'

function tagLabel(tag: string): string {
  if (tag === 'instructions') return 'instructions'
  if (tag === 'temps') return 'temps'
  if (tag === 'espace') return 'espace'
  if (tag === 'informations') return 'informations'
  if (tag === 'formulaire') return 'formulaire'
  if (tag === 'mots-cles') return 'mots-clés'
  if (tag === 'dialogue') return 'dialogue'
  if (tag === 'message') return 'message'
  if (tag === 'email') return 'e-mail'
  if (tag === 'recit') return 'récit'
  return tag
}

function tagsLabel(tags: readonly string[]): string {
  return tags.map(tagLabel).join(' / ')
}

export function tcfTaggedSlotKind(
  typeId: string,
  niveau?: TcfNiveau,
): { competence: 'CE' | 'PE'; tag: TcfCeTag | TcfPeTag; tags: Array<TcfCeTag | TcfPeTag> } | null {
  const slot = tcfSlotByTypeId[typeId]
  if (!slot || slot.numero == null) return null
  if (slot.competence === 'CE') {
    const tag = tcfCeTagForSlot(slot.numero)
    return tag ? { competence: 'CE', tag, tags: [tag] } : null
  }
  if (slot.competence === 'PE') {
    const tags = tcfPeTagsForSlot(slot.numero, niveau)
    const tag = tags[0]
    return tag ? { competence: 'PE', tag, tags } : null
  }
  return null
}

/** CE / PE tagués : points différenciables (sauf PE = total unique). */
export function tcfCeCanDifferentiatePoints(typeId: string): boolean {
  return tcfTaggedSlotKind(typeId)?.competence === 'CE'
}

export function tcfIsPeTaggedSlot(typeId: string): boolean {
  return tcfTaggedSlotKind(typeId)?.competence === 'PE'
}

export function TcfTaggedExercisePicker({
  typeId,
  niveau,
  bankId,
  pickMode = 'aleatoire',
  manual = false,
  questionCount,
  onChange,
}: {
  typeId: string
  niveau: TcfNiveau
  bankId?: string
  pickMode?: 'aleatoire' | 'libre'
  manual?: boolean
  questionCount?: number
  onChange: (patch: {
    tcfBankId?: string | undefined
    tcfExercise?: undefined
    tcfAudioPickMode?: 'aleatoire' | 'libre'
    tcfScenario?: undefined
    tcfQuestionCount?: number | undefined
    contentSeed?: number
  }) => void
}) {
  const kind = tcfTaggedSlotKind(typeId, niveau)
  const slot = tcfSlotByTypeId[typeId]
  const pool = useMemo(() => {
    if (!slot || !kind) return [] as TcfExercise[]
    const here = tcfSlotBank(niveau, slot)
    if (here.length > 0) return here
    // Secours : tous niveaux, même tag.
    return tcfSlotBank(
      ['A0-A1', 'A1-A2', 'A2-B1'] as const,
      slot,
    )
  }, [slot, kind, niveau])
  const labels = useMemo(() => tcfExerciseLabels(pool), [pool])
  const isLibre = manual || pickMode === 'libre'
  const sourceLabel = kind?.competence === 'CE' ? (manual ? 'Texte de la banque' : 'Texte')
    : manual ? 'Sujet de production écrite' : 'Exercice'
  const bankCap = useMemo(() => {
    if (kind?.competence !== 'CE') return 0
    if (bankId) {
      const found = pool.find((ex) => ex.id === bankId)
      if (found?.questions?.length) return found.questions.length
    }
    const lens = pool.map((ex) => ex.questions?.length ?? 0).filter((n) => n > 0)
    return lens.length > 0 ? Math.max(...lens) : 10
  }, [kind, bankId, pool])

  const sorted = useMemo(
    () =>
      [...pool].sort((a, b) =>
        (labels.get(a.id) ?? tcfScene(a)).localeCompare(labels.get(b.id) ?? tcfScene(b), 'fr', {
          numeric: true,
        }),
      ),
    [pool, labels],
  )

  if (!kind || !slot || pool.length === 0) return null

  return (
    <div className="quad-libre-block tcf-editor tcf-tagged-picker">
      {!manual && <div className="mode-toggle-block" data-control-help>
        <b>Exercice <FieldHelp label="le tirage">La banque propose les supports de la catégorie « {tagsLabel(kind.tags)} ».</FieldHelp></b>
        <div className="mode-toggle" role="group" aria-label="Tirage : aléatoire ou libre">
          <button
            type="button"
            className={!isLibre ? 'active' : undefined}
            aria-pressed={!isLibre}
            onClick={() =>
              onChange({
                tcfAudioPickMode: 'aleatoire',
                tcfBankId: undefined,
                tcfExercise: undefined,
                tcfScenario: undefined,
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
                contentSeed: Date.now() % 1_000_000_000,
              })
            }
          >
            Libre
          </button>
        </div>
      </div>}
      {isLibre ? (
        <label className="tcf-field">
          <span>{sourceLabel}</span>
          <select
            className="pill-input"
            aria-label={sourceLabel}
            value={bankId ?? ''}
            onChange={(event) =>
              onChange({
                tcfAudioPickMode: 'libre',
                tcfBankId: event.target.value || undefined,
                tcfExercise: undefined,
                contentSeed: Date.now() % 1_000_000_000,
              })
            }
          >
            <option value="">Tout</option>
            {sorted.map((ex) => (
              <option key={ex.id} value={ex.id}>
                {labels.get(ex.id) ?? tcfScene(ex)}
              </option>
            ))}
          </select>
        </label>
      ) : null}
      {kind.competence === 'CE' && bankCap > 0 && !manual ? (
        <div className="tcf-field" data-control-help>
          <div className="help-field-heading"><span>Nombre de questions</span>
            <FieldHelp label="le nombre de questions">La fiche utilise jusqu’à cinq questions par défaut. La banque actuelle en propose {bankCap}.</FieldHelp>
          </div>
          <input
            className="pill-input"
            type="number"
            aria-label="Nombre de questions CE"
            inputMode="numeric"
            min={1}
            max={bankCap}
            step={1}
            value={Math.min(questionCount ?? TCF_CE_DEFAULT_QUESTIONS, bankCap)}
            onChange={(event) => {
              const raw = Number(event.target.value)
              if (!Number.isFinite(raw)) return
              const next = Math.max(1, Math.min(bankCap, Math.round(raw)))
              onChange({
                tcfQuestionCount: next,
                tcfExercise: undefined,
                contentSeed: Date.now() % 1_000_000_000,
              })
            }}
          />
        </div>
      ) : null}
    </div>
  )
}

/** Nombre de questions pour le barème Différents (CE). */
export function tcfCeQuestionCountHint(
  typeId: string,
  niveau: TcfNiveau,
  bankId?: string,
  exercise?: TcfExercise,
  questionCount?: number,
): number {
  const full = (() => {
    if (exercise?.questions?.length) return exercise.questions.length
    const slot = tcfSlotByTypeId[typeId]
    if (!slot) return 5
    if (bankId) {
      const found = tcfSlotBank(['A0-A1', 'A1-A2', 'A2-B1'] as const, slot).find((e) => e.id === bankId)
      if (found?.questions?.length) return found.questions.length
    }
    const pool = tcfSlotBank(niveau, slot)
    const lens = pool.map((e) => e.questions?.length ?? 0).filter((n) => n > 0)
    if (lens.length === 0) return 5
    return Math.max(...lens)
  })()
  if (questionCount != null && Number.isFinite(questionCount) && questionCount > 0) {
    return Math.min(Math.round(questionCount), full)
  }
  return exercise ? full : Math.min(TCF_CE_DEFAULT_QUESTIONS, full)
}
