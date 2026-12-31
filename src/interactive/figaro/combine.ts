import { canonicalJson } from '../domain/seeds'
import type { Chapter, Question, SupportVersion } from './catalog'
import type { BankCopy } from './programmes'
import type { CurrentCopy } from './current'
import type { Reference } from './worksheet'

export type Draft = Partial<Pick<BankCopy, 'issues' | 'bank' | 'tasks'>> & {
  chapter: Chapter
  questions: Question[]
  ids: string[]
  title: string
  origin: 'theme' | 'fiche' | 'create' | 'saved' | 'bank' | 'combined'
  source?: Reference
  current?: CurrentCopy['current']
  order?: number[]
  modified?: boolean
  supportVersion?: SupportVersion
  authoredId?: string
  compositionId?: string
  parts?: Draft[]
}

export function canCombine(copy: Draft) {
  return copy.chapter.domain !== 'logistique-pq' && !copy.chapter.context &&
    !['theme', 'fiche'].includes(copy.origin) && !!(copy.questions.length || copy.tasks?.length)
}

// Identify material, independently of choice order, local IDs and the
// explanation. Equal headings on distinct geometries must remain distinct.
const content = (q: Question) => canonicalJson([
  q.prompt.toLocaleLowerCase('fr').trim(), q.context, q.audio, q.audioParts, q.images,
  q.clock, q.figure, q.fractionFigure, q.numberSequence, q.choices.map((text, i) =>
    q.choiceImages?.[i] ?? text.trim().toLocaleLowerCase('fr')).sort(),
])

const identity = (q: Question) => canonicalJson([
  q.unit, q.origin, q.prompt, q.context, q.audio, q.audioParts, q.maxListens, q.images,
  q.clock, q.figure, q.fractionFigure, q.numberSequence, q.choices, q.choiceImages, q.correct,
])

// The baseline lives only as long as the edited copy in this tab. Never put
// the source answers or document contents into storage to track an edit.
const originals = new WeakMap<Question, Question>()
export function editCopy(previous: Question, next: Question) {
  if (previous !== next && (previous.origin || previous.unit !== 'Questions ajoutées')) {
    originals.set(next, originals.get(previous) ?? previous)
  }
  return next
}

/** Checkbox changes keep edits only on exact source matches. A new draw
 * carries annotations alone. The same local ID can refer to another document. */
export function keepEdits(previous: Draft, next: Draft, action: 'draw' | 'selection' = 'draw'): Draft {
  if (!previous.modified) return next
  const notes = new Map(previous.questions.filter(q => q.origin || q.unit !== 'Questions ajoutées')
    .map(q => [identity(originals.get(q) ?? q), q]))
  const additions = previous.questions.filter(q => !q.origin && q.unit === 'Questions ajoutées')
  let edited = !!additions.length
  const questions = next.questions.map(q => {
    const old = notes.get(identity(q))
    if (!old) return q
    const changed = identity(old) !== identity(q)
    if (changed ? action === 'draw' : q.hint === old.hint && q.explanation === old.explanation) return q
    edited = true
    return editCopy(q, { ...q, hint: old.hint, explanation: old.explanation,
      ...(changed && { prompt: old.prompt, choices: old.choices.slice(), correct: old.correct }) })
  })
  return { ...next, questions: [...questions, ...additions], modified: edited }
}

/** A new seed, reordered choices or swapped blocks alone are not new material. */
export function sameMaterial(first: Draft, second: Draft) {
  const signature = (draft: Draft) => canonicalJson([
    draft.questions.filter(q => q.origin).map(content).sort(),
    (draft.tasks ?? []).map(task => canonicalJson(task)).sort(),
  ])
  return signature(first) === signature(second)
}

/** Keep every source for independent access checks. Combined copies never
 * leave the device. A failed addition leaves the original draft untouched. */
export function combine(first: Draft, extra: Draft): Draft {
  if (!canCombine(first) || !canCombine(extra) || extra.parts) throw Error('Ce cas se joue séparément.')
  const parts = [...first.parts ?? [first], extra]
  if (parts.some(p => !canCombine(p) || p.parts)) throw Error('Cette préparation n’est pas compatible.')
  if (extra.source && parts.slice(0, -1).some(p => p.source?.id === extra.source?.id)) {
    throw Error('Cette fiche est déjà dans la préparation.')
  }
  const prompts = new Set(first.questions.map(content))
  if (extra.questions.some(q => prompts.has(content(q)))) {
    throw Error('Une question identique figure déjà dans le jeu. Choisis une autre sélection.')
  }
  const tracks = new Set(first.questions.flatMap(q => q.audio ? [q.audio] : []))
  if (extra.questions.some(q => q.audio && tracks.has(q.audio))) {
    throw Error('Cette écoute fait déjà partie du jeu. Conserve un seul groupe de questions pour cette piste.')
  }
  const oldTasks = new Set(first.tasks?.map(t => canonicalJson(t)))
  if (extra.tasks?.some(t => oldTasks.has(canonicalJson(t)))) {
    throw Error('Cet atelier figure déjà dans le jeu. Choisis une autre activité.')
  }
  const annotate = (p: Draft, index: number) => (p.source?.issues ?? p.issues ?? []).map(issue => ({
    ...issue, source: (index + 1) + ' · ' + p.title + ' · ' + issue.source,
  }))
  return {
    title: 'Jeu composé · ' + parts.length + ' sources',
    origin: 'combined', parts, ids: [], chapter: first.chapter, modified: true, current: first.current,
    questions: [...first.questions, ...extra.questions.map(q => ({
      ...q, group: q.group && 'part-' + parts.length + '/' + q.group,
    }))],
    tasks: [...first.tasks ?? [], ...extra.tasks ?? []], issues: parts.flatMap(annotate),
  }
}
