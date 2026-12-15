import type { CSSProperties, ReactNode } from 'react'
import { renderWorksheetNumerals } from '@/components/sheet-copy'
import { comparisonSelectionLayout, COMPARISON_ASSETS, COMPARISON_PORTRAIT_LIMIT, type ComparisonActivity } from '@/math/comparison'
import { ChoiceNumber, PictureAnswer, PictureSprite } from './picture-elements'

const portraitSheets = {
  girls: {
    file: 'portraits-filles',
    ballCenters: [
      { until: 2, left: 19.2, right: 80.1, top: 63.7 },
      { until: 11, left: 21.3, right: 78.6, top: 76 },
      { until: COMPARISON_PORTRAIT_LIMIT, left: 20.6, right: 78.9, top: 73.5 },
    ],
  },
  boys: {
    file: 'portraits-garcons',
    ballCenters: [
      { until: 2, left: 19.2, right: 80.1, top: 63.5 },
      { until: 10, left: 20.1, right: 80.2, top: 74.2 },
      { until: COMPARISON_PORTRAIT_LIMIT, left: 18.3, right: 81, top: 73.2 },
    ],
  },
}

export function ComparisonActivityView({ activity, prompt, answer, show }: {
  activity: ComparisonActivity; prompt?: ReactNode; answer: string; show: boolean
}) {
  if (activity.kind === 'girls' || activity.kind === 'boys') {
    const portrait = Math.max(0, activity.portrait) % COMPARISON_PORTRAIT_LIMIT
    const { file, ballCenters } = portraitSheets[activity.kind]
    const { left, right, top } = ballCenters.find(({ until }) => portrait < until)!
    return <div className="picture-teen-comparison" data-comparison-kind={activity.kind} data-portrait={portrait}
      style={{ '--ball-left': `${left}%`, '--ball-right': `${right}%`, '--ball-top': `${top}%` } as CSSProperties}>
      <PictureSprite file={file} index={portrait} columns={5} rows={3} />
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
          <span style={{ '--parcel-label-digits': String(number).length } as CSSProperties}>{number}</span>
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
  if (activity.kind === 'digits') return <div className="picture-order is-digit-series">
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
  if (activity.kind === 'bricks') {
    const { rows, columns } = comparisonSelectionLayout(activity)
    return <div className="picture-brick-exercise">
      <p className="picture-short-instruction">{prompt}</p>
      <div className="picture-brick-wall" style={{ '--brick-columns': columns } as CSSProperties}>
        {rows.map((row, i) => <div className="picture-brick-row" key={i}>
          {row.map(number => <span className="picture-brick" key={number}>
            <ChoiceNumber value={number} selected={show && activity.selected.includes(number)} />
          </span>)}
        </div>)}
      </div>
    </div>
  }
  if (activity.kind === 'bags') {
    const { rows, columns } = comparisonSelectionLayout(activity)
    return <div className="picture-nut-exercise">
      <p className="picture-short-instruction">{prompt}</p>
      <div className="picture-nut-grid" style={{ '--nut-columns': columns } as CSSProperties}>
        {rows.flat().map(number => <div className="picture-nut-bag" key={number}>
          <PictureSprite file="accessoires" index={0} rows={2} />
          <ChoiceNumber value={number} selected={show && activity.selected.includes(number)} />
        </div>)}
      </div>
    </div>
  }
  if ('cards' in activity) return <div className="picture-lotto">
    <p><strong>Nombres proposés</strong> {renderWorksheetNumerals(activity.numbers.join('  –  '))}</p>
    <div className="picture-lotto-cards">{activity.cards.map(({ name, groups }) =>
      <section className="picture-lotto-card" key={name}><h4>Carte de {name}</h4>
        <div className="picture-lotto-groups">{groups.map(({ label, matches }) =>
          <div key={label}><div>{renderWorksheetNumerals(label)}</div><strong>{show && matches.join(' · ')}</strong></div>)}</div>
      </section>)}</div>
    <p>Qui place le plus de nombres&nbsp;?</p>
    <span className={`answer-line-field${show ? ' filled' : ''}`}>{show ? answer : '\u00a0'}</span>
  </div>
  return null
}
