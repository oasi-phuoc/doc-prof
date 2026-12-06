import type { MathItem } from '@/math/types'
import plate from '@/math/media/base-ten/plaque.png'
import rod from '@/math/media/base-ten/barre.png'
import cube from '@/math/media/base-ten/cube.png'
import './base-ten.css'

const blocks = {
  plate: { image: plate, label: 'Plaques', value: 100 },
  rod: { image: rod, label: 'Barres', value: 10 },
  cube: { image: cube, label: 'Unités', value: 1 },
} as const

export function BaseTenPieces({ kind, count, label, showEmpty }: {
  kind: keyof typeof blocks
  count: number
  label?: string
  showEmpty?: boolean
}) {
  return (
    <span className="base-ten-pieces" data-base-ten-kind={kind} role={label ? 'img' : undefined} aria-label={label}>
      {count === 0 && showEmpty ? <span aria-hidden="true">–</span> : Array.from({ length: count }, (_, i) => (
        <img key={i} src={blocks[kind].image} alt="" />
      ))}
    </span>
  )
}

export function BaseTenCollection({ collection, showValues }: {
  collection: NonNullable<MathItem['baseTen']>
  showValues?: boolean
}) {
  const groups = [
    { kind: 'plate', count: collection.hundreds },
    { kind: 'rod', count: collection.tens },
    { kind: 'cube', count: collection.ones },
  ] as const
  return (
    <div className="math-base-ten">
      {groups.map(({ kind, count }) => {
        const { label, value } = blocks[kind]
        return (
          <div key={kind} className="math-base-ten-group">
            <b>{showValues ? `${value} · ${label}` : label}</b>
            <BaseTenPieces kind={kind} count={count} label={`${label} : ${count}`} showEmpty />
          </div>
        )
      })}
    </div>
  )
}
