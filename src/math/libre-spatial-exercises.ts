import { fmt } from './column-arith'
import { MEASUREMENT_RULER, RULER_ANSWER_UNITS, RULER_LENGTHS_CM, rulerSegmentCalculation, TRANSLATION_GRID, translatePoint } from './guided-practice'
import { isMeasurementScaleType } from './measurement-practice'
import { CFR_GRID, cfrPrompt, cfrSolution, transformedPoint, type CfrGuidedPractice } from './cfr-guided-practice'
import type { MathEditorModel } from './libre-constructions'
import { control, mathObjects, numericQuestionModel } from './libre-question-values'
import { realMapGrid, realMapPlan } from './real-map-catalog'
import { mapPracticeItem } from './real-map-practice'
import { editQuadrantMark, geometryPractice } from './geometry-curriculum-practice'
import { reperageExercises } from './reperage-practice'
import {
  cameraLetters, editLandmarkRoute, getSpatialMap, mapCellCode,
} from './spatial-practice'
import {
  ASSEMBLE_SOLID_PLAN, choiceLetter, COMPARE_SOLID_PLANS, COMPLETE_SOLID_PLAN, gridCode, spatialQuestionWithPayload, symbolNames, solidViewNames, solidViews, upgradeLegacySolid,
  cubeView, type Board, type Camera, type ViewingSide,
} from './spatial-reasoning'
import type { MathItem, SpatialCamera } from './types'
import { TOWN_MAP, isTownMapReliefQuestion, townLandmarks, townLandmarkIds, townMapItem } from './town-map'
import { townReliefPointIds } from './town-map-relief'
import { PARK_PERIMETER, parkIsSquare, parkPerimeterItem, parkSideName, validParkPerimeter, type ParkPerimeter } from './park-perimeter'
import { parkScene } from './park-perimeter-scenes'

const TYPES = new Set([
  'figures-points-de-vue', 'figures-vues-solide', 'figures-plan-piles', 'figures-solide-depuis-vues',
  'vues-solides-cote', 'vues-solides-dessus', 'vues-solides-fleches', 'vues-solides-dessiner', 'vues-solides-assembler',
  COMPLETE_SOLID_PLAN, ASSEMBLE_SOLID_PLAN, COMPARE_SOLID_PLANS,
  'mesures-lire-segment', MEASUREMENT_RULER, 'mesures-addition-longueurs', 'mesures-lire-instrument', 'mesures-etalon',
  'aires-perimetre-rectangle-guide', 'aires-composees-quadrillage', 'aires-perimetres-comparer',
  'reperage-plan-trajet-court', 'reperage-plan-orientation', 'reperage-plan-cases', 'reperage-plan-sion',
  TOWN_MAP,
  PARK_PERIMETER,
  'reperage-grille-carree', 'reperage-grille-rectangulaire', 'reperage-grille-oblique', 'reperage-grille-circulaire',
  geometryPractice.coordinates, reperageExercises.quadrants,
  'transformations-translation-guidee', 'transformations-rotation-guidee', 'transformations-axiale-guidee',
  'transformations-centrale-guidee',
])

export function isSpatialLibreExercise(type: string) { return TYPES.has(type) || isMeasurementScaleType(type) }

const choice = (label: string, value: number, options: readonly string[]) =>
  ({ ...control(label, value, 0, options.length - 1), options })

export function spatialExerciseEditor(item: MathItem, type: string): MathEditorModel | undefined {
  const model = numericQuestionModel(item, true)
  const scene = item.coordScene
  if (scene?.variant === 'axes' && item.coordQuestions && (type === geometryPractice.coordinates || type === reperageExercises.quadrants)) {
    const xMin = -(scene.originCol ?? 0), yMin = -(scene.originRow ?? 0)
    const controls = scene.marks.flatMap(({ x, y }) => [
      control('Abscisse', x, xMin + 1, xMin + scene.cols - 1),
      control('Ordonnée', y, yMin + 1, yMin + scene.rows - 1),
    ])
    return model(controls, (values, position) => {
      const index = Math.floor(position / 2)
      return editQuadrantMark(item, index, values[index * 2]!, values[index * 2 + 1]!, type === reperageExercises.quadrants)
    }, mathObjects('Point', 'Coordonnées des points', scene.marks.length, 2))
  }
  if (item.townMap) {
    const { questions, sceneId, presentation, reliefOrder } = item.townMap
    const names = townLandmarkIds.map(id => townLandmarks[id].name)
    const controls: ReturnType<typeof choice>[] = []
    const groups = questions.map(question => {
      const index = controls.length
      if (isTownMapReliefQuestion(question)) {
        if (question.kind === 'altitude') {
          controls.push(choice('Point', townReliefPointIds.indexOf(question.point), townReliefPointIds))
          return [index]
        }
        controls.push(choice('Premier point', townReliefPointIds.indexOf(question.from), townReliefPointIds),
          choice('Second point', townReliefPointIds.indexOf(question.to), townReliefPointIds))
        return [index, index + 1]
      }
      if ('place' in question) {
        controls.push(choice('Lieu', townLandmarkIds.indexOf(question.place), names))
        return [index]
      }
      controls.push(choice('Départ', townLandmarkIds.indexOf(question.from), names),
        choice('Arrivée', townLandmarkIds.indexOf(question.to), names))
      return [index, index + 1]
    })
    return model(controls, (values) => {
      const next = questions.map((question, index) => {
        const [first, second] = groups[index]!
        if (isTownMapReliefQuestion(question)) {
          const point = townReliefPointIds[values[first!]!]!
          return question.kind === 'altitude' ? { ...question, point }
            : { ...question, from: point, to: townReliefPointIds[values[second!]!]! }
        }
        const place = townLandmarkIds[values[first!]!]!
        return 'place' in question ? { ...question, place }
          : { ...question, from: place, to: townLandmarkIds[values[second!]!]! }
      })
      if (next.some(question => 'from' in question && question.from === question.to)) return 'Choisissez deux lieux différents.'
      return townMapItem(next, sceneId, presentation, reliefOrder)
    }, { groups, label: 'Question', title: 'Questions du plan' })
  }
  if (item.parkPerimeter) {
    const practice = item.parkPerimeter
    const field = (label: string, value: number, max = 300) => control(label, value, .01, max, false)
    const apply = (next: ParkPerimeter) => validParkPerimeter(next) ?? parkPerimeterItem(next)
    switch (practice.kind) {
      case 'bassin':
        return model([field(practice.known === 'rayon' ? 'Rayon (m)' : 'Diamètre (m)', practice.measure)],
          ([measure]) => apply({ ...practice, measure: measure! }))
      case 'largeur':
        if (parkIsSquare(practice)) return model([field('Périmètre (m)', practice.perimeter, 1200)],
          ([perimeter]) => apply({ ...practice, perimeter: perimeter! }))
        return model([field('Longueur (m)', practice.length), field('Périmètre (m)', practice.perimeter, 1200)],
          ([length, perimeter]) => apply({ ...practice, length: length!, perimeter: perimeter! }))
      case 'jardin':
        return model([field('Longueur AB (m)', practice.length), field('Longueur FA (m)', practice.width),
          field('Longueur BC (m)', practice.upperSide), field('Longueur CD (m)', practice.notch)],
        ([length, width, upperSide, notch]) => apply({ ...practice, length: length!, width: width!, upperSide: upperSide!, notch: notch! }))
      case 'cloture':
        if (parkIsSquare(practice)) return model([field('Côté (m)', practice.length), field('Entrée (m)', practice.entrance)],
          ([side, entrance]) => apply({ ...practice, length: side!, width: side!, entrance: entrance! }))
        return model([field('Longueur (m)', practice.length), field('Largeur (m)', practice.width), field('Entrée (m)', practice.entrance)],
          ([length, width, entrance]) => apply({ ...practice, length: length!, width: width!, entrance: entrance! }))
      case 'terrain':
        if (parkIsSquare(practice)) return model([field('Côté (m)', practice.length)],
          ([side]) => apply({ ...practice, length: side!, width: side! }))
        return model([field('Longueur (m)', practice.length), field('Largeur (m)', practice.width)],
          ([length, width]) => apply({ ...practice, length: length!, width: width! }))
      case 'compose':
        return model([field('Pas horizontal (m)', practice.horizontal, 50), field('Pas vertical (m)', practice.vertical, 50)],
          ([horizontal, vertical]) => apply({ ...practice, horizontal: horizontal!, vertical: vertical! }))
      case 'polygone': {
        const scene = parkScene(practice.sceneId)
        if (scene?.kind !== 'polygone') return
        return model(practice.measures.map((length, slot) => {
          const names = scene.slots.flatMap((assignment, index) => assignment === slot ? [parkSideName(index, scene.points.length)] : [])
          return field(`${names.length === 1 ? 'Côté' : 'Côtés'} ${names.join(', ')} (m)`, length)
        }), measures => apply({ ...practice, measures }))
      }
      case 'partage':
        return model([field('Longueur A (m)', practice.lengthA), field('Longueur B (m)', practice.lengthB),
          field('Côté commun (m)', practice.width)],
        ([lengthA, lengthB, width]) => apply({ ...practice, lengthA: lengthA!, lengthB: lengthB!, width: width! }))
      case 'demi-cercle':
        return model([field('Diamètre (m)', practice.diameter)], ([diameter]) => apply({ ...practice, diameter: diameter! }))
    }
  }
  if (item.rulerSegment) {
    const segment = item.rulerSegment
    const unit = segment.unit ?? ((item.prompt ?? '').includes('en mm') ? 'mm' : 'cm')
    const rulerLength = segment.rulerLengthCm ?? 10
    const maxMm = rulerLength * 10
    const fields = [control('Départ sur la règle (mm)', segment.startMm, 0, maxMm - 1),
      control('Arrivée sur la règle (mm)', segment.endMm, 1, maxMm)]
    return model(segment.unit ? [...fields,
      { ...control('Unité de réponse', RULER_ANSWER_UNITS.indexOf(unit), 0, 2), options: [...RULER_ANSWER_UNITS] },
      { ...control('Longueur de la règle', RULER_LENGTHS_CM.indexOf(rulerLength), 0, 2), options: RULER_LENGTHS_CM.map(cm => cm + ' cm') },
    ] : fields, ([startMm, endMm, choice, size]) => {
      if (startMm! >= endMm!) return 'Placez l’arrivée après le départ sur la règle.'
      const nextUnit = choice == null ? unit : RULER_ANSWER_UNITS[choice]!
      const rulerLengthCm = size == null ? undefined : RULER_LENGTHS_CM[size]!
      if (rulerLengthCm && endMm! > rulerLengthCm * 10) return 'Placez l’arrivée avant la fin de la règle.'
      const rulerSegment = { ...segment, startMm: startMm!, endMm: endMm!,
        ...(segment.unit && { unit: nextUnit, rulerLengthCm }) }
      return { rulerSegment, answer: rulerSegmentCalculation(rulerSegment.startMm, rulerSegment.endMm, nextUnit) }
    })
  }
  if (item.lengthPractice) {
    const { cm, mm } = item.lengthPractice
    return model([control('Première longueur (cm)', cm, 1, 99), control('Deuxième longueur (mm)', mm, 1, 99)], ([cm, mm]) =>
      ({ lengthPractice: { cm: cm!, mm: mm! }, answer: `${cm! * 10} mm + ${mm} mm = ${cm! * 10 + mm!} mm.` }))
  }
  if (item.measureScale) {
    const scale = item.measureScale
    return model([control(`Valeur d’un pas (${scale.unit})`, scale.step, 0.1, 1000, false),
      control('Graduation pointée', scale.tick, 1, 8)], ([step, tick]) =>
      ({ measureScale: { ...scale, step: step!, tick: tick! }, answer: `${fmt(step! * tick!)} ${scale.unit}` }))
  }
  if (item.lengthUnits) {
    return model([control('Bande A (étalons)', item.lengthUnits.a, 1, 10), control('Bande B (étalons)', item.lengthUnits.b, 1, 10)], ([a, b]) =>
      ({ lengthUnits: { a: a!, b: b! }, answer: `A : ${a} · B : ${b} · A ${a === b ? '=' : a! < b! ? '<' : '>'} B` }))
  }
  if (item.rectangleMeasures) {
    const rectangle = item.rectangleMeasures
    return model([control('Longueur du rectangle', rectangle.length, 1, 8), control('Largeur du rectangle', rectangle.width, 1, 8)], ([length, width]) =>
      ({ rectangleMeasures: { ...rectangle, length: length!, width: width! }, answer: `${2 * (length! + width!)} cm · ${length! * width!} cm²` }))
  }
  if (item.areaFigures?.[0]) {
    const a = item.areaFigures[0]
    const b = item.areaFigures[1]
    if (a.cut) {
      return model([control('Largeur de la figure', a.width, 2, 10), control('Hauteur de la figure', a.height, 2, 10),
        control('Largeur du coin retiré', a.cut.width, 1, 9), control('Hauteur du coin retiré', a.cut.height, 1, 9)], ([w, h, cw, ch]) => {
        if (cw! >= w! || ch! >= h!) return 'Le coin découpé doit être plus petit que le rectangle.'
        const area = w! * h! - cw! * ch!
        return {
          areaFigures: [{ width: w!, height: h!, cut: { width: cw!, height: ch! } }],
          answer: `${w} × ${h} − ${cw} × ${ch} = ${area} cm². Autre calcul : ${w! - cw!} × ${ch} + ${w} × ${h! - ch!} = ${area} cm².`,
        }
      })
    }
    if (b) {
      return model([control('Largeur A', a.width, 1, 10), control('Hauteur A', a.height, 1, 10),
        control('Largeur B', b.width, 1, 10), control('Hauteur B', b.height, 1, 10)], ([w, h, x, y]) => {
        const areaA = w! * h!, areaB = x! * y!
        const perA = 2 * (w! + h!), perB = 2 * (x! + y!)
        return {
          areaFigures: [{ width: w!, height: h! }, { width: x!, height: y! }],
          answer: `A : ${areaA} cm² et ${perA} cm. B : ${areaB} cm² et ${perB} cm. ${areaA === areaB ? 'Même aire' : 'Aires différentes'}, ${perA === perB ? 'même périmètre' : 'périmètres différents'}.`,
        }
      })
    }
  }
  if (item.translationPractice) {
    const p = item.translationPractice
    return model([control('Déplacement horizontal', p.vector[0], -10, 10), control('Déplacement vertical', p.vector[1], -6, 6)], ([dx, dy]) => {
      const vector = [dx!, dy!] as const
      const images = p.figure.map((point) => translatePoint(point, vector))
      if ((!dx && !dy) || images.some(([x, y]) => x < 0 || y < 0 || x > TRANSLATION_GRID.columns || y > TRANSLATION_GRID.rows)) {
        return 'Déplacez la figure vers un emplacement visible sur le quadrillage.'
      }
      return { translationPractice: { ...p, vector },
        answer: images.map(([x, y], i) => `${'ABC'[i]}′ (${x} ; ${TRANSLATION_GRID.rows - y})`).join(' · ') }
    })
  }
  const practice = item.cfrGuided
  if (practice?.kind === 'rotation' || practice?.kind === 'axiale' || practice?.kind === 'centrale') {
    const orientation = practice.kind === 'rotation' ? choice('Sens du quart de tour', Number(!practice.clockwise), ['Horaire', 'Antihoraire'])
      : practice.kind === 'axiale' ? choice('Axe de symétrie', Number(practice.horizontal), ['Vertical', 'Horizontal']) : undefined
    const coords = practice.points.flatMap(([x, y], i) => [
      control(`Colonne de ${'ABC'[i]}`, x, 0, CFR_GRID.columns),
      control(`Ligne de ${'ABC'[i]}`, y, 0, CFR_GRID.rows),
    ])
    return model(orientation ? [orientation, ...coords] : coords, (values) => {
      const start = orientation ? 1 : 0
      const points = practice.points.map((_, i) => [values[i * 2 + start]!, values[i * 2 + start + 1]!] as const)
      const [a, b, c] = points
      if (!a || !b || !c || (b[0] - a[0]) * (c[1] - a[1]) === (b[1] - a[1]) * (c[0] - a[0])) {
        return 'Les trois sommets doivent former un triangle.'
      }
      const p: CfrGuidedPractice = { ...practice, points,
        clockwise: practice.kind === 'rotation' ? values[0] === 0 : practice.clockwise,
        horizontal: practice.kind === 'axiale' ? values[0] === 1 : practice.horizontal }
      if (points.some((point) => {
        const [x, y] = transformedPoint(point, p)
        return x < 0 || y < 0 || x > CFR_GRID.columns || y > CFR_GRID.rows
      })) return 'L’image des trois sommets doit rester sur le quadrillage.'
      return { cfrGuided: p, prompt: cfrPrompt(p), answer: cfrSolution(p).join('\n') }
    }, mathObjects('Sommet', 'Sommets', practice.points.length, 2, orientation ? 1 : 0))
  }
  if (item.sionMap) {
    const map = item.sionMap
    const plan = realMapPlan(map.planId, realMapGrid(map.columns, map.rows))
    const active = plan.places[map.target] ? map.target : 0
    return model([choice('Repère de départ', active, plan.places.map(({ name }) => name))],
      ([target]) => mapPracticeItem({ ...map, target: target! }))
  }

  const source = upgradeLegacySolid(item, type) ?? item
  const { spatial } = source
  if (spatial && 'stacks' in spatial) {
    const { stacks, questions } = spatial
    const widths = stacks[0]!.length
    return model(stacks.flatMap((row, y) => row.map((height, x) =>
      control('Pile ' + mapCellCode({ x, y }), height, 0, 5))), (values) => {
      const height = stacks.map((row, y) => row.map((_, x) => values[y * widths + x]!))
      const total = values.reduce((sum, v) => sum + v, 0)
      const occupied = values.filter(Boolean).length
      if (!total) return 'Conservez au moins un cube.'
      const answers = [String(occupied), String(total), occupied + ' cases']
      const next = questions.map((question, i) => ({ ...question, answer: answers[i] ?? question.answer }))
      return { spatial: { ...spatial, stacks: height, questions: next }, answer: next.map(({ answer }) => answer).join(' · ') }
    }, mathObjects('Pile', 'Piles', stacks.flat().length))
  }

  if (spatial && 'map' in spatial) {
    const map = getSpatialMap(spatial.map)
    if (!map) return
    const names = map.landmarks.map(({ name }) => name)
    if (spatial.views?.length && spatial.cameras?.length) {
      const views = spatial.views
      return model(views.map((view, i) => choice('Image ' + (i + 1), cameraLetters.indexOf(view), cameraLetters)), (values, position) => {
        const selected = cameraLetters[values[position]!]!
        const other = views.indexOf(selected)
        const next = views.map((view, i) => i === position ? selected : i === other ? views[position]! : view)
        const retained = new Set<SpatialCamera>([...next, ...spatial.cameras!])
        const cameras = [...next, ...[...retained].filter((letter) => !next.includes(letter))].slice(0, spatial.cameras!.length)
        const questions = spatial.questions.map((q, i) => ({ ...q, answer: next[i] ?? q.answer }))
        return { spatial: { ...spatial, cameras, views: next, questions },
          answer: questions.map((q, i) => `${i + 1} : ${q.answer}`).join(' · ') }
      })
    }
    if (type === 'reperage-plan-cases') {
      const indexes = spatial.questions.flatMap((q, position) => {
        if (q.prompt.startsWith('Dessinez')) return []
        const name = q.prompt.startsWith('Dans quelle case') ? q.prompt.split(' ? ')[1] : q.answer
        return [{ position, index: names.indexOf(name ?? '') }]
      })
      return model(indexes.map(({ position, index }) => choice('Lieu de la question ' + (position + 1), index, names)), (values) => {
        const questions = [...spatial.questions]
        indexes.forEach(({ position }, i) => {
          const place = map.landmarks[values[i]!]!
          const findPlace = questions[position]!.prompt.startsWith('Quel lieu')
          questions[position] = findPlace ? { prompt: `Quel lieu se trouve dans la case ${mapCellCode(place)} ?`, answer: place.name }
            : { prompt: 'Dans quelle case se trouve ce lieu ? ' + place.name, answer: mapCellCode(place) }
        })
        return { spatial: { ...spatial, questions }, answer: questions.map(({ answer }) => answer).join(' · ') }
      })
    }
    const prompt = spatial.questions[0]?.prompt ?? ''
    const matching = [...prompt.matchAll(/« ([^»]+) »/g)].map((m) => names.indexOf(m[1]!))
    if (matching.length !== 2) return
    return model([choice('Départ', matching[0]!, names), choice('Arrivée', matching[1]!, names)], ([from, to]) =>
      editLandmarkRoute(map.id, from!, to!, type === 'reperage-plan-trajet-court', prompt.startsWith('Depuis')) ??
      'Choisissez deux lieux distincts qui peuvent être reliés sur le plan.')
  }

  const question = source.spatialReasoning
  if (!question) return
  if (question.kind === 'grid') {
    const marks = [...question.read, ...question.place]
    return model(marks.flatMap((mark) => [
      control('Colonne de ' + symbolNames[mark.symbol], mark.x + 1, 1, question.columns),
      control('Ligne de ' + symbolNames[mark.symbol], mark.y + 1, 1, question.rows),
    ]), (values) => {
      const edited = marks.map((mark, i) => ({ ...mark, x: values[i * 2]! - 1, y: values[i * 2 + 1]! - 1 }))
      if (new Set(edited.map(gridCode)).size !== edited.length) return 'Chaque symbole doit occuper une case différente.'
      const next = { ...question, read: edited.slice(0, question.read.length), place: edited.slice(question.read.length) }
      return { spatialReasoning: next, answer: edited.map((mark) =>
        symbolNames[mark.symbol] + ' en ' + gridCode(mark)).join(' · ') }
    }, mathObjects('Symbole', 'Symboles', marks.length, 2))
  }
  const piles = (board: Board, label = '') => board.flatMap((row, y) => row.map((stack, x) =>
    control(`${label}Cubes en ${gridCode({ x, y })}`, stack.length, 0, 5)))
  const editBoard = (board: Board, values: number[]): Board => {
    let at = 0
    return board.map((row, y) => row.map((stack, x) => Array.from({ length: values[at++]! }, (_, i) =>
      stack[i] ?? stack.at(-1) ?? (question.kind === 'compare-plans' ? 'cream' : (['red', 'green', 'blue', 'yellow'] as const)[(x + y) % 4]!))))
  }
  const empty = (board: Board) => board.every(row => row.every(stack => !stack.length))
  const boardError = 'Gardez au moins un cube par solide.'
  if (question.kind === 'choose-solid' || question.kind === 'compare-plans') {
    const selected = question.kind === 'choose-solid'
      ? [choice('Solide à reconnaître', question.correct, question.boards.map((_, i) => 'Solide ' + choiceLetter(i)))] : []
    return model([...selected, ...question.boards.flatMap((board, i) => piles(board, 'Solide ' + choiceLetter(i) + ' · '))], values => {
      let offset = selected.length
      const boards = question.boards.map(board => {
        const size = board.flat().length
        const next = editBoard(board, values.slice(offset, offset + size))
        offset += size
        return next
      })
      if (boards.some(empty)) return boardError
      if (question.kind === 'compare-plans') return spatialQuestionWithPayload({ ...question, boards: [boards[0]!, boards[1]!] })
      const correct = values[0]!
      const key = (board: Board) => JSON.stringify(question.shown.map(view => cubeView(board, view)))
      const target = key(boards[correct]!)
      if (boards.some((board, i) => i !== correct && key(board) === target)) return 'Une seule construction doit correspondre aux vues proposées.'
      return spatialQuestionWithPayload({ ...question, boards, correct })
    })
  }
  if (question.kind === 'cameras') {
    const cameras = question.cameras.map((camera, i) => choice('Caméra de la vue ' + choiceLetter(i), camera - 1,
      Array.from({ length: 8 }, (_, n) => 'Caméra ' + (n + 1))))
    return model([...cameras, ...piles(question.board)], (values, position) => {
      const chosen = (values[position]! + 1) as Camera
      const previous = question.cameras[position]
      const next = question.cameras.map((camera, i) => i === position ? chosen : camera === chosen && previous ? previous : camera)
      const board = editBoard(question.board, values.slice(cameras.length))
      return empty(board) ? boardError : spatialQuestionWithPayload({ ...question, board, cameras: next })
    })
  }
  const board = question.board
  if (question.kind === 'label-solid') {
    const orders = question.order.map((view, i) => choice('Vue ' + choiceLetter(i), solidViews.indexOf(view), solidViews.map(view => solidViewNames[view])))
    return model([...orders, ...piles(board)], (values, position) => {
        const view = solidViews[values[position]!]!
        const order = question.order.map((old, i) => i === position ? view : position < orders.length && old === view ? question.order[position]! : old)
        const edited = editBoard(board, values.slice(orders.length))
        return empty(edited) ? boardError : spatialQuestionWithPayload({ ...question, board: edited, order })
      })
  }
  const side = question.kind === 'side' ? choice('Côté observé', [2, 4, 6, 8].indexOf(question.side),
    ['Repère 2', 'Repère 4', 'Repère 6', 'Repère 8']) : undefined
  const heights = piles(board)
  return model(side ? [side, ...heights] : heights, (values) => {
    const edited = editBoard(board, values.slice(Number(Boolean(side))))
    if (empty(edited)) return boardError
    if (question.kind === 'side') return spatialQuestionWithPayload({ ...question, board: edited, side: [2, 4, 6, 8][values[0]!] as ViewingSide })
    return spatialQuestionWithPayload({ ...question, board: edited })
  })
}
