import type { ExerciseBlock } from '@/math/types'
import { workshopFormats, workshopLimits, type WorkshopField, type WorkshopFormat, type WorkshopOptions } from '@/logistique/atelier'
import { workshopDefaults } from '@/logistique/atelier-content'
import type { LogistiqueType } from '@/logistique/catalog'
import { SelectBox } from './SelectBox'

type Props = {
  type: LogistiqueType
  block: ExerciseBlock
  update: (patch: Partial<ExerciseBlock>) => void
}

export function WorkshopSettings({ type, block, update }: Props) {
  const options = block.logistiqueWorkshop ?? {}
  const format = options.format ?? 'fiche'
  const guided = options.guided ?? type.diploma === 'AFP'
  const apply = (patch: WorkshopOptions) => update({ logistiqueWorkshop: { ...options, ...patch } })
  return <div className="atelier-options">
    <SelectBox label="Support de l’atelier" value={format} onChange={value => apply({ format: value as WorkshopFormat })}>
      {Object.entries(workshopFormats).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
    </SelectBox>
    {format === 'fiche' && <small>Au recto, un exemple illustré. Au verso, un texte à trous et un mini-cas.</small>}
    {format === 'grille' && <small>Six mots à retrouver dans le thème « {workshopDefaults(type.module)?.grid.name} ».</small>}
    {format === 'situation' && <small>Deux documents à comparer, une décision à justifier et un message à transmettre.</small>}
    {(format === 'fiche' || format === 'situation') && <label className="activity-option-check">
      <input type="checkbox" checked={guided} onChange={e => apply({ guided: e.currentTarget.checked })} />
      Guider la réponse avec des débuts de phrases
    </label>}
    {(format === 'fiche' || format === 'texte') && <label className="activity-option-check">
      <input type="checkbox" checked={options.wordBank ?? type.diploma === 'AFP'}
        onChange={e => apply({ wordBank: e.currentTarget.checked })} />
      Afficher la liste de mots mélangés
    </label>}
  </div>
}

export function WorkshopEditor({ type, block, update }: Props) {
  const data = workshopDefaults(type.module)
  if (!data) return null
  const { fields, grid } = data
  const options = block.logistiqueWorkshop ?? {}
  const format = options.format ?? 'fiche'
  const edits = options.edits ?? {}
  function edit(key: WorkshopField, value: string) {
    const next = { ...edits }
    if (value === fields[key]) delete next[key]
    else next[key] = value
    update({ logistiqueWorkshop: { ...options, edits: next } })
  }
  function field(key: WorkshopField, label: string, rows = 2) {
    return <label key={key} className="libre-field is-line">
      <span>{label}</span>
      <textarea className="libre-line-input is-textarea" data-atelier-input={key} rows={rows}
        maxLength={workshopLimits[key]} value={edits[key] ?? fields[key]}
        onChange={e => edit(key, e.currentTarget.value.replace(/_{3,}/g, ''))}
        onBlur={e => {
          if (!e.currentTarget.value.trim() && !key.startsWith('gap') && key !== 'context') edit(key, fields[key])
        }} />
    </label>
  }
  return <div className="atelier-options">
    <h4>{workshopFormats[format]} · {type.module}</h4>
    {format !== 'grille' && field('title', 'Titre', 1)}
    {format === 'fiche' && <>
      {field('meaning', 'Je comprends')}{field('action', 'Je fais')}
      {field('check', 'Je vérifie · rappel du verso')}{field('trace', 'Je transmets')}
    </>}
    {(format === 'fiche' || format === 'texte') && <>
      <h4>Texte à trous</h4>
      <small>Les deux réponses deviennent des blancs sur la fiche élève.</small>
      {field('gapStart', 'Début de la phrase', 1)}{field('firstWord', 'Première réponse', 1)}
      {field('gapMiddle', 'Texte entre les deux réponses')}{field('secondWord', 'Deuxième réponse', 1)}
      {field('gapEnd', 'Fin de la phrase', 1)}
    </>}
    {(format === 'fiche' || format === 'situation') && <>
      <h4>Mini-cas professionnel</h4>
      {format === 'situation' ? <>
        {field('titleA', 'Titre du document A', 1)}{field('documentA', 'Document A')}
        {field('titleB', 'Titre du document B', 1)}{field('documentB', 'Document B')}
      </> : field('context', 'Contexte sur le verso')}
      {field('prompt', 'Question')}
      <small>La question et le corrigé sont communs aux deux supports. Si vous changez les données, adaptez aussi le corrigé.</small>
      {field('solution', 'Réponse possible · corrigé', 3)}
      {field('message', 'Exemple de message · corrigé', 3)}
    </>}
    {format === 'grille' && <>
      <small>Adaptez les définitions. Les mots restent fixes pour préserver les croisements.</small>
      {grid.entries.map(({ n, d, sol }, i) => field(`clue${i}` as WorkshopField,
        `${n}. ${d ? 'Vertical' : 'Horizontal'} · ${sol}`))}
    </>}
    <button type="button" className="button small secondary" disabled={!Object.keys(edits).length}
      onClick={() => update({ logistiqueWorkshop: { ...options, edits: undefined } })}>
      Rétablir tous les textes de l’atelier
    </button>
  </div>
}
