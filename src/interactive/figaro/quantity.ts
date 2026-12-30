import type { Question } from './catalog'
import type { BankCopy } from './programmes'

type Portion = { name: string; items: Question[] }
type SetSize = { name: string; start: number; length: number; example?: string }
export type Distribution = { units: SetSize[]; blocks: number[][]; totals: number[] }

/** Take one intact document or independent item from each section in turn.
 * Never offer a size which cuts a document or silently omits a section. */
export function distribute(portions: Portion[]): Distribution {
  const blocks: number[][] = []
  const totals: number[] = []
  const sections: number[][][] = []
  let start = 0
  const units = portions.map(({ name, items }) => {
    const groups: number[][] = []
    const seen = new Set<string>()
    for (const [i, q] of items.entries()) {
      if (q.group && items[i - 1]?.group === q.group) groups.at(-1)!.push(start + i)
      else {
        if (q.group && seen.has(q.group)) throw Error('Ordre des documents incohérent.')
        if (q.group) seen.add(q.group)
        groups.push([start + i])
      }
    }
    if (groups.length) sections.push(groups)
    const section = { name, start, length: items.length, example: items[0]?.prompt }
    start += items.length
    return section
  })
  let total = 0
  for (let pass = 0; total < start; pass++) {
    for (const section of sections) {
      const group = section[pass]
      if (!group) continue
      blocks.push(group)
      total += group.length
      if (blocks.length >= sections.length) totals.push(total)
    }
  }
  return { units, blocks, totals }
}

export function sizeOf(distribution: Distribution, limit?: number) {
  const { units, blocks, totals } = distribution
  const count = limit === undefined ? totals.length : totals.indexOf(limit) + 1
  if (limit !== undefined && !count) throw Error('Quantité incompatible avec les documents sélectionnés.')
  const all = blocks.slice(0, blocks.length - totals.length + count)
  const positions = new Set(all.flat())
  return { positions, sections: units.map(section => ({
    ...section,
    count: [...positions].filter(i => section.start <= i && i < section.start + section.length).length,
  })) }
}

/** Preserve catalogue order, and record only the requested quantity for a replay. */
export function selectedSize(pool: BankCopy, limit?: number): BankCopy {
  if (limit === undefined) return pool
  if (pool.bank.limit != null || pool.chapter.domain === 'logistique-pq') throw Error('Sélection figée.')
  const { positions } = sizeOf(pool.distribution, limit)
  return { ...pool, bank: { ...pool.bank, limit }, questions: pool.questions.filter((_, i) => positions.has(i)) }
}
