import { countingLineLabel } from '@/math/counting'
import { formatRelative } from '@/math/relative-practice'
import type { MathItem } from '@/math/types'

function Thermometer({ value, limit, response, show }: { value: number; limit: number; response?: boolean; show?: boolean }) {
  const y = (temperature: number) => 14 + (limit - temperature) * 67 / limit
  const level = y(value)
  const distance = Math.abs(value)
  const position = distance === 0 ? 'au repère zéro'
    : `à ${distance} petite${distance > 1 ? 's' : ''} graduation${distance > 1 ? 's' : ''} ${value < 0 ? 'sous' : 'au-dessus de'} zéro`
  const offset = response ? 19 : 0
  const fill = 'var(--math-answer-color, var(--purple))'
  const answer = countingLineLabel(value, true)
  const label = `Thermomètre en degrés Celsius. Le haut de la colonne se trouve ${position}.`
  return (
    <svg className="math-relative-thermometer" viewBox={`0 0 ${156 + offset} 175`} role="img"
      aria-label={response && show ? `${label} Réponse : ${answer} °C.` : label}>
      <g transform={offset ? `translate(${offset})` : undefined}>
        <rect x="31" y="8" width="14" height="150" rx="7" fill="none" stroke="currentColor" />
        <rect x="35" y={level} width="6" height={157 - level} fill={fill} />
        <circle cx="38" cy="158" r="11" fill={fill} stroke="currentColor" />
        {Array.from({ length: 2 * limit + 1 }, (_, index) => {
          const tick = limit - index
          const major = tick % (limit <= 10 ? 2 : limit <= 20 ? 5 : 10) === 0
          return <g key={tick}>
            <line x1="46" x2={major ? 64 : 54} y1={y(tick)} y2={y(tick)} stroke="currentColor" />
            {major && <text x="99" y={y(tick)} dy=".35em" textAnchor="middle" fill="currentColor">{formatRelative(tick)}</text>}
          </g>
        })}
        <path d={`M21 ${level - 4} L31 ${level} L21 ${level + 4} Z`} fill="currentColor" />
        <text x="135" y="20" fill="currentColor">°C</text>
      </g>
      {response && <g className="thermometer-answer-box">
        <rect x="4" y={level - 13} width="26" height="26" rx="2" />
        <path d={`M30 ${level} H${21 + offset}`} />
        {show && <text x="17" y={level} textAnchor="middle" dominantBaseline="central">{answer}</text>}
      </g>}
    </svg>
  )
}

export function RelativeTemperature({ temperatures, show }: { temperatures: NonNullable<MathItem['relativeTemperature']>; show?: boolean }) {
  const { start, end } = temperatures
  const limit = Math.max(10, Math.ceil(Math.max(Math.abs(start), Math.abs(end ?? start)) / 10) * 10)
  if (end == null) return <Thermometer value={start} limit={limit} response show={show} />
  const difference = formatRelative(end - start)
  return <div className="math-temperature-variation">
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
    <dl className="math-temperature-fields">
      <dt>Calcul</dt>
      <dd className="math-temperature-calculation">{show ? `${formatRelative(end)} − ${formatRelative(start)} = ${difference}` : '\u00a0'}</dd>
      <dt>Réponse</dt>
      <dd>{show ? `${difference} °C` : '\u00a0'}</dd>
    </dl>
  </div>
}
