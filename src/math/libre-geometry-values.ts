import { symmetryGridPanel } from './symmetry-grid'
import { symmetryGridFigures } from './symmetry-grid-figures'
import { arrows, createTrailItem, GRID_TRAILS, SNACK_TABLE, trailLimits, updateTrail } from './reperage-games'
import { positionSceneDetails, positionSceneIds, positionSceneItem } from './position-scenes'
import { createRng } from './rng'
import { isGeometryWorkshop, CIRCLE_SHAPE_WORKSHOP, COPY_FIGURES_WORKSHOP, DESCRIPTION_WORKSHOP, POINT_CLOUD_WORKSHOP,
  RIGHT_ANGLE_WORKSHOP, SUPERPOSITION_WORKSHOP, symmetryItem, isSquareCloud, searchShapes, squaresOrRectangles, transformWorkshopPath,
  type Workshop, type WorkshopPanel, type WorkshopPath, type WorkshopPoint } from './geometry-workshop'
import { pictureDirections, positionPictures, missingArrowBoard, reperageExercises, updatedReperageVisual } from './reperage-practice'
import { mathGlossaryCompletionBank } from './glossary-banks'
import { isFigureConstructionType, shapeReasonChoices, SHAPE_REASONS, squareFromSide, type FigureConstruction } from './figure-construction'
import { schoolFigureChoices } from './figures-school'
import { control, mathObjects, numericQuestionModel } from './libre-question-values'
import { MIXED_PROPERTIES, shapePropertyItem, shapeStudyById, shapePropertyType, shapeStudies, SHAPE_PROPERTIES_REVIEW } from './shape-properties'
import type { MathItem } from './types'

const choice = (label: string, value: number, options: readonly string[]) =>
  ({ ...control(label, value, 0, options.length - 1), options })

const shapePropertyTypes = new Set(shapeStudies.map(shapePropertyType))
const editableTypes = new Set<string>([
  ...Object.values(reperageExercises).filter(type => type !== reperageExercises.quadrants),
  GRID_TRAILS, SNACK_TABLE, 'figures-nommer', 'figures-proprietes', MIXED_PROPERTIES, SHAPE_PROPERTIES_REVIEW,
])

export const hasGeometryValueEditor = (type: string) => editableTypes.has(type) || shapePropertyTypes.has(type) ||
  isFigureConstructionType(type) || isGeometryWorkshop(type) || Boolean(mathGlossaryCompletionBank(type))

function workshopEditor(item: MathItem, activity: Workshop, type: string) {
  const model = numericQuestionModel(item, true)
  const update = (panels: WorkshopPanel[], answer = item.answer, clues = activity.clues) =>
    ({ geometryWorkshop: { ...activity, panels, clues }, answer })
  const { panels } = activity
  const n = panels.length
  if (activity.symmetryCard && panels[0]?.shape != null && panels[0].grid) {
    const panel = panels[0]
    const names = symmetryGridFigures.map(({ label }, i) => `${i + 1}. ${label}`)
    return model([
      choice('Silhouette', panel.shape!, names),
      choice('Orientation', (panel.angle ?? 0) / 90, ['Départ', 'Quart de tour', 'Demi-tour', 'Trois quarts de tour']),
    ], ([shape, turns]) => symmetryItem(symmetryGridPanel(shape!, turns), 'tracer'))
  }
  if (type === POINT_CLOUD_WORKSHOP) {
    const controls = panels.flatMap((panel, index) => panel.points?.flatMap(([x, y], i) => [
      control(`Constellation ${index + 1} · point ${i + 1} · X`, x, 3, 97),
      control(`Constellation ${index + 1} · point ${i + 1} · Y`, y, 3, 97),
    ]) ?? [])
    let offset = 0
    const groups = panels.map(panel => Array.from({ length: 2 * (panel.points?.length ?? 0) }, () => offset++))
    return model(controls, values => {
      const updated = panels.map((panel, i) => {
        const points: WorkshopPath = (panel.points ?? []).map((_, position) => [
          values[groups[i]![position * 2]!]!, values[groups[i]![position * 2 + 1]!]!,
        ])
        if (new Set(points.map(String)).size !== points.length) return undefined
        const solution = squaresOrRectangles(points, true)
        if (!isSquareCloud(points, solution)) return undefined
        return { ...panel, points, solution, solutionLabel: '3 carrés' }
      })
      return updated.every(panel => panel !== undefined) ? update(updated, updated.map(panel => panel.solutionLabel).join(' · '))
        : 'Gardez des points distincts, trois carrés possibles et au moins un point inutilisé dans chaque nuage.'
    }, { label: 'Constellation', title: 'Constellations', groups })
  }
  if (type === COPY_FIGURES_WORKSHOP && panels[0]?.paths) {
    const paths = panels[0].paths
    const bounds = paths.map(path => [Math.min(...path.map(p => p[0])), Math.min(...path.map(p => p[1])),
      Math.max(...path.map(p => p[0])), Math.max(...path.map(p => p[1]))])
    return model(bounds.flatMap(([left, top, right, bottom], i) => [
      { ...control(`Figure ${i + 1} · départ horizontal`, left!, 0, 100 - right! + left!), step: 5 },
      { ...control(`Figure ${i + 1} · départ vertical`, top!, 0, 60 - bottom! + top!), step: 5 },
    ]), values => {
      if (values.some(value => value % 5)) return 'Placez chaque sommet sur un croisement du quadrillage.'
      const next = paths.map((path, i) => path.map(([x, y]): WorkshopPoint =>
        [x + values[i * 2]! - bounds[i]![0]!, y + values[i * 2 + 1]! - bounds[i]![1]!]))
      const boxes = bounds.map(([left, top, right, bottom], i) => ({
        x: values[i * 2]!, y: values[i * 2 + 1]!, w: right! - left!, h: bottom! - top!,
      }))
      if (boxes.some((a, i) => boxes.slice(i + 1).some(b =>
        a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y))) {
        return 'Espacez les figures pour qu’elles restent lisibles.'
      }
      return update([{ ...panels[0]!, paths: next }, { ...panels[1]!, solution: next }])
    }, mathObjects('Figure', 'Figures', paths.length, 2))
  }
  if (type === CIRCLE_SHAPE_WORKSHOP && activity.variant && panels.every(panel => panel.shape !== undefined)) {
    const shapes = searchShapes(activity.variant)
    const name = (index: number) => {
      const shape = shapes[index]!
      if (shape.name) return shape.name.replace('.', ',')
      const noun = activity.variant === 'cercles' ? shape.selected ? 'Cercle' : shape.closed ? 'Contour fermé' : 'Contour ouvert'
        : shape.path.length === 3 ? shape.selected ? 'Triangle rectangle' : 'Autre triangle' : shape.selected ? 'Forme attendue' : 'Autre quadrilatère'
      return `${noun} ${index + 1}`
    }
    const available = panels.map(panel => shapes.flatMap((shape, index) => shape.selected === Boolean(panel.selected) ? [index] : []))
    return model(panels.flatMap((panel, i) => [
      choice('Forme ' + (i + 1), available[i]!.indexOf(panel.shape!), available[i]!.map(name)),
      control('Rotation (°)', panel.angle ?? 0, -180, 180),
      control('Taille (%)', Math.round((panel.scale ?? 1) * 100), 55, 125),
    ]), (values, position) => {
      const i = Math.floor(position / 3)
      const [choiceIndex, angle, size] = values.slice(i * 3, i * 3 + 3)
      const shape = available[i]![choiceIndex!]!
      const { path, selected, closed } = shapes[shape!]!
      const scale = size! / 100
      const next = panels.with(i, { ...panels[i], shape, angle, scale, selected, closed, paths: [transformWorkshopPath(path, angle, scale)],
        ...(!closed && { fill: undefined, outline: true }) })
      const total = next.filter(panel => panel.selected).length
      if (!total) return 'Gardez au moins une figure à entourer.'
      return update(next, `${total} figure${total === 1 ? '' : 's'} à entourer.`)
    }, mathObjects('Figure', 'Figures', n, 3))
  }
  if (type === RIGHT_ANGLE_WORKSHOP && panels.every(panel => panel.choice !== undefined && panel.paths?.[0]?.length === 3)) {
    const angles = panels.map(({ paths }) => {
      const [a, origin, b] = paths![0]!
      const arg = (point: WorkshopPoint) => Math.atan2(point[1] - origin![1], point[0] - origin![0]) * 180 / Math.PI
      const start = arg(a!)
      return { rotation: Math.round(start), angle: Math.round((arg(b!) - start + 360) % 360) }
    })
    return model(angles.flatMap(({ angle, rotation }, i) => [
      control(`Angle ${i + 1} (°)`, angle, 5, 175), control('Orientation (°)', rotation, -180, 180),
    ]), values => {
      const next = panels.map((panel, i) => {
        const angle = values[i * 2]!
        const rotation = values[i * 2 + 1]!
        const radians = angle * Math.PI / 180
        const path = transformWorkshopPath([[31, 0], [0, 0], [32 * Math.cos(radians), 32 * Math.sin(radians)]], rotation)
        return { ...panel, paths: [path], choice: angle === 90,
          mark: { kind: 'right' as const, path, indices: angle === 90 ? [1] : [] } }
      })
      return update(next, next.map(panel => panel.choice ? 'oui' : 'non').join(' · '))
    }, mathObjects('Angle', 'Angles', n, 2))
  }
  if (type === DESCRIPTION_WORKSHOP && activity.clues) {
    return model(panels.map((panel, i) => choice(`Lettre de la figure ${i + 1}`, panels.findIndex(p => p.label === panel.label),
      panels.map((_, index) => String.fromCharCode(65 + index)))), (values, i) => {
      const existing = panels.map(panel => panel.label!)
      const first = existing[i]!
      const label = String.fromCharCode(65 + values[i]!)
      const swap = (value: string) => value === first ? label : value === label ? first : value
      const clues = activity.clues!.map(clue => ({ ...clue, answer: swap(clue.answer) }))
      return update(panels.map(panel => ({ ...panel, label: swap(panel.label!) })), clues.map(clue => clue.answer).join(' · '), clues)
    })
  }
  const modelScale = panels[0]?.scale ?? 1
  const radius = type === SUPERPOSITION_WORKSHOP ? Math.max(1, ...panels.flatMap(panel =>
    panel.paths?.flatMap(path => path.map(([x, y]) => Math.hypot(x - 50, y - 50))) ?? [])) : undefined
  const modelSizeControl = radius === undefined ? [] : [
    control('Taille du modèle (%)', Math.round(modelScale * 100), 50, Math.min(125, Math.floor(47 * modelScale * 100 / radius))),
  ]
  return model([...modelSizeControl, ...panels.map((panel, i) => panel.grid
    ? choice(`Orientation de la figure ${i + 1}`, (panel.angle ?? 0) / 90, ['Départ', 'Quart de tour', 'Demi-tour', 'Trois quarts de tour'])
    : control(`Orientation de la figure ${i + 1} (°)`, panel.angle ?? 0, -180, 180))], (values, position) => {
    if (modelSizeControl.length && position === 0) {
      const scale = values[0]! / 100
      const ratio = scale / modelScale
      const resize = (path: WorkshopPath) => path.map(([x, y]): WorkshopPoint =>
        [50 + (x - 50) * ratio, 50 + (y - 50) * ratio])
      return update(panels.map((panel, i) => ({
        ...panel, scale: i === 0 ? scale : panel.scale,
        paths: panel.paths?.map(resize), points: panel.points && resize(panel.points),
      })))
    }
    const i = position - modelSizeControl.length
    const panel = panels[i]!
    const angle = values[position]! * (panel.grid ? 90 : 1)
    const rotate = (path: WorkshopPath) => transformWorkshopPath(path.map(([x, y]) => [x - 50, y - 50]), angle - (panel.angle ?? 0))
    const marks = [
      ...(panel.paths ?? []), ...(panel.solution ?? []), ...(panel.points ? [panel.points] : []), ...(panel.target ? [[panel.target]] : []),
    ].flatMap(rotate)
    const ratio = Math.min(1, 47 / Math.max(1, ...marks.flatMap(([x, y]) => [Math.abs(x - 50), Math.abs(y - 50)])))
    const fit = (path: WorkshopPath): WorkshopPath => rotate(path).map(([x, y]) => [50 + (x - 50) * ratio, 50 + (y - 50) * ratio])
    if (panel.grid && ratio < 1) return 'La figure doit rester entière sur le quadrillage.'
    return update(panels.with(i, { ...panel, angle, paths: panel.paths?.map(fit), solution: panel.solution?.map(fit),
      points: panel.points && fit(panel.points), target: panel.target && fit([panel.target])[0],
      mark: panel.mark && { ...panel.mark, path: fit(panel.mark.path) } }))
  })
}

function constructionControls(item: MathItem, figure: FigureConstruction) {
  const model = numericQuestionModel(item, true)
  const update = (figureConstruction: FigureConstruction) => ({ figureConstruction })
  if (figure.kind === 'grid') {
    const columns = figure.columns ?? 23, rows = figure.rows ?? 26
    const sides = figure.squares.map(points => points.slice(0, 2))
    return model(sides.flatMap(([a, b], i) => [
      control(`Carré ${i + 1} · X du départ`, a![0], 0, columns - 1), control(`Y du départ`, a![1], 0, rows - 1),
      control(`X de la fin`, b![0], 0, columns - 1), control(`Y de la fin`, b![1], 0, rows - 1),
    ]), (values, position) => {
      const i = Math.floor(position / 4)
      const [a, b, c] = figure.squares[i]!
      const sign = (b![0] - a![0]) * (c![1] - b![1]) - (b![1] - a![1]) * (c![0] - b![0])
      const [x, y, u, v] = values.slice(i * 4, i * 4 + 4)
      if (x === u && y === v) return 'Le segment doit relier deux points distincts.'
      const square = squareFromSide([[x!, y!], [u!, v!]], Math.sign(sign) || 1)
      return square.every(([x, y]) => x >= 0 && x < columns && y >= 0 && y < rows)
        ? update({ ...figure, squares: figure.squares.with(i, square) }) : 'Le carré doit rester dans le quadrillage.'
    }, mathObjects('Carré', 'Carrés', sides.length, 4))
  }
  const [x, y] = figure.points[0]!
  return model([
    control('Position horizontale du premier sommet', Math.round(x), 4, 96),
    control('Position verticale du premier sommet', Math.round(y), 4, 52),
    control('Nombre de côtés déjà dessinés', figure.visibleSides, 1, figure.points.length - 1),
  ], ([horizontal, vertical, visible], position) => {
    const dx = position === 0 ? horizontal! - Math.round(x) : 0
    const dy = position === 1 ? vertical! - Math.round(y) : 0
    const points = figure.points.map(([x, y]): WorkshopPoint => [x + dx, y + dy])
    if (points.some(([x, y]) => x < 2 || x > 98 || y < 2 || y > 53)) return 'Gardez toute la figure dans le cadre.'
    const prompt = !figure.cloud && visible !== figure.visibleSides
      ? (item.prompt ?? '').replace(/(?:le côté|les deux côtés) qui manqu(?:e|ent)/u,
        figure.points.length - visible! === 1 ? 'le côté qui manque' : 'les côtés qui manquent') : item.prompt
    return { ...update({ ...figure, points, visibleSides: visible!,
      cloud: figure.cloud && { ...figure.cloud, x: figure.cloud.x + dx, y: figure.cloud.y + dy },
      target: figure.target && { ...figure.target, x: figure.target.x + dx, y: figure.target.y + dy } }), prompt }
  })
}

export function geometryValueEditor(item: MathItem, type: string) {
  const model = numericQuestionModel(item, true)
  if (item.geometryWorkshop) return workshopEditor(item, item.geometryWorkshop, type)
  if (item.figureConstruction) return constructionControls(item, item.figureConstruction)
  if (item.trail) {
    const trail = item.trail
    const board = Number(trail.variant === 'damier')
    const directions = ['Haut', 'Droite', 'Bas', 'Gauche']
    return numericQuestionModel(item)([
      control('Colonnes', trail.width, ...trailLimits.columns),
      control('Lignes', trail.height, ...trailLimits.rows),
      control('Nombre de flèches', trail.steps.length, ...trailLimits.arrows),
      control('Départ horizontal', trail.start[0], 0, trail.width - board),
      control('Départ vertical', trail.start[1], 0, trail.height - board),
      ...trail.steps.map((arrow, i) => choice('Direction ' + (i + 1), arrows.indexOf(arrow), directions)),
    ], ([width, height, length, x, y, ...steps], position) => {
      if (position >= 3) return updateTrail(trail, [x!, y!], steps.map(index => arrows[index]!))
      const seed = trail.steps.reduce((code, arrow) => (code * 5 + arrows.indexOf(arrow) + 1) | 0, x! * 31 + y!)
      return createTrailItem(trail.variant, createRng(seed + position * 7919 + [width!, height!, length!][position]!),
        { width, height, length })
    })
  }
  if (item.snackTable) {
    const snack = item.snackTable
    const names = snack.seats.toSorted((a, b) => a.localeCompare(b, 'fr'))
    return model(snack.seats.map((name, i) => choice('Prénom à la place ' + (i + 1), names.indexOf(name), names)), (values, i) => {
      const name = names[values[i]!]!, previous = snack.seats[i]!
      const seats = snack.seats.map((old, index) => index === i ? name : old === name ? previous : old)
      const clues = snack.clues.map(clue => clue.replace(/\p{L}+/gu, word =>
        word === name ? previous : word === previous ? name : word))
      return { snackTable: { ...snack, seats, clues }, answer: seats[snack.goal]! }
    })
  }
  if (item.reperageVisual) {
    const visual = item.reperageVisual
    if (visual.kind === 'position-scene') {
      const count = visual.questionIds?.length ?? 3
      return model([choice('Scène', positionSceneIds.indexOf(visual.id), positionSceneIds.map(id => positionSceneDetails(id).title))],
        ([index]) => positionSceneItem(positionSceneIds[index!]!, createRng(index! + 1), visual.format, count))
    }
    if (visual.kind === 'positions') {
      const ids = Object.keys(positionPictures) as (keyof typeof positionPictures)[]
      const names = ids.map(id => positionPictures[id].name)
      const direction = pictureDirections.findIndex(label => item.prompt?.includes(label))
      return model([
        choice('Objet du milieu', ids.indexOf(visual.center), names),
        ...visual.neighbors.map((id, i) => choice('Objet ' + pictureDirections[i], ids.indexOf(id), names)),
        choice('Position demandée', direction, pictureDirections),
      ], ([center, ...values], position) => {
        const prior = [visual.center, ...visual.neighbors]
        const objects = [ids[center!]!, ...values.slice(0, 4).map(i => ids[i]!)]
        const duplicate = objects.findIndex((id, i) => i !== position && id === objects[position])
        if (duplicate !== -1 && position < 5) objects[duplicate] = prior[position]!
        return updatedReperageVisual(item, type, { ...visual, center: objects[0]!, neighbors: objects.slice(1) }, values[4])
      })
    }
    if (visual.kind === 'arrows') {
      const start = visual.cells[0]!
      return model([
        control('Colonne de départ', start.x + 1, 1, missingArrowBoard.columns),
        control('Ligne de départ', start.y + 1, 1, missingArrowBoard.rows),
        control('Numéro de la flèche cachée', visual.missing + 1, 1, visual.steps.length),
        ...visual.steps.map((arrow, i) => choice('Flèche ' + (i + 1), arrows.indexOf(arrow), arrows)),
      ], ([column, row, missing, ...steps]) => updatedReperageVisual(item, type, { ...visual,
        cells: [{ x: column! - 1, y: row! - 1 }], missing: missing! - 1, steps: steps.map(i => arrows[i]!),
      }))
    }
    const positive = type === reperageExercises.positiveAxes
    return model(visual.scene.marks.flatMap(({ x, y, label }) => [
      control('Abscisse de ' + label, x, positive ? 0 : -4, positive ? 8 : 4),
      control('Ordonnée de ' + label, y, positive ? 0 : -4, positive ? 8 : 4),
    ]), values => updatedReperageVisual(item, type, { ...visual,
      scene: { ...visual.scene, marks: visual.scene.marks.map((mark, i) => ({ ...mark, x: values[i * 2]!, y: values[i * 2 + 1]! })) },
    }))
  }
  if (item.glossary?.completeTerm) {
    const bank = mathGlossaryCompletionBank(type)
    if (!bank) return
    const index = bank.findIndex(entry => entry.id === item.glossary?.sourceId || entry.term === item.glossary?.term)
    return model([choice('Mot à retrouver', Math.max(0, index), bank.map(entry => entry.term))], ([i]) => {
      const entry = bank[i!]!
      return { glossary: { ...item.glossary!, sourceId: entry.id, term: entry.term, definition: entry.definition }, answer: entry.term }
    })
  }
  if (type === SHAPE_PROPERTIES_REVIEW) {
    const i = shapeStudies.findIndex(study => study.name === item.answer)
    return model([choice('Forme à deviner', i, shapeStudies.map(study => study.name))],
      ([index]) => ({ prompt: shapeStudies[index!]!.clue, answer: shapeStudies[index!]!.name }))
  }
  const figureChoices = schoolFigureChoices(type)
  const mixed = type === MIXED_PROPERTIES
  const study = mixed ? shapeStudyById.get(item.propertyShape ?? '') : shapeStudies.find(study => shapePropertyType(study) === type)
  const appearance = item.figureAppearance ?? { angle: 0, scale: mixed ? 1 : .85, color: '#303b45', proportion: .7 }
  if (type === SHAPE_REASONS && item.figure) {
    const target = item.shapeReasonTarget ?? 'square'
    const options = shapeReasonChoices(target)
    const active = options.findIndex(option => option.kind === item.figure)
    if (active < 0) return
    return model([choice('Figure observée', active, options.map(option => option.kind === 'rhombus' ? 'Losange'
      : option.kind === 'trapezoid' ? 'Trapèze' : option.kind === 'parallelogram' ? 'Parallélogramme'
        : option.kind === 'rectangle' ? 'Rectangle' : 'Triangle')),
    control('Orientation (°)', appearance.angle, -180, 180), control('Taille (%)', Math.round(appearance.scale * 100), 35, 100)],
    ([n, angle, scale]) => ({ figure: options[n!]!.kind, answer: options[n!]!.reason,
      figureAppearance: { ...appearance, angle: angle!, scale: scale! / 100 } }))
  }
  if (item.figure && (figureChoices.length || study)) {
    const active = figureChoices.findIndex(({ item: option }) => option.answer === item.answer)
    const options = mixed && study ? [choice('Forme', shapeStudies.indexOf(study), shapeStudies.map(option => option.name))]
      : active < 0 ? [] : [choice('Forme', active, figureChoices.map(option => option.label))]
    const facts = study && item.propertyLines?.map(line => choice('Propriété à demander', study.facts.findIndex(([label]) => label === line.label),
      study.facts.map(([label]) => label))) || []
    return model([...options, control('Orientation (°)', appearance.angle, -180, 180),
      control('Taille (%)', Math.round(appearance.scale * 100), 35, 100), ...facts], (values, position) => {
      if (mixed && position === 0) {
        const selected = shapeStudies[values[0]!]!
        if (selected === study) return item
        return shapePropertyItem(selected, item.propertyLimit ?? item.propertyLines?.length ?? 4)
      }
      const next = !mixed && options.length ? figureChoices[values[0]!]!.item : item
      const keys = values.slice(options.length + 2)
      if (study && new Set(keys).size !== keys.length) return 'Choisissez des propriétés différentes.'
      const propertyLines = study ? keys.map(i => {
        const [label, answer] = study.facts[i!]!
        return { label, answer }
      }) : next.propertyLines
      return { ...next, propertyLines, figureAppearance: {
        ...appearance, angle: values[options.length]!, scale: values[options.length + 1]! / 100,
      }, answer: study ? propertyLines!.map(line => `${line.label} : ${line.answer}`).join(' · ') : next.answer,
        ...(position !== 0 && !study && { figure: item.figure, dims: item.dims }),
      }
    })
  }
}
