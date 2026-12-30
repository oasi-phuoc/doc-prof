import { invalidQuestion, permitted, type Chapter, type Question } from './catalog'
import { pictures } from './pictures'
import { hash } from '../domain/seeds'
import { allows, labels, type Access, type Subject } from './policy'

export type SavedGame = {
  id: string; title: string; domain: Subject; topic: string; context?: string; questions: Question[]
}
type Shelf = { version: 1; games: SavedGame[] }
const text = (v: unknown, max: number): v is string => typeof v === 'string' && !!v.trim() && v.length <= max
const record = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v)
const only = (v: object, keys: string[]) => Object.keys(v).every(k => keys.includes(k))

/** Retain teacher text and at most one approved course illustration per question.
 * Never import exam content, a private sheet, arbitrary uploads or external URLs. */
function validate(input: unknown, choices: Chapter[]): SavedGame {
  const invalid = () => new Error('Ce jeu personnel ne peut pas être ouvert avec ce compte.')
  if (!record(input) || !only(input, ['id', 'title', 'domain', 'topic', 'context', 'questions']) ||
    !text(input.id, 64) || !text(input.title, 100) || !Array.isArray(input.questions) ||
    !input.questions.length || input.questions.length > 100) throw invalid()
  const chapter = choices.find(c => c.domain === input.domain && c.topic === input.topic)
  if (!chapter) throw invalid()
  const practical = chapter.domain === 'logistique-pq'
  if (practical ? !text(input.context, 800) || input.questions.length > 6 : input.context !== undefined) throw invalid()
  const questions: Question[] = []
  for (const q of input.questions) {
    if (!record(q) || !only(q, ['prompt', 'choices', 'hint', 'explanation', 'correct', 'unit', 'group', 'images']) ||
      !text(q.prompt, 260) || !Array.isArray(q.choices) || q.choices.some(c => !text(c, 140)) ||
      typeof q.hint !== 'string' || q.hint.length > 180 || typeof q.explanation !== 'string' || q.explanation.length > 240 || typeof q.correct !== 'number' ||
      q.unit !== 'Questions ajoutées' || (practical ? q.group !== 'mission' : q.group !== undefined)) throw invalid()
    if (q.images !== undefined && (!Array.isArray(q.images) || q.images.length !== 1 ||
      !pictures(chapter.domain).has(q.images[0]))) throw invalid()
    const question: Question = { ...(q.images ? { images: [q.images[0]] } : {}), unit: q.unit, prompt: q.prompt, choices: [...q.choices], correct: q.correct,
      hint: q.hint, explanation: q.explanation, ...(practical ? { group: 'mission' } : {}) }
    if (invalidQuestion(question, questions, practical) || question.hint.trim().toLocaleLowerCase('fr') === question.choices[question.correct].trim().toLocaleLowerCase('fr')) throw invalid()
    questions.push(question)
  }
  return { id: input.id, title: input.title, domain: chapter.domain, topic: chapter.topic,
    ...(text(input.context, 800) ? { context: input.context } : {}), questions }
}

export const shelfKey = (scope: string) => 'clairfle.figaro.authored.v1.' + hash(scope)

export function authors(chapters: Chapter[], access: Access) {
  const available: Chapter[] = [...chapters]
  if (allows(access, { domain: 'tcf-b1' }) && !available.some(c => c.domain === 'tcf-b1')) {
    available.push({ domain: 'tcf-b1', topic: 'tcf-ce', name: 'TCF B1', units: [] })
  }
  return available.filter(c => permitted(c, access.account, access.domains) && c.topic !== 'addition')
    .filter((c, i, a) => i === a.findIndex(other => other.domain === c.domain))
}

export function readShelf(raw: string | null, allowed: Chapter[]) {
  if (raw === null) return []
  const data: unknown = JSON.parse(raw)
  if (!record(data) || data.version !== 1 || !Array.isArray(data.games)) throw Error()
  const entries = data.games.map(g => validate(g, allowed))
  if (entries.length !== new Set(entries.map(g => g.id)).size) throw Error()
  return entries
}

export function changeShelf(scope: string, allowed: Chapter[], item: string | SavedGame) {
  const key = shelfKey(scope)
  const current = readShelf(localStorage.getItem(key), allowed)
  const games = typeof item === 'string' ? current.filter(g => g.id !== item)
    : [validate(item, allowed), ...current.filter(g => g.id !== item.id)]
  if (games.length) localStorage.setItem(key, JSON.stringify({ version: 1, games } satisfies Shelf))
  else localStorage.removeItem(key)
  return games
}

export function openAuthored(item: SavedGame, allowed: Chapter[]) {
  const { id, title, domain, topic, context, questions } = validate(item, allowed)
  const chapter: Chapter = { domain, topic, name: labels[domain], units: [], context }
  return { chapter, title, questions, ids: [], origin: 'create' as const, authoredId: id }
}

export function localGame(scope: string, id: string, allowed: Chapter[]) {
  const found = readShelf(localStorage.getItem(shelfKey(scope)), allowed).find(g => g.id === id)
  return found ? openAuthored(found, allowed) : undefined
}

export const draftKey = (scope: string) => 'clairfle.figaro.author-draft.v1.' + hash(scope)
const day = 24 * 60 * 60 * 1000
export function readDraft(raw: string, allowed: Chapter[], now = Date.now()) {
  const value: unknown = JSON.parse(raw)
  if (!record(value) || !only(value, ['version', 'expires', 'game']) || value.version !== 1 ||
    typeof value.expires !== 'number' || !Number.isSafeInteger(value.expires) || value.expires > now + day) throw Error()
  return value.expires > now ? validate(value.game, allowed) : undefined
}
export function saveDraft(scope: string, allowed: Chapter[], item: SavedGame) {
  const game = validate(item, allowed)
  localStorage.setItem(draftKey(scope), JSON.stringify({ version: 1, expires: Date.now() + day, game }))
}

export function personalDraft(scope: string, allowed: Chapter[]) {
  const key = draftKey(scope)
  const raw = localStorage.getItem(key)
  if (!raw) return
  const saved = readDraft(raw, allowed)
  if (!saved) localStorage.removeItem(key)
  return saved
}
