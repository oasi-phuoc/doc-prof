import { useId, useMemo } from 'react'
import type { ExerciseBlock } from '@/math/types'
import { TCF_NIVEAUX, tcfSlotByTypeId, tcfTypeByTypeId } from './catalog'
import { tcfCoAudioGroups, tcfCoAudioKind, tcfCoAudioPool, tcfCoAudioSlotCount } from './co-audio-slots'
import { tcfBank, tcfSlotBank } from './loader'
import { tcfExerciseAudios } from './audio-bank'
import { resolveTcfAudioReference } from './audio-replacements'
import { tcfScenarioGroups } from './sources'
import { tpfPlacementExercises } from './tpf-content'
import type { TcfExercise, TcfNiveau } from './types'

type ActivityGroup = {
  id: string
  label: string
  options: Array<{ value: string; label: string; patch: Pick<ExerciseBlock, 'tcfAudioSlots' | 'tcfBankId' | 'tcfQuestionCount'> }>
}

const supportLabels = {
  CE: 'Texte de la banque',
  CO: 'Audio principal de la banque',
  PE: 'Sujet de production écrite',
  PO: 'Scénario de production orale',
}

function activityOptions(typeId: string, niveau: TcfNiveau, sameLevel: boolean, placement: boolean): ActivityGroup[] {
  const slot = tcfSlotByTypeId[typeId]
  const kind = placement ? null : tcfCoAudioKind(typeId)
  if (kind) {
    const pool = tcfCoAudioPool(kind, sameLevel ? niveau : undefined)
    const slotCount = tcfCoAudioSlotCount(typeId) ?? 1
    const series = new Map<string, string[]>()
    if (kind === 'court' || kind === 'moyen') {
      for (const { audio, exercise } of pool) {
        const tracks = series.get(exercise.id) ?? []
        tracks.push(audio)
        series.set(exercise.id, tracks)
      }
    }
    return tcfCoAudioGroups(pool).map(({ id, label, items }) => ({
      id, label, options: items.map((entry) => {
        // Quand la banque fournit une série de pistes du même document, les reprendre ensemble.
        const related = series.get(entry.exercise.id)?.filter((audio) => audio !== entry.audio) ?? []
        return { value: entry.audio, label: entry.label,
          patch: {
            tcfAudioSlots: [entry.audio, ...related].slice(0, slotCount),
            ...(kind === 'long' ? { tcfQuestionCount: entry.questionPool?.length } : {}),
          } }
      }),
    }))
  }

  const legacy = tcfTypeByTypeId[typeId]
  let pool = placement ? tpfPlacementExercises(typeId)
    : slot ? tcfSlotBank(niveau, slot)
    : legacy ? tcfBank(niveau, legacy.competence, legacy.typeExercice) : []
  if (!pool.length && slot && !sameLevel && !placement) pool = tcfSlotBank(TCF_NIVEAUX.map(({ id }) => id), slot)
  return tcfScenarioGroups(pool).map(({ id, label, items }) => ({
    id, label, options: items.map(({ exercise, label: optionLabel }) => ({
      value: exercise.id, label: optionLabel, patch: {
        tcfBankId: exercise.id,
        ...(exercise.competence === 'CE' ? { tcfQuestionCount: exercise.questions.length } : {}),
      },
    })),
  }))
}

export function TcfActivityPicker({ typeId, niveau, sameLevel, placement, bankId, firstAudio, exercise, onChange }: {
  typeId: string
  niveau: TcfNiveau
  sameLevel: boolean
  placement: boolean
  bankId?: string
  firstAudio?: string
  exercise?: TcfExercise
  onChange: (patch: Partial<ExerciseBlock>) => void
}) {
  const labelId = useId()
  const groups = useMemo(() => activityOptions(typeId, niveau, sameLevel, placement), [typeId, niveau, sameLevel, placement])
  const options = groups.flatMap(({ options }) => options)
  const competence = (tcfSlotByTypeId[typeId] ?? tcfTypeByTypeId[typeId])?.competence
  if (!options.length || !competence) return null
  const audioCount = placement ? null : tcfCoAudioSlotCount(typeId)
  const label = audioCount && audioCount > 1 ? 'Premier audio de la série' : supportLabels[competence]
  const audio = exercise?.competence === 'CO' ? tcfExerciseAudios(exercise)[0] : undefined
  const value = (exercise ? [exercise.id, resolveTcfAudioReference(audio)] : [resolveTcfAudioReference(firstAudio), bankId])
    .find((candidate) => options.some((option) => option.value === candidate)) ?? ''

  return <div className="select-shell">
    <span id={labelId}>{label}</span>
    <div className="select-box">
      <select className="select-control" aria-labelledby={labelId} value={value} onChange={(event) => {
        const activity = options.find((option) => option.value === event.currentTarget.value)
        if (activity) onChange({ tcfAudioPickMode: 'libre', ...activity.patch })
      }}>
        <option value="" disabled>Choisir dans la banque</option>
        {groups.map(({ id, label, options }) => <optgroup key={id} label={label}>
          {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
        </optgroup>)}
      </select>
      <span className="select-caret" aria-hidden />
    </div>
  </div>
}
