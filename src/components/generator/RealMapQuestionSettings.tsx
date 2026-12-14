import { SelectBox } from './SelectBox'
import { realMapQuestionChoices, type RealMapItem } from '@/math/real-map-practice'
import type { ExerciseBlock } from '@/math/types'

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
  return <div className="real-map-question-settings">
    {selected.map(({ id, question }, slot) => {
      const choices = bank.filter(entry => entry.id === id || !chosenIds.has(entry.id))
      const distinct = [...new Map(choices.map(entry => [entry.id === id ? id : plain(entry.question.prompt), entry])).values()]
      return <div key={slot}>
        <SelectBox label={`Question ${slot + 1} · Banque de la carte`} value={id} onChange={value => save(slot, value)}>
          {distinct.map(entry => <option key={entry.id} value={entry.id}>{plain(entry.question.prompt)}</option>)}
        </SelectBox>
        <label className="select-shell">
          <span>Énoncé</span>
          <textarea className="pill-input" rows={2} key={id + question.prompt} defaultValue={plain(question.prompt)}
            onBlur={event => {
              const text = event.currentTarget.value.trim()
              if (text !== plain(question.prompt)) save(slot, id, text || undefined)
            }} />
        </label>
      </div>
    })}
  </div>
}
