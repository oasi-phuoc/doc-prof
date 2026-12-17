import assert from 'node:assert/strict'
import test from 'node:test'
import { resolve } from 'node:path'
import { access } from 'node:fs/promises'
import { createServer } from 'vite'

const server = await createServer({
  configFile: false,
  resolve: { alias: { '@': resolve('src') } },
  optimizeDeps: { noDiscovery: true, include: [] },
  server: { middlewareMode: true, watch: null, hmr: false, ws: false },
  appType: 'custom',
})

try {
  const { buildPage, buildWorksheets } = await server.ssrLoadModule('/src/math/generate.ts')
  const { defaultPage, exerciseTypes, firstTypeFor, topicById, typesForTopic } = await server.ssrLoadModule('/src/math/catalog.ts')
  const { mathTheoryUnitsByTopic, MATH_THEORY_PREFIX } = await server.ssrLoadModule('/src/math/theory-lessons.ts')
  const practice = await server.ssrLoadModule('/src/math/guided-practice.ts')
  const fundamentals = await server.ssrLoadModule('/src/math/fundamental-practice.ts')
  const shortProblems = await server.ssrLoadModule('/src/math/short-problems.ts')
  const { realMapPlans, selectableRealMapPlans } = await server.ssrLoadModule('/src/math/real-map-catalog.ts')
  const { realMapPractice, realMapQuestionChoices } = await server.ssrLoadModule('/src/math/real-map-practice.ts')
  const spatial = await server.ssrLoadModule('/src/math/spatial-reasoning.ts')
  const itemsFor = (exerciseType, topic, domain, difficulty, seed) => buildPage({
    ...defaultPage(domain), exerciseType, topic, difficulty, count: 2,
  }, seed).items

  await test('split math theories precede their exercises and generate one lesson per page', () => {
    for (const [topic, units] of Object.entries(mathTheoryUnitsByTopic)) {
      const { domain } = topicById[topic]
      const menu = typesForTopic(topic).map(type => type.id)
      const expected = exerciseTypes.filter(type => type.topic === topic && !type.id.startsWith(MATH_THEORY_PREFIX))
      assert.deepEqual(menu, units.flatMap(unit => [unit.id, ...unit.exercises]), topic)
      assert.deepEqual(units.flatMap(unit => unit.exercises).sort(), expected.map(type => type.id).sort(), topic)
      assert.equal(firstTypeFor(domain, topic).id, units[0].id)
      for (const unit of units) {
        const config = { ...defaultPage(domain), topic, exerciseType: unit.id, count: 1 }
        const pages = buildWorksheets([config], 29)
        assert.deepEqual(pages.map(page => page.items.length), unit.parts.map(() => 1), unit.id)
        assert.deepEqual(pages.map(page => page.items[0].mathTheory.guide), unit.parts.map(part => part.guide), unit.id)
      }
    }
  })

  await test('a subtraction through zero preserves the value of the rewritten minuend', () => {
    assert.deepEqual(practice.subtractionExchangeItem(302, 67, true).subtractionExchange.digits, ['2', '9', '12'])
    assert.deepEqual(practice.subtractionExchangeItem(42, 17, true).subtractionExchange.digits, ['3', '12'])
    for (const difficulty of ['facile', 'moyen', 'avance']) {
      for (let seed = 1; seed <= 32; seed++) {
        const items = itemsFor(practice.SUBTRACTION_EXCHANGE_TYPE, 'soustraction', 'algèbre', difficulty, seed)
        assert.equal(items.length, 2)
        for (const [index, item] of items.entries()) {
          const { guided, digits } = item.subtractionExchange
          let value = 0
          for (let i = 0; i < digits.length; i++) {
            const rewritten = Number(digits[i] || item.digitsA[i])
            assert(rewritten >= Number(item.digitsB[i]))
            value = 10 * value + rewritten
          }
          assert.equal(value, item.a)
          assert.equal(item.answer, String(item.a - item.b))
          assert.equal(guided, index === 0)
          assert.equal(Math.floor(item.a / 10) % 10 === 0, difficulty === 'avance' || (difficulty === 'moyen' && index > 0))
        }
      }
    }
  })

  await test('both measurements describe the same rectangle and use different units', () => {
    for (let seed = 1; seed <= 32; seed++) {
      const items = itemsFor(practice.RECTANGLE_MEASURES_TYPE, 'aires', 'géométrie', 'avance', seed)
      assert.equal(items.length, 2)
      for (const [index, item] of items.entries()) {
        const { length, width, guided } = item.rectangleMeasures
        assert(length > width)
        assert.equal(item.answer, `${2 * (length + width)} cm · ${length * width} cm²`)
        assert.equal(guided, index === 0)
      }
    }
  })

  await test('all translated vertices stay inside the printable grid', () => {
    for (const difficulty of ['facile', 'moyen', 'avance']) {
      for (let seed = 1; seed <= 32; seed++) {
        const [item] = itemsFor(practice.TRANSLATION_PRACTICE_TYPE, 'transformations', 'géométrie', difficulty, seed)
        const { figure, vector, guided } = item.translationPractice
        const { columns, rows } = practice.TRANSLATION_GRID
        assert.equal(guided, difficulty === 'facile')
        for (const [x, y] of figure) {
          const image = practice.translatePoint([x, y], vector)
          assert.deepEqual(image, [x + vector[0], y + vector[1]])
          assert(image[0] > 0 && image[0] < columns && image[1] > 0 && image[1] <= rows)
        }
      }
    }
  })

  await test('colored side views follow the observer’s direction and preserve tall cubes behind short piles', () => {
    const board = [[['red', 'red'], [], ['blue', 'blue', 'blue']], [['green'], ['yellow', 'yellow'], []]]
    assert.deepEqual(spatial.sideView(board, 6), [[null, null, 'blue'], ['red', 'yellow', 'blue'], ['green', 'yellow', 'blue']])
    assert.deepEqual(spatial.sideView(board, 2), [['blue', null, null], ['blue', 'yellow', 'red'], ['blue', 'yellow', 'red']])
    assert.deepEqual(spatial.sideView(board, 4), [[null, 'blue'], ['yellow', 'blue'], ['yellow', 'blue']])
    assert.deepEqual(spatial.sideView(board, 8), [['blue', null], ['red', 'yellow'], ['red', 'green']])
    assert.deepEqual(spatial.topView(board), [['red', null, 'blue'], ['green', 'yellow', null]])
    assert.deepEqual(spatial.cameraCorner(board, 3), [[['green'], ['red', 'red']], [['yellow', 'yellow'], []], [[], ['blue', 'blue', 'blue']]])

    for (const difficulty of ['facile', 'moyen', 'avance']) {
      for (let seed = 1; seed <= 40; seed++) {
        for (const type of [spatial.SIDE_VIEW, spatial.TOP_VIEW]) {
          const [item] = itemsFor(type, 'vues-solides', 'géométrie', difficulty, seed)
          const { kind, board, side, choices, correct } = item.spatialReasoning
          assert.equal(new Set(choices.map(cells => JSON.stringify(cells))).size, 4)
          assert.deepEqual(choices[correct], kind === 'side' ? spatial.sideView(board, side) : spatial.topView(board))
          assert.equal(item.answer, spatial.choiceLetter(correct))
        }
        const [item] = itemsFor(spatial.CAMERA_VIEWS, 'vues-solides', 'géométrie', difficulty, seed)
        const { cameras } = item.spatialReasoning
        assert.equal(new Set(cameras).size, 4)
        assert.equal(cameras.filter(camera => camera % 2).length, difficulty === 'facile' ? 0 : 2)
      }
    }
  })

  await test('all four grids retain unique reading and drawing positions with independently adjustable tasks', () => {
    for (const [type, grid] of Object.entries(spatial.spatialGrids)) {
      for (const difficulty of ['facile', 'avance']) {
        const [item] = itemsFor(type, 'reperage', 'géométrie', difficulty, 29)
        const practice = item.spatialReasoning
        assert.equal(practice.grid, grid)
        const marks = [...practice.read, ...practice.place]
        assert.equal(new Set(marks.map(spatial.gridCode)).size, marks.length)
        assert(marks.every(({ x, y }) => x >= 0 && x < practice.columns && y >= 0 && y < practice.rows))
        const dualTask = grid === 'oblique' || grid === 'circle'
        assert.equal(practice.read.length, dualTask ? 4 : 2)
        assert.equal(practice.place.length, dualTask ? 4 : 2)
      }
    }
    for (const exerciseType of [spatial.OBLIQUE_GRID, spatial.CIRCULAR_GRID]) {
      for (const [coordReadCount, coordPlaceCount] of [[6, 6], [1, 5], [4, 2]]) {
        const config = { ...defaultPage('géométrie'), topic: 'reperage', exerciseType, coordReadCount, coordPlaceCount }
        const { read, place } = buildPage(config, 29).items[0].spatialReasoning
        assert.deepEqual([read.length, place.length], [coordReadCount, coordPlaceCount])
        assert.equal(new Set([...read, ...place].map(spatial.gridCode)).size, coordReadCount + coordPlaceCount)
      }
    }
  })

  await test('solid view variants share a page and changing the perspective preserves the questions', () => {
    const config = { ...defaultPage('géométrie'), topic: 'vues-solides', exerciseType: spatial.SIDE_VIEW, count: 4 }
    for (const numeracyVariant of ['cote', 'dessus']) {
      const page = { ...config, numeracyVariant }
      const [sheet, ...overflow] = buildWorksheets([page], 29)
      assert.equal(sheet.items.length, 4)
      assert.equal(overflow.length, 0)
      assert.match(sheet.blocks[0].instruction, numeracyVariant === 'cote' ? /flèche/ : /d’en haut/)
      assert(sheet.items.every(item => item.spatialReasoning.kind === (numeracyVariant === 'cote' ? 'side' : 'top')))
      const [withPerspective] = buildWorksheets([{ ...page, solidViewDoublePerspective: true }], 29)
      assert.equal(withPerspective.blocks[0].solidViewDoublePerspective, true)
      assert.deepEqual(withPerspective.items, sheet.items)
    }
  })

  await test('the solid plan variants use one 5 by 5 board with an adjustable number of piles', () => {
    const config = { ...defaultPage('géométrie'), topic: 'vues-solides', exerciseType: spatial.COMPLETE_SOLID_PLAN, count: 4 }
    for (const solidPlanPiles of [1, 4, 25]) {
      const [complete] = buildWorksheets([{ ...config, solidPlanPiles }], 29)
      const [draw] = buildWorksheets([{ ...config, solidPlanPiles, numeracyVariant: 'dessiner' }], 29)
      const plan = complete.items[0].spatialReasoning
      assert.equal(complete.items.length, 1)
      assert.equal(draw.items.length, 1)
      assert.equal(plan.kind, 'complete-plan')
      assert.deepEqual(draw.items[0].spatialReasoning, { ...plan, kind: 'assemble-plan' })
      assert.match(draw.blocks[0].instruction, /Dessinez les piles/)
      assert.equal(plan.board.length, 5)
      assert(plan.board.every(row => row.length === 5))
      assert.equal(plan.board.flat().filter(pile => pile.length > 0).length, solidPlanPiles)
    }
  })

  await test('the solid views menu groups the theories and places practice before the plan', () => {
    const units = mathTheoryUnitsByTopic['vues-solides']
    assert.deepEqual(units.map(unit => unit.id), [
      'math-theorie-vues-solides-cote', 'math-theorie-vues-solides-plan', 'math-theorie-vues-solides-fleches',
    ])
    const first = units[0].parts[0]
    assert.deepEqual(first.illustrations.map(figure => figure.title), ['De côté', 'De dessus'])
    const [theory] = buildWorksheets([{ ...defaultPage('géométrie'), topic: 'vues-solides', exerciseType: units[0].id }], 29)
    assert.equal(theory.items[0].mathTheory.singleStudyPage, true)
    const types = typesForTopic('vues-solides').map(type => type.id)
    const exercises = [spatial.LABEL_SOLID_VIEWS, spatial.DRAW_SOLID_VIEWS, spatial.SIDE_VIEW, spatial.TOP_VIEW, spatial.CHOOSE_SOLID,
      spatial.ASSEMBLE_SOLID_PLAN, spatial.CAMERA_VIEWS]
    assert.deepEqual(types.filter(type => !type.startsWith(MATH_THEORY_PREFIX) && !type.startsWith('math-glossaire')), exercises)
  })

  await test('reading grids default to fourteen 10 mm cells per axis', () => {
    for (const exerciseType of ['reperage-premier-quadrant', 'reperage-identifier-cadran', 'reperage-cadrans-lire']) {
      const config = { ...defaultPage('géométrie'), topic: 'reperage', exerciseType, count: 4 }
      const { cols, rows, cellMm } = buildPage(config, 29).items[0].coordScene
      assert.deepEqual([cols, rows, cellMm], [14, 14, 10], exerciseType)
    }
  })

  await test('the illustrated theory paginates', () => {
    const theory = { ...defaultPage('géométrie'), topic: 'vues-solides', exerciseType: 'math-theorie-vues-solides', count: 1 }
    assert.deepEqual([...new Set(buildWorksheets([theory], 29).map(page => page.items[0].mathTheory.illustration))], ['vues-solides-cote', 'vues-solides-dessus', 'vues-solides-fleches'])
    const mixed = { ...theory, exerciseType: spatial.CAMERA_VIEWS, extraBlocks: [{ ...theory, topic: 'reperage', exerciseType: 'reperage-grille-circulaire' }] }
    assert.deepEqual(buildWorksheets([mixed], 29).map(page => page.items[0].spatialReasoning.kind), ['cameras', 'grid'])
  })

  await test('solid views use the requested square banks and page capacities', async () => {
    const { sampleSolidModels, solidViewVariants } = await server.ssrLoadModule('/src/math/solid-view-models.ts')
    const { createRng } = await server.ssrLoadModule('/src/math/rng.ts')
    const topic = 'vues-solides'
    const menu = typesForTopic(topic).filter(exercise => !exercise.id.startsWith(MATH_THEORY_PREFIX) && !exercise.id.startsWith('math-glossaire'))
    assert(!menu.some(({ id }) => id === spatial.ASSEMBLE_SOLID || id === spatial.COMPLETE_SOLID_PLAN))
    for (const size of [3, 4, 5]) {
      const variant = `${size}x${size}`
      const bank = sampleSolidModels(createRng(29), variant, 51)
      assert.equal(bank.length, 50)
      assert.equal(new Set(bank.map(board => JSON.stringify(board))).size, 50)
      for (const heights of bank) {
        assert.equal(heights.length, size)
        assert(heights.every(row => row.length === size))
      }
      for (const exercise of menu) {
        assert.deepEqual(Object.keys(solidViewVariants(exercise.id)), ['3x3', '4x4', '5x5'], exercise.id)
        const allQuestions = spatial.tryGenerateSpatialReasoning(exercise.id, createRng(17), 50, 'facile', variant)
        const signatures = allQuestions.map(({ spatialReasoning: question }) => {
          const board = question.boards?.[question.correct] ?? question.board
          if (question.kind === 'cameras') assert.equal(new Set(question.cameras.map(camera =>
            JSON.stringify(spatial.sideView(board, camera)))).size, 4)
          return JSON.stringify(board.map(row => row.map(pile => pile.length)))
        })
        assert.equal(allQuestions.length, 50, exercise.id)
        assert.equal(new Set(signatures).size, 50, exercise.id)
        const config = { ...defaultPage('géométrie'), topic, exerciseType: exercise.id,
          count: exercise.preferredCount, geometryWorkshopVariant: variant }
        const worksheets = buildWorksheets([config], 29)
        const items = worksheets.flatMap(page => page.items)
        assert.equal(items.length, exercise.preferredCount, exercise.id)
        for (const item of items) {
          const question = item.spatialReasoning
          if (question) {
            const boards = question.boards ?? [question.board]
            assert(boards.every(board => board.length === size && board.every(row => row.length === size)), exercise.id)
            if (question.kind === 'draw-solid') {
              const projections = spatial.solidViews.map(view => spatial.cubeView(question.board, view))
              const height = spatial.heightOf(question.board)
              assert.deepEqual(projections.map(view => [view.length, view[0].length]), [[height, size], [height, size], [size, size]])
            }
            if (question.kind === 'choose-solid') {
              assert.deepEqual(question.shown, ['right', 'top'])
              assert.equal(question.boards.length, 3)
            }
          } else if (item.spatial?.stacks) {
            assert(item.spatial.stacks.length === size && item.spatial.stacks.every(row => row.length === size))
          } else {
            assert.equal(item.measurementWorkshop.values.length, size * size + 1, exercise.id)
          }
        }
        if ([spatial.DRAW_SOLID_VIEWS, spatial.LABEL_SOLID_VIEWS, spatial.CHOOSE_SOLID, spatial.CAMERA_VIEWS].includes(exercise.id)) {
          assert.equal(exercise.preferredCount, 2)
          assert.deepEqual(worksheets.map(page => page.items.length), [2])
          assert.deepEqual(buildWorksheets([{ ...config, count: 4 }], 29).map(page => page.items.length), [2, 2])
        }
        if ([spatial.SIDE_VIEW, spatial.TOP_VIEW].includes(exercise.id)) {
          assert.equal(exercise.preferredCount, 4)
          assert.deepEqual(worksheets.map(page => page.items.length), [4])
          assert.deepEqual(buildWorksheets([{ ...config, count: 8 }], 29).map(page => page.items.length), [4, 4])
        }
      }
    }
  })

  await test('the colored views recover every pile of an isometric assembly', () => {
    const config = { ...defaultPage('géométrie'), topic: 'vues-solides', exerciseType: spatial.ASSEMBLE_SOLID, count: 4 }
    const findHeight = (view, column, color) => {
      const index = view.findIndex(row => row[column] === color)
      return index < 0 ? 0 : view.length - index
    }
    for (const difficulty of ['facile', 'moyen', 'avance']) {
      for (let seed = 1; seed <= 24; seed++) {
        const pages = buildWorksheets([{ ...config, difficulty }], seed)
        assert.equal(pages.length, config.count)
        assert.deepEqual(pages.map(page => page.blocks[0].itemOffset), [0, 1, 2, 3])
        const patterns = new Set()
        for (const page of pages) {
          const { kind, board } = page.items[0].spatialReasoning
          assert.equal(kind, 'assemble-solid')
          const [front, right, top] = spatial.solidViews.map(view => spatial.cubeView(board, view))
          const recovered = top.map((row, y) => row.map((color, x) => color
            ? Array(Math.max(findHeight(front, x, color), findHeight(right, board.length - 1 - y, color))).fill(color)
            : []))
          assert.deepEqual(recovered, board)
          patterns.add(JSON.stringify(board.map(row => row.map(pile => pile.length))))
        }
        assert.equal(patterns.size, config.count)
      }
    }
  })

  await test('the original solid exercises derive colored answers from their model, including saved worksheets', async () => {
    const { solidProjections } = await server.ssrLoadModule('/src/math/geometry-measurement.ts')
    const { default: models } = await server.ssrLoadModule('/src/math/media/solid-views/models.json')
    const { typeChoicesForBlock } = await server.ssrLoadModule('/src/components/generator/generator-derived.ts')
    const config = { ...defaultPage('géométrie'), topic: 'figures', exerciseType: spatial.LABEL_SOLID_VIEWS, count: 1, columns: 2 }
    assert(typeChoicesForBlock('géométrie', config).some(type => type.id === config.exerciseType))
    assert.equal(typeChoicesForBlock('géométrie', { ...config, topic: 'vues-solides' })[0].id, 'math-theorie-vues-solides-cote')
    const [face, right, top] = solidProjections(models[0])
    const saved = { layout: 'text', answer: 'incorrect',
      solidViews: { image: '1', views: [top, face, right].map((cells, i) => ({ cells, label: spatial.choiceLetter(i) })) } }
    const rebuilt = buildPage({ ...config, libreItems: [saved] }, 29)
    assert.equal(rebuilt.blocks[0].columns, 1)
    assert.deepEqual(rebuilt.items[0].spatialReasoning.order, ['top', 'face', 'right'])
    assert.equal(rebuilt.items[0].answer, 'Face : B · Côté droit : C · Dessus : A')
    const recognized = { layout: 'text', answer: 'A', spatial: { models: ['2','1','3'],
      projections: [face, right, top].map((cells, i) => ({ cells, label: ['Face', 'Côté', 'Dessus'][i] })), questions: [] } }
    assert.equal(buildPage({ ...config, exerciseType: spatial.CHOOSE_SOLID, libreItems: [recognized] }, 29).items[0].answer, 'B')

    for (const difficulty of ['facile', 'moyen', 'avance']) {
      for (let seed = 1; seed <= 35; seed++) {
        for (const item of itemsFor(spatial.LABEL_SOLID_VIEWS, 'vues-solides', 'géométrie', difficulty, seed)) {
          const { board, order } = item.spatialReasoning
          assert.equal(new Set(order.map(direction => JSON.stringify(spatial.cubeView(board, direction)))).size, 3)
        }
        for (const item of itemsFor(spatial.CHOOSE_SOLID, 'vues-solides', 'géométrie', difficulty, seed)) {
          const { boards, shown, correct } = item.spatialReasoning
          const views = boards.map(board => JSON.stringify(shown.map(direction => spatial.cubeView(board, direction))))
          assert.equal(new Set(views).size, 3)
          assert.equal(item.answer, spatial.choiceLetter(correct))
        }
      }
    }
  })

  await test('the Sion photo defaults to eight columns and five rows, with questions in both directions', () => {
    assert.deepEqual(practice.SION_PLACES.slice(0, 4).map(({ code }) => code), ['B4', 'C4', 'E4', 'G2'])
    const { columns, rows } = practice.SION_GRID
    assert.deepEqual([columns, rows], [8, 5])
    for (const place of practice.SION_PLACES) {
      assert.equal(Math.floor(place.x * columns), place.column)
      assert.equal(Math.floor(place.y * rows), place.row)
    }
    for (const difficulty of ['facile', 'avance']) {
      for (let seed = 1; seed <= 32; seed++) {
        const [item] = itemsFor(practice.REAL_MAP_TYPE, 'reperage', 'géométrie', difficulty, seed)
        const place = practice.SION_PLACES[item.sionMap.target]
        assert.equal(item.answer, `Dans la case ${place.code}.`)
        assert.match(item.prompt, /^(Où|Dans quelle case)/)
        assert(item.prompt.includes(place.name))
        assert(realMapPractice(item.sionMap).questions.some(question => question.kind === 'check'))
      }
    }
  })

  await test('Sion backgrounds are a per-exercise setting and preserve the question', () => {
    const page = {
      ...defaultPage('géométrie'), topic: 'reperage', exerciseType: practice.REAL_MAP_TYPE, count: 1,
    }
    const [original] = buildPage(page, 41).items
    const [simplified] = buildPage({ ...page, sionMapBackground: 'simplified' }, 41).items
    assert.equal(original.sionMap.background, undefined)
    assert.deepEqual(simplified, { ...original, sionMap: { ...original.sionMap, background: 'simplified' } })
    const [annotated] = buildPage({ ...page, sionMapBackground: 'annotated' }, 41).items
    assert.deepEqual(annotated, { ...original, sionMap: { ...original.sionMap, background: 'annotated' } })

    const mixed = buildPage({ ...page, realMapId: 'ardon', sionMapBackground: 'simplified', extraBlocks: [page] }, 41)
    assert.equal(mixed.blocks[0].items[0].sionMap.background, 'simplified')
    assert.equal(mixed.blocks[0].items[0].sionMap.planId, 'ardon')
    assert.equal(mixed.blocks[1].items[0].sionMap.background, undefined)
    assert.equal(mixed.blocks[1].items[0].sionMap.planId, 'sion-historique')

    const [frozen] = buildPage({ ...page, libreItems: [simplified], sionMapBackground: 'photo' }, 41).items
    assert.deepEqual(frozen, { ...original, sionMap: { ...original.sionMap, background: 'photo' } })
  })

  await test('map and numbered questions use separate sheets and respect settings on legacy saved items', () => {
    const page = { ...defaultPage('géométrie'), topic: 'reperage', exerciseType: practice.REAL_MAP_TYPE, count: 1,
      libreItems: [{ layout: 'text', prompt: 'Ancienne question', answer: 'C3', sionMap: { target: 2 } }],
      realMapSeparatePages: true, realMapColumns: 12, realMapRows: 9, realMapNotation: 'coordinates', sionMapBackground: 'annotated', realMapQuestionCount: 4,
    }
    const following = { ...defaultPage('géométrie'), topic: 'aires', exerciseType: practice.RECTANGLE_MEASURES_TYPE }
    const [map, questions, next] = buildWorksheets([page, following], 41)
    assert.deepEqual([map.blocks[0].realMapPart, questions.blocks[0].realMapPart], ['map', 'questions'])
    assert.equal(map.blocks[0].realMapRotated, true)
    assert.equal(map.blocks[0].items[0], questions.blocks[0].items[0])
    assert.equal(map.blocks[0].exerciseIndex, 1)
    assert.equal(questions.blocks[0].exerciseIndex, 1)
    assert.equal(next.blocks[0].exerciseIndex, 2)
    const { sionMap, prompt } = map.items[0]
    assert(prompt.startsWith('Placez D'))
    assert.deepEqual({ ...sionMap }, { planId: undefined, questionSelection: undefined, questionSeed: undefined, columns: 12, rows: 9, notation: 'coordinates', background: 'annotated', target: 2, questionCount: 4 })
    assert.equal(realMapPractice(sionMap).questions.length, 4)
    assert.equal(realMapPractice(sionMap).plan.places.length, 10)
    const resized = buildPage({ ...page, realMapColumns: 50, realMapRows: 2 }, 41).items[0]
    assert.deepEqual(realMapPractice(resized.sionMap).plan.grid, { columns: 12, rows: 3 })
  })

  await test('TCM CFR 29 separates the Swiss plan from five scored questions with verifiable routes', async () => {
    const { buildTcmCfrTestPages } = await server.ssrLoadModule('/src/tcm-cfr/test.ts')
    const { sheetTotalPoints } = await server.ssrLoadModule('/src/components/generator/generator-derived.ts')
    const { swissRoutes, CFR_PLAN_TYPE } = await server.ssrLoadModule('/src/math/swiss-routes.ts')
    const page = buildTcmCfrTestPages().at(-1)
    assert.equal(page.exerciseType, CFR_PLAN_TYPE)
    assert.equal(page.exerciseNo, 29)
    for (const { id: planId } of selectableRealMapPlans) {
      const pages = buildWorksheets([{ ...page, realMapId: planId }], 123)
      assert.equal(sheetTotalPoints(pages, 1), 5)
      assert.deepEqual(pages.map(p => p.blocks[0].realMapPart), ['map', 'questions'])
      assert.equal(pages[1].items.length, 5)
      assert.deepEqual(pages[1].items[0].sionMap, pages[0].items[0].sionMap)
      assert.equal(pages[0].items[0].sionMap.planId, planId)
      const layouts = swissRoutes[planId]
      assert(layouts.length > 1)
      for (const target of layouts.keys()) {
        const { plan, routes, questions } = realMapPractice({ planId, cfr: true, target })
        const { columns, rows } = plan.grid
        const key = pos => Math.floor(pos)
        const code = (x, y) => String.fromCharCode(65 + key(x * columns)) + (key(y * rows) + 1)
        assert.equal(new Set(plan.places.map(p => p.code)).size, plan.places.length)
        assert.equal(new Set(questions.map(q => q.prompt)).size, 5)
        const [name, locate, through, ends, cross] = questions
        const first = plan.places.find(p => p.name === name.answer)
        const second = plan.places.find(p => p.code === locate.answer)
        assert(name.prompt.includes(first.code) && locate.prompt.includes(second.name))
        assert.notEqual(first, second)
        const [blue, orange] = routes
        const cells = new Set()
        const { from, to } = blue
        for (let i = 0; i <= 1000; i++) {
          const t = i / 1000
          cells.add(code(from.x * (1 - t) + t * to.x, from.y * (1 - t) + t * to.y))
        }
        assert.equal(through.answer, [...cells].join(' → '))
        assert.equal(ends.answer, orange.from.code + ' → ' + orange.to.code)
        const side = (a, b, p) => (b.x - a.x) * (p.y - a.y) - (b.y - a.y) * (p.x - a.x)
        const d = side(from, to, orange.from), e = side(from, to, orange.to)
        assert(d * e < 0 && side(orange.from, orange.to, from) * side(orange.from, orange.to, to) < 0)
        const at = axis => (d * orange.to[axis] - e * orange.from[axis]) / (d - e)
        assert.equal(cross.answer, code(at('x'), at('y')))
        assert(!plan.places.some(place => place.code === cross.answer))
      }
    }
    const legacy = buildWorksheets([{ ...page, count: 1, pointsPerQuestion: 5, tcfPageBreakAfter: [true],
      libreItems: [{ layout: 'metro-map', answer: '' }] }], 123)
    assert.equal(legacy.length, 2)
    assert.equal(sheetTotalPoints(legacy, 1), 5)
    assert(legacy[0].items[0].sionMap.cfr)
  })

  await test('each map has aligned assets and all landmarks in each question bank', async () => {
    assert.deepEqual(Object.fromEntries(['swiss', 'imaginary', 'europe', 'world'].map(family =>
      [family, realMapPlans.filter(plan => plan.family === family).length])), { swiss: 25, imaginary: 25, europe: 8, world: 9 })
    assert.equal(new Set(realMapPlans.map(({ id }) => id)).size, realMapPlans.length)
    assert.equal(selectableRealMapPlans.length, 15)
    assert(selectableRealMapPlans.every(plan => plan.family === 'swiss'))
    const europeanCountries = new Set(realMapPlans.filter(plan => plan.family === 'europe').flatMap(plan => plan.places.map(place => place.country)))
    assert.equal(europeanCountries.size, 50)
    assert(!europeanCountries.has(undefined))
    assert(['sion-ensemble', 'zermatt', 'martigny', 'ardon', 'vetroz', 'lausanne', 'berne', 'zurich', 'bale'].every(
      id => realMapPlans.some(plan => plan.id === id),
    ))
    for (const { id, places, grid, family } of realMapPlans) {
      assert(places.length >= 2)
      if ((family === 'swiss' && id !== 'geneve-reperes') || family === 'imaginary') assert.equal(places.length, 10, id)
      assert.equal(new Set(places.map(({ name }) => name)).size, places.length, id)
      for (const place of places) {
        assert(place.x > 0 && place.x < 1 && place.y > 0 && place.y < 1)
        assert.equal(Math.floor(place.x * grid.columns), place.column)
        assert.equal(Math.floor(place.y * grid.rows), place.row)
      }
      if (family === 'capital-cities') {
        await access(resolve(`src/math/media/spatial/capital-cities/${id}-simplified.webp`))
      } else if (id === 'geneve-reperes') {
        await access(resolve('src/math/media/spatial/swiss/geneve-reperes-simplified.png'))
      } else if (id !== 'sion-historique') {
        const folder = family === 'europe' ? 'world' : family
        for (const variant of ['photo.webp', 'annotated.webp', 'simplified.png']) {
          await access(resolve(`src/math/media/spatial/${folder}/${id}-${variant}`))
        }
      }
      for (const [columns, rows] of [[4, 3], [8, 5], [12, 9]]) {
        for (let target = 0; target < places.length; target++) {
          const options = { planId: id, columns, rows, target }
          const { plan, selected, bank } = realMapQuestionChoices(options)
          assert.deepEqual(plan.grid, { columns, rows })
          assert.deepEqual(selected.map(entry => entry.id.split('-')[1]), ['0', '1', '3', '5'])
          assert.equal(selected[0].question.answer, `Dans la case ${plan.places[target].code}.`)
          if (target === 0) {
            assert.equal(new Set(bank.map(entry => entry.id)).size, bank.length)
            const group = template => bank.filter(entry => entry.id.split('-')[1] === template)
            for (const template of ['0', '1', '2', '7']) assert.equal(group(template).length, places.length)
            for (const template of ['3', '5']) assert.equal(group(template).length, places.length * (places.length - 1))
            group('1').forEach(({ question }, i) => {
              const checked = question.choices.filter(choice => choice.correct).map(choice => choice.label).sort()
              assert.deepEqual(checked, plan.places.filter(p => p.code === plan.places[i].code).map(p => p.name).sort())
            })
            const distances = new Map(group('5').map(entry => [entry.id, entry.question.answer]))
            for (const { id: key, question, route: { from, to, color } } of group('3')) {
              assert(question.prompt.includes(color.name))
              assert(question.answer.startsWith(from.code) && question.answer.endsWith(to.code))
              const distance = Math.abs(from.column - to.column) + Math.abs(from.row - to.row)
              assert.equal(parseInt(distances.get(key.replace('-3', '-5'))), distance)
            }
          }
          const { posts, questions: axes } = realMapPractice({ ...options, notation: 'coordinates' })
          assert.equal(posts.length, 10)
          assert.equal(new Set(posts.map(post => `${post.column},${post.row}`)).size, 10)
          assert(posts.every(post => post.column >= 0 && post.column <= columns && post.row >= 0 && post.row <= rows))
          assert.deepEqual(axes[0].posts.map(post => post.name), ['D', 'A', 'P1', 'P3', 'P4', 'P6'])
          assert.deepEqual(posts.filter(post => post.given), axes[1].posts)
        }
      }
    }
  })

  await test('valley maps cover every landmark and every directed route', async () => {
    const { townMapBank, townPlan, townMapTask, townLandmarkIds } = await server.ssrLoadModule('/src/math/town-map.ts')
    const { originalTownMap, townMapScenes } = await server.ssrLoadModule('/src/math/town-map-scenes.ts')
    const bank = townMapBank()
    const n = townLandmarkIds.length
    assert.deepEqual(Object.values(bank).map(group => group.length), [n, n, n * (n - 1), n * (n - 1)])
    for (const { id } of [originalTownMap, ...townMapScenes]) {
      const plan = townPlan(id)
      for (const trip of bank.trajet) {
        const { path } = townMapTask(trip, plan)
        assert(path?.length > 1, id)
        assert(path.every(({ x, y }) => !plan.water.has(String.fromCharCode(65 + x) + (y + 1))))
      }
    }
  })

  await test('fundamental practice has a guided item and a consistent second answer', () => {
    const { PLACE_VALUE_PRACTICE, DECIMAL_LINE_PRACTICE, SHAPE_PRACTICE, LENGTH_PRACTICE } = fundamentals
    for (let seed = 1; seed <= 32; seed++) {
      const numbers = itemsFor(PLACE_VALUE_PRACTICE, 'nombres', 'algèbre', 'facile', seed)
      assert(numbers[0].baseTen.tens > 0)
      assert.equal(numbers[1].baseTen.tens, 0)
      for (const item of numbers) {
        const { hundreds, tens, ones } = item.baseTen
        assert.equal(item.answer, `${hundreds * 100 + tens * 10 + ones} = ${hundreds * 100} + ${tens * 10} + ${ones}`)
      }
      const lines = itemsFor(DECIMAL_LINE_PRACTICE, 'decimaux', 'algèbre', 'avance', seed)
      assert.deepEqual(lines.map(({ numberLine }) => numberLine.labelAt), [1, 10])
      for (const { numberLine, answer } of lines) {
        const { start, target, step, labelAt } = numberLine
        assert.notEqual(target, labelAt)
        assert.equal(step, 0.01)
        assert.equal(Math.round((start + target * step) * 100), Math.round(Number.parseFloat(answer.replace(',', '.')) * 100))
      }
      const shapes = itemsFor(SHAPE_PRACTICE, 'figures', 'géométrie', 'facile', seed)
      assert.notEqual(shapes[0].shapePractice.kind, shapes[1].shapePractice.kind)
      assert.equal(shapes[0].shapePractice.angle, 0)
      assert(shapes[1].shapePractice.angle > 0)
      for (const { lengthPractice, answer } of itemsFor(LENGTH_PRACTICE, 'conversions', 'géométrie', 'avance', seed)) {
        const { cm, mm } = lengthPractice
        assert.equal(answer, `${cm * 10} mm + ${mm} mm = ${cm * 10 + mm} mm.`)
      }
    }
  })

  await test('short problems preserve the illustrated givens, the unit and the calculation', () => {
    const { SHORT_PROBLEM_HOURS, SHORT_PROBLEM_PRICES, SHORT_PROBLEM_DISTANCES, rebuildShortProblem } = shortProblems
    const prompts = new Set()
    for (const type of [SHORT_PROBLEM_HOURS, SHORT_PROBLEM_PRICES, SHORT_PROBLEM_DISTANCES]) {
      for (const difficulty of ['facile', 'moyen', 'avance']) {
        const variants = new Set()
        for (let seed = 1; seed <= 256; seed++) {
          const items = itemsFor(type, 'problemes', 'algèbre', difficulty, seed)
          assert.deepEqual(items.map(item => item.shortProblem.guided), [true, false])
          assert.notEqual(items[0].prompt, items[1].prompt)
          for (const item of items) {
            assert(item.prompt.split('\n').at(-1).endsWith('?'))
            assert(item.calcAnswer && item.responseAnswer)
            for (const { facts } of item.shortProblem.diagram.rows) {
              for (const { value } of facts) assert(item.prompt.includes(value))
            }
            const { duration, minute, first, second, third, fourth } = item.problemVars
            if (type === SHORT_PROBLEM_HOURS) {
              assert.equal(item.answer, `Le trajet dure ${duration} min.`)
              assert.equal(minute + duration < 60, difficulty === 'facile')
            } else if (type === SHORT_PROBLEM_PRICES) {
              const total = (Math.round(first * 100) + Math.round(second * 100)) / 100
              assert(item.answer.endsWith(`${total.toFixed(2).replace('.', ',')} CHF.`))
            } else if (difficulty === 'avance') {
              assert.notEqual(first + second, third + fourth)
              assert.equal(item.answer, `Le trajet ${first + second < third + fourth ? 'A' : 'B'} est plus court avec ${Math.min(first + second, third + fourth)} m.`)
            } else {
              const metres = first * (difficulty === 'moyen' ? 1000 : 1) + second
              assert.equal(item.answer, `Le trajet mesure ${metres} m.`)
            }
            variants.add(item.prompt)
          }
        }
        assert(variants.size >= 100)
        for (const prompt of variants) {
          assert(!prompts.has(prompt))
          prompts.add(prompt)
        }
      }
    }

    const context = { type: SHORT_PROBLEM_HOURS, difficulty: 'moyen', variant: 0, guided: true }
    const edited = rebuildShortProblem(context, { hour: 9, minute: 55, duration: 20 })
    assert.equal(edited.shortProblem.diagram.rows[0].facts[1].value, '10 h 15')
    assert(edited.prompt.includes('10 h 15'))
    assert(edited.calcAnswer.includes('5 min + 15 min = 20 min'))
    assert.equal(rebuildShortProblem(context, { hour: 9, minute: 60, duration: 20 }), undefined)
    const equalRoutes = rebuildShortProblem({ ...context, type: SHORT_PROBLEM_DISTANCES, difficulty: 'avance' }, {
      first: 200, second: 320, third: 240, fourth: 280,
    })
    assert.equal(equalRoutes.answer, 'Les deux trajets mesurent 520 m.')
  })
} finally {
  await server.close()
}
