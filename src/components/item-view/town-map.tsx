import type { CSSProperties } from 'react'
import { mapCellCode } from '@/math/spatial-practice'
import { isTownWater, townLandmarks, townMapGrid, townMapImageDirectory, townMapTask, type TownMapPractice } from '@/math/town-map'
import type { PreviewMode, SpatialPoint } from '@/math/types'
import './town-map.css'

const { columns, rows } = townMapGrid
const places = new Map(Object.values(townLandmarks).map(place => [mapCellCode(place), place]))

function Route({ path }: { path: SpatialPoint[] }) {
  return <div className="town-map-route" aria-hidden="true">
    {path.slice(1).map((to, index) => {
      const from = path[index]!
      const horizontal = from.y === to.y
      return <span key={index} className={horizontal ? 'is-horizontal' : 'is-vertical'} style={{
        left: `${(Math.min(from.x, to.x) + .5) * 100 / columns}%`,
        top: `${(Math.min(from.y, to.y) + .5) * 100 / rows}%`,
        ...(horizontal ? { width: `${100 / columns}%` } : { height: `${100 / rows}%` }),
      }} />
    })}
  </div>
}

export function TownMapView({ practice, mode }: { practice: TownMapPractice; mode: PreviewMode }) {
  const show = mode === 'answers'
  const tasks = practice.questions.map(townMapTask)
  const route = tasks.find(task => task.path)?.path
  const draw = Boolean(route)
  const orientation = practice.questions.some(question => question.kind === 'direction')
  return <div className="town-map-exercise">
    <figure className="town-map-figure">
      <figcaption><strong>Plan de la vallée</strong><span aria-label="Le nord est en haut">↑ Nord</span></figcaption>
      <div className="town-map-sheet" style={{ '--town-cols': columns, '--town-rows': rows } as CSSProperties}>
        <div className="town-map-columns" aria-hidden="true">
          {Array.from({ length: columns }, (_, x) => <span key={x}>{String.fromCharCode(65 + x)}</span>)}
        </div>
        <div className="town-map-rows" aria-hidden="true">
          {Array.from({ length: rows }, (_, y) => <span key={y}>{y + 1}</span>)}
        </div>
        <div className="town-map-board">
          <img className="town-map-photo" src={`${townMapImageDirectory}plan.webp`} alt="Vue aérienne d’une vallée. Un ruisseau turquoise sépare une ville boisée de prairies et d’un terrain de sport." />
          <div className="town-map-cells" aria-hidden="true">
            {Array.from({ length: columns * rows }, (_, i) => {
              const cell = { x: i % columns, y: Math.floor(i / columns) }
              return <span key={i} className={draw && isTownWater(cell) ? 'is-water' : undefined} />
            })}
          </div>
          {show && route && <Route path={route} />}
          <div className="town-map-places">
            {Array.from(places, ([code, place]) => <div className="town-map-pin" key={code}
              style={{ gridColumn: place.x + 1, gridRow: place.y + 1 }}>
              <img src={`${townMapImageDirectory}${place.image}.webp`} alt="" />
              <span aria-label={`${place.name}, case ${code}`}>{place.name}</span>
            </div>)}
          </div>
        </div>
      </div>
    </figure>
    {draw && <p className="town-map-key"><span className="is-water" aria-hidden="true" />
      Avancez d’une case à la fois, par les côtés. Traversez le ruisseau par un pont. Évitez les cases hachurées.
    </p>}
    {orientation && <p className="town-map-note">Utilisez les points cardinaux. Si le lieu est en diagonale, combinez deux directions, comme nord-est.</p>}
    <ol className="town-map-questions">
      {tasks.map(({ prompt, answer, path }, index) => <li key={index} data-draw={Boolean(path) || undefined}>
        <span>{prompt}</span>
        <span className={`answer-line-field${show ? ' filled' : ''}`}>{show ? answer : '\u00a0'}</span>
      </li>)}
    </ol>
  </div>
}
