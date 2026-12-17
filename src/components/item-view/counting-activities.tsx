import { fmt } from '@/math/column-arith'
import type { CSSProperties } from 'react'
import { numberToFrench } from '@/francais/french-numbers'
import { countingDotPattern, countingLineLabel, type CountingActivity } from '@/math/counting'
import { BaseTenPieces } from './base-ten'
import { ChoiceNumber, PictureAnswer, TileGrid } from './picture-elements'

type NumberLineActivity = Extract<CountingActivity, { kind: 'line' }>
type FrenchActivity = Extract<CountingActivity, { kind: 'french' }>

function NumberLine({ activity, show }: { activity: NumberLineActivity; show: boolean }) {
  const { form, start, step, graduations, known, blanks, slope, slopePercent, angle, decimalScale = 1 } = activity
  const decimalClues = angle !== undefined
  const signed = slopePercent != null
  const label = (i: number) => countingLineLabel((start + i * step) / decimalScale, signed)
  const halfWidth = signed ? 13 : decimalScale > 1 ? 19 : 13
  const first = form === 'interval' ? 42 : 20, last = 412
  const width = last - first
  const rise = signed ? -width * slopePercent / 100
    : decimalClues ? -width * Math.tan(angle * Math.PI / 180) : slope
  const x = (i: number) => first + width * i / (graduations - 1)
  const y = (i: number) => 47 + rise * i / (graduations - 1)
  const railStart = signed || decimalClues ? 47 - rise * 7 / width : 47
  const railEnd = signed || decimalClues ? y(graduations - 1) + rise * 7 / width : 47 + slope
  const viewBox = signed ? `0 ${Math.min(railStart, railEnd) - 50} 432 ${70 + Math.abs(railEnd - railStart)}`
    : decimalClues ? `0 ${Math.min(railStart, railEnd) - 36} 432 ${72 + Math.abs(railEnd - railStart)}` : '0 -4 432 77'
  const below = new Set(decimalClues ? [...known, ...blanks].sort((a, b) => a - b).filter((_, i) => i % 2) : [])
  return <div className="picture-number-line-frame"><svg className="picture-number-line" viewBox={viewBox} data-angle={angle} data-slope-percent={slopePercent} role="img"
    aria-label={`Droite graduée : repères ${known.map(label).join(' · ')}`}>
    {form === 'interval' && <g className="picture-number-line-step">
      {decimalClues ? <ellipse cx="18" cy="47" rx="15" ry="12" /> : <circle cx="18" cy="47" r="12" />}
      {show && <text x="18" y="47" className="picture-svg-solution">{fmt(step / decimalScale)}</text>}</g>}
    <line x1={first - 7} y1={railStart} x2={last + 7} y2={railEnd} />
    {Array.from({ length: graduations }, (_, i) => {
      const given = known.includes(i)
      const blankIndex = blanks.indexOf(i)
      const blank = blankIndex >= 0
      const tickX = x(i)
      const tickY = y(i)
      const positionBelow = below.has(i)
      const labelCenterY = tickY + (positionBelow ? 21 : -21)
      let response
      if (blank && form === 'arrow') {
        response = <>
          <rect x={tickX - halfWidth} y={tickY - (signed ? 46 : 38)} width={halfWidth * 2} height={signed ? 26 : 18} rx="3" />
          <path d={`M${tickX} ${tickY - 20}v13m-2 -3 2 3 2-3`} />
        </>
      } else if (blank && decimalClues) {
        response = form === 'bubbles'
          ? <ellipse cx={tickX} cy={labelCenterY} rx="18" ry="11" />
          : <rect x={tickX - 18} y={labelCenterY - 10} width="36" height="20" rx="3" />
      } else if (blank) {
        response = form === 'bubbles'
          ? <circle cx={tickX} cy={tickY - 20} r={graduations <= 15 ? 11 : 10} />
          : <rect x={tickX - 14} y={tickY - 30} width="28" height="17" rx={slope === 0 ? 1 : 7} />
      }
      return <g key={i} data-axis-answer-color={blank ? blankIndex % 5 : undefined}>
        <line x1={tickX} x2={tickX} y1={tickY - (given && !positionBelow ? 8 : 4)}
          y2={tickY + (given && positionBelow ? 8 : 4)} />
        {response}
        {(given || show && blank) && <text x={tickX}
          y={form === 'arrow' ? (signed ? tickY + (blank ? -33 : 13) : tickY - (blank ? 29 : 15)) : labelCenterY}
          className={given ? undefined : 'picture-svg-solution'}>{label(i)}</text>}
      </g>
    })}
  </svg></div>
}

function FrenchCrossword({ activity, show }: { activity: FrenchActivity; show: boolean }) {
  const cells = new Map<string, { x: number; y: number; letter: string }>()
  for (const word of activity.words) Array.from(word.word).forEach((letter, i) => {
    const x = word.x + word.dx * i, y = word.y + word.dy * i
    cells.set(`${x},${y}`, { x, y, letter })
  })
  const maxX = Math.max(...[...cells.values()].map(({ x }) => x))
  const maxY = Math.max(...[...cells.values()].map(({ y }) => y))
  return <div className="picture-crossword" data-crossword-case={activity.caseIndex + 1}>
    <svg viewBox={`0 0 ${(maxX + 2) * 18 + 9} ${(maxY + 2) * 18 + 6}`} aria-label="Grille de mots croisés" role="img">
      {[...cells].map(([key, { x, y, letter }]) => <g key={key}><rect x={25 + x * 18} y={23 + y * 18} width="18" height="18" />
        {show && <text className="picture-svg-solution" x={34 + x * 18} y={32 + y * 18}>{letter}</text>}</g>)}
      {activity.words.map(({ number, x, y, dx }) =>
        <text key={number} className="picture-crossword-clue" x={dx ? 14 + x * 18 : 34 + x * 18}
          y={dx ? 32 + y * 18 : 17 + y * 18}>{number}{dx ? '→' : '↓'}</text>)}
    </svg>
    <ul className="picture-word-bank" aria-label="Mots proposés">{activity.bank.map((number) => <li key={number}>{numberToFrench(number)}</li>)}</ul>
  </div>
}

function Decomposition({ tens, units, reverse, hide = false, show = false }: {
  tens: number; units: number; reverse?: boolean; hide?: boolean; show?: boolean
}) {
  const parts = [{ value: tens, label: 'dizaine' }, { value: units, label: 'unité' }]
  if (reverse) parts.reverse()
  return <>{parts.map(({ value, label }, i) => <span key={label}>{i > 0 && ' et '}
    {hide ? <PictureAnswer value={show ? value : undefined} label={label} /> : <strong>{value}</strong>} {label}{hide || value > 1 ? 's' : ''}</span>)}</>
}

export function CountingActivityView({ activity, show }: { activity: CountingActivity; show: boolean }) {
  if (activity.kind === 'dots') {
    const scene = countingDotPattern(activity.scene, activity.variant)
    const points = scene.points.map(([x, y]) => [scene.mirrored ? 400 - x : x, y] as const)
    return <svg viewBox="0 0 400 202" className="picture-dot-scene" role="img" aria-label={show ? scene.name : 'Points à relier avec un décor'}>
      <path d={scene.decoration} transform={scene.mirrored ? 'translate(400) scale(-1 1)' : undefined}
        fill="none" stroke="#6f7577" strokeWidth="1.5" />
      {show && <polygon points={points.map(([x, y]) => `${x},${y}`).join(' ')} fill="none" stroke="var(--math-answer-color, #235f9e)" strokeWidth="2" />}
      {points.map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r="1.9" />
        <text x={x + (i % 2 === 0 ? 4 : -5)} y={y + (i % 2 === 0 ? -4 : 7)} textAnchor={i % 2 === 0 ? 'start' : 'end'}>{i + (activity.start ?? scene.start)}</text></g>)}
    </svg>
  }
  if (activity.kind === 'line') return <NumberLine activity={activity} show={show} />
  if (activity.kind === 'french') return <FrenchCrossword activity={activity} show={show} />
  if (activity.kind === 'matching') {
    const { left, right } = activity
    function side(entries: typeof left) {
      return <div className="picture-match-column">{entries.map(({ value, display }) => {
        const tens = Math.floor(value / 10), units = value % 10
        return <div key={value} className="picture-match-card">
          {display === 'number' ? value : display === 'words' ? numberToFrench(value) : display === 'parts'
            ? <Decomposition tens={tens} units={units} /> : <span className="picture-base-ten" role="img" aria-label={`${tens} dizaines et ${units} unités`}>
              <BaseTenPieces kind="rod" count={tens} />
              <BaseTenPieces kind="cube" count={units} />
            </span>}
        </div>
      })}</div>
    }
    return <div className="picture-match" style={{ '--matching-pairs': left.length } as CSSProperties}>{side(left)}
      <svg viewBox={`0 0 160 ${left.length * 50}`} preserveAspectRatio="none" aria-hidden="true">
        {left.map(({ value }, i) => {
          const y = 25 + i * 50, target = 25 + right.findIndex((n) => n.value === value) * 50
          return <g key={value}>{show && <line x1="8" y1={y} x2="152" y2={target} stroke="var(--math-answer-color, #2663a0)" strokeWidth="2" />}
            <circle cx="8" cy={y} r="3" /><circle cx="152" cy={target} r="3" /></g>
        })}
      </svg>{side(right)}</div>
  }
  const { value, form, reversed, hideParts, candidates, showExample } = activity
  const tens = Math.floor(value / 10), units = value % 10
  if (activity.writingVariant === 'completer') return <p className="picture-place-aligned" data-writing-variant="completer">
    <strong>{value}</strong>
    <span><PictureAnswer value={show ? tens : undefined} label="Dizaines" /> dizaines</span>
    <span>et</span>
    <span><PictureAnswer value={show ? units : undefined} label="Unités" /> unités</span>
  </p>
  if (activity.writingVariant) return <p className="picture-place-aligned" data-writing-variant={activity.writingVariant}>
    <span><strong>{tens}</strong> dizaine{tens > 1 ? 's' : ''}</span>
    <span>et</span>
    <span><strong>{units}</strong> unité{units > 1 ? 's' : ''}</span>
    {activity.writingVariant === 'entourer'
      ? <span className="picture-place-choices">{candidates.map(number => <ChoiceNumber key={number} value={number} selected={show && number === value} />)}</span>
      : <PictureAnswer numbered value={show ? value : undefined} label="Nombre représenté" />}
  </p>
  const parts = <Decomposition tens={tens} units={units} reverse={reversed} hide={hideParts} show={show} />
  if (form === 'tiles') return <div className="picture-tile-activity">
    {showExample && <div className="picture-tile-example"><TileGrid rows={4} columns={9} />
      <p>Il y a 36 catelles.<br />36, c’est 3 dizaines et 6 unités.</p></div>}
    <p>{hideParts ? <>Pour un carrelage de <strong>{value}</strong> catelles, il faut {parts}.</> :
      <>Le carrelage a {parts}. Il y a <PictureAnswer value={show ? value : undefined} /> catelles.</>}</p>
  </div>
  return <p className="picture-place-entry">{parts}&nbsp;:
    {form === 'write' ? <PictureAnswer value={show ? value : undefined} /> :
      <span className="picture-place-choices">{candidates.map((number) =>
        <ChoiceNumber key={number} value={number} selected={(show || hideParts) && number === value} />)}</span>}
  </p>
}
