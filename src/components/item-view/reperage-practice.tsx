import { WorksheetImage } from '@/components/WorksheetImage'
import { CoordGrid } from '@/components/math/CoordGrid'
import { missingArrowBoard, pictureDirections, positionPictures, type ReperageVisual } from '@/math/reperage-practice'
import { positionSceneDetails, positionSceneObject, type PositionScene } from '@/math/position-scenes'
import type { PreviewMode } from '@/math/types'
import './reperage-practice.css'

const positionIllustrations = [
  ['gauche', 'À gauche de'], ['droite', 'À droite de'], ['entre', 'Entre'],
  ['devant', 'Devant'], ['derriere', 'Derrière'], ['dans', 'Dans'],
  ['au-dessus', 'Au-dessus de'], ['au-dessous', 'Au-dessous de'], ['sous', 'Sous'], ['sur', 'Sur'],
] as const

export function PositionIllustrations() {
  return <div className="position-theory-illustrations">
    {positionIllustrations.map(([id, label]) => <figure key={id}>
      <WorksheetImage src={`/lib/images/maths/reperage/positions/${id}.webp`} alt={`L’oiseau est ${label.toLowerCase()} ${id === 'entre' ? 'deux cages' : 'la cage'}.`}
        editable={false} applyOverrides={false} />
      <figcaption>{label}</figcaption>
    </figure>)}
  </div>
}

function PositionSceneView({ scene, show }: { scene: PositionScene; show: boolean }) {
  const { src, title, questions } = positionSceneDetails(scene.id)
  return <section className="position-scene-card" data-position-format={scene.format} aria-label={title}>
    <WorksheetImage className="position-scene-image" src={src} alt={title} editable={false} applyOverrides={false} />
    <div className="position-scene-questions">
      {questions.map(([prompt, answer], i) => {
        const name = positionSceneObject(answer).name
        const phrase = (name.startsWith('les ') ? 'Ce sont ' : 'C’est ') + name + '.'
        return <div key={prompt}>
        <p>{prompt}</p>
        {scene.format === 'phrase'
          ? <span className="position-scene-line">{show && phrase}</span>
          : <ul className="position-scene-options">
            {scene.orders[i]?.map(object => {
              const { name, src: choiceSrc } = positionSceneObject(object)
              return <li key={object}>
                {scene.format === 'image' ? <WorksheetImage src={choiceSrc} alt={name} editable={false} applyOverrides={false} /> : <span>{name}</span>}
                <span className="practice-place-check" aria-hidden="true" data-worksheet-checked={show && object === answer || undefined} />
              </li>
            })}
          </ul>}
        </div>
      })}
    </div>
  </section>
}

export function ReperagePracticeGraphic({ visual, mode }: { visual: ReperageVisual; mode: PreviewMode }) {
  const show = mode === 'answers'
  switch (visual.kind) {
    case 'position-scene': return <PositionSceneView scene={visual} show={show} />
    case 'positions':
      return <div className="reperage-visual reperage-position-pictures" role="group" aria-label="Position des objets">
        {[visual.center, ...visual.neighbors].map((name, index) => {
          const picture = positionPictures[name]
          return <WorksheetImage key={`${index}-${name}`} src={picture.src} editable={false} applyOverrides={false}
            alt={`${picture.name}, ${index === 0 ? 'au milieu' : pictureDirections[index - 1]}`} />
        })}
      </div>
    case 'arrows': {
      const { columns, rows } = missingArrowBoard
      const position = ({ x, y }: { x: number; y: number }) => y * columns + x
      const path = visual.cells.map(position)
      return <div className="reperage-visual reperage-missing-arrow">
        <div className="reperage-path-board" role="img"
          aria-label={`Quadrillage. Départ en colonne ${visual.cells[0]!.x + 1}, ligne ${visual.cells[0]!.y + 1}. Arrivée en colonne ${visual.cells.at(-1)!.x + 1}, ligne ${visual.cells.at(-1)!.y + 1}.`}
          style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
          {Array.from({ length: rows * columns }, (_, index) => <span key={index} aria-hidden="true"
            data-path={show && path.includes(index) || undefined}>
            {index === path[0] ? <b className="reperage-start">D</b> : index === path.at(-1) ? <b className="reperage-end">A</b> : null}
          </span>)}
        </div>
        <div className="reperage-path-steps" aria-label="Flèches du trajet">
          <span>Départ</span>
          {visual.steps.map((step, index) => <strong key={index}
            data-missing={index === visual.missing || undefined}>
            {index === visual.missing && !show ? '?' : step}
          </strong>)}
          <span>Arrivée</span>
        </div>
      </div>
    }
    case 'axes': {
      const scene = show ? visual.scene : { ...visual.scene, paths: visual.scene.paths?.filter(path => path.reveal !== 'answer') }
      return <div className="reperage-visual reperage-practice-axes"><CoordGrid scene={scene} /></div>
    }
  }
}
