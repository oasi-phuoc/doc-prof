import { useState } from 'react'
import { RangeSetting } from './RangeSetting'
import type { WorksheetMargins } from '@/math/types'
import { SHEET_MARGIN_MM_MAX, SHEET_MARGIN_MM_MIN } from '@/math/activity-spacing'

const marginLabels = { top: 'En haut', right: 'À droite', bottom: 'En bas', left: 'À gauche' } as const
const sides = Object.keys(marginLabels) as (keyof WorksheetMargins)[]

export function WorksheetMarginsFields({ values, defaults, gap, defaultGap, showGap, onMargins, onGap }: {
  values: WorksheetMargins | undefined
  defaults: Required<WorksheetMargins>
  gap: number | undefined
  defaultGap: number
  showGap: boolean
  onMargins: (patch: WorksheetMargins, all: boolean) => void
  onGap: (value: number | undefined, all: boolean) => void
}) {
  const [all, setAll] = useState(false)
  return <details className="phrase-settings">
    <summary>Marges et espace entre les exercices</summary>
    <label className="select-shell">
      <span>Appliquer les réglages à</span>
      <select className="pill-input" value={all ? 'all' : 'page'}
        onChange={event => setAll(event.currentTarget.value === 'all')}>
        <option value="page">Cette page</option>
        <option value="all">Toutes les pages de la fiche</option>
      </select>
    </label>
    {sides.map(side => <div key={side} className="settings-section">
      <RangeSetting label={marginLabels[side]} min={SHEET_MARGIN_MM_MIN} max={SHEET_MARGIN_MM_MAX} unit="mm"
        value={values?.[side] ?? defaults[side]} onChange={value => onMargins({ [side]: value }, all)}
        onReset={values?.[side] == null ? undefined : () => onMargins({ [side]: undefined }, all)} />
    </div>)}
    {showGap && <div className="settings-section">
      <RangeSetting label="Entre les exercices" min={0} max={80} value={gap ?? defaultGap}
        onChange={value => onGap(value, all)} onReset={gap == null ? undefined : () => onGap(undefined, all)} />
    </div>}
  </details>
}
