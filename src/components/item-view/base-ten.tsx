import type { CSSProperties } from 'react'
import { createRng, shuffle } from '@/math/rng'
import type { MathItem, PreviewMode } from '@/math/types'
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

export function MixedBaseTenCollection({ collection, mode, exerciseNumber }: {
  collection: NonNullable<MathItem['baseTen']>; mode: PreviewMode; exerciseNumber?: number
}) {
  const { hundreds, tens, ones } = collection
  const rng = createRng(collection.scatterSeed ?? (hundreds * 10_000 + tens * 100 + ones + 1))
  const pieces = shuffle(rng, [
    ...Array.from({ length: hundreds }, () => 'plate' as const),
    ...Array.from({ length: tens }, () => 'rod' as const),
    ...Array.from({ length: ones }, () => 'cube' as const),
  ])
  const columns = Math.max(4, Math.min(11, Math.ceil(Math.sqrt(pieces.length * 2.7))))
  const value = hundreds * 100 + tens * 10 + ones
  return <div className="mixed-base-ten">
    {exerciseNumber != null && <h3>Exercice {exerciseNumber}</h3>}
    <p>Écris le total d’unités et le nombre de dizaines complètes.</p>
    <div className="mixed-base-ten-field" style={{ '--mixed-columns': columns } as CSSProperties}>
      {pieces.map((kind, index) => <div className="mixed-base-ten-piece" key={index} style={{
        transform: `translate(${((rng() - .5) * 16).toFixed(1)}%, ${((rng() - .5) * 16).toFixed(1)}%)`,
      }}><BaseTenPieces kind={kind} count={1} /></div>)}
    </div>
    <div className="mixed-base-ten-answers">
      <span>Unités en tout <b>{mode === 'answers' ? value : ' '}</b></span>
      <span>Dizaines complètes <b>{mode === 'answers' ? Math.floor(value / 10) : ' '}</b></span>
    </div>
  </div>
}
