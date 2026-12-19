import { realMapPlan, selectableRealMapPlans } from '@/math/real-map-catalog'
import type { ExerciseBlock } from '@/math/types'
import { SelectBox } from './SelectBox'

export function MapLocationSelect({ planId, update }: {
  planId?: string
  update: (patch: Partial<ExerciseBlock>) => void
}) {
  const plan = realMapPlan(planId)
  return <SelectBox label="Lieu du plan" value={plan.id} onChange={realMapId => update({
    realMapId, realMapQuestionSelection: undefined, realMapTwin: undefined, libreItems: undefined,
  })}>
    {!selectableRealMapPlans.includes(plan) && <option value={plan.id}>{plan.label} (plan enregistré)</option>}
    {selectableRealMapPlans.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
  </SelectBox>
}
