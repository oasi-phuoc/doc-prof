import { COMPARISON_ASSETS, type ComparisonActivity } from '@/math/comparison'
import comparisonAdolescents from '@/math/media/comparison-adolescents.webp'
import { ChoiceNumber, PictureAnswer, PictureSprite } from './picture-elements'

export function ComparisonActivityView({ activity, prompt, answer, show }: {
  activity: ComparisonActivity; prompt?: string; answer: string; show: boolean
}) {
  if (activity.kind === 'girls' || activity.kind === 'boys') {
    return <div className="picture-teen-comparison" data-comparison-kind={activity.kind} data-alternate={activity.portrait % 2 === 1}>
      <span className="picture-sprite" aria-hidden="true"><img src={comparisonAdolescents} alt="" /></span>
      <ChoiceNumber value={activity.left} selected={show && activity.selected === 'left'} className="picture-teen-ball is-left" />
      <ChoiceNumber value={activity.right} selected={show && activity.selected === 'right'} className="picture-teen-ball is-right" />
    </div>
  }
  if (activity.kind === 'parcels') {
    return <div className="picture-pair is-parcels" data-comparison-kind={activity.kind}>
      {([activity.left, activity.right] as const).map((number, index) => {
        const selected = show && activity.selected === (index === 0 ? 'left' : 'right')
        return <span key={index} className={`picture-parcel${selected ? ' is-solution' : ''}`}>
          <img src={COMPARISON_ASSETS + 'paquet.webp'} alt="" />
          <span>{number}</span>
        </span>
      })}
    </div>
  }
  if (activity.kind === 'ordering') {
    return <div className="picture-order is-two-column" data-comparison-kind={activity.kind}>
      <div className="picture-order-numbers">
        <p className="picture-order-given">{activity.numbers.join('  –  ')}</p>
        <div className="picture-slots">
          {activity.solution.map((number, index) => <PictureAnswer key={index} value={show ? number : undefined} />)}
        </div>
      </div>
      {activity.showCue && <div className="picture-order-cue" aria-label={activity.ascending ? 'Du plus petit au plus grand' : 'Du plus grand au plus petit'}>
        {(activity.ascending ? [0, 1, 2] : [2, 1, 0]).map((size) =>
          <PictureSprite key={size} className={`animal-size-${size}`} file="animaux" index={activity.ascending ? 0 : 1} columns={2} />)}
      </div>}
    </div>
  }
  if (activity.kind === 'digits') return <div className="picture-order">
    <p>Chiffres à placer&nbsp;: <strong>{activity.digits.join('  –  ')}</strong></p>
    <div className="picture-slots picture-double-slots">
      {activity.slots.map((digits, i) => <span className="picture-digit-number" key={i}>{digits.map((digit, j) =>
        <PictureAnswer key={j} value={digit || (show ? activity.solution[i]?.[j] : undefined)} className={digit ? 'is-given' : ''} />)}</span>)}
    </div>
  </div>
  if (activity.kind === 'tickets') return <div className="picture-order">
    <p>{prompt}{show && ' Un exemple de réponse :'}</p>
    <div className="picture-slots">
      {activity.numbers.map((number, index) => {
        const given = !activity.blanks.includes(index)
        return <PictureAnswer key={index} className={`picture-ticket${given ? ' is-given' : ''}`} value={given || show ? number : undefined} />
      })}
    </div>
  </div>
  if (activity.kind === 'bricks' || activity.kind === 'bags') return <div>
    <p className="picture-short-instruction">{prompt}</p>
    <div className={`picture-selection is-${activity.kind}`}>
      {activity.numbers.map((number) => <span key={number} className="picture-marked-object">
        {activity.kind === 'bags' && <PictureSprite file="accessoires" index={0} rows={2} />}
        <ChoiceNumber value={number} selected={show && activity.selected.includes(number)} />
      </span>)}
    </div>
  </div>
  if ('cards' in activity) return <div className="picture-lotto">
    <p><strong>Nombres proposés</strong> {activity.numbers.join('  –  ')}</p>
    <div className="picture-lotto-cards">{activity.cards.map(({ name, groups }) =>
      <section key={name}><h4>Carte de {name}</h4>
        <div className="picture-lotto-groups">{groups.map(({ label, matches }) =>
          <div key={label}><div>{label}</div><strong>{show && matches.join(' · ')}</strong></div>)}</div>
      </section>)}</div>
    <p>Qui place le plus de nombres&nbsp;? <PictureAnswer value={show ? answer : undefined} /></p>
  </div>
  return null
}
