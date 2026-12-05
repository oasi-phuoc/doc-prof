import type { CSSProperties } from 'react'
import { COUNT_PICTURES, type CountingCase, type CountIcon, type CountPanel } from '@/math/counting-collections'
import type { PreviewMode } from '@/math/types'
import './counting-collections.css'

function Picture({ icon, index = 0 }: { icon: CountIcon; index?: number }) {
  if (icon === 'potBrush') return <span className="count-pot-brush" aria-hidden="true">
    <img src={COUNT_PICTURES.pot} alt="" /><img src={COUNT_PICTURES.brush} alt="" />
  </span>
  if (icon in COUNT_PICTURES) return <img className="count-picture" src={COUNT_PICTURES[icon as keyof typeof COUNT_PICTURES]} alt="" />
  return <i aria-hidden="true" data-shape={icon} className="count-symbol"
    style={{ '--count-color': ['#d8527b', '#e58c19', '#218a9f', '#786bb1', '#517b37'][index % 5] } as CSSProperties} />
}

function CollectionPanel({ panel, solved }: { panel: CountPanel; solved: boolean }) {
  const icons = panel.contents.flatMap(({ icon, count }, index) => Array.from({ length: count }, (_, i) => ({
    icon, key: i * panel.contents.length + index,
  }))).sort((a, b) => a.key - b.key).map(({ icon }) => icon)
  if (panel.draw && solved) icons.push(...Array<CountIcon>(panel.draw.count).fill(panel.draw.icon))
  const ropeCount = solved ? panel.circle?.count ?? 0 : 0
  const columns = icons.length > 60 ? 11 : icons.length > 29 ? 9 : icons.length > 16 ? 7 : icons.length > 8 ? 6 : 4
  const grid = (icons: CountIcon[], rope = false) => <div className={rope ? 'count-grid count-rope' : 'count-grid'}
    style={{ '--count-columns': columns } as CSSProperties}>
    {icons.map((icon, i) => <Picture key={i} icon={icon} index={i} />)}
  </div>
  return <div className="count-panel" data-large={icons.length > 29 || undefined}>
    <strong>{panel.label}</strong>
    <div className="count-panel-visual" data-base={panel.base} data-draw={panel.draw != null || undefined}>
      {panel.base && <img className="count-base-picture" src={COUNT_PICTURES[panel.base]} alt="" />}
      {ropeCount > 0 && grid(icons.slice(0, ropeCount), true)}
      {icons.length > ropeCount && grid(icons.slice(ropeCount))}
    </div>
    {panel.count != null && <span className="count-answer" aria-label={solved ? String(panel.count) : 'Nombre à écrire'}>
      {solved ? panel.count : ' '}
    </span>}
  </div>
}

export function CountingCollectionsView({ exercise, mode }: { exercise: CountingCase; mode: PreviewMode }) {
  const solved = mode === 'answers'
  const columns = exercise.panels.length <= 2 ? exercise.panels.length : exercise.panels.length === 4 ? 2 : 3
  return <div className="count-collections">
    <h3>{exercise.title}</h3>
    <div className="count-instructions">{exercise.instructions.map(instruction => <p key={instruction}>{instruction}</p>)}</div>
    <div className={exercise.matching ? 'count-matching' : undefined}>
      {exercise.matching && <div className="count-participants">
        {exercise.matching.labels.map(({ name, number, person }, index) => <div key={name}>
          <Picture icon={person} />
          <strong>{name} · {number}</strong>
          {solved && <b>→ {exercise.matching?.links[index]}</b>}
        </div>)}
      </div>}
      <div className="count-panels" style={{ '--count-panels': columns } as CSSProperties}>
        {exercise.panels.map((panel, i) => <CollectionPanel key={i} panel={panel} solved={solved} />)}
      </div>
    </div>
    {exercise.animals && <div className="count-animals">
      {exercise.animals.map(({ label, icon, count }) => <div key={icon}>
        <Picture icon={icon} /><strong>{label}</strong>{count != null && <span>{count}</span>}
      </div>)}
    </div>}
    {exercise.questions?.map(({ text, answer }) => <p className="count-question" key={text}>
      <span>{text}</span><strong className="count-answer">{solved ? answer : ' '}</strong>
    </p>)}
  </div>
}
