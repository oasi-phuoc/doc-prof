import { FRACTION_DENOMINATOR_VARIANTS, FRACTION_STRIPS, FRACTION_STRIP_VARIANTS } from './fraction-exercises'
import { comparisonTypes, portraitComparisonVariants, selectionComparisonVariants } from './comparison'
import { calcBound, distinctRangeValues, noWorksheetValues, roundToPlaces, type NumberRange } from './difficulty'
import { ARITHMETIC_COLUMN_VARIANTS, ARITHMETIC_LINE_VARIANTS, fmt } from './column-arith'
import { countingItems, countingTypes, NUMBER_LINE_COUNTING_VARIANTS, NUMBER_WRITING_VARIANTS } from './counting'
import { doughVariants, measurementTypes } from './measurement-pictures'
import { DECIMAL_UNIT_BOUNDS } from './number-intervals'
import { PERCENTAGE_GRID, PERCENTAGE_GRID_VARIANTS, PERCENTAGE_MISSING, PERCENTAGE_MISSING_VARIANTS, PERCENTAGE_NOTION, PERCENTAGE_NOTION_VARIANTS } from './percentage-practice'
import { CHART_DRAW, CHART_DRAW_VARIANTS } from './reading-chart-practice'
import { PROPERTY_COMPENSATION, PROPERTY_COMPENSATION_VARIANTS, PROPERTY_DISTRIBUTION, PROPERTY_DISTRIBUTION_VARIANTS, PROPERTY_GROUPING, PROPERTY_GROUPING_VARIANTS, PROPERTY_GRID_VARIANTS, PROPERTY_IDENTITIES, PROPERTY_IDENTITIES_VARIANTS, PROPERTY_SPLIT_GRID } from './operation-properties'
import { PYTHAGORAS_HYPOTENUSE, PYTHAGORAS_LEG, PYTHAGORAS_LENGTH_VARIANTS } from './pythagoras'
import { POWER_MISSING, POWER_MISSING_VARIANTS, POWER_NOTATION, POWER_NOTATION_VARIANTS, POWER_ROOT_BOUNDS, PRIORITIES_EXERCISE } from './power-practice'
import { PRIORITY_CALCULATION_VARIANTS } from './priority-calculation-templates'
import { PRIORITY_PLACE_GROUPS, PRIORITY_REWRITE } from './priority-calculation'
import { ROOT_BOUNDS_VARIANTS, ROOT_CALCULATE, ROOT_CALCULATE_VARIANTS, ROOT_NOTATION, ROOT_NOTATION_VARIANTS } from './root-practice'
import { REDUCTION_EXERCISE, reductionVariants } from './reduction-practice'
import { expressionEvaluationVariants } from './evaluate-expressions'
import { algebraWorksheetVariants } from './algebra-worksheet'
import { proportionWorksheetVariants } from './proportion-worksheet'
import { equationWorksheetVariants } from './equation-worksheet'
import { chartSituationVariants } from './chart-situations'
import { functionExerciseVariants } from './function-exercises'
import { NUMBER_RIDDLE_INSTRUCTION, NUMBER_RIDDLE_MAX_QUESTIONS, numberRiddle, numberRiddleOrder } from './number-riddles'
import { int, pick, shuffle, type Rng } from './rng'
import type { Difficulty, MathItem } from './types'
import { MULTIPLICATION_DESSERT_VARIANTS, MULTIPLICATION_GRID_VARIANTS, MULTIPLICATION_IMAGE_VARIANTS, pictureMathTypes } from './arithmetic-pictures'
import { ILLUSTRATED_DIVISION, ILLUSTRATED_DIVISION_VARIANTS } from './illustrated-division'
import { COMMON_NUMBER_LISTS } from './common-number-lists'
import { PARK_PERIMETER, PARK_PERIMETER_VARIANTS } from './park-perimeter'
import { MEASUREMENT_RULER, RULER_START_VARIANTS } from './guided-practice'
import { COMPLETE_SOLID_PLAN, SIDE_VIEW } from './spatial-reasoning'
import { PERIMETER_CIRCLE, PERIMETER_CIRCLE_VARIANTS, PERIMETER_FIGURES, PERIMETER_FIGURE_VARIANTS, PERIMETER_MISSING } from './mesures'

export const BASE_TEN_EXCHANGES = 'nombres-echanges-base-dix'
export const NUMBER_TAGS = 'nombres-associer-ecritures'
export const THROWING_GAME = 'nombres-jeu-de-lancers'
export const THROWING_GAME_MAX_QUESTIONS = 4
export const NUMBER_RIDDLES = 'nombres-qui-suis-je'
export const LARGE_COLLECTIONS = 'nombres-compter-en-images'
export const SQUARE_COLLECTION_MAX_SIDE = 20
export const COMPARISON_WORKSHOP = 'nombres-atelier-comparaison'
export const COLOR_BEAMS_MAX_DISCS = 4
export const COLOR_BEAMS_MIN_NUMBERS = 8
export const COLOR_BEAMS_DEFAULT_NUMBERS = 12
export const COLOR_BEAMS_MAX_NUMBERS = 20
export const COLOR_BEAMS_MIN_CONNECTIONS = 10
export const NUMBER_PLACEMENT_MAX_QUESTIONS = 6
export const COMPARISON_NUMBER_COUNTS = [2, 3, 4, 5, 6, 7, 8] as const
export const SORT_NUMBERS = `${COMPARISON_WORKSHOP}-ranger`
export const FIND_EXTREME = `${COMPARISON_WORKSHOP}-extremes`
export const COMPARISON_BOUNDS = `${COMPARISON_WORKSHOP}-encadrer-10`
export const LEGACY_COMPARISON_HUNDREDS_BOUNDS = `${COMPARISON_WORKSHOP}-encadrer-100`
const COMBINE_DIGITS_INSTRUCTION = 'Utilise chacune des neuf cartes une fois. Compose trois nombres qui se suivent.'
const FROG_COLORING_INSTRUCTION = 'Colorie chaque mouche avec la couleur de sa grenouille.'
export const FROG_COLORS = [
  { name: 'verte', color: '#5fad54' },
  { name: 'bleue', color: '#35a5d0' },
  { name: 'jaune', color: '#e8ba26' },
] as const
export const NUMBER_LINE = 'nombres-droite-graduee'
export const DECIMAL_NUMBER_LINE = 'decimaux-droite-graduee'
export const DECIMAL_SURFACES = 'decimaux-surfaces'
export const DECIMAL_SURFACE_VARIANTS = {
  lire: 'Lire la surface coloriée',
  fraction: 'Colorier à partir d’une fraction',
  decimal: 'Colorier à partir d’un décimal',
} as const
export const isNumberLineWorkshop = (type: string) => type === NUMBER_LINE || type === DECIMAL_NUMBER_LINE
export const isDecimalClueLine = (type: string, variant?: string) =>
  type === DECIMAL_NUMBER_LINE && (variant === 'bulles' || variant === 'ecart')
const lineVariants = { fleches: 'Lire les flèches', bulles: 'Complète les bulles', ecart: 'L’écart entre les graduations',
  intervalles: 'Colorier les intervalles', traits: 'Colorier les graduations' }
export const NUMBER_SEQUENCE = 'nombres-suite'
const NUMBER_SEQUENCE_LENGTH = 6
export const NUMBER_SEQUENCES_TOPIC = 'suites-nombres'
export const NUMBER_DECOMPOSITION = 'nombres-decompose'
export const SEQUENCE_STEP_DISPLAYS = { texte: 'De 1 en 1', signe: '+1 / −1', aucun: 'Masqué' } as const
export type SequenceStepDisplay = keyof typeof SEQUENCE_STEP_DISPLAYS
export const sequenceValues = (first: number, step: number, length = NUMBER_SEQUENCE_LENGTH) =>
  Array.from({ length }, (_, index) => roundToPlaces(first + index * step, 6))
export const sequenceStepLimit = (difficulty: Difficulty, range?: NumberRange) =>
  Math.min(100, Math.floor((range ? Math.floor(range.max) - Math.ceil(range.min) : calcBound(difficulty)) / (NUMBER_SEQUENCE_LENGTH - 1)))
export const COMPARISON_WORKSHOP_EXERCISES = {
  faisceaux: 'Faisceaux de couleurs', place: 'Chaque nombre à sa place', combine: 'Combiner des chiffres',
  'encadrer-10': 'Encadrer', 'encadrer-100': 'Encadrer par 100',
  grenouilles: 'Les grenouilles ont faim', entre: 'Un nombre entre deux',
  classer: 'Nombres à classer', ranger: 'Ranger les nombres', extremes: 'Plus petit ou plus grand',
} as const
export const NUMERACY_VARIANTS = {
  [PERIMETER_FIGURES]: PERIMETER_FIGURE_VARIANTS,
  [PERIMETER_MISSING]: PERIMETER_FIGURE_VARIANTS,
  [PERIMETER_CIRCLE]: PERIMETER_CIRCLE_VARIANTS,
  [SIDE_VIEW]: { cote: 'De côté', dessus: 'De dessus' },
  [COMPLETE_SOLID_PLAN]: { completer: 'Compléter le plan', dessiner: 'Dessiner le solide' },
  [MEASUREMENT_RULER]: RULER_START_VARIANTS,
  'addition-ligne': ARITHMETIC_LINE_VARIANTS,
  'soustraction-ligne': ARITHMETIC_LINE_VARIANTS,
  'multiplication-ligne': ARITHMETIC_LINE_VARIANTS,
  'division-ligne': ARITHMETIC_LINE_VARIANTS,
  'multiplication-colonne': ARITHMETIC_COLUMN_VARIANTS,
  'multiplication-2chiffres': ARITHMETIC_COLUMN_VARIANTS,
  'division-colonne': ARITHMETIC_COLUMN_VARIANTS,
  [COMMON_NUMBER_LISTS]: { multiples: 'PPMC · Multiples', diviseurs: 'PGDC · Diviseurs' },
  'multiples-reconnaitre': { multiples: 'Reconnaître un multiple', diviseurs: 'Reconnaître un diviseur' },
  [FRACTION_STRIPS]: FRACTION_STRIP_VARIANTS,
  ['fractions-add']: FRACTION_DENOMINATOR_VARIANTS,
  ['fractions-sub']: FRACTION_DENOMINATOR_VARIANTS,
  ['fractions-mul']: FRACTION_DENOMINATOR_VARIANTS,
  ['fractions-div']: FRACTION_DENOMINATOR_VARIANTS,
  [BASE_TEN_EXCHANGES]: { blocs: 'Compter les pièces', argent: 'Échanger des billets et des pièces', somme: 'Somme des billets et des pièces' },
  [NUMBER_DECOMPOSITION]: { guidee: 'Aide sous les nombres', ligne: 'Exemple puis un seul trait' },
  [NUMBER_LINE]: lineVariants,
  [DECIMAL_NUMBER_LINE]: lineVariants,
  [DECIMAL_UNIT_BOUNDS]: { unite: 'À l’unité', dixieme: 'Au dixième' },
  [DECIMAL_SURFACES]: DECIMAL_SURFACE_VARIANTS,
  [PERCENTAGE_GRID]: PERCENTAGE_GRID_VARIANTS,
  [PERCENTAGE_NOTION]: PERCENTAGE_NOTION_VARIANTS,
  [PERCENTAGE_MISSING]: PERCENTAGE_MISSING_VARIANTS,
  [POWER_NOTATION]: POWER_NOTATION_VARIANTS,
  [POWER_MISSING]: POWER_MISSING_VARIANTS,
  [ROOT_CALCULATE]: ROOT_CALCULATE_VARIANTS,
  [ROOT_NOTATION]: ROOT_NOTATION_VARIANTS,
  [POWER_ROOT_BOUNDS]: ROOT_BOUNDS_VARIANTS,
  [PRIORITIES_EXERCISE]: PRIORITY_CALCULATION_VARIANTS,
  [PRIORITY_REWRITE]: PRIORITY_CALCULATION_VARIANTS,
  [PRIORITY_PLACE_GROUPS]: PRIORITY_CALCULATION_VARIANTS,
  ...algebraWorksheetVariants,
  [REDUCTION_EXERCISE]: reductionVariants,
  'expressions-substituer': expressionEvaluationVariants,
  'expressions-evaluer-2var': expressionEvaluationVariants,
  'expressions-evaluer-3var': expressionEvaluationVariants,
  ...proportionWorksheetVariants,
  ...equationWorksheetVariants,
  ...chartSituationVariants,
  ...functionExerciseVariants,
  [PYTHAGORAS_HYPOTENUSE]: PYTHAGORAS_LENGTH_VARIANTS,
  [PYTHAGORAS_LEG]: PYTHAGORAS_LENGTH_VARIANTS,
  [CHART_DRAW]: CHART_DRAW_VARIANTS,
  [PROPERTY_GROUPING]: PROPERTY_GROUPING_VARIANTS,
  [PROPERTY_SPLIT_GRID]: PROPERTY_GRID_VARIANTS,
  [PROPERTY_DISTRIBUTION]: PROPERTY_DISTRIBUTION_VARIANTS,
  [PROPERTY_IDENTITIES]: PROPERTY_IDENTITIES_VARIANTS,
  [PROPERTY_COMPENSATION]: PROPERTY_COMPENSATION_VARIANTS,
  [countingTypes.write]: NUMBER_WRITING_VARIANTS,
  [SORT_NUMBERS]: { croissant: 'Du plus petit au plus grand', decroissant: 'Du plus grand au plus petit' },
  [FIND_EXTREME]: { petit: 'Le plus petit', grand: 'Le plus grand' },
  [COMPARISON_BOUNDS]: { 'encadrer-10': 'Par 10', 'encadrer-100': 'Par 100' },
  [comparisonTypes.girls]: portraitComparisonVariants,
  [comparisonTypes.bricks]: selectionComparisonVariants,
  [comparisonTypes.bags]: selectionComparisonVariants,
  [measurementTypes.dough]: doughVariants,
  [pictureMathTypes.multiplicationImages]: MULTIPLICATION_IMAGE_VARIANTS,
  [pictureMathTypes.grids]: MULTIPLICATION_GRID_VARIANTS,
  [pictureMathTypes.dessertTrays]: MULTIPLICATION_DESSERT_VARIANTS,
  [ILLUSTRATED_DIVISION]: ILLUSTRATED_DIVISION_VARIANTS,
  [PARK_PERIMETER]: PARK_PERIMETER_VARIANTS,
} as const
export type NumeracyVariantType = keyof typeof NUMERACY_VARIANTS

type Chip = { text: string; color?: string; match?: boolean; pair?: number }
type PromptRow = { text: string; answer: string }
export type NumberWorkshop =
  | { kind:'sequence'; step:number; values:number[]; clues:number[]; stepDisplay?: SequenceStepDisplay }
  | { kind:'axis'; variant:string; start:number; step:number; divisions:number; major:number; marks:number[]; decimalScale?: number }
  | { kind:'base-ten'; amount:[number,number,number]; money:boolean; exchange:boolean }
  | { kind:'collection'; subject:'moutons'|'carres'|'billes'|'feuilles'; number:number; rows?:number; columns?:number }
  | { kind:'throws'; players:{ name:string; tokens:[number,number,number] }[] }
  | { kind:'tags'; number:number; options:Chip[] }
  | { kind: 'bounds'; step: 10 | 100; number: number; lower: number; upper: number }
  | { kind: 'between'; lower: number; upper: number; ascending: boolean; answer: number }
  | { kind: 'classification'; ranges: readonly { min: number; max: number }[]; numbers: readonly number[] }
  | { kind: 'sort'; numbers: readonly number[]; ascending: boolean; plainNumbers?: boolean }
  | { kind: 'extreme'; numbers: readonly number[]; greatest: boolean; color: string }
  | { kind:'group'; riddle?: true; riddleModel?: number; title?:string; prompt?:string; clues?:string[]; options:Chip[]; rows?:PromptRow[]; circle?:boolean; beamPalette?: readonly string[]; frogs?:boolean; consecutiveNumbers?: string[] }

export function squareCollection(number: number, rows = 13, columns = 20) {
  return { kind: 'collection', subject: 'carres', rows, columns, number: Math.min(number, rows * columns) } as const
}

export function isNumberWorkshop(type:string) {
  return isComparisonWorkshop(type) ||
    [BASE_TEN_EXCHANGES, NUMBER_LINE, DECIMAL_NUMBER_LINE, NUMBER_TAGS, THROWING_GAME, NUMBER_RIDDLES, LARGE_COLLECTIONS, NUMBER_SEQUENCE].includes(type)
}

export function comparisonWorkshopExercise(variant: string) {
  return `${COMPARISON_WORKSHOP}-${variant}`
}

export function comparisonWorkshopVariant(type: string, variant?: string) {
  if (type === COMPARISON_WORKSHOP) return variant ?? 'faisceaux'
  if (type === COMPARISON_BOUNDS && variant === 'encadrer-100') return variant
  if (!type.startsWith(`${COMPARISON_WORKSHOP}-`)) return undefined
  const key = type.slice(COMPARISON_WORKSHOP.length + 1)
  // Le catalogue ne propose plus les nombres tachés. Les fiches enregistrées gardent leur rendu.
  return key === 'encadrer' || key === 'taches' || Object.hasOwn(COMPARISON_WORKSHOP_EXERCISES, key) ? key : undefined
}

export function comparisonNumberCount(variant: 'ranger' | 'extremes', value?: number): number {
  return COMPARISON_NUMBER_COUNTS.find(count => count === value) ?? (variant === 'ranger' ? 6 : 3)
}

export function numberBounds(number: number, step: 10 | 100) {
  const lower = Math.floor(number / step) * step
  return { number, lower, upper: lower + step }
}

export function isComparisonWorkshop(type: string) {
  return comparisonWorkshopVariant(type) !== undefined
}

export function colorBeamsVariant(type: string, variant?: string) {
  return comparisonWorkshopVariant(type, variant) === 'faisceaux'
}

export function colorBeamsNumberCount(value = COLOR_BEAMS_DEFAULT_NUMBERS) {
  if (!Number.isFinite(value)) return COLOR_BEAMS_DEFAULT_NUMBERS
  return Math.max(COLOR_BEAMS_MIN_NUMBERS, Math.min(COLOR_BEAMS_MAX_NUMBERS, Math.round(value)))
}

const numberWorkshopEditableTypes = new Set([
  BASE_TEN_EXCHANGES, NUMBER_TAGS, THROWING_GAME, LARGE_COLLECTIONS, NUMBER_RIDDLES, NUMBER_SEQUENCE,
])
const numberWorkshopEditableVariants = new Set(['faisceaux', 'place', 'combine', 'encadrer-10', 'encadrer-100', 'grenouilles', 'entre', 'classer', 'ranger', 'extremes'])
export function hasNumberWorkshopFields(type: string) {
  return isNumberLineWorkshop(type) || numberWorkshopEditableTypes.has(type) || numberWorkshopEditableVariants.has(comparisonWorkshopVariant(type) ?? '')
}

const colors = ['#15916a','#dd4153','#1879be','#d79408','#8a57b4']
const beamColors = ['Vert', 'Rouge', 'Bleu', 'Orange', 'Violet'].map((name, index) => ({ name, value: colors[index]! }))
const extremeColors = [
  { name: 'en vert', value: '#92d1a9' }, { name: 'en rose', value: '#ed9bb0' },
  { name: 'en bleu', value: '#99c8ec' }, { name: 'en jaune', value: '#f4d880' },
  { name: 'en violet', value: '#c9a9e6' },
]
const beamGaps = [100, 10, 1]
const options = (numbers:readonly number[]) => numbers.map(number => ({text:String(number)}))
const rows = (entries:readonly [string,number|string][]) => entries.map(([text,answer]) => ({text,answer:String(answer)}))

export function beamConnections({ options, beamPalette }: Extract<NumberWorkshop, { kind: 'group' }>) {
  const palette = beamPalette ?? beamGaps.map((_, pair) => options.find(option => option.pair === pair)?.color)
  const connections: { from: number; to: number; color: string }[] = []
  for (const [from, start] of options.entries()) {
    for (let to = from + 1; to < options.length; to++) {
      const index = beamGaps.indexOf(Math.abs(Number(start.text) - Number(options[to]!.text)))
      if (index >= 0) connections.push({ from, to, color: palette[index] ?? colors[index]! })
    }
  }
  return connections
}

export function classifyNumbers({ ranges, numbers }: Extract<NumberWorkshop, { kind: 'classification' }>) {
  const groups = ranges.map(({ min, max }) => numbers.filter(number => min <= number && number <= max))
  return { groups, outside: numbers.filter(number => !groups.some(group => group.includes(number))) }
}

export function sortedWorkshopNumbers({ numbers, ascending }: Extract<NumberWorkshop, { kind: 'sort' }>) {
  return numbers.toSorted((a, b) => ascending ? a - b : b - a)
}

export function extremeWorkshopNumber({ numbers, greatest }: Extract<NumberWorkshop, { kind: 'extreme' }>) {
  return greatest ? Math.max(...numbers) : Math.min(...numbers)
}

function comparison(variant: string, rng: Rng, palette: typeof beamColors, numbersPerDisc: number): NumberWorkshop {
  const n = int(rng,180,650)
  if (variant==='faisceaux') {
    const values = [n]
    // Les trois écarts successifs donnent huit sommets reliés par douze traits.
    for (const gap of beamGaps) {
      const delta = rng() < .5 ? gap : -gap
      values.push(...values.map(value => value + delta))
    }
    const more = shuffle(rng, Array.from({ length: 261 }, (_, i) => n - 130 + i).filter(value => !values.includes(value)))
    values.push(...more.slice(0, numbersPerDisc - values.length))
    return { kind: 'group', circle: true, beamPalette: palette.map(color => color.value), options: options(shuffle(rng, values)) }
  }
  if (variant==='place') {
    const values = [n,n+47,n+92,n+133,n+207]
    return {kind:'group',prompt:'Place chaque nombre une seule fois dans une case.',
      options:options(shuffle(rng,values)),
      rows:rows(shuffle(rng,[
        [`est plus petit que ${n+20}.`,values[0]!],[`se trouve juste avant ${n+48}.`,values[1]!],
        [`est plus petit que ${n+105}.`,values[2]!],[`est entre ${n+60} et ${n+140}.`,values[3]!],
        [`est plus grand que ${n+90}.`,values[4]!],
      ] as [string,number][])) }
  }
  if (variant==='combine') {
    const first=int(rng,11,89)*10+int(rng,0,7)
    const values=[first,first+1,first+2]
    return { kind: 'group', consecutiveNumbers: values.map(String),
      options: shuffle(rng, values.join('').split('')).map(text => ({ text })) }
  }
  if (variant==='encadrer') {
    const gap = rng()<.5 ? 10 : 100
    const example=Math.floor(n/gap)*gap
    const values=Array.from({length:5},()=>int(rng,10,89)*10+int(rng,1,9))
    return {kind:'group',prompt:`Encadre par les deux graduations les plus proches. La droite avance de ${gap} en ${gap}.`,
      clues:[`0, ${gap}, ${2*gap}, ${3*gap}…`,`Exemple   ${example} < ${example+1} < ${example+gap}`],options:[],
      rows:rows(values.map(value=>[`… < ${value} < …`,`${Math.floor(value/gap)*gap} < ${value} < ${(Math.floor(value/gap)+1)*gap}`]))}
  }
  if (variant==='grenouilles') {
    const limits = shuffle(rng, [
      [10 * int(rng, 12, 19), 10 * int(rng, 24, 30)],
      [10 * int(rng, 36, 43), 10 * int(rng, 48, 55)],
      [10 * int(rng, 62, 69), 10 * int(rng, 75, 85)],
    ] as const)
    const outside = Array.from({ length: 900 }, (_, i) => i + 100)
      .filter(value => !limits.some(([a, b]) => value >= a && value <= b))
    const inside = limits.flatMap(([a, b]) =>
      shuffle(rng, Array.from({ length: b - a - 1 }, (_, i) => a + i + 1)).slice(0, 4))
    const nums = [...shuffle(rng, outside).slice(0, 6), ...inside]
    return { kind: 'group', frogs: true,
      clues: limits.map(([lower, upper], index) => `Grenouille ${FROG_COLORS[index]!.name} · entre ${lower} et ${upper}`),
      options: shuffle(rng, nums).map(value => ({
        text: String(value), color: FROG_COLORS[limits.findIndex(([lower, upper]) => lower < value && value < upper)]?.color,
      })) }
  }
  if (variant==='entre') {
    const upper = n + int(rng, 2, 18)
    return { kind: 'between', lower: n, upper, ascending: rng() < .5, answer: int(rng, n + 1, upper - 1) }
  }
  if (variant==='classer') {
    const left = { min: n, max: n + int(rng, 18, 32) }
    const rightMin = left.max + int(rng, 12, 24)
    const right = { min: rightMin, max: rightMin + int(rng, 18, 32) }
    const ranges = [left, right]
    const inside = ranges.flatMap(({ min, max }) => [
      min, ...shuffle(rng, Array.from({ length: max - min - 1 }, (_, i) => min + i + 1)).slice(0, 2), max,
    ])
    const outside = [left.min - int(rng, 1, 9), int(rng, left.max + 1, right.min - 1), right.max + int(rng, 1, 9)]
    return { kind: 'classification', ranges, numbers: shuffle(rng, [...inside, ...outside]) }
  }
  if (variant==='taches') {
    const templates:readonly [string,string,string][]=[['3●2','4●1','4●1'],['7●4','7●9','Impossible'],['9●','1●0','1●0'],['42●','43●','43●'],['●97','8●2','Impossible']]
    const [a,b,answer]=pick(rng,templates)
    return {kind:'group',prompt:'Compare les nombres malgré les taches. Entoure le plus grand si tu peux. Sinon, écris « impossible ».',options:[a,b].map(text=>({text,match:text===answer})),rows:answer==='Impossible'?rows([['Peux-tu répondre ?',answer]]):undefined}
  }
  return comparison('place', rng, palette, numbersPerDisc)
}

export function numberWorkshopAnswer(data:NumberWorkshop):string {
  switch(data.kind) {
    case 'sequence':return data.values.filter((_,i)=>!data.clues.includes(i)).map(fmt).join(' · ')
    case 'axis':return data.marks.map(value => fmt(value / (data.decimalScale ?? 1))).join(' · ')
    case 'base-ten':return String(data.amount[0]*100+data.amount[1]*10+data.amount[2])
    case 'collection':return String(data.number)
    case 'throws': return data.players.map(({tokens:[a,b,c]})=>a*100+b*10+c).join(' · ')
    case 'tags': return data.options.filter(option => option.match).map(option => option.text).join(' · ')
    case 'bounds': return `${data.lower} < ${data.number} < ${data.upper}`
    case 'between': return String(data.answer)
    case 'sort': return sortedWorkshopNumbers(data).join(data.ascending ? ' < ' : ' > ')
    case 'extreme': return String(extremeWorkshopNumber(data))
    case 'classification': {
      const { groups, outside } = classifyNumbers(data)
      return [...groups, outside].map(group => group.join(', ')).join(' · ')
    }
    case 'group': {
      if (data.circle) return beamConnections(data).map(({ from, to }) => `${data.options[from]!.text} – ${data.options[to]!.text}`).join(' · ')
      return data.consecutiveNumbers?.join(' < ') || data.rows?.map(({answer})=>answer).join(' · ') || data.options.filter(option=>option.match||option.color).map(option=>option.text).join(' · ') || 'Voir le corrigé.'
    }
  }
}

export function numeracyItems(type:string,count:number,rng:Rng,variant?:string,increment?:number,beamNumberCount?:number,
  configuredComparisonNumberCount?: number, comparisonPlainNumbers?: boolean, difficulty: Difficulty = 'moyen',
  range?: NumberRange, decimalLineKnownCount?: number): { instruction:string; items:MathItem[] } | undefined {
  if(!isNumberWorkshop(type))return undefined
  const axis = isNumberLineWorkshop(type)
  const decimalLine = type === DECIMAL_NUMBER_LINE
  const precisionOffset = decimalLine ? int(rng, 0, 1) : 0
  if (axis && (variant === 'bulles' || variant === 'ecart')) {
    const { type: countingType, instruction } = NUMBER_LINE_COUNTING_VARIANTS[variant]
    return { instruction: decimalLine && variant === 'bulles' ? 'Observez les nombres déjà écrits. Complétez les bulles vides.' : instruction,
      items: countingItems(countingType, count, rng, undefined, range, undefined, undefined, decimalLine, decimalLineKnownCount) ?? [] }
  }
  const max = range?.max ?? calcBound(difficulty)
  const min = range?.min ?? 0
  const selected = comparisonWorkshopVariant(type, variant) ?? variant ?? (axis ? 'fleches' : 'blocs')
  const boundsStep = selected === 'encadrer-10' ? 10 : selected === 'encadrer-100' ? 100 : undefined
  const integerMin = Math.ceil(min)
  const boundsMax = boundsStep ? Math.floor(max / boundsStep) * boundsStep - 1 : 0
  const boundsNumbers = boundsStep && distinctRangeValues(rng, count * 2, Math.max(1, integerMin), boundsMax)
    .filter(value => value % boundsStep !== 0)
  const beams = colorBeamsVariant(type, selected)
  const numbersPerDisc = colorBeamsNumberCount(beamNumberCount)
  const palette = beams ? shuffle(rng, beamColors).slice(0, beamGaps.length) : beamColors
  const ascending = variant !== 'decroissant'
  const greatest = variant === 'grand'
  const extremeColor = selected === 'extremes' ? pick(rng, extremeColors) : undefined
  const riddles = type === NUMBER_RIDDLES ? numberRiddleOrder(rng) : undefined
  const scale = 10 ** (type === NUMBER_SEQUENCE && range?.decimals ? range.places ?? 1 : 0)
  const sequenceMin = Math.ceil(min * scale - 1e-9)
  const sequenceMax = Math.floor(max * scale + 1e-9)
  const intervals = NUMBER_SEQUENCE_LENGTH - 1
  const stepLimit = Math.min(100 * scale, Math.floor((sequenceMax - sequenceMin) / intervals))
  const usualSteps = [1, 2, 3, 4, 5, 6, 10, 25, 50, 100].map(step => step * scale).filter(step => step <= stepLimit)
  const mixedSteps = type === NUMBER_SEQUENCE && increment == null && stepLimit > 0 ? shuffle(rng, [
    ...shuffle(rng, usualSteps).slice(0, count),
    ...distinctRangeValues(rng, count + usualSteps.length, 1, stepLimit)
      .filter(step => !usualSteps.includes(step)).slice(0, Math.max(0, count - usualSteps.length)),
  ]) : []
  const firstDirection = type === NUMBER_SEQUENCE && rng() < .5 ? -1 : 1
  const directions = type === NUMBER_SEQUENCE
    ? shuffle(rng, Array.from({ length: count }, (_, i) => i % 2 ? -firstDirection : firstDirection)) : []
  const make=(i:number):NumberWorkshop | undefined=>{
    if (boundsStep && boundsNumbers) {
      if (!boundsNumbers.length) return
      return { kind: 'bounds', step: boundsStep, ...numberBounds(boundsNumbers[i % boundsNumbers.length]!, boundsStep) }
    }
    if (type === NUMBER_SEQUENCE) {
      if (stepLimit < 1) return
      const magnitude = increment == null ? mixedSteps[i % mixedSteps.length]!
        : Math.max(1, Math.min(stepLimit, Math.round(increment * scale)))
      const step = magnitude * directions[i]!
      const low = int(rng, sequenceMin, sequenceMax - intervals * magnitude)
      const start = step < 0 ? low + intervals * magnitude : low
      const visible = int(rng, 0, intervals - 1)
      return { kind: 'sequence', step: step / scale, values: sequenceValues(start / scale, step / scale),
        clues: [visible, visible + 1] }
    }
    if (axis) {
      const decimalScale = decimalLine ? range ? 10 ** (range.decimals ? range.places ?? 2 : 0)
        : (i + precisionOffset) % 2 ? 100 : 10 : undefined
      const divisions=selected==='intervalles'?12:selected==='traits'?50:28
      const steps=selected==='intervalles'?[2,5,10,20,50,100]:selected==='traits'?[1,2,5,10,20,50]:[1,1,2,5,10,20,50,100]
      const axisSteps = decimalScale && (!range || range.decimals) ? (selected === 'intervalles' ? [2, 5, 10] : [1, 2, 5, 10]) : steps
      const low = min * (decimalScale ?? 1)
      const high = max * (decimalScale ?? 1)
      const available = decimalScale && !range ? axisSteps
        : axisSteps.filter(step => Math.ceil(low / step - 1e-9) + divisions <= Math.floor(high / step + 1e-9))
      if (!available.length) return
      const step=pick(rng,available)
      const start = decimalScale && !range ? decimalScale * int(rng, 1, 8) + step * int(rng, 0, 8)
        : step * int(rng, Math.ceil(low / step - 1e-9), Math.floor(high / step + 1e-9) - divisions)
      const marks=selected==='intervalles'?shuffle(rng,[1,2,3,4,5,6,7,8,9,10]).slice(0,5).map(v=>start+v*step+int(rng,1,step-1)):
        selected==='traits'?shuffle(rng,Array.from({length:divisions-3},(_,i)=>i+2)).slice(0,5).map(v=>start+v*step):
          [start+int(rng,3,11)*step,start+int(rng,16,25)*step]
      return {kind:'axis',variant:selected,start,step,divisions,major:selected==='traits'?10:selected==='intervalles'?2:10,marks,decimalScale}
    }
    if (type === LARGE_COLLECTIONS) return squareCollection(int(rng, 113, 194))
    if(type===BASE_TEN_EXCHANGES){
      const money = selected === 'argent' || selected === 'somme'
      const exchange = selected === 'argent'
      const amount: [number, number, number] = money
        ? [int(rng, 1, 5), int(rng, exchange ? 10 : 1, 17), int(rng, 8, 22)]
        : [int(rng, 1, 8), int(rng, 1, 8), int(rng, 1, 8)]
      return { kind: 'base-ten', amount, money, exchange }
    }
    if(type===THROWING_GAME){
      const values=shuffle(rng,Array.from({length:75},(_,i)=>123+11*i)).slice(0,4)
      return {kind:'throws',players:shuffle(rng,['Laura','Charlie','Mirka','Léo']).map((name,j)=>{
        const value=values[j]!
        return {name,tokens:[Math.floor(value/100),Math.floor(value/10)%10,value%10]}
      })}
    }
    if(type===NUMBER_TAGS){
      const a=int(rng,2,8),b=int(rng,1,8),c=int(rng,1,8)
      return {kind:'tags',number:100*a+10*b+c,
        options:shuffle(rng,[{text:`${a*100} + ${b*10} + ${c}`,match:true},{text:`${a*10+b} dizaines et ${c} unités`,match:true},
          {text:`${a} centaines, ${c} dizaines et ${b+1} unités`,match:false}])}
    }
    if (riddles) return numberRiddle(rng, riddles[i % riddles.length]!)
    if (selected === 'ranger' || selected === 'extremes') {
      const length = comparisonNumberCount(selected, configuredComparisonNumberCount)
      const numbers = distinctRangeValues(rng, length, min, max)
      if (numbers.length < 2) return
      return selected === 'ranger' ? { kind: 'sort', numbers, ascending, plainNumbers: comparisonPlainNumbers }
        : { kind: 'extreme', numbers, greatest, color: extremeColor!.value }
    }
    return comparison(selected,rng,palette,numbersPerDisc)
  }
  const instruction = beams ? `Relie tous les nombres dont l’écart est indiqué. Un nombre peut avoir plusieurs traits. ${palette.map(({ name }, index) => `${name} pour ${beamGaps[index]} d’écart.`).join(' ')}`
    : selected === 'combine' ? COMBINE_DIGITS_INSTRUCTION
    : selected === 'grenouilles' ? FROG_COLORING_INSTRUCTION
    : selected === 'entre' ? 'Écris un nombre entier entre les deux nombres donnés.'
    : selected === 'classer' ? 'Écris les nombres dans la bulle qui convient. Laisse de côté ceux qui ne vont dans aucune bulle.'
    : selected === 'ranger' ? `Range les nombres ${ascending ? 'du plus petit au plus grand' : 'du plus grand au plus petit'}.`
    : extremeColor ? `Colorie ${extremeColor.name} la case du ${greatest ? 'plus grand' : 'plus petit'} nombre.`
    : boundsStep ? `Encadre chaque nombre entre les deux ${boundsStep === 10 ? 'dizaines' : 'centaines'} qui l’entourent.`
    : type===NUMBER_RIDDLES ? NUMBER_RIDDLE_INSTRUCTION : type===NUMBER_SEQUENCE?'Complète les suites.':axis ?
    selected==='intervalles'?'Coloriez l’intervalle de chaque nombre avec sa couleur.':
      selected==='traits'?'Coloriez la graduation de chaque nombre avec sa couleur.':'Écrivez les nombres indiqués par les flèches.':''
  const maximum = type === LARGE_COLLECTIONS ? 1 : beams ? COLOR_BEAMS_MAX_DISCS
    : type === THROWING_GAME ? THROWING_GAME_MAX_QUESTIONS
      : type === NUMBER_RIDDLES ? NUMBER_RIDDLE_MAX_QUESTIONS
        : selected === 'place' ? NUMBER_PLACEMENT_MAX_QUESTIONS : count
  return {instruction,items:Array.from({length: Math.min(count, maximum)},(_,i)=>{
    const numberWorkshop=make(i)
    if (!numberWorkshop) return noWorksheetValues()
    return {layout:'text',numberWorkshop,answer:numberWorkshopAnswer(numberWorkshop), ...(beams ? { hideItemNumber: true } : {})}
  })}
}
