import { WorksheetImage } from '@/components/WorksheetImage'
import { CoordGrid } from '@/components/math/CoordGrid'
import { missingArrowBoard, pictureDirections, positionPictures, type ReperageVisual } from '@/math/reperage-practice'
import type { PreviewMode } from '@/math/types'
import './reperage-practice.css'

export function ReperagePracticeGraphic({ visual, mode }: { visual: ReperageVisual; mode: PreviewMode }) {
  const show = mode === 'answers'
  switch (visual.kind) {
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
