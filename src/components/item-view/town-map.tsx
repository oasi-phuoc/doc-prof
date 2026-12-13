import { renderActivityPrompt } from '@/components/sheet-copy'
import type { CSSProperties } from 'react'
import { mapCellCode } from '@/math/spatial-practice'
import { isTownMapReliefQuestion, townMapPresentationFor, townMapTask, townPlan, type TownMapPractice } from '@/math/town-map'
import { townMapGrid, townMapImageDirectory } from '@/math/town-map-scenes'
import type { PreviewMode, SpatialPoint } from '@/math/types'
import { TownMapLayers, TownMapLegend, TownMapReliefPoints } from './town-map-layers'

const { columns, rows } = townMapGrid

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
  const plan = townPlan(practice.sceneId)
  const relief = practice.questions.some(isTownMapReliefQuestion)
  const { background, layers, pins = true } = townMapPresentationFor(practice.presentation, relief)
  const tasks = practice.questions.map(question => townMapTask(question, plan, practice.reliefOrder))
  const route = tasks.find(task => task.path)?.path
  const draw = Boolean(route)
  const orientation = practice.questions.some(question => question.kind === 'direction')
  return <div className="town-map-exercise">
    <figure className="town-map-figure">
      <figcaption><strong>{plan.label}</strong><span aria-label="Le nord est en haut">↑ Nord</span></figcaption>
      <div className="town-map-sheet" data-relief={relief || undefined} style={{ '--town-cols': columns, '--town-rows': rows } as CSSProperties}>
        {!relief && <>
          <div className="town-map-columns" aria-hidden="true">
            {Array.from({ length: columns }, (_, x) => <span key={x}>{String.fromCharCode(65 + x)}</span>)}
          </div>
          <div className="town-map-rows" aria-hidden="true">
            {Array.from({ length: rows }, (_, y) => <span key={y}>{y + 1}</span>)}
          </div>
        </>}
        <div className="town-map-board" data-background={background}>
          {background === 'photo' && <img className="town-map-photo"
            src={`${townMapImageDirectory}${plan.id === 'plan' ? 'plan.webp' : `plans/${plan.id}.webp`}`} alt={plan.description} />}
          {layers.length > 0 && <TownMapLayers scene={plan} layers={layers} />}
          {relief ? <TownMapReliefPoints relief={plan.relief} order={practice.reliefOrder} /> : <>
            <div className="town-map-cells" aria-hidden="true">
              {Array.from({ length: columns * rows }, (_, i) => {
                const cell = { x: i % columns, y: Math.floor(i / columns) }
                return <span key={i} className={draw && plan.water.has(mapCellCode(cell)) ? 'is-water' : undefined} />
              })}
            </div>
            {show && route && <Route path={route} />}
            <div className="town-map-places">
              {plan.places.map(place => <div className="town-map-pin" key={place.id}
                style={{ gridColumn: place.x + 1, gridRow: place.y + 1 }}>
                {pins ? <img src={`${townMapImageDirectory}${place.image}.webp`} alt="" />
                  : <i className="town-map-dot" aria-hidden="true" />}
                <span aria-label={`${place.name}, case ${mapCellCode(place)}`}>{place.name}</span>
              </div>)}
            </div>
          </>}
        </div>
      </div>
      {layers.length > 0 && <TownMapLegend layers={layers} />}
    </figure>
    {draw && <p className="town-map-key"><span className="is-water" aria-hidden="true" />
      Avancez d’une case à la fois, par les côtés. Traversez le cours d’eau par un pont. Évitez les cases hachurées.
    </p>}
    {orientation && <p className="town-map-note">Utilisez les points cardinaux. Si le lieu est en diagonale, combinez deux directions, comme nord-est.</p>}
    {relief && <p className="town-map-note"><strong>Suivez</strong> la courbe qui passe par chaque point pour <strong>lire</strong> son altitude en mètres.</p>}
    <ol className="town-map-questions">
      {tasks.map(({ prompt, answer, path }, index) => <li key={index} data-draw={Boolean(path) || undefined}>
        <span>{renderActivityPrompt(prompt)}</span>
        <span className={`answer-line-field${show ? ' filled' : ''}`}>{show ? answer : '\u00a0'}</span>
      </li>)}
    </ol>
  </div>
}
