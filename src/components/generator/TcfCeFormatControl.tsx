import type { TcfCeFormat } from '@/tcf/types'
import { CE_TEXT_FONTS, type CeTextFontId } from '@/typography/font-families'

export function TcfCeTextFontControl({ value, onChange }: { value?: CeTextFontId; onChange: (font: CeTextFontId | undefined) => void }) {
  return <label className="tcf-field"><span>Police du texte CE</span>
    <select className="pill-input" aria-label="Police du texte CE" value={value ?? ''}
      onChange={event => onChange(event.target.value ? event.target.value as CeTextFontId : undefined)}>
      <option value="">Police de la fiche</option>
      {CE_TEXT_FONTS.map(font => <option key={font.id} value={font.id}>{font.label}</option>)}
    </select>
    <small>Modifie la police du texte à lire. Le titre de l’exercice et les questions gardent la police de la fiche.</small>
  </label>
}

const formats = [
  { id: 'texte', label: 'Texte' },
  { id: 'image', label: 'Image' },
  { id: 'falc', label: 'FALC' },
] as const

export function TcfCeFormatControl({ value, canUseImage, falcLevel, hasMatchingTable, onChange }: {
  value: TcfCeFormat
  canUseImage: boolean
  falcLevel?: 'A1.1' | 'A2.1' | 'B1.1'
  hasMatchingTable?: boolean
  onChange: (format: TcfCeFormat) => void
}) {
  const choices = formats.filter(({ id }) => id === 'texte' || (id === 'image' ? canUseImage : Boolean(falcLevel)))
  return (
    <div className="mode-toggle-block">
      <b>Format du document</b>
      <div className={`mode-toggle${choices.length === 3 ? ' is-3' : ''}`} role="group" aria-label="Format du document de compréhension écrite">
        {choices.map(({ id, label }) => (
          <button key={id} type="button" className={value === id ? 'active' : ''} aria-pressed={value === id} onClick={() => onChange(id)}>
            {label}
          </button>
        ))}
      </div>
      {falcLevel ? <small>Le format FALC propose un texte au niveau {falcLevel} avec les mêmes {hasMatchingTable ? 'associations' : 'questions'}.</small> : null}
      {value === 'image' && !hasMatchingTable ? <small>Les boutons de saut de page permettent de choisir où commencent les questions.</small> : null}
    </div>
  )
}
