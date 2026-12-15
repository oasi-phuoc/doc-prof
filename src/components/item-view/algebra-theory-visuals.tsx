import type { ReactNode } from 'react'
import { CalculationProgram, ExpressionIllustration } from './expression-practice'
import { FunctionExerciseVisual, FunctionGraph } from './function-exercises'
import { renderMathText } from '@/components/math/FractionView'
import { TileGrid } from './picture-elements'

function Examples({ formulas }: { formulas: string[] }) {
  return <div className="algebra-step-examples">{formulas.map(formula => <div key={formula}>{renderMathText(formula)}</div>)}</div>
}

function SquareExample({ root = false }: { root?: boolean }) {
  return <div className="algebra-square-example"><TileGrid rows={3} columns={3} />
    <Examples formulas={root ? ['9 carreaux → √9 = 3', '3 × 3 = 9'] : ['3 rangées de 3 carreaux', '3 × 3 = 3² = 9']} /></div>
}

const doubleDistributivity = <ExpressionIllustration
  practice={{ kind: 'rectangle', width: 2, height: 3, double: true }} mode="answers" />
const affineExample = <FunctionGraph rule={{ a: 2, b: 1 }} guides={{ inputs: [3], output: 7 }} />

export const algebraTheoryVisuals: Readonly<Record<string, ReactNode>> = {
  'nombres-croises': <div className="algebra-square-example">
    <table className="number-crossword-table" aria-label="Exemple de grille de nombres croisés"><thead><tr><td /><th scope="col">E</th><th scope="col">F</th></tr></thead>
      <tbody><tr><th scope="row">A</th><td><strong>1</strong></td><td>2</td></tr><tr><th scope="row">B</th><td>3</td><td data-blocked /></tr></tbody></table>
    <Examples formulas={['A → 12', 'E ↓ 13', 'Le chiffre 1 est commun.']} />
  </div>,
  puissances: <SquareExample />,
  'puissances-signes-theorie': <Examples formulas={['(−3)² = (−3) × (−3) = 9', '−3² = −(3 × 3) = −9', '2⁻³ = 1/8']} />,
  racines: <SquareExample root />,
  'puissances-chaines-theorie': <Examples formulas={['2³ = 8', '8 → (+ 3) → 11 → (× 2) → 22']} />,
  'puissances-comparer-theorie': <Examples formulas={['2² = 4', '2³ = 8', '3² = 9', '4 < 8 < 9']} />,
  'puissances-calculs-theorie': <Examples formulas={['1 + 3 × (4 − 2)²', '= 1 + 3 × 2²', '= 1 + 3 × 4', '= 1 + 12 = 13']} />,
  'puissances-situations-theorie': <Examples formulas={['3 caisses → 3 boîtes par caisse → 3 jetons par boîte', '3 × 3 × 3 = 3³ = 27 jetons']} />,
  'puissances-simplifier-theorie': <Examples formulas={['x² × x³ = x⁵', 'x⁵ ÷ x² = x³ si x est non nul', '(x²)³ = x⁶']} />,
  'racines-encadrer-theorie': <Examples formulas={['4² = 16', '16 < 20 < 25', '5² = 25', '4 < √20 < 5']} />,
  'racines-calculs-theorie': <Examples formulas={['√(10 − 1) = √9 = 3', '2 + 3 × √9 = 11', '∛64 = 4 car 4³ = 64']} />,
  'racines-simplifier-theorie': <Examples formulas={['√12 = √(4 × 3) = 2√3', '√27 = 3√3', '2√3 + 3√3 = 5√3']} />,
  'racines-cubiques-theorie': <Examples formulas={['3 couches · 9 cubes par couche', '3 × 3 × 3 = 27', '∛27 = 3']} />,
  'fractions-priorites-theorie': <Examples formulas={['1/2 + 1/3 × 3/4', '= 1/2 + 1/4', '= 2/4 + 1/4', '= 3/4']} />,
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
