import { useMemo } from 'react'
import { SupportBankSelect, supportBankLabels } from '@/components/generator/SupportBankSelect'
import { FieldHelp } from '@/components/generator/FieldHelp'
import { randomSeed } from '@/math/rng'
import type { ExerciseBlock } from '@/math/types'
import { TCF_NIVEAUX, tcfSlotByTypeId, tcfTypeByTypeId } from './catalog'
import { tcfCoAudioGroups, tcfCoAudioKind, tcfCoAudioPool, tcfCoAudioSlotCount } from './co-audio-slots'
import { tcfBank, tcfSlotBank } from './loader'
import { tcfExerciseAudios } from './audio-bank'
import { resolveTcfAudioReference } from './audio-replacements'
import { tcfScenarioGroups } from './sources'
import { tpfPlacementExercises } from './tpf-content'
import { tcfCeDefaultQuestionCount } from './ce-questions'
import { TCF_LONG_DEFAULT_QUESTIONS } from './draw-series'
import { grammarListeningGroup, isGrammarListening } from './grammar-listening'
import type { TcfExercise, TcfNiveau } from './types'

type ActivityGroup = {
  id: string
  label: string
  options: Array<{ value: string; label: string; patch: Pick<ExerciseBlock, 'tcfAudioSlots' | 'tcfBankId' | 'tcfQuestionCount'> }>
}

function activityOptions(typeId: string, niveau: TcfNiveau, sameLevel: boolean, placement: boolean, domain?: string): ActivityGroup[] {
  const slot = tcfSlotByTypeId[typeId]
  const kind = placement ? null : tcfCoAudioKind(typeId)
  if (kind) {
    const pool = tcfCoAudioPool(kind, niveau, sameLevel)
    const slotCount = tcfCoAudioSlotCount(typeId) ?? 1
    const series = new Map<string, string[]>()
    if (kind === 'court' || kind === 'moyen') {
      for (const { audio, exercise } of pool) {
        const tracks = series.get(exercise.id) ?? []
        tracks.push(audio)
        series.set(exercise.id, tracks)
      }
    }
    const groups: ActivityGroup[] = tcfCoAudioGroups(pool).map(({ id, label, items }) => ({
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
    if (kind === 'long') {
      const grammarGroups = new Map<string, ActivityGroup>()
      for (const exercise of tcfBank(niveau, 'CO', 'complet', domain).filter(isGrammarListening)) {
        const label = grammarListeningGroup(exercise)
        const group = grammarGroups.get(label) ?? { id: label, label, options: [] }
        group.options.push({
          value: exercise.id,
          label: exercise.scene || exercise.id,
          patch: { tcfBankId: exercise.id, tcfQuestionCount: exercise.questions.length },
        })
        grammarGroups.set(label, group)
      }
      groups.push(...grammarGroups.values())
    }
    return groups
  }

  const legacy = tcfTypeByTypeId[typeId]
  let pool = placement ? tpfPlacementExercises(typeId)
    : slot ? tcfSlotBank(niveau, slot, domain)
    : legacy ? tcfBank(niveau, legacy.competence, legacy.typeExercice, domain) : []
  if (!pool.length && slot && !sameLevel && !placement) pool = tcfSlotBank(TCF_NIVEAUX.map(({ id }) => id), slot, domain)
  return tcfScenarioGroups(pool).map(({ id, label, items }) => ({
    id, label, options: items.map(({ exercise, label: optionLabel }) => ({
      value: exercise.id, label: optionLabel, patch: {
        tcfBankId: exercise.id,
        ...(exercise.competence === 'CE' ? { tcfQuestionCount: exercise.questions.length } : {}),
      },
    })),
  }))
}

export function TcfActivityPicker({ typeId, niveau, sameLevel, placement, bankId, firstAudio, exercise,
  normalSettings, hideQuestionCount, domain, onChange }: {
  typeId: string
  niveau: TcfNiveau
  sameLevel: boolean
  placement: boolean
  bankId?: string
  firstAudio?: string
  exercise?: TcfExercise
  normalSettings?: { questionCount?: number; scenario?: string; filterThemes: boolean; onQuestionCount: (count: number) => void }
  hideQuestionCount?: boolean
  domain?: string
  onChange: (patch: Partial<ExerciseBlock>) => void
}) {
  const groups = useMemo(() => activityOptions(typeId, niveau, sameLevel, placement, domain), [typeId, niveau, sameLevel, placement, domain])
  const theme = normalSettings?.filterThemes ? groups.find(({ id }) => id === normalSettings.scenario) : undefined
  const visibleGroups = theme ? [theme] : groups
  const options = visibleGroups.flatMap(({ options }) => options)
  const competence = (tcfSlotByTypeId[typeId] ?? tcfTypeByTypeId[typeId])?.competence
  if (!options.length || !competence) return null
  const audioCount = placement ? null : tcfCoAudioSlotCount(typeId)
  const multipleTracks = (audioCount ?? 0) > 1
  const label = multipleTracks ? 'Premier audio de la série'
    : domain === 'tcf-csc' && competence === 'PO' ? 'Scénario' : supportBankLabels[competence]
  const audio = exercise?.competence === 'CO' ? tcfExerciseAudios(exercise)[0] : undefined
  const selected = options.find((option) => option.value === (exercise?.id ?? bankId))
    ?? options.find((option) => option.value === resolveTcfAudioReference(audio ?? firstAudio))
  const defaultCount = competence === 'CE' ? tcfCeDefaultQuestionCount(domain) : TCF_LONG_DEFAULT_QUESTIONS
  const questionCount = exercise?.questions.length || normalSettings?.questionCount || defaultCount
  const maxCount = selected?.patch.tcfQuestionCount ?? Math.max(...options.map(({ patch }) => patch.tcfQuestionCount ?? 0))
  function draw(scenario = theme?.id) {
    onChange({ tcfAudioPickMode: 'aleatoire', tcfScenario: scenario || undefined, contentSeed: randomSeed() })
  }

  return <>
    {normalSettings?.filterThemes && groups.length > 1 && <label className="select-shell">
      <span>Thème de la banque</span>
      <select className="pill-input" value={theme?.id ?? ''} onChange={(event) => draw(event.currentTarget.value)}>
        <option value="">Tous les thèmes</option>
        {groups.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
      </select>
    </label>}
    <SupportBankSelect label={label} value={selected?.value ?? ''} groups={visibleGroups} onChange={(value) => {
      if (value === 'random') draw()
      const activity = options.find((option) => option.value === value)
      if (activity) onChange({ tcfAudioPickMode: 'libre', tcfScenario: theme?.id, ...activity.patch,
        ...(competence === 'CE' && (domain === 'tcf-cfr' || domain === 'tcf-csc')
          ? { tcfQuestionCount: normalSettings?.questionCount } : {}),
      })
    }}>
      {!selected && <option value="" disabled>Choisir dans la banque</option>}
      {normalSettings && <option value="random">Tirer {multipleTracks ? 'une série' : 'un support'} au hasard</option>}
    </SupportBankSelect>
    {normalSettings && !placement && !hideQuestionCount && maxCount > 1 && <div className="select-shell tcf-support-count" data-control-help>
      <div className="help-field-heading"><span>Nombre de questions</span>
        <FieldHelp label="le nombre de questions">Choisis combien de questions du support apparaissent sur la fiche.</FieldHelp>
      </div>
      <input className="pill-input" type="number" aria-label="Nombre de questions" min={1} max={maxCount}
        value={Math.min(questionCount, maxCount)} onChange={(event) => {
          const value = event.currentTarget.valueAsNumber
          if (Number.isFinite(value)) normalSettings.onQuestionCount(Math.max(1, Math.min(maxCount, Math.round(value))))
        }} />
    </div>}
  </>
}
