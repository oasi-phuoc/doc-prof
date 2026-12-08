import type { CSSProperties } from 'react'
import { beeColorTargets, type PictureMathActivity } from '@/math/arithmetic-pictures'
import { PictureAnswer, PictureSprite, TileGrid } from './picture-elements'

const beeColors = ['#b8e8b1', '#ffe78d', '#aad8ef']
type Maze = Extract<PictureMathActivity, { cells: unknown }>
type Multiplication = Extract<PictureMathActivity, { kind: 'multiply' }>

function BeeMaze({ activity, show }: { activity: Maze; show: boolean }) {
  const { width, height, cells, route } = activity
  const pos = (index: number) => {
    const row = Math.floor(index / width)
    return [22 + (index % width + (row % 2) * .5) * 31.17, 19 + row * 27] as const
  }
  const solution = new Set(route)
  const max = activity.beeTargetMax ?? 10
  const targets = beeColorTargets(max)
  return <div className="picture-bee" style={{ '--bee-columns': width } as CSSProperties}>
    <div className="picture-maze-icon"><PictureSprite file="animaux-calcul" index={0} rows={2} /><span>Abeille</span></div>
    <svg className="picture-honeycomb" viewBox={`0 0 ${width * 31.17 + 27.15} ${height * 27 + 12}`}
      data-large-numbers={max > 100 || undefined} role="img" aria-label="Cases hexagonales avec des additions">
      {cells.map(({ text, color }, i) => {
        const [x, y] = pos(i)
        return <g key={i} transform={`translate(${x} ${y})`}>
          <polygon points="0,-18 15.59,-9 15.59,9 0,18 -15.59,9 -15.59,-9" stroke="#67583a"
            strokeWidth=".55" fill={show && color != null ? beeColors[targets.indexOf(color)] ?? '#fff' : '#fff'} />
          <text className={show && solution.has(i) ? 'picture-svg-solution' : ''}>{text}</text>
        </g>
      })}
    </svg>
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

export function ArithmeticPictureView({ activity, show, answer }: { activity: PictureMathActivity; show: boolean; answer: string }) {
  if (activity.kind === 'bee') return <BeeMaze activity={activity} show={show} />
  if (activity.kind === 'maze' || activity.kind === 'paths') return <SquareMaze activity={activity} show={show} />
  if (activity.kind === 'pyramid') {
    let offset = activity.rows.flat().length
    return <div className="picture-pyramid">
      {activity.example && <p><strong>Exemple</strong></p>}
      {[...activity.rows].reverse().map((row) => {
        offset -= row.length
        return <div className="picture-slots" key={row.length}>{row.map((number, i) => {
          const given = activity.example || activity.given.includes(offset + i)
          return <PictureAnswer key={i} className={given ? 'is-given' : ''} value={given || show ? number : undefined} />
        })}</div>
      })}
    </div>
  }
  if (activity.kind === 'thirty' || activity.kind === 'twenty') return <div className={`picture-complement is-${activity.kind}`}>
    {activity.values.map((number, i) => <PictureAnswer key={i} className={i !== activity.hidden ? 'is-given' : ''}
      value={i !== activity.hidden || show ? number : undefined} />)}
  </div>
  if (activity.kind === 'decompose') return <div className="picture-decompose">
    {activity.example && <p className="picture-example"><strong>{activity.example}</strong></p>}
    <p>{activity.formula.map((part, i) => activity.missing.includes(i)
      ? <PictureAnswer key={i} value={show ? part : undefined} /> : <span key={i}>{part}</span>)}</p>
  </div>
  if (activity.kind === 'keys') return <div className="picture-key-match">
    <div>{activity.keys.map(({ text, result }, i) => <div className="picture-key" key={i}>
      <PictureSprite file="accessoires" index={1} rows={2} /><span>{text}</span>
      <span className="picture-link-dot" title={show && !activity.doors.includes(result) ? 'Aucune porte' : undefined} />
    </div>)}</div>
    <svg viewBox="0 0 120 110" preserveAspectRatio="none" aria-hidden="true">
      {show && activity.keys.map(({ result }, i) => {
        const target = activity.doors.indexOf(result)
        return target < 0 ? null : <line key={i} x1="2" y1={(i + .5) * 110 / activity.keys.length}
          x2="118" y2={(target + .5) * 110 / activity.doors.length} stroke="#23629a" strokeWidth="1.3" />
      })}
    </svg>
    <div>{activity.doors.map((number) => <div className="picture-door" key={number}><span className="picture-link-dot" />
      <PictureSprite file="accessoires" index={2} rows={2} /><strong>{number}</strong></div>)}</div>
  </div>
  if (activity.kind === 'birds') return <div className="picture-feeders">
    <div className="picture-bird-bags">{activity.bags.map((number) => <span key={number}>
      <PictureSprite file="accessoires" index={0} rows={2} /><strong>{number}</strong><i className="picture-link-dot" />
    </span>)}</div>
    <div className="picture-feeder-cards">{activity.birds.map(({ name, given, bags, total }, i) => <section key={name}>
      <i className="picture-link-dot" /><PictureSprite file="accessoires" index={3} rows={2} className={`picture-bird-${i}`} />
      <strong>{name} · {total} graines</strong>
      <p>{given.length ? `A déjà ${given.join(' + ')}` : 'Aucun sac au départ'}</p>
      {show && <p className="picture-svg-solution">Une solution&nbsp;: {bags.join(' + ')}</p>}
    </section>)}</div>
  </div>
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
