import type { CSSProperties } from 'react'
import type { MathItem } from '@/math/types'
import { closestResultGroups, type MentalPractice } from '@/math/mental-practice'
import { MultiplicationAnswerLines } from './picture-elements'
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

function AnswerLine({ value }: { value?: string | number }) {
  return <span className="answer-line-field">{value == null ? '' : <b className="mental-correction">{value}</b>}</span>
}

export function MentalTable({ items, offset, show, evaluation }: {
  items: MathItem[]; offset: number; show: boolean; evaluation: boolean
}) {
  const first = items[0]?.mentalPractice
  if (first?.kind === 'closest') {
    return <div className="mental-closest">{[...closestResultGroups(items)].map(([group, entries]) => {
      const choices = entries.flatMap(({ mentalPractice }) => mentalPractice?.kind === 'closest' ? [mentalPractice] : [])
      const distractors = choices[0]?.distractors ?? [choices[0]!.distractor]
      const results = [...new Set([...choices.map(({ target }) => target), ...distractors])].sort((a, b) => a - b)
      return <section className="mental-closest-question" key={group}>
        <b className="item-number">{group + 1}.</b>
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
  if (first?.kind !== 'truth') return null
  const groups = items.flatMap(({ mentalPractice }) => mentalPractice?.kind === 'truth' ? [mentalPractice] : [])
  const example = {
    kind: 'truth' as const, calculation: '48 + 31', result: 79,
    statements: [{ text: 'est plus petit que 100.', correct: true }, { text: 'est égal à 81.', correct: false }],
  }
  return <table className="mental-truth-table" aria-label="Vrai ou faux">
    <thead><tr><th scope="col">Calcul</th><th scope="col">Le résultat…</th><th scope="col">Vrai</th><th scope="col">Faux</th></tr></thead>
    {(!offset && !evaluation ? [example, ...groups] : groups).map(({ calculation, statements }, index) => {
      const demo = !offset && !evaluation && index === 0
      return <tbody key={calculation} className={demo ? 'is-example' : ''}>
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
  return <div className="mental-move">
    <div className="mental-move-intro">
      <Illustration name="voiture" alt="Une voiture au coffre ouvert" />
      <p>Inès et Sami doivent transporter ces 7 caisses.<br />La voiture peut porter au maximum <b>{activity.limit} kg</b> par trajet.</p>
    </div>
    <div className="mental-crates">
      {activity.weights.map((weight, index) => <span key={index}>
        <Illustration name="caisse" /><b>{weight} kg</b><small>{markers[index]}</small>
      </span>)}
    </div>
    <p>Combien de trajets faut-il au minimum ? Montre la répartition des caisses.</p>
    {show ? <div className="mental-correction">
      <p>Les caisses pèsent {activity.total} kg au total. Il faut au moins {lowerBound} trajets.</p>
      {activity.trips.length > lowerBound && <p>Une répartition en {lowerBound} trajets ne respecte pas la limite.</p>}
      <ol>{activity.trips.map((trip, i) => <li key={i}>
        {trip.map(index => markers[index]).join(' + ')} · {trip.map(index => activity.weights[index]).join(' + ')} = {trip.reduce((sum, index) => sum + activity.weights[index]!, 0)} kg
      </li>)}</ol>
      <b>Il faut au minimum {activity.trips.length} trajets.</b>
    </div> : <><AnswerLine /><AnswerLine /></>}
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
        <MultiplicationAnswerLines calculation={show ? `${groups} × ${size}` : undefined} total={show ? groups * size : undefined} />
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

function TrayView({ activity, show }: { activity: Extract<MentalPractice, { rows: number }>; show: boolean }) {
  const { rows, columns } = activity
  const visible = new Set(activity.visible)
  const chocolates = activity.kind === 'chocolates'
  return <div className="mental-tray">
    <div className={`mental-tray-grid${chocolates ? ' is-chocolate' : ''}`} style={{ '--tray-cols': columns, width: `min(100%, ${columns * 10 + 6}mm)` } as CSSProperties}
      aria-label={chocolates ? 'Boîte de chocolats avec des cases' : 'Plateau avec les gâteaux restants'}>
      {Array.from({ length: rows * columns }, (_, index) => <span key={index} className={visible.has(index) ? 'is-filled' : show ? 'is-missing' : ''} />)}
    </div>
    <MultiplicationAnswerLines calculation={show ? `${rows} × ${columns}` : undefined} total={show ? rows * columns : undefined} />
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
    case 'pastries':
    case 'chocolates': return <TrayView activity={activity} show={show} />
    default: return null
  }
}
