import { townMapPresentationFor, townMapLayerLabels, townMapLayers, townMapQuestionCount, townMapQuestionLabels,
  TOWN_MAP_MAX_QUESTIONS, type TownMapLayer, type TownMapQuestionKind } from '@/math/town-map'
import { originalTownMap, townMapScenes } from '@/math/town-map-scenes'
import type { ExerciseBlock } from '@/math/types'
import { NumberEntry } from './NumberEntry'
import { SelectBox } from './SelectBox'

export function TownMapFields({ block, updatePage }: {
  block: ExerciseBlock
  updatePage: (patch: Partial<ExerciseBlock>) => void
}) {
  const presentation = townMapPresentationFor(block.townMapPresentation)
  const { layers, pins } = presentation
  const count = townMapQuestionCount(block.townMapQuestionCount)
  const kinds = Object.keys(townMapQuestionLabels) as TownMapQuestionKind[]
  const toggleLayer = (layer: TownMapLayer) => updatePage({
    townMapPresentation: {
      ...presentation,
      layers: layers.includes(layer) ? layers.filter(value => value !== layer)
        : townMapLayers.filter(value => value === layer || layers.includes(value)),
    },
  })
  return <>
    <SelectBox label="Plan" value={block.townMapScene ?? ''} onChange={value => updatePage({ townMapScene: value || undefined })}>
      <option value="">Aléatoire</option>
      {townMapScenes.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
      <option value={originalTownMap.id}>Vallée d’origine</option>
    </SelectBox>
    <label className="select-shell">
      <span>Nombre de questions</span>
      <NumberEntry className="pill-input" min={1} max={TOWN_MAP_MAX_QUESTIONS} value={count}
        onChange={event => updatePage({ townMapQuestionCount: townMapQuestionCount(event.currentTarget.valueAsNumber) })} />
    </label>
    {Array.from({ length: count }, (_, index) => <SelectBox key={index} label={`Type de la question ${index + 1}`}
      value={block.townMapQuestionTypes?.[index] ?? ''} onChange={value => updatePage({
        townMapQuestionTypes: Array.from({ length: Math.max(count, block.townMapQuestionTypes?.length ?? 0) }, (_, position) =>
          position === index ? kinds.find(kind => kind === value) ?? null : block.townMapQuestionTypes?.[position] ?? null),
      })}>
      <option value="">Mélange automatique</option>
      {kinds.map(kind => <option key={kind} value={kind}>{townMapQuestionLabels[kind]}</option>)}
    </SelectBox>)}
    <fieldset className="town-map-layer-options">
      <legend>Calques du plan</legend>
      {townMapLayers.map(layer => <label key={layer}>
        <input type="checkbox" checked={layers.includes(layer)} onChange={() => toggleLayer(layer)} />
        {townMapLayerLabels[layer]}
      </label>)}
      <label><input type="checkbox" checked={pins} onChange={() => updatePage({
        townMapPresentation: { ...presentation, pins: !pins },
      })} />Pions en noir et blanc</label>
    </fieldset>
  </>
}
