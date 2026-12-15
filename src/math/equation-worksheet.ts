import { fmt } from './column-arith'
import { generateSystemAddition, generateSystemSubstitution } from './algebra'
import { int, shuffle, type Rng } from './rng'
import type { ExerciseType, MathItem } from './types'

const PROBLEMS = 'equations-problemes'
const QUADRATICS = 'equations-second-degre'
export const FORMULA_ISOLATION = 'equations-isoler-formule'
const GRAPHS = 'equations-graphiques'

export const equationWorksheetVariants = {
  'equations-simple': { classique: 'Équations classiques', variees: 'Opérations inverses' },
  'equations-deux-cotes': { classique: 'Inconnue des deux côtés', parentheses: 'Avec parenthèses', revisions: 'Révisions' },
  'equations-fractions': { classique: 'Fraction et entier', denoms: 'Plusieurs dénominateurs', revisions: 'Révisions avec fractions' },
  'equations-systeme': { substitution: 'Substitution', combinaison: 'Combinaison linéaire', choix: 'Choisir la méthode' },
  [PROBLEMS]: { classique: 'À une inconnue', comparaison: 'Comparer deux quantités', fractions: 'Avec des fractions', deux: 'À deux inconnues', surfaces: 'Surfaces' },
  [QUADRATICS]: { simples: 'Racines et produit nul', viete: 'Somme et produit des racines' },
  [GRAPHS]: { lire: 'Repérer la solution', tracer: 'Tracer puis résoudre', systeme: 'Système par graphique', intersections: 'Plusieurs intersections ou aucune' },
} as const

export const equationWorksheetTypes: ExerciseType[] = [
  { id: PROBLEMS, label: 'Résoudre des problèmes par une équation', instruction: 'Définissez les inconnues, écrivez une équation ou un système, puis résolvez.' },
  { id: QUADRATICS, label: 'Équations du deuxième degré', instruction: 'Résolvez chaque équation dans les nombres réels. Indiquez toutes les solutions.' },
  { id: FORMULA_ISOLATION, label: 'Isoler une inconnue', instruction: 'Exprimez la grandeur indiquée en fonction des autres grandeurs.' },
  { id: GRAPHS, label: 'Résoudre graphiquement', instruction: 'Utilisez l’intersection des courbes pour résoudre.', maxCount: 4 },
].map(entry => ({ ...entry, topic: 'equations', description: entry.instruction, visual: 'texte',
  preferredCount: entry.id === GRAPHS ? 1 : 4, preferredColumns: 1, supportsNumberRange: false,
}))

type Values = { x: number; y: number; a: number; b: number; c: number }
type Template = (values: Values) => MathItem
const signed = (n: number) => fmt(n).replace('-', '−')
const eq = (prompt: string, x: number, ...steps: string[]): MathItem => {
  const answer = `x = ${signed(x)}`
  return { layout: 'equation', prompt, unknowns: ['x'], development: [prompt, ...steps, answer], answer, responseAnswer: answer }
}
const frac = (numerator: string, denominator: number) => `(${numerator})/(${denominator})`
const problem = (prompt: string, calcAnswer: string, answer: string): MathItem => ({ layout: 'text', prompt, calcAnswer, answer, responseAnswer: answer })
const symbolic = (prompt: string, answer: string): MathItem => ({ layout: 'algebra', prompt, answer, development: [answer] })

const inverse: readonly Template[] = [
  ({ x, a }) => eq(`x + ${a} = ${x + a}`, x),
  ({ x, a }) => eq(`${a} − x = ${a - x}`, x, `−x = ${-x}`),
  ({ x, a }) => eq(`−${a}x = ${-a * x}`, x),
  ({ x, a, b }) => eq(`${a} = ${a + b * x} − ${b}x`, x, `${b}x = ${b * x}`),
  ({ x, a, b }) => eq(`x − ${a} + ${b} = ${x - a + b}`, x, `x − ${a} = ${x - a}`),
  ({ x, a, b }) => eq(`${a}x ÷ ${b} = ${a * x}`, x * b, `${a}x = ${a * x * b}`),
  ({ x, a }) => eq(`${a * x} ÷ x = ${a}   (x ≠ 0)`, x, `${a}x = ${a * x}`),
]

const parentheses: readonly Template[] = [
  ({ x, a, b, c }) => eq(`${a}(x + ${b}) = ${c}x + ${(a - c) * x + a * b}`, x,
    `${a}x + ${a * b} = ${c}x + ${(a - c) * x + a * b}`, `${a - c}x = ${(a - c) * x}`),
  ({ x, a, b, c }) => eq(`${a} − (${b}x + ${c}) = ${a - b * x - c}`, x, `−${b}x = ${-b * x}`),
  ({ x, a, b, c }) => eq(`${a}(x − ${b}) − ${c}(x + ${a}) = ${(a - c) * x - a * (b + c)}`, x, `${a - c}x = ${(a - c) * x}`),
  ({ x, a, b, c }) => eq(`${a}[x − (${b} − x)] + ${c} = ${a * (2 * x - b) + c}`, x, `${a}(2x − ${b}) = ${a * (2 * x - b)}`, `${2 * a}x = ${2 * a * x}`),
  ({ x, a, b }) => eq(`${a}(x + ${b}) = ${a + 1}(x − ${b}) + ${(2 * a + 1) * b - x}`, x, `−x = ${-x}`),
  ({ x, a, b, c }) => eq(`${a}(x + ${b}) + ${c}x = ${b}(x − ${a}) + ${(a + c - b) * x + 2 * a * b}`, x, `${a + c - b}x = ${(a + c - b) * x}`),
]

const fractions: readonly Template[] = [
  ({ x, a, b }) => eq(`${frac(`x + ${b}`, a)} = ${x}`, a * x - b, `x + ${b} = ${a * x}`),
  ({ x, a, b }) => eq(`x/${a} + x/${b} = ${(a + b) * x}`, a * b * x, `${a + b}x = ${a * b * (a + b) * x}`),
  ({ a, b, c }) => eq(`${frac(`x − ${c}`, a)} = ${frac(`x + ${b}`, a + 1)}`, a * b + (a + 1) * c,
    `${a + 1}(x − ${c}) = ${a}(x + ${b})`),
  ({ x, a, b }) => eq(`${frac(`x + ${b}`, a)} − ${b} = ${x - b}`, a * x - b, `x + ${b} = ${a * x}`),
  ({ x, a, b }) => eq(`x/${a} − ${b}/${a} = ${x}`, a * x + b, `x − ${b} = ${a * x}`),
  ({ x, a, b }) => eq(`${frac(`x + ${a}`, b)} + ${frac(`x − ${a}`, b)} = ${2 * x}`, b * x, `2x = ${2 * b * x}`),
  ({ x, a, b, c }) => eq(`${a} × ${frac(`x − ${b}`, a * c)} = ${x}`, c * x + b, `x − ${b} = ${c * x}`),
  ({ x, a, b }) => eq(`${a * x}/${a} = x/${b}`, b * x, `x/${b} = ${x}`),
]

const basicProblems: readonly Template[] = [
  ({ x, a }) => problem(`Je pense à un nombre. J’y ajoute ${a} et j’obtiens ${x + a}. Quel est ce nombre ?`, `x + ${a} = ${x + a}`, `${x}`),
  ({ x, a, b }) => problem(`Après ${a} achats identiques et ${b} CHF de frais, le total est de ${a * x + b} CHF. Quel est le prix d’un achat ?`, `${a}x + ${b} = ${a * x + b}`, `${x} CHF`),
  ({ x, a }) => problem(`On range des livres en ${a} piles de même taille. Il reste 2 livres sur la table. Il y a ${a * x + 2} livres en tout. Combien y a-t-il de livres dans une pile ?`, `${a}x + 2 = ${a * x + 2}`, `${x} livres`),
  ({ x, a }) => problem(`La somme de ${a} entiers consécutifs est ${a * x + a * (a - 1) / 2}. Quel est le premier ?`, `${a}x + ${a * (a - 1) / 2} = ${a * x + a * (a - 1) / 2}`, `${x}`),
  ({ x, a, b }) => problem(`Un billet donne droit à ${a} activités à x francs chacune et à une collation à ${b} CHF. Il reste ${x} CHF sur les ${(a + 1) * x + b} CHF de départ. Quel est le prix d’une activité ?`, `${a}x + ${b} = ${(a + 1) * x + b} − ${x}`, `${x} CHF`),
]

const comparisons: readonly Template[] = [
  ({ x, a }) => problem(`Deux amis possèdent ${2 * x + a} cartes. Le premier en a ${a} de plus que le second. Combien chacun en a-t-il ?`, `x + (x + ${a}) = ${2 * x + a}`, `${x + a} et ${x} cartes.`),
  ({ x, a }) => problem(`Un adulte a ${a} fois l’âge d’un enfant. À eux deux, ils ont ${(a + 1) * x} ans. Quels sont leurs âges ?`, `x + ${a}x = ${(a + 1) * x}`, `${a * x} ans et ${x} ans.`),
  ({ x, a, b }) => problem(`Le tarif A coûte ${a + b} CHF par séance. Le tarif B coûte ${a} CHF par séance plus ${b * x} CHF d’inscription. À partir de combien de séances B coûte-t-il strictement moins cher ?`, `${a + b}x = ${a}x + ${b * x} au seuil.`, `À partir de ${x + 1} séances.`),
  ({ x, a }) => problem(`Un côté d’un rectangle dépasse l’autre de ${a} m. Son périmètre est ${4 * x + 2 * a} m. Quelles sont ses dimensions ?`, `2x + 2(x + ${a}) = ${4 * x + 2 * a}`, `${x} m et ${x + a} m.`),
]

const partProblems: readonly Template[] = [
  ({ x, a }) => problem(`Noé répartit ses jetons en ${a} lots égaux. Après avoir donné un des lots, il lui reste ${(a - 1) * x} jetons. Combien en avait-il ?`, `x − x ÷ ${a} = ${(a - 1) * x}`, `${a * x} jetons.`),
  ({ x }) => problem(`Un réservoir est rempli à moitié. On ajoute ${x} litres et il est rempli aux trois quarts. Quelle est sa capacité ?`, `x ÷ 2 + ${x} = 3 × x ÷ 4`, `${4 * x} litres.`),
  ({ x, a, b }) => problem(`Un lecteur a déjà lu un quart d’un livre. Il lit encore ${a * b * x} pages et arrive à la moitié. Combien de pages a le livre ?`, `x ÷ 4 + ${a * b * x} = x ÷ 2`, `${4 * a * b * x} pages.`),
  ({ x, a }) => problem(`Une somme est répartie en trois parts. La première vaut la moitié du total, la deuxième le tiers. La troisième vaut ${a * x} CHF. Quelle est la somme ?`, `x ÷ 2 + x ÷ 3 + ${a * x} = x`, `${6 * a * x} CHF.`),
]

const systems: readonly Template[] = [
  ({ x, y, a, b }) => problem(`On vend ${x + y} billets. Un billet enfant coûte ${a} CHF, un billet adulte ${a + b} CHF. La recette est de ${a * x + (a + b) * y} CHF. Combien de billets de chaque type ?`, `x + y = ${x + y} ; ${a}x + ${a + b}y = ${a * x + (a + b) * y}`, `${x} billets enfant et ${y} billets adulte.`),
  ({ x, y }) => problem(`Il y a ${x + y} vélos et tricycles dans un local, soit ${2 * x + 3 * y} roues. Combien y a-t-il de vélos et de tricycles ?`, `x + y = ${x + y} ; 2x + 3y = ${2 * x + 3 * y}`, `${x} vélos et ${y} tricycles.`),
  ({ x, y, a, b }) => problem(`Deux achats combinent des stylos et des cahiers. ${a} stylos et 1 cahier coûtent ${a * x + y} CHF. 1 stylo et ${b} cahiers coûtent ${x + b * y} CHF. Quels sont leurs prix ?`, `${a}x + y = ${a * x + y} ; x + ${b}y = ${x + b * y}`, `Stylo : ${x} CHF. Cahier : ${y} CHF.`),
  ({ x, y, a }) => problem(`Un premier groupe compte ${a * y + x} élèves. Répartis en ${a} équipes, il reste x élèves hors équipe. Un deuxième groupe compte ${x + y} élèves, soit une équipe et les mêmes élèves hors équipe. Combien d’élèves compte une équipe et combien restent hors équipe ?`, `x + ${a}y = ${a * y + x} ; x + y = ${x + y}`, `${y} par équipe et ${x} hors équipe.`),
]

const surfaces: readonly Template[] = [
  ({ x, y, a }) => problem(`Deux rectangles ont pour largeurs ${a} m et ${a + 1} m. Leurs longueurs ont une somme de ${x + y} m. Ensemble, leurs aires valent ${a * x + (a + 1) * y} m². Quelles sont leurs longueurs ?`, `x + y = ${x + y} ; ${a}x + ${a + 1}y = ${a * x + (a + 1) * y}`, `${x} m et ${y} m.`),
  ({ x, y, a }) => problem(`Un rectangle et un triangle ont la même hauteur de ${2 * a} cm. Leurs bases totalisent ${x + y} cm et leurs aires totalisent ${2 * a * x + a * y} cm². Quelles sont les bases ?`, `x + y = ${x + y} ; ${2 * a}x + ${a}y = ${2 * a * x + a * y}`, `Rectangle : ${x} cm. Triangle : ${y} cm.`),
  ({ x, y, a }) => problem(`Deux bandes rectangulaires ont une largeur de ${a} m. L’aire de la première dépasse celle de la seconde de ${a * x} m². Leur longueur totale est ${x + 2 * y} m. Quelles sont leurs longueurs ?`, `x + y = ${x + 2 * y} ; ${a}x − ${a}y = ${a * x}`, `${x + y} m et ${y} m.`),
]

const quadratics: readonly Template[] = [
  ({ x }) => symbolic(`x² = ${x ** 2}`, `S = {−${x} ; ${x}}`),
  ({ x, a }) => symbolic(`(x − ${a})² = ${x ** 2}`, `S = {${a - x} ; ${a + x}}`),
  ({ a, b }) => symbolic(`${a}x² + ${b} = 0`, 'S = ∅'),
  ({ a }) => symbolic(`${a}x² = 0`, 'S = {0}'),
  ({ a, b }) => symbolic(`(${a}x − ${a * b})(x + ${a}) = 0`, `S = {−${a} ; ${b}}`),
  ({ a, b }) => symbolic(`${a}x² − ${a * b}x = 0`, `S = {0 ; ${b}}`),
  ({ a, b }) => symbolic(`x² + ${a * a} = ${a * a + b * b}`, `S = {−${b} ; ${b}}`),
]
const viete: readonly Template[] = [
  ({ a, b }) => symbolic(`x² − ${a + b}x + ${a * b} = 0`, `Somme ${a + b}, produit ${a * b}. S = {${[...new Set([a, b])].sort((x, y) => x - y).join(' ; ')}}`),
  ({ a, b }) => symbolic(`x² + ${a + b}x + ${a * b} = 0`, `Somme −${a + b}, produit ${a * b}. S = {${[...new Set([-a, -b])].sort((x, y) => x - y).join(' ; ')}}`),
  ({ a, b }) => symbolic(`x² + (${a - b})x − ${a * b} = 0`, `Somme ${b - a}, produit −${a * b}. S = {−${a} ; ${b}}`),
  ({ a, b, c }) => symbolic(`${c}x² − ${c * (a + b)}x + ${c * a * b} = 0`, `Après division par ${c}, somme ${a + b} et produit ${a * b}. S = {${[...new Set([a, b])].sort((x, y) => x - y).join(' ; ')}}`),
]

function isolation(prompt: string, target: string, answer: string): MathItem {
  return { layout: 'equation', prompt, unknowns: [target], equationIsolate: true, development: [answer], answer }
}

export function normalizeFormulaIsolation(item: MathItem): MathItem {
  const previous = (item.prompt ?? '').match(/^(.*?)\s+Isoler (\p{L})$/u)
  if (!previous) return item
  const updated = isolation(previous[1]!, previous[2]!, item.answer)
  return { ...item, ...updated, development: item.development ?? updated.development }
}

const formulas: readonly Template[] = [
  () => isolation('P = 2(L + l)', 'L', 'L = P/2 − l'),
  () => isolation('A = (b × h)/(2)', 'h', 'h = (2A)/(b), avec b > 0'),
  () => isolation('V = L × l × h', 'l', 'l = (V)/(L × h), avec L > 0 et h > 0'),
  () => isolation('A = π × r²', 'r', 'r = √(A ÷ π)'),
  () => isolation('A = [(B + b) × h] ÷ 2', 'B', 'B = (2A)/(h) − b, avec h > 0'),
  () => isolation('d = v × t', 't', 't = (d)/(v), avec v > 0'),
  ({ a }) => isolation(`P = ${a}c`, 'c', `c = P/${a}`),
  () => isolation('A = a × b', 'b', 'b = (A)/(a), avec a > 0'),
  () => isolation('A = (D × d)/(2)', 'd', 'd = (2A)/(D), avec D > 0'),
  () => isolation('V = π × r² × h', 'h', 'h = (V)/(π × r²), avec r > 0'),
  () => isolation('V = (c² × h)/(3)', 'c', 'c = √(3V ÷ h), avec h > 0'),
  () => isolation('V = (a × b × h)/(2)', 'a', 'a = (2V)/(b × h), avec b > 0 et h > 0'),
  () => isolation('V = (4π × r³)/(3)', 'r', 'r = ∛(3V ÷ (4π))'),
  () => isolation('L = (2π × r × α)/(360)', 'α', 'α = (360L)/(2π × r), avec r > 0'),
]

function graph(rng: Rng, variant?: string): MathItem {
  if (variant === 'intersections') {
    const center = int(rng, -2, 2), offset = int(rng, 2, 7), factor = int(rng, 1, 3), root = int(rng, 1, 3)
    const mode = int(rng, 0, 2)
    const target = mode === 0 ? offset - factor : mode === 1 ? offset : offset + factor * root ** 2
    const xs = Array.from({ length: 13 }, (_, i) => center + i - 6)
    const series = [{ label: 'Parabole', points: xs.map(x => ({ x, y: offset + factor * (x - center) ** 2 })) },
      { label: `y = ${target}`, points: xs.map(x => ({ x, y: target })) }]
    const answer = mode === 0 ? 'Aucune solution.' : mode === 1 ? `x = ${center}.` : `x = ${center - root} ou x = ${center + root}.`
    return { layout: 'picture-math', hideItemNumber: true, answer, readingChart: { kind: 'lines', title: 'Intersections avec une parabole',
      context: 'Cherchez les abscisses des points communs à la courbe et à la droite horizontale.',
      xTitle: 'x', yTitle: 'y', step: 10, minorStep: 2, stepX: 1, startX: xs[0], startAt: Math.min(0, target), series,
      questions: [{ prompt: 'Combien de solutions voyez-vous ? Donnez leurs valeurs.', answer }] } }
  }
  const crossing = int(rng, 2, 4), a = int(rng, 1, 3), b = int(rng, 0, 2), value = a * crossing + b
  const system = variant === 'systeme', construction = variant === 'tracer'
  const slope = system ? a + int(rng, 1, 3) : 0
  const intercept = value - slope * crossing
  const xs = Array.from({ length: 7 }, (_, i) => i)
  const series = [{ label: `y = ${a}x + ${b}`, points: xs.map(x => ({ x, y: a * x + b })) },
    { label: system ? `y = ${slope}x ${intercept < 0 ? '−' : '+'} ${Math.abs(intercept)}` : `y = ${value}`, points: xs.map(x => ({ x, y: slope * x + intercept })) }]
  const prompt = system ? 'Quelles sont les coordonnées du point qui appartient aux deux droites ?' : `Pour quelle valeur de x a-t-on ${a}x + ${b} = ${value} ?`
  const answer = system ? `(${crossing} ; ${value})` : `x = ${crossing}`
  return { layout: 'picture-math', hideItemNumber: true, answer, readingChart: { kind: 'lines', title: system ? 'Système de deux équations' : 'Résolution graphique',
    context: construction ? 'Tracez les deux droites à partir du tableau.' : '', xTitle: 'x', yTitle: 'y', step: 2, stepX: 1,
    startAt: Math.min(0, Math.floor(intercept / 2) * 2), ...(construction ? { construction: true } : {}), series, questions: [{ prompt, answer }] } }
}

export function tryGenerateEquationWorksheet(type: string, count: number, rng: Rng, variant?: string) {
  if (type === GRAPHS) return Array.from({ length: count }, () => graph(rng, variant))
  if (type === 'equations-systeme' && (variant === 'combinaison' || variant === 'choix')) {
    const methods = variant === 'combinaison' ? [generateSystemAddition] : shuffle(rng, [generateSystemSubstitution, generateSystemAddition])
    return Array.from({ length: count }, (_, i) => methods[i % methods.length]!(rng))
  }
  const banks: Record<string, readonly Template[] | undefined> = {
    [PROBLEMS]: variant === 'comparaison' ? comparisons : variant === 'fractions' ? partProblems : variant === 'deux' ? systems : variant === 'surfaces' ? surfaces : basicProblems,
    [QUADRATICS]: variant === 'viete' ? viete : quadratics,
    [FORMULA_ISOLATION]: formulas,
    'equations-simple': variant === 'variees' ? inverse : undefined,
    'equations-deux-cotes': variant === 'parentheses' ? parentheses : variant === 'revisions' ? [...inverse, ...parentheses, ...fractions] : undefined,
    'equations-fractions': variant === 'denoms' ? fractions : variant === 'revisions' ? [...fractions, ...parentheses] : undefined,
  }
  const templates = banks[type]
  if (!templates) return undefined
  const order = shuffle(rng, templates)
  return Array.from({ length: count }, (_, index) => {
    const a = int(rng, 5, 8), b = int(rng, 2, 4), c = int(rng, 2, 4)
    return order[index % order.length]!({ x: int(rng, 2, 10), y: int(rng, 2, 10), a, b, c })
  })
}
