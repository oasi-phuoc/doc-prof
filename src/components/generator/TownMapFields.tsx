import { townMapPresentationFor, townMapLayerLabels, townMapLayers, type TownMapLayer,
  type TownMapPresentation } from '@/math/town-map'
import { TOWN_MAP_RELIEF } from '@/math/town-map-relief'
import { originalTownMap, townMapScenes } from '@/math/town-map-scenes'
import type { ExerciseBlock } from '@/math/types'
import { clearLibreContentFreeze } from './page-helpers'
import { SelectBox } from './SelectBox'

export function TownMapFields({ block, updatePage }: {
  block: ExerciseBlock
  updatePage: (patch: Partial<ExerciseBlock>) => void
}) {
  const relief = block.numeracyVariant === TOWN_MAP_RELIEF
  const presentation = townMapPresentationFor(block.townMapPresentation, relief)
  const { background, layers, pins = true } = presentation
  const updatePresentation = (patch: Partial<TownMapPresentation>) =>
    updatePage({ townMapPresentation: { ...presentation, ...patch } })
  const toggleLayer = (layer: TownMapLayer) => updatePresentation({
    layers: layers.includes(layer) ? layers.filter(value => value !== layer)
      : townMapLayers.filter(value => value === layer || layers.includes(value)),
  })
  const setBackground = (next: TownMapPresentation['background']) => updatePresentation({
    background: next,
    ...(next === 'traits' && !layers.length && { layers: townMapLayers }),
  })

  return <>
    <SelectBox label="Plan" value={relief && block.townMapScene === originalTownMap.id ? '' : block.townMapScene ?? ''}
      onChange={value => updatePage({ ...clearLibreContentFreeze(), townMapScene: value || undefined })}>
      <option value="">Aléatoire</option>
      {townMapScenes.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
      {!relief && <option value={originalTownMap.id}>Vallée d’origine</option>}
    </SelectBox>
    <div className="mode-toggle-block">
      <span>Fond du plan</span>
      <div className="mode-toggle is-2" role="group" aria-label="Fond du plan">
        <button type="button" className={background === 'photo' ? 'active' : ''} aria-pressed={background === 'photo'}
          onClick={() => setBackground('photo')}>Vue aérienne</button>
        <button type="button" className={background === 'traits' ? 'active' : ''} aria-pressed={background === 'traits'}
          onClick={() => setBackground('traits')}>Plan en traits</button>
      </div>
    </div>
    <fieldset className="town-map-layer-options">
      <legend>Calques du plan</legend>
      {townMapLayers.map(layer => <label key={layer}>
        <input type="checkbox" checked={layers.includes(layer)} disabled={relief && layer === 'relief'}
          onChange={() => toggleLayer(layer)} />
        {townMapLayerLabels[layer]}
      </label>)}
      {!relief && <label><input type="checkbox" checked={pins} onChange={() => updatePresentation({ pins: !pins })} />Pions 3D</label>}
    </fieldset>
  </>
}
