import { shuffle, type Rng } from '@/math/rng'
import type { Question } from './catalog'

/** Documents travel as a whole. If a source repeats the same identifier in
 * separate runs, its references are ambiguous and its order stays fixed. */
function series(questions: Question[]) {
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
  const groups = new Map(series(questions).map(group => [group[0], group]))
  if (!Array.isArray(order) || order.length !== questions.length || groups.size < 2) throw Error('Ordre incompatible.')
  for (let i = 0; i < order.length;) {
    const group = groups.get(order[i])
    if (!group || !group.every((n, j) => n === order[i + j])) throw Error('Document incomplet.')
    groups.delete(order[i])
    i += group.length
  }
  return order.map(i => questions[i])
}

/** A missing picture in a choice can invalidate an entire listening passage.
 * Never give away which choice failed or split an indivisible passage. */
export function affectedQuestions(questions: Question[], ids: string[]) {
  const affected = new Set(ids)
  const groups = new Set(questions.flatMap((q, i) => q.group && affected.has(String(i)) ? [q.group] : []))
  return questions.flatMap((q, i) => affected.has(String(i)) || (q.group && groups.has(q.group)) ? [i] : [])
}
