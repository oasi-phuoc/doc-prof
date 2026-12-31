import { hash, canonicalJson } from '../domain/seeds'
import { currentSupport, invalidQuestion, type Question, type SupportVersion } from './catalog'
import { MASCOTS, type MascotKind } from '../domain/mascot'
import { act, timedOut, advance, answer, listen, mark, tally, start, type Game, type Kind, type Mode } from './core'
import type { Selection } from './programmes'
import type { Reference } from './worksheet'

// Persist the reference and decisions, never a copy of the worksheet, its key
// or its model answers. Reload and authorize the source before replaying.
export type ResumeSource = { authoredId: string } | { compositionId: string } | { bank: Selection } | { source: Pick<Reference, 'id' | 'version' | 'seed'> & { localDraw?: true } }
export type PlayOptions = { mascot: MascotKind; seconds: number; automatic: boolean; contrast?: boolean }
export const initialOptions: PlayOptions = { mascot: 'owl', seconds: 0, automatic: false }
export const secondsOptions = [0, 15, 30, 60, 90, 120]
type Event = 'timeout' | number | { mark: number } | { tally: number; counts: number[] } | 'listen' | 'reveal' | 'next' | 'mark' | 'attack' | 'shield' | 'power'
export type Checkpoint = {
  version: 1
  expires: number
  mode: Mode
  kind: Kind
  source: ResumeSource
  fingerprint: number
  supportVersion?: SupportVersion
  events: Event[]
  options?: PlayOptions
  order?: number[]
  milliseconds?: number
  finished?: true
}
export const checkpointKey = (scope: string) => 'clairfle.figaro.v1.' + hash(scope)
const week = 7 * 86400000

export function checkpoint(source: ResumeSource, game: Game, options?: PlayOptions): Checkpoint {
  if (game.questions.some(q => (!q.origin && !('authoredId' in source) && !('compositionId' in source)) ||
    invalidQuestion(q, [], game.kind === 'figaro'))) throw Error('Série modifiée')
  return {
    version: 1, mode: game.mode, kind: game.kind, source, expires: Date.now() + week,
    fingerprint: hash(canonicalJson(game.questions)), events: [], options,
  }
}

export function readCheckpoint(raw: string, now = Date.now()): Checkpoint | null {
  const data = JSON.parse(raw)
  if (data?.version !== 1 || !Number.isSafeInteger(data.expires) ||
    !['solo', 'classe'].includes(data.mode) || !['quiz', 'figaro'].includes(data.kind) ||
    typeof data.source !== 'object' || !data.source ||
    Object.keys(data.source).length !== 1 ||
    (!data.source.bank && !data.source.source && !(typeof data.source.authoredId === 'string' && data.source.authoredId.length) &&
      !(typeof data.source.compositionId === 'string' && data.source.compositionId.length)) ||
    !Number.isSafeInteger(data.fingerprint) || !Array.isArray(data.events) || data.events.length > 10000) {
    throw Error('Version de sauvegarde inconnue.')
  }
  if (data.finished !== undefined && data.finished !== true) throw Error('État incompatible.')
  if (data.supportVersion !== undefined && (!Number.isInteger(data.supportVersion) || data.supportVersion < 0 || data.supportVersion > currentSupport)) throw Error('Version des supports incompatible.')
  if (data.order !== undefined && (!Array.isArray(data.order) || data.order.some((i: unknown) => !Number.isInteger(i)))) {
    throw Error('Ordre incompatible.')
  }
  const options = data.options
  if (options !== undefined && (!options || !MASCOTS.some(m => m.id === options.mascot && m.id !== 'dragon') ||
    (options.contrast !== undefined && typeof options.contrast !== 'boolean') ||
    !secondsOptions.includes(options.seconds) || typeof options.automatic !== 'boolean')) throw Error('Réglages incompatibles.')
  if (data.milliseconds !== undefined && (!Number.isInteger(data.milliseconds) || data.milliseconds <= 0 ||
    data.milliseconds > 120000)) throw Error('Durée incompatible.')
  return data.expires > now ? data : null
}

export function resumeGame(data: Checkpoint, questions: Question[]) {
  if (hash(canonicalJson(questions)) !== data.fingerprint) throw Error('La série a changé.')
  let game = start(questions, data.kind, data.mode)
  for (const event of data.events) {
    const next = event === 'timeout' ? timedOut(game) : event === 'next' ? advance(game) : event === 'listen' ? listen(game) : event === 'mark' ? mark(game)
      : typeof event === 'object' && event && 'mark' in event && Number.isInteger(event.mark) ? mark(game, event.mark)
      : typeof event === 'object' && event && 'tally' in event ? tally(game, event.tally, event.counts)
      : event === 'attack' || event === 'shield' || event === 'power' ? act(game, event)
      : event === 'reveal' || (typeof event === 'number' && Number.isInteger(event) && event >= 0 && event < 6) ? answer(game, event)
      : game
    if (next === game) throw Error('Étape indisponible.')
    game = next
  }
  return data.finished ? { ...game, phase: 'summary' as const } : game
}

export function loadCheckpoint(key: string) {
  const text = localStorage.getItem(key)
  if (text === null) return null
  const data = readCheckpoint(text)
  if (!data) localStorage.removeItem(key)
  return data
}

// Read back the last known revision before each write. A timer tick does
// not represent a decision. An old tab must never erase a newer game.
export class ChangedCheckpoint extends Error {}
function requireCurrent(key: string, expected: Checkpoint | null) {
  const current = loadCheckpoint(key)
  const revision = (data: Checkpoint | null) => data && canonicalJson({ ...data, milliseconds: undefined })
  if (revision(current) !== revision(expected)) throw new ChangedCheckpoint()
}

export function replaceCheckpoint(key: string, expected: Checkpoint | null, next: Checkpoint | null) {
  requireCurrent(key, expected)
  if (next) localStorage.setItem(key, JSON.stringify(next))
  else localStorage.removeItem(key)
}

export function saveCheckpoint(key: string, data: Checkpoint, event: Event | 'restart' | 'finish') {
  if (data.finished && event !== 'restart') throw new ChangedCheckpoint()
  const events = event === 'restart' ? [] : event === 'finish' ? data.events : [...data.events, event]
  const updated: Checkpoint = {
    ...data, milliseconds: undefined, events, finished: event === 'finish' ? true : undefined,
    expires: Date.now() + week,
  }
  if (events.length > 10000) throw Error('Journal complet.')
  replaceCheckpoint(key, data, updated)
  return updated
}

export type Decision = Event
