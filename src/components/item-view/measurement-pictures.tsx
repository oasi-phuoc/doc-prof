import { doughVariants, paperFigures, volumeLabels, type MeasurementPicture } from '@/math/measurement-pictures'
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

function Scale({ object, difference, right }: { object: string; difference: number; right?: string }) {
  const dy = Math.sign(difference) * 10
  const description = right ? `À gauche, ${object}. À droite, ${right}. Le plateau ${dy > 0 ? 'de gauche' : 'de droite'} descend.`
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

function ShapeAnswerTable({ choices, show, order, answer }: {
  choices: readonly string[]; show: boolean; order?: readonly string[]; answer?: string
}) {
  return <table className="picture-dough-options" aria-label={order ? 'Rang de chaque forme' : 'Formes à cocher'}>
    <thead><tr>{choices.map(shape => <th scope="col" key={shape}>
      <svg viewBox="-12 -12 24 24" aria-hidden="true"><Shape value={shape} /></svg>
      <span>{shape}</span>
    </th>)}</tr></thead>
    <tbody><tr>{choices.map(shape => <td key={shape}>
      {order ? <span className="picture-dough-rank">{show ? order.indexOf(shape) + 1 : null}</span>
        : <span className="picture-dough-box" aria-hidden data-worksheet-checked={show && shape === answer || undefined} />}
    </td>)}</tr></tbody>
  </table>
}

export function MeasurementPictureView({ activity, show, answer }: { activity: MeasurementPicture; show: boolean; answer: string }) {
  if (activity.kind === 'petanque') return <div className="picture-measure">
    <svg className="picture-petanque" viewBox="0 0 96 90" role="img" aria-label="Quatre boules reliées au cochonnet par des segments">
      {activity.balls.map(({ color, name, x, y, distance }) => <g key={name}>
        <line x1={x} y1={y} x2="82" y2="17" stroke={color} strokeWidth=".55" />
        <circle cx={x} cy={y} r="3.5" fill={color} stroke="#292933" strokeWidth=".35" />
        <path d={`M${x - 3} ${y - 1}q4 -1 5 3`} stroke="white" strokeWidth=".45" fill="none" />
        <text x={x + 3} y={y + 6} fontSize="3.4">{name}{show && ` · ${distance} mm`}</text>
      </g>)}<circle cx="82" cy="17" r="1.9" fill="#cf393c" />
    </svg>
    <p>La boule gagnante est <PictureAnswer value={show ? answer : undefined} />.</p>
  </div>
  if (activity.kind === 'beach') return <div className="picture-measure">
    <svg className="picture-beach" viewBox="0 0 105 89" role="img" aria-label="Cinq segments entre les enfants A à E et le rivage">
      <path d="M0 0h105v89H0Z" fill="#fff0c6" />
      <path d="M0 0h82Q78 4 74 10T69 26Q67 34 70 42T77 58Q78 65 72 74T66 89H0Z" fill="#d8f2f9" />
      {activity.children.map(({ label, distance, shore }, i) => {
        const y = 10 + i * 16, left = shore - distance
        return <g key={label}>
          <path d={`M${left - 10} ${y + 3}q4 2 8 0m-8 2q4 2 8 0`} stroke="#6eafc5" fill="none" strokeWidth=".5" />
          <ellipse cx={left - 6} cy={y + 1} rx="3.6" ry="1.8" fill={['#d98024','#316c90','#2c9267','#ae5276','#685196'][i]} />
          <circle cx={left - 6} cy={y - 1.4} r="1.4" fill={['#bc785c','#724a40','#dfa983','#edc099','#914f38'][i]} />
          <text x={left - 9} y={y - 4} fontSize="3.5">{label}</text>
          <line x1={left} y1={y} x2={shore} y2={y} stroke="#262631" strokeWidth=".35" />
          <circle cx={left} cy={y} r=".75" /><circle cx={shore} cy={y} r=".75" />
          {show && <text x={(left + shore) / 2} y={y - 2} fontSize="3.2" textAnchor="middle">{distance} mm</text>}
        </g>
      })}
    </svg>
    {rankedLine(activity.order, show)}
  </div>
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
        <Scale key={left + right} object={left} right={right} difference={heavier === left ? 1 : -1} />)}</div>
      {choice ? <p>La forme la plus {variant === 'lourde' ? 'lourde' : 'légère'} est…</p>
        : <p>Classe les formes {doughVariants[variant].toLowerCase()}. Écris le rang sous chaque forme.</p>}
      <ShapeAnswerTable choices={choices} order={choice ? undefined : order} answer={answer} show={show} />
    </section>
  }
  if (activity.kind === 'dough') return <div className="picture-dough">{activity.groups.map((group, i) => <section className="picture-dough-question" key={i}>
    <div className="picture-scale-row">{group.map(({ shape, weight }) => <Scale key={shape} object={shape} difference={weight - 5} />)}</div>
    <p>La forme la plus lourde est <PictureAnswer value={show ? [...group].sort((a, b) => b.weight - a.weight)[0]?.shape : undefined} />.</p>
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
    <ShapeAnswerTable choices={activity.choices ?? activity.order.toSorted((a, b) => a.localeCompare(b, 'fr'))}
      order={activity.order} show={show} />
  </div>
}
