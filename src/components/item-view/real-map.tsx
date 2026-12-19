import { useId } from 'react'
import { MapPrompt } from './map-prompt'
import { RasterDiagram } from '@/components/math/RasterDiagram'
import { CoordinateResponse } from '@/components/math/CoordinateResponse'
import { DEFAULT_REAL_MAP_ID, GENEVA_MAP_ID, mapBackgroundLabels, REAL_MAP_COLUMNS, type MapPoint } from '@/math/real-map-catalog'
import { realMapPractice, type RealMapItem } from '@/math/real-map-practice'
import type { PreviewMode } from '@/math/types'
import sionSimplifiedMap from '@/math/media/spatial/sion-plan-simplifie.png'

const mapImages = import.meta.glob<string>('../../math/media/spatial/{swiss,world,imaginary}/*-simplified.png', {
  eager: true, import: 'default', query: '?url',
})
const capitalCityImages = import.meta.glob<string>('../../math/media/spatial/capital-cities/*-simplified.webp', {
  eager: true, import: 'default', query: '?url',
})

type MapPalette = Record<number, readonly [number, number, number]>
const building = [229, 191, 167] as const
const water = [188, 221, 241] as const
const palettes = {
  sion: { 102: [126, 85, 67], 156: [174, 128, 104], 165: [208, 156, 127], 192: building },
  geneva: { 36: [171, 113, 84] },
  swiss: { 186: water, 192: building },
  imaginary: { 122: [140, 96, 76], 139: [154, 184, 141], 153: [209, 156, 123], 166: [183, 140, 116],
    182: [219, 234, 207], 196: building, 226: water },
  world: { 224: [238, 235, 218], 255: water },
  'capital-cities': { 113: [151, 121, 98], 185: water, 224: [235, 216, 197], 250: [245, 245, 232] },
} satisfies Record<string, MapPalette>

function mapPaletteValues(palette: MapPalette) {
  return [0, 1, 2].map(channel => Array.from({ length: 256 }, (_, value) =>
    ((palette[value]?.[channel] ?? value) / 255).toFixed(4)).join(' '))
}

const mapPalettes = Object.fromEntries(Object.entries(palettes).map(([name, palette]) => [name, mapPaletteValues(palette)]))

function labelPositions(points: MapPoint[], width: number, height: number) {
  const labels = [16, 30, 45].map(y => ({ x: width - 14, y, half: 8 }))
  return points.map(({ name, x, y }) => {
    const half = name.length * 3.55
    const candidates = [-10, 20, -26, 36, -42, 52, -58, 68, -74, 84].flatMap(offset =>
      [0, -24, 24, -48, 48].map(shift => ({
        x: Math.max(half + 4, Math.min(width - half - 4, x * width + shift)),
        y: Math.max(13, Math.min(height - 4, y * height + offset)), half,
      })))
    const label = candidates.find(({ x, y }) =>
      !labels.some(label => Math.abs(y - label.y) < 15 && Math.abs(x - label.x) < half + label.half + 4) &&
      !points.some(point => Math.abs(y - 4 - point.y * height) < 8 && Math.abs(x - point.x * width) < half + 4),
    ) ?? candidates[0]!
    labels.push(label)
    return label
  })
}

export function RealMapFigure({ data, mode }: { data: RealMapItem; mode: PreviewMode }) {
  const { plan, posts, routes } = realMapPractice(data)
  const { columns, rows } = plan.grid
  const axes = data.notation === 'coordinates'
  const show = mode === 'answers'
  const geneva = plan.id === GENEVA_MAP_ID
  const historic = plan.id === DEFAULT_REAL_MAP_ID
  const capitalMap = plan.family === 'europe' || plan.family === 'world'
  const capitalCity = plan.family === 'capital-cities'
  const illustrated = plan.family === 'imaginary'
  const imageFolder = capitalMap ? 'world' : plan.family
  const variant = data.background === 'colored' ? 'colored' : 'simplified'
  const label = mapBackgroundLabels(plan.family)[variant]
  const id = useId()
  const palette = variant === 'colored' ? mapPalettes[historic ? 'sion' : geneva ? 'geneva' : imageFolder] : undefined
  const image = historic ? sionSimplifiedMap
    : capitalCity ? capitalCityImages[`../../math/media/spatial/capital-cities/${plan.id}-simplified.webp`]
      : mapImages[`../../math/media/spatial/${imageFolder}/${plan.id}-simplified.png`]
  const w = 432, h = 288, left = 23, top = axes ? 8 : 22, bottom = axes ? 23 : 0, right = axes ? 12 : 0
  const width = w + left + right, height = h + top + bottom
  const xAt = (index: number) => index * w / columns
  const yAt = (index: number) => index * h / rows
  const landmarks = [...plan.places, ...posts.filter(post => post.given || show)]
  const labels = labelPositions(landmarks, w, h)
  return (
    <div className={`math-sion-map is-simplified${palette ? ' is-colored' : ''}`}>
      {palette && <svg aria-hidden="true" width="0" height="0" className="math-sion-palette">
        <defs><filter id={id} colorInterpolationFilters="sRGB">
          <feComponentTransfer>
            <feFuncR type="table" tableValues={palette[0]} />
            <feFuncG type="table" tableValues={palette[1]} />
            <feFuncB type="table" tableValues={palette[2]} />
          </feComponentTransfer>
        </filter></defs>
      </svg>}
      <figure>
        <div className="math-sion-plot">
          {image && <img className="math-sion-background" src={image} alt="" style={{ left: `${100 * left / width}%`, top: `${100 * top / height}%`, width: `${100 * w / width}%`, height: `${100 * h / height}%`, filter: palette ? `url("#${id}")` : undefined }} />}
          <RasterDiagram className="math-sion-overlay" viewBox={`${-left} ${-top} ${width} ${height}`} role="img"
            aria-label={`${label}. ${plan.label}. ${axes ? `Axe horizontal de 0 à ${columns}. Axe vertical de 0 à ${rows}.` : `Colonnes A à ${REAL_MAP_COLUMNS[columns - 1]} et lignes 1 à ${rows}.`} Repères visibles. ${landmarks.map(({ name }) => name).join(', ')}.`}>
            <g className="math-sion-grid">
              {Array.from({ length: columns - 1 }, (_, i) => <path key={`col-${i}`} d={`M${xAt(i + 1)} 0V${h}`} />)}
              {Array.from({ length: rows - 1 }, (_, i) => <path key={`row-${i}`} d={`M0 ${yAt(i + 1)}H${w}`} />)}
            </g>
            <rect className="math-sion-border" x="0" y="0" width={w} height={h} />
            {axes ? <>
              <path className="math-sion-axes" d={`M0 -6V${h}H${w + 8}M-4 -1L0 -6L4 -1M${w + 3} ${h - 4}L${w + 8} ${h}L${w + 3} ${h + 4}`} />
              {Array.from({ length: columns + 1 }, (_, i) => <text key={i} x={xAt(i)} y={h + 17} textAnchor="middle">{i}</text>)}
              {Array.from({ length: rows }, (_, i) => <text key={i} x="-11" y={h - yAt(i + 1) + 4} textAnchor="middle">{i + 1}</text>)}
            </> : <>
              {Array.from({ length: columns }, (_, i) => <text key={i} x={xAt(i + 0.5)} y="-6" textAnchor="middle">{REAL_MAP_COLUMNS[i]}</text>)}
              {Array.from({ length: rows }, (_, i) => <text key={i} x="-11" y={yAt(i + 0.5) + 4} textAnchor="middle">{i + 1}</text>)}
            </>}
            <g className="math-sion-north" aria-hidden="true" transform={`translate(${w - 14} 10)`}>
              <path d="M0 23V0M-4 6L0 0L4 6" /><text y="35" textAnchor="middle">N</text>
            </g>
            {(show || data.cfr) && routes.map(({ from, to, color }, index) => {
              const path = `M${from.x * w} ${from.y * h}L${to.x * w} ${to.y * h}`
              return <g key={index} className="math-map-route">
                <path d={path} stroke="#fff" strokeWidth="4.6" />
                <path d={path} stroke={color.ink} strokeWidth="2.8" strokeDasharray={data.cfr && index === 1 ? "5 4" : undefined} />
              </g>
            })}
            {landmarks.map(({ name, x, y }, i) => {
              if (data.cfr) return <g key={name} transform={`translate(${x * w} ${y * h})`}>
                <circle r="7" fill="white" stroke="#212d40" strokeWidth="1.3" />
                <text textAnchor="middle" y="3.6" fontSize="10.5">{i + 1}</text>
              </g>
              const label = labels[i]!
              return <g key={i} className="math-sion-place">
                <line x1={x * w} y1={y * h} x2={label.x} y2={label.y - 4} />
                <circle cx={x * w} cy={y * h} r={i >= plan.places.length ? 4.2 : 3.6} />
                <text x={label.x} y={label.y} textAnchor="middle">{name}</text>
              </g>
            })}
          </RasterDiagram>
        </div>
        <figcaption>
          <span className="math-sion-legend">
            {capitalCity ? <><span className="math-sion-road-key">Routes principales</span>{palette && <span className="math-sion-water-key">Eau</span>}</>
              : capitalMap ? <><span className="math-sion-border-key">Frontière</span>{palette && <span className="math-sion-water-key">Eau</span>}</>
              : geneva ? <><span className="math-sion-green-key">Espaces verts</span><span className="math-sion-building-key">Bâtiments</span><span className="math-sion-water-key">Eau</span></>
                : <><span className="math-sion-road-key">Route</span><span className="math-sion-path-key">Chemin à pied</span>
                  {palette && <><span className="math-sion-building-key">Bâtiments</span>{illustrated && <span className="math-sion-green-key">Espaces verts</span>}
                    {!historic && <span className="math-sion-water-key">Eau</span>}</>}
                </>}
          </span>
          {capitalCity ? <span>{plan.label} · {plan.country} · Natural Earth, GeoNames, OurAirports</span>
            : capitalMap ? <span>Natural Earth</span>
            : illustrated ? <span>Lieu imaginaire · Dessin original</span>
              : <>
                {historic && <span>Dessin d’après © swisstopo</span>}
                <span>© OpenStreetMap (ODbL) · openstreetmap.org/copyright</span>
              </>}
        </figcaption>
      </figure>
      {data.cfr && <div className="cfr-map-key">
        <ol aria-label="Lieux du plan">
          {plan.places.map(({ name }, i) => <li key={name}><b>{i + 1}</b>{name}</li>)}
        </ol>
        <div className="cfr-map-routes">
          {routes.map(({ from, to, color }, i) => <div key={color.name} style={{ color: color.ink }} data-edit-question={i + 2}>
            <strong>Trajet {i ? 'B' : 'A'}</strong>
            <span>{plan.places.findIndex(place => place === from) + 1} → {plan.places.findIndex(place => place === to) + 1}</span>
          </div>)}
        </div>
      </div>}
      {capitalMap && <ul className="real-map-capitals" aria-label="Capitales et pays">
        {plan.places.map(({ name, country }) => <li key={name}><strong>{name}</strong> · {country}</li>)}
      </ul>}
    </div>
  )
}

export function RealMapQuestions({ data, mode }: { data: RealMapItem; mode: PreviewMode }) {
  const { questions } = realMapPractice(data)
  const show = mode === 'answers'
  return (
    <div className="real-map-questions">
      <ol className="real-map-question-list">
        {questions.map((question, index) => (
          <li key={index} data-edit-question={index}>
            <span className="map-question-number">{index + 1}.</span>
            <p><MapPrompt text={question.prompt} /></p>
            {'hint' in question && question.hint && <small><MapPrompt text={question.hint} /></small>}
            {question.kind === 'text' && <div className={`real-map-answer${show ? ' is-corrected' : ''}`}>
              {question.coordinate ? <CoordinateResponse value={show ? question.coordinate : undefined} />
                : show ? question.answer : <>{!data.cfr && <span>Phrase</span>}<span className="answer-line-field" aria-hidden="true" /></>}
            </div>}
            {question.kind === 'draw' && (show || question.codes) && <div className={`real-map-answer${show ? ' is-corrected' : ''}`}>
              {show ? question.answer : <><span>Cases</span><span className="answer-line-field" aria-hidden="true" /></>}
            </div>}
            {question.kind === 'check' && <ul className="real-map-options">
              {question.choices.map(({ label, correct }) => <li key={label}>
                <span className="real-map-checkbox" role="img" aria-label={show && correct ? 'Case cochée' : 'Case à cocher'}
                  data-worksheet-checked={show && correct || undefined} />
                {label}
              </li>)}
            </ul>}
            {(question.kind === 'place' || question.kind === 'read') && <ul className="real-map-posts">
              {question.posts.map(({ name, column, row }) => <li key={name}>
                {name}{' '}<CoordinateResponse value={question.kind === 'place' || show ? [column, row] : undefined} />
              </li>)}
            </ul>}
          </li>
        ))}
      </ol>
    </div>
  )
}
