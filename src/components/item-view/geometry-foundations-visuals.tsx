import type { ReactNode } from 'react'
import { elapsedTime, squareUnits, type DrawingMark, type MeasurementWorkshop } from '@/math/measurement-workshop'
import { transformWorkshopPath, type WorkshopPath, type WorkshopPoint } from '@/math/geometry-workshop'
import { hiddenCubesExample, solidPlanExample } from '@/math/spatial-reasoning'
import { townReliefIllustration } from '@/math/town-map-relief'
import { RasterDiagram } from '@/components/math/RasterDiagram'
import { WorksheetImage } from '@/components/WorksheetImage'
import { RulerSegmentFigure } from './guided-practice'
import { MeasurementScale } from './measurement-practice'
import { PictureBalance } from './measurement-pictures'
import { MeasurementDrawing } from './measurement-workshop'
import { AngleDrawing } from './classify-angles'
import { AssembledShapesExample, ShapesInObjectsExamples } from './visual-shapes'
import { CameraViewsExample, SolidHeightPlan, SolidPlanComparison } from './spatial-reasoning'
import { TownMapReliefExample } from './town-map-layers'

function drawing(activity: MeasurementWorkshop, label: string) {
  return <MeasurementDrawing activity={activity} alt={label} show />
}

const capacity = { kind: 'capacity', unit: 'mL', step: 50, tick: 5 } as const
function DurationClock() {
  return <div className="math-study-duration-clock">
    <RasterDiagram viewBox="0 0 100 100" role="img" aria-label="Le secteur coloré représente la durée.">
      <circle cx="50" cy="50" r="47" fill="#fff" stroke="#30455a" strokeWidth="2" />
      <path d="M50 22 A28 28 0 0 1 78 50 L50 50 Z" fill="#e2ddf6" />
      <path d="M50 22 A28 28 0 0 1 77 43 M73 39 L77 44 L81 39" fill="none" stroke="#533987" strokeWidth="2.5" />
      <path d="M50 50 V24" stroke="#30455a" strokeWidth="2.5" strokeDasharray="3 2" />
      <path d="M35 40 L50 50 H76" fill="none" stroke="#30455a" strokeWidth="3" strokeLinecap="round" />
      <circle cx="50" cy="50" r="3" fill="#30455a" />
      <path d="M50 8 V17 M83 50 H92 M50 83 V92 M8 50 H17" stroke="#30455a" strokeWidth="3" />
    </RasterDiagram>
  </div>
}

const instruments = [
  { name: 'Règle graduée', quantity: 'Longueur', units: 'cm, m',
    image: <WorksheetImage src="/lib/images/maths/collections/problemes-illustres/regle.webp" alt="" /> },
  { name: 'Balance', quantity: 'Masse (poids)', units: 'g, kg',
    image: <WorksheetImage src="/lib/images/vocabulaire/objets/balance.webp" alt="" /> },
  { name: 'Verre doseur', quantity: 'Contenance', units: 'mL, L',
    image: <WorksheetImage src="/lib/images/maths/grandeurs/choisir-une-unite/doseur.webp" alt="" /> },
  { name: 'Minuteur', quantity: 'Durée', units: 's, min', image: <DurationClock /> },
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

const angleExamples = [
  { name: 'Aigu', degrees: 45, color: '#285d99' },
  { name: 'Droit', degrees: 90, color: '#25624e' },
  { name: 'Obtus', degrees: 120, color: '#9b4a25' },
  { name: 'Plat', degrees: 180, color: '#63459b' },
  { name: 'Rentrant', degrees: 240, color: '#923555' },
]

function AngleTypesOverview() {
  return <ul className="math-study-angle-types">
    {angleExamples.map(({ name, degrees, color }) => <li key={name}>
      <AngleDrawing drawing={{ degrees, rotation: -degrees / 2, lengths: [35, 35], color }} />
      <strong>{name}</strong> <span>{degrees}°</span>
    </li>)}
  </ul>
}

export const geometryFoundationsVisuals: Record<string, ReactNode> = {
  'figures-angles': <AngleTypesOverview />,
  'vues-solides-fleches': <CameraViewsExample />,
  [townReliefIllustration]: <TownMapReliefExample />,
  'formes-objets-quotidiens': <ShapesInObjectsExamples />,
  'formes-assembler-contours': <AssembledShapesExample />,
  'grandeurs-identifier': <table className="math-study-measurement-overview">
    <thead><tr><th scope="col">Instrument</th><th scope="col">Ce que je mesure</th><th scope="col">Unités</th><th scope="col">Exemple</th></tr></thead>
    <tbody>{instruments.map(({ name, quantity, units, image }) => <tr key={name}>
      <th scope="row">{name}</th><td>{quantity}</td><td><strong>{units}</strong></td>
      <td>{image}</td>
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
