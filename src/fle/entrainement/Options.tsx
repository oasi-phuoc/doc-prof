import { SelectBox } from '@/components/generator/SelectBox'
import type { Options, Word } from '../dossier/parcours'
import { catalogue, presets, type Training } from './catalogue'
import { trainingPlan, objectives } from './plan'

export function TrainingOptions({options, words, update, unit}: {
  options:Options, words:Word[], unit:string, update:(options:Options)=>void
}) {
  const current = options.training!
  const { subject } = current
  const choices = trainingPlan(words,{subject})
  const pages = trainingPlan(words,current)
  const formats = (steps:typeof pages) => new Set(steps.flatMap(s => s.session!.tasks.map(t => t.id)))
  const possible = formats(choices)
  const selected = formats(pages)
  const set = (settings:Partial<Training>) => update({...options,training:{...current,...settings}})
  return <>
    <p className="fd-limit">{subject === 'grammaire' ? objectives.get(unit)?.goal : 'Parcours de vocabulaire'}</p>
    <SelectBox label="Parcours" value={current.ids ? 'custom' : current.preset ?? 'all'}
      onChange={preset => set({preset, ids:undefined})}>
      <option value="all">Toutes les activités compatibles</option>
      {Object.keys(presets[subject]).map(key => <option key={key} value={key}>{key}</option>)}
      {current.ids && <option value="custom">Ma sélection</option>}
    </SelectBox>
    <SelectBox label="Aides" value={current.help ?? 'progressif'} onChange={help => set({help:help as Training['help']})}>
      <option value="guide">Découverte guidée</option>
      <option value="progressif">Retrait progressif</option>
      <option value="autonome">Autonomie</option>
    </SelectBox>
    <details className="ft-select">
      <summary>{selected.size} / {possible.size} exercices · {pages.length} fiche{pages.length > 1 && 's'}</summary>
      {catalogue(subject).map(({name,titles},i) => {
        const visible = titles.filter(t => possible.has(t.id))
        return visible.length > 0 && <details key={name}>
          <summary>{i+1}. {name}</summary>
          {visible.map(({id,title}) => <label key={id}>
            <input type="checkbox" checked={selected.has(id)} disabled={selected.size === 1 && selected.has(id)}
              onChange={e => {
                const ids = new Set(selected)
                if (e.target.checked) ids.add(id)
                else ids.delete(id)
                set({ids:[...ids],preset:undefined})
              }}/>{id}. {title}
          </label>)}
        </details>
      })}
    </details>
  </>
}
