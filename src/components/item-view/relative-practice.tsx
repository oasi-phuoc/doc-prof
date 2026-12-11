import { formatRelative } from '@/math/relative-practice'
import type { MathItem } from '@/math/types'

function Thermometer({ value, limit }: { value: number; limit: 10 | 20 }) {
  const y = (temperature: number) => 14 + (limit - temperature) * 67 / limit
  const level = y(value)
  const distance = Math.abs(value)
  const position = distance === 0 ? 'au repère zéro'
    : `à ${distance} petite${distance > 1 ? 's' : ''} graduation${distance > 1 ? 's' : ''} ${value < 0 ? 'sous' : 'au-dessus de'} zéro`
  return (
    <svg className="math-relative-thermometer" viewBox="0 0 156 175" role="img"
      aria-label={`Thermomètre en degrés Celsius. Le haut de la colonne se trouve ${position}.`}>
      <rect x="31" y="8" width="14" height="150" rx="7" fill="none" stroke="currentColor" />
      <rect x="35" y={level} width="6" height={157 - level} fill="#a02137" />
      <circle cx="38" cy="158" r="11" fill="#a02137" stroke="currentColor" />
      {Array.from({ length: 2 * limit + 1 }, (_, index) => {
        const tick = limit - index
        const major = tick % (limit === 20 ? 5 : 2) === 0
        return <g key={tick}>
          <line x1="46" x2={major ? 64 : 54} y1={y(tick)} y2={y(tick)} stroke="currentColor" />
          {major && <text x="99" y={y(tick)} dy=".35em" textAnchor="middle" fill="currentColor">{formatRelative(tick)}</text>}
        </g>
      })}
      <path d={`M21 ${level - 4} L31 ${level} L21 ${level + 4} Z`} fill="currentColor" />
      <text x="135" y="20" fill="currentColor">°C</text>
    </svg>
  )
}

export function RelativeTemperature({ temperatures }: { temperatures: NonNullable<MathItem['relativeTemperature']> }) {
  const { start, end } = temperatures
  const limit = Math.max(Math.abs(start), Math.abs(end ?? start)) <= 10 ? 10 : 20
  if (end == null) return <Thermometer value={start} limit={limit} />
  return (
    <div className="math-relative-temperature-pair">
      <figure>
        <figcaption>Matin</figcaption>
        <Thermometer value={start} limit={limit} />
      </figure>
      <figure>
        <figcaption>Après-midi</figcaption>
        <Thermometer value={end} limit={limit} />
      </figure>
    </div>
  )
}
