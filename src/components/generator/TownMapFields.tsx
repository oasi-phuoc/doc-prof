import { ActivityQuestions } from './ActivityQuestions'
import { townMapBank, townMapItem, isTownMapReliefQuestion, townMapPresentationFor, townMapLayerLabels, townMapLayers, townMapQuestionCount,
  townMapQuestionLabels, townMapTask, townPlan, TOWN_MAP_MAX_QUESTIONS, type TownMapLayer,
  type TownMapPractice, type TownMapQuestionKind } from '@/math/town-map'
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
    <SelectBox label="Fond du plan" value={presentation.background}
      onChange={value => updatePage({ townMapPresentation: { ...presentation, background: value === 'color' ? 'color' : 'traits' } })}>
      <option value="traits">Noir et blanc</option>
      <option value="color">Couleurs claires</option>
    </SelectBox>
    <label className="select-shell">
      <span>Nombre de questions</span>
      <NumberEntry className="pill-input" min={1} max={TOWN_MAP_MAX_QUESTIONS} value={count}
        onChange={event => updatePage({ townMapQuestionCount: townMapQuestionCount(event.currentTarget.valueAsNumber) })} />
    </label>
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

export function TownMapQuestionSettings({ practice, block, updatePage }: {
  practice: TownMapPractice
  block: ExerciseBlock
  updatePage: (patch: Partial<ExerciseBlock>) => void
}) {
  const plan = townPlan(practice.sceneId)
  const questions = practice.questions.filter(question => !isTownMapReliefQuestion(question))
  const bank = townMapBank()
  const kinds = Object.keys(townMapQuestionLabels) as TownMapQuestionKind[]
  return <ActivityQuestions items={questions} question={(_, index) => ({ id: index })} as="div" className="real-map-question-settings">
    {(question, index) => <div>
      <SelectBox label={`Type de la question ${index + 1}`} value={block.townMapQuestionTypes?.[index] ?? ''}
        onChange={value => {
          const types = [...(block.townMapQuestionTypes ?? [])]
          types[index] = kinds.find(kind => kind === value) ?? null
          updatePage({ townMapQuestionTypes: Array.from(types, kind => kind ?? null) })
        }}>
        <option value="">Type par défaut</option>
        {kinds.map(kind => <option key={kind} value={kind}>{townMapQuestionLabels[kind]}</option>)}
      </SelectBox>
      <SelectBox label="Banque de la carte" value={townMapTask(question, plan).prompt}
        onChange={value => {
          const choice = bank[question.kind].find(entry => townMapTask(entry, plan).prompt === value)
          if (!choice) return
          const next = questions.map((entry, slot) => slot === index ? choice : entry)
          updatePage({ libreItems: [townMapItem(next, practice.sceneId, practice.presentation)] })
        }}>
        {bank[question.kind].map(entry => {
          const prompt = townMapTask(entry, plan).prompt
          return <option key={prompt} value={prompt}>{prompt}</option>
        })}
      </SelectBox>
    </div>}
  </ActivityQuestions>
}
