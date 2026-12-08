import type { CSSProperties } from 'react'
import { beeColorTargets, BLACKJACK_OUTLINES, type PictureMathActivity } from '@/math/arithmetic-pictures'
import { PictureAnswer, PictureSprite, TileGrid } from './picture-elements'
import { DecomposeFormula, DecomposeFormulaExample } from './decompose'

const beeColors = ['#b8e8b1', '#ffe78d', '#aad8ef']
type Maze = Extract<PictureMathActivity, { cells: unknown }>
type Multiplication = Extract<PictureMathActivity, { kind: 'multiply' }>

function BeeMaze({ activity, show }: { activity: Maze; show: boolean }) {
  const { width, height, cells, route } = activity
  const radius = 18
  const cellWidth = radius * Math.sqrt(3)
  const rowHeight = radius * 1.5
  const halfWidth = cellWidth / 2
  const outline = `0,${-radius} ${halfWidth},${-radius / 2} ${halfWidth},${radius / 2} 0,${radius} ${-halfWidth},${radius / 2} ${-halfWidth},${-radius / 2}`
  const pos = (index: number) => {
    const row = Math.floor(index / width)
    return [halfWidth + 1 + (index % width + (row % 2) * .5) * cellWidth, radius + 1 + row * rowHeight] as const
  }
  const solution = new Set(route)
  const max = activity.beeTargetMax ?? 10
  const targets = beeColorTargets(max)
  const viewWidth = (width + .5) * cellWidth + 2
  const viewHeight = (height - 1) * rowHeight + 2 * radius + 2
  const positionedCells = cells.map((cell, index) => ({ ...cell, position: pos(index) }))
  return <div className="picture-bee">
    <div className="picture-maze-icon"><PictureSprite file="animaux-calcul" index={0} rows={2} /><span>Abeille</span></div>
    <div className="picture-honeycomb">
      <svg viewBox={`0 0 ${viewWidth} ${viewHeight}`} aria-label="Labyrinthe de calculs">
        {positionedCells.map(({ color, position: [x, y] }, i) => (
          <polygon key={i} transform={`translate(${x} ${y})`} points={outline}
            stroke="#67583a" strokeWidth="1" vectorEffect="non-scaling-stroke"
            fill={show && color != null ? beeColors[targets.indexOf(color)] ?? '#fff' : '#fff'} />
        ))}
        {positionedCells.map(({ text, position: [x, y] }, i) => {
          const [a, b] = text.split(' + ')
          return <text key={i} x={x} y={y} fontSize={max > 100 ? 7 : 9} textAnchor="middle" dominantBaseline="central"
            className={show && solution.has(i) ? 'picture-svg-solution' : undefined}>
            {max > 1000 ? <><tspan x={x} dy="-.53em">{a} +</tspan><tspan x={x} dy="1.06em">{b}</tspan></> : text}
          </text>
        })}
      </svg>
    </div>
    <div className="picture-maze-icon"><PictureSprite file="animaux-calcul" index={1} rows={2} /><span>Ruche</span></div>
  </div>
}

function SquareMaze({ activity, show }: { activity: Maze; show: boolean }) {
  const { cells, width, route, kind, target } = activity
  const isPaths = kind === 'paths'
  const paths = [0, 1].map((branch) => route.filter((i) => cells[i]?.route === branch))
  const starts = paths.map((path) => path[0] ?? 0)
  const ends = paths.map((path) => path.at(-1) ?? 0)
  const solutions = new Set(route)
  const iconRow = (positions: number[], footer: boolean) => <div className="picture-maze-animals" style={{ gridTemplateColumns: `repeat(${width}, minmax(0, 1fr))` }}>
    {positions.map((position, i) =>
      <div key={i} style={{ gridColumn: position % width + 1 }}>
        <PictureSprite file="animaux-calcul" index={footer ? i === 0 ? 5 : 3 : i === 0 ? 4 : 2} rows={2} />
        <strong>{footer ? i === 0 ? 'Faon' : 'Renardeau' : i === 0 ? `Biche · ${target}` : `Renarde · ${target === 3 ? 5 : 3}`}</strong>
      </div>)}
  </div>
  return <div className={`picture-square-maze${isPaths ? ' is-animal-maze' : ''}`}>
    {isPaths ? iconRow(starts, false) : <strong className="picture-maze-start">→</strong>}
    <div className="picture-maze-grid" style={{ '--maze-columns': width } as CSSProperties}>
      {cells.map(({ text, route: branch }, i) => <span key={i}
        className={show && solutions.has(i) ? branch === 1 ? 'picture-route-two' : 'picture-route-one' : ''}>{text}</span>)}
    </div>
    {isPaths ? iconRow(ends, true) : <strong className="picture-maze-end">→ <span>{target}</span></strong>}
  </div>
}

function Multiply({ activity, show, answer }: { activity: Multiplication; show: boolean; answer: string }) {
  const { form, groups, rows, columns } = activity
  const grouped = form === 'eggs' || form === 'counters'
  const total = activity.groupSize ?? rows * columns
  const calculation = groups === 1 ? `${rows} × ${columns}` : grouped ? `${groups} × ${total}` : `${groups} × (${rows} × ${columns})`
  return <div className={`picture-multiply is-${form}`}>
    {grouped ? <div className="picture-multiply-groups">
      {Array.from({ length: groups }, (_, i) => <span key={i} className="picture-multiply-collection" style={{ '--group-columns': columns } as CSSProperties}>
        {Array.from({ length: total }, (_, unit) => <i key={unit} aria-hidden="true" />)}
      </span>)}
    </div> : <div className="picture-multiply-grids">
      {Array.from({ length: groups }, (_, i) => <TileGrid key={i} rows={rows} columns={columns} className={form === 'chocolate' ? 'is-chocolate' : ''} covered={form === 'patio'} />)}
    </div>}
    <div className="picture-multiply-answers"><span>Calcul <PictureAnswer value={show ? calculation : undefined} /></span>
      <span>Total <PictureAnswer value={show ? answer : undefined} /></span></div>
  </div>
}

function SeedBag({ quantity }: { quantity: number }) {
  return <span className="picture-seed-bag">
    <PictureSprite file="accessoires" index={0} rows={2} />
    <strong style={{ '--seed-bag-digits': String(quantity).length } as CSSProperties}>{quantity}</strong>
  </span>
}

export function ArithmeticPictureView({ activity, show, answer }: { activity: PictureMathActivity; show: boolean; answer: string }) {
  if (activity.kind === 'bee') return <BeeMaze activity={activity} show={show} />
  if (activity.kind === 'maze' || activity.kind === 'paths') return <SquareMaze activity={activity} show={show} />
  if (activity.kind === 'pyramid') {
    let offset = activity.rows.flat().length
    const hexagons = activity.shape === 'hexagone'
    return <div className="picture-pyramid" data-example={activity.example || undefined} style={{ '--pyramid-levels': activity.rows.length } as CSSProperties} data-shape={hexagons ? 'hexagone' : 'carre'}>
      {activity.example && <p><strong>Exemple</strong></p>}
      {[...activity.rows].reverse().map((row) => {
        offset -= row.length
        const below = activity.rows[activity.rows.length - row.length - 1]
        return <div className="picture-slots" key={row.length}>{row.map((number, i) => {
          const given = activity.example || activity.given.includes(offset + i)
          const value = activity.example && below ? (
            <span className="picture-pyramid-calculation">
              <span>{below[i]} + {below[i + 1]}</span><span>= {number}</span>
            </span>
          ) : given || show ? number : undefined
          if (hexagons) return <span key={i} className={`picture-answer pyramid-hexagon${given ? ' is-given' : ''}`}
            aria-label={value == null ? 'Réponse' : undefined}>
            <svg viewBox="0 0 40 36" preserveAspectRatio="none" aria-hidden="true">
              <polygon points="20,1 39,9 39,27 20,35 1,27 1,9" vectorEffect="non-scaling-stroke" />
            </svg>
            <span className="pyramid-hexagon-value">{value}</span>
          </span>
          return <PictureAnswer key={i} className={given ? 'is-given' : ''} value={value} />
        })}</div>
      })}
    </div>
  }
  if (activity.kind === 'thirty') {
    const pairs = activity.values.length / 2
    const number = activity.values.reduce((seed, value) => seed * 3 + value, 0)
    const outline = activity.outline ?? BLACKJACK_OUTLINES[number % BLACKJACK_OUTLINES.length]
    return <div className="picture-blackjack" data-outline={outline} style={{ '--card-pairs': pairs } as CSSProperties}>
      {Array.from({ length: pairs }, (_, pair) => (
        <div className="picture-blackjack-pair" key={pair}>
          {activity.values.slice(pair * 2, pair * 2 + 2).map((value, i) => {
            const missing = pair * 2 + i === activity.hidden && !show
            return <span className="picture-blackjack-face" data-solution={show && pair * 2 + i === activity.hidden || undefined} key={i} aria-label={missing ? 'Carte à compléter' : undefined}>
              {missing ? '' : value}
            </span>
          })}
        </div>
      ))}
    </div>
  }
  if (activity.kind === 'twenty') return <div className="picture-complement is-twenty">
    {activity.values.map((number, i) => <PictureAnswer key={i} className={i !== activity.hidden ? 'is-given' : ''}
      value={i !== activity.hidden || show ? number : undefined} />)}
  </div>
  if (activity.kind === 'decompose') return <>
    {activity.example && <DecomposeFormulaExample calculation={activity.example} />}
    <DecomposeFormula formula={activity.formula} missing={activity.missing} mode={show ? 'answers' : 'student'} />
  </>
  if (activity.kind === 'keys') return <div className="picture-key-match">
    <div>{activity.keys.map(({ text, result }, i) => <div className="picture-key" key={i}>
      <PictureSprite file="accessoires" index={1} rows={2} /><span>{text}</span>
      <span className="picture-link-dot" title={show && !activity.doors.includes(result) ? 'Aucune porte' : undefined} />
    </div>)}</div>
    <svg viewBox="0 0 120 110" preserveAspectRatio="none" aria-hidden="true">
      {show && activity.keys.map(({ result }, i) => {
        const target = activity.doors.indexOf(result)
        return target < 0 ? null : <line key={i} x1="2" y1={(i + .5) * 110 / activity.keys.length}
          x2="118" y2={(target + .5) * 110 / activity.doors.length} stroke="var(--math-answer-color, #23629a)" strokeWidth="1.3" />
      })}
    </svg>
    <div>{activity.doors.map((number) => <div className="picture-door" key={number}><span className="picture-link-dot" />
      <PictureSprite file="accessoires" index={2} rows={2} /><strong>{number}</strong></div>)}</div>
  </div>
  if (activity.kind === 'birds') {
    const half = Math.ceil(activity.bags.length / 2)
    const bagRow = (bags: readonly number[], below = false) => <div className={`picture-bird-bags${below ? ' is-below' : ''}`}
      style={{ '--seed-bag-columns': bags.length } as CSSProperties}>
      {bags.map(number => <span key={number}>
        <SeedBag quantity={number} /><i className="picture-link-dot" aria-hidden="true" />
      </span>)}
    </div>
    return <div className="picture-feeders">
      {bagRow(activity.bags.slice(0, half))}
      <div className="picture-feeder-cards">{activity.birds.map(({ name, given, bags, total }, i) => <section key={name} aria-label={name}>
        <i className="picture-link-dot" aria-hidden="true" />
        <div className="picture-feeder-target">
          <PictureSprite file="accessoires" index={3} rows={2} className={`picture-feeder-bird picture-bird-${i}`} />
          <strong className="picture-feeder-total" aria-label={`Total voulu par ${name} : ${total}`}>{total}</strong>
        </div>
        {given.length > 0 && <div className="picture-feeder-given" aria-label="Sacs déjà disponibles">
          {given.map((quantity, index) => <SeedBag key={index} quantity={quantity} />)}
        </div>}
        {show && <div className="picture-feeder-solution" aria-label="Sacs à relier">
          {bags.map((quantity, index) => <SeedBag key={index} quantity={quantity} />)}
        </div>}
        <i className="picture-link-dot is-below" aria-hidden="true" />
      </section>)}</div>
      {bagRow(activity.bags.slice(half), true)}
    </div>
  }
  if (activity.kind === 'pirates') return <div className="picture-pirates">
    <div className="picture-pirate-chest"><PictureSprite file="accessoires" index={4} rows={2} />
      <strong>Code du coffre&nbsp;: {activity.code.join(' · ')}</strong></div>
    <div className="picture-pirate-scrolls">{activity.scrolls.map(({ name, calculations, valid }) => <section key={name}>
      <strong className={show && valid ? 'is-solution' : ''}>{name}</strong>
      <PictureSprite file="accessoires" index={5} rows={2} />
      <ul>{calculations.map(({ text, result }, i) => <li key={i}>{text}{show && ` = ${result}`}</li>)}</ul>
    </section>)}</div>
  </div>
  if (activity.kind === 'multiply') return <Multiply activity={activity} show={show} answer={answer} />
  return null
}
