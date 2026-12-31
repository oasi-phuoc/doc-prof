import type { Question } from './catalog'

const intentions: Record<number, number[]> = {
  3: [10, 30, 20],
  4: [10, 10, 40, 20],
  5: [10, 10, 20, 40, 30],
  6: [10, 10, 0, 20, 60, 30],
}

export type Mode = 'solo' | 'classe'
export type Kind = 'figaro' | 'quiz'
type Move = 'attack' | 'shield' | 'power'
type Outcome = 'win' | 'loss' | 'retry'
type Verdict = 'timeout' | 'direct' | 'helped' | 'miss' | 'observed'
type Phase = 'question' | 'hint' | 'choice' | 'feedback' | 'summary'
type Result = { question: Question; verdict: Verdict; review: boolean; counts?: number[] }
export type Game = {
  mode: Mode
  kind: Kind
  questions: Question[]
  phase: Phase
  sizes: number[]
  round: number
  turn: number
  index: number
  player: number
  dragon: number
  energy: number
  outcomes: Outcome[]
  results: Result[]
  effect: string
  listens: number
}

// Les séries proposées sont indépendantes ou forment un seul cas indivisible
// de six questions au maximum (EVA et PQ). Une révision reste en entraînement.
export function rounds(n: number) {
  const count = Math.ceil(n / 6)
  return Array.from({ length: count }, (_, i) => Math.floor(n / count) + Number(i < n % count))
}

function initRound(size: number) {
  const hp = size >= 3 ? 20 * (size - 1) : 0
  return { player: hp, dragon: hp, energy: 0, turn: 0 }
}

export function start(questions: Question[], kind: Kind, mode: Mode, revision = false): Game {
  if (!questions.length) throw Error('Sélectionnez au moins une question.')
  if (kind === 'figaro' && questions.some(q => q.audio)) throw Error('Cette écoute demande une correction groupée en quiz.')
  if (kind === 'figaro' && questions.some(q => q.delayed)) throw Error('Ces questions liées demandent une correction groupée en quiz.')
  const sizes = kind === 'figaro' && !revision ? seriesRounds(questions) : [questions.length]
  if (!sizes.length) throw Error('Le support ne peut pas être coupé entre deux manches.')
  return {
    mode, kind, questions, sizes, phase: 'question', round: 0, index: 0, results: [],
    outcomes: [], effect: '', listens: 0, ...initRound(kind === 'quiz' || revision ? 0 : sizes[0]),
  }
}

export const active = (g: Game) => g.player > 0 && g.dragon > 0 && !g.outcomes[g.round]
export const threat = (g: Game, offset = 0) =>
  active(g) ? intentions[g.sizes[g.round]][g.turn + offset] ?? 0 : 0
export const endOfRound = (g: Game) => g.turn + 1 === g.sizes[g.round]

export function moves(g: Game) {
  const penalty = g.results.at(-1)?.verdict === 'helped' ? 10 : 0
  return [
    { id: 'attack', title: 'Attaquer', damage: 20 - penalty, disabled: '' },
    { id: 'shield', title: 'Se protéger', damage: 10 - penalty, disabled: threat(g) ? '' : 'Le dragon se repose.' },
    { id: 'power', title: 'Pouvoir', damage: 40 - penalty, disabled: g.energy >= 2 ? '' : g.energy ? 'Il manque 1 énergie.' : 'Il manque 2 énergies.' },
  ] as const
}

function resolve(g: Game, move: Move | 'none') : Game {
  const action = moves(g).find(m => m.id === move)
  if (action?.disabled) return g
  const damage = Math.min(g.dragon, action?.damage ?? 0)
  const dragon = g.dragon - damage
  const lost = dragon && move !== 'shield' ? Math.min(g.player, threat(g)) : 0
  const player = g.player - lost
  const energy = g.energy - (move === 'power' ? 2 : 0)
  const outcome = !dragon ? 'win' : !player ? 'loss' : endOfRound(g) ? 'retry' : null
  const hit = damage ? 'Dragon −' + damage + ' PV. ' : ''
  const effect = hit + (!dragon ? 'Riposte annulée.' : move === 'shield' ? 'Bouclier actif. Aucun PV perdu.'
    : !lost ? 'Le dragon se repose.' : (g.mode === 'solo' ? 'Tu perds ' : 'La classe perd ') + lost + ' PV.')
  return { ...g, dragon, player, energy, effect, phase: 'feedback',
    outcomes: outcome ? [...g.outcomes, outcome] : g.outcomes }
}

export function timedOut(g: Game): Game {
  if (g.kind !== 'quiz' || g.phase !== 'question' || g.questions[g.index].audio) return g
  if (g.mode === 'classe') return answer(g, 'reveal')
  return { ...g, phase: 'feedback', results: [...g.results, {
    question: g.questions[g.index], verdict: 'timeout', review: true,
  }] }
}

export function answer(g: Game, index: number | 'reveal'): Game {
  if (g.phase !== 'question' && g.phase !== 'hint') return g
  const question = g.questions[g.index]
  const board = g.kind === 'quiz' && g.mode === 'classe'
  if (index === 'reveal' ? !board : board || !Number.isInteger(index) || index < 0 || index >= question.choices.length) return g
  const correct = index === question.correct
  const retry = g.phase === 'hint'
  if (!correct && g.kind === 'figaro' && !retry) return { ...g, phase: 'hint' }

  const verdict = board ? 'observed' : correct ? retry ? 'helped' : 'direct' : 'miss'
  const result: Result = { question, verdict, review: !board && (retry || !correct) }
  const next: Game = { ...g, results: [...g.results, result], phase: 'feedback' }
  if (!active(g)) return next
  if (!correct) return resolve(next, 'none')
  return { ...next, phase: 'choice', energy: retry ? g.energy : Math.min(2, g.energy + 1) }
}

export function act(g: Game, move: Move) {
  return g.phase === 'choice' && active(g) ? resolve(g, move) : g
}

function observing(g: Game, index: number) {
  if (g.phase !== 'feedback' || waitingForGroup(g) || g.results[index]?.verdict !== 'observed') return false
  const current = g.questions[g.index]
  return index === g.index || Boolean((current.audio || current.delayed) && current.group && current.group === g.results[index].question.group)
}

export function tally(g: Game, index: number, counts: number[]) {
  if (!Number.isInteger(index) || index < 0 || !observing(g, index) || !Array.isArray(counts)) return g
  if (counts.length && (counts.length !== g.questions[index].choices.length ||
      counts.some(count => !Number.isSafeInteger(count) || count < 0 || count > 999))) return g
  const results = g.results.map((r, i) => i === index ? { ...r, counts: counts.length ? [...counts] : undefined } : r)
  return { ...g, results }
}

export function mark(g: Game, index = g.index) {
  if (!observing(g, index)) return g
  const results = g.results.map((r, i) => i === index ? { ...r, review: !r.review } : r)
  return { ...g, results }
}

export function advance(g: Game): Game {
  if (g.phase !== 'feedback') return g
  if (g.index + 1 === g.questions.length) return { ...g, phase: 'summary' }
  const next = endOfRound(g)
    ? { round: g.round + 1, ...initRound(g.sizes[g.round + 1]) }
    : { turn: g.turn + 1 }
  return { ...g, ...next, phase: 'question', index: g.index + 1, effect: '',
    listens: sameAudio(g) ? g.listens : 0 }
}

export function summary(g: Game) {
  const units = new Map<string, { seen: number; revisit: number }>()
  for (const { question, review } of g.results) {
    const group = units.get(question.unit) ?? { seen: 0, revisit: 0 }
    group.seen++
    if (review) group.revisit++
    units.set(question.unit, group)
  }
  const count = (v: Verdict) => g.results.filter(r => r.verdict === v).length
  return {
    units, direct: count('direct'), helped: count('helped'), missed: count('miss'), timedOut: count('timeout'),
    remaining: g.questions.length - g.results.length,
    review: g.results.filter(r => r.review).map(r => r.question),
  }
}

/** A shared document is indivisible. Optimize for the fewest rounds, then
 * the narrowest range, then the largest possible first round. */
export function seriesRounds(questions: Question[]) {
  const n = questions.length
  if (n <= 6 || !questions.some(q => q.group)) return rounds(n)
  const boundary = (i: number) => !i || i === n || !questions[i].group || questions[i - 1].group !== questions[i].group
  let best: number[] | undefined
  let spread = Infinity
  for (let low = 3; low <= 6; low++) for (let high = low; high <= 6; high++) {
    const count = Array<number>(n + 1).fill(Infinity)
    const next = Array<number>(n).fill(0)
    count[n] = 0
    for (let i = n - 1; i >= 0; i--) {
      if (!boundary(i)) continue
      for (let k = high; k >= low; k--) {
        if (i + k <= n && count[i + k] + 1 < count[i]) {
          count[i] = count[i + k] + 1
          next[i] = k
        }
      }
    }
    if (!Number.isFinite(count[0])) continue
    const sizes: number[] = []
    for (let i = 0; i < n; i += next[i]) sizes.push(next[i])
    const difference = Math.max(...sizes) - Math.min(...sizes)
    if (!best || sizes.length < best.length || (sizes.length === best.length &&
        (difference < spread || (difference === spread && sizes.join('') > best.join(''))))) {
      best = sizes
      spread = difference
    }
  }
  return best ?? []
}

export function sameAudio(g: Game) {
  const q = g.questions[g.index]
  return Boolean(q.audio && q.group && q.group === g.questions[g.index + 1]?.group)
}

export function waitingForGroup(g: Game) {
  const q = g.questions[g.index]
  return sameAudio(g) || Boolean(q.delayed && q.group && q.group === g.questions[g.index + 1]?.group)
}

export function listen(g: Game): Game {
  const q = g.questions[g.index]
  if (!q.audio || g.phase !== 'question' || g.listens >= (q.maxListens ?? 10000)) return g
  return { ...g, listens: g.listens + 1 }
}
