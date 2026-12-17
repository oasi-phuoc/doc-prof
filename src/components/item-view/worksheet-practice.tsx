import { hasPowerDraft } from './math-answer-frame'
import { FrameNumber } from './math-frame-number'
import { ROOT_CALCULATE_COMPLETE, ROOT_SIMPLIFY } from '@/math/root-practice'
import { FractionAnswerBlank, FractionStack, FractionView, renderMathText } from '@/components/math/FractionView'
import { fmt } from '@/math/column-arith'
import { renderMathInstruction, renderMathInstructionWords, renderActivityPrompt, renderWorksheetNumerals } from '@/components/sheet-copy'
import { Fragment, type CSSProperties } from 'react'
import { mathInstructionLines } from '@/math/instructions'
import { PERCENTAGE_FRUITS, PERCENTAGE_PRODUCTS, percentageBenchmarkCalculation, percentageBenchmarks, percentageCollectionDetails, percentageDiscount, percentageProductIndex, type PercentagePractice } from '@/math/percentage-practice'
import redApple from '@/math/media/theory/elements/pomme.png'
import greenApple from '@/math/media/theory/elements/pomme-verte.png'
import { VisualShapesView } from './visual-shapes'
import { PythagorasView } from './pythagoras'
import { OperationPropertiesView } from './operation-properties'
import { powerNotation, powerProduct, type PowerPractice } from '@/math/power-practice'
import { POWER_CALCULATE, POWER_SIMPLIFY } from '@/math/power-templates'
import { NumberCrosswordsView } from './number-crosswords'
import cubePicture from '@/math/media/base-ten/cube.png'
import { PictureAnswer, TileGrid } from './picture-elements'
import { DECIMAL_SURFACE_DECOMPOSITION, DECIMAL_DIGIT_PLACES, decimalCommaParts, decimalDigitPlace, decimalSurfaceComparisonValues, equalResultCards, integerTrackLabels, PRIORITY_SUMS, type PracticeGrid, type PracticeTrack, type WorksheetPractice } from '@/math/worksheet-practice'
import './worksheet-practice.css'

export function PracticeNumberTrack({ track, show, compact = false, fractionLetters = false }: { track: PracticeTrack; show: boolean; compact?: boolean; fractionLetters?: boolean }) {
  const width = 610
  const from = 30
  const to = width - from
  const step = track.step ?? 1
  const axis = fractionLetters ? 53 : compact ? 39 : 55
  const x = (at: number) => from + (at - track.start) * (to - from) / (track.end - track.start)
  const ticks = Array.from({ length: (track.end - track.start) / step + 1 }, (_, i) => track.start + i * step)
  const points = track.points.filter(({ given }) => given || show).slice().sort((a, b) => a.at - b.at)
  const labels = compact && track.labelEvery === step && track.labels.length <= 2 && step > 0
    ? integerTrackLabels(track.start, track.end, step) : track.labels
  const ticksWithLabels = new Set(labels.filter(({ solution }) => show || !solution).map(({ at }) => at))
  return <div className="practice-track practice-number-track"><svg viewBox={`0 0 ${width} ${fractionLetters ? 82 : compact ? 68 : 100}`}
    role="img" aria-label="Droite graduée">
    <path d={`M8 ${axis}H${width - 8}l-7 -4m7 4-7 4`} />
    {ticks.map(at => {
      const major = ticksWithLabels.has(at) || (at - track.start) % track.labelEvery === 0
      const half = major ? 9 : 4
      return <path key={at} className={major ? undefined : 'practice-other-tick'} d={`M${x(at)} ${axis - half}v${2 * half}`} />
    })}
    {labels.map(({ at, text, solution }) => (show || !solution) && <text key={at}
      x={x(at)} y={axis + 25}
      textAnchor={text.length > 6 && at === track.start ? 'start' : text.length > 6 && at === track.end ? 'end' : 'middle'}>{text}</text>)}
    {points.map(({ at, label, given }, i) => {
      if (fractionLetters) {
        const index = track.points.findIndex(point => point.label === label)
        const left = x(at)
        const bottom = axis - 13 - (i > 0 && left - x(points[i - 1]!.at) < 28 ? 19 : 0)
        const width = label.length > 1 ? 27 : 20
        return <g key={label} className="fraction-axis-point" data-fraction-color={index}>
          <path d={`M${left} ${bottom}V${axis - 4}m-3-4 3 4 3-4`} />
          <rect x={left - width / 2} y={bottom - 18} width={width} height={18} rx={3} />
          <text x={left} y={bottom - 9} textAnchor="middle" dominantBaseline="central">{label}</text>
        </g>
      }
      const tip = i > 0 && x(at) - x(points[i - 1]!.at) < 45 ? axis - 26 : axis - 17
      return <g key={label} className={given ? undefined : 'practice-solution-mark'}>
        <path d={`M${x(at)} ${tip}V${axis - 8}m-3-4 3 4 3-4`} />
        <text x={x(at)} y={tip - 4} textAnchor="middle">{label}</text>
      </g>
    })}
  </svg></div>
}

function UnitGrid({ model, show }: { model: PracticeGrid; show: boolean }) {
  const square = model.parts === 100 || model.parts === 10
  const height = square ? 60 : 23
  const width = square ? 60 : 96
  const columns = square ? 10 : model.parts
  const rows = model.parts === 100 ? 10 : 1
  const shapeClass = model.secondColor ? 'practice-fill-second' : 'practice-fill'
  return <div className="practice-unit-grid" data-fraction-color={model.color}>
    {Array.from({ length: model.units }, (_, unit) =>
      <svg key={unit} width={width + 2} height={height + 2} viewBox={`-1 -1 ${width + 2} ${height + 2}`} role="img"
        aria-label={`Unité ${unit + 1} partagée en ${model.parts} parts égales`}>
        {Array.from({ length: model.parts }, (_, part) => {
          const filled = unit * model.parts + part < model.bands + (model.removed ?? 0)
          const crossed = show && model.removed && unit * model.parts + part >= model.bands && filled
          const x = Math.floor(part / rows) * width / columns
          const y = (part % rows) * height / rows
          return <g key={part}>
            <rect x={x} y={y} width={width / columns} height={height / rows}
              className={filled && (model.given || show) ? shapeClass : 'practice-empty'} />
            {crossed ? <path className="practice-solution-mark" d={`M${x} ${y}l${width / columns} ${height / rows}m${-width / columns} 0l${width / columns} ${-height / rows}`} /> : null}
          </g>
        })}
      </svg>)}
  </div>
}

function DecimalSurfaceCalculation({ first, second, track, show }: {
  first: PracticeGrid; second?: PracticeGrid; track: PracticeTrack; show: boolean
}) {
  const removed = first.removed ?? 0
  const total = first.bands + (second?.bands ?? 0)
  const units = Math.floor(total / 100)
  const tenths = Math.floor(total / 10) % 10
  const hundredths = total % 10
  return <div className="worksheet-practice practice-decimal-calculation">
    {second ? <div className="practice-decimal-calculation-operands">
      {[first, second].map((operand, index) => <Fragment key={index}>
        {index > 0 && <b className="practice-decimal-calculation-plus">+</b>}
        <div className="practice-decimal-calculation-grid">
          <b>{fmt(operand.bands / 100)}</b>
          <UnitGrid model={operand} show={show} />
        </div>
      </Fragment>)}
    </div> : <div className="practice-decimal-calculation-grid">
      <b>{fmt((first.bands + removed) / 100)} − {fmt(removed / 100)}</b>
      <UnitGrid model={first} show={show} />
    </div>}
    <div className="practice-decimal-calculation-summary">
      <div className="practice-decimal-calculation-result">
        <span>Résultat :</span>
        <span className="practice-answer">{show && <b className="practice-correct">{fmt(total / 100)}</b>}</span>
      </div>
      <div className="practice-decimal-calculation-decomposition">
        <p>{renderMathInstruction(DECIMAL_SURFACE_DECOMPOSITION)}</p>
        <div className="practice-decimal-calculation-sum">
          <span className="practice-decimal-calculation-box" aria-label={show ? `${units} unités` : 'Nombre d’unités'}>
            {show ? units : null}
          </span>
          <span>+</span>
          <FractionStack ariaLabel={show ? `${tenths} sur 10` : 'Nombre de dixièmes sur 10'} den={10}
            num={<span className="practice-decimal-calculation-box">{show ? tenths : null}</span>} />
          <span>+</span>
          <FractionStack ariaLabel={show ? `${hundredths} sur 100` : 'Nombre de centièmes sur 100'} den={100}
            num={<span className="practice-decimal-calculation-box">{show ? hundredths : null}</span>} />
        </div>
      </div>
    </div>
    <div className="practice-row">
      <p>{renderMathInstruction('Placez l’arrivée sur la droite.')}</p>
      <PracticeNumberTrack track={track} show={show} compact />
    </div>
  </div>
}

function CrossedNumbers({ grid, show }: { grid: NonNullable<WorksheetPractice['arithmeticGrid']>; show: boolean }) {
  const operator = grid.operator ?? '×'
  const lastRow = grid.values.length - 1
  return <div className="practice-crossed-frame">
    <table className="practice-crossed" aria-label={grid.operator ? 'Quotients en lignes et en colonnes' : 'Produits en lignes et en colonnes'}>
    <tbody>
      {grid.values.map((line, y) => <Fragment key={y}>
        {y > 0 && <tr>{line.map((_, x) => <Fragment key={x}><td>{operator}</td><td /></Fragment>)}</tr>}
        <tr>{line.map((value, x) => {
          // La dernière ligne et la dernière colonne se déduisent des autres cases.
          const given = y < lastRow && x < line.length - 1
          return <Fragment key={x}>
            <td className="practice-crossed-cell" data-given={given || undefined}>
              {given ? value : show && <span className="practice-correct">{value}</span>}
            </td>
            <td className="practice-crossed-row-total">{x < line.length - 1 ? operator : '='}</td>
          </Fragment>
        })}<td className="practice-crossed-row-total">{grid.rowTotals[y]}</td></tr>
      </Fragment>)}
      <tr>{grid.columnTotals.map((_, x) => <Fragment key={x}><td>=</td><td /></Fragment>)}</tr>
      <tr>{grid.columnTotals.map((value, x) => <Fragment key={x}><td className="practice-crossed-column-total">{value}</td><td /></Fragment>)}</tr>
    </tbody>
    </table>
  </div>
}

function HexagonPyramid({ pyramid, show }: { pyramid: NonNullable<WorksheetPractice['pyramid']>; show: boolean }) {
  return <svg className="practice-pyramid" viewBox="0 0 212 175" role="img" aria-label="Pyramide d’alvéoles">
    {pyramid.values.map((line, y) => line.map((value, x) => {
      const printed = pyramid.visible.some(([row, col]) => row === y && col === x)
      return <g key={`${y}-${x}`} transform={`translate(${106 + (x - (line.length - 1) / 2) * 51} ${145 - y * 37.5})`}>
        <polygon points="0,-25 25.5,-12.5 25.5,12.5 0,25 -25.5,12.5 -25.5,-12.5" />
        {(printed || show) && <text x="0" y="1" textAnchor="middle" dominantBaseline="central" className={printed ? undefined : 'practice-correct'}>{value}</text>}
      </g>
    }))}
  </svg>
}

function PrioritySquare({ puzzle, show }: { puzzle: NonNullable<WorksheetPractice['priority']>; show: boolean }) {
  const coordinates = [
    [25, 16], [110, 16], [195, 16], [66, 58], [154, 58], [25, 100], [110, 100],
    [195, 100], [66, 142], [154, 142], [25, 184], [110, 184], [195, 184],
  ] as const
  const arrows = PRIORITY_SUMS.flatMap(([to, ...inputs]) => inputs.map(from => [from, to] as const))
  return <svg className="practice-priority" viewBox="0 0 220 200" role="img" aria-label="Grille de nombres et de flèches">
    {arrows.map(([from, to]) => {
      const [x, y] = coordinates[from]
      const [a, b] = coordinates[to]
      const dist = Math.hypot(a - x, b - y)
      const u = (a - x) / dist, v = (b - y) / dist
      const offset = v === 0 ? 24 : 15
      const tipX = a - offset * u, tipY = b - offset * v
      return <path key={`${from}-${to}`} d={`M${x + offset * u} ${y + offset * v}L${tipX} ${tipY}
        m${-5 * u + 2.5 * v} ${-5 * v - 2.5 * u}l${5 * u - 2.5 * v} ${5 * v + 2.5 * u}l${-5 * u - 2.5 * v} ${-5 * v + 2.5 * u}`} />
    })}
    {coordinates.map(([x, y], index) => {
      const given = puzzle.printed.includes(index)
      const value = puzzle.values[index]!
      return <g key={index}>
        <rect x={x - 20} y={y - 11} width="40" height="22" rx="3" />
        {(given || show) && <text x={x} y={y + 1} textAnchor="middle" dominantBaseline="middle"
          className={given ? undefined : 'practice-correct'}>{puzzle.decimals ? String(value / 100).replace('.', ',') : value}</text>}
      </g>
    })}
  </svg>
}

function FractionTrackView({ track, rows, show }: { track: PracticeTrack; rows: WorksheetPractice['rows']; show: boolean }) {
  return <div className="fraction-track-practice">
    {[true, false].map((given, index) => <div className="fraction-track-question" key={index}>
      <p>{renderActivityPrompt(rows?.[index]?.question ?? '')}</p>
      <div className="fraction-track-entries">{track.points.filter(point => Boolean(point.given) === given).map(point =>
        <span className="fraction-track-entry" key={point.label}>
          <b className="fraction-letter" data-fraction-color={track.points.indexOf(point)}>{point.label}</b>
          <span>=</span>
          {show || !given ? <FractionView value={point.at + '/' + track.labelEvery} className={given ? 'fraction-answer' : undefined} /> : <FractionAnswerBlank />}
        </span>)}</div>
    </div>)}
    <PracticeNumberTrack track={track} show={show} fractionLetters />
  </div>
}

export function FractionChoiceTracks({ tracks, show }: { tracks: PracticeTrack[]; show: boolean }) {
  const choices = tracks.map(track => ({ ...track.points[0]!, denominator: track.labelEvery })).sort((a, b) => a.label.localeCompare(b.label))
  return <div className="fraction-choice-practice">
    <div className="fraction-track-entries">{choices.map(({ at, label, denominator }) =>
      <span className="fraction-track-entry" key={label}><b>{label}</b><span>=</span><FractionView value={at + '/' + denominator} /></span>)}
    </div>
    <div className="fraction-choice-axes">
      {tracks.map((track, index) => <div className="fraction-choice-axis" data-edit-question={index} data-fraction-color={index} key={index}>
        <b className="fraction-letter">{index + 1}</b><PracticeNumberTrack track={track} show={show} compact />
      </div>)}
    </div>
  </div>
}

function FractionStripView({ strip, show }: { strip: NonNullable<WorksheetPractice['fractionStrip']>; show: boolean }) {
  const { parts, numerator, precolored, color } = strip
  const units = Math.ceil(numerator / parts)
  const showColor = precolored || show
  return <div className="fraction-strip-card" data-fraction-color={color}>
    <div className="fraction-strip" role="img" aria-label={`Bande de ${units} unité${units > 1 ? 's' : ''}, ${parts} parts par unité${showColor ? `, ${numerator} parts coloriées` : ''}`}>
      {Array.from({ length: units }, (_, unit) => <div className="fraction-strip-unit" key={unit}>
        {Array.from({ length: parts }, (_, part) => <span key={part}
          data-colored={showColor && unit * parts + part < numerator ? 'true' : undefined} />)}
      </div>)}
    </div>
    <div className="fraction-strip-equation">
      {show || !precolored ? <FractionView value={`${numerator}/${parts}`} className={precolored ? 'fraction-answer' : undefined} /> : <FractionAnswerBlank />}
      <span>=</span>
      <span className="fraction-strip-whole" aria-label={show ? `${Math.floor(numerator / parts)} unités entières` : 'Nombre d’unités entières à compléter'}>
        {show ? Math.floor(numerator / parts) : null}
      </span>
      <span>+</span>
      {show ? <FractionView value={`${numerator % parts}/${parts}`} className="fraction-answer" /> : <FractionAnswerBlank />}
    </div>
  </div>
}

function CommaPlacement({ integer, decimal, show }: { integer: string; decimal: string; show: boolean }) {
  const digits = [...(integer + decimal)]
  const withZeros = ['0', ...digits, '0']
  const beforeLabel = digits.join(' ')
  const afterLabel = show ? `0 ${integer} virgule ${decimal} 0` : `0 ${beforeLabel} 0, virgule à placer`
  return <div className="practice-comma-placement">
    {[false, true].map(after => <Fragment key={after ? 'après' : 'avant'}>
      <b>{after ? 'Après' : 'Avant'}</b>
      <span className="practice-comma-digits" role="img" aria-label={after ? afterLabel : beforeLabel}>
        {withZeros.map((digit, index) => {
          const spacer = !after && (index === 0 || index === withZeros.length - 1)
          return <Fragment key={index}>
            {index > 0 && <span className="practice-comma-slot" data-write={after || undefined} aria-hidden="true">
              {after && show && index === integer.length + 1 ? ',' : null}
            </span>}
            <span className="practice-comma-digit" data-spacer={spacer || undefined} aria-hidden="true">
              {spacer ? null : digit}
            </span>
          </Fragment>
        })}
      </span>
    </Fragment>)}
  </div>
}

function DecimalSurfaceCard({ model, variant, show, numberLabel = 'Nombre', value = fmt(model.bands / model.parts),
  fixedDenominator = variant === 'lire' }: {
  model: PracticeGrid
  variant: NonNullable<WorksheetPractice['decimalSurface']>
  show: boolean
  numberLabel?: string
  value?: string
  fixedDenominator?: boolean
}) {
  const fraction = `${model.bands}/${model.parts}`
  return <div className="practice-decimal-surface" data-surface-variant={variant}>
    <UnitGrid model={model} show={show} />
    <div className="practice-decimal-surface-answers">
      {show || variant === 'fraction'
        ? <FractionView value={fraction} className={show && variant !== 'fraction' ? 'practice-correct' : undefined} />
        : fixedDenominator
          ? <FractionStack className="fraction-answer-blank" ariaLabel={`Numérateur à compléter sur ${model.parts}`}
            num={<span className="frac-write-slot">{'\u00a0'}</span>} den={model.parts} />
          : <FractionAnswerBlank />}
    </div>
    <div className="practice-decimal-surface-line">
      <span>{numberLabel} :</span>
      {variant === 'decimal' ? <strong>{value}</strong>
        : <span className="practice-answer" aria-label="Nombre décimal">{show && <b className="practice-correct">{value}</b>}</span>}
    </div>
  </div>
}

function PercentageCalculationLine({ calculation }: { calculation?: string }) {
  return <p className="practice-percentage-calculation">
    <span>Calcul</span><PictureAnswer label="Calcul" value={calculation} />
  </p>
}

function PercentagePracticeView({ exercise, show }: { exercise: PercentagePractice; show: boolean }) {
  switch (exercise.kind) {
    case 'grid': {
      const { rate, color, colorIn } = exercise
      return <div className="practice-math-card practice-percentage-grid">
        <UnitGrid model={{ units: 1, parts: 100, bands: rate, color, given: !colorIn }} show={show} />
        {colorIn ? <strong className="practice-percentage-given">{rate} %</strong>
          : <div className="practice-percentage-equivalence">
            <FractionStack den={100} num={<PictureAnswer label="Nombre de cases coloriées" value={show ? rate : undefined} />} />
            <span>=</span>
            <span className="practice-percentage-number">
              <PictureAnswer label="Pourcentage" value={show ? rate : undefined} /> %
            </span>
          </div>}
      </div>
    }
    case 'collection': {
      const { target, contents, count, total } = percentageCollectionDetails(exercise)
      const { plural } = PERCENTAGE_FRUITS[target]
      return <div className="practice-math-card practice-percentage-collection">
        <div className="practice-percentage-fruits" role="group" aria-label="Fruits à compter">
          {contents.map((fruit, index) => {
            const { name, image } = PERCENTAGE_FRUITS[fruit]
            const src = image ? `/lib/images/maths/collections/${image}` : fruit === 'redApple' ? redApple : greenApple
            return <img src={src} alt={name} key={index} />
          })}
        </div>
        <dl className="practice-math-fields">
          <dt>{plural[0]!.toUpperCase() + plural.slice(1)}</dt>
          <dd><PictureAnswer label={`Nombre de ${plural}`} value={show ? count : undefined} /></dd>
          <dt>Total de fruits</dt>
          <dd><PictureAnswer label="Nombre total de fruits" value={show ? total : undefined} /></dd>
          <dt>Pourcentage</dt>
          <dd><PictureAnswer label={`Pourcentage de ${plural}`} value={show ? fmt(count * 100 / total) : undefined} /> %</dd>
        </dl>
      </div>
    }
    case 'benchmarks': {
      const values = percentageBenchmarks(exercise)
      return <div className="practice-math-card">
        <table className="practice-percentage-table">
          <tbody>
            <tr><th scope="row">Pourcentage</th>
              {values.map(({ percent }) => <td key={percent}>{percent} %</td>)}
            </tr>
            <tr><th scope="row">Quantité</th>
              {values.map(({ percent, amount }) => <td key={percent}>
                {percent === 100 ? <strong>{fmt(amount)}</strong>
                  : <PictureAnswer label={`Quantité pour ${percent} %`} value={show ? fmt(amount) : undefined} />}
              </td>)}
            </tr>
          </tbody>
        </table>
        <PercentageCalculationLine calculation={show ? percentageBenchmarkCalculation(exercise) : undefined} />
      </div>
    }
    case 'missing': {
      const { missing, total, part, rate } = exercise
      const findTotal = missing === 'total'
      const calculation = findTotal ? `${fmt(part)} × 100 ÷ ${fmt(rate)}` : `${fmt(part)} ÷ ${fmt(total)} × 100`
      return <div className="practice-math-card">
        <dl className="practice-math-fields">
          <dt>Part</dt><dd><strong>{fmt(part)}</strong></dd>
          <dt>Total</dt>
          <dd>{findTotal ? <PictureAnswer label="Total" value={show ? fmt(total) : undefined} /> : <strong>{fmt(total)}</strong>}</dd>
          <dt>Pourcentage</dt>
          <dd>{findTotal ? <strong>{fmt(rate)} %</strong>
            : <><PictureAnswer label="Pourcentage" value={show ? fmt(rate) : undefined} /> %</>}</dd>
        </dl>
        <PercentageCalculationLine calculation={show ? calculation : undefined} />
      </div>
    }
    case 'discount': {
      const { product, initial, rate } = exercise
      const article = PERCENTAGE_PRODUCTS[percentageProductIndex(product)]!
      const { discount, final } = percentageDiscount(initial, rate)
      return <div className="practice-math-card">
        <div className="practice-percentage-sale">
          <img src={article.image} alt={article.name} />
          <div>
            <span>Prix initial</span>
            <strong>{fmt(initial)} CHF</strong>
            <span className="practice-percentage-discount">−{rate} %</span>
          </div>
        </div>
        <dl className="practice-math-fields">
          <dt>Montant de la remise</dt>
          <dd><PictureAnswer label="Montant de la remise" value={show ? fmt(discount) : undefined} /> CHF</dd>
          <dt>Nouveau prix</dt>
          <dd><PictureAnswer label="Nouveau prix" value={show ? fmt(final) : undefined} /> CHF</dd>
        </dl>
      </div>
    }
  }
}

function PowerPracticeView({ exercise, show }: { exercise: PowerPractice; show: boolean }) {
  switch (exercise.kind) {
    case 'square': {
      const { side, root } = exercise
      const cells = side ** 2
      return <div className="practice-math-card practice-power-square">
        <TileGrid rows={side} columns={side} />
        <div className="practice-power-square-values">
          <span>{renderWorksheetNumerals(root ? `${cells} cases en tout` : `${side} cases de côté`)}</span>
          <div className="practice-power-equation">
            <strong>{root ? `√${cells}` : powerNotation(side, 2)}</strong>
            <span>=</span>
            <PictureAnswer label={root ? 'Racine carrée' : 'Carré'} value={show ? root ? side : cells : undefined} />
          </div>
        </div>
      </div>
    }
    case 'cube': {
      const { side } = exercise
      return <div className="practice-math-card">
        <div className="practice-power-layers" role="group" aria-label="Couches du cube"
          style={{ '--cube-layers': Math.min(side, 3), '--cube-side': side } as CSSProperties}>
          {Array.from({ length: side }, (_, layer) => <div className="practice-power-layer" key={layer}>
            {Array.from({ length: side ** 2 }, (_, index) => <img src={cubePicture} alt="Cube" key={index} />)}
          </div>)}
        </div>
        <dl className="practice-math-fields">
          <dt>Cubes par couche</dt><dd><PictureAnswer label="Cubes par couche" value={show ? side ** 2 : undefined} /></dd>
          <dt>Nombre de couches</dt><dd><PictureAnswer label="Nombre de couches" value={show ? side : undefined} /></dd>
          <dt>Puissance</dt><dd><PictureAnswer label="Puissance" value={show ? powerNotation(side, 3) : undefined} /></dd>
          <dt>Total de cubes</dt><dd><PictureAnswer label="Total de cubes" value={show ? side ** 3 : undefined} /></dd>
        </dl>
      </div>
    }
    case 'notation': {
      const { base, exponent, expand } = exercise
      const product = powerProduct(base, exponent)
      const power = powerNotation(base, exponent)
      return <div className="practice-math-card">
        <strong className="practice-power-printed">{expand ? power : product}</strong>
        <dl className="practice-math-fields">
          <dt>{expand ? 'Produit' : 'Puissance'}</dt>
          <dd><PictureAnswer label={expand ? 'Produit' : 'Puissance'} value={show ? expand ? product : power : undefined} /></dd>
          <dt>Résultat</dt><dd><PictureAnswer label="Résultat" value={show ? fmt(base ** exponent) : undefined} /></dd>
        </dl>
      </div>
    }
    case 'missing': {
      const { base, exponent, missing } = exercise
      return <div className="practice-math-card">
        <div className="practice-power-equation">
          <span className="practice-power-expression">
            {missing === 'base' ? <PictureAnswer label="Base" value={show ? base : undefined} /> : base}
            <sup>{missing === 'exposant' ? <PictureAnswer label="Exposant" value={show ? exponent : undefined} /> : exponent}</sup>
          </span>
          <span>=</span><strong>{fmt(base ** exponent)}</strong>
        </div>
      </div>
    }
    case 'root-bounds': {
      const lower = Math.floor(Math.sqrt(exercise.radicand))
      return <div className="practice-math-card">
        <div className="practice-power-equation">
          <PictureAnswer label="Entier inférieur" value={show ? lower : undefined} />
          <span>&lt;</span><strong>√{exercise.radicand}</strong><span>&lt;</span>
          <PictureAnswer label="Entier supérieur" value={show ? lower + 1 : undefined} />
        </div>
      </div>
    }
    case 'cube-root': return <div className="practice-math-card practice-power-equation">
      <strong>∛{fmt(exercise.result ** 3)}</strong><span>=</span>
      <PictureAnswer label="Racine cubique" value={show ? exercise.result : undefined} />
    </div>
  }
}

export function WorksheetPracticeView({ activity, show, powerColumnSample }: { activity: WorksheetPractice; show: boolean; powerColumnSample?: string }) {
  if (activity.numberCrossword) return <NumberCrosswordsView series={activity.numberCrossword} show={show} />
  if (activity.fractionPriority) {
    const { expression, development } = activity.fractionPriority
    return <div className="fraction-priority-question" data-fraction-priority>
      <span className="fraction-priority-expression">{renderMathText(expression + ' = ')}</span>
      {show ? <span className="fraction-priority-working">{development.map((step, index) =>
        <span key={index} className={index === development.length - 1 ? 'is-final' : undefined}>{renderMathText((index > 0 ? '= ' : '') + step)}</span>)}</span>
        : <span className="fraction-priority-line" aria-label="Écrivez le calcul et le résultat" />}
    </div>
  }
  if (activity.powerQuestion) {
    const { template, prompt, lines, explanation } = activity.powerQuestion
    const [expression, response] = lines[0] ?? []
    if (typeof expression === 'string' && response && typeof response !== 'string') {
      const formula = expression.replace(/\s*=\s*$/, '')
      if (hasPowerDraft(activity.powerQuestion)) return <div className="power-development" data-power-template={template}>
        <strong>{renderMathText(formula)}</strong>
        <div className="draft-pad with-grid" aria-label="Grille de développement"><FrameNumber /></div>
        <div className="power-result">Résultat : <span>{show && renderMathText(response.answer)}</span></div>
      </div>
      if ((template.startsWith(POWER_SIMPLIFY + '-') || template.startsWith(ROOT_SIMPLIFY + '-'))) return <div className="power-simplify" data-power-template={template}>
        <span className="power-simplify-expression" data-column-sample={powerColumnSample}>{formula}</span><span>=</span>
        <span className="power-simplify-answer" aria-label="Réponse">{show && renderMathText(response.answer)}</span>
      </div>
    }
    const calculation = template.startsWith(POWER_CALCULATE + '-') || template.startsWith(ROOT_CALCULATE_COMPLETE + '-')
    return <div className={calculation ? 'power-template-question' : 'practice-math-card power-template-question'} data-power-template={template}>
      {!calculation && prompt && <p>{renderMathInstruction(prompt)}</p>}
      {lines.map((parts, index) => <div className="power-template-line" key={index}>
        {parts.map((part, i) => typeof part === 'string' ? <span key={i}>{renderMathText(part)}</span>
          : calculation && part.label === 'Exposant' ? <sup className="power-template-exponent" key={i}>
            <PictureAnswer label={part.label} value={show ? part.answer : undefined} /></sup>
          : <PictureAnswer key={i} label={part.label} className={['Ordre des expressions', 'Phrase réponse', 'Calcul avec une puissance', 'Égalité correspondante'].includes(part.label) ? 'power-template-wide' : ''}
            value={show ? renderMathText(part.answer) : undefined} />)}
      </div>)}
      {show && explanation && <p className="power-template-explanation">{renderMathText(explanation)}</p>}
    </div>
  }
  if (activity.visualShapes) return <VisualShapesView exercise={activity.visualShapes} show={show} />
  if (activity.pythagoras) return <PythagorasView exercise={activity.pythagoras} show={show} />
  if (activity.operationProperty) return <OperationPropertiesView exercise={activity.operationProperty} show={show} />
  if (activity.power) return <PowerPracticeView exercise={activity.power} show={show} />
  if (activity.percentage) return <PercentagePracticeView exercise={activity.percentage} show={show} />
  const equalResults = activity.equalResults
  if (equalResults) {
    const cards = equalResultCards(equalResults)
    return <ul className="practice-equal-results" style={{ '--calculation-card-count': cards.length } as CSSProperties}>
      {cards.map(({ text, result }) => <li key={text} data-correct={show && result === equalResults.result || undefined}>
        {text}
      </li>)}
    </ul>
  }
  if (activity.fractionStrip) return <FractionStripView strip={activity.fractionStrip} show={show} />
  if (activity.fractionTrack && activity.track) return <FractionTrackView track={activity.track} rows={activity.rows} show={show} />
  if (activity.fractionChoice && activity.track) return <FractionChoiceTracks tracks={[activity.track]} show={show} />
  const [firstGrid, secondGrid] = activity.grids ?? []
  if (firstGrid && activity.track && (secondGrid?.secondColor || !secondGrid && firstGrid.given)) {
    return <DecimalSurfaceCalculation first={firstGrid} second={secondGrid} track={activity.track} show={show} />
  }
  if (firstGrid && secondGrid && activity.track) {
    const [a, b] = decimalSurfaceComparisonValues(firstGrid.bands, secondGrid.bands)
    return <div className="worksheet-practice">
      <div className="practice-decimal-surface-pair">
        <DecimalSurfaceCard model={{ ...firstGrid, color: firstGrid.color ?? 0 }} variant="decimal" show={show}
          numberLabel="Nombre A" value={a} fixedDenominator />
        <DecimalSurfaceCard model={{ ...secondGrid, color: secondGrid.color ?? 1 }} variant="decimal" show={show}
          numberLabel="Nombre B" value={b} fixedDenominator />
      </div>
      <div className="practice-decimal-surface-comparison">
        <strong>{a}</strong>
        <span className="practice-answer" aria-label="Signe de comparaison">{show && <b className="practice-correct">
          {firstGrid.bands < secondGrid.bands ? '<' : firstGrid.bands > secondGrid.bands ? '>' : '='}
        </b>}</span>
        <strong>{b}</strong>
      </div>
      <PracticeNumberTrack track={activity.track} show={show} compact />
    </div>
  }
  if (activity.decimalSurface && firstGrid) {
    return <DecimalSurfaceCard model={firstGrid} variant={activity.decimalSurface} show={show} />
  }
  return <div className="worksheet-practice">
    {!activity.arithmeticGrid && activity.rows?.map(({ question, answer, response }, index) => {
      if (response === 'digit-place') {
        const correct = show ? decimalDigitPlace(answer) : undefined
        return <div className="practice-row" key={index}>
          <p>{renderMathInstruction(question)}</p>
          <ul className="practice-place-options" aria-label="Positions proposées">
            {DECIMAL_DIGIT_PLACES.map(choice => <li key={choice}>
              <span className="practice-place-check" data-worksheet-checked={choice === correct || undefined} aria-hidden="true">
                {choice === correct ? '✓' : null}
              </span>
              <span>{choice}</span>
            </li>)}
          </ul>
        </div>
      }
      if (response === 'fraction') return <div className="practice-row practice-fraction-response" key={index}>
        <p>{renderMathInstruction(question)}</p>
        {show ? <FractionView value={answer} className="fraction-answer" /> : <FractionAnswerBlank />}
      </div>
      const comma = response === 'decimal-comma' ? decimalCommaParts(answer) : undefined
      if (comma) return <div className="practice-row practice-comma-response" key={index}>
        <p>{renderMathInstruction(question)}</p>
        <CommaPlacement {...comma} show={show} />
      </div>
      const entries = activity.track?.points.length ? question.replace(/^Placez? /u, '').replace(/\.$/, '').split(' · ') : []
      const boxed = entries.length > 0 && entries.every(entry => /^[A-Z]\s*=/.test(entry))
      const partitionLines = activity.partitions ? mathInstructionLines(question) : undefined
      return <div className="practice-row" key={index}>
        {partitionLines ? <p className="practice-partition-instruction">
          {partitionLines.map((line, i) => <span key={i}>
            {line.split(/(\d+\s*\/\s*\d+)/u).map((part, j) => j % 2
              ? <FractionView value={part} key={j} />
              : <Fragment key={j}>{renderMathInstructionWords(part)}</Fragment>)}
          </span>)}
        </p> : boxed ? <div className="practice-track-entries">{entries.map((entry, entryIndex) => <span key={entryIndex}>{entry}</span>)}</div> : <p>{renderMathInstruction(question)}</p>}
        {activity.grids?.[index] && <UnitGrid model={activity.grids[index]} show={show} />}
        {!activity.partitions && <span className="practice-answer">{show && <b className="practice-correct">{answer}</b>}</span>}
      </div>
    })}
    {activity.track && <PracticeNumberTrack track={activity.track} show={show} compact={activity.compactTrack} />}
    {activity.tracks?.map((track, index) => <PracticeNumberTrack key={index} track={track} show={show} />)}
    {activity.partitions && <div className="practice-partition-body">
      <div className="practice-partitions">
        {activity.partitions.map(({ widths, correct, label, shade }, index) => <div key={label} data-fraction-color={index}>
          <strong className={show && correct ? 'practice-correct' : undefined}>{label}</strong>
          <div className="practice-partition" aria-label={`Bande ${label}`}>
            {widths.map((width, i) => <span key={i} style={{ flex: width }}
              className={show && i < shade ? 'practice-fill' : undefined} />)}
          </div>
        </div>)}
      </div>
      {show && activity.rows?.map(({ answer }, index) => <div className="practice-correct" key={index}>{answer}</div>)}
    </div>}
    {activity.arithmeticGrid && <CrossedNumbers grid={activity.arithmeticGrid} show={show} />}
    {activity.pyramid && <HexagonPyramid pyramid={activity.pyramid} show={show} />}
    {activity.priority && <PrioritySquare puzzle={activity.priority} show={show} />}
    {activity.mosaic && <Mosaic mosaic={activity.mosaic} show={show} />}
  </div>
}

function Mosaic({ mosaic, show }: { mosaic: NonNullable<WorksheetPractice['mosaic']>; show: boolean }) {
  if ('legend' in mosaic) {
    return <div className="practice-mosaic-activity">
      <ul className="practice-mosaic-legend" aria-label="Couleurs à utiliser">
        {mosaic.legend.map(({ name, color, rule }) => <li key={name}>
          <span className="practice-mosaic-swatch" style={{ backgroundColor: color }} aria-hidden />
          <span><strong>{name}</strong> · {renderWorksheetNumerals(rule)}</span>
        </li>)}
      </ul>
      <table className="practice-mosaic is-three-color" aria-label={show ? mosaic.name : 'Motif à colorier'}><tbody>
        {mosaic.values.map((line, y) => <tr key={y}>{line.map(({ category, text }, x) =>
          <td key={x} style={show ? { backgroundColor: mosaic.legend[mosaic.middle === undefined ? category : category - 1]?.color } : undefined}>{text}</td>)}</tr>)}
      </tbody></table>
    </div>
  }
  return <table className="practice-mosaic" aria-label="Motif à colorier"><tbody>
    {mosaic.values.map((line, y) => <tr key={y}>{line.map(({ filled, text }, x) =>
      <td key={x} className={filled && show ? 'practice-fill' : undefined}>{text}</td>)}</tr>)}
  </tbody></table>
}
