import { formatSwissFrancs } from './money-change'
import { calcBound, roundToPlaces } from './difficulty'
import { int, type Rng } from './rng'
import type { Difficulty, MathItem } from './types'

export const SHORT_PROBLEM_HOURS = 'problemes-courts-horaires'
export const SHORT_PROBLEM_PRICES = 'problemes-courts-prix'
export const SHORT_PROBLEM_DISTANCES = 'problemes-courts-distances'

type ShortProblemType = typeof SHORT_PROBLEM_HOURS | typeof SHORT_PROBLEM_PRICES | typeof SHORT_PROBLEM_DISTANCES
export type HourQuestion = 'duration' | 'arrival' | 'departure'

type Fact = { label: string; value: string }
export type ShortProblemDiagram = {
  connector: '→' | '+'
  rows: { label?: string; facts: Fact[] }[]
}

export type ShortProblem = {
  type: ShortProblemType
  difficulty: Difficulty
  variant: number
  hourQuestion?: HourQuestion
  guided: boolean
  diagram: ShortProblemDiagram
}

type ShortProblemContext = Omit<ShortProblem, 'diagram'>
type Values = Record<string, number>
type ProblemDetails = {
  prompt: string[]
  normalText?: string
  calculation: string
  response: string
  diagram: ShortProblemDiagram
  exampleDiagram?: ShortProblemDiagram
  labels: Record<string, string>
}

export function isShortProblemType(type: string): type is ShortProblemType {
  return type === SHORT_PROBLEM_HOURS || type === SHORT_PROBLEM_PRICES || type === SHORT_PROBLEM_DISTANCES
}

const hourPrompts = [
  {
    duration: (start: string, end: string) => [`Pour une sortie scolaire, le bus part du foyer à ${start}.`,
      `Il dépose la classe au musée à ${end}.`, 'Combien de minutes les élèves passent-ils dans le bus ?'],
    arrival: (start: string, length: string) => [`Le dernier bus part de la gare à ${start}.`,
      `Il met ${length} à rejoindre le terminus.`, 'À quelle heure retrouve-t-on le bus au terminus ?'],
    departure: (end: string, length: string) => [`Le bus de la bibliothèque mobile s’installe sur la place à ${end}.`,
      `La route depuis le dépôt lui prend ${length}.`, 'À quelle heure quitte-t-il le dépôt ?'],
  },
  {
    duration: (start: string, end: string) => [`Iryna monte dans le train qui part à ${start}.`,
      `Elle descend à la gare suivante à ${end}.`, 'Combien de minutes Iryna voyage-t-elle dans le train ?'],
    arrival: (start: string, length: string) => [`Le train de livraison quitte la première gare à ${start}.`,
      `Il roule pendant ${length} sans arrêt.`, 'Quelle heure peut-on annoncer pour la réception à la gare suivante ?'],
    departure: (end: string, length: string) => [`Le train que prend Farid entre à quai à ${end}.`,
      `Le panneau indique un trajet de ${length} entre les deux gares.`, 'Quelle heure de départ figurait sur son billet ?'],
  },
  {
    duration: (start: string, end: string) => [`Le tram quitte le parc à ${start} et arrive au stade à ${end}.`,
      'Pour écrire une information aux visiteurs du stade, calculez le temps passé dans le tram. Combien de minutes indiquez-vous ?'],
    arrival: (start: string, length: string) => [`Le tram emprunte une déviation après son départ à ${start}.`,
      `Sur ce trajet, il met ${length} pour atteindre l’arrêt de la piscine.`, 'À quelle heure dessert-il la piscine ?'],
    departure: (end: string, length: string) => [`À ${end}, le tram arrive près de la patinoire avec le public du match.`,
      `Le trajet a pris ${length} depuis le centre-ville.`, 'À quelle heure le tram est-il parti du centre-ville ?'],
  },
]
const purchases = [
  { name: 'Camille', first: 'Un sandwich', second: 'Un jus',
    prompt: (first: string, second: string) => [`À la buvette, Camille choisit un sandwich à ${first} et un jus à ${second}.`, 'Combien faut-il préparer pour payer sa commande ?'] },
  { name: 'Samira', first: 'Un cahier', second: 'Un stylo',
    prompt: (first: string, second: string) => [`Pour son premier cours, Samira achète un cahier qui coûte ${first}.`, `Elle ajoute un stylo à ${second}.`, 'Quel total inscrit-elle dans son carnet de dépenses ?'] },
  { name: 'Noé', first: 'Une soupe', second: 'Un dessert',
    prompt: (first: string, second: string) => [`Au marché, la soupe est vendue à ${first} et le dessert à ${second}.`, 'Noé prend un bol de soupe et un dessert pour son repas. Combien devra-t-il payer ?'] },
] as const
const routes = [
  { start: 'École', stop: 'Parc', end: 'Piscine', context: 'La classe traverse le parc pour aller nager.', question: 'Combien de mètres les élèves parcourent-ils pour arriver à la piscine ?' },
  { start: 'Gare', stop: 'Pont', end: 'Stade', context: 'Farid vient en train au match. Il rejoint le stade à pied en passant par le pont.', question: 'Quelle distance Farid parcourt-il à pied en mètres ?' },
  { start: 'Maison', stop: 'Place', end: 'École', context: 'Olena veut connaître la longueur de son trajet quotidien. Elle passe par la place pour retrouver une amie.', question: 'Quelle est la longueur de son trajet jusqu’à l’école, en mètres ?' },
] as const

function clock(minutes: number): string {
  return `${Math.floor(minutes / 60)} h ${String(minutes % 60).padStart(2, '0')}`
}

function hours({ variant, hourQuestion = 'duration' }: ShortProblemContext, { hour, minute, duration }: Values): ProblemDetails | undefined {
  const departure = hour! * 60 + minute!
  const arrival = departure + duration!
  if (!Number.isInteger(hour) || hour! < 0 || hour! > 23 || !Number.isInteger(minute) || minute! < 0 || minute! > 59 ||
      !Number.isInteger(duration) || duration! < 1 || duration! >= 60 || arrival >= 1440) return undefined

  const journey = hourPrompts[variant]!
  const start = clock(departure)
  const end = clock(arrival)
  const beforeHour = 60 - minute!
  const afterHour = duration! - beforeHour
  const nextHour = clock(departure + beforeHour)
  const calculation = afterHour > 0
    ? `Il faut ${beforeHour} min pour arriver à ${nextHour}.\n${beforeHour} min + ${afterHour} min = ${duration} min.`
    : `${minute! + duration!} min − ${minute} min = ${duration} min.`
  const startFact = { label: 'Départ', value: start }
  const endFact = { label: 'Arrivée', value: end }
  const labels = { hour: 'Heure de départ', minute: 'Minute de départ', duration: 'Durée en min' }
  if (hourQuestion !== 'duration') {
    const findArrival = hourQuestion === 'arrival'
    const durationFact = { label: 'Durée', value: `${duration} min` }
    return {
      prompt: findArrival ? journey.arrival(start, durationFact.value) : journey.departure(end, durationFact.value),
      calculation: findArrival ? `${start} + ${duration} min = ${end}.` : `${end} − ${duration} min = ${start}.`,
      response: findArrival ? `Il arrive à ${end}.` : `Il est parti à ${start}.`,
      diagram: { connector: '→', rows: [{ facts: findArrival ? [startFact, durationFact] : [durationFact, endFact] }] },
      labels,
    }
  }
  return {
    prompt: journey.duration(start, end),
    calculation, response: `Le trajet dure ${duration} min.`,
    diagram: { connector: '→', rows: [{ facts: [startFact, endFact] }] },
    exampleDiagram: afterHour > 0 ? { connector: '→', rows: [{ facts: [startFact, { label: 'Heure suivante', value: nextHour }, endFact] }] } : undefined,
    labels,
  }
}

function prices({ variant }: ShortProblemContext, { first, second }: Values): ProblemDetails | undefined {
  if (![first, second].every(value => value! > 0 && value! < 100 && Math.abs(value! * 100 - Math.round(value! * 100)) < 1e-8)) return undefined
  const purchase = purchases[variant]!
  const firstPrice = `${formatSwissFrancs(first!)} CHF`
  const secondPrice = `${formatSwissFrancs(second!)} CHF`
  const total = `${formatSwissFrancs((Math.round(first! * 100) + Math.round(second! * 100)) / 100)} CHF`
  return {
    prompt: purchase.prompt(firstPrice, secondPrice),
    calculation: `${firstPrice} + ${secondPrice} = ${total}.`, response: `${purchase.name} paie ${total}.`,
    diagram: { connector: '+', rows: [{ facts: [{ label: purchase.first, value: firstPrice }, { label: purchase.second, value: secondPrice }] }] },
    labels: { first: 'Premier prix en CHF', second: 'Deuxième prix en CHF' },
  }
}

function distances({ difficulty, variant }: ShortProblemContext, { first, second, third, fourth }: Values): ProblemDetails | undefined {
  const compare = difficulty === 'avance'
  const mixed = difficulty === 'moyen'
  const validDistance = (value: number | undefined, max: number) =>
    value != null && value > 0 && value <= max && Math.abs(value - roundToPlaces(value, 3)) < 1e-9
  if (!(compare ? [second, third, fourth] : [second]).every(value => validDistance(value, 9999)) ||
      !validDistance(first, mixed ? 9 : 9999)) return undefined

  const firstMetres = mixed ? Math.round(first! * 1000) : first!
  const firstLabel = `${String(first).replace('.', ',')} ${mixed ? 'km' : 'm'}`
  const total = roundToPlaces(firstMetres + second!, 3)
  const metres = (distance: number) => `${String(distance).replace('.', ',')} m`
  const sum = `${metres(firstMetres)} + ${metres(second!)} = ${metres(total)}.`
  const route = routes[variant]!
  if (compare) {
    const otherTotal = roundToPlaces(third! + fourth!, 3)
    const shorter = total < otherTotal ? 'A' : 'B'
    const shortest = Math.min(total, otherTotal)
    return {
      prompt: [`${route.start} → ${route.end}`, `Trajet A — ${firstLabel}, puis ${metres(second!)}.`, `Trajet B — ${metres(third!)}, puis ${metres(fourth!)}.`, 'Quel trajet est le plus court ?'],
      normalText: `Entre les points « ${route.start} » et « ${route.end} », deux trajets sont possibles. Sur le trajet A, on parcourt d’abord ${firstLabel}, puis ${metres(second!)}. Sur le trajet B, on parcourt d’abord ${metres(third!)}, puis ${metres(fourth!)}.`,
      calculation: `A — ${sum}\nB — ${metres(third!)} + ${metres(fourth!)} = ${metres(otherTotal)}.`,
      response: total === otherTotal ? `Les deux trajets mesurent ${metres(total)}.` : `Le trajet ${shorter} est plus court avec ${metres(shortest)}.`,
      diagram: { connector: '→', rows: [
        { label: 'Trajet A', facts: [{ label: '1ʳᵉ partie', value: firstLabel }, { label: '2ᵉ partie', value: metres(second!) }] },
        { label: 'Trajet B', facts: [{ label: '1ʳᵉ partie', value: metres(third!) }, { label: '2ᵉ partie', value: metres(fourth!) }] },
      ] },
      labels: { first: 'Début du trajet A en m', second: 'Fin du trajet A en m', third: 'Début du trajet B en m', fourth: 'Fin du trajet B en m' },
    }
  }
  const firstLeg = `${route.start} → ${route.stop}`
  const lastLeg = `${route.stop} → ${route.end}`
  return {
    prompt: [route.context, `${firstLeg} — ${firstLabel}.`, `${lastLeg} — ${metres(second!)}.`, route.question],
    normalText: `${route.context} La première partie du trajet mesure ${firstLabel}. La deuxième mesure ${metres(second!)}.`,
    calculation: mixed ? `${firstLabel} = ${metres(firstMetres)}.\n${sum}` : sum,
    response: `Le trajet mesure ${metres(total)}.`,
    diagram: { connector: '→', rows: [{ facts: [{ label: firstLeg, value: firstLabel }, { label: lastLeg, value: metres(second!) }] }] },
    labels: { first: `Première distance en ${mixed ? 'km' : 'm'}`, second: 'Deuxième distance en m' },
  }
}

const builders = { [SHORT_PROBLEM_HOURS]: hours, [SHORT_PROBLEM_PRICES]: prices, [SHORT_PROBLEM_DISTANCES]: distances }

export function shortProblemNormalText({ shortProblem, problemVars }: MathItem) {
  return shortProblem?.type === SHORT_PROBLEM_DISTANCES && problemVars
    ? distances(shortProblem, problemVars)?.normalText : undefined
}

export function rebuildShortProblem(context: ShortProblemContext, values: Values): MathItem | undefined {
  const details = builders[context.type](context, values)
  if (!details) return undefined
  return {
    layout: 'text', prompt: details.prompt.join('\n'),
    calcAnswer: details.calculation, responseAnswer: details.response, answer: details.response,
    problemVars: values,
    problemVarDefs: Object.entries(details.labels).map(([key, label]) => ({ key, label, editOn: 'both' })),
    shortProblem: { ...context, diagram: details.diagram },
  }
}

function generateValues(type: ShortProblemType, difficulty: Difficulty, rng: Rng): Values {
  if (type === SHORT_PROBLEM_HOURS) {
    const hour = int(rng, 6, 17)
    if (difficulty === 'facile') return { hour, minute: 5 * int(rng, 0, 6), duration: 5 * int(rng, 2, 5) }
    if (difficulty === 'moyen') return { hour, minute: 5 * int(rng, 8, 11), duration: 5 * int(rng, 5, 9) }
    return { hour, minute: 5 * int(rng, 8, 11) + int(rng, 1, 4), duration: int(rng, 22, 48) }
  }
  if (type === SHORT_PROBLEM_PRICES) {
    const francs = [int(rng, 3, 11), int(rng, 2, 8)]
    const cents = () => difficulty === 'facile' ? 0 : difficulty === 'moyen' ? 5 * int(rng, 1, 9) : 5 * int(rng, 11, 19)
    return { first: (100 * francs[0]! + cents()) / 100, second: (100 * francs[1]! + cents()) / 100 }
  }
  const max = calcBound(difficulty)
  const second = (max / 100) * int(rng, 12, 47)
  if (difficulty === 'moyen') return { first: int(rng, 1, 5) / 10, second }
  const first = (max / 100) * int(rng, 9, 45)
  if (difficulty === 'facile') return { first, second }
  return { first, second, third: first + 10 * int(rng, -3, 3), fourth: second + (rng() < 0.5 ? -1 : 1) * 10 * int(rng, 4, 9) }
}

export function tryGenerateShortProblems(type: string, rng: Rng, count: number, difficulty: Difficulty): MathItem[] | undefined {
  if (!isShortProblemType(type)) return undefined
  const firstVariant = int(rng, 0, hourPrompts.length - 1)
  return Array.from({ length: count }, (_, index) => rebuildShortProblem({
    type, difficulty, variant: (firstVariant + index) % hourPrompts.length, guided: index === 0,
  }, generateValues(type, difficulty, rng))!)
}

export function rollShortProblem(type: ShortProblemType, variant: number, difficulty: Difficulty, rng: Rng,
  hourQuestion?: HourQuestion): MathItem {
  return rebuildShortProblem({ type, variant, difficulty, guided: false, hourQuestion }, generateValues(type, difficulty, rng))!
}

export function shortProblemOptions(short: ShortProblem) {
  const labels = short.type === SHORT_PROBLEM_HOURS ? ['Bus', 'Train', 'Tram']
    : short.type === SHORT_PROBLEM_PRICES ? purchases.map(({ first, second }) => `${first} et ${second.toLowerCase()}`)
    : routes.map(({ start, end }) => `${start} → ${end}`)
  return labels.map((label, variant) => ({ id: `${short.type}-variante-${variant + 1}`, label, variant }))
}

export function redrawShortProblem(short: ShortProblem, rng: Rng, variant = short.variant) {
  return rebuildShortProblem({ ...short, variant }, generateValues(short.type, short.difficulty, rng))
}

const examples = {
  [SHORT_PROBLEM_HOURS]: {
    facile: { hour: 8, minute: 10, duration: 15 },
    moyen: { hour: 8, minute: 50, duration: 25 },
    avance: { hour: 8, minute: 47, duration: 29 },
  },
  [SHORT_PROBLEM_PRICES]: {
    facile: { first: 4, second: 2 },
    moyen: { first: 4.3, second: 2.25 },
    avance: { first: 4.65, second: 2.55 },
  },
  [SHORT_PROBLEM_DISTANCES]: {
    facile: { first: 200, second: 350 },
    moyen: { first: 1, second: 350 },
    avance: { first: 200, second: 350, third: 180, fourth: 400 },
  },
}

export function shortProblemExample({ type, difficulty }: ShortProblem) {
  return builders[type]({ type, difficulty, variant: 0, guided: true }, examples[type][difficulty])!
}
