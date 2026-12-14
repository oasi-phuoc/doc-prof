import { REAL_MAP_COLUMNS, realMapGrid, realMapPlan, type MapPoint, type RealMapPlan } from './real-map-catalog'
import { createRng, shuffle } from './rng'
import type { MathItem, RealMapSettings } from './types'

export type RealMapItem = NonNullable<MathItem['sionMap']>
export const REAL_MAP_INSTRUCTION = 'Répondez aux questions suivantes.'
type Choice = { label: string; correct: boolean }
type Post = MapPoint & { column: number; row: number; given: boolean }
const routeColors = [
  { name: 'rouge', ink: '#b42336' },
  { name: 'bleu', ink: '#155bb0' },
  { name: 'vert', ink: '#217446' },
  { name: 'orange', ink: '#a34705' },
  { name: 'violet', ink: '#6f35af' },
]
type Route = { from: MapPoint; to: MapPoint; color: typeof routeColors[number] }
export type MapQuestion = { prompt: string } & (
  | { kind: 'text'; answer: string; hint?: string; coordinate?: readonly [string, number] }
  | { kind: 'draw'; answer: string; color: Route['color']; codes?: boolean }
  | { kind: 'check'; choices: Choice[] }
  | { kind: 'place' | 'read'; posts: Post[] }
)

type MapPractice = { plan: RealMapPlan; route: Route; questions: MapQuestion[]; posts: Post[] }

function withArticle(name: string) {
  if (/^(Aéroport|[ÉE]glise|[ÉE]cole|Abbaye|Office|Observatoire|Hôtel)\b/i.test(name)) return `l’${name}`
  if (/^(Gare|Basilique|Cathédrale|Place|Tour|Bibliothèque|Caserne|Collégiale|Maison|Salle|Chapelle|Sculpture|Télécabine|Halle|Mairie|Rue|Route|Poste|Promenade|Piscine|Paroisse)\b/i.test(name)) return `la ${name}`
  if (/^(Château|Musée|Pont|Parc|Théâtre|Centre|Palais|Stade|Lac|Temple|Port|Monument|Jardin|Marché|Jet|Bourg|Casino|Collège|Chemin|Départ|Fort|Moulin|Terrain|Square)\b/i.test(name)) return `le ${name}`
  return name
}

function locate(name: string, variant: number) {
  const place = withArticle(name)
  return [`Où se trouve **${place}** ?`, `Où est **${place}** ?`, `Dans quelle case voyez-vous **${place}** ?`][variant % 3]!
}

function locateCase(place: RealMapPlan['places'][number], variant: number): MapQuestion {
  return { kind: 'text', prompt: locate(place.name, variant), answer: `Dans la case ${place.code}.`,
    coordinate: [REAL_MAP_COLUMNS[place.column]!, place.row + 1] }
}

function routeCells({ from, to }: Route, { columns, rows }: RealMapPlan['grid']): string {
  const cuts = [0,1]
  const cross = (start: number, end: number, size: number) => {
    if (start === end) return
    for (let i=1;i<size;i++) {
      const t = (i/size-start)/(end-start)
      if (t > 0 && t < 1) cuts.push(t)
    }
  }
  cross(from.x,to.x,columns)
  cross(from.y,to.y,rows)
  cuts.sort((a,b) => a-b)
  return [...new Set(cuts.slice(1).flatMap((right,i) => {
    if (right - cuts[i]! < 1e-8) return []
    const t = (right + cuts[i]!)/2
    const col = Math.min(columns-1, Math.floor((from.x+(to.x-from.x)*t)*columns))
    const row = Math.min(rows-1, Math.floor((from.y+(to.y-from.y)*t)*rows))
    return `${REAL_MAP_COLUMNS[col]}${row+1}`
  }))].join(' → ')
}

function linkQuestion({ from, to, color }: Route, variant: number): MapQuestion {
  return {
    kind: 'draw', color,
    prompt: variant % 2 === 0
      ? `Reliez **${from.name}** à **${to.name}** **en ${color.name}**.`
      : `Prenez un crayon **${color.name}**. Tracez un trait de **${from.name}** à **${to.name}**.`,
    answer: `Voir le trait ${color.name} sur le plan.`,
  }
}

const coordinates = ({ column, row }: Post) => `(${column} ; ${row})`
const caseCount = (count: number) => `${count} ${count === 1 ? 'case' : 'cases'}`

function caseQuestions(plan: RealMapPlan, target: number, variant: number): MapPractice {
  const { places, grid: { columns, rows } } = plan
  const first = places[target] ?? places[0]!
  const nextPlaces = [...places.slice(target + 1), ...places.slice(0, target)]
  const second = nextPlaces.find(place => place.code !== first.code) ?? nextPlaces[0] ?? first
  const choices = (labels: string[], correct: string[]) => shuffle(createRng(target * 17 + columns * 31 + rows),
    [...new Set(labels)].map(label => ({ label, correct: correct.includes(label) })))
  const atFirst = places.filter(place => place.code === first.code).map(place => place.name)
  const moveX = second.column - first.column
  const moveY = second.row - first.row
  const direction = moveX ? (moveX > 0 ? 'vers la droite' : 'vers la gauche') : (moveY > 0 ? 'vers le bas' : 'vers le haut')
  const distance = Math.abs(moveX) + Math.abs(moveY)
  const used = [...new Set([first.code, second.code])]
  const unused = Array.from({ length: columns * rows }, (_, index) =>
    `${REAL_MAP_COLUMNS[index % columns]}${Math.floor(index / columns) + 1}`,
  ).filter(code => !places.some(place => place.code === code))
  const empty = shuffle(createRng(variant), unused).slice(0, 2)
  const otherOccupiedCodes = empty.length ? [] : nextPlaces.slice(0, 2).map(place => place.code)
  const occupiedChoices = [...used, ...otherOccupiedCodes]
  const confirm = target % 2 === 0 || !empty.length
  const lookForEmpty = variant % 2 === 1 && empty.length > 0
  const route = { from: first, to: second, color: routeColors[variant % routeColors.length]! }

  return { plan, route, posts: [], questions: [
    locateCase(first, variant),
    { kind: 'check', prompt: `${lookForEmpty ? 'Quels lieux voyez-vous' : 'Quels lieux sont'} en **${first.code}** ? Cochez toutes les bonnes réponses.`,
      choices: choices([...atFirst, ...nextPlaces.filter(place => place.code !== first.code).slice(0, 2).map(place => place.name)], atFirst) },
    second.country ? { kind: 'text', prompt: `**${second.name}** est la capitale de quel pays ?`, answer: second.country }
      : locateCase(second, variant + 1),
    { kind: 'draw', color: route.color, codes: true,
      prompt: `Trace un trait **en ${route.color.name}** de **${first.name}** à **${second.name}**. Écris les cases traversées.`,
      answer: routeCells(route,plan.grid) },
    { kind: 'text', prompt: `Est-ce que **${withArticle(second.name)}** se trouve en **${confirm ? second.code : empty[0]}** ?`,
      answer: `${confirm ? 'Oui' : 'Non'}. Ce repère est en ${second.code}.` },
    { kind: 'text', prompt: `Partez du point **${first.name}** et allez au point **${second.name}**. Combien de cases au minimum ?`,
      hint: 'Déplacez-vous à l’horizontale ou à la verticale.', answer: `${caseCount(distance)}.` },
    ...(distance ? [{ kind: 'text' as const, prompt: `Pour aller de **${first.code}** à **${second.code}**, combien de cases allez-vous **${direction}** ?`,
      answer: `${caseCount(Math.abs(moveX || moveY))} ${direction}.` }] : []),
    { kind: 'check', prompt: lookForEmpty
      ? 'Cochez toutes les cases **sans repère nommé**.'
      : 'Dans quelles cases voyez-vous **un repère nommé** ? Cochez toutes les bonnes réponses.',
      choices: choices([...occupiedChoices, ...empty], lookForEmpty ? empty : occupiedChoices) },
  ] }
}

function coordinateQuestions(plan: RealMapPlan, target: number, variant: number): MapPractice {
  const { columns, rows } = plan.grid
  const intersections = Array.from({ length: (columns - 1) * (rows - 1) }, (_, index) => ({
    column: index % (columns - 1) + 1, row: Math.floor(index / (columns - 1)) + 1,
  }))
  const border = Array.from({ length: (columns + 1) * (rows + 1) }, (_, index) => ({
    column: index % (columns + 1), row: Math.floor(index / (columns + 1)),
  })).filter(({ column, row }) => column === 0 || column === columns || row === 0 || row === rows)
  const rng = createRng(variant * 127 + columns * 17 + rows * 113)
  const picked = [...shuffle(rng, intersections), ...shuffle(rng, border)]
  const names = ['P2', 'P5', 'P7', 'P8', 'D', 'A', 'P1', 'P3', 'P4', 'P6']
  const posts = names.map((name, index) => {
    const { column, row } = picked[index]!
    return { name, column, row, x: column / columns, y: 1 - row / rows, given: index < 4 }
  })
  const [p2, p5, p7, p8] = posts as [Post, Post, Post, Post, ...Post[]]
  const distance = Math.abs(p5.column - p2.column) + Math.abs(p5.row - p2.row)
  const route = { from: p2, to: p5, color: routeColors[variant % routeColors.length]! }
  const readPost = variant % 2 === 0
  return { plan, route, posts, questions: [
    { kind: 'place', prompt: 'Placez **D** (départ), **A** (arrivée) et les postes **P1**, **P3**, **P4** et **P6**.', posts: posts.slice(4) },
    { kind: 'read', prompt: 'Écrivez les coordonnées des postes déjà placés.', posts: posts.slice(0, 4) },
    { kind: 'check', prompt: readPost ? `Quel poste est en **${coordinates(p7)}** ? Cochez la bonne réponse.`
      : `Quelles sont les coordonnées de **${p7.name}** ? Cochez la bonne réponse.`,
      choices: shuffle(rng, [p2, p5, p7, p8].map(post => ({ label: readPost ? post.name : coordinates(post), correct: post === p7 }))) },
    linkQuestion(route, variant),
    { kind: 'text', prompt: `Est-ce que **${p8.name}** se trouve en **${coordinates(target % 2 ? p8 : p7)}** ?`,
      answer: `${target % 2 ? 'Oui' : 'Non'}. ${p8.name} est en ${coordinates(p8)}.` },
    { kind: 'text', prompt: `De **${p2.name}** à **${p5.name}**, de combien de cases au minimum vous déplacez-vous ?`,
      hint: 'Suivez les lignes du quadrillage.', answer: `${caseCount(distance)}.` },
  ] }
}

export function mapQuestionLimit(notation?: RealMapSettings['notation']) {
  return notation === 'coordinates' ? 6 : 8
}

export function mapQuestionCount(notation: RealMapSettings['notation'], count?: number) {
  const max = mapQuestionLimit(notation)
  return typeof count === 'number' && Number.isFinite(count) ? Math.max(4, Math.min(max, Math.round(count))) : 4
}

export type MapQuestionSelection = {
  planId: string
  notation: 'cases' | 'coordinates'
  target: number
  items: ({ id: string; prompt?: string } | undefined)[]
}

type MapQuestionEntry = { id: string; question: MapQuestion; route?: Route }

function questionsForTarget(plan: RealMapPlan, target: number, coordinates: boolean) {
  const variant = [...plan.id].reduce((sum, letter) => sum + letter.charCodeAt(0), target * 7)
  const activity = coordinates ? coordinateQuestions(plan, target, variant + 1) : caseQuestions(plan, target, variant)
  const entries = activity.questions.map((question, index): MapQuestionEntry => ({
    id: `${target}-${index}`, question, route: question.kind === 'draw' ? activity.route : undefined,
  }))
  return { ...activity, variant, entries }
}

export function realMapQuestionChoices({ planId, columns, rows, notation, target, questionCount, questionSelection }: RealMapItem, includeBank = true) {
  const original = realMapPlan(planId)
  const plan = realMapPlan(planId, realMapGrid(columns, rows, original.grid))
  const useCoordinates = notation === 'coordinates'
  const selection = questionSelection?.planId === plan.id && questionSelection.notation === (notation ?? 'cases')
    ? questionSelection : undefined
  const selectedTarget = selection?.target ?? target
  const index = plan.places[selectedTarget] ? selectedTarget : 0
  const activity = questionsForTarget(plan, index, useCoordinates)
  const count = mapQuestionCount(notation, questionCount)
  const extra = plan.places[0]?.country ? [2, 5, 4] : [5, 6, 4]
  const offset = activity.variant % extra.length
  const priority = useCoordinates ? [0, 1, 2, 3, 5, 4]
    : [...new Set([0, 1, 3, ...extra.slice(offset), ...extra.slice(0, offset), 7, 6, 2])]
  const defaults = activity.entries.filter((_, position) => priority.filter(i => i < activity.entries.length).slice(0, count).includes(position))
  const requested = new Set(selection?.items.slice(0, count).map(choice => choice?.id))
  const requestedTargets = new Set([...requested].flatMap(id => id ? [Number(id.split('-')[0])] : []))
  const otherEntries = useCoordinates ? [] : plan.places.flatMap((_, target) =>
    target === index || !includeBank && !requestedTargets.has(target) ? [] : questionsForTarget(plan, target, false).entries)
  const available = [...activity.entries, ...otherEntries]
  const shown = new Set<string>()
  const selected = Array.from({ length: count }, (_, position) => {
    const entry = selection?.items[position]
    const fromBank = entry && available.find(choice => choice.id === entry.id && !shown.has(choice.id))
    const fallback = [...defaults.slice(position), ...defaults, ...available].find(choice => !requested.has(choice.id) && !shown.has(choice.id))
    const choice = fromBank || fallback
    if (!choice) return undefined
    shown.add(choice.id)
    return fromBank && entry?.prompt?.trim() ? { ...choice, question: { ...choice.question, prompt: entry.prompt.trim() } } : choice
  }).filter((choice): choice is MapQuestionEntry => Boolean(choice))
  return { plan, index, bank: available, selected, posts: activity.posts }
}

export function realMapPractice(data: RealMapItem) {
  const { plan, selected, posts } = realMapQuestionChoices(data, false)
  return { plan, posts, questions: selected.map(({ question }) => question),
    routes: selected.flatMap(({ route }) => route ? [route] : []) }
}

export function mapPracticeItem(sionMap: RealMapItem): MathItem {
  const { questions } = realMapPractice(sionMap)
  const first = questions[0]!
  const answer = first.kind === 'place' ? first.posts.map(post => `${post.name} ${coordinates(post)}`).join(', ')
    : first.kind === 'text' ? first.answer : first.kind === 'check' ? first.choices.filter(choice => choice.correct).map(choice => choice.label).join(' · ') : ''
  return { layout: 'text', sionMap, prompt: first.prompt.replaceAll('**', ''), answer, noPoints: true }
}
