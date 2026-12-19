import type { CSSProperties } from 'react'
import { beeColorTargets, BLACKJACK_OUTLINES, CHOCOLATE_BAR_MIN_SIDE, chocolateDivisionResult, dessertTrayLayout, subtractionPathTargets, type PictureMathActivity } from '@/math/arithmetic-pictures'
import { PictureCalculationLines, PictureAnswer, PictureSprite, TileGrid } from './picture-elements'
import { DecomposeFormula, DecomposeFormulaExample } from './decompose'
import { KeyDoorView } from './key-doors'
import { COLLECTION_ART } from '@/math/counting-collections'
import { divisionPictureResult, type DivisionPicture } from '@/math/illustrated-division'
import { createRng, shuffle } from '@/math/rng'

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
          <polygon key={i} data-edit-object={i} transform={`translate(${x} ${y})`} points={outline}
            stroke="#67583a" strokeWidth="1" vectorEffect="non-scaling-stroke"
            fill={show && color != null ? beeColors[targets.indexOf(color)] ?? '#fff' : '#fff'} />
        ))}
        {positionedCells.map(({ text, position: [x, y] }, i) => {
          const [a, b] = text.split(' + ')
          const twoLines = text.length > 9
          const fontSize = Math.min(6, (cellWidth - 4) / ((twoLines ? Math.max(a!.length + 2, b!.length) : text.length) * .58))
          return <text key={i} data-edit-object={i} x={x} y={y} fontSize={fontSize} textAnchor="middle" dominantBaseline="central"
            className={show && solution.has(i) ? 'picture-svg-solution' : undefined}>
            {twoLines ? <><tspan x={x} dy="-.53em">{a} +</tspan><tspan x={x} dy="1.06em">{b}</tspan></> : text}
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
      {cells.map(({ text, route: branch }, i) => <span key={i} data-edit-object={i}
        className={show && solutions.has(i) ? branch === 1 ? 'picture-route-two' : 'picture-route-one' : ''}>{text}</span>)}
    </div>
    {isPaths ? iconRow(ends, true) : <strong className="picture-maze-end">→ <span>{target}</span></strong>}
  </div>
}

// The first seven beads trace the letter. Additional beads fill in the strokes.
const marbleLetters = [
  [[0, 6], [3, 0], [6, 6], [1.2, 3.6], [4.8, 3.6], [3, 3.6], [2.4, 1.2], [3.6, 1.2], [1.8, 2.4], [4.2, 2.4], [.6, 4.8], [5.4, 4.8]],
  [[0, 0], [0, 3], [0, 6], [5.2, 1.5], [5.2, 4.5], [3.5, 3], [2.2, 0], [2.2, 6], [3.85, .25], [3.85, 5.75], [0, 1.5], [0, 4.5]],
  [[0, 0], [5.8, 0], [0, 3], [0, 6], [5.8, 6], [4.6, 3], [2.6, 0], [2.6, 6], [2.4, 3], [0, 1.5], [0, 4.5], [4.25, 0]],
  [[0, 0], [5.8, 0], [0, 3], [4.7, 3], [0, 6], [2.6, 0], [2.2, 3], [0, 1.5], [0, 4.5], [4.2, 0], [3.4, 3], [1.3, 0]],
  [[0, 0], [6, 0], [3, 3], [0, 6], [6, 6], [0, 3], [6, 3], [0, 1.5], [6, 1.5], [0, 4.5], [6, 4.5], [1.5, 3]],
  [[0, 0], [5, 0], [0, 6], [0, 2.4], [4.2, 2.4], [2.5, 0], [1.4, 2.4], [0, 1.2], [0, 4.8], [1.25, 0], [2.8, 2.4], [3.75, 0]],
  [[5.5, .7], [0, 3], [3, 0], [1.6, 6], [5.6, 4.8], [5.6, 3], [3.9, 3], [1, 1], [0, 4.8], [3.7, 6], [.1, 1.8], [4.3, .15]],
  [[0, 6], [0, 0], [3, 3.2], [6, 0], [6, 6], [1.5, 1.6], [4.5, 1.6], [0, 3], [6, 3], [0, 4.5], [6, 4.5], [0, 1.5]],
  [[0, 6], [0, 0], [3, 3], [6, 6], [6, 0], [1.5, 1.5], [4.5, 4.5], [0, 3], [6, 3], [0, 4.5], [6, 1.5], [6, 4.5]],
  [[3, 0], [5.6, 1.5], [4.5, 5.6], [1.5, 5.6], [.4, 1.5], [3, 6], [6, 3], [0, 3], [1.5, .4], [4.5, .4], [.4, 4.5], [5.6, 4.5]],
  [[0, 0], [3, 0], [6, 0], [3, 2.4], [3, 6], [1, 0], [5, 0], [3, 1.2], [3, 4.8], [2, 0], [4, 0], [3, 3.6]],
  [[5.6, .6], [.5, 1], [.6, 2.3], [4.8, 3.5], [5.5, 5], [.4, 5.4], [3.7, 6], [2, 0], [4, 0], [2.2, 3], [3.5, 3.2], [1.9, 6]],
] as const
const marbleColors = ['#397fae', '#af456d', '#288970', '#b36d15', '#7756ae', '#a94735']
const bagHues = [0, 34, 71, 110, 147, 183, 218, 252, 291, 325]

function MarbleLetter({ size, pattern, color, label = 'Lettre en billes' }: {
  size: number; pattern: number; color: string; label?: string
}) {
  const letter = marbleLetters[pattern] ?? marbleLetters[0]
  return <span className="multiply-letter" role="img" aria-label={label}
    style={{ '--marble-color': color } as CSSProperties}>
    {letter.slice(0, size).map(([x, y], i) =>
      <i key={i} style={{ left: `${12 + x * 12.67}%`, top: `${12 + y * 12.67}%` }} />)}
  </span>
}

function MultiplicationGroups({ form, groups, size, bagStyle = 0, marbleLetter = 0 }: {
  form: 'eggs' | 'counters' | 'marbles'; groups: number; size: number; bagStyle?: number; marbleLetter?: number
}) {
  const columns = Math.min(4, groups)
  return <div className="picture-multiply-groups" style={{ '--multiply-columns': columns } as CSSProperties}>
    {Array.from({ length: groups }, (_, index) => {
      if (form === 'marbles') return <MarbleLetter key={index} size={size} pattern={marbleLetter}
        color={marbleColors[index % marbleColors.length]!} />
      if (form === 'eggs') return <span key={index} className="multiply-carton" role="img" aria-label="Boîte d’œufs">
        <img className="multiply-container" src={COLLECTION_ART + 'egg-carton-empty-12.webp'} alt="" />
        {Array.from({ length: size }, (_, i) => <img className="multiply-egg" key={i}
          src={COLLECTION_ART + 'egg-group-1.webp'} alt=""
          style={{ left: `${11.2 + (i % 6) * 15.52}%`, top: i < 6 ? '55%' : '80%' }} />)}
      </span>
      return <span key={index} className="multiply-counter-bag" role="img" aria-label="Sac de jetons">
        <img className="multiply-container" src={COLLECTION_ART + 'sac-ouvert-jetons.webp'} alt=""
          style={{ filter: `saturate(1.7) hue-rotate(${bagHues[bagStyle] ?? 0}deg)` }} />
        <span className="multiply-counter-area" aria-hidden="true">
          {Array.from({ length: size }, (_, i) => <i className="multiply-counter" key={i} />)}
        </span>
      </span>
    })}
  </div>
}

function DessertTray({ chocolate, rows, columns, seed }: {
  chocolate: boolean; rows: number; columns: number; seed: number
}) {
  const object = COLLECTION_ART + (chocolate ? 'morceau-de-chocolat.webp' : 'macaron-individuel.webp')
  const rng = createRng(seed)
  const { columns: trayColumns, rows: trayRows } = dessertTrayLayout(columns)
  const cells = shuffle(rng, Array.from({ length: trayRows * trayColumns }, (_, index) => index)).slice(0, columns)
  const label = chocolate ? 'Boîte de chocolats' : 'Plateau de petits gâteaux'
  return <div className="multiply-dessert-example">
    <div className="multiply-dessert-tray" role="img" aria-label={`${label}, ${columns} ${columns === 1 ? 'pièce visible' : 'pièces visibles'}`}
      style={{ '--tray-rows': trayRows, '--tray-columns': trayColumns } as CSSProperties}>
      {cells.map(cell => <img key={cell} src={object} alt="" style={{
        gridColumn: cell % trayColumns + 1, gridRow: Math.floor(cell / trayColumns) + 1,
        translate: `${(rng() - .5) * 8}px ${(rng() - .5) * 8}px`,
      }} />)}
    </div>
    <span>{rows} {rows === 1 ? 'rangée' : 'rangées'} {chocolate ? 'dans la boîte pleine' : 'sur le plateau plein'}</span>
  </div>
}

function ChocolateStack({ rows, columns, groups, label = 'Plaques de chocolat superposées' }: {
  rows: number; columns: number; groups: number; label?: string
}) {
  const illustrated = rows >= CHOCOLATE_BAR_MIN_SIDE && columns >= CHOCOLATE_BAR_MIN_SIDE
  const cellSize = illustrated ? 4.5 : 1.9
  const barWidth = columns * cellSize
  const barHeight = rows * cellSize
  const offset = barWidth * .38
  const fullWidth = groups > 5
  const angle = fullWidth ? [5, -5, 2] : [11, -13, 4]
  const width = barWidth + (groups - 1) * offset + 12
  return <div className="multiply-chocolate-stack" role="img" aria-label={label}
    style={{ width: fullWidth ? '100%' : `${width}mm`, height: `${barHeight + 12}mm`,
      '--chocolate-bar-width': `min(${barWidth}mm, ${barWidth / width * 100}%)` } as CSSProperties}>
    {Array.from({ length: groups }, (_, i) => <div className="multiply-chocolate-bar" key={i}
      style={{ left: `calc(6mm + (100% - 12mm - var(--chocolate-bar-width)) * ${i / Math.max(1, groups - 1)})`,
        rotate: `${angle[i % angle.length]}deg` }}>
      {illustrated ? <img alt="" src={`${COLLECTION_ART}plaques-de-chocolat/${rows}x${columns}.webp`} />
        : <TileGrid rows={rows} columns={columns} className="is-chocolate" />}
    </div>)}
  </div>
}

function ChocolateDivision({ activity, show }: {
  activity: Extract<PictureMathActivity, { kind: 'chocolate-division' }>; show: boolean
}) {
  const { rows, columns, groups, squares, portrait } = activity
  const { calculation, answer } = chocolateDivisionResult(activity)
  return <div className="picture-chocolate-division">
    <div className="picture-chocolate-scene">
      <ChocolateStack rows={rows} columns={columns} groups={groups} label={`${groups} plaques de ${rows} rangées de ${columns} carrés`} />
      <div className="picture-chocolate-person">
        <span className="picture-chocolate-bubble">Je mange <strong>{squares}</strong> carré{squares > 1 ? 's' : ''} à la fois.</span>
        <img src={`${COLLECTION_ART}division-chocolat/adolescente-${portrait}.webp`} alt="Une adolescente" />
      </div>
    </div>
    <PictureCalculationLines calculation={show ? calculation : undefined} result={show ? answer : undefined} resultLabel="Résultat" />
  </div>
}

function Multiply({ activity, show, answer }: { activity: Multiplication; show: boolean; answer: string }) {
  const { form, groups, rows, columns } = activity
  const grouped = form === 'eggs' || form === 'counters' || form === 'marbles'
  const dessert = form === 'pastries' || form === 'chocolates'
  const chocolate = form === 'chocolate'
  const total = activity.groupSize ?? rows * columns
  const calculation = grouped ? `${groups} × ${total}` : groups === 1 ? `${rows} × ${columns}` : `${groups} × (${rows} × ${columns})`
  return <div className={`picture-multiply is-${form}`}>
    {grouped ? <MultiplicationGroups form={form} groups={groups} size={total} bagStyle={activity.bagStyle}
      marbleLetter={activity.marbleLetter} />
    : dessert ? <DessertTray chocolate={form === 'chocolates'} rows={rows} columns={columns} seed={activity.scatterSeed ?? 1} />
    : chocolate ? <ChocolateStack rows={rows} columns={columns} groups={groups} />
    : <div className="picture-multiply-grids">
      {Array.from({ length: groups }, (_, i) => <TileGrid key={i} rows={rows} columns={columns} covered={form === 'patio'} />)}
    </div>}
    <PictureCalculationLines calculation={show ? calculation : undefined} result={show ? answer : undefined} />
  </div>
}

const divisionArt = COLLECTION_ART + 'division/'
const marbleLetterNames = ['A', 'B', 'C', 'D', 'E', 'F', 'H', 'I', 'L', 'O', 'T', 'U']
const iceCreamScoopsByPot = [7, 1, 3, 4, 6, 5]
const iceCreamRingCapacity = 10

function IceCreamTray({ capacity, illustration }: { capacity: number; illustration: number }) {
  const onRing = capacity > 1 ? Math.min(capacity, iceCreamRingCapacity) : 0
  const scoop = iceCreamScoopsByPot[illustration - 1] ?? iceCreamScoopsByPot[0]
  const radius = onRing <= 4 ? 21 : onRing <= 8 ? 27 : 31
  const positions = Array.from({ length: onRing }, (_, i) => {
    const angle = 2 * Math.PI * i / onRing - Math.PI / 2
    return { x: 50 + radius * Math.cos(angle), y: 50 + radius * Math.sin(angle) }
  })
  if (capacity - onRing === 1) positions.push({ x: 50, y: 50 })
  if (capacity - onRing === 2) positions.push({ x: 40.5, y: 50 }, { x: 59.5, y: 50 })
  const size = capacity <= 4 ? 24 : capacity <= 8 ? 19 : 16
  return <div className="picture-division-tray" role="img"
    aria-label={`Plateau de glace avec ${capacity} ${capacity === 1 ? 'boule' : 'boules'}`}>
    <img className="division-ice-plate" src={divisionArt + 'plateau-glace.webp'} alt="" />
    {positions.map(({ x, y }, index) => <img key={index} className="division-ice-scoop"
      src={divisionArt + `boule-glace-${scoop}.webp`}
      alt="" style={{ left: `${x}%`, top: `${y}%`, width: `${size}%` }} />)}
  </div>
}

function DivisionPictureView({ activity, show }: { activity: DivisionPicture; show: boolean }) {
  const { form, total, capacity, illustration } = activity
  const { calculation, answer } = divisionPictureResult(activity)
  const iceCream = form === 'glaces'
  const marbles = form === 'billes'
  const source = marbles ? COLLECTION_ART + 'sac-ouvert-jetons.webp'
    : divisionArt + (iceCream ? `pot-glace-${illustration}.webp` : `pot-crayons-${illustration}.webp`)
  const symbol = marbleLetterNames[illustration - 1]
  const marbleColor = marbleColors[(illustration - 1) % marbleColors.length]!
  return <div className={`picture-division is-${form}`}>
    <div className="picture-division-visual">
      <div className="picture-division-source" role="img"
        aria-label={marbles ? `Sac de ${total} billes` : iceCream ? `Pot de ${total} boules de glace` : `Pot de ${total} crayons`}
        style={marbles ? { '--marble-color': marbleColor } as CSSProperties : undefined}>
        <img src={source} alt="" />
        <strong aria-hidden="true">{total}</strong>
      </div>
      {iceCream ? <IceCreamTray capacity={capacity} illustration={illustration} />
        : marbles ? <div className="picture-division-letter">
          <MarbleLetter size={capacity} pattern={illustration - 1} color={marbleColor}
            label={`Lettre ${symbol} formée avec ${capacity} billes`} />
        </div> : <img className="picture-division-box" src={divisionArt + `boite-crayons-${capacity}.webp`}
          alt={`Boîte de crayons vide avec ${capacity} places`}
          style={{ '--division-box-places': capacity } as CSSProperties} />}
    </div>
    <PictureCalculationLines calculation={show ? calculation : undefined} result={show ? answer : undefined} resultLabel="Résultat" />
  </div>
}

function SeedBag({ quantity, objectIndex }: { quantity: number; objectIndex?: number }) {
  return <span className="picture-seed-bag" data-edit-object={objectIndex}>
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
          const objectIndex = !activity.example && row === activity.rows[0] ? i : undefined
          const given = activity.example || activity.given.includes(offset + i)
          const value = activity.example && below ? (
            <span className="picture-pyramid-calculation">
              <span>{below[i]} {activity.multiply ? '×' : '+'} {below[i + 1]}</span><span>= {number}</span>
            </span>
          ) : given || show ? number : undefined
          if (hexagons) return <span key={i} data-edit-object={objectIndex} className={`picture-answer pyramid-hexagon${given ? ' is-given' : ''}`}
            aria-label={value == null ? 'Réponse' : undefined}>
            <svg viewBox="0 0 40 36" preserveAspectRatio="none" aria-hidden="true">
              <polygon points="20,1 39,9 39,27 20,35 1,27 1,9" vectorEffect="non-scaling-stroke" />
            </svg>
            <span className="pyramid-hexagon-value">{value}</span>
          </span>
          return <PictureAnswer key={i} objectIndex={objectIndex} className={given ? 'is-given' : ''} value={value} />
        })}</div>
      })}
    </div>
  }
  const givenIndex = (position: number, hidden: number) =>
    position === hidden ? undefined : position - Number(position > hidden)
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
            return <span className="picture-blackjack-face" data-edit-object={givenIndex(pair * 2 + i, activity.hidden)}
              data-solution={show && pair * 2 + i === activity.hidden || undefined}
              key={i} aria-label={missing ? 'Carte à compléter' : first ? `Nombre de départ ${value}` : undefined}>
              {missing ? '' : value}
            </span>
          })}
        </div>
      ))}
    </div>
  }
  if (activity.kind === 'twenty') return <div className="picture-complement is-twenty">
    {activity.values.map((number, i) => <PictureAnswer key={i} objectIndex={givenIndex(i, activity.hidden)} className={i !== activity.hidden ? 'is-given' : ''}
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
      {bags.map((number, index) => <span key={number} data-edit-object={index + (below ? half : 0)}>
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
          {given.map((quantity, index) => <SeedBag key={index} quantity={quantity}
            objectIndex={activity.bags.length + activity.birds.slice(0, i).reduce((n, bird) => n + bird.given.length, 0) + index} />)}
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
        {activity.code.map((number, index) => <strong key={index} data-edit-object={index}>{number}</strong>)}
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
  if (activity.kind === 'divide') return <DivisionPictureView activity={activity} show={show} />
  if (activity.kind === 'chocolate-division') return <ChocolateDivision activity={activity} show={show} />
  return null
}
