import { renderMathInstruction } from '@/components/sheet-copy'
import { gardenSideLengths, metres, parkPerimeterQuestions, parkPlanImage, parkWidth, type ParkPerimeter } from '@/math/park-perimeter'
import type { PreviewMode } from '@/math/types'
import './park-perimeter.css'

type Position = readonly [x: number, y: number]
const field = { left: 8, right: 53, top: 7.1, bottom: 45 } as const
const garden: readonly Position[] = [[8, 54.6], [52.8, 54.6], [52.8, 72.1], [34.45, 72.1], [34.45, 92.4], [8, 92.4]]
const gardenLabels: readonly Position[] = [[30, 52.2], [56.8, 63.35], [43.6, 74.8], [38, 82.4], [21.5, 96.1], [4.4, 74]]
const pond = { left: 60.15, right: 92.15, top: 24.1, centerY: 48.1 } as const

function Segment({ from, to, dashed = false }: { from: Position; to: Position; dashed?: boolean }) {
  const horizontal = from[1] === to[1]
  return <span aria-hidden="true" className={`park-contour-segment ${horizontal ? 'is-horizontal' : 'is-vertical'}${dashed ? ' is-dashed' : ''}`}
    style={{ left: `${Math.min(from[0], to[0])}%`, top: `${Math.min(from[1], to[1])}%`,
      ...(horizontal ? { width: `${Math.abs(to[0] - from[0])}%` } : { height: `${Math.abs(to[1] - from[1])}%` }) }} />
}

function Measure({ position, text, label, corrected = false }: { position: Position; text: string; label: string; corrected?: boolean }) {
  return <span className={`park-map-measure${corrected ? ' is-corrected' : ''}`} aria-label={`${label} · ${text}`}
    style={{ left: `${position[0]}%`, top: `${position[1]}%` }}>{text}</span>
}

function FieldOutline({ practice, show }: { practice: Exclude<ParkPerimeter, { kind: 'bassin' | 'jardin' }>; show: boolean }) {
  const { left, right, top, bottom } = field
  const x = (left + right) / 2
  const entrance = practice.kind === 'cloture' ? practice.entrance : 0
  const halfGap = Math.max(2, Math.min(6, (right - left) * entrance / practice.length / 2))
  const widthKnown = practice.kind !== 'largeur'
  const width = widthKnown ? practice.width : parkWidth(practice)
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
    <Measure position={[x, top - 2.8]} label="Longueur du terrain" text={metres(practice.length)} />
    <Measure position={[right + 3.3, (top + bottom) / 2]} label="Largeur du terrain"
      text={widthKnown || show ? metres(width) : '? m'} corrected={show && !widthKnown} />
  </>
}

function BasinOutline({ practice }: { practice: Extract<ParkPerimeter, { kind: 'bassin' }> }) {
  const { left, right, top, centerY } = pond
  const centerX = (left + right) / 2
  const radius = practice.known === 'rayon'
  return <>
    <span className="park-contour-circle" aria-hidden="true" style={{ left: `${left}%`, top: `${top}%`, width: `${right - left}%` }} />
    <Segment from={[radius ? centerX : left, centerY]} to={[right, centerY]} dashed />
    <span className="park-circle-center" aria-hidden="true" style={{ left: `${centerX}%`, top: `${centerY}%` }} />
    <Measure position={[radius ? (centerX + right) / 2 : centerX, centerY - 4.1]}
      label={radius ? 'Rayon' : 'Diamètre'} text={`${radius ? 'Rayon' : 'Diamètre'} ${metres(practice.measure)}`} />
  </>
}

function GardenOutline({ practice, show }: { practice: Extract<ParkPerimeter, { kind: 'jardin' }>; show: boolean }) {
  const sides = gardenSideLengths(practice)
  return <>
    {garden.map((from, index) => <Segment key={index} from={from} to={garden[(index + 1) % garden.length]!} />)}
    {garden.map(([x, y], index) => <span className="park-map-vertex" key={index} style={{ left: `${x}%`, top: `${y}%` }}>
      {'ABCDEF'[index]}
    </span>)}
    {sides.map((length, index) => {
      const unknown = index === 3 || index === 4
      const name = 'ABCDEF'[index]! + 'ABCDEF'[(index + 1) % garden.length]!
      return <Measure key={name} position={gardenLabels[index]!} label={`Côté ${name}`} text={unknown && !show ? '? m' : metres(length)}
        corrected={unknown && show} />
    })}
  </>
}

export function ParkPerimeterView({ practice, mode }: { practice: ParkPerimeter; mode: PreviewMode }) {
  const show = mode === 'answers'
  const location = practice.kind === 'jardin' ? 'Jardin en L' : practice.kind === 'bassin' ? 'Bassin circulaire' : 'Terrain de sport'
  const questions = parkPerimeterQuestions(practice)
  return <div className="park-perimeter-exercise">
    <figure className="park-perimeter-figure">
      <figcaption>{location}</figcaption>
      <div className="park-perimeter-plan">
        <img src={parkPlanImage} alt="Vue du dessus d’un parc. Le terrain rectangulaire est en haut à gauche, le potager en L en bas à gauche et le bassin rond à droite." />
        {practice.kind === 'bassin' ? <BasinOutline practice={practice} />
          : practice.kind === 'jardin' ? <GardenOutline practice={practice} show={show} />
          : <FieldOutline practice={practice} show={show} />}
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
