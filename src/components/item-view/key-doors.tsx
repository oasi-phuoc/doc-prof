import type { CSSProperties } from 'react'
import type { KeyDoorPuzzle } from '@/math/key-doors'
import { PictureSprite } from './picture-elements'

const leftEdge = 21
const rightEdge = 79

export function KeyDoorView({ activity, show }: { activity: KeyDoorPuzzle; show: boolean }) {
  const rows = Math.ceil(activity.keys.length / 2)
  const sides = [activity.keys.slice(0, rows), activity.keys.slice(rows)]
  const doorColumns = 2
  const doorRows = Math.ceil(activity.doors.length / doorColumns)
  const doorWidth = 11
  const doors = activity.doors.map((number, index) => ({
    number,
    x: 23 + (index % doorColumns + .5) * 54 / doorColumns,
    y: (Math.floor(index / doorColumns) + .5) * 100 / doorRows,
  }))
  const positions = new Map(doors.map(door => [door.number, door]))
  const points = sides.map(keys => keys.map(({ result }, index) => ({
    y: (index + .5) * 100 / keys.length,
    door: positions.get(result),
  })))
  const linked = sides.map(keys => new Set(keys.map(({ result }) => result)))

  return (
    <div className="picture-key-match" style={{
      '--key-rows': rows, '--door-rows': doorRows, '--door-width': `${doorWidth}%`,
      '--key-column-width': `${leftEdge}%`,
    } as CSSProperties}>
      {show && <svg className="picture-key-links" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {points.flatMap((side, index) => side.map(({ y, door }, i) => door && <line key={`${index}-${i}`}
          x1={index === 0 ? leftEdge : rightEdge} y1={y}
          x2={door.x + (index === 0 ? -doorWidth / 2 : doorWidth / 2)} y2={door.y}
          vectorEffect="non-scaling-stroke" />))}
      </svg>}
      {sides.map((keys, side) => <div key={side} className="picture-key-column" data-side={side === 0 ? 'left' : 'right'}>
        {keys.map(({ text, result }, index) => <div className="picture-key" key={index}
          data-edit-object={doors.length + side * rows + index}
          style={{ top: `${points[side]![index]!.y}%` }}>
          <img className="picture-key-image" src="/lib/images/maths/collections/cle-etiquette.webp" alt="" />
          <span className="picture-key-tag">
            {text}{show && <strong> = {result}</strong>}
          </span>
          <i className="picture-key-point" data-correct={show && positions.has(result) || undefined} aria-hidden="true" />
        </div>)}
      </div>)}
      {doors.map(({ number, x, y }, index) => <div key={number} data-edit-object={index} className="picture-door" style={{ left: `${x}%`, top: `${y}%` }}>
        <PictureSprite file="accessoires" index={2} rows={2} />
        <strong data-correct={show && linked.some(side => side.has(number)) || undefined}>{number}</strong>
        <i className="picture-key-point is-left" data-correct={show && linked[0]!.has(number) || undefined} aria-hidden="true" />
        <i className="picture-key-point is-right" data-correct={show && linked[1]!.has(number) || undefined} aria-hidden="true" />
      </div>)}
    </div>
  )
}
