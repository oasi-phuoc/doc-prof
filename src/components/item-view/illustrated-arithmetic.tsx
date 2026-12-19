import { Fragment, useState, type CSSProperties } from 'react'
import { WorksheetImage } from '@/components/WorksheetImage'
import { scatterCountingObjects } from '@/math/counting-scatter'
import { createRng } from '@/math/rng'
import { bagSweets, BUBBLE_CHARACTERS, bubbleTarget, calculationChainColumns, fishingDecoys, fishingOrientations, matchingArithmeticTotal, type IllustratedArithmetic } from '@/math/illustrated-arithmetic'
import type { MathItem, PreviewMode } from '@/math/types'
import { SheepPenView } from './subtraction'
import './illustrated-arithmetic.css'

const art = '/lib/images/maths/collections/'
const diePips = [[4], [0, 8], [0, 4, 8], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]]
const chainLinkColors = ['#3869a8', '#b76724', '#2c806a', '#a44a7e', '#5b813a',
  '#a83c47', '#208294', '#7654aa', '#89721e', '#556779']
type FishingAnimal = { name: string; mouth: [number, number]; center?: [number, number]; label?: string }
// Position de la bouche ou du bec dans chaque image, tournée vers la gauche.
const fish: FishingAnimal[] = [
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
const birds: FishingAnimal[] = [
  { name: 'rouge-gorge', mouth: [8.8, 17.8], center: [35, 49] },
  { name: 'mesange', mouth: [7.7, 22.4], center: [34, 47] },
  { name: 'moineau', mouth: [3.5, 17.8], center: [33, 45] },
  { name: 'merle', mouth: [4.4, 18.8], center: [37, 47] },
  { name: 'hirondelle', mouth: [11, 56], center: [33, 56] },
  { name: 'bergeronnette', mouth: [2.7, 20.7], center: [31, 46] },
  { name: 'chardonneret', mouth: [9.7, 21], center: [36, 47] },
  { name: 'geai', mouth: [4.6, 22], center: [35, 51] },
  { name: 'pic', mouth: [14.6, 13.8], center: [42, 44] },
  { name: 'sittelle', mouth: [2.9, 31], center: [41, 51] },
]
// Les illustrations de la forêt regardent vers la droite.
const forestAnimals: FishingAnimal[] = [
  { name: 'cerf', mouth: [78, 36], center: [46, 55], label: 'Cerf' },
  { name: 'sanglier', mouth: [95, 47], center: [46, 47], label: 'Sanglier' },
  { name: 'chevreuil', mouth: [82, 25], center: [46, 50], label: 'Chevreuil' },
  { name: 'renard', mouth: [95, 34], center: [52, 49], label: 'Renard' },
  { name: 'lievre', mouth: [75, 40], center: [51, 64], label: 'Lièvre' },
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
              return <span className="number-die" data-edit-object={player * 3 + index} role="img"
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
      const hunting = exercise.operation === '÷'
      const mid = Math.ceil(exercise.sums.length / 2)
      const seed = exercise.totals.reduce((value, total) => (value * 31 + total) % 2147483647, 1)
      const rng = createRng(seed)
      const mirrored = exercise.mirroredFish ?? fishingOrientations(rng, exercise.totals.length)
      const totals = [...exercise.totals, ...fishingDecoys(exercise.totals, rng, exercise.decoyCount, multiplication)]
      const { positions, columns, rows, symbolWidth } = scatterCountingObjects(totals.length, hunting || multiplication ? .42 : .62, rng)
      const animals = hunting ? forestAnimals : multiplication ? birds : fish
      const animalFolder = hunting ? 'grande-chasse' : multiplication ? 'chasse-oiseaux' : 'peche'
      const tool = hunting ? 'grande-chasse/fusil.webp' : multiplication ? 'chasse-oiseaux/filet.webp' : 'canne-a-peche.webp'
      const rods = (sums: [number, number][], side: 'left' | 'right') => (
        <div className={`fishing-rods fishing-rods-${side}`}>
          {sums.map(([a, b], index) => <div className="fishing-rod" data-edit-object={side === 'left' ? index : mid + index} key={index}>
            <i className="fishing-point" data-correct={solved || undefined} aria-hidden="true" />
            <img src={art + tool} alt={hunting ? 'Fusil' : ''} />
            <span className="fishing-calculation">{a} {exercise.operation ?? '+'} {b}
              {solved && <strong>= {matchingArithmeticTotal(a, b, exercise.operation)}</strong>}</span>
          </div>)}
        </div>
      )
      return <div className={`arithmetic-fishing${hunting ? ' is-great-hunt' : multiplication ? ' is-bird-catching' : ''}`}
        style={{ '--fishing-rows': mid } as CSSProperties}>
        {rods(exercise.sums.slice(0, mid), 'left')}
        <div className="fishing-sums" style={{
          '--fish-width': `calc((100cqw - 4mm) * ${symbolWidth / columns})`,
          '--fish-height': `${100 * symbolWidth / rows}cqh`,
        } as CSSProperties}>
          {totals.map((total, index) => {
            const { x, y } = positions[index]!
            const correct = solved && index < exercise.totals.length
            const { name, mouth, center, label } = animals[index % animals.length]!
            const isMirrored = mirrored[index] ?? index % 2 === 0
            return <div className={`fishing-fish${hunting ? ' fishing-forest-animal' : multiplication ? ' fishing-bird' : ''}`}
              data-correct={correct || undefined} data-mirrored={isMirrored || undefined}
              data-facing-right={(hunting !== isMirrored) || undefined}
              data-long-label={(multiplication && total >= 1000) || undefined}
              key={total} style={{ left: `calc(2mm + (100% - 4mm) * ${x / columns})`, top: `${100 * y / rows}%`,
                '--fish-mouth-x': `${isMirrored ? 100 - mouth[0] : mouth[0]}%`, '--fish-mouth-y': `${mouth[1]}%`,
                ...(center && { '--animal-label-x': `${center[0]}%`, '--animal-label-y': `${center[1]}%` }),
              } as CSSProperties}>
              <img src={`${art}${animalFolder}/${name}.webp`} alt={label ?? ''} />
              <span>{total}</span><i className="fishing-point" data-correct={correct || undefined} aria-hidden="true" />
            </div>
          })}
        </div>
        {rods(exercise.sums.slice(mid), 'right')}
      </div>
    }
  }
}
