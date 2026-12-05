import type { AdditionObject } from '@/math/addition-theory-content'
import './addition-theory-visuals.css'

type CountingObject = AdditionObject | 'dot'
type ApplePicture = 'lea-karim-pommes-separees' | 'lea-karim-pommes-ensemble' | 'pommes-deux-groupes' | 'pommes-total'

const assets = {
  apple: { file: 'pomme.png', singular: 'pomme', plural: 'pommes' },
  cup: { file: 'tasse.png', singular: 'tasse', plural: 'tasses' },
  book: { file: 'cahier.png', singular: 'cahier', plural: 'cahiers' },
  dot: { file: 'point.png', singular: 'point', plural: 'points' },
}
const directory = `${import.meta.env.BASE_URL}lib/images/maths/addition/`

export function additionAppleImage(picture: ApplePicture) {
  return `${directory}${picture}.webp`
}

function quantity(object: CountingObject, count: number) {
  const { singular, plural } = assets[object]
  return `${count} ${count === 1 ? singular : plural}`
}

function ObjectRow({ object, count }: { object: CountingObject; count: number }) {
  return (
    <span className="addition-theory-object-row" aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <img
          key={index}
          className="addition-theory-object"
          src={directory + assets[object].file}
          alt=""
          width={160}
          height={160}
        />
      ))}
    </span>
  )
}

export function AdditionScene({ object, left, right }: {
  object: AdditionObject
  left: number
  right: number
}) {
  const description = `Léa a ${quantity(object, left)}. Karim a ${quantity(object, right)}.`
  return (
    <div className="addition-theory-scene-layout" role="img" aria-label={description}>
      <img
        className="addition-theory-scene-background"
        src={directory + 'lea-karim.webp'}
        alt=""
        width={840}
        height={560}
      />
      <div className="addition-theory-scene-objects" aria-hidden="true">
        <ObjectRow object={object} count={left} />
        <ObjectRow object={object} count={right} />
      </div>
    </div>
  )
}

export function AdditionGroups({ object, left, right }: {
  object: AdditionObject
  left: number
  right: number
}) {
  const description = `Un groupe de ${quantity(object, left)} et un groupe de ${quantity(object, right)}.`
  return (
    <div className="addition-theory-groups" role="img" aria-label={description}>
      <span className="addition-theory-group">
        <ObjectRow object={object} count={left} />
      </span>
      <strong className="addition-theory-group-plus" aria-hidden="true">+</strong>
      <span className="addition-theory-group">
        <ObjectRow object={object} count={right} />
      </span>
    </div>
  )
}

export function AdditionAppleEquation({ left, right }: { left: number; right: number }) {
  const total = left + right
  return (
    <div className="addition-theory-apple-equation" role="img"
      aria-label={`Groupe 1, ${quantity('apple', left)}, plus groupe 2, ${quantity('apple', right)}, égale total, ${quantity('apple', total)}.`}>
      <div><ObjectRow object="apple" count={left} /><strong>Groupe 1</strong></div>
      <strong className="addition-theory-group-plus">+</strong>
      <div><ObjectRow object="apple" count={right} /><strong>Groupe 2</strong></div>
      <strong>=</strong>
      <div><ObjectRow object="apple" count={total} /><strong>Total</strong></div>
    </div>
  )
}

export function AdditionCount({ count }: { count: number }) {
  return (
    <span className="addition-theory-count" role="img" aria-label={quantity('dot', count)}>
      <ObjectRow object="dot" count={count} />
    </span>
  )
}
