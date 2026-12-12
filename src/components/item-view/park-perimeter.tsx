import { renderMathInstruction } from '@/components/sheet-copy'
import { gardenSideLengths, metres, parkCompositeSides, parkPerimeterQuestions, parkPlanImage, parkPolygonLengths,
  parkSideName, parkWidth, type ParkPerimeter } from '@/math/park-perimeter'
import { parkPlanDirectory, parkScene, type ParkBox, type ParkPoint, type ParkScene } from '@/math/park-perimeter-scenes'
import type { PreviewMode } from '@/math/types'
import './park-perimeter.css'

const field: ParkBox = [8, 7.1, 53, 45]
const pond: ParkBox = [60.15, 24.1, 92.15, 72.1]
const garden: readonly ParkPoint[] = [[8, 54.6], [52.8, 54.6], [52.8, 72.1], [34.45, 72.1], [34.45, 92.4], [8, 92.4]]
const gardenLabels: readonly ParkPoint[] = [[30, 52.2], [56.8, 63.35], [43.6, 74.8], [38, 82.4], [21.5, 96.1], [4.4, 74]]
const planRatio = 3 / 2

function Segment({ from, to, dashed = false }: { from: ParkPoint; to: ParkPoint; dashed?: boolean }) {
  const dx = to[0] - from[0]
  const dy = (to[1] - from[1]) / planRatio
  return <span aria-hidden="true" className={`park-contour-segment${dashed ? ' is-dashed' : ''}`}
    style={{ left: `${from[0]}%`, top: `${from[1]}%`, width: `${Math.hypot(dx, dy)}%`,
      transform: `translateY(-50%) rotate(${Math.atan2(dy, dx)}rad)` }} />
}

function Measure({ position, text, label, corrected = false }: { position: ParkPoint; text: string; label: string; corrected?: boolean }) {
  return <span className={`park-map-measure${corrected ? ' is-corrected' : ''}`} aria-label={`${label} · ${text}`}
    style={{ left: `${position[0]}%`, top: `${position[1]}%` }}>{text}</span>
}

function Vertex({ position: [x, y], name }: { position: ParkPoint; name: string }) {
  return <span className="park-map-vertex" style={{ left: `${x}%`, top: `${y}%` }}>{name}</span>
}

function FieldOutline({ practice, show, box = field, square = false }: {
  practice: Extract<ParkPerimeter, { kind: 'terrain' | 'largeur' | 'cloture' }>
  show: boolean
  box?: ParkBox
  square?: boolean
}) {
  const [left, top, right, bottom] = box
  const x = (left + right) / 2
  const entrance = practice.kind === 'cloture' ? practice.entrance : 0
  const halfGap = Math.max(2, Math.min(6, (right - left) * entrance / practice.length / 2))
  const widthKnown = practice.kind !== 'largeur'
  const width = widthKnown ? practice.width : parkWidth(practice)
  const widthPosition: ParkPoint = [Math.min(right + 4, 94), (top + bottom) / 2]
  const topPosition: ParkPoint = [x, Math.max(4.2, top - 3.4)]
  return <>
    <Segment from={[left, top]} to={[right, top]} />
    <Segment from={[right, top]} to={[right, bottom]} />
    <Segment from={[left, bottom]} to={[left, top]} />
    {entrance > 0 ? <>
      <Segment from={[left, bottom]} to={[x - halfGap, bottom]} />
      <Segment from={[x - halfGap, bottom]} to={[x + halfGap, bottom]} dashed />
      <Segment from={[x + halfGap, bottom]} to={[right, bottom]} />
      <Measure position={[x, bottom + 4]} label="Largeur de l’entrée" text={`Entrée ${metres(entrance)}`} />
    </> : <Segment from={[left, bottom]} to={[right, bottom]} />}
    {square ? <Measure position={topPosition} label="Côté du carré" text={widthKnown || show ? metres(width) : '? m'}
      corrected={show && !widthKnown} /> : <>
      <Measure position={topPosition} label="Longueur" text={metres(practice.length)} />
      <Measure position={widthPosition} label="Largeur"
        text={widthKnown || show ? metres(width) : '? m'} corrected={show && !widthKnown} />
    </>}
  </>
}

function CurvedOutline({ box: [left, top, right, bottom], arc }: {
  box: ParkBox; arc?: 'haut' | 'bas'
}) {
  return <span className={`park-contour-circle${arc ? ` is-${arc}` : ''}`} aria-hidden="true"
    style={{ left: `${left}%`, top: `${top}%`, width: `${right - left}%`, height: `${bottom - top}%` }} />
}

function BasinOutline({ practice, box = pond }: { practice: Extract<ParkPerimeter, { kind: 'bassin' }>; box?: ParkBox }) {
  const [left, top, right, bottom] = box
  const centerX = (left + right) / 2
  const centerY = (top + bottom) / 2
  const radius = practice.known === 'rayon'
  return <>
    <CurvedOutline box={box} />
    <Segment from={[radius ? centerX : left, centerY]} to={[right, centerY]} dashed />
    <span className="park-circle-center" aria-hidden="true" style={{ left: `${centerX}%`, top: `${centerY}%` }} />
    <Measure position={[radius ? (centerX + right) / 2 : centerX, centerY - 4.1]}
      label={radius ? 'Rayon' : 'Diamètre'} text={`${radius ? 'Rayon' : 'Diamètre'} ${metres(practice.measure)}`} />
  </>
}

function outsideEdgeLabel(from: ParkPoint, to: ParkPoint): ParkPoint {
  const dx = to[0] - from[0]
  const dy = (to[1] - from[1]) / planRatio
  const offset = 3.5 / Math.hypot(dx, dy)
  return [
    Math.max(6, Math.min(94, (from[0] + to[0]) / 2 + dy * offset)),
    Math.max(4.2, Math.min(95.8, (from[1] + to[1]) / 2 - dx * offset * planRatio)),
  ]
}

function PolygonOutline({ points, lengths, show, missing = [], labels }: {
  points: readonly ParkPoint[]
  lengths: readonly number[]
  show: boolean
  missing?: readonly number[]
  labels?: readonly ParkPoint[]
}) {
  return <>{points.map((from, index) => {
    const to = points[(index + 1) % points.length]!
    const name = parkSideName(index, points.length)
    const unknown = missing.includes(index)
    return <span key={name}>
      <Segment from={from} to={to} />
      <Vertex position={from} name={name[0]!} />
      <Measure position={labels?.[index] ?? outsideEdgeLabel(from, to)} label={`Côté ${name}`}
        text={unknown && !show ? '? m' : metres(lengths[index]!)} corrected={unknown && show} />
    </span>
  })}</>
}

function SharedOutline({ practice, scene }: {
  practice: Extract<ParkPerimeter, { kind: 'partage' }>
  scene: Extract<ParkScene, { kind: 'partage' }>
}) {
  const [left, top, right, bottom] = scene.box
  const { divider } = scene
  const y = (top + bottom) / 2
  const xA = (left + divider) / 2
  const xB = (divider + right) / 2
  return <>
    <Segment from={[left, top]} to={[right, top]} />
    <Segment from={[right, top]} to={[right, bottom]} />
    <Segment from={[right, bottom]} to={[left, bottom]} />
    <Segment from={[left, bottom]} to={[left, top]} />
    <Segment from={[divider, top]} to={[divider, bottom]} dashed />
    <Vertex position={[xA, y]} name="A" />
    <Vertex position={[xB, y]} name="B" />
    <Measure position={[xA, top - 4]} label="Longueur de A" text={metres(practice.lengthA)} />
    <Measure position={[xB, top - 4]} label="Longueur de B" text={metres(practice.lengthB)} />
    <Measure position={[divider, y]} label="Côté commun" text={metres(practice.width)} />
  </>
}

function PlanOutline({ practice, scene, show }: { practice: ParkPerimeter; scene: ParkScene | undefined; show: boolean }) {
  switch (practice.kind) {
    case 'terrain':
    case 'cloture':
    case 'largeur':
      return <FieldOutline practice={practice} show={show}
        box={scene?.kind === 'rectangle' || scene?.kind === 'carre' ? scene.box : undefined} square={scene?.kind === 'carre'} />
    case 'bassin':
      return <BasinOutline practice={practice} box={scene?.kind === 'cercle' ? scene.box : undefined} />
    case 'jardin':
      return <PolygonOutline points={garden} lengths={gardenSideLengths(practice)} labels={gardenLabels} missing={[3, 4]} show={show} />
    case 'compose': {
      if (scene?.kind !== 'compose') return null
      const { sides, missing } = parkCompositeSides(practice)
      return <PolygonOutline points={scene.points} lengths={sides.map(side => side.length)} missing={missing} show={show} />
    }
    case 'polygone':
      return scene?.kind === 'polygone' && <PolygonOutline points={scene.points} lengths={parkPolygonLengths(practice)} show={show} />
    case 'partage':
      return scene?.kind === 'partage' && <SharedOutline practice={practice} scene={scene} />
    case 'demi-cercle': {
      if (scene?.kind !== 'demi-cercle') return null
      const [left, top, right, bottom] = scene.box
      const diameterLabelY = scene.arc === 'haut' ? bottom + 4 : top - 4
      return <>
        <CurvedOutline box={scene.box} arc={scene.arc} />
        <Measure position={[(left + right) / 2, diameterLabelY]} label="Diamètre" text={`Diamètre ${metres(practice.diameter)}`} />
      </>
    }
  }
}

export function ParkPerimeterView({ practice, mode }: { practice: ParkPerimeter; mode: PreviewMode }) {
  const show = mode === 'answers'
  const scene = parkScene(practice.sceneId)
  const location = scene?.label ?? (practice.kind === 'jardin' ? 'Jardin en L' : practice.kind === 'bassin' ? 'Bassin circulaire' : 'Terrain de sport')
  const image = scene ? `${parkPlanDirectory}${scene.id}.webp` : parkPlanImage
  const alt = scene ? `Vue du dessus · ${scene.label}`
    : 'Vue du dessus d’un parc. Le terrain rectangulaire est en haut à gauche, le potager en L en bas à gauche et le bassin rond à droite.'
  const questions = parkPerimeterQuestions(practice)
  return <div className="park-perimeter-exercise">
    <figure className="park-perimeter-figure">
      <figcaption>{location} <small>Plan hors échelle</small></figcaption>
      <div className="park-perimeter-plan">
        <img src={image} alt={alt} />
        <PlanOutline practice={practice} scene={scene} show={show} />
      </div>
    </figure>
    <div className="park-perimeter-questions" data-multiple={questions.length > 1 || undefined}>
      {questions.map(({ prompt, calculation, answer }, index) => <div key={prompt}>
        <p>{questions.length > 1 && <b>{index + 1}. </b>}{renderMathInstruction(prompt)}</p>
        <div className="park-perimeter-results">
          <span>Calcul</span><span className={`answer-line-field${show ? ' filled' : ''}`}>{show ? calculation : '\u00a0'}</span>
          <span>Réponse</span><span className={`answer-line-field${show ? ' filled' : ''}`}>{show ? answer : '\u00a0'}</span>
        </div>
      </div>)}
    </div>
  </div>
}
