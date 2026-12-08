import { Fragment, useState, type CSSProperties } from 'react'
import { WorksheetImage } from '@/components/WorksheetImage'
import { scatterCountingObjects } from '@/math/counting-scatter'
import { createRng } from '@/math/rng'
import { BAG_OBJECTS, bagSweets, type BagObject, type IllustratedArithmetic } from '@/math/illustrated-arithmetic'
import type { MathItem, PreviewMode } from '@/math/types'
import './illustrated-arithmetic.css'

const art = '/lib/images/maths/collections/'
const fish = '/lib/images/vocabulaire/animaux-aquatiques/poisson.webp'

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
      {add ? <div className="bag-sweets" style={{ "--bag-sweet-columns": Math.max(1, Math.min(moved, 5)) } as CSSProperties}
          role="img" aria-label={`${moved} ${moved === 1 ? 'sucrerie' : 'sucreries'} à ajouter`}>
          {bagSweets(start, moved).map(src => <img key={src} src={src} alt="" />)}
        </div>
        : <div className="bag-arithmetic-step">
          <div className="bag-art">
            <img src={art + 'sac-ferme.webp'} alt="" />
            <span className="bag-label bag-label-objects"><Objects count={result} object={selected} /></span>
          </div>
          <span>Il reste</span>
        </div>}
    </div>
    <div className="illustrated-equation">
      {[start, moved, result].map((number, index) => <Fragment key={index}>
        {index > 0 && <span>{index === 1 ? item.op : '='}</span>}
        <span className="illustrated-blank">{solved ? number : ''}</span>
      </Fragment>)}
    </div>
  </div>
}

export function IllustratedArithmeticView({ item, exercise, mode }: {
  item: MathItem
  exercise: IllustratedArithmetic
  mode: PreviewMode
}) {
  const solved = mode === 'answers'
  const [colored, setColored] = useState<Set<string>>(() => new Set())

  switch (exercise.kind) {
    case 'dice':
      return <div className="dice-comparison">
        {exercise.players.map((dice, player) => <div key={player}>
          <strong>{player === 0 ? 'Tina' : 'Ali'}{solved && ` · ${dice.reduce((sum, die) => sum + die, 0)}`}</strong>
          <div className="dice-roll">
            {dice.map((number, index) => {
              const blank = exercise.blanks.includes(player * 3 + index)
              return <span className="number-die" role={blank && !solved ? 'img' : undefined} aria-label={blank && !solved ? 'Dé à compléter' : undefined}
                data-correct={solved && blank || undefined} key={index}>
                {blank && !solved ? '' : number}
              </span>
            })}
          </div>
        </div>)}
      </div>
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
      const seed = exercise.sums.reduce((value, [a, b]) => (value * 31 + a * 11 + b) % 2147483647, 19)
      const rng = createRng(seed)
      const { positions, columns, rows, symbolWidth } = scatterCountingObjects(exercise.sums.length, 1.55, rng)
      return <div className="bubble-sums">
        <div className="bubble-field" style={{
          '--bubble-width': `${100 * symbolWidth / columns}cqw`,
          '--bubble-height': `${100 * symbolWidth / rows}cqh`,
        } as CSSProperties}>
          {exercise.sums.map(([a, b], i) => {
            const { x, y } = positions[i]!
            const key = `${a}+${b}`
            const selected = solved ? a + b === 10 : colored.has(key)
            return <button type="button" className="sum-bubble" key={key} aria-pressed={selected}
              style={{ left: `${100 * x / columns}%`, top: `${100 * y / rows}%` }}
              disabled={solved} data-correct={selected || undefined}
              onClick={() => setColored(current => {
                const next = new Set(current)
                if (next.has(key)) next.delete(key)
                else next.add(key)
                return next
              })}>
              <img src={art + 'bulle-de-savon.webp'} alt="" />
              <span>{a} + {b}</span>
            </button>
          })}
        </div>
        <WorksheetImage className="bubbles-character" src={art + 'souffler-bulles.webp'} alt="Une fille souffle des bulles." />
      </div>
    }
    case 'fishing':
      return <div className="arithmetic-fishing">
        <div className="fishing-rods">
          {exercise.totals.map(total => <div key={total}>
            <img src={art + 'canne-a-peche.webp'} alt="" /><strong>{total}</strong>
          </div>)}
        </div>
        <div className="fishing-sums">
          {exercise.sums.map(([a, b], index) => <div className="fishing-fish" key={index}>
            <img src={fish} alt="" />
            <span>{a} + {b}{solved && <strong> = {a + b}</strong>}</span>
          </div>)}
        </div>
      </div>
  }
}
