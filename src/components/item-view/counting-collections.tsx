import { Fragment, type CSSProperties } from 'react'
import { APPLE_TREE_LETTERS, COLLECTION_ART, CONFETTI_BOWL_LETTERS, COUNT_PICTURES, countPictureSource, countingInstructionParts, matchingPaintPots, type CountingCase, type CountIcon, type CountPanel } from '@/math/counting-collections'
import { scatterCountingObjects } from '@/math/counting-scatter'
import { createRng } from '@/math/rng'
import type { PreviewMode } from '@/math/types'
import './counting-collections.css'

type Pictures = CountingCase['pictures']
type InstructionLine = ReturnType<typeof countingInstructionParts>
const STAR_HUES = [0, 65, 140, 210, 290]
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5))
const panelLetters: Readonly<Record<string, string>> = {
  'pommier-le-plus-charge': APPLE_TREE_LETTERS, 'bols-de-confettis': CONFETTI_BOWL_LETTERS, 'planetes-en-groupes': 'AB',
  'maisons-de-la-rue': 'AB',
}
const surfacePictures = {
  round: 'table-ronde-vue-du-dessus.webp', rectangular: 'table-rectangulaire-vue-du-dessus.webp', rug: 'tapis-clair-vue-du-dessus.webp',
  bowl: 'bol-clair-vue-du-dessus.webp',
}

function roundSurfaceLayout(count: number) {
  const symbolWidth = Math.min(.26, .56 / Math.sqrt(Math.max(1, count)))
  const maxRadius = Math.min(.39, .46 - symbolWidth / Math.SQRT2)
  const positions = Array.from({ length: count }, (_, index) => {
    const radius = maxRadius * Math.sqrt((index + .5) / count)
    const angle = index * GOLDEN_ANGLE
    return { x: .5 + Math.cos(angle) * radius, y: .5 + Math.sin(angle) * radius }
  })
  return { columns: 1, rows: 1, positions, symbolWidth }
}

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

export function CountQuestion({ question, solved, animal }: {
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

function BowlOrder({ question, solved }: { question: NonNullable<CountPanel['question']>; solved: boolean }) {
  const letters = String(question.answer).split(',').map(letter => letter.trim())
  return <div className="count-bowl-order">
    <p>{question.text}</p>
    <div className="count-bowl-answers">
      {letters.map((letter, index) => <div key={index}>
        <span className="count-answer" aria-label={solved ? letter : `Lettre ${index + 1} à écrire`}>{solved ? letter : ' '}</span>
        {index === 0 && <span>Le moins</span>}
        {index === letters.length - 1 && <span>Le plus</span>}
      </div>)}
    </div>
  </div>
}

function CollectionPanel({ panel, solved, pictures, surface, letter }: {
  panel: CountPanel; solved: boolean; pictures?: Pictures; surface?: keyof typeof surfacePictures; letter?: string
}) {
  const icons = panel.contents.flatMap(({ icon, count }, index) => Array.from({ length: count }, (_, i) => ({
    icon, key: i * panel.contents.length + index,
  }))).sort((a, b) => a.key - b.key).map(({ icon }) => icon)
  if (panel.draw && solved) icons.push(...Array<CountIcon>(panel.draw.count).fill(panel.draw.icon))
  const ropeCount = solved ? panel.circle?.count ?? 0 : 0
  const pots = icons.includes('potBrush')
  const columns = pots && icons.length > 9 ? Math.min(14, Math.ceil(icons.length / 2))
    : panel.question ? 14 : icons.length > 60 ? 11 : icons.length > 29 ? 9 : icons.length > 16 ? 7 : icons.length > 8 ? 6 : 4
  const potColumns = pots ? Math.min(icons.length, Math.ceil(Math.sqrt(icons.length * 2.4))) : undefined
  const grid = (icons: CountIcon[], rope = false) => <div className={rope ? 'count-grid count-rope' : 'count-grid'}
    style={{ '--count-columns': columns, '--count-rows': Math.ceil(icons.length / columns), ...(potColumns && {
      '--pot-columns': potColumns, '--pot-rows': Math.ceil(icons.length / potColumns),
    }) } as CSSProperties}>
    {icons.map((icon, i) => <Picture key={i} icon={icon} index={i} pictures={pictures} />)}
  </div>
  const { scatterLayout, applePositions, basket, basketPositions, shelf } = panel
  const shelfRows = shelf && Array.from({ length: Math.ceil(shelf.positions.length / shelf.columns) }, (_, row) =>
    shelf.positions.slice(row * shelf.columns, (row + 1) * shelf.columns))
  const brushes = panel.circle?.icon === 'brush' ? panel.circle.count : undefined
  const circleLayout = brushes == null ? panel.circleLayout : {
    columns: icons.length,
    rows: 1,
    rope: { x: panel.circleLayout?.rope.x ? icons.length - brushes : 0, columns: brushes },
    positions: icons.map((_, index) => ({ x: index + .5, y: .5 })),
  }
  const round = surface === 'round' || surface === 'bowl'
  const surfaceLayout = round ? roundSurfaceLayout(icons.length)
    : surface ? scatterLayout ?? scatterCountingObjects(icons.length, 3, createRng(icons.length))
    : undefined
  const positions = surfaceLayout ?? circleLayout ?? scatterLayout
  const inset = surface && !round ? .08 : 0
  const pictureScale = 1 - 2 * inset
  const scatterSymbolSize = 100 * pictureScale * (surfaceLayout?.symbolWidth ?? scatterLayout?.symbolWidth ?? .66)
  const drawQuantity = panel.draw ? /^\d+/u.exec(panel.label)?.[0] : undefined
  return <div className="count-panel" data-large={icons.length > 29 || undefined} data-panel-question={Boolean(panel.question) || undefined}>
    {(letter || panel.draw) && <strong className="count-panel-marker">
      {letter ?? drawQuantity}{panel.draw && <Picture icon={panel.draw.icon} pictures={pictures} />}
    </strong>}
    <div className="count-panel-visual" data-base={panel.base} data-draw={panel.draw != null || undefined}
      data-scattered={Boolean(positions) || undefined} data-canopy={Boolean(applePositions) || undefined}
      data-basket={Boolean(basket) || undefined} data-shelf={Boolean(shelf) || undefined} data-brush-row={brushes != null || undefined}
      data-surface={surface}
      data-grid={(!panel.base && !positions && !basket && !shelf && !ropeCount) || undefined}>
      {positions ? (
        <div className="count-scatter" style={{ '--count-ratio': positions.columns / positions.rows } as CSSProperties}>
          {surface && <img className="count-surface-picture" src={COLLECTION_ART + surfacePictures[surface]} alt="" />}
          {solved && circleLayout && <div className="count-scatter-rope" style={{
            left: `${100 * circleLayout.rope.x / circleLayout.columns}%`, width: `${100 * circleLayout.rope.columns / circleLayout.columns}%`,
          }} />}
          {positions.positions.map(({ x, y }, index) => <span className="count-scatter-icon" key={index} style={{
            left: `${100 * (inset + pictureScale * x / positions.columns)}%`,
            top: `${100 * (inset + pictureScale * y / positions.rows)}%`,
            width: `${scatterSymbolSize / positions.columns}%`,
            height: `${scatterSymbolSize / positions.rows}%`,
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
      ) : shelfRows ? (
        <div className="count-shelf">
          {shelfRows.map((row, rowIndex) => <div className="count-shelf-row" key={rowIndex}
            style={{ '--shelf-columns': row.length } as CSSProperties}>
            {row.map((occupied, index) => <div className="count-shelf-slot" key={index} data-occupied={occupied}>
              {occupied && <Picture icon="pot" pictures={pictures} />}
            </div>)}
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
  const columns = exercise.id === 'pommier-le-plus-charge' && exercise.panels.length >= 5 ? 3
    : exercise.panels.length <= 2 ? exercise.panels.length
    : [4, 8].includes(exercise.panels.length) || exercise.id === 'pommier-le-plus-charge' ? 2 : 3
  const street = exercise.id === 'maisons-de-la-rue'
  const surface = exercise.id === 'hiver' ? 'round' : exercise.id === 'paires-de-moufles' ? 'rectangular'
    : exercise.id === 'paires-de-chaussures' ? 'rug' : exercise.id === 'bols-de-confettis' ? 'bowl' : undefined
  const bowlOrder = surface === 'bowl' ? exercise.questions?.[0] : undefined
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
    'pommes-a-partager': { apple: 'orchardApple' },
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
  const cartonSize = exercise.eggCartonSize
  const paintTables = exercise.paintTableCount ?? (exercise.id === 'reserve-de-peinture'
    ? exercise.quantityFields?.find(({ key }) => key.endsWith(':reserve-de-peinture:tables'))?.value : undefined)
  const instructionExample = exercise.instructionPicture
    ? <img className="count-instruction-example" src={COUNT_PICTURES[exercise.instructionPicture.icon]} alt={exercise.instructionPicture.alt} />
    : cartonSize && <img className="count-instruction-example count-egg-carton"
        src={`${COLLECTION_ART}egg-carton-empty-${cartonSize}.webp`} alt={`Boîte vide avec ${cartonSize} places`} />
  return <div className="count-collections" data-counting-template={exercise.id}>
    {exerciseNumber != null && <h3>Exercice {exerciseNumber}</h3>}
    <div className="count-activity-frame">
      {instructionExample ? <div className="count-instructions-with-example">
        {instructionBlock}
        {instructionExample}
      </div> : instructionBlock}
      {paintTables ? <div className="count-paint-tables" role="group" aria-label="Tables à équiper"
        style={{ '--paint-table-columns': Math.min(4, paintTables), '--paint-table-rows': Math.ceil(paintTables / 4) } as CSSProperties}>
        {Array.from({ length: paintTables }, (_, index) => <img key={index} src={COLLECTION_ART + 'table-classe-trois-quarts.webp'} alt="" />)}
      </div> : null}
      {!!predators?.length && <div className="count-animals">
        {predators.map(({ label, icon, count }) => <div key={icon}>
          <strong>{label}</strong><Picture icon={icon} /><span>{count}</span>
        </div>)}
      </div>}
      {exercise.children?.length ? <div className="count-sharing-children"
        style={{ '--sharing-children': exercise.children.length } as CSSProperties}>
        {exercise.children.map(icon => <Picture key={icon} icon={icon} />)}
      </div> : null}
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
              <CollectionPanel panel={panel} solved={solved} pictures={pictures} surface={surface}
                letter={panelLetters[exercise.id ?? '']?.[i]} />
              {panel.question && <CountQuestion question={panel.question} solved={solved} />}
            </div>
            {street && i === 0 && <div className="count-road"><img src={COUNT_PICTURES.road} alt="La rue entre les deux côtés" /></div>}
          </Fragment>)}
        </div>
      </div>
      {bowlOrder ? <BowlOrder question={bowlOrder} solved={solved} />
        : exercise.questions?.map((question, i) => <CountQuestion key={question.text} question={question} solved={solved}
          animal={i === 0 ? mascot?.icon : undefined} />)}
    </div>
  </div>
}
