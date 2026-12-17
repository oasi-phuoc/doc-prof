import type { ExerciseBlock } from '@/math/types'
import { logistiqueHasFalc, logistiqueHasTheoryOption } from '@/logistique/generate'
import { SelectBox } from './SelectBox'

type Props = {
  block: ExerciseBlock
  update: (patch: Partial<ExerciseBlock>) => void
}

export function LogistiqueTheoryFields({ block, update }: Props) {
  const { exerciseType, logistiqueBankRevision: revision, logistiqueTheoryView: view = 'complet' } = block
  const falc = view === 'falc' || view === 'falc-stockage'
  const storage = view === 'option-stockage' || view === 'falc-stockage'
  const hasFalc = logistiqueHasFalc(exerciseType, revision)
  const storageView = falc ? 'falc-stockage' : 'option-stockage'
  const hasStorage = logistiqueHasTheoryOption(exerciseType, storageView, revision)
  const normalView = storage ? 'option-stockage' : 'complet'
  const falcView = storage && logistiqueHasTheoryOption(exerciseType, 'falc-stockage', revision) ? 'falc-stockage' : 'falc'
  // Les modules communs ont un seul cours FALC qui inclut déjà la distribution.
  const hasDistribution = !falc && logistiqueHasTheoryOption(exerciseType, 'option-distribution', revision)

  function change(next: 'complet' | 'falc' | 'option-stockage' | 'falc-stockage' | 'option-distribution') {
    if (next === view) return
    if ((block.libreItems?.length || block.a5RightLibre?.items.length) &&
      !window.confirm('Changer de version et remplacer le contenu personnalisé de cette activité ?')) return
    update({
      logistiqueTheoryView: next,
      columns: 1,
      libreItems: undefined,
      a5RightLibre: undefined,
      libreInstruction: undefined,
      tcfPageBreakAfter: undefined,
    })
  }

  return <>
    {hasFalc && <div className="mode-toggle-block">
      <b>Version de la théorie</b>
      <div className="mode-toggle" role="group" aria-label="Version de la théorie">
        <button type="button" className={!falc ? 'active' : ''} aria-pressed={!falc}
          onClick={() => { if (falc) change(normalView) }}>Normal</button>
        <button type="button" className={falc ? 'active' : ''} aria-pressed={falc}
          onClick={() => { if (!falc) change(falcView) }}>FALC</button>
      </div>
    </div>}
    {(hasStorage || hasDistribution) && <SelectBox label="Complément du cours"
      value={storage ? 'stockage' : view === 'option-distribution' ? 'distribution' : 'aucun'}
      onChange={value => change(value === 'stockage' ? storageView : value === 'distribution'
        ? 'option-distribution' : falc ? 'falc' : 'complet')}>
      <option value="aucun">Aucun</option>
      {hasStorage && <option value="stockage">Option Stockage</option>}
      {hasDistribution && <option value="distribution">Option Distribution</option>}
    </SelectBox>}
  </>
}
