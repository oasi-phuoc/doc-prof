import type { ReactNode } from 'react'
import { fmt } from '@/math/column-arith'
import { elapsedTime, squareUnits, type MeasurementWorkshop } from '@/math/measurement-workshop'
import { hiddenCubesExample, solidPlanExample } from '@/math/spatial-reasoning'
import { townReliefIllustration } from '@/math/town-map-relief'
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
const duration = { kind: 'duration', unit: 'min', step: 5, tick: 3 } as const

export const geometryFoundationsVisuals: Record<string, ReactNode> = {
  [townReliefIllustration]: <TownMapReliefExample />,
  'formes-objets-quotidiens': <ShapesInObjectsExamples />,
  'formes-assembler-contours': <AssembledShapesExample />,
  'grandeurs-identifier': <div className="math-study-measurement-overview">
    <div>
      <strong>Règle graduée</strong>
      <RulerSegmentFigure segment={{ startMm: 0, endMm: 60, guided: false }} />
      <span>Le segment mesure 6 cm.</span>
    </div>
    <div className="math-study-instruments">
      {([['Balance', mass], ['Verre doseur', capacity], ['Minuteur', duration]] as const).map(([name, scale]) => (
        <div key={name}>
          <strong>{name}</strong>
          <MeasurementScale scale={scale} />
          <span>{fmt(scale.tick * scale.step)} {scale.unit}</span>
        </div>
      ))}
    </div>
  </div>,
  'grandeurs-regle': <div className="math-study-ruler">
    <RulerSegmentFigure segment={{ startMm: 20, endMm: 75, guided: true }} showPositions fullWidth />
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
