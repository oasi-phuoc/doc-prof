import { canonicalJson, hash } from '../domain/seeds'
import { openAuthored, type SavedGame } from './authored'
import { currentSupport, type Chapter, type SupportVersion } from './catalog'
import { canCombine, combine, type Draft } from './combine'
import { sessionKey } from './current'
import { selectBlocks } from './order'
import type { Selection } from './programmes'
import type { Reference } from './worksheet'

type Source = { support: SupportVersion } & (
  | { bank: Selection }
  | { sheet: Pick<Reference, 'id' | 'version' | 'seed'> }
)
type Inputs = { sources: Source[]; personal?: SavedGame; firstPersonal: boolean }
type Edition = Inputs & { id: string; title: string; fingerprint: number; order: number[] }
type Resolve = (source: Source) => Promise<Draft>

export const compositionKey = (scope: string) => 'clairfle.figaro.composition.v1.' + hash(scope)
const invalid = () => Error('Cette version est indisponible. Vérifie les fiches et les droits du compte.')
const fingerprint = (draft: Draft) => hash(canonicalJson([draft.questions, draft.tasks ?? []]))
const present = (s: unknown): s is string => typeof s === 'string' && !!s.trim() && s.length <= 100

/** Only the user's own questions, selected indices, programme parameters and
 * worksheet references may be persisted. Never store a generated question,
 * task, correction, diagnostic or a source title. */
export function canSaveComposition(draft: Draft) {
  return !!draft.questions.length && !!(draft.bank || draft.source || draft.parts) &&
    (draft.parts ?? [draft]).every(part => !part.current && part.chapter.domain !== 'logistique-pq' &&
      !part.chapter.context && !!(part.source || part.bank || part.origin === 'create'))
}

async function materialize(input: Inputs, allowed: Chapter[], resolve: Resolve) {
  const { sources, personal, firstPersonal } = input
  if (!Array.isArray(sources) || !sources.length || typeof firstPersonal !== 'boolean' ||
    (firstPersonal && !personal)) throw invalid()
  const own = personal && openAuthored(personal, allowed)
  if (own && !canCombine(own)) throw invalid()
  let result: Draft | undefined = own && firstPersonal ? { ...own, authoredId: undefined } : undefined
  for (const source of sources) {
    if (!Number.isInteger(source.support) || source.support < 0 || source.support > currentSupport ||
      (('bank' in source) === ('sheet' in source))) throw invalid()
    const copy = { ...await resolve(source), supportVersion: source.support }
    if (copy.current || copy.parts || !canCombine(copy) || !copy.bank && !copy.source) throw invalid()
    result = result ? combine(result, copy) : copy
  }
  if (!result) throw invalid()
  if (own && !firstPersonal) {
    if (own.chapter.domain !== result.chapter.domain) throw invalid()
    result = { ...result, questions: [...result.questions, ...own.questions] }
  }
  return result
}

export async function makeEdition(draft: Draft, allowed: Chapter[], title: string, resolve: Resolve): Promise<Edition> {
  if (!canSaveComposition(draft) || !present(title)) throw invalid()
  const id = crypto.randomUUID()
  const parts = draft.parts ?? [draft]
  const sources: Source[] = []
  for (const part of parts) {
    const support = part.supportVersion ?? currentSupport
    if (part.bank) sources.push({ bank: part.bank, support })
    else if (part.source) {
      const { id, version, seed } = part.source
      sources.push({ sheet: { id, version, seed }, support })
    }
  }
  const questions = draft.questions.filter(q => !q.origin && q.unit === 'Questions ajoutées')
  const domain = draft.chapter.domain
  const topic = allowed.find(c => c.domain === domain)?.topic
  if (questions.length && !topic) throw invalid()
  const input: Inputs = {
    sources, firstPersonal: parts[0].origin === 'create',
    personal: questions.length && topic ? { id, title, domain, topic, questions } : undefined,
  }
  const base = await materialize(input, allowed, resolve)
  const indices = new Map<string, number[]>()
  base.questions.forEach((q, i) => {
    const key = canonicalJson(q)
    const list = indices.get(key) ?? []
    list.push(i)
    indices.set(key, list)
  })
  const order = draft.questions.map(q => indices.get(canonicalJson(q))?.shift() ?? -1)
  if (order.includes(-1)) throw Error('Une question de la source a changé. Ses corrections restent dans cet onglet.')
  const check = { ...base, questions: selectBlocks(base.questions, order) }
  if (fingerprint(check) !== fingerprint(draft)) throw invalid()
  return { id, title, ...input, order, fingerprint: fingerprint(base) }
}

export async function reopenEdition(item: Edition, allowed: Chapter[], resolve: Resolve): Promise<Draft> {
  const base = await materialize(item, allowed, resolve)
  if (!present(item.id) || !present(item.title) || fingerprint(base) !== item.fingerprint) throw invalid()
  const questions = selectBlocks(base.questions, item.order)
  return { ...base, questions, title: item.title, compositionId: item.id, modified: false }
}

function read(scope: string): Edition[] {
  if (!scope || scope !== sessionKey()) throw invalid()
  const raw = localStorage.getItem(compositionKey(scope))
  if (!raw) return []
  const data = JSON.parse(raw)
  if (data?.version !== 1 || !Array.isArray(data.items) || data.items.some((item: Edition) =>
    !present(item?.id) || !present(item.title) || !Array.isArray(item.order) || !item.order.length) ||
    new Set(data.items.map((item: Edition) => item.id)).size !== data.items.length) throw invalid()
  return data.items
}

export function editions(scope: string) {
  return read(scope).map(({ id, title, order }) => ({ id, title, count: order.length }))
}

export function deleteEdition(scope: string, id: string) {
  const items = read(scope).filter(item => item.id !== id)
  if (items.length) localStorage.setItem(compositionKey(scope), JSON.stringify({ version: 1, items }))
  else localStorage.removeItem(compositionKey(scope))
}

function resolver(scope: string): Resolve {
  return async source => {
    const { currentSheet, access } = await import('./library')
    if (scope !== sessionKey()) throw invalid()
    if ('bank' in source) {
      const { prepareSelection } = await import('./programmes')
      return prepareSelection(access(), source.bank, source.support)
    }
    const worksheet = await currentSheet(source.sheet)
    if (!worksheet || scope !== sessionKey()) throw invalid()
    const { copyWorksheet } = await import('./worksheet')
    return copyWorksheet(access(), worksheet, source.sheet.seed, false, source.support)
  }
}

export async function saveEdition(scope: string, allowed: Chapter[], draft: Draft, title: string) {
  const item = await makeEdition(draft, allowed, title, resolver(scope))
  const items = [item, ...read(scope)]
  localStorage.setItem(compositionKey(scope), JSON.stringify({ version: 1, items }))
  return item.id
}

export async function openEdition(scope: string, allowed: Chapter[], id: string) {
  const saved = read(scope).find(item => item.id === id)
  if (!saved) throw invalid()
  const copy = await reopenEdition(saved, allowed, resolver(scope))
  if (!read(scope).some(item => item.id === id)) throw invalid()
  return copy
}
