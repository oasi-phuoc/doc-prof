import { townMapLayerLabels, type TownMapLayer } from '@/math/town-map'
import { townMapSize, type TownMapPoint, type TownMapScene } from '@/math/town-map-scenes'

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

function Relief({ scene }: { scene: TownMapScene }) {
  const [x, y, radiusX, radiusY, base, step] = scene.relief
  const labelAngle = x < width / 2 ? 1.15 : Math.PI - 1.15
  return <>{[1, .73, .47].map((scale, index) => {
    const contour = (angle: number): TownMapPoint => {
      const irregularity = 1 + .08 * Math.sin(angle * 3) + .04 * Math.cos(angle * 5)
      return [x + radiusX * scale * irregularity * Math.cos(angle),
        y + radiusY * scale * irregularity * Math.sin(angle)]
    }
    const points = Array.from({ length: 32 }, (_, i) => contour(i * Math.PI / 16))
    return <span key={scale}>
      <MapTrace points={points} closed />
      <span className="town-map-altitude" style={position(contour(labelAngle))}>{base + index * step} m</span>
    </span>
  })}</>
}

export function TownMapLayers({ scene, layers }: { scene: TownMapScene; layers: readonly TownMapLayer[] }) {
  return <div className="town-map-traces" aria-hidden="true">
    {layers.includes('relief') && <div className="town-map-layer is-relief"><Relief scene={scene} /></div>}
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
