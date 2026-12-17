import { MapLocationSelect } from './MapLocationSelect'
import { ActivityQuestions } from './ActivityQuestions'
import { SelectBox } from './SelectBox'
import { realMapQuestionChoices, type MapQuestion, type RealMapItem } from '@/math/real-map-practice'
import type { ExerciseBlock } from '@/math/types'

const questionTypes: Record<MapQuestion['kind'], string> = {
  text: 'Réponse écrite',
  check: 'Cases à cocher',
  draw: 'Trajet à tracer',
  place: 'Points à placer',
  read: 'Coordonnées à lire',
}

export function RealMapQuestionSettings({ data, update }: {
  data: RealMapItem
  update: (patch: Partial<ExerciseBlock>) => void
}) {
  const { plan, index: target, bank, selected } = realMapQuestionChoices(data)
  const chosenIds = new Set(selected.map(({ id }) => id))
  const plain = (prompt: string) => prompt.replaceAll('**', '')
  const save = (slot: number, id: string, prompt?: string) => update({
    realMapQuestionSelection: {
      planId: plan.id,
      notation: data.notation ?? 'cases',
      target,
      items: selected.map((entry, index) => index === slot ? { id, prompt } : {
        id: entry.id,
        prompt: data.questionSelection?.items.find(choice => choice?.id === entry.id)?.prompt,
      }),
    },
  })
  return <ActivityQuestions items={selected} question={(_, index) => ({ id: index })} as="div" className="real-map-question-settings">
    {({ id, question }, slot) => {
      const choices = bank.filter(entry => entry.id === id || !chosenIds.has(entry.id))
      const kinds = [...new Set(choices.map(choice => choice.question.kind))]
      const sameType = choices.filter(choice => choice.question.kind === question.kind)
      const byPrompt = new Map(sameType.map(entry => [plain(entry.question.prompt), entry]))
      const current = sameType.find(entry => entry.id === id)
      if (current) byPrompt.set(plain(current.question.prompt), current)
      const distinct = [...byPrompt.values()]
      return <div>
        <MapLocationSelect planId={plan.id} update={update} />
        <small>Changer de ville renouvelle toutes les questions du plan.</small>
        {!data.cfr && <><SelectBox label={`Type de la question ${slot + 1}`} value={question.kind} onChange={kind => {
          const next = choices.find(choice => choice.question.kind === kind)
          if (next && kind !== question.kind) save(slot, next.id)
        }}>
          {kinds.map(kind => <option key={kind} value={kind}>{questionTypes[kind]}</option>)}
        </SelectBox>
        <SelectBox label="Banque de la carte" value={id} onChange={value => save(slot, value)}>
          {distinct.map(entry => <option key={entry.id} value={entry.id}>{plain(entry.question.prompt)}</option>)}
        </SelectBox></>}
        <label className="select-shell">
          <span>Énoncé</span>
          <textarea className="pill-input" rows={2} key={id + question.prompt} defaultValue={plain(question.prompt)}
            onBlur={event => {
              const text = event.currentTarget.value.trim()
              if (text !== plain(question.prompt)) save(slot, id, text || undefined)
            }} />
        </label>
        {data.cfr && question.kind === 'text' && <span>Réponse attendue · {question.answer}</span>}
      </div>
    }}
  </ActivityQuestions>
}
