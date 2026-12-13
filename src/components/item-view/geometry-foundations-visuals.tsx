import type { ReactNode } from 'react'
import { elapsedTime, squareUnits, type DrawingMark, type MeasurementWorkshop } from '@/math/measurement-workshop'
import { transformWorkshopPath, type WorkshopPath, type WorkshopPoint } from '@/math/geometry-workshop'
import { hiddenCubesExample, solidPlanExample } from '@/math/spatial-reasoning'
import { townReliefIllustration } from '@/math/town-map-relief'
import { RasterDiagram } from '@/components/math/RasterDiagram'
import { RulerSegmentFigure } from './guided-practice'
import { MeasurementScale } from './measurement-practice'
import { PictureBalance } from './measurement-pictures'
import { MeasurementDrawing } from './measurement-workshop'
import { AssembledShapesExample, ShapesInObjectsExamples } from './visual-shapes'
import { SolidHeightPlan, SolidPlanComparison } from './spatial-reasoning'
import { TownMapReliefExample } from './town-map-layers'

function drawing(activity: MeasurementWorkshop, label: string) {
  return <MeasurementDrawing activity={activity} alt={label} show />
}

const mass = { kind: 'mass', unit: 'kg', step: 0.5, tick: 3 } as const
const capacity = { kind: 'capacity', unit: 'mL', step: 50, tick: 5 } as const
function DurationClock() {
  return <div className="math-study-duration-clock">
    <span>Départ<br /><strong>10 h</strong></span>
    <RasterDiagram viewBox="0 0 100 100" role="img" aria-label="L’aiguille des minutes va du 12 au 3. Il passe 15 minutes.">
      <circle cx="50" cy="50" r="47" fill="#fff" stroke="#30455a" strokeWidth="2" />
      <path d="M50 22 A28 28 0 0 1 78 50 L50 50 Z" fill="#e2ddf6" />
      <path d="M50 22 A28 28 0 0 1 77 43 M73 39 L77 44 L81 39" fill="none" stroke="#533987" strokeWidth="2.5" />
      <path d="M50 50 V24" stroke="#30455a" strokeWidth="2.5" strokeDasharray="3 2" />
      <path d="M35 40 L50 50 H76" fill="none" stroke="#30455a" strokeWidth="3" strokeLinecap="round" />
      <circle cx="50" cy="50" r="3" fill="#30455a" />
      <g fill="#26394b" textAnchor="middle" fontSize="12" fontWeight="700">
        <text x="50" y="18">12</text><text x="87" y="54">3</text>
        <text x="50" y="91">6</text><text x="13" y="54">9</text>
      </g>
    </RasterDiagram>
    <span>Fin<br /><strong>10 h 15</strong></span>
  </div>
}

const instruments = [
  { name: 'Règle graduée', quantity: 'Longueur', units: 'cm, m', example: '6 cm',
    image: <RulerSegmentFigure segment={{ startMm: 0, endMm: 60, guided: false }} fullWidth /> },
  { name: 'Balance', quantity: 'Masse (poids)', units: 'g, kg', example: '1,5 kg', image: <MeasurementScale scale={mass} /> },
  { name: 'Verre doseur', quantity: 'Contenance', units: 'mL, L', example: '250 mL', image: <MeasurementScale scale={capacity} /> },
  { name: 'Minuteur', quantity: 'Durée', units: 's, min', example: '15 min', image: <DurationClock /> },
]

const lShape: WorkshopPath = [[-10, -10], [-3, -10], [-3, 3], [9, 3], [9, 10], [-10, 10]]
const lMarks: WorkshopPath = [[-6.5, -5], [4, 6.5]]
const superpositionExamples = [
  { title: 'Faire glisser', caption: 'Le L va vers la droite. Son pied pointe toujours à droite.',
    angle: 0, reflect: false, arrow: 'M33 15 H51 M47 12 L51 15 L47 18' },
  { title: 'Tourner', caption: 'Je fais un quart de tour sur la feuille. Le pied pointe vers le bas.',
    angle: 90, reflect: false, arrow: 'M34 19 A8 8 0 1 1 50 19 M46 16 L50 19 L53 15' },
  { title: 'Retourner', caption: 'Je retourne le calque comme une page. Le pied passe de droite à gauche.',
    angle: 0, reflect: true, arrow: 'M32 18 Q42 5 52 18 M47 17 L52 18 L52 13' },
]

function markedL(center: WorkshopPoint, angle = 0, reflect = false): DrawingMark[] {
  return [
    { kind: 'polygon', points: transformWorkshopPath(lShape, angle, 1, center, reflect), fill: '#c9dcea' },
    ...transformWorkshopPath(lMarks, angle, 1, center, reflect).map(([x, y], index): DrawingMark =>
      ({ kind: 'text', at: [x, y + 1], text: index === 0 ? '+' : '×' })),
  ]
}

function SuperpositionDiscovery() {
  return <div className="math-study-superposition">
    {superpositionExamples.map(({ title, caption, angle, reflect, arrow }) => (
      <div key={title} className="math-study-superposition-example">
        <div>
          <strong>{title}</strong>
          <p>{caption}</p>
        </div>
        {drawing({
          width: 84, height: 30, questions: [],
          marks: [
            ...markedL([19, 15]),
            ...markedL([65, 15], angle, reflect),
            ...(reflect ? [{ kind: 'line', points: [[42, 3], [42, 27]], dashed: true } satisfies DrawingMark] : []),
            { kind: 'path', at: [0, 0], d: arrow },
          ],
        }, `Avant et après. ${caption}`)}
      </div>
    ))}
  </div>
}

export const geometryFoundationsVisuals: Record<string, ReactNode> = {
  [townReliefIllustration]: <TownMapReliefExample />,
  'formes-objets-quotidiens': <ShapesInObjectsExamples />,
  'formes-assembler-contours': <AssembledShapesExample />,
  'grandeurs-identifier': <table className="math-study-measurement-overview">
    <thead><tr><th scope="col">Instrument</th><th scope="col">Ce que je mesure</th><th scope="col">Unités</th><th scope="col">Exemple</th></tr></thead>
    <tbody>{instruments.map(({ name, quantity, units, example, image }) => <tr key={name}>
      <th scope="row">{name}</th><td>{quantity}</td><td><strong>{units}</strong></td>
      <td>{image}<strong>{example}</strong></td>
    </tr>)}</tbody>
  </table>,
  'grandeurs-regle': <div className="math-study-ruler">
    <RulerSegmentFigure segment={{ startMm: 0, endMm: 55, guided: true }} showPositions fullWidth />
  </div>,
  'grandeurs-superposition': <SuperpositionDiscovery />,
  'grandeurs-distance': <div className="math-study-distance">
    {drawing({
      width: 61, height: 44, questions: [],
      marks: [
        { kind: 'line', points: [[23, 7], [39, 7], [39, 19]], stroke: '#236a90', emphasis: true, endMarks: true },
        { kind: 'line', points: [[23, 26], [31, 26], [31, 38], [47, 38]], stroke: '#a45420', emphasis: true, endMarks: true },
        { kind: 'text', at: [1, 13], align: 'start', text: 'Trajet A', fill: '#236a90' },
        { kind: 'text', at: [1, 32], align: 'start', text: 'Trajet B', fill: '#a45420' },
        { kind: 'text', at: [31, 5], text: '4 cm' }, { kind: 'text', at: [45, 14], text: '3 cm' },
        { kind: 'text', at: [27, 24], text: '2 cm' }, { kind: 'text', at: [25, 35], text: '3 cm' },
        { kind: 'text', at: [39, 43], text: '4 cm' },
      ],
    }, 'Trajet A en deux segments de 4 et 3 cm. Trajet B en trois segments de 2, 3 et 4 cm.')}
  </div>,
  'grandeurs-masse': <div className="math-study-balances">
    <div><PictureBalance object="disque" right="carré" difference={1} />
      <p>Le disque est <strong>plus lourd</strong> que le carré.</p></div>
    <div><PictureBalance object="triangle" right="disque" difference={-1} />
      <p>Le triangle est <strong>plus léger</strong> que le disque.</p></div>
    <div><PictureBalance object="carré" right="triangle" difference={0} />
      <p>Le carré et le triangle ont la <strong>même masse</strong>.</p></div>
  </div>,
  'grandeurs-contenance': <MeasurementScale scale={capacity} />,
  'grandeurs-aire': drawing(squareUnits(2, 3), 'A couvre 6 carreaux. B couvre 6 carreaux et 2 demi-carreaux.'),
  'grandeurs-duree': drawing(elapsedTime(9, 45, 20), 'De 9 h 45 à 10 h, 15 min. De 10 h à 10 h 20, 20 min.'),
  'vues-solides-plan-chiffre': <SolidHeightPlan board={solidPlanExample()} show />,
  'vues-solides-cubes-caches': <SolidPlanComparison boards={hiddenCubesExample()} show reference />,
}
