import { WorksheetImage } from '@/components/WorksheetImage'
import { CoordGrid } from '@/components/math/CoordGrid'
import { missingArrowBoard, pictureDirections, positionPictures, type ReperageVisual } from '@/math/reperage-practice'
import { positionSceneDetails, positionSceneObject, positionSceneQuestions, type PositionScene } from '@/math/position-scenes'
import type { PreviewMode } from '@/math/types'
import './reperage-practice.css'

const positionIllustrations = [
  ['gauche', 'À gauche de', 'L’oiseau est du côté gauche de la cage.'],
  ['droite', 'À droite de', 'L’oiseau est du côté droit de la cage.'],
  ['entre', 'Entre', 'L’oiseau se trouve au milieu de deux cages.'],
  ['devant', 'Devant', 'L’oiseau est plus près de moi que la cage.'],
  ['derriere', 'Derrière', 'La cage cache une partie de l’oiseau.'],
  ['dans', 'Dans', 'L’oiseau est à l’intérieur de la cage.'],
  ['au-dessus', 'Au-dessus de', 'L’oiseau vole plus haut que la cage.'],
  ['au-dessous', 'Au-dessous de', 'L’oiseau vole plus bas que la cage.'],
  ['sous', 'Sous', 'L’oiseau est juste en dessous du fond de la cage.'],
  ['sur', 'Sur', 'L’oiseau est posé sur la cage. Ses pattes la touchent.'],
] as const

export function PositionTheoryTable({ showImages }: { showImages: boolean }) {
  return <table className="theory-table position-theory-table">
    <thead><tr>{showImages && <th scope="col">Image</th>}<th scope="col">Mots</th><th scope="col">Explication</th></tr></thead>
    <tbody>{positionIllustrations.map(([id, label, explanation]) => <tr key={id}>
      {showImages && <td><WorksheetImage src={`/lib/images/maths/reperage/positions/${id}.webp`}
        alt={explanation} editable={false} applyOverrides={false} /></td>}
      <th scope="row">{label}</th>
      <td>{explanation}</td>
    </tr>)}</tbody>
  </table>
}

function PositionSceneView({ scene, show }: { scene: PositionScene; show: boolean }) {
  const { src, title } = positionSceneDetails(scene.id)
  const questions = positionSceneQuestions(scene)
  return <section className="position-scene-card" data-position-format={scene.format} data-many-questions={questions.length > 6 || undefined} aria-label={title}>
    <WorksheetImage className="position-scene-image" src={src} alt={title} editable={false} applyOverrides={false} />
    <div className="position-scene-questions">
      {questions.map(({ prompt, answer }, i) => {
        const name = positionSceneObject(answer).name
        const phrase = (name.startsWith('les ') ? 'Ce sont ' : 'C’est ') + name + '.'
        return <div key={i}>
        <p>{prompt}</p>
        {scene.format === 'phrase'
          ? <span className="position-scene-line">{show && phrase}</span>
          : <ul className="position-scene-options">
            {scene.orders[i]?.map(object => {
              const { name, src: choiceSrc } = positionSceneObject(object)
              return <li key={object}>
                {scene.format === 'image' && choiceSrc ? <WorksheetImage src={choiceSrc} alt={name} editable={false} applyOverrides={false} /> : <span>{name}</span>}
                <span className="practice-place-check" aria-hidden="true" data-worksheet-checked={show && object === answer || undefined} />
              </li>
            })}
          </ul>}
        </div>
      })}
    </div>
  </section>
}

export function ReperagePracticeGraphic({ visual, mode, options }: { visual: ReperageVisual; mode: PreviewMode; options?: readonly string[] }) {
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
        <div className="reperage-arrow-code">
          <div className="reperage-path-steps" aria-label="Code du départ à l’arrivée">
            {visual.steps.map((step, index) => {
              const missing = index === visual.missing
              const incorrect = index === visual.wrong?.index
              return <strong key={index} data-missing={missing || undefined} data-incorrect={incorrect || undefined}
                aria-label={missing && !show ? 'Flèche manquante' : incorrect && !show ? `Flèche à corriger : ${visual.wrong!.shown}` : undefined}>
                {show ? step : missing ? '?' : incorrect ? visual.wrong!.shown : step}
              </strong>
            })}
          </div>
          <ul className="reperage-arrow-options" aria-label="Choix de la flèche manquante">
            {(options ?? ['↑', '→', '↓', '←']).map(arrow => <li key={arrow}
              data-correct={show && arrow === visual.steps[visual.missing] || undefined}>{arrow}</li>)}
          </ul>
          {visual.wrong && <div className="reperage-arrow-fix">
            Flèche corrigée <span>{show && visual.steps[visual.wrong.index]}</span>
          </div>}
        </div>
      </div>
    }
    case 'axes': {
      const scene = show ? visual.scene : { ...visual.scene, paths: visual.scene.paths?.filter(path => path.reveal !== 'answer') }
      return <div className="reperage-visual reperage-practice-axes"><CoordGrid scene={scene} /></div>
    }
  }
}
