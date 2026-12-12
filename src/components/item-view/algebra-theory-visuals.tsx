import type { ReactNode } from 'react'
import { CalculationProgram, ExpressionIllustration } from './expression-practice'
import { FunctionExerciseVisual, FunctionGraph } from './function-exercises'

const doubleDistributivity = <ExpressionIllustration
  practice={{ kind: 'rectangle', width: 2, height: 3, double: true }} mode="answers" />
const affineExample = <FunctionGraph rule={{ a: 2, b: 1 }} guides={{ inputs: [3], output: 7 }} />

export const algebraTheoryVisuals: Readonly<Record<string, ReactNode>> = {
  'expressions-ecriture-theorie': <ExpressionIllustration practice={{ kind: 'bags', bags: 3, counters: 4 }} mode="answers" />,
  expressions: <CalculationProgram factor={2} change={3} input="4" output="11" />,
  'expressions-reduction-theorie': <ExpressionIllustration
    practice={{ kind: 'tiles', groups: [[0, 3, 0], [0, 5, -2]] }} mode="answers" />,
  'expressions-developpement-theorie': <ExpressionIllustration
    practice={{ kind: 'rectangle', width: 4, height: 3, double: false }} mode="answers" />,
  'expressions-double-distributivite-theorie': doubleDistributivity,
  'expressions-identites-theorie': <ExpressionIllustration
    practice={{ kind: 'rectangle', width: 3, height: 3, double: true }} mode="answers" />,
  'expressions-puissances-theorie': <FunctionExerciseVisual
    exercise={{ kind: 'table', rule: { a: 1, b: 0, square: true }, first: -3 }} mode="answers" />,
  fonctions: <CalculationProgram factor={2} change={1} input="3" output="7" />,
  'fonction-antecedent': affineExample,
  'fonction-completer-tableau': <FunctionExerciseVisual
    exercise={{ kind: 'table', rule: { a: 2, b: 1 }, first: -1 }} mode="answers" />,
  'fonction-graphique': affineExample,
  'fonction-droite-affine': <FunctionGraph rule={{ a: 1, b: 2 }} markedInputs={[0, 2]} />,
  'fonction-carre': <FunctionGraph rule={{ a: 1, b: 0, square: true }} guides={{ inputs: [-2, 2], output: 4 }} />,
}
