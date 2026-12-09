import type { CSSProperties } from 'react'
import { beeColorTargets, BLACKJACK_OUTLINES, CHOCOLATE_BAR_MIN_SIDE, subtractionPathTargets, type PictureMathActivity } from '@/math/arithmetic-pictures'
import { PictureAnswer, PictureSprite, TileGrid } from './picture-elements'
import { DecomposeFormula, DecomposeFormulaExample } from './decompose'
import { KeyDoorView } from './key-doors'
import { COLLECTION_ART } from '@/math/counting-collections'
import { scatterCountingObjectsInArea } from '@/math/counting-scatter'
import { createRng, int } from '@/math/rng'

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
  const { cells, width, height, route, kind, target } = activity
  const isPaths = kind === 'paths'
  const paths = [0, 1].map((branch) => route.filter((i) => cells[i]?.route === branch))
  const starts = paths.map((path) => path[0] ?? 0)
  const ends = paths.map((path) => path.at(-1) ?? 0)
  const solutions = new Set(route)
  const targets = subtractionPathTargets(activity)
  const iconRow = (positions: number[], footer: boolean) => <div className="picture-maze-animals"
    data-adjacent={Math.abs(positions[0]! % width - positions[1]! % width) < 2 || undefined}>
    {positions.map((position, i) => {
      const label = footer ? ['Faon', 'Renardeau'][i] : ['Biche', 'Renarde'][i] + `, résultat ${targets[i]}`
      return <div key={i} style={{ gridColumn: position % width + 1 }} role="img" aria-label={label}>
        {!footer && <strong className="picture-path-target" aria-hidden="true">{targets[i]}</strong>}
        <PictureSprite file="animaux-calcul" index={footer ? i === 0 ? 5 : 3 : i === 0 ? 4 : 2} rows={2} />
      </div>
    })}
  </div>
  return <div className={`picture-square-maze${isPaths ? ' is-animal-maze' : ''}`}
    style={{ '--maze-columns': width, '--maze-rows': height } as CSSProperties}>
    {isPaths ? iconRow(starts, false) : <strong className="picture-maze-start">→</strong>}
    <div className="picture-maze-grid">
      {cells.map(({ text, route: branch }, i) => <span key={i}
        className={show && solutions.has(i) ? branch === 1 ? 'picture-route-two' : 'picture-route-one' : ''}>{text}</span>)}
    </div>
    {isPaths ? iconRow(ends, true) : <strong className="picture-maze-end">→ <span>{target}</span></strong>}
  </div>
}

// The first five points trace the letter. Additional points fill in the strokes.
const marbleLetters = [
  [[0, 6], [3, 0], [6, 6], [1.5, 3], [4.5, 3], [3, 3], [.75, 4.5], [5.25, 4.5], [2.25, 1.5], [3.75, 1.5], [.35, 5.3], [5.65, 5.3]],
  [[5.5, .4], [2, 0], [0, 3], [2, 6], [5.5, 5.6], [3.75, 0], [.55, 1.35], [.55, 4.65], [3.75, 6], [0, 2.1], [0, 3.9], [1.3, .45]],
  [[0, 0], [5.8, 0], [0, 3], [0, 6], [5.8, 6], [4.6, 3], [2.6, 0], [2.6, 6], [2.4, 3], [0, 1.5], [0, 4.5], [4.25, 0]],
  [[0, 0], [5.8, 0], [0, 3], [4.7, 3], [0, 6], [2.6, 0], [2.2, 3], [0, 1.5], [0, 4.5], [4.2, 0], [3.4, 3], [0, 5.25]],
  [[0, 0], [6, 0], [3, 3], [0, 6], [6, 6], [0, 3], [6, 3], [0, 1.5], [6, 1.5], [0, 4.5], [6, 4.5], [1.5, 3]],
  [[1, 0], [5, 0], [3, 3], [1, 6], [5, 6], [3, 0], [3, 6], [3, 1.5], [3, 4.5], [2, 0], [4, 6], [4, 0]],
  [[0, 0], [0, 2.6], [0, 6], [3, 6], [6, 6], [0, 4.2], [0, 1.3], [4.5, 6], [1.5, 6], [0, 5.1], [5.25, 6], [.75, 6]],
  [[0, 6], [0, 0], [3, 3.2], [6, 0], [6, 6], [1.5, 1.6], [4.5, 1.6], [0, 3], [6, 3], [0, 4.5], [6, 4.5], [0, 1.5]],
  [[0, 6], [0, 0], [3, 3], [6, 6], [6, 0], [1.5, 1.5], [4.5, 4.5], [0, 3], [6, 3], [0, 4.5], [6, 1.5], [6, 4.5]],
  [[3, 0], [5.8, 1.8], [4.9, 5.4], [1.1, 5.4], [.2, 1.8], [6, 3.6], [0, 3.6], [3, 6], [1.45, .35], [4.55, .35], [.5, 4.6], [5.5, 4.6]],
  [[0, 0], [3, 0], [6, 0], [3, 3], [3, 6], [1.5, 0], [4.5, 0], [3, 1.5], [3, 4.5], [3, 2.25], [3, 5.25], [5.25, 0]],
  [[0, 0], [6, 0], [0, 3.5], [6, 3.5], [3, 6], [1.3, 5.55], [4.7, 5.55], [0, 1.7], [6, 1.7], [.45, 4.65], [5.55, 4.65], [6, 2.6]],
] as const
const marbleColors = ['#397fae', '#af456d', '#288970', '#b36d15', '#7756ae', '#a94735']
const bagHues = [0, 34, 71, 110, 147, 183, 218, 252, 291, 325]

function MultiplicationGroups({ form, groups, size, bagStyle = 0 }: {
  form: 'eggs' | 'counters' | 'marbles'; groups: number; size: number; bagStyle?: number
}) {
  const columns = Math.min(4, groups)
  return <div className="picture-multiply-groups" style={{ '--multiply-columns': columns } as CSSProperties}>
    {Array.from({ length: groups }, (_, index) => {
      if (form === 'marbles') return <span key={index} className="multiply-letter" role="img" aria-label="Lettre en billes"
        style={{ '--marble-color': marbleColors[index % marbleColors.length] } as CSSProperties}>
        {marbleLetters[index]!.slice(0, size).map(([x, y], i) =>
          <i key={i} style={{ left: `${12 + x * 12.67}%`, top: `${12 + y * 12.67}%` }} />)}
      </span>
      if (form === 'eggs') return <span key={index} className="multiply-carton" role="img" aria-label="Boîte d’œufs">
        <img className="multiply-container" src={COLLECTION_ART + 'egg-carton-empty-12.webp'} alt="" />
        {Array.from({ length: size }, (_, i) => <img className="multiply-egg" key={i}
          src={COLLECTION_ART + 'egg-group-1.webp'} alt=""
          style={{ left: `${11.2 + (i % 6) * 15.52}%`, top: i < 6 ? '55%' : '80%' }} />)}
      </span>
      return <span key={index} className="multiply-counter-bag" role="img" aria-label="Sac de jetons">
        <img className="multiply-container" src={COLLECTION_ART + 'sac-ouvert-jetons.webp'} alt=""
          style={{ filter: `saturate(1.7) hue-rotate(${bagHues[bagStyle] ?? 0}deg)` }} />
        {Array.from({ length: size }, (_, i) => <i className="multiply-counter" key={i}
          style={{ left: `${26 + i % 4 * 16}%`, top: `${32 + Math.floor(i / 4) * 18}%` }} />)}
      </span>
    })}
  </div>
}

function DessertTrays({ chocolate, groups, size, seed }: {
  chocolate: boolean; groups: number; size: number; seed: number
}) {
  const rng = createRng(seed)
  const object = COLLECTION_ART + (chocolate ? 'morceau-de-chocolat.webp' : 'macaron-individuel.webp')
  return <div className="multiply-dessert-trays" style={{ '--tray-count': groups } as CSSProperties}>
    {Array.from({ length: groups }, (_, tray) => {
      const { columns, rows, positions, symbolWidth } = scatterCountingObjectsInArea(size, 5, 3, rng, .62)
      return <div key={tray} className="multiply-dessert-tray" role="img"
        aria-label={chocolate ? 'Boîte de chocolats' : 'Plateau de petits gâteaux'}>
        {positions.map(({ x, y }, index) => <img key={index} src={object} alt="" style={{
          left: `${x / columns * 100}%`, top: `${y / rows * 100}%`, width: `${symbolWidth / columns * 100}%`,
          rotate: `${int(rng, -25, 25)}deg`,
        }} />)}
      </div>
    })}
  </div>
}

function ChocolateStack({ rows, columns, groups }: { rows: number; columns: number; groups: number }) {
  const barWidth = columns * 3
  const barHeight = rows * 3
  const offset = barWidth * .38
  const angle = [11, -13, 4]
  return <div className="multiply-chocolate-stack" role="img" aria-label="Plaques de chocolat superposées"
    style={{ width: `${barWidth + (groups - 1) * offset + 12}mm`, height: `${barHeight + 12}mm` }}>
    {Array.from({ length: groups }, (_, i) => <img key={i} alt=""
      src={`${COLLECTION_ART}plaques-de-chocolat/${rows}x${columns}.webp`}
      style={{ width: `${barWidth}mm`, left: `${6 + i * offset}mm`, rotate: `${angle[i]}deg` }} />)}
  </div>
}

function Multiply({ activity, show, answer }: { activity: Multiplication; show: boolean; answer: string }) {
  const { form, groups, rows, columns } = activity
  const grouped = form === 'eggs' || form === 'counters' || form === 'marbles'
  const grid = form === 'grids' || form === 'patio'
  const dessert = form === 'pastries' || form === 'chocolates'
  const chocolate = form === 'chocolate'
  const illustratedChocolate = chocolate && rows >= CHOCOLATE_BAR_MIN_SIDE && columns >= CHOCOLATE_BAR_MIN_SIDE && groups <= 3
  const stackedAnswers = grid || dessert || chocolate
  const total = activity.groupSize ?? rows * columns
  const calculation = grouped || dessert ? `${groups} × ${total}` : groups === 1 ? `${rows} × ${columns}` : `${groups} × (${rows} × ${columns})`
  return <div className={`picture-multiply is-${form}`}>
    {grouped ? <MultiplicationGroups form={form} groups={groups} size={total} bagStyle={activity.bagStyle} />
    : dessert ? <DessertTrays chocolate={form === 'chocolates'} groups={groups} size={total} seed={activity.scatterSeed ?? 1} />
    : illustratedChocolate ? <ChocolateStack rows={rows} columns={columns} groups={groups} />
    : <div className="picture-multiply-grids">
      {Array.from({ length: groups }, (_, i) => <TileGrid key={i} rows={rows} columns={columns} className={form === 'chocolate' ? 'is-chocolate' : ''} covered={form === 'patio'} />)}
    </div>}
    <div className={`picture-multiply-answers${stackedAnswers ? ' is-stacked' : ''}`}>
      <span>{stackedAnswers ? 'Calcul :' : 'Calcul'} <PictureAnswer value={show ? calculation : undefined} /></span>
      <span>{stackedAnswers ? 'Total :' : 'Total'} <PictureAnswer value={show ? answer : undefined} /></span>
    </div>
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
            const first = activity.subtract && pair === 0 && i === 0
            return <span className="picture-blackjack-face" data-solution={show && pair * 2 + i === activity.hidden || undefined}
              key={i} aria-label={missing ? 'Carte à compléter' : first ? `Nombre de départ ${value}` : undefined}>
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
  if (activity.kind === 'keys') return <KeyDoorView activity={activity} show={show} />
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
    <div className="picture-pirate-chest">
      <img src="/lib/images/maths/collections/coffre-code-pirates.webp" alt="" />
      <div className="picture-pirate-code" aria-label="Code du coffre">
        {activity.code.map((number, index) => <strong key={index}>{number}</strong>)}
      </div>
    </div>
    <div className="picture-pirate-scrolls">{activity.scrolls.map(({ name, calculations, valid }) => <section key={name}>
      <div className="picture-pirate-scroll-content">
        <strong className={show && valid ? 'is-solution' : ''}>{name}</strong>
        <ul>{calculations.map(({ text, result }, i) => <li key={i}>{text}
          {show && <span className="picture-pirate-result"> = {result}</span>}
        </li>)}</ul>
      </div>
    </section>)}</div>
  </div>
  if (activity.kind === 'multiply') return <Multiply activity={activity} show={show} answer={answer} />
  return null
}
