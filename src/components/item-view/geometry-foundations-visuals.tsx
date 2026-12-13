import type { ReactNode } from 'react'
import { elapsedTime, squareUnits, type MeasurementWorkshop } from '@/math/measurement-workshop'
import { hiddenCubesExample, solidPlanExample } from '@/math/spatial-reasoning'
import { townReliefIllustration } from '@/math/town-map-relief'
import { RasterDiagram } from '@/components/math/RasterDiagram'
import { RulerSegmentFigure } from './guided-practice'
import { MeasurementScale } from './measurement-practice'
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
  'grandeurs-superposition': drawing({
    width: 86, height: 34, questions: [],
    marks: [
      { kind: 'polygon', points: [[12, 7], [36, 7], [36, 21], [12, 21]], fill: '#c9dcea' },
      { kind: 'polygon', points: [[59, 2], [73, 2], [73, 26], [59, 26]], fill: '#c9dcea' },
      { kind: 'text', at: [24, 28], text: 'Rectangle de départ' },
      { kind: 'text', at: [66, 32], text: 'Après un quart de tour' },
    ],
  }, 'Le même rectangle avant et après un quart de tour.'),
  'grandeurs-distance': drawing({
    width: 110, height: 41, questions: [],
    marks: [
      { kind: 'line', points: [[9, 9], [33, 9], [33, 27]], endMarks: true },
      { kind: 'line', points: [[57, 9], [69, 9], [69, 27], [93, 27]], endMarks: true },
      { kind: 'text', at: [21, 6], text: '4 cm' }, { kind: 'text', at: [39, 19], text: '3 cm' },
      { kind: 'text', at: [63, 6], text: '2 cm' }, { kind: 'text', at: [75, 19], text: '3 cm' },
      { kind: 'text', at: [81, 33], text: '4 cm' },
      { kind: 'text', at: [20, 37], text: 'Trajet A' }, { kind: 'text', at: [75, 38], text: 'Trajet B' },
    ],
  }, 'Trajet A en deux parties de 4 et 3 cm. Trajet B en trois parties de 2, 3 et 4 cm.'),
  'grandeurs-masse': <MeasurementScale scale={mass} />,
  'grandeurs-contenance': <MeasurementScale scale={capacity} />,
  'grandeurs-aire': drawing(squareUnits(2, 3), 'A couvre 6 carreaux. B couvre 6 carreaux et 2 demi-carreaux.'),
  'grandeurs-duree': drawing(elapsedTime(9, 45, 20), 'De 9 h 45 à 10 h, 15 min. De 10 h à 10 h 20, 20 min.'),
  'vues-solides-plan-chiffre': <SolidHeightPlan board={solidPlanExample()} show />,
  'vues-solides-cubes-caches': <SolidPlanComparison boards={hiddenCubesExample()} show reference />,
}
