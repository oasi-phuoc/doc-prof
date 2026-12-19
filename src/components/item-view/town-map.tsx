import { MapPrompt } from './map-prompt'
import { CoordinateResponse } from '@/components/math/CoordinateResponse'
import type { CSSProperties } from 'react'
import { mapCellCode } from '@/math/spatial-practice'
import { isTownMapReliefQuestion, townCardinals, townMapPresentationFor, townMapTask, townPlan, type TownMapPractice } from '@/math/town-map'
import { townMapGrid, townMapImageDirectory, townMapSize } from '@/math/town-map-scenes'
import type { PreviewMode, SpatialPoint } from '@/math/types'
import { TownMapLayers, TownMapLegend } from './town-map-layers'

const { columns, rows } = townMapGrid
const directions = Object.entries(townCardinals) as [keyof typeof townCardinals, string][]

function Route({ path, number }: { path: SpatialPoint[]; number?: number }) {
  return <div className="town-map-route" aria-hidden="true">
    {number !== undefined && <b className="town-map-route-index" style={{
      left: `${(path[0]!.x + .25) * 100 / columns}%`, top: `${(path[0]!.y + .17) * 100 / rows}%`,
    }}>{number}</b>}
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
  const plan = townPlan(practice.sceneId)
  const { background, layers, pins } = townMapPresentationFor(practice.presentation)
  const questions = practice.questions.filter(question => !isTownMapReliefQuestion(question))
  const tasks = questions.map(question => townMapTask(question, plan))
  const routes = tasks.flatMap((task, index) => task.path ? [{ path: task.path, number: index + 1 }] : [])
  return <div className="town-map-exercise">
    <figure className="town-map-figure" data-background={background} aria-label={plan.label}>
      <figcaption><span aria-label="Le nord est en haut">↑ Nord</span></figcaption>
      <div className="town-map-sheet" style={{ '--town-cols': columns, '--town-rows': rows } as CSSProperties}>
        <div className="town-map-columns" aria-hidden="true">
          {Array.from({ length: columns }, (_, x) => <span key={x}>{String.fromCharCode(65 + x)}</span>)}
        </div>
        <div className="town-map-rows" aria-hidden="true">
          {Array.from({ length: rows }, (_, y) => <span key={y}>{y + 1}</span>)}
        </div>
        <div className="town-map-board" data-background={background}>
          <TownMapLayers scene={plan} layers={layers} colored={background === 'color'} />
          <div className="town-map-cells" aria-hidden="true">
            {Array.from({ length: columns * rows }, (_, i) => {
              const cell = { x: i % columns, y: Math.floor(i / columns) }
              return <span key={i} className={routes.length > 0 && plan.water.has(mapCellCode(cell)) ? 'is-water' : undefined} />
            })}
          </div>
          {show && routes.map(({ path, number }) => <Route key={number} path={path} number={routes.length > 1 ? number : undefined} />)}
          <div className="town-map-places">
            {plan.places.map(place => {
              const bridgeIndex = plan.bridgePlaces.indexOf(place)
              const bridge = bridgeIndex >= 0 ? plan.bridges[bridgeIndex] : undefined
              const left = bridge ? bridge[0] * 100 / townMapSize.width : (place.x + .5) * 100 / columns
              const top = bridge ? bridge[1] * 100 / townMapSize.height : (place.y + .5) * 100 / rows
              return <div className="town-map-pin" key={place.id} style={{ left: `${left}%`, top: `${top}%` }}>
                {pins ? <img src={`${townMapImageDirectory}${place.image}.webp`} alt="" />
                  : <i className="town-map-dot" aria-hidden="true" />}
                <span aria-label={`${place.name}, case ${mapCellCode(place)}`}>{place.name}</span>
              </div>
            })}
          </div>
        </div>
      </div>
      {layers.length > 0 && <TownMapLegend layers={layers} />}
    </figure>
    {routes.length > 0 && <p className="town-map-key"><span className="is-water" aria-hidden="true" />
      Avancez d’une case à la fois par les côtés. Passez par un pont pour franchir l’eau et évitez les cases hachurées.
    </p>}
    <ol className="town-map-questions">
      {tasks.map(({ prompt, answer, coordinate, directions: expected }, index) => <li key={index} data-edit-question={index}>
        <span className="map-question-number">{index + 1}.</span>
        <div className={expected ? 'has-directions' : coordinate ? 'has-coordinate' : undefined}>
          <MapPrompt text={prompt} />
          {expected ? <ul className="town-map-directions" aria-label="Points cardinaux">
            {directions.map(([direction, letter]) => <li key={direction} data-correct={show && expected.includes(direction) || undefined}>
              {letter}
            </li>)}
          </ul> : coordinate ? <CoordinateResponse value={show ? coordinate : undefined} />
            : <span className={`answer-line-field${show ? ' filled' : ''}`}>{show ? answer : ' '}</span>}
        </div>
      </li>)}
    </ol>
  </div>
}
