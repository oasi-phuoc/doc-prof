import { Fragment, useState, type CSSProperties } from 'react'
import { WorksheetImage } from '@/components/WorksheetImage'
import { scatterCountingObjects } from '@/math/counting-scatter'
import { createRng } from '@/math/rng'
import { bagSweets, BUBBLE_CHARACTERS, bubbleTarget, calculationChainColumns, fishingDecoys, fishingOrientations, matchingArithmeticTotal, type IllustratedArithmetic } from '@/math/illustrated-arithmetic'
import type { MathItem, PreviewMode } from '@/math/types'
import { SheepPenView } from './subtraction'
import './illustrated-arithmetic.css'

const art = '/lib/images/maths/collections/'
const birdOutlines = ['#367196', '#845474', '#46724a', '#986333', '#68598f'] as const
const birdShapes = [
  'M10 26 22 21c4-17 22-18 31-4l8 9c9-2 20-1 25 1l19-8-9 14 8 1-12 9c-7 15-28 23-51 17-13-4-20-13-21-23Z',
  'M8 24 21 21C24 9 36 7 45 13l16 15 22 2 22-14-9 22 8 5-20 5c-13 15-31 18-48 11-10-5-16-13-17-25Z',
  'M9 27 22 21c3-12 10-16 21-12l13 18c10 0 22 0 32 3l17-2-12 13c-6 16-25 25-48 23-13-1-22-10-25-25Z',
  'M10 24 21 20l6-7 1-10 7 7 6-7 4 11 11 10c15-1 24 0 30 4l20-7-9 14-8 5c-9 14-25 22-46 19-13-2-22-10-23-25Z',
  'M7 25 21 22c7-12 18-14 29-7l12 12 24-2 18-11-6 13 7 3-15 10c-8 15-33 24-53 17-10-4-17-11-18-20Z',
] as const

function CatchNet() {
  return <svg className="fishing-net" viewBox="0 0 130 64" aria-hidden="true">
    <path d="M12 55 64 26" stroke="#845732" strokeWidth="7" strokeLinecap="round" />
    <path d="M67 18c10-11 39-13 51-2 9 9 3 23-9 29-11 6-24 5-34-2-11-8-15-17-8-25Z"
      fill="#edf7f5" stroke="#356b66" strokeWidth="2.8" />
    <path d="m69 18 32 29m-21-36 33 31M94 9l27 24m-56-7 25 22m26-35L77 44m43-21L89 48m12-38L67 34"
      fill="none" stroke="#6d9992" strokeWidth="1" />
  </svg>
}

function OutlineBird({ shape }: { shape: number }) {
  return <svg className="fishing-bird-outline" viewBox="0 0 110 70" aria-hidden="true">
    <path d={birdShapes[shape % birdShapes.length]}
      fill="#fff" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M44 60v5m12-4v5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <circle cx="33" cy="20" r="2.4" fill="currentColor" />
  </svg>
}
const diePips = [[4], [0, 8], [0, 4, 8], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]]
const chainLinkColors = ['#3869a8', '#b76724', '#2c806a', '#a44a7e', '#5b813a',
  '#a83c47', '#208294', '#7654aa', '#89721e', '#556779']
// Position de la bouche dans chaque image, tournée vers la gauche.
const fish = [
  { name: 'poisson-clown', mouth: [2.4, 55] },
  { name: 'poisson-ange', mouth: [15.7, 53.5] },
  { name: 'poisson-papillon', mouth: [3.1, 62] },
  { name: 'poisson-chirurgien', mouth: [2.9, 56] },
  { name: 'poisson-globe', mouth: [2, 51.5] },
  { name: 'poisson-coffre', mouth: [4.2, 54.5] },
  { name: 'poisson-carpe', mouth: [1.5, 53] },
  { name: 'poisson-rouge', mouth: [2.2, 54.5] },
  { name: 'poisson-sandre', mouth: [2.7, 59] },
  { name: 'poisson-bourse', mouth: [4, 58] },
]

export function BagArithmeticView({ item, mode }: { item: MathItem; mode: PreviewMode }) {
  const start = item.a ?? 0
  const moved = item.b ?? 0
  const add = item.op === '+'
  const solved = mode === 'answers'
  const images = bagSweets(start, moved)
  const objectsLabel = `${moved} ${moved === 1 ? 'sucrerie' : 'sucreries'} à ${add ? 'ajouter' : 'retirer'}`
  return <div className="bag-arithmetic">
    <div className="bag-arithmetic-figure">
      <div className="bag-arithmetic-step">
        <div className="bag-art">
          <img src={art + 'sac-a-compter.webp'} alt="" />
          <span className="bag-label"><b className="bag-number" aria-label={`Nombre dans le sac ${start}`}>{start}</b></span>
        </div>
      </div>
      <strong className="bag-arithmetic-symbol" aria-label={add ? 'plus' : 'moins'}>{add ? '+' : '−'}</strong>
      <div className="bag-sweets" role="img" aria-label={objectsLabel}>
        {images.map((src, index) => <img key={index} src={src} alt="" />)}
      </div>
      <span className="bag-arithmetic-symbol">=</span>
      <span className={`answer-line-field compact bag-answer${solved ? ' filled' : ''}`} aria-label="Résultat">
        {solved ? item.result ?? 0 : '\u00a0'}
      </span>
    </div>
  </div>
}

export function IllustratedArithmeticView({ item, exercise, mode, number }: {
  item: MathItem
  exercise: IllustratedArithmetic
  number: number
  mode: PreviewMode
}) {
  const solved = mode === 'answers'
  const [colored, setColored] = useState<Set<string>>(() => new Set())

  switch (exercise.kind) {
    case 'sheep-pen':
      return <SheepPenView start={item.a!} eaten={item.b!} dogs={exercise.dogs} seed={exercise.seed} number={number} show={solved} />
    case 'subtraction-targets': {
      const count = exercise.differences.length
      const split = count < 2 ? count : Math.min(count - 1, Math.ceil(count * .72))
      const rng = createRng(exercise.player * 101 + exercise.target)
      const fields = [
        { area: 'top', ratio: 1.65, differences: exercise.differences.slice(0, split) },
        { area: 'lower', ratio: 1.3, differences: exercise.differences.slice(split) },
      ]
      return <div className="subtraction-target-game">
        {fields.map(({ area, ratio, differences }) => {
          const { positions, columns, rows, symbolWidth } = scatterCountingObjects(differences.length, ratio, rng)
          return <div className="subtraction-targets" data-zone={area} key={area} style={{
            '--target-width': `${100 * symbolWidth / columns}cqw`,
            '--target-height': `${100 * symbolWidth / rows}cqh`,
          } as CSSProperties}>
            {differences.map(([a, b], index) => {
              const { x, y } = positions[index]!
              const key = `target:${exercise.player}:${exercise.target}:${a}:${b}:${area}:${index}`
              const selected = solved ? a - b === exercise.target : colored.has(key)
              return <button type="button" className="subtraction-target" key={key} aria-pressed={selected}
                style={{ left: `${100 * x / columns}%`, top: `${100 * y / rows}%` }}
                disabled={solved} data-correct={selected || undefined} onClick={() => setColored(current => {
                  const next = new Set(current)
                  if (next.has(key)) next.delete(key)
                  else next.add(key)
                  return next
                })}>
                <span>{a} − {b}</span>
              </button>
            })}
          </div>
        })}
        <WorksheetImage className="subtraction-target-player" src={`${art}tir-au-but/joueur-${exercise.player}.webp`} alt="Une jeune footballeuse tire dans un ballon." />
      </div>
    }
    case 'dice':
      return <figure className="dice-question"><figcaption>Lancé n° {number}</figcaption><div className="dice-comparison">
        {exercise.players.map((dice, player) => <div data-player={player === 0 ? 'tina' : 'ali'} key={player}>
          <strong>{player === 0 ? 'Tina' : 'Ali'}{solved && <span className="dice-result"> · {dice.reduce((sum, die) => sum + die, 0)}</span>}</strong>
          <div className="dice-roll">
            {dice.map((number, index) => {
              const blank = exercise.blanks.includes(player * 3 + index)
              const pips = blank && !solved ? [] : diePips[number - 1] ?? []
              return <span className="number-die" role="img"
                aria-label={blank && !solved ? 'Dé à compléter' : `Dé avec ${number} point${number === 1 ? '' : 's'}`}
                data-correct={solved && blank || undefined} key={index}>
                <img src={art + 'de-a-jouer.webp'} alt="" />
                <span className="number-die-face" aria-hidden="true">
                  {Array.from({ length: 9 }, (_, position) => <i key={position} data-pip={pips.includes(position) || undefined} />)}
                </span>
              </span>
            })}
          </div>
        </div>)}
      </div></figure>
    case 'choice':
      return <div className="missing-number-card">
        <div className="missing-number-equation">
          <span>{item.a} {item.op}</span>
          <span className="illustrated-blank">{solved ? item.b : ''}</span>
          <span>= {item.result}</span>
        </div>
        <div className="missing-number-options">{exercise.choices.map(choice => (
          <span data-correct={solved && choice === item.b || undefined} key={choice}>{choice}</span>
        ))}</div>
      </div>
    case 'signs':
      return <div className="missing-signs">
        {exercise.numbers.map((number, index) => <Fragment key={index}>
          {index > 0 && <span className="illustrated-blank">{solved ? exercise.signs[index - 1] : ''}</span>}
          <strong>{number}</strong>
        </Fragment>)}
      </div>
    case 'chain': {
      const loops = exercise.changes.length + 1
      const columns = calculationChainColumns(loops)
      const color = chainLinkColors[(number - 1) % chainLinkColors.length]
      let value = exercise.start
      return <ol className="calculation-chain" role="list"
        style={{ '--chain-columns': columns, '--chain-link-color': color } as CSSProperties}>
        {Array.from({ length: loops }, (_, i) => {
          const previous = value
          const step = exercise.changes[i]
          const final = step === undefined
          value += step ?? 0
          const row = Math.floor(i / columns)
          const offset = i % columns
          const reversed = row % 2 === 1
          const direction = offset === columns - 1 ? 'down' : reversed ? 'left' : 'right'
          return <li key={i} style={{ gridRow: row + 1, gridColumn: reversed ? columns - offset : offset + 1 }}>
            <div className="chain-link">
              <div className={`chain-link-content${final ? '' : ' is-divided'}`}>
                <span className={`chain-value${i === 0 ? '' : ' answer-line-field compact'}${solved && i > 0 ? ' filled' : ''}`}>
                  {i === 0 || solved ? previous : '\u00a0'}
                </span>
                {!final && <strong className="chain-operation">{step < 0 ? '−' : '+'}{Math.abs(step)}</strong>}
              </div>
            </div>
            {!final && <span className={`chain-arrow is-${direction}`} aria-hidden="true" />}
          </li>
        })}
      </ol>
    }
    case 'bubbles': {
      const target = bubbleTarget(exercise.target)
      const seed = exercise.sums.reduce((value, [a, b]) => (value * 31 + a * 11 + b) % 2147483647, 19)
      const rng = createRng(seed)
      const character = BUBBLE_CHARACTERS.find(value => value === exercise.character) ??
        BUBBLE_CHARACTERS[seed % BUBBLE_CHARACTERS.length]
      const split = Math.ceil(exercise.sums.length * .75)
      const fields = [
        { area: 'top', widthRatio: 2.2, sums: exercise.sums.slice(0, split) },
        { area: 'side', widthRatio: 1.45, sums: exercise.sums.slice(split) },
      ]
      return <div className="bubble-sums">
        {fields.map(({ area, widthRatio, sums }) => {
          const { positions, columns, rows, symbolWidth } = scatterCountingObjects(sums.length, widthRatio, rng)
          return <div className={`bubble-field bubble-field-${area}`} key={area} style={{
            '--bubble-width': `${100 * symbolWidth / columns}cqw`,
            '--bubble-height': `${100 * symbolWidth / rows}cqh`,
          } as CSSProperties}>
            {sums.map(([a, b], index) => {
              const { x, y } = positions[index]!
              const label = `${a} + ${b}`
              const key = `${seed}:${area}:${index}`
              const selected = solved ? a + b === target : colored.has(key)
              return <button type="button" className="sum-bubble" key={key} aria-pressed={selected}
                style={{
                  left: `${100 * x / columns}%`, top: `${100 * y / rows}%`,
                  '--bubble-text-scale': Math.max(3.9, label.length * .6 + .35),
                } as CSSProperties}
                disabled={solved} data-correct={selected || undefined}
                onClick={() => setColored(current => {
                  const next = new Set(current)
                  if (next.has(key)) next.delete(key)
                  else next.add(key)
                  return next
                })}>
                <img src={art + 'bulle-de-savon.webp'} alt="" />
                <span>{label}</span>
              </button>
            })}
          </div>
        })}
        <WorksheetImage className="bubbles-character" src={`${art}bulles/${character}.webp`} alt="Une jeune femme souffle des bulles de savon." />
      </div>
    }
    case 'fishing': {
      const multiplication = exercise.operation === '×'
      const mid = Math.ceil(exercise.sums.length / 2)
      const seed = exercise.totals.reduce((value, total) => (value * 31 + total) % 2147483647, 1)
      const rng = createRng(seed)
      const mirrored = exercise.mirroredFish ?? fishingOrientations(rng, exercise.totals.length)
      const totals = [...exercise.totals, ...fishingDecoys(exercise.totals, rng, exercise.decoyCount, multiplication)]
      const { positions, columns, rows, symbolWidth } = scatterCountingObjects(totals.length, .62, rng)
      const rods = (sums: [number, number][], side: 'left' | 'right') => (
        <div className={`fishing-rods fishing-rods-${side}`}>
          {sums.map(([a, b], index) => <div className="fishing-rod" key={index}>
            <i className="fishing-point" data-correct={solved || undefined} aria-hidden="true" />
            {multiplication ? <CatchNet /> : <img src={art + 'canne-a-peche.webp'} alt="" />}
            <span className="fishing-calculation">{a} {exercise.operation ?? '+'} {b}
              {solved && <strong>= {matchingArithmeticTotal(a, b, exercise.operation)}</strong>}</span>
          </div>)}
        </div>
      )
      return <div className={`arithmetic-fishing${multiplication ? ' is-bird-catching' : ''}`} style={{ '--fishing-rows': mid } as CSSProperties}>
        {rods(exercise.sums.slice(0, mid), 'left')}
        <div className="fishing-sums" style={{
          '--fish-width': `calc((100cqw - 4mm) * ${symbolWidth / columns})`,
          '--fish-height': `${100 * symbolWidth / rows}cqh`,
        } as CSSProperties}>
          {totals.map((total, index) => {
            const { x, y } = positions[index]!
            const correct = solved && index < exercise.totals.length
            const { name, mouth } = fish[index % fish.length]!
            return <div className={`fishing-fish${multiplication ? ' fishing-bird' : ''}`} data-correct={correct || undefined} data-mirrored={(mirrored[index] ?? index % 2 === 0) || undefined}
              key={total} style={{ left: `calc(2mm + (100% - 4mm) * ${x / columns})`, top: `${100 * y / rows}%`,
                '--fish-mouth-x': multiplication ? '9%' : `${mouth[0]}%`, '--fish-mouth-y': multiplication ? '37%' : `${mouth[1]}%`,
                color: multiplication ? birdOutlines[index % birdOutlines.length] : undefined } as CSSProperties}>
              {multiplication ? <OutlineBird shape={index} /> : <img src={`${art}peche/${name}.webp`} alt="" />}
              <span>{total}</span><i className="fishing-point" data-correct={correct || undefined} aria-hidden="true" />
            </div>
          })}
        </div>
        {rods(exercise.sums.slice(mid), 'right')}
      </div>
    }
  }
}
