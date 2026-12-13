import { mathInstructionLines } from '@/math/instructions'
import { renderMathInstructionWords, renderActivityPrompt } from '@/components/sheet-copy'
import { Fragment, type CSSProperties } from 'react'
import { APPLE_TREE_LETTERS, COLLECTION_ART, CONFETTI_BOWL_LETTERS, COUNT_PICTURES, NARROW_COUNTING_SYMBOL_HEIGHT, countPictureSource, countingInstructionParts, isCountingCollectionCardTemplate, matchingPaintPots, placeCountingPanelImages, type CountingCase, type CountIcon, type CountPanel } from '@/math/counting-collections'
import { scatterCountingObjects, staggerCountingObjects, type CountingScatterLayout } from '@/math/counting-scatter'
import { createRng, shuffle } from '@/math/rng'
import type { PreviewMode } from '@/math/types'
import './counting-collections.css'

type Pictures = CountingCase['pictures']
type InstructionLine = ReturnType<typeof countingInstructionParts>
const STAR_HUES = [0, 65, 140, 210, 290]
const DRAWING_SCALES = [.74, 1, .86, .94, .8]
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5))
const PAIR_SURFACE_REFERENCE_COUNT = 10
const panelLetters: Readonly<Record<string, string>> = {
  'pommier-le-plus-charge': APPLE_TREE_LETTERS, 'bols-de-confettis': CONFETTI_BOWL_LETTERS, 'planetes-en-groupes': 'AB',
  'maisons-de-la-rue': 'AB',
}
const surfacePictures = {
  round: 'table-ronde-vue-du-dessus.webp', rectangular: 'table-rectangulaire-vue-du-dessus.webp', rug: 'tapis-clair-vue-du-dessus.webp',
  bowl: 'bol-clair-vue-du-dessus.webp',
}

function roundSurfaceLayout(count: number): CountingScatterLayout {
  let symbolWidth = Math.min(.26, .56 / Math.sqrt(Math.max(1, count)))
  const maxRadius = Math.min(.39, .46 - symbolWidth / Math.SQRT2)
  const positions = Array.from({ length: count }, (_, index) => {
    const radius = maxRadius * Math.sqrt((index + .5) / count)
    const angle = index * GOLDEN_ANGLE
    return { x: .5 + Math.cos(angle) * radius, y: .5 + Math.sin(angle) * radius }
  })
  for (const [index, point] of positions.entries()) {
    for (const other of positions.slice(0, index)) {
      const gap = Math.max(Math.abs(point.x - other.x), Math.abs(point.y - other.y))
      symbolWidth = Math.min(symbolWidth, gap * .95)
    }
  }
  return { columns: 1, rows: 1, positions, symbolWidth }
}

function Picture({ icon, index = 0, pictures }: { icon: CountIcon; index?: number; pictures?: Pictures }) {
  const picture = pictures?.[icon] ?? icon
  const src = countPictureSource(picture)
  if (src && (picture === 'paint-pot-1' || picture === 'paint-pot-2')) {
    const width = picture === 'paint-pot-1' ? 148 : 151
    // Le pot se termine avant le pixel 140, au-dessus du fragment du pinceau.
    return <span className="count-picture count-pot-crop" style={{ '--count-pot-ratio': width / 140 } as CSSProperties}>
      <span><img src={src} alt="" /></span>
    </span>
  }
  if (src) return <img className="count-picture" src={src} alt=""
    style={picture.startsWith('completion-star-') ? { filter: `hue-rotate(${STAR_HUES[index % STAR_HUES.length]}deg)` } : undefined} />
  return <i aria-hidden="true" data-shape={picture} className="count-symbol"
    style={{ '--count-color': ['#d8527b', '#e58c19', '#218a9f', '#786bb1', '#517b37'][index % 5] } as CSSProperties} />
}

function Instructions({ lines, pictures, shared, math = false }: { lines: readonly InstructionLine[]; pictures?: Pictures; shared?: boolean; math?: boolean }) {
  if (!lines.length) return null
  return <div className={`count-instructions${shared ? ' count-shared-instructions' : ''}`}>{lines.map((line, i) => <p key={i} className={shared ? 'exercise-instruction' : undefined}>
    {line.map(({ text, icon, bold }, index) => icon
      ? <span className="count-instruction-object" key={index}>{text}<Picture icon={icon} pictures={pictures} /></span>
      : bold ? <strong key={index}>{text}</strong> : math ? <Fragment key={index}>{renderMathInstructionWords(text)}</Fragment> : text)}
  </p>)}</div>
}

function illustratedInstructionParts(lines: readonly string[], pictures: Pictures, seen = new Set<string>()) {
  return lines.map(line => countingInstructionParts(line).map(part => {
    if (!part.icon) return part
    const picture = pictures?.[part.icon] ?? part.icon
    const key = countPictureSource(picture) ?? picture
    if (seen.has(key)) return { ...part, icon: undefined }
    seen.add(key)
    return part
  }))
}

export function IllustratedCountingInstructions({ lines, pictures, math }: { lines: readonly string[]; pictures?: Pictures; math?: boolean }) {
  return <Instructions lines={illustratedInstructionParts(math ? lines.flatMap(mathInstructionLines) : lines, pictures)} pictures={pictures} math={math} shared />
}

export function CountQuestion({ question, solved, animal }: {
  question: NonNullable<CountPanel['question']>; solved: boolean; animal?: CountIcon
}) {
  return <div className="count-question">
    <p className="count-question-prompt">
      {animal && <Picture icon={animal} />}
      <span>{renderActivityPrompt(question.text)}</span><strong className="count-answer">{solved ? question.answer : ' '}</strong>
    </p>
    <p className="count-phrase">Phrase : <span /></p>
  </div>
}

function BowlOrder({ question, solved }: { question: NonNullable<CountPanel['question']>; solved: boolean }) {
  const letters = String(question.answer).split(',').map(letter => letter.trim())
  return <div className="count-bowl-order">
    <p>{countingInstructionParts(question.text).map(({ text, bold }, index) => bold ? <strong key={index}>{text}</strong> : text)}</p>
    <div className="count-bowl-answers">
      {letters.map((letter, index) => <div key={index}>
        <span className="count-answer" aria-label={solved ? letter : `Lettre ${index + 1} à écrire`}>{solved ? letter : ' '}</span>
        {index === 0 && <span>Le moins</span>}
        {index === letters.length - 1 && <span>Le plus</span>}
      </div>)}
    </div>
  </div>
}

function PaintPots({ icons, pictures, seed, compact }: {
  icons: readonly CountIcon[]; pictures?: Pictures; seed: number; compact: boolean
}) {
  const rng = createRng(seed)
  const columns = Math.min(icons.length, compact ? 10 : 14)
  const rows = Math.ceil(icons.length / columns)
  const cells = shuffle(rng, Array.from({ length: columns * rows }, (_, index) => index)).slice(0, icons.length)
  const occupiedColumns = Array<number>(columns).fill(0)
  for (const cell of cells) {
    const column = cell % columns
    occupiedColumns[column] = occupiedColumns[column]! + 1
  }
  return (
    <div className="count-paint-pots" style={{ '--paint-pot-rows': rows } as CSSProperties}>
      {icons.map((icon, index) => {
        const cell = cells[index]!
        const column = cell % columns
        const spreadsVertically = occupiedColumns[column] === 1
        const x = (column + .5) * 100 / columns
        const y = (Math.floor(cell / columns) + .5) * 100 / rows
        // Les décalages restent dans l’espace libre autour du dessin de chaque pot.
        const left = `calc(${x}% + ${rng() - .5} * max(0px, ${100 / columns}cqw - var(--paint-pot-size) * .62))`
        const top = spreadsVertically
          ? `clamp(var(--paint-pot-size) / 2, ${20 + rng() * 60}%, 100% - var(--paint-pot-size) / 2)`
          : `calc(${y}% + ${rng() - .5} * max(0px, ${100 / rows}cqh - var(--paint-pot-size) * .96))`
        return <span className="count-paint-pot" key={index} style={{ left, top }}>
          <Picture icon={icon} index={index} pictures={pictures} />
        </span>
      })}
    </div>
  )
}

function CollectionPanel({ panel, solved, pictures, surface, letter, showDrawCount, varyPictureSizes, wideScatter, compact }: {
  panel: CountPanel; solved: boolean; pictures?: Pictures; surface?: keyof typeof surfacePictures; letter?: string; showDrawCount?: boolean
  varyPictureSizes?: boolean
  wideScatter: boolean
  compact: boolean
}) {
  const icons = panel.contents.flatMap(({ icon, count }, index) => Array.from({ length: count }, (_, i) => ({
    icon, key: i * panel.contents.length + index,
  }))).sort((a, b) => a.key - b.key).map(({ icon }) => icon)
  if (panel.draw && solved) icons.push(...Array<CountIcon>(panel.draw.count).fill(panel.draw.icon))
  const ropeCount = solved ? panel.circle?.count ?? 0 : 0
  const pots = icons.includes('potBrush')
  const columns = panel.question ? 14 : icons.length > 60 ? 11 : icons.length > 29 ? 9 : icons.length > 16 ? 7 : icons.length > 8 ? 6 : 4
  const grid = (icons: CountIcon[], rope = false) => <div className={rope ? 'count-grid count-rope' : 'count-grid'}
    style={{ '--count-columns': columns, '--count-rows': Math.ceil(icons.length / columns) } as CSSProperties}>
    {icons.map((icon, i) => <Picture key={i} icon={icon} index={i} pictures={pictures} />)}
  </div>
  const brushRow = panel.circle?.icon === 'brush'
  const legacyBrushLayout = brushRow && panel.circleLayout?.positions.some(({ y }) => y !== .5)
  const needsPlacement = (panel.circle && panel.circleLayout?.symbolWidth == null) || legacyBrushLayout ||
    ((panel.base === 'tree' || panel.basket) && panel.fruitScale == null)
  const placed = needsPlacement ? placeCountingPanelImages(panel, createRng(icons.length * 19 + (panel.circle?.count ?? 0))) : panel
  const { applePositions, basket, basketPositions, shelf, fruitScale, circleLayout } = placed
  const savedScatter = panel.scatterLayout
  const freeScatter = icons.length > 1 && !circleLayout && !basket && !shelf && !panel.base
  const scatterLayout = pots ? undefined : freeScatter && (!savedScatter || !wideScatter && savedScatter.symbolHeight == null)
    ? scatterCountingObjects(icons.length, wideScatter ? 3 : 1.6, createRng(icons.length), wideScatter ? undefined : NARROW_COUNTING_SYMBOL_HEIGHT)
    : savedScatter
  const shelfRows = shelf && Array.from({ length: shelf.rows ?? Math.ceil(shelf.positions.length / shelf.columns) }, (_, row) => {
    const rowStart = (index: number) => shelf.rows ? Math.floor(index * shelf.positions.length / shelf.rows) : index * shelf.columns
    return shelf.positions.slice(rowStart(row), rowStart(row + 1))
  })
  const round = surface === 'round' || surface === 'bowl'
  const densePairSurface = (surface === 'rectangular' || surface === 'rug') && icons.length > PAIR_SURFACE_REFERENCE_COUNT
  const pairColumns = Math.min(9, Math.max(6, Math.ceil(icons.length / 3)))
  const densePairLayout = densePairSurface
    ? staggerCountingObjects(icons.length, pairColumns,
      createRng(Math.round((savedScatter?.positions[0]?.x ?? 0) * 1000) + icons.length))
    : undefined
  const surfaceLayout = round ? roundSurfaceLayout(icons.length)
    : surface ? densePairLayout ?? scatterLayout ?? scatterCountingObjects(icons.length, 3, createRng(icons.length))
    : undefined
  const positions = surfaceLayout ?? circleLayout ?? scatterLayout
  const panelStyle = densePairLayout ? { '--count-dense-surface-rows': densePairLayout.rows }
    : positions && (surface === 'rectangular' || surface === 'rug') ? { '--count-support-ratio': positions.columns / positions.rows }
      : undefined
  const inset = surface && !round ? .08 : 0
  const pictureScale = 1 - 2 * inset
  const symbolWidth = positions?.symbolWidth ?? .66
  const symbolHeight = positions?.symbolHeight ?? symbolWidth
  const drawQuantity = panel.draw && (showDrawCount ? panel.draw.count : /^\d+/u.exec(panel.label)?.[0])
  const answer = panel.count != null && <span className="count-answer" aria-label={solved ? String(panel.count) : 'Nombre à écrire'}>
    {solved ? panel.count : ' '}
  </span>
  return <div className="count-panel" data-large={icons.length > 29 || undefined} data-panel-question={Boolean(panel.question) || undefined}
    data-dense-surface={densePairSurface || undefined}
    style={panelStyle as CSSProperties | undefined}>
    {((letter && !applePositions) || panel.draw) && <strong className="count-panel-marker">
      {letter ?? drawQuantity}{panel.draw && <Picture icon={panel.draw.icon} pictures={pictures} />}
    </strong>}
    <div className="count-panel-visual" data-base={panel.base} data-draw={panel.draw != null || undefined}
      data-scattered={Boolean(positions) || undefined} data-canopy={Boolean(applePositions) || undefined}
      data-basket={Boolean(basket) || undefined} data-shelf={Boolean(shelf) || undefined} data-brush-row={brushRow || undefined}
      data-surface={surface}
      data-paint-pots={pots || undefined}
      data-grid={(!pots && !panel.base && !positions && !basket && !shelf && !ropeCount) || undefined}>
      {pots ? (
        <PaintPots icons={icons} pictures={pictures} compact={compact}
          seed={Math.round((savedScatter?.positions[0]?.x ?? 0) * 1000) + icons.length} />
      ) : positions ? (
        <div className="count-scatter" style={{ '--count-ratio': positions.columns / positions.rows } as CSSProperties}>
          {surface && <img className="count-surface-picture" src={COLLECTION_ART + surfacePictures[surface]} alt="" />}
          {solved && circleLayout && <div className="count-scatter-rope" style={{
            left: `${100 * circleLayout.rope.x / circleLayout.columns}%`, width: `${100 * circleLayout.rope.columns / circleLayout.columns}%`,
          }} />}
          {positions.positions.map(({ x, y }, index) => {
            const scale = varyPictureSizes ? DRAWING_SCALES[index % DRAWING_SCALES.length]! : 1
            return <span className="count-scatter-icon" key={index} style={{
              left: `${100 * (inset + pictureScale * x / positions.columns)}%`,
              top: `${100 * (inset + pictureScale * y / positions.rows)}%`,
              width: `${100 * pictureScale * symbolWidth * scale / positions.columns}%`,
              height: `${100 * pictureScale * symbolHeight * scale / positions.rows}%`,
            }}><Picture icon={icons[index]!} index={index} pictures={pictures} /></span>
          })}
        </div>
      ) : applePositions ? (
        <div className="count-tree-picture" style={{ '--fruit-scale': fruitScale ?? 1 } as CSSProperties}>
          <img src={COUNT_PICTURES.tree} alt="" />
          {applePositions.map(({ x, y }, index) => <span className="count-tree-apple" key={index}
            style={{ left: `${100 * x}%`, top: `${100 * y}%` }}><Picture icon="orchardApple" /></span>)}
          {letter && <strong className="count-tree-letter">{letter}</strong>}
        </div>
      ) : basket && basketPositions ? (
        <div className="count-basket-picture" style={{ '--fruit-scale': fruitScale ?? 1 } as CSSProperties}>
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
    {basket && answer ? <div className="count-basket-answer"><span>Il y en a</span>{answer}</div> : answer}
  </div>
}

export function CountingCollectionsView({ exercise, mode, compact = false }: { exercise: CountingCase; mode: PreviewMode; compact?: boolean }) {
  const solved = mode === 'answers'
  const supports = exercise.id === 'hiver' || exercise.id === 'paires-de-moufles' || exercise.id === 'paires-de-chaussures'
  const columns = exercise.panels.length <= 2 ? exercise.panels.length
    : exercise.id === 'bols-de-confettis' ? exercise.panels.length <= 4 ? 2 : 3
    : supports || [4, 8].includes(exercise.panels.length) || exercise.id === 'pommier-le-plus-charge' ? 2 : 3
  const street = exercise.id === 'maisons-de-la-rue'
  const wideScatter = street || exercise.panels.length === 1 && !isCountingCollectionCardTemplate(exercise.id)
  const surface = exercise.id === 'hiver' ? 'round' : exercise.id === 'paires-de-moufles' ? 'rectangular'
    : exercise.id === 'paires-de-chaussures' ? 'rug' : exercise.id === 'bols-de-confettis' ? 'bowl' : undefined
  const stackSupports = (surface === 'rectangular' || surface === 'rug') && exercise.panels.length === 2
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
    .map(lines => illustratedInstructionParts(lines, pictures, seen))
  const instructionBlock = <Instructions lines={instructions ?? []} pictures={pictures} />
  const cartonSize = exercise.eggCartonSize
  const paintTables = exercise.paintTableCount ?? (exercise.id === 'reserve-de-peinture'
    ? exercise.quantityFields?.find(({ key }) => key.endsWith(':reserve-de-peinture:tables'))?.value : undefined)
  const instructionExample = exercise.instructionPicture
    ? <img className="count-instruction-example" src={COUNT_PICTURES[exercise.instructionPicture.icon]} alt={exercise.instructionPicture.alt} />
    : cartonSize && <img className="count-instruction-example count-egg-carton"
        src={`${COLLECTION_ART}egg-carton-empty-${cartonSize}.webp`} alt={`Boîte vide avec ${cartonSize} places`} />
  return <div className="count-collections" data-counting-template={exercise.id}
    data-counting-supports={supports ? exercise.panels.length : undefined} data-stack-supports={stackSupports || undefined}>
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
              <CollectionPanel panel={panel} solved={solved} pictures={pictures} surface={surface} compact={compact}
                showDrawCount={exercise.id === 'confettis'} varyPictureSizes={exercise.id === 'dessins'} wideScatter={wideScatter}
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
