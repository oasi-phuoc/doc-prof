import { SelectBox } from './SelectBox'
import { positionSceneDetails, positionSceneIds, positionSceneObject, type PositionScene } from '@/math/position-scenes'
import type { ExerciseBlock } from '@/math/types'

export function PositionSceneSettings({ block, visual, update }: {
  block: ExerciseBlock
  visual: PositionScene | undefined
  update: (patch: Partial<ExerciseBlock>) => void
}) {
  const selection = block.positionSceneSelection
  const scene = selection?.scene ?? visual?.id
  const bank = scene ? positionSceneDetails(scene) : undefined
  const reference = selection?.reference
  const questions = bank?.questions.filter(question => !reference || question.references.includes(reference))
  const questionIds = visual?.id === scene ? visual?.questionIds : undefined
  return <>
    <SelectBox label="Image" value={selection?.scene ?? ''} onChange={value => update({
      libreItems: undefined,
      positionSceneSelection: { scene: positionSceneIds.find(id => id === value) },
    })}>
      <option value="">Image aléatoire</option>
      {positionSceneIds.map(id => <option key={id} value={id}>{positionSceneDetails(id).title}</option>)}
    </SelectBox>
    {bank && scene && <SelectBox label="Objet de référence" value={reference ?? ''} onChange={value => update({
      positionSceneSelection: { scene, reference: bank.objects.find(id => id === value) },
    })}>
      <option value="">Tous les objets</option>
      {bank.objects.filter(id => bank.questions.some(question => question.references.includes(id))).map(id =>
        <option key={id} value={id}>{positionSceneObject(id).name}</option>)}
    </SelectBox>}
    {scene && bank && Array.from({ length: Math.min(block.count, bank.questions.length) }, (_, index) => {
      const current = bank.questions.find(question => question.id === questionIds?.[index])
      const choices = questions?.filter(question => question.id === current?.id || !questionIds?.includes(question.id)) ?? []
      return <SelectBox key={index} label={`Question ${index + 1}`} value={current?.id ?? ''} onChange={id => {
        if (!id) {
          const ids = [...(selection?.questionIds ?? [])]
          ids[index] = undefined
          update({ positionSceneSelection: { ...selection, scene, questionIds: ids } })
          return
        }
        const ids = Array.from({ length: block.count }, (_, position) => position === index
          ? id || undefined : questionIds?.[position])
        update({ positionSceneSelection: { ...selection, scene, questionIds: ids } })
      }}>
        <option value="">Tirage dans la banque</option>
        {current && !choices.includes(current) && <option value={current.id}>{current.prompt}</option>}
        {choices.map(question => <option key={question.id} value={question.id}>{question.prompt}</option>)}
      </SelectBox>
    })}
  </>
}
