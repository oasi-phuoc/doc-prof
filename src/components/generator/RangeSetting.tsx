import { useId } from 'react'

export function RangeSetting({ label, min, max, value, unit = 'px', onChange, onReset }: {
  label: string
  min: number
  max: number
  value: number
  unit?: 'px' | '%' | 'mm'
  onChange: (value: number) => void
  onReset?: () => void
}) {
  const id = useId()
  const position = Math.min(max, Math.max(min, Math.round(value)))
  return (
    <>
      <label className="settings-font-label" htmlFor={id}>
        <span>{label}</span>
        <output htmlFor={id} aria-hidden="true">{Math.round(value)} {unit}</output>
      </label>
      <input id={id} type="range" min={min} max={max} step={1} value={position}
        aria-valuetext={`${position} ${unit}`} onChange={(event) => onChange(event.currentTarget.valueAsNumber)} />
      <div className="font-size-range-labels">
        <span aria-hidden="true">{min} {unit}</span>
        {onReset && <button type="button" className="button small secondary"
          aria-label={`Rétablir la valeur par défaut · ${label}`} onClick={onReset}>Par défaut</button>}
        <span aria-hidden="true">{max} {unit}</span>
      </div>
    </>
  )
}
