import { renderActivityPrompt, renderSheetCopy, renderWorksheetNumerals } from '@/components/sheet-copy'
import type { CSSProperties } from 'react'
import type { MathItem } from '@/math/types'
import { butterflyFlowerProducts, closestResultGroups, ORGANISED_CALCULATION_EXTRA_GAP, type MentalPractice } from '@/math/mental-practice'
import { ProblemResponseFields } from './problems'
import { PictureCalculationLines } from './picture-elements'
import './mental-practice.css'

const directory = '/lib/images/maths/parcours/'
const markers = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J']
const colors = ['#f3ab9c', '#ecc557', '#8cd8e8', '#a7d275', '#cdbfe8', '#f4ba78', '#b1cebf', '#abc5ec', '#e9b4d3', '#bca3e2']
function markerStyle(index: number) {
  return { '--marker-color': colors[index] } as CSSProperties
}

function Illustration({ name, alt = '' }: { name: string; alt?: string }) {
  return <img src={`${directory}${name}.webp`} alt={alt} draggable={false} />
}

export function MentalTable({ items, offset, show, evaluation, organisedCalculation }: {
  items: MathItem[]; offset: number; show: boolean; evaluation: boolean; organisedCalculation?: boolean
}) {
  const first = items[0]?.mentalPractice
  if (first?.kind === 'closest') {
    return <div className={`mental-closest${organisedCalculation ? ' is-unnumbered' : ''}`}
      style={organisedCalculation ? { rowGap: `calc(max(3mm, var(--question-gap, 3mm)) + ${ORGANISED_CALCULATION_EXTRA_GAP}px + var(--worksheet-question-padding, 0px))` } : undefined}>
      {[...closestResultGroups(items)].map(([group, entries]) => {
      const choices = entries.flatMap(({ mentalPractice }) => mentalPractice?.kind === 'closest' ? [mentalPractice] : [])
      const distractors = choices[0]?.distractors ?? [choices[0]!.distractor]
      const results = [...new Set([...choices.map(({ target }) => target), ...distractors])].sort((a, b) => a - b)
      return <section className="mental-closest-question" key={group}>
        {!organisedCalculation && <b className="item-number">{group + 1}.</b>}
        <div className="mental-color-key">
          {choices.map(({ calculation }, index) => <div className="mental-key-chip" key={index} style={markerStyle(index)}>
            <b>{markers[index]}</b><span>{calculation}</span>
          </div>)}
        </div>
        <div className="mental-choice-row">
          {results.map(result => {
            const index = show ? choices.findIndex(({ target }) => target === result) : -1
            return <div className={`mental-result${index < 0 ? '' : ' is-selected'}`} key={result}>
              {result}{index >= 0 && <b> · {markers[index]}</b>}
            </div>
          })}
        </div>
      </section>
    })}</div>
  }
  if (first?.kind !== 'truth') return items[0]?.prompt ? <p>{renderActivityPrompt(items[0].prompt)}</p> : null
  const groups = items.flatMap(({ mentalPractice }) => mentalPractice?.kind === 'truth' ? [mentalPractice] : [])
  const example = {
    kind: 'truth' as const, calculation: '48 + 31', result: 79,
    statements: [{ text: 'est plus petit que 100.', correct: true }, { text: 'est égal à 81.', correct: false }],
  }
  return <table className="mental-truth-table" aria-label="Vrai ou faux">
    <thead><tr><th scope="col">Calcul</th><th scope="col">Le résultat…</th><th scope="col">Vrai</th><th scope="col">Faux</th></tr></thead>
    {(!offset && !evaluation ? [example, ...groups] : groups).map(({ calculation, statements }, index) => {
      const demo = !offset && !evaluation && index === 0
      return <tbody key={calculation} data-edit-question={demo ? undefined : offset + index - (!offset && !evaluation ? 1 : 0)} className={demo ? 'is-example' : ''}>
        {statements.map(({ text, correct }, row) => <tr key={text}>
          {!row && <th scope="rowgroup" rowSpan={statements.length}>
            <b>{demo ? 'Ex.' : `${offset + index + (offset || evaluation ? 1 : 0)}.`}</b> {calculation}
          </th>}
          <td>{text}</td>
          {[true, false].map(value => <td className="mental-true-choice" key={String(value)}>
            {(show || demo) && value === correct && <span className="mental-true-filled" role="img" aria-label="Bonne réponse" data-worksheet-checked />}
          </td>)}
        </tr>)}
      </tbody>
    })}
  </table>
}

function SquirrelExampleTree({ value }: { value: number }) {
  return <span className="mental-example-tree"><Illustration name="arbre" /><b>{value}</b></span>
}

function TrailView({ activity, show }: { activity: Extract<MentalPractice, { trail: unknown }>; show: boolean }) {
  const { width, cells, path } = activity.trail
  const height = cells.length / width
  const squirrel = activity.kind === 'squirrel'
  const order = new Map(path.map((index, step) => [index, step + 1]))
  return <div className={`mental-trail is-${activity.kind}`}>
    <div className="mental-trail-guide">
      <Illustration name={squirrel ? 'ecureuil' : 'grenouille'} alt={squirrel ? 'Un écureuil sur une branche' : 'Une grenouille au bord de l’eau'} />
      {squirrel ? <div className="mental-squirrel-example" aria-label="Exemples avec des arbres">
          <div><span aria-hidden="true">→</span><SquirrelExampleTree value={2} /> + <SquirrelExampleTree value={3} /> = <SquirrelExampleTree value={5} /></div>
          <div><span aria-hidden="true">→</span><SquirrelExampleTree value={5} /> + <SquirrelExampleTree value={4} /> = <SquirrelExampleTree value={9} /></div>
      </div> : <p>Pars en bas. Rejoins l’autre rive en haut.</p>}
    </div>
    <div className="mental-trail-grid" style={{ '--trail-columns': width, '--trail-rows': height } as CSSProperties}>
      {cells.map((value, index) => {
        const step = show ? order.get(index) : undefined
        const start = index === path[0]
        const end = index === path.at(-1)
        const previous = step && step > 1 ? path[step - 2] : undefined
        const direction = previous == null ? '' : previous === index + 1 ? 'right' : previous === index - 1 ? 'left' : previous > index ? 'down' : 'up'
        return <span className={`mental-trail-cell${squirrel && (start || end) ? ' is-endpoint' : ''}${step ? ' is-route' : ''}`}
          data-tree={squirrel ? start ? 'orange' : end ? 'blue' : undefined : undefined}
          key={index} aria-label={squirrel && start ? `Arbre orange ${value}` : squirrel && end ? `Arbre bleu ${value}` : undefined}>
          {direction && <i className={`mental-route-link is-${direction}`} aria-hidden="true" />}
          <Illustration name={squirrel ? 'arbre' : 'nenuphar'} />
          <span className="mental-trail-number">{value}</span>
          {step && <b className="mental-route-step">{step}</b>}
        </span>
      })}
    </div>
  </div>
}

function MovingView({ activity, show }: { activity: Extract<MentalPractice, { kind: 'move' }>; show: boolean }) {
  const lowerBound = Math.ceil(activity.total / activity.limit)
  const answer = 'Il faut au minimum ' + activity.trips.length + ' trajets.'
  const calcAnswer = [
    'Les caisses pèsent ' + activity.total + ' kg au total. Il faut au moins ' + lowerBound + ' trajets.',
    ...(activity.trips.length > lowerBound ? ['La limite empêche une répartition en ' + lowerBound + ' trajets.'] : []),
    ...activity.trips.map(trip => trip.map(index => markers[index]).join(' + ') + ' · ' +
      trip.map(index => activity.weights[index]).join(' + ') + ' = ' + trip.reduce((sum, index) => sum + activity.weights[index]!, 0) + ' kg'),
  ].join('\n')
  return <div className="problem-block complex-problem" data-math-problem>
    <div className="mental-move-intro">
      <Illustration name="voiture" alt="Une voiture au coffre ouvert" />
      <p>Inès et Sami doivent transporter ces {renderWorksheetNumerals(String(activity.weights.length))} caisses.<br />La voiture peut porter au maximum <b>{activity.limit} kg</b> par trajet.</p>
    </div>
    <div className="mental-crates">
      {activity.weights.map((weight, index) => <figure className="mental-crate" key={index}>
        <Illustration name="caisse" /><figcaption><strong>{markers[index]}</strong> · {renderWorksheetNumerals(String(weight))} kg</figcaption>
      </figure>)}
    </div>
    <p className="problem-prompt"><strong className="problem-question">{renderSheetCopy("Combien de trajets faut-il au minimum ? Montrez la répartition des caisses.", true)}</strong></p>
    <ProblemResponseFields item={{ answer, calcAnswer }} show={show} />
  </div>
}

function MarbleView({ activity, show }: { activity: Extract<MentalPractice, { kind: 'marbles' }>; show: boolean }) {
  return <div className="mental-marbles">
    {activity.colors.map(({ name, groups, size, pattern }) => <div key={name} className={`mental-marble-row is-${name}`}>
      <div className="mental-marble-groups">
        {Array.from({length: groups}, (_, index) => <span key={index} className={`mental-marble-group is-pattern-${pattern}`}>
          {Array.from({length: size}, (_, bead) => <i key={bead} />)}
        </span>)}
      </div>
      <div className="mental-marble-answer"><b>{name[0]!.toUpperCase() + name.slice(1)}</b>
        <PictureCalculationLines calculation={show ? `${groups} × ${size}` : undefined} result={show ? groups * size : undefined} />
      </div>
    </div>)}
  </div>
}

function ProductMatchView({ activity, show }: { activity: Extract<MentalPractice, { kind: 'match' }>; show: boolean }) {
  const { left, right, targets } = activity.productMatch
  const product = ({ left: a, right: b, total }: typeof left[number]) => {
    const index = show ? targets.indexOf(total) : -1
    return <span key={`${a}-${b}`}>{a} × {b}
      {show && <b className="mental-correction">{index < 0 ? ' · Sans réponse' : ` → ${markers[index]}`}</b>}<i />
    </span>
  }
  return <div className="mental-match">
    <div className="mental-match-left">{left.map(product)}</div>
    <div className="mental-match-targets">{targets.map((target, index) =>
      <span key={target}><i /><b>{show && markers[index] + ' · '}{target}</b><i /></span>)}</div>
    <div className="mental-match-right">{right.map(product)}</div>
  </div>
}

function FlowerView({ activity, show }: { activity: Extract<MentalPractice, { kind: 'flowers' }>; show: boolean }) {
  const { products, flowers } = activity.productColors
  return <div className="mental-flowers">
    <div className="mental-color-key">{products.map(({ left, right, total }, index) =>
      <span className="mental-key-chip" key={total} style={markerStyle(index)}><b>{markers[index]}</b> {left} × {right}</span>)}</div>
    <div className="mental-flower-grid">{flowers.map(total => {
      const index = show ? products.findIndex(product => product.total === total) : -1
      return <span key={total} className="mental-flower" style={markerStyle(index)}>
        <b>{total}{index >= 0 && <small> {markers[index]}</small>}</b>
      </span>
    })}</div>
  </div>
}

const butterflyWings = [
  'M49 29C38 9 9 5 8 21c-1 12 9 15 18 18-12 4-11 21 3 22 11 1 18-8 21-20',
  'M49 30C38 17 19 8 6 13l7 14 14 8c-13 6-11 19 0 21l-3 8 12-7c7-4 12-9 14-16',
  'M49 31C42 12 33 9 23 12 9 5 4 22 13 29c3 6 10 6 15 9-10 3-12 14-4 19 11 8 23-2 26-16',
  'M49 31C37 11 16 4 8 13c-8 9 4 19 19 23l-11 10 5 8 5-3c-1 9 11 12 17 4l7-14',
]
const flowerOutline = Array.from({ length: 25 }, (_, index) => {
  const petals = 5 + index % 5
  const profile = Math.floor(index / 5)
  const radius = profile % 2 ? 31 : 34
  const valley = [20, 22, 23, 25, 27][profile]!
  const step = Math.PI * 2 / petals
  const point = (angle: number, distance: number) =>
    `${(40 + Math.cos(angle) * distance).toFixed(2)},${(40 + Math.sin(angle) * distance).toFixed(2)}`
  const start = -Math.PI / 2
  return `M${point(start, valley)}` + Array.from({ length: petals }, (_, i) => {
    const angle = start + i * step
    return `C${point(angle + step * .07, radius + 10)} ${point(angle + step * .93, radius + 10)} ${point(angle + step, valley)}`
  }).join('') + 'Z'
})

function ButterflyBoard({ activity, show }: { activity: Extract<MentalPractice, { kind: 'butterflies' }>; show: boolean }) {
  const butterfly = (value: number, index: number) => <div className="butterfly-target" style={markerStyle(index)} key={value}>
    <svg viewBox="0 0 100 70" aria-hidden="true">
      <path d={butterflyWings[index]} />
      <path d={butterflyWings[index]} transform="translate(100 0) scale(-1 1)" />
      <path className="butterfly-antennae" d="M50 28c-1-10-7-15-11-16m11 16c1-10 7-15 11-16" />
    </svg>
    <b>{value}</b>
  </div>
  const columns = Math.min(8, Math.ceil(Math.sqrt(activity.flowers.length * 1.4)))
  return <div className="butterfly-board">
    <div className="butterfly-corners">{activity.targets.slice(0, 2).map(butterfly)}</div>
    <div className="butterfly-flowers" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
      {butterflyFlowerProducts(activity.flowers).map(({ left, right, total }, index) => {
        const target = activity.targets.indexOf(total)
        const calculation = `${left} × ${right}`
        return <div className="butterfly-flower" data-edit-object={index} key={index} data-correct={show && target >= 0 || undefined}
          style={{ ...(show && target >= 0 && markerStyle(target)), '--flower-calculation-length': calculation.length } as CSSProperties}>
          <svg viewBox="0 0 80 80" aria-hidden="true"><path d={flowerOutline[index % flowerOutline.length]} /></svg>
          <b>{calculation}</b>
        </div>
      })}
    </div>
    <div className="butterfly-corners">{activity.targets.slice(2).map((value, index) => butterfly(value, index + 2))}</div>
  </div>
}

const ladybugArt = '/lib/images/maths/collections/coccinelles/'
const ladybugCells = [14, 15, 20, 21]
const leafCells = Array.from({ length: 36 }, (_, index) => index)
  .filter(index => !ladybugCells.includes(index) && index !== 13 && index !== 22)
// Décalages du centre et largeur disponible, par rapport à la largeur de l’image.
const leafTextAreas = [
  [0, .085, .49], [0, .04, .34], [0, .085, .68], [-.02, .01, .45], [.01, .015, .68],
  [0, .10, .53], [.025, 0, .72], [0, .015, .78], [-.06, -.055, .52], [-.015, -.02, .71],
  [-.01, -.095, .61], [-.01, .09, .66], [0, 0, .72], [-.02, .105, .50], [-.01, .015, .44],
] as const

function ladybugCell(index: number, image: string): CSSProperties {
  return {
    gridRow: Math.floor(index / 6) + 1,
    gridColumn: index % 6 + 1,
    '--ladybug-image': `url(${ladybugArt}${image}.webp)`,
  } as CSSProperties
}

function LadybugBoard({ activity, show }: { activity: Extract<MentalPractice, { kind: 'ladybugs' }>; show: boolean }) {
  return <div className="ladybug-board">
    {activity.targets.map((value, index) => <div className="ladybug-target" key={value}
      style={{ ...markerStyle(index), ...ladybugCell(ladybugCells[index]!, `coccinelle-${index + 1}`) }}>
      <b aria-label={`Reste ${value}`}>{value}</b>
    </div>)}
    {activity.leaves.map(({ dividend, divisor }, index) => {
      const remainder = dividend % divisor
      const target = activity.targets.indexOf(remainder)
      const leaf = index % leafTextAreas.length
      const [offsetX, offsetY, width] = leafTextAreas[leaf]!
      const calculation = `${dividend} ÷ ${divisor}`
      const calculationWidth = .60 * (String(dividend).length + String(divisor).length) + 1.3
      return <div className="ladybug-leaf" data-edit-object={index} key={`${dividend}-${divisor}`}
        style={{ ...ladybugCell(leafCells[index]!, `feuille-${leaf + 1}`), ...(show && markerStyle(target)),
          '--leaf-text-x': offsetX, '--leaf-text-y': offsetY,
          '--leaf-text-scale': width / calculationWidth,
        } as CSSProperties}>
        <span>{calculation}{show && <small>Reste {remainder}</small>}</span>
      </div>
    })}
  </div>
}

function TrayView({ activity, show }: { activity: Extract<MentalPractice, { rows: number }>; show: boolean }) {
  const { rows, columns } = activity
  const visible = new Set(activity.visible)
  const chocolates = activity.kind === 'chocolates'
  return <div className="mental-tray">
    <div className={`mental-tray-grid${chocolates ? ' is-chocolate' : ''}`} style={{ '--tray-cols': columns, width: `min(100%, ${columns * 10 + 6}mm)` } as CSSProperties}
      aria-label={chocolates ? 'Boîte de chocolats avec des cases' : 'Plateau avec les gâteaux restants'}>
      {Array.from({ length: rows * columns }, (_, index) => <span key={index} className={visible.has(index) ? 'is-filled' : show ? 'is-missing' : ''} />)}
    </div>
    <PictureCalculationLines calculation={show ? `${rows} × ${columns}` : undefined} result={show ? rows * columns : undefined} />
  </div>
}

export function MentalPracticeView({ activity, show }: { activity: MentalPractice; show: boolean }) {
  switch (activity.kind) {
    case 'pond':
    case 'squirrel': return <TrailView activity={activity} show={show} />
    case 'move': return <MovingView activity={activity} show={show} />
    case 'marbles': return <MarbleView activity={activity} show={show} />
    case 'match': return <ProductMatchView activity={activity} show={show} />
    case 'flowers': return <FlowerView activity={activity} show={show} />
    case 'butterflies': return <ButterflyBoard activity={activity} show={show} />
    case 'ladybugs': return <LadybugBoard activity={activity} show={show} />
    case 'pastries':
    case 'chocolates': return <TrayView activity={activity} show={show} />
    default: return null
  }
}
