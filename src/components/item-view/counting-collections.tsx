import { Fragment, type CSSProperties } from 'react'
import { COUNT_PICTURES, countPictureSource, countingInstructionParts, matchingPaintPots, type CountingCase, type CountIcon, type CountPanel } from '@/math/counting-collections'
import type { PreviewMode } from '@/math/types'
import './counting-collections.css'

type Pictures = CountingCase['pictures']
type InstructionLine = ReturnType<typeof countingInstructionParts>
const STAR_HUES = [0, 65, 140, 210, 290]

function Picture({ icon, index = 0, pictures }: { icon: CountIcon; index?: number; pictures?: Pictures }) {
  const picture = pictures?.[icon] ?? icon
  const src = countPictureSource(picture)
  if (src) return <img className="count-picture" src={src} alt=""
    style={picture.startsWith('completion-star-') ? { filter: `hue-rotate(${STAR_HUES[index % STAR_HUES.length]}deg)` } : undefined} />
  return <i aria-hidden="true" data-shape={picture} className="count-symbol"
    style={{ '--count-color': ['#d8527b', '#e58c19', '#218a9f', '#786bb1', '#517b37'][index % 5] } as CSSProperties} />
}

function Instructions({ lines, pictures }: { lines: readonly InstructionLine[]; pictures?: Pictures }) {
  if (!lines.length) return null
  return <div className="count-instructions">{lines.map((line, i) => <p key={i}>
    {line.map(({ text, icon }, index) => icon
      ? <span className="count-instruction-object" key={index}>{text}<Picture icon={icon} pictures={pictures} /></span>
      : text)}
  </p>)}</div>
}

function CountQuestion({ question, solved, animal }: {
  question: NonNullable<CountPanel['question']>; solved: boolean; animal?: CountIcon
}) {
  return <div className="count-question">
    <p className="count-question-prompt">
      {animal && <Picture icon={animal} />}
      <span>{question.text}</span><strong className="count-answer">{solved ? question.answer : ' '}</strong>
    </p>
    <p className="count-phrase">Phrase : <span /></p>
  </div>
}

function CollectionPanel({ panel, solved, pictures }: { panel: CountPanel; solved: boolean; pictures?: Pictures }) {
  const icons = panel.contents.flatMap(({ icon, count }, index) => Array.from({ length: count }, (_, i) => ({
    icon, key: i * panel.contents.length + index,
  }))).sort((a, b) => a.key - b.key).map(({ icon }) => icon)
  if (panel.draw && solved) icons.push(...Array<CountIcon>(panel.draw.count).fill(panel.draw.icon))
  const ropeCount = solved ? panel.circle?.count ?? 0 : 0
  const columns = panel.question ? 14 : icons.length > 60 ? 11 : icons.length > 29 ? 9 : icons.length > 16 ? 7 : icons.length > 8 ? 6 : 4
  const grid = (icons: CountIcon[], rope = false) => <div className={rope ? 'count-grid count-rope' : 'count-grid'}
    style={{ '--count-columns': columns, '--count-rows': Math.ceil(icons.length / columns) } as CSSProperties}>
    {icons.map((icon, i) => <Picture key={i} icon={icon} index={i} pictures={pictures} />)}
  </div>
  const { circleLayout, scatterLayout, applePositions, basket, basketPositions, shelf } = panel
  const positions = circleLayout ?? scatterLayout
  const alignBrushes = panel.circle?.icon === 'brush'
  const displayedPosition = (value: number) => alignBrushes ? Math.floor(value) + .5 : value
  return <div className="count-panel" data-large={icons.length > 29 || undefined} data-panel-question={Boolean(panel.question) || undefined}>
    {(!panel.instructions || panel.draw) && <strong>{panel.label}</strong>}
    <div className="count-panel-visual" data-base={panel.base} data-draw={panel.draw != null || undefined}
      data-scattered={Boolean(positions) || undefined} data-canopy={Boolean(applePositions) || undefined}
      data-basket={Boolean(basket) || undefined} data-shelf={Boolean(shelf) || undefined}
      data-grid={(!panel.base && !positions && !basket && !shelf && !ropeCount) || undefined}>
      {positions ? (
        <div className="count-scatter" style={{ '--count-ratio': positions.columns / positions.rows } as CSSProperties}>
          {solved && circleLayout && <div className="count-scatter-rope" style={{
            left: `${100 * circleLayout.rope.x / circleLayout.columns}%`, width: `${100 * circleLayout.rope.columns / circleLayout.columns}%`,
          }} />}
          {positions.positions.map(({ x, y }, index) => <span className="count-scatter-icon" key={index} style={{
            left: `${100 * displayedPosition(x) / positions.columns}%`,
            top: `${100 * displayedPosition(y) / positions.rows}%`,
            width: `${100 * (scatterLayout?.symbolWidth ?? .66) / positions.columns}%`,
          }}><Picture icon={icons[index]!} index={index} pictures={pictures} /></span>)}
        </div>
      ) : applePositions ? (
        <div className="count-tree-picture">
          <img src={COUNT_PICTURES.tree} alt="" />
          {applePositions.map(({ x, y }, index) => <span className="count-tree-apple" key={index}
            style={{ left: `${100 * x}%`, top: `${100 * y}%` }}><Picture icon="orchardApple" /></span>)}
        </div>
      ) : basket && basketPositions ? (
        <div className="count-basket-picture">
          <img src={COUNT_PICTURES[basket]} alt="" />
          {basketPositions.map(({ x, y }, index) => <span className="count-basket-fruit" key={index}
            style={{ left: `${100 * x}%`, top: `${100 * y}%` }}><Picture icon={icons[index]!} pictures={pictures} /></span>)}
        </div>
      ) : shelf ? (
        <div className="count-shelf" style={{ '--shelf-columns': shelf.columns } as CSSProperties}>
          {shelf.positions.map((occupied, index) => <div className="count-shelf-slot" key={index} data-occupied={occupied}>
            {occupied && <Picture icon="pot" pictures={pictures} />}
          </div>)}
        </div>
      ) : <>
        {panel.base && <img className="count-base-picture" src={COUNT_PICTURES[panel.base]} alt="" />}
        {ropeCount > 0 && grid(icons.slice(0, ropeCount), true)}
        {icons.length > ropeCount && grid(icons.slice(ropeCount))}
      </>}
    </div>
    {panel.count != null && <span className="count-answer" aria-label={solved ? String(panel.count) : 'Nombre à écrire'}>
      {solved ? panel.count : ' '}
    </span>}
  </div>
}

export function CountingCollectionsView({ exercise, mode, exerciseNumber }: { exercise: CountingCase; mode: PreviewMode; exerciseNumber?: number }) {
  const solved = mode === 'answers'
  const columns = exercise.panels.length <= 2 ? exercise.panels.length
    : [4, 8].includes(exercise.panels.length) || exercise.id === 'pommier-le-plus-charge' ? 2 : 3
  const street = exercise.id === 'maisons-de-la-rue'
  const sequential = street || exercise.panels.some(panel => panel.instructions?.length || panel.basket)
  const predators = exercise.animals?.filter(animal => animal.count != null)
  const mascot = exercise.animals?.find(animal => animal.count == null)
  const firstPicture = exercise.panels[0]?.contents[0]?.icon
  const instructionPictures = {
    dessins: { house: 'classroom-house-1', fish: 'classroom-fish-1' },
    hiver: { mitten: 'winter-mitten-1', hat: 'winter-hat-1' },
    'paires-de-moufles': { mitten: firstPicture },
    'paires-de-chaussures': { 'pair-shoe-1': firstPicture },
    'paquets-d-oeufs': { 'egg-group-1': firstPicture },
    'collection-a-completer': { star: firstPicture },
    paniers: { apple: exercise.pictures?.apple ?? 'basket-apple-1' },
  } satisfies Record<string, Partial<Record<CountIcon, CountIcon>>>
  const hasPotsWithBrushes = exercise.panels.some(panel => panel.contents.some(({ icon }) => icon === 'potBrush'))
  const paintPots = hasPotsWithBrushes ? matchingPaintPots(exercise.pictures?.pot) : undefined
  const pictures: NonNullable<Pictures> = {
    ...exercise.pictures, ...paintPots, ...instructionPictures[exercise.id as keyof typeof instructionPictures],
  }
  const seen = new Set<string>()
  const [instructions, ...panelInstructions] = [exercise.instructions, ...exercise.panels.map(panel => panel.instructions ?? [])]
    .map(lines => lines.map(line => countingInstructionParts(line).map(part => {
      if (!part.icon) return part
      const picture = pictures[part.icon] ?? part.icon
      const key = countPictureSource(picture) ?? picture
      if (seen.has(key)) return { text: part.text, icon: undefined }
      seen.add(key)
      return part
    })))
  const instructionBlock = <Instructions lines={instructions ?? []} pictures={pictures} />
  return <div className="count-collections" data-counting-template={exercise.id}>
    {exerciseNumber != null && <h3>Exercice {exerciseNumber}</h3>}
    <div className="count-activity-frame">
      {exercise.instructionPicture ? <div className="count-instructions-with-example">
        {instructionBlock}
        <img className="count-instruction-example" src={COUNT_PICTURES[exercise.instructionPicture.icon]} alt={exercise.instructionPicture.alt} />
      </div> : instructionBlock}
      {!!predators?.length && <div className="count-animals">
        {predators.map(({ label, icon, count }) => <div key={icon}>
          <strong>{label}</strong><Picture icon={icon} /><span>{count}</span>
        </div>)}
      </div>}
      <div className={exercise.matching ? 'count-panels-area count-matching' : 'count-panels-area'}>
      {exercise.matching && <div className="count-participants">
        {exercise.matching.labels.map(({ name, number, person }, index) => <div key={name}>
          <Picture icon={person} />
          <strong>{name} · {number}</strong>
          {solved && <b>→ {exercise.matching?.links[index]}</b>}
        </div>)}
      </div>}
        <div className="count-panels" data-sequential={sequential || undefined} style={{ '--count-panels': columns } as CSSProperties}>
          {exercise.panels.map((panel, i) => <Fragment key={i}>
            <div className="count-panel-step">
              <Instructions lines={panelInstructions[i] ?? []} pictures={pictures} />
              <CollectionPanel panel={panel} solved={solved} pictures={pictures} />
              {panel.question && <CountQuestion question={panel.question} solved={solved} />}
            </div>
            {street && i === 0 && <img className="count-road" src={COUNT_PICTURES.road} alt="La rue entre les deux côtés" />}
          </Fragment>)}
        </div>
      </div>
      {exercise.children?.length ? <div className="count-sharing-children">
        {exercise.children.map(icon => <Picture key={icon} icon={icon} />)}
      </div> : null}
      {exercise.questions?.map((question, i) => <CountQuestion key={question.text} question={question} solved={solved}
        animal={i === 0 ? mascot?.icon : undefined} />)}
    </div>
  </div>
}
