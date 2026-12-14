import { RasterDiagram } from '@/components/math/RasterDiagram'
import { townMapLayerLabels, type TownMapLayer } from '@/math/town-map'
import { townMapContours, townReliefExample, townReliefPointIds, type TownMapRelief } from '@/math/town-map-relief'
import { townMapSize, townMapCurve, townMapStream, type TownMapPoint, type TownMapScene } from '@/math/town-map-scenes'
import './town-map.css'

const { width, height } = townMapSize

function position([x, y]: TownMapPoint) {
  return { left: `${x / width * 100}%`, top: `${y / height * 100}%` }
}

function MapTrace({ points, closed = false }: { points: readonly TownMapPoint[]; closed?: boolean }) {
  const ends = closed ? [...points.slice(1), points[0]!] : points.slice(1)
  return <>{ends.map(([x, y], index) => {
    const from = points[index]!
    const dx = x - from[0]
    const dy = y - from[1]
    return <span key={index} className="town-map-trace" style={{
      ...position(from), width: `${Math.hypot(dx, dy) / width * 100}%`,
      rotate: `${Math.atan2(dy, dx)}rad`,
    }} />
  })}</>
}

function Relief({ relief }: { relief: TownMapRelief }) {
  return <>{townMapContours(relief).map(({ altitude, points, label }) => <span key={altitude}>
    <MapTrace points={points} closed />
    <span className="town-map-altitude" style={position(label)}>{altitude} m</span>
  </span>)}</>
}

export function TownMapReliefPoints({ relief, order = townReliefPointIds }: {
  relief: TownMapRelief
  order?: ReadonlyArray<typeof townReliefPointIds[number]>
}) {
  return <div className="town-map-relief-points">
    {townMapContours(relief).map(({ marker, placeLabelOnRight }, index) => {
      const point = order[index]!
      return <span key={point} className="town-map-relief-point" data-right={placeLabelOnRight || undefined}
        style={position(marker)}><span>{point}</span></span>
    })}
  </div>
}

export function TownMapReliefExample() {
  return <div className="town-map-board town-map-relief-example" data-background="traits" role="img"
    aria-label="Trois courbes de niveau. A est à 120 m, B est à 150 m et C est à 180 m.">
    <div className="town-map-traces" aria-hidden="true"><div className="town-map-layer is-relief">
      <Relief relief={townReliefExample} />
    </div></div>
    <TownMapReliefPoints relief={townReliefExample} />
  </div>
}

function curvePath(points: readonly TownMapPoint[], stream = false) {
  const [start, ...rest] = points
  if (!start || !rest.length) return ''
  const curves = townMapCurve(points, stream).map(({ to, firstX, firstY, secondX, secondY }) =>
    `C ${firstX} ${firstY} ${secondX} ${secondY} ${to[0]} ${to[1]}`)
  return `M ${start.join(' ')} ${curves.join(' ')}`
}

const valleyPalettes: Record<string, readonly [string, string]> = {
  acores: ['#eef4d9', '#cae2bf'], amazonie: ['#ecf2d9', '#c4dfb6'], australie: ['#f9eddc', '#dae4bd'],
  canada: ['#eceeea', '#c9ddc9'], congo: ['#f0efdc', '#c1ddae'], ecocite: ['#eef3e1', '#c5e2bb'],
  ecosse: ['#f3eee6', '#d2dfc5'], equateur: ['#f0f0d9', '#cbdcb7'], exoplanete: ['#f4eef8', '#ddc9eb'],
  finlande: ['#eff4da', '#c8e2b5'], islande: ['#edf1ef', '#d4e2cc'], italie: ['#f5f0dc', '#d5e2bf'],
  japon: ['#f6eef0', '#d2e5bf'], jordanie: ['#f9eee0', '#dce4bf'], madere: ['#edf2dd', '#c7debb'],
  maroc: ['#faebd9', '#d5e2bb'], mars: ['#fae9df', '#e5cfc4'], namibie: ['#faebd8', '#e0e6c7'],
  nepal: ['#f0f0de', '#c8dcc0'], perou: ['#f5eee1', '#d7e2c4'], polaire: ['#f1f3f6', '#d1dfd9'],
  polynesie: ['#edf5e3', '#bde0bf'], suisse: ['#eef4df', '#cbe2c0'], utah: ['#f9eae0', '#dedfc0'],
  vietnam: ['#f0f5dc', '#c8e1ab'],
}

export function TownMapLayers({ scene, layers, colored }: { scene: TownMapScene; layers: readonly TownMapLayer[]; colored?: boolean }) {
  const stream = curvePath(townMapStream(scene), true)
  const road = curvePath(scene.road)
  const trail = curvePath(scene.trail)
  const forest = curvePath([...scene.forest, scene.forest[0]!])
  const [ground, woods] = valleyPalettes[scene.id] ?? ['#f3f5e7', '#cee2bf']
  return <RasterDiagram className="town-map-vector" viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
    {colored && <rect width={width} height={height} fill={ground} />}
    {layers.includes('foret') && <path d={forest + ' Z'} fill={colored ? woods : '#ebebeb'} stroke="#9b9b9b" strokeWidth=".7" />}
    {layers.includes('eau') && <g strokeLinecap="round" fill="none">
      <path d={stream} stroke={colored ? '#85b6ce' : '#a2a2a2'} strokeWidth="9" />
      <path d={stream} stroke={colored ? '#c1e4f2' : '#dedede'} strokeWidth="7" />
    </g>}
    {layers.includes('routes') && <g strokeLinecap="round" fill="none">
      <path d={road} stroke="#343434" strokeWidth="4.3" />
      <path d={road} stroke="#fff" strokeWidth="2.7" />
    </g>}
    {layers.includes('chemins') && <g strokeLinecap="round" fill="none">
      <path d={trail} stroke="#fff" strokeWidth="3.5" />
      <path d={trail} stroke="#393939" strokeWidth="1.3" strokeDasharray="4 3" />
    </g>}
  </RasterDiagram>
}

export function TownMapLegend({ layers }: { layers: readonly TownMapLayer[] }) {
  return <ul className="town-map-legend" aria-label="Légende des calques">
    {layers.map(layer => <li key={layer}><span aria-hidden="true" className={`town-map-swatch is-${layer}`} />
      {layer === 'relief' ? 'Courbes de niveau · altitudes fictives' : townMapLayerLabels[layer]}</li>)}
  </ul>
}
