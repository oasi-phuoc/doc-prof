import { REAL_MAP_COLUMNS, realMapGrid, realMapPlan, type MapPoint, type RealMapPlan } from './real-map-catalog'
import { swissRoutes } from './swiss-routes'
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
  // Un repère sur une limite appartient à la case indiquée par le plan.
  const codeAt = ({ x, y }: Pick<MapPoint, 'x' | 'y'>) => {
    const col = Math.min(columns - 1, Math.floor(x * columns))
    const row = Math.min(rows - 1, Math.floor(y * rows))
    return `${REAL_MAP_COLUMNS[col]}${row + 1}`
  }
  const cells = new Set([codeAt(from)])
  cuts.slice(1).forEach((right,i) => {
    if (right - cuts[i]! < 1e-8) return
    const t = (right + cuts[i]!)/2
    cells.add(codeAt({ x: from.x + (to.x - from.x) * t, y: from.y + (to.y - from.y) * t }))
  })
  cells.add(codeAt(to))
  return [...cells].join(' → ')
}

function linkQuestion({ from, to, color }: Route): MapQuestion {
  return { kind: 'draw', color, prompt: `Reliez ${from.name} à ${to.name} en ${color.name}.`,
    answer: `Voir le trait ${color.name} sur le plan.` }
}

const coordinates = ({ column, row }: Post) => `(${column} ; ${row})`
const caseCount = (count: number) => `${count} ${count === 1 ? 'case' : 'cases'}`

type MapQuestionEntry = { id: string; question: MapQuestion; route?: Route }

// Les deux premiers nombres de l’identifiant conservent le lieu et la consigne des fiches enregistrées.
function caseBank(plan: RealMapPlan): MapQuestionEntry[] {
  const { places, grid: { columns, rows } } = plan
  const empty = Array.from({ length: columns * rows }, (_, i) =>
    `${REAL_MAP_COLUMNS[i % columns]}${Math.floor(i / columns) + 1}`).filter(code => !places.some(place => place.code === code))
  const bank: MapQuestionEntry[] = []
  places.forEach((from, i) => {
    const others = [...places.slice(i + 1), ...places.slice(0, i)]
    const next = others.find(place => place.code !== from.code) ?? others[0]!
    const sameCell = places.filter(place => place.code === from.code).map(place => place.name)
    const choices = (labels: string[], correct: string[]) => shuffle(createRng(i * 17 + columns * 31 + rows),
      [...new Set(labels)].map(label => ({ label, correct: correct.includes(label) })))
    const location = { kind: 'text' as const, answer: `Dans la case ${from.code}.`,
      coordinate: [REAL_MAP_COLUMNS[from.column]!, from.row + 1] as const }
    bank.push(
      { id: `${i}-0`, question: { ...location, prompt: `Dans quelle case voyez-vous ${withArticle(from.name)} ?` } },
      { id: `${i}-1`, question: { kind: 'check', prompt: `Que voyez-vous dans la case ${from.code} ? Cochez toutes les bonnes réponses.`,
        choices: choices([...sameCell, ...others.filter(p => p.code !== from.code).slice(0, 2).map(p => p.name)], sameCell) } },
      { id: `${i}-2`, question: from.country
        ? { kind: 'text', prompt: `${from.name} est la capitale de quel pays ?`, answer: from.country }
        : { ...location, prompt: `Où se trouve ${withArticle(from.name)} ?` } },
    )
    const alternate = empty[i % empty.length] ?? next.code
    for (const [index, code] of [...new Set([from.code, alternate])].entries()) {
      bank.push({ id: `${i}-4${index ? '-non' : ''}`, question: {
        kind: 'text', prompt: `Est-ce que ${withArticle(from.name)} se trouve dans la case ${code} ?`,
        answer: `${code === from.code ? 'Oui' : 'Non'}. Ce repère est en ${from.code}.`,
      } })
    }
    const occupied = [from.code, next.code]
    bank.push({ id: `${i}-7`, question: { kind: 'check',
      prompt: 'Dans quelles cases voyez-vous un repère nommé ? Cochez toutes les bonnes réponses.',
      choices: choices([...occupied, ...empty.slice(0, 2)], occupied) } })
    for (const to of others) {
      const suffix = to === next ? '' : `-${places.indexOf(to)}`
      const route = { from, to, color: routeColors[1]! }
      const x = to.column - from.column, y = to.row - from.row
      const direction = x ? (x > 0 ? 'vers la droite' : 'vers la gauche') : (y > 0 ? 'vers le bas' : 'vers le haut')
      bank.push(
        { id: `${i}-3${suffix}`, route, question: { kind: 'draw', color: route.color, codes: true,
          prompt: `Tracez un trait bleu de « ${from.name} » à « ${to.name} ». Écrivez les cases traversées.`,
          answer: routeCells(route, plan.grid) } },
        { id: `${i}-5${suffix}`, question: { kind: 'text',
          prompt: `Combien de cases faut-il parcourir au minimum de « ${from.name} » à « ${to.name} » ?`,
          hint: 'Déplacez-vous à l’horizontale ou à la verticale.', answer: `${caseCount(Math.abs(x) + Math.abs(y))}.` } },
      )
      if (x || y) bank.push({ id: `${i}-6${suffix}`, question: { kind: 'text',
        prompt: `Pour aller de ${from.code} à ${to.code}, combien de cases avancez-vous ${direction} ?`,
        answer: `${caseCount(Math.abs(x || y))} ${direction}.` } })
    }
  })
  return bank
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
  const route = { from: p2, to: p5, color: routeColors[1]! }
  return { plan, route, posts, questions: [
    { kind: 'place', prompt: 'Placez D (départ), A (arrivée) et les postes P1, P3, P4 et P6.', posts: posts.slice(4) },
    { kind: 'read', prompt: 'Écrivez les coordonnées des postes déjà placés.', posts: posts.slice(0, 4) },
    { kind: 'check', prompt: `Quel poste est en ${coordinates(p7)} ? Cochez la bonne réponse.`,
      choices: shuffle(rng, [p2, p5, p7, p8].map(post => ({ label: post.name, correct: post === p7 }))) },
    linkQuestion(route),
    { kind: 'text', prompt: `Est-ce que ${p8.name} se trouve en ${coordinates(target % 2 ? p8 : p7)} ?`,
      answer: `${target % 2 ? 'Oui' : 'Non'}. ${p8.name} est en ${coordinates(p8)}.` },
    { kind: 'text', prompt: `De ${p2.name} à ${p5.name}, de combien de cases au minimum vous déplacez-vous ?`,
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

function cfrQuestions(city: RealMapPlan, index: number, selection?: MapQuestionSelection) {
  const layouts = swissRoutes[city.id]!
  const [columns, rows, ...indices] = layouts[index % layouts.length]!
  const original = realMapPlan(city.id, { columns, rows })
  const rng = createRng(index)
  const landmarks = indices.map(i => original.places[i]!)
  const [a, b, c, d, first, second] = landmarks
  const places = shuffle(rng, landmarks)
  const plan = { ...original, places }
  const blue = { from: a!, to: b!, color: routeColors[1]! }
  const orange = { from: c!, to: d!, color: routeColors[3]! }
  // Les deux segments sont tracés entre les centres des repères, comme sur la fiche.
  const u = blue.to.x - blue.from.x, v = blue.to.y - blue.from.y
  const w = orange.to.x - orange.from.x, z = orange.to.y - orange.from.y
  const t = ((orange.from.x - blue.from.x) * z - (orange.from.y - blue.from.y) * w) / (u * z - v * w)
  const crossing = REAL_MAP_COLUMNS[Math.floor((blue.from.x + t * u) * columns)]! +
    (Math.floor((blue.from.y + t * v) * rows) + 1)
  const prompts = [
    [`Quel lieu se trouve dans la case ${first!.code} ?`, first!.name],
    [`Dans quelle case se trouve « ${second!.name} » ?`, second!.code],
    ['Par quelles cases passe le trajet A (bleu) ? Écrivez-les dans l’ordre.', routeCells(blue, plan.grid)],
    ['Quelles sont les cases de départ et d’arrivée du trajet B (orange) ?', `${orange.from.code} → ${orange.to.code}`],
    ['Dans quelle case les deux trajets se croisent-ils ?', crossing],
  ] as const
  const bank: MapQuestionEntry[] = prompts.map(([prompt, answer], i) => ({
    id: `cfr-${i}`, question: { kind: 'text', prompt, answer }, route: i === 2 ? blue : i === 3 ? orange : undefined,
  }))
  const selected = bank.map((entry, i) => {
    const change = selection?.items[i]
    const prompt = change?.id === entry.id && change.prompt?.trim()
    return prompt ? { ...entry, question: { ...entry.question, prompt } } : entry
  })
  return { plan, index, bank, selected, posts: [] as Post[] }
}

export function realMapQuestionChoices({ planId, columns, rows, notation, target, questionCount, questionSelection, questionSeed, cfr }: RealMapItem, includeBank = true) {
  const original = realMapPlan(planId)
  const plan = realMapPlan(planId, realMapGrid(columns, rows, original.grid))
  const useCoordinates = notation === 'coordinates'
  const selection = questionSelection?.planId === plan.id && questionSelection.notation === (notation ?? 'cases')
    ? questionSelection : undefined
  const selectedTarget = selection?.target ?? target
  if (cfr) return cfrQuestions(original, selectedTarget, selection)
  const index = plan.places[selectedTarget] ? selectedTarget : 0
  const count = mapQuestionCount(notation, questionCount)
  const variant = [...plan.id].reduce((sum, letter) => sum + letter.charCodeAt(0), index * 7)
  const axes = useCoordinates ? coordinateQuestions(plan, index, variant + 1) : undefined
  const available: MapQuestionEntry[] = axes ? axes.questions.map((question, i) => ({
    id: `${index}-${i}`, question, route: question.kind === 'draw' ? axes.route : undefined,
  })) : caseBank(plan)
  const rng = createRng(questionSeed ?? variant)
  const priority = useCoordinates ? [0, 1, 2, 3, 5, 4] : [0, 1, 3, 5, 4, 6, 7, 2]
  const defaults = priority.slice(0, count).flatMap(template => {
    const choices = available.filter(({ id }) => Number(id.split('-')[1]) === template)
    if (!useCoordinates && template === 0) return choices[index]!
    if (!useCoordinates && template === 1) {
      const different = choices.filter((_, i) => plan.places[i]!.code !== plan.places[index]!.code)
      if (different.length) return shuffle(rng, different)[0]!
    }
    return choices.length ? shuffle(rng, choices)[0]! : []
  })
  const requested = new Set(selection?.items.slice(0, count).map(choice => choice?.id))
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
  return { plan, index, bank: includeBank ? available : [], selected, posts: axes?.posts ?? [] }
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
  return { layout: 'text', sionMap, prompt: first.prompt, answer, noPoints: true }
}
