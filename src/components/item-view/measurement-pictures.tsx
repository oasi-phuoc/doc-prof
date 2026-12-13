import { renderSheetCopy } from '@/components/sheet-copy'
import { Fragment, type CSSProperties } from 'react'
import { doughVariants, paperFigures, volumeLabels, type MeasurementPicture } from '@/math/measurement-pictures'
import { petanqueAnswers, petanqueBalls, type PetanqueBoard } from '@/math/petanque'
import { beachPortrait, beachRanking, beachSwimmers, type BeachBoard } from '@/math/beach'
import { BEACH_ASSETS, beachShoreAt } from '@/math/beach-landscapes'
import { PictureAnswer, PictureSprite } from './picture-elements'

type Point = readonly [number, number]
const paintShapes: readonly (readonly Point[])[] = [
  [[0,0],[2,0],[2,1],[4,1],[4,3],[2,3],[2,4],[0,4]],
  [[0,0],[4,0],[4,2],[2,2],[2,1],[0,1]],
  [[0,1],[4,1],[4,2],[3,2],[3,4],[1,4],[1,2],[0,2]],
  [[0,0],[4,0],[4,1],[2,1],[2,4],[0,4]],
  [[0,0],[4,0],[4,1],[1,1],[1,3],[0,3]],
  [[0,0],[4,0],[4,2],[2,2],[0,4]],
]
const extraPaint: Record<number, Point[] | undefined> = { 1: [[0,3],[2,3],[2,4],[0,4]] }

function Shape({ value, x = 0, y = 0 }: { value: string; x?: number; y?: number }) {
  const props = { stroke: '#174b60', strokeWidth: 1.3, fill: '#58acc2' }
  return <g transform={`translate(${x} ${y})`} aria-label={value}>
    {value === 'disque' ? <circle r="8" {...props} /> : value === 'carré' ? <rect x="-7" y="-7" width="14" height="14" {...props} /> :
      value === 'triangle' ? <path d="M0-9 9 7H-9Z" {...props} /> :
      value === 'croix' ? <path d="M-3-9H3V-3H9V3H3V9H-3V3H-9V-3H-3Z" {...props} /> :
      value === 'étoile' ? <path d="M0-10 3-3 10-3 5 2 7 9 0 5-7 9-5 2-10-3-3-3Z" {...props} /> :
      value === 'losange' ? <path d="M0-10 8 0 0 10-8 0Z" {...props} /> :
      <path d="M0 8Q-15-4-6-8Q-2-9 0-4Q2-9 6-8Q15-4 0 8Z" {...props} />}
  </g>
}

export function PictureBalance({ object, difference, right }: { object: string; difference: number; right?: string }) {
  const dy = Math.sign(difference) * 10
  const tilt = dy === 0 ? 'Les deux plateaux sont à la même hauteur.' : `Le plateau ${dy > 0 ? 'de gauche' : 'de droite'} descend.`
  const description = right ? `À gauche, ${object}. À droite, ${right}. ${tilt}`
    : `${object} : ${dy > 0 ? 'son plateau descend' : dy < 0 ? 'son plateau monte' : 'les plateaux sont à la même hauteur'}`
  return <svg className="picture-scale" viewBox="0 0 106 76" role="img"
    aria-label={description}>
    <path d="M53 14v53m-15 2h30" fill="none" stroke="#8e5d18" strokeWidth="3" />
    <path d={`M14 ${25 + dy}Q27 ${33 + dy} 53 21Q79 ${33 - dy} 92 ${25 - dy}`} fill="none" stroke="#ac791f" strokeWidth="2" />
    <path d={`M14 ${25 + dy}l-12 26h24zm78 ${-2 * dy}l-12 26h24z`} fill="none" stroke="#7a5928" />
    <path d={`M2 ${51 + dy}h24q-12 12-24 0 M80 ${51 - dy}h24q-12 12-24 0`} fill="#e6ad42" stroke="#8e5d18" />
    <Shape value={object} x={14} y={43 + dy} />
    {right ? <Shape value={right} x={92} y={43 - dy} /> : <circle cx="92" cy={43 - dy} r="8" fill="#5faf32" stroke="#286026" />}
  </svg>
}

function rankedLine(values: string[], show: boolean) {
  return <div className="picture-slots">{values.map((value) => <PictureAnswer key={value} value={show ? value : undefined} />)}</div>
}

function ShapeAnswerTable({ choices, show, order, answer, hideNames }: {
  choices: readonly string[]; show: boolean; order?: readonly string[]; answer?: string; hideNames?: boolean
}) {
  return <table className="picture-dough-options" aria-label={order ? 'Rang de chaque forme' : 'Formes à cocher'}>
    <thead><tr>{choices.map(shape => <th scope="col" key={shape} aria-label={hideNames ? shape : undefined}>
      <svg viewBox="-12 -12 24 24" aria-hidden="true"><Shape value={shape} /></svg>
      {!hideNames && <span>{shape}</span>}
    </th>)}</tr></thead>
    <tbody><tr>{choices.map(shape => <td key={shape}>
      {order ? <span className="picture-dough-rank">{show ? order.indexOf(shape) + 1 : null}</span>
        : <span className="picture-dough-box" aria-hidden data-worksheet-checked={show && shape === answer || undefined} />}
    </td>)}</tr></tbody>
  </table>
}

const ballImage = '/lib/images/maths/collections/problemes-illustres/balle.webp'

function PetanqueView({ board, show }: { board: PetanqueBoard; show: boolean }) {
  const [closest, farthest] = petanqueAnswers(board)
  const { x: offsetX, y: offsetY } = board.targetOffset
  const position = (x: number, y: number) => ({
    left: `calc(50% + ${offsetX}px + (${x - 50}) * var(--petanque-unit))`,
    top: `calc(50% + ${offsetY}px + (${y - 50}) * var(--petanque-unit))`,
  })
  const areaStyle = { '--petanque-clear-x': `${2 * Math.abs(offsetX) + 44}px`,
    '--petanque-clear-y': `${2 * Math.abs(offsetY) + 66}px` } as CSSProperties
  return <div className="picture-petanque">
    <div className="picture-petanque-field" role="group" aria-label="Terrain de pétanque">
      <div className="picture-petanque-area" style={areaStyle}>
        <span className="picture-petanque-target" role="img" aria-label="Point rouge" style={position(50, 50)} />
        {petanqueBalls(board).map(({ x, y, label, hue }) => <div key={label} className="picture-petanque-ball" style={position(x, y)}>
          <img src={ballImage} alt="" style={{ filter: `hue-rotate(${hue}deg)` }} />
          <span>{label}</span>
        </div>)}
      </div>
    </div>
    <div className="picture-petanque-answers">
      <span>{renderSheetCopy("Quelle boule est la plus proche ?", true)}</span><PictureAnswer value={show ? closest : undefined} label="Boule la plus proche" />
      <span>{renderSheetCopy("Quelle boule est la plus éloignée ?", true)}</span><PictureAnswer value={show ? farthest : undefined} label="Boule la plus éloignée" />
    </div>
  </div>
}

function BeachView({ board, show }: { board: BeachBoard; show: boolean }) {
  const { descending, shoreRight } = board
  const shoreSide = shoreRight ? 'right' : 'left'
  const swimmers = beachSwimmers(board)
  const fieldStyle = { '--beach-lane-clearance': `${80 / (swimmers.length - 1) - 2}cqh` } as CSSProperties
  return <div className="picture-beach">
    <div className="picture-beach-field" data-shore={shoreSide} style={fieldStyle} role="group" aria-label="Plage vue de haut avec les personnes et leurs segments de mesure">
      <img className="picture-beach-landscape" src={`${BEACH_ASSETS}plage-${board.beach}.webp`} alt="" />
      {swimmers.map(({ label, distance, picture, y }) => {
        const shore = beachShoreAt(board.beach, y)
        return <div key={label} className="picture-beach-lane" style={{ top: `${y}%` }}>
          <span className="picture-beach-segment" style={{ [shoreSide]: `${shore}%`, width: `${distance}%` }} />
          <span className="picture-beach-swimmer" style={{ [shoreSide]: `${shore + distance}%` }}>
            <img src={BEACH_ASSETS + beachPortrait(picture).file} alt="" />
            <b>{label}</b>
          </span>
        </div>
      })}
    </div>
    <div className="picture-beach-ranking">
      <p><strong>Classez</strong> les personnes {descending ? 'de la plus éloignée à la plus proche' : 'de la plus proche à la plus éloignée'} du rivage.</p>
      <table className="picture-beach-rank">
        <thead><tr><th scope="col">{descending ? 'La plus éloignée' : 'La plus proche'}</th>
          <th scope="col">{descending ? 'La plus proche' : 'La plus éloignée'}</th></tr></thead>
        <tbody><tr><td colSpan={2}><div className="picture-beach-boxes">
          {beachRanking(board).map((label, i) => <Fragment key={label}>
            {i > 0 && <b>{descending ? '>' : '<'}</b>}
            <PictureAnswer value={show ? label : undefined} label={`Place ${i + 1}`} />
          </Fragment>)}
        </div></td></tr></tbody>
      </table>
    </div>
  </div>
}

export function MeasurementPictureView({ activity, show, answer }: { activity: MeasurementPicture; show: boolean; answer: string }) {
  if (activity.kind === 'petanque') return 'targetOffset' in activity ? <PetanqueView board={activity} show={show} /> : null
  if (activity.kind === 'beach') return 'swimmers' in activity ? <BeachView board={activity} show={show} /> : null
  if (activity.kind === 'liquid') return <div className="picture-measure">
    <div className="picture-vessels">{activity.heights.map((height, i) => <figure key={i} className={show && activity.order.at(-1) === volumeLabels[i] ? 'is-solution' : ''}>
      <svg viewBox="0 0 44 76" role="img" aria-label={`Récipient ${volumeLabels[i]}`}>
        <ellipse cx="22" cy="64" rx="17" ry="4" fill="#d8e5e8" stroke="#363a42" />
        <path d="M15 8v51q7 4 14 0V8z" fill="white" stroke="#363a42" />
        <path d={`M16 ${59 - height / 2}h12V59q-6 3-12 0Z`} fill="#64b6cf" />
        <ellipse cx="22" cy="8" rx="7" ry="2.4" fill="#e6f7ff" stroke="#363a42" />
      </svg><figcaption>{volumeLabels[i]}</figcaption>
    </figure>)}</div>
    {rankedLine(activity.order, show)}
  </div>
  if (activity.kind === 'paper') return <div className="picture-measure">
    <div className="picture-green-shapes">
      {(activity.pair ?? [0, 1]).map((figure, i) =>
        <figure key={i}><svg viewBox="-.05 -.05 3.1 3.1" role="img" aria-label={`Forme ${i === 0 ? 'A' : 'B'}`}>
          <polygon points={paperFigures[figure]?.map(([x, y]) => `${x},${y}`).join(' ')} transform={i === 1 && activity.mirror ? 'translate(3) scale(-1 1)' : undefined} fill="#4a9f20" />
          {show && [1,2].map((x) => <path key={x} d={`M${x} 0v3 M0 ${x}h3`} stroke="var(--math-answer-color, #314b24)" strokeWidth=".025" strokeDasharray=".05 .04" />)}
        </svg><figcaption>{i === 0 ? 'A' : 'B'}</figcaption></figure>)}
    </div>
    <p>{show ? answer : 'Ma réponse et mon explication'}</p>
    {!show && <div className="picture-writing-lines"><PictureAnswer /><PictureAnswer /></div>}
  </div>
  if (activity.kind === 'dough' && activity.question) {
    const { variant, comparisons, choices, order } = activity.question
    const choice = variant === 'lourde' || variant === 'legere'
    return <section className="picture-dough picture-dough-question">
      <div className="picture-scale-row">{comparisons.map(({ left, right, heavier }) =>
        <PictureBalance key={left + right} object={left} right={right} difference={heavier === left ? 1 : -1} />)}</div>
      {choice ? <p className="picture-dough-prompt">La forme la plus {variant === 'lourde' ? 'lourde' : 'légère'} est…</p>
        : <p className="picture-dough-prompt"><strong>Classez</strong> les formes {doughVariants[variant].toLowerCase()}.</p>}
      <ShapeAnswerTable choices={choices} order={choice ? undefined : order} answer={answer} show={show} hideNames />
    </section>
  }
  if (activity.kind === 'dough') return <div className="picture-dough">{activity.groups.map((group, i) => <section className="picture-dough-question" key={i}>
    <div className="picture-scale-row">{group.map(({ shape, weight }) => <PictureBalance key={shape} object={shape} difference={weight - 5} />)}</div>
    <p className="picture-dough-prompt">La forme la plus lourde est <PictureAnswer value={show ? [...group].sort((a, b) => b.weight - a.weight)[0]?.shape : undefined} />.</p>
  </section>)}</div>
  if (activity.kind === 'paint') return <div className="picture-paint-grid">{activity.pictures.map((picture, i) =>
    <figure key={i} className={show && i + 1 === activity.answer ? 'is-solution' : ''}>
      <svg viewBox="-.06 -.06 4.12 4.12" role="img" aria-label={`Tableau ${i + 1}`}>
        <rect width="4" height="4" fill="white" stroke="#323038" strokeWidth=".04" />
        {[paintShapes[picture]!, extraPaint[picture]].filter((shape) => shape !== undefined).map((shape, offset) =>
          <polygon key={offset} points={shape.map(([x,y]) => `${x},${y}`).join(' ')} fill="#d72f2b" stroke="#5c2825" strokeWidth=".025" />)}
        {show && <path d="M2 0v4 M0 2h4" stroke="var(--math-answer-color, #34343c)" strokeWidth=".025" strokeDasharray=".08 .06" />}
      </svg><figcaption>Tableau {i + 1}</figcaption>
    </figure>)}</div>
  if (activity.kind === 'seesaw') return <div className="picture-measure">
    <div className="picture-seesaws">{activity.pairs.map(({ left, right, heavier }) => {
      const high = heavier === left ? 'right' : 'left'
      return <figure key={left + right} className={`is-high-${high}`}>
        <span><PictureSprite file="filles" index={activity.names.indexOf(left)} />{left}</span>
        <svg viewBox="0 0 100 34" aria-hidden="true"><path d="M50 13 40 33H60z" fill="#9d7257" />
          <line x1="6" y1={high === 'left' ? 7 : 27} x2="94" y2={high === 'left' ? 27 : 7} stroke="#bb7630" strokeWidth="4" strokeLinecap="round" /></svg>
        <span><PictureSprite file="garcons" index={activity.names.indexOf(right)} />{right}</span>
      </figure>
    })}</div>
    <p>Qui a gagné&nbsp;? <PictureAnswer value={show ? answer : undefined} /></p>
  </div>
  return <div className="picture-measure">
    <table className="picture-weight-clues" aria-label="Comparaisons de masses"><tbody>
      {Array.from({ length: Math.ceil(activity.comparisons.length / 2) }, (_, row) => <tr key={row}>
        {activity.comparisons.slice(row * 2, row * 2 + 2).map(({ left, right, heavier }) => <td key={left + right}>
          <div>
            <svg viewBox="0 0 22 22" role="img" aria-label={left}><Shape value={left} x={11} y={11} /></svg>
            <span>est plus {heavier ? 'lourd' : 'léger'} que</span>
            <svg viewBox="0 0 22 22" role="img" aria-label={right}><Shape value={right} x={11} y={11} /></svg>
          </div>
        </td>)}
      </tr>)}
    </tbody></table>
    <p><strong>Classez</strong> les formes {activity.ascending ? 'de la plus légère à la plus lourde' : 'de la plus lourde à la plus légère'}.</p>
    <ul className="picture-weight-ranking" aria-label="Classement des formes">
      {(activity.choices ?? activity.order.toSorted((a, b) => a.localeCompare(b, 'fr'))).map(shape =>
        <li key={shape}>
          <svg viewBox="-12 -12 24 24" role="img" aria-label={shape}><Shape value={shape} /></svg>
          <span className="picture-weight-rank" aria-label={`Rang du ${shape}`}>{show ? activity.order.indexOf(shape) + 1 : null}</span>
        </li>)}
    </ul>
  </div>
}
