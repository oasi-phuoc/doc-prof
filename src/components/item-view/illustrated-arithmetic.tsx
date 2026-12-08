import { Fragment, useState, type CSSProperties } from 'react'
import { WorksheetImage } from '@/components/WorksheetImage'
import { scatterCountingObjects } from '@/math/counting-scatter'
import { createRng } from '@/math/rng'
import { BAG_OBJECTS, bagSweets, BUBBLE_CHARACTERS, bubbleTarget, fishingDecoys, fishingOrientations, type BagObject, type IllustratedArithmetic } from '@/math/illustrated-arithmetic'
import type { MathItem, PreviewMode } from '@/math/types'
import './illustrated-arithmetic.css'

const art = '/lib/images/maths/collections/'
const diePips = [[4], [0, 8], [0, 4, 8], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]]
const fish = ['poisson-clown', 'poisson-ange', 'poisson-papillon', 'poisson-chirurgien', 'poisson-globe',
  'poisson-coffre', 'poisson-carpe', 'poisson-rouge', 'poisson-sandre', 'poisson-bourse']

function Objects({ count, object }: { count: number; object: BagObject }) {
  return <span className="bag-objects" role="img" aria-label={`${count} ${BAG_OBJECTS[object].label.toLowerCase()}`}>
    {Array.from({ length: count }, (_, i) => <img key={i} src={BAG_OBJECTS[object].src} alt="" />)}
  </span>
}

export function BagArithmeticView({ item, mode, object }: { item: MathItem; mode: PreviewMode; object?: BagObject }) {
  const selected = object ?? item.bagObject ?? 'bille'
  const start = item.a ?? 0
  const moved = item.b ?? 0
  const result = item.result ?? 0
  const add = item.op === '+'
  const solved = mode === 'answers'
  return <div className="bag-arithmetic" data-bag-addition={add || undefined}>
    <div className="bag-arithmetic-figure">
      <div className="bag-arithmetic-step">
        <div className="bag-art">
          <img src={art + 'sac-a-compter.webp'} alt="" />
          {add ? <span className="bag-label"><b className="bag-number" aria-label={`Nombre dans le sac ${start}`}>{start}</b></span>
            : <span className="bag-label bag-label-objects">
              <Objects count={result} object={selected} />
              <span className="bag-removed"><Objects count={moved} object={selected} /></span>
            </span>}
        </div>
        {!add && <span>Au départ</span>}
      </div>
      <strong className="bag-arithmetic-symbol" aria-label={add ? 'plus' : 'on enlève'}>{add ? '+' : '→'}</strong>
      {add ? <>
          <div className="bag-sweets" role="img" aria-label={`${moved} ${moved === 1 ? 'sucrerie' : 'sucreries'} à ajouter`}>
            {bagSweets(start, moved).map((src, index) => <img key={index} src={src} alt="" />)}
          </div>
          <span className="bag-arithmetic-symbol">=</span>
          <span className={`answer-line-field compact bag-addition-answer${solved ? ' filled' : ''}`} aria-label="Résultat">
            {solved ? result : ' '}
          </span>
        </>
        : <div className="bag-arithmetic-step">
          <div className="bag-art">
            <img src={art + 'sac-ferme.webp'} alt="" />
            <span className="bag-label bag-label-objects"><Objects count={result} object={selected} /></span>
          </div>
          <span>Il reste</span>
        </div>}
    </div>
    {!add && <div className="illustrated-equation">
      {[start, moved, result].map((number, index) => <Fragment key={index}>
        {index > 0 && <span>{index === 1 ? item.op : '='}</span>}
        <span className="illustrated-blank">{solved ? number : ''}</span>
      </Fragment>)}
    </div>}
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
    case 'dice':
      return <figure className="dice-question"><div className="dice-comparison">
        {exercise.players.map((dice, player) => <div key={player}>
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
      </div><figcaption>Lancé n° {number}</figcaption></figure>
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
      let value = exercise.start
      return <ol className="calculation-chain">
        {exercise.changes.map((step, i) => {
          const previous = value
          value += step
          return <li key={i}>
            <span className="chain-value">{i === 0 || solved ? previous : ''}</span>
            <b>{step < 0 ? '−' : '+'}{Math.abs(step)}</b>
          </li>
        })}
        <li><span className="chain-value">{solved ? value : ''}</span></li>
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
      const mid = Math.ceil(exercise.sums.length / 2)
      const seed = exercise.totals.reduce((value, total) => (value * 31 + total) % 2147483647, 1)
      const rng = createRng(seed)
      const mirrored = exercise.mirroredFish ?? fishingOrientations(rng, exercise.totals.length)
      const totals = [...exercise.totals, ...fishingDecoys(exercise.totals, rng, exercise.decoyCount)]
      const { positions, columns, rows, symbolWidth } = scatterCountingObjects(totals.length, .62, rng)
      const rods = (sums: [number, number][], side: 'left' | 'right') => (
        <div className={`fishing-rods fishing-rods-${side}`}>
          {sums.map(([a, b], index) => <div className="fishing-rod" key={index}>
            <i className="fishing-point" data-correct={solved || undefined} aria-hidden="true" />
            <img src={art + 'canne-a-peche.webp'} alt="" />
            <span className="fishing-calculation">{a} + {b}{solved && <strong>= {a + b}</strong>}</span>
          </div>)}
        </div>
      )
      return <div className="arithmetic-fishing" style={{ '--fishing-rows': mid } as CSSProperties}>
        {rods(exercise.sums.slice(0, mid), 'left')}
        <div className="fishing-sums" style={{
          '--fish-width': `${100 * symbolWidth / columns}cqw`,
          '--fish-height': `${100 * symbolWidth / rows}cqh`,
        } as CSSProperties}>
          {totals.map((total, index) => {
            const { x, y } = positions[index]!
            const correct = solved && index < exercise.totals.length
            return <div className="fishing-fish" data-correct={correct || undefined} data-mirrored={(mirrored[index] ?? index % 2 === 0) || undefined}
              key={total} style={{ left: `${100 * x / columns}%`, top: `${100 * y / rows}%` }}>
              <img src={`${art}peche/${fish[index % fish.length]}.webp`} alt="" />
              <span>{total}</span><i className="fishing-point" data-correct={correct || undefined} aria-hidden="true" />
            </div>
          })}
        </div>
        {rods(exercise.sums.slice(mid), 'right')}
      </div>
    }
  }
}
