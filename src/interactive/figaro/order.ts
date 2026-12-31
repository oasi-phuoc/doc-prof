import { shuffle, type Rng } from '@/math/rng'
import type { Question } from './catalog'
import type { Draft } from './combine'

/** Documents travel as a whole. If a source repeats the same identifier in
 * separate runs, its references are ambiguous and its order stays fixed. */
export function series(questions: Question[]) {
  const groups: number[][] = []
  const seen = new Set<string>()
  for (const [i, q] of questions.entries()) {
    if (q.group && q.group === questions[i - 1]?.group) {
      groups.at(-1)!.push(i)
    } else {
      if (q.group) {
        if (seen.has(q.group)) return []
        seen.add(q.group)
      }
      groups.push([i])
    }
  }
  return groups
}

export function canShuffle(questions: Question[]) {
  return series(questions).length > 1
}

export function shuffledOrder(questions: Question[], random: Rng = Math.random) {
  const groups = series(questions)
  if (groups.length < 2) throw Error('Ordre protégé.')
  const mixed = shuffle(random, groups)
  if (mixed.every((g, i) => groups[i] === g)) mixed.push(mixed.shift()!)
  return mixed.flat()
}

export function reorder(questions: Question[], order: number[]) {
  if (!Array.isArray(order) || order.length !== questions.length) throw Error('Ordre incompatible.')
  return selectBlocks(questions, order)
}

export function selectBlocks(questions: Question[], order: number[]) {
  const groups = new Map(series(questions).map(group => [group[0], group]))
  if (!Array.isArray(order) || !order.length || !groups.size) throw Error('Ordre incompatible.')
  for (let i = 0; i < order.length;) {
    const group = groups.get(order[i])
    if (!group || !group.every((n, j) => n === order[i + j])) throw Error('Document incomplet.')
    groups.delete(order[i])
    i += group.length
  }
  return order.map(i => questions[i])
}

/** An intact permutation can still be replayed from its seed. Once a block
 * is removed, keep the selection in the current tab, like a private edit. */
export function arrange(copy: Draft, order: number[]): Draft {
  if (copy.chapter.domain === 'logistique-pq' || copy.chapter.context) throw Error('Ordre protégé.')
  const questions = selectBlocks(copy.questions, order)
  if (questions.length !== copy.questions.length) return { ...copy, questions, order: undefined, modified: true }
  return { ...copy, questions, order: order.map(i => copy.order?.[i] ?? i) }
}

/** A missing picture in a choice can invalidate an entire listening passage.
 * Never give away which choice failed or split an indivisible passage. */
export function affectedQuestions(questions: Question[], ids: string[]) {
  const affected = new Set(ids)
  const groups = new Set(questions.flatMap((q, i) => q.group && affected.has(String(i)) ? [q.group] : []))
  return questions.flatMap((q, i) => affected.has(String(i)) || (q.group && groups.has(q.group)) ? [i] : [])
}

type SharedRound = { first: number; questions: Question[] }

/** Minimize the number of rooms, then balance their lengths. Each round
 * keeps consecutive whole documents, in the exact order shown on the board. */
export function sharedRounds(questions: Question[]): SharedRound[] {
  const groups = series(questions)
  if (!groups.length) return []
  const type = (q: Question) => q.origin?.source.exerciseType ?? 'personal'
  const maximum = 100
  const types = 16
  if (questions.length <= maximum && new Set(questions.map(type)).size <= types) return [{ first: 1, questions }]
  const best = new Map<number, { cost: number; count: number; next: number }>()
  best.set(groups.length, { cost: 0, count: 0, next: groups.length })
  for (let i = groups.length - 1; i >= 0; i--) {
    const seen = new Set<string>()
    let length = 0
    for (let j = i; j < groups.length; j++) {
      length += groups[j].length
      if (length > maximum) break
      for (const index of groups[j]) seen.add(type(questions[index]))
      if (seen.size > types) break
      const tail = best.get(j + 1)
      if (!tail) continue
      const cost = tail.cost + length * length
      const count = tail.count + 1
      const old = best.get(i)
      if (!old || count < old.count || (count === old.count && cost <= old.cost)) {
        best.set(i, { cost, count, next: j + 1 })
      }
    }
  }
  const rounds: SharedRound[] = []
  for (let i = 0; i < groups.length;) {
    const step = best.get(i)
    if (!step) return []
    const start = groups[i][0]
    rounds.push({ first: start + 1, questions: questions.slice(start, groups[step.next]?.[0]) })
    i = step.next
  }
  return rounds
}
