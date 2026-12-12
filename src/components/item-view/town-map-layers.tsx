import { townMapLayerLabels, type TownMapLayer } from '@/math/town-map'
import { townMapContours, townReliefExample, townReliefPointIds, type TownMapRelief } from '@/math/town-map-relief'
import { townMapSize, type TownMapPoint, type TownMapScene } from '@/math/town-map-scenes'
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

export function TownMapLayers({ scene, layers }: { scene: TownMapScene; layers: readonly TownMapLayer[] }) {
  return <div className="town-map-traces" aria-hidden="true">
    {layers.includes('relief') && <div className="town-map-layer is-relief"><Relief relief={scene.relief} /></div>}
    {layers.includes('foret') && <div className="town-map-layer is-foret"><MapTrace points={scene.forest} closed /></div>}
    {layers.includes('eau') && <div className="town-map-layer is-eau"><MapTrace points={scene.stream} /></div>}
    {layers.includes('routes') && <div className="town-map-layer is-routes"><MapTrace points={scene.road} /></div>}
    {layers.includes('chemins') && <div className="town-map-layer is-chemins"><MapTrace points={scene.trail} /></div>}
  </div>
}

export function TownMapLegend({ layers }: { layers: readonly TownMapLayer[] }) {
  return <ul className="town-map-legend" aria-label="Légende des calques">
    {layers.map(layer => <li key={layer}><span aria-hidden="true" className={`town-map-swatch is-${layer}`} />
      {layer === 'relief' ? 'Courbes de niveau · altitudes fictives' : townMapLayerLabels[layer]}</li>)}
  </ul>
}
