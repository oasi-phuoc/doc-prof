import assert from 'node:assert/strict'
import { access } from 'node:fs/promises'
import { resolve } from 'node:path'
import test from 'node:test'
import { createServer } from 'vite'

const server = await createServer({
  configFile: false,
  resolve: { alias: { '@': resolve('src') } },
  optimizeDeps: { noDiscovery: true, include: [] },
  server: { middlewareMode: true, watch: null, hmr: false, ws: false },
  appType: 'custom',
})

try {
  const { algebraTopics, geometryTopics, defaultPage, firstTypeFor, typesForTopic } = await server.ssrLoadModule('/src/math/catalog.ts')
  const { MATH_THEORY_PREFIX, mathTheoryLessons, mathTheoryUnitsByTopic } = await server.ssrLoadModule('/src/math/theory-lessons.ts')
  const { buildWorksheets } = await server.ssrLoadModule('/src/math/generate.ts')
  const { typeChoicesForBlock, typeMenuChoicesForBlock } = await server.ssrLoadModule('/src/components/generator/generator-derived.ts')
  const openings = (sheets) => sheets.filter(({ blocks }) => (blocks[0]?.mathStudyPage ?? 1) === 1)

  const configs = [...algebraTopics, ...geometryTopics]
    .filter(({ id }) => id !== 'addition' && id !== 'soustraction' && Object.hasOwn(mathTheoryLessons, id))
    .map(({ domain, id }) => ({
      ...defaultPage(domain),
      domain,
      topic: id,
      exerciseType: MATH_THEORY_PREFIX + id,
      columns: 1,
      count: 1,
    }))

  await test('saved topic-wide theories preserve the order of their illustrated parts', async () => {
    const sheets = openings(buildWorksheets(configs, 41))
    const { geometryFoundationsVisuals } = await server.ssrLoadModule('/src/components/item-view/geometry-foundations-visuals.tsx')
    for (const [index, config] of configs.entries()) {
      assert.equal(typeChoicesForBlock(config.domain, config)[0].id, config.exerciseType)
      const { continuation = [], ...lesson } = mathTheoryLessons[config.topic]
      const parts = [lesson, ...continuation]
      const rendered = sheets.filter((sheet) => sheet.configIndex === index)
      assert.equal(rendered.length, parts.length)
      for (const [partIndex, sheet] of rendered.entries()) {
        assert.equal(Boolean(sheet.isContinuation), partIndex > 0)
        assert.equal(sheet.blocks[0].sourceBlockIndex, 0)
        assert.equal(sheet.items.length, 1)
        const { mathTheory, answer } = sheet.items[0]
        assert.equal(answer, '')
        assert.equal(mathTheory.illustration, parts[partIndex].illustration)
        if (config.domain === 'géométrie' && mathTheory.guide?.geometry) {
          assert.equal(mathTheory.guide.geometry.examples.length, 2)
        } else {
          assert.equal(mathTheory.title, parts[partIndex].title)
        }
        assert.equal(mathTheory.heading, parts[partIndex].heading)
        if (mathTheory.heading) {
          assert(mathTheory.heading.endsWith('?'))
          assert.notEqual(mathTheory.heading, mathTheory.title)
        }
        assert(mathTheory.words.length || mathTheory.multiplicationTables)
        if (mathTheory.studyDiagram) assert(mathTheory.studyDiagram.marks.length > 0)
        if (mathTheory.illustration && !mathTheory.studyDiagram && !geometryFoundationsVisuals[mathTheory.illustration]) {
          await access(resolve('src/math/media/theory/falc', mathTheory.illustration + '.png'))
        }
      }
    }
  })

  const addition = {
    ...defaultPage('algèbre'), topic: 'addition', exerciseType: 'math-theorie-addition', count: 1, columns: 1,
  }

  await test('addition lessons are titled by notion and alternate with the matching exercises', async () => {
    const ordered = [
      ['math-theorie-addition', 'L’addition jusqu’à 5'],
      ['addition-images', 'Additions en images'],
      ['addition-ligne', 'En ligne'],
      ['math-theorie-addition-decomposition', 'Décomposer pour additionner'],
      ['addition-decompose', 'Calcul mental'],
      ['math-theorie-addition-trou', 'Compléter une addition à trou'],
      ['math-theorie-addition-colonne', 'L’addition en colonnes'],
      ['addition-colonne', 'En colonnes'],
    ]
    const types = typesForTopic('addition')
    const core = new Set(ordered.map(([id]) => id))
    assert.deepEqual(types.filter(({ id }) => core.has(id)).map(({ id, label }) => [id, label]), ordered)
    assert.equal(new Set(types.map(({ id }) => id)).size, types.length)
    assert.deepEqual(typeChoicesForBlock('algèbre', addition), types)
    assert.equal(firstTypeFor('algèbre', 'addition').id, addition.exerciseType)
    const { buildTopicWorksheetPages } = await server.ssrLoadModule('/src/components/generator/usePageNavigation.ts')
    const generated = buildTopicWorksheetPages('algèbre', addition, () => ({}))
    assert.deepEqual([...new Set(generated.map(({ exerciseType }) => exerciseType))], types.map(({ id }) => id))
    assert.equal(generated[0].count, 1)
    assert.equal(generated[1].count, 6)
  })

  await test('each addition theory produces two editable pages without exercise questions', () => {
    const lessons = [
      ['math-theorie-addition', 'introduction'],
      ['math-theorie-addition-decomposition', 'decomposition'],
      ['math-theorie-addition-trou', 'trou'],
      ['math-theorie-addition-colonne', 'colonne'],
    ]
    for (const [exerciseType, lesson] of lessons) {
      const sheets = buildWorksheets([{ ...addition, exerciseType }], 41)
      assert.equal(sheets.length, 2)
      for (const [index, sheet] of sheets.entries()) {
        const block = sheet.blocks[0]
        assert.equal(Boolean(sheet.isContinuation), index > 0)
        assert.equal(block.exerciseType, exerciseType)
        assert.equal(block.itemOffset, index)
        assert.equal(block.items.length, 1)
        const [{ layout, mathTheory, answer, noPoints }] = block.items
        assert.equal(layout, 'theory')
        assert.equal(answer, '')
        assert.equal(noPoints, true)
        assert.equal(mathTheory.topic, 'addition')
        assert.deepEqual(mathTheory.additionSheet, { lesson, page: index + 1 })
        assert(mathTheory.goal.split('\n').length >= 2)
        if (index === 0) {
          assert(mathTheory.example.length > 0)
          assert(mathTheory.words.length > 0)
        } else {
          assert.equal(mathTheory.example, '')
          assert(mathTheory.steps.length > 0)
        }
      }
      const compact = buildWorksheets([{ ...addition, exerciseType, worksheetPaper: 'a5' }], 41)
      assert.deepEqual(compact.map(({ blocks }) => blocks[0].mathStudyPage), [1, 2, 3])
      assert.deepEqual(compact.map(({ items }) => items.map(item => item.mathTheory.additionSheet.page)), [[1], [1, 2], [2]])
    }
  })

  await test('addition sheets preserve surrounding exercises and already edited lessons', () => {
    const exerciseType = 'math-theorie-addition-decomposition'
    const extraBlocks = [{ topic: 'addition', exerciseType: 'addition-images', count: 2, columns: 2 },
      { topic: 'addition', exerciseType: 'addition-ligne', count: 1, columns: 1 },
      { topic: 'addition', exerciseType, count: 1, columns: 1 }]
    const sheets = buildWorksheets([{ ...addition, extraBlocks }], 41)
    assert.deepEqual(sheets.map((sheet) => sheet.blocks.map((block) => block.exerciseType)), [
      [addition.exerciseType], [addition.exerciseType], ['addition-images'], ['addition-ligne'], [exerciseType], [exerciseType],
    ])
    assert.deepEqual(sheets.map((sheet) => sheet.blocks.map((block) => block.sourceBlockIndex)), [[0], [0], [1], [2], [3], [3]])
    const exerciseItems = sheets.slice(2, 4).flatMap(({ items }) => items)
    assert.equal(exerciseItems.length, 3)
    assert(exerciseItems.every((item) => item.mathTheory === undefined))

    const { continuation: _continuation, ...legacy } = mathTheoryLessons.addition
    const lesson = { ...legacy, topic: 'addition', goal: 'Je réunis mes deux groupes.' }
    const libreItems = [{ layout: 'theory', mathTheory: lesson, answer: '', noPoints: true }]
    const restored = buildWorksheets([{ ...addition, libreItems }], 41)
    assert.equal(restored.length, 1)
    assert.equal(restored[0].items[0].mathTheory.goal, lesson.goal)
    assert.equal(restored[0].items[0].mathTheory.additionSheet, undefined)
  })

  await test('addition pictures represent two groups totalling up to 10 in one column', async () => {
    const { buildFicheRecipe, parseFicheRecipe } = await server.ssrLoadModule('/src/fiches/recipe.ts')
    const { worksheetBlockColumns } = await server.ssrLoadModule('/src/math/worksheet-columns.ts')
    const { withMathObjectQuantities } = await server.ssrLoadModule('/src/math/object-quantities.ts')
    const pages = [{ ...addition, exerciseType: 'addition-images', count: 10, columns: 2 }]
    const seed = 41
    const sheets = buildWorksheets(pages, seed)
    const items = sheets.flatMap(sheet => sheet.items)
    assert.equal(sheets[0].blocks[0].instruction, 'Compte les objets. Écris le total.')
    assert(sheets.every(sheet => sheet.blocks.every(block => worksheetBlockColumns(block) === 1)))
    assert.equal(items.length, 10)
    assert.equal(new Set(items.map(({ a, b }) => `${a}+${b}`)).size, 10)
    assert.deepEqual(new Set(items.map(({ additionObject }) => additionObject)), new Set(['apple', 'cup', 'book']))
    assert(items.some(({ result }) => result === 10))
    for (const { a, b, op, result, answer } of items) {
      assert.equal(op, '+')
      assert(a > 0 && b > 0 && a + b <= 10)
      assert.equal(result, a + b)
      assert.equal(answer, String(result))
    }
    const edited = withMathObjectQuantities(items[0], 0, { 'math:0:premier-groupe': 1, 'math:0:deuxieme-groupe': 9 }, 'addition-images')
    assert.deepEqual([edited.a, edited.b, edited.result], [1, 9, 10])
    const saved = buildFicheRecipe({
      pages, seed, institutional: {}, evalMode: false, pointsPerQuestion: 1, libreMode: false, libreSnapshot: null,
    })
    const reopened = parseFicheRecipe(JSON.parse(JSON.stringify(saved)))
    assert(reopened)
    assert.deepEqual(buildWorksheets(reopened.pages, reopened.seed).flatMap(sheet => sheet.items), items)
  })

  await test('picture bags mix ten sweets and bubble count changes a single activity', async () => {
    const { bagArithmeticItems, bagSweets, BUBBLE_CHARACTERS, illustratedArithmeticItems } = await server.ssrLoadModule('/src/math/illustrated-arithmetic.ts')
    const { createRng } = await server.ssrLoadModule('/src/math/rng.ts')
    const { inlineOp } = await server.ssrLoadModule('/src/math/column-arith.ts')
    const type = 'addition-images-ii'
    const items = bagArithmeticItems(type, 2000, createRng(41))
    assert.equal(items.length, 2000)
    assert(items.every(({ a, b, result }) => a >= 1 && a <= 100 && b >= 1 && b <= 20 && result === a + b))
    assert(items.some(({ a, b }) => a === 100 && b === 20))
    const bagType = typesForTopic('addition').find(({ id }) => id === type)
    assert.equal(bagType.preferredColumns, 1)
    assert.equal(bagType.preferredCount, 5)
    const sweets = bagSweets(100, 20)
    assert.equal(sweets.length, 20)
    assert.equal(new Set(sweets).size, 10)
    await Promise.all([...new Set(sweets)].map(src => access(resolve('public' + src))))
    const [legacy] = buildWorksheets([{ ...addition, exerciseType: type, libreItems: [
      { ...inlineOp('+', 4, 25, 29), bagObject: 'pomme' },
    ] }], 41)
    assert.deepEqual([legacy.items[0].a, legacy.items[0].b, legacy.items[0].result], [4, 20, 24])

    const drawn = new Set(Array.from({ length: 100 }, (_, seed) =>
      illustratedArithmeticItems('addition-images-iii', 1, createRng(seed + 1), undefined, 1, 1)[0].illustratedArithmetic.character))
    assert.deepEqual(drawn, new Set(BUBBLE_CHARACTERS))
    assert.equal(drawn.size, 10)
    await Promise.all([...drawn].map(slug => access(resolve(`public/lib/images/maths/collections/bulles/${slug}.webp`))))

    for (const [bubbleCount, bubbleTarget] of [[1, undefined], [14, 10], [24, 1], [24, 100]]) {
      const [sheet] = buildWorksheets([{ ...addition, exerciseType: 'addition-images-iii', count: 4, bubbleCount, bubbleTarget }], 41)
      const target = bubbleTarget ?? 10
      assert.equal(sheet.items.length, 1)
      assert.equal(sheet.blocks[0].instruction, `Colorie toutes les bulles qui font ${target}.`)
      const [{ illustratedArithmetic, answer }] = sheet.items
      assert.equal(illustratedArithmetic.target, target)
      assert.equal(illustratedArithmetic.sums.length, bubbleCount)
      assert.equal(new Set(illustratedArithmetic.sums.map(pair => pair.join('+'))).size, bubbleCount)
      const correct = illustratedArithmetic.sums.filter(([a, b]) => a + b === target).map(([a, b]) => `${a} + ${b}`)
      assert(correct.length)
      assert.deepEqual(new Set(answer.split(', ')), new Set(correct))
    }
  })

  await test('fishing pairs one adjustable addition with each of ten different results', async () => {
    const { illustratedArithmeticValueEditor } = await server.ssrLoadModule('/src/math/libre-illustrated-arithmetic.ts')
    const { fishingDecoys } = await server.ssrLoadModule('/src/math/illustrated-arithmetic.ts')
    const { createRng } = await server.ssrLoadModule('/src/math/rng.ts')
    const sheets = buildWorksheets([{ ...addition, exerciseType: 'addition-peche-aux-resultats', count: 5, fishingDecoyCount: 10 }], 41)
    assert.equal(sheets.length, 1)
    const [sheet] = sheets
    assert.equal(sheet.items.length, 1)
    const [item] = sheet.items
    const { sums, totals, mirroredFish, decoyCount } = item.illustratedArithmetic
    assert.equal(decoyCount, 10)
    const decoys = fishingDecoys(totals, createRng(41), decoyCount)
    assert.equal(new Set(decoys).size, 10)
    assert(decoys.every(value => !totals.includes(value)))
    assert.deepEqual(fishingDecoys(totals, createRng(41), 0), [])
    assert.equal(sums.length, 10)
    assert.equal(new Set(totals).size, 10)
    assert.deepEqual(new Set(sums.map(([a, b]) => a + b)), new Set(totals))
    assert(totals.every(total => total >= 0 && total <= 100))
    assert.equal(mirroredFish.filter(Boolean).length, 5)
    const model = illustratedArithmeticValueEditor(item)
    assert(model.controls.every(field => field.min === 0 && field.max === 100))
    const next = Array.from({ length: 101 - sums[0][1] }, (_, a) => a)
      .find(a => !totals.includes(a + sums[0][1]))
    const changed = model.change(0, next)
    assert.equal(changed.illustratedArithmetic.sums[0][0], next)
    assert(changed.illustratedArithmetic.totals.includes(next + sums[0][1]))
  })

  await test('line additions default to twelve questions and keep two columns with five terms', async () => {
    const { worksheetBlockColumns } = await server.ssrLoadModule('/src/math/worksheet-columns.ts')
    const exerciseType = 'addition-ligne'
    const type = typesForTopic('addition').find(({ id }) => id === exerciseType)
    assert.equal(type.preferredCount, 12)
    assert.equal(type.preferredColumns, 2)
    const config = { ...addition, exerciseType, count: type.preferredCount, columns: type.preferredColumns }
    for (const terms of [undefined, 5]) {
      const sheets = buildWorksheets([{ ...config, lineTermCount: terms }], 41)
      const items = sheets.flatMap(sheet => sheet.items)
      assert.equal(items.length, 12)
      assert(sheets.every(sheet => sheet.blocks.every(block => worksheetBlockColumns(block) === 2)))
      assert(items.every(item => (item.lineOperands?.length ?? 2) === (terms ?? 2)))
    }
  })

  await test('addition variants preserve the operands and use the requested grid widths', async () => {
    const { exerciseTypeById } = await server.ssrLoadModule('/src/math/catalog.ts')
    const type = exerciseTypeById['addition-colonne']
    assert.deepEqual([type.preferredCount, type.preferredColumns], [12, 3])
    const config = { ...addition, exerciseType: type.id, count: 12, columns: 3 }
    const build = (patch) => buildWorksheets([{ ...config, ...patch }], 41).flatMap(({ items }) => items)
    const placed = build({ additionColumnDigits: 7 })
    const toPlace = build({ additionColumnVariant: 'a-poser', additionColumnDigits: 4 })
    assert.equal(placed.length, 12)
    assert.ok(placed.every(({ digitsA, layout }) => digitsA.length === 7 && layout === 'column'))
    assert.ok(toPlace.every(({ digitsA, layout, prompt }) => digitsA.length === 4 && layout === 'column-empty' && prompt.includes('+')))
    assert.deepEqual(toPlace.map(({ a, b }) => [a, b]), placed.map(({ a, b }) => [a, b]))
    const large = build({ count: 1, numberLibre: true, numberMin: 999, numberMax: 999, additionColumnDigits: 2 })[0]
    assert.equal(large.digitsResult.join(''), String(large.result))
    assert.ok(large.digitsResult.length >= 4)
    const table = exerciseTypeById['addition-tableau']
    assert.deepEqual([table.preferredCount, table.preferredColumns], [4, 2])
    for (const variant of ['cells', 'headers', 'mixed']) {
      const items = build({ exerciseType: table.id, count: 4, columns: 2, additionTableVariant: variant })
      assert.equal(items.length, 4)
      assert.ok(items.every(({ opTable }) => opTable.variant === variant && opTable.cols.length === opTable.rows.length))
    }
  })

  await test('TPM continues to generate the original addition theory', () => {
    const parts = buildWorksheets([{ ...addition, domain: 'tpm' }], 41).map((sheet) => sheet.items[0].mathTheory)
    assert.equal(parts.length, 6)
    assert.deepEqual(parts.slice(0, 3).map(({ illustration }) => illustration), ['addition-en-ligne', 'addition-a-trou', 'addition'])
    assert.equal(parts[2].heading, 'Comment additionner ?')
    assert(parts.every(({ additionSheet }) => additionSheet === undefined))
  })

  await test('written subtraction theory numbers its lessons I to IV', async () => {
    const { subtractionTheoryForType } = await server.ssrLoadModule('/src/math/subtraction-theory.ts')
    const subtraction = typesForTopic('soustraction').filter(({ id }) => subtractionTheoryForType(id))
    const sheets = buildWorksheets(subtraction.map(({ id }) => ({
      ...defaultPage('algèbre'), topic: 'soustraction', exerciseType: id, count: 1, columns: 1,
    })), 41)
    assert.deepEqual(openings(sheets).map(({ items }) => items[0].mathTheory.subtraction.numeral), ['I', 'II', 'III', 'IV'])
    assert.deepEqual(sheets.map(({ blocks }) => blocks[0].mathStudyPage), [1, 2, 1, 2, 1, 2, 1, 2])
  })

  await test('written arithmetic follows the introductory lesson and has its own explanations', () => {
    const parts = (id) => {
      const config = configs.find(({ topic }) => topic === id)
      return openings(buildWorksheets([config], 41)).map((sheet) => sheet.items[0].mathTheory)
    }
    assert.deepEqual(parts('multiplication').map(({ illustration, title }) => illustration ?? title),
      ['multiplication-en-ligne', 'Tables de multiplication de 1 à 12', 'multiplication-a-trou', 'multiplication-colonne', 'multiplication-deux-chiffres'])
    assert.deepEqual(parts('division').slice(0, 5).map(({ illustration }) => illustration), ['division-en-ligne', 'division-a-trou', 'division', 'division-posee', 'division-zero-quotient'])
    assert.equal(parts('decimaux').find(({ illustration }) => illustration === 'decimaux-diviseur')?.example,
      '7,5 ÷ 0,3 = 75 ÷ 3 = 25. 7,5 ÷ 0,03 = 750 ÷ 3 = 250.')
    assert.deepEqual(parts('problemes').slice(0, 4).map(({ illustration }) => illustration),
      ['problemes', 'problemes-de-plus', 'problemes-de-moins', 'problemes-quantite-depart'])
    assert.match(parts('problemes')[3].example, /7 − 2 = 5/)
    assert.deepEqual(parts('equations').map(({ illustration }) => illustration), [
      'equations', 'equation-isoler', 'equation-deux-cotes', 'equation-fraction', 'equation-racine', 'equation-carre',
      'systeme-verifier', 'systeme-substitution', 'systeme-addition', 'systeme-addition-preparer',
    ])
  })

  await test('la théorie I de multiplication présente les facteurs et réserve sa troisième page aux tables', () => {
    const config = { ...defaultPage('algèbre'), topic: 'multiplication', exerciseType: 'math-theorie-multiplication-groupes', count: 1, columns: 1 }
    for (const a5 of [false, true]) {
      const sheets = buildWorksheets([config], 41, 1, { a5 })
      assert.equal(sheets.length, 3)
      assert.deepEqual(sheets.map(({ blocks }) => blocks[0].mathStudyPage), [1, 2, undefined])
      assert(sheets[0].items[0].mathTheory.words.some(([word]) => word === 'Facteurs'))
      assert.equal(sheets[2].items[0].mathTheory.multiplicationTables, true)
      assert(sheets.every(({ items }) => items[0].mathTheory.title !== 'Multiplier des groupes'))
    }
  })

  await test('geometry menus and worksheets place each theory before its exercises, with the glossaries at the end', async () => {
    const { buildTopicWorksheetPages } = await server.ssrLoadModule('/src/components/generator/usePageNavigation.ts')
    const { isMathTopicGlossary, mathGlossaryBank, mathGlossaryCompletionType, MATH_TOPIC_GLOSSARY_PREFIX } = await server.ssrLoadModule('/src/math/glossary-banks.ts')
    for (const { id: topic } of geometryTopics) {
      const units = mathTheoryUnitsByTopic[topic]
      assert(units?.length, topic)
      const planned = units.flatMap(({ id, exercises }) => [id, ...exercises])
      const types = typesForTopic(topic)
      const config = { ...defaultPage('géométrie'), topic, exerciseType: types[0].id }
      const menu = typeMenuChoicesForBlock('géométrie', config).map(({ id }) => id)
      assert.deepEqual(menu, types.map(({ id }) => id), topic)
      const generated = buildTopicWorksheetPages('géométrie', config, () => ({}))
      assert.deepEqual([...new Set(generated.map(({ exerciseType }) => exerciseType))], menu, topic)
      assert.equal(menu[0], units[0].id, topic)
      const glossary = MATH_TOPIC_GLOSSARY_PREFIX + topic
      const completion = mathGlossaryCompletionType(topic)
      assert.deepEqual(menu.slice(-2), [glossary, completion], topic)
      assert.deepEqual(menu.filter(id => !isMathTopicGlossary(id) && id !== completion), planned, topic)
      const bank = mathGlossaryBank(glossary)
      assert(bank.every(({ definition }) => definition.trim()), topic)
      assert.equal(new Set(bank.map(({ id }) => id)).size, bank.length, topic)
      const review = buildWorksheets(generated.slice(-2), 41).flatMap(({ items }) => items)
      const completed = review.filter(item => item.glossary?.completeTerm)
      assert.equal(review.length - completed.length, bank.length, topic)
      assert.equal(completed.length, 8, topic)
      for (const { glossary: { sourceId }, answer } of completed) {
        assert.equal(answer, bank.find(({ id }) => id === sourceId).term)
      }
    }
    const shapes = typesForTopic('proprietes-formes').map(({ id }) => id)
    const { shapeStudies, shapePropertyType, SHAPE_PROPERTIES_REVIEW } = await server.ssrLoadModule('/src/math/shape-properties.ts')
    for (const study of shapeStudies) {
      const index = shapes.indexOf('math-theorie-proprietes-formes-' + study.id)
      assert(index >= 0)
      assert.equal(shapes[index + 1], shapePropertyType(study))
      assert(shapes.indexOf(SHAPE_PROPERTIES_REVIEW) > index)
    }
    const locations = typesForTopic('reperage').map(({ id }) => id)
    for (const archived of ['reperage-plan-trajet-court', 'reperage-plan-orientation', 'reperage-plan-cases']) {
      assert(!locations.includes(archived))
    }
  })

  await test('every geometry topic has a diagram-based workshop with reproducible questions and answers', async () => {
    const { geometryPractice } = await server.ssrLoadModule('/src/math/geometry-curriculum-practice.ts')
    const { isometryDrawing } = await server.ssrLoadModule('/src/math/isometry.ts')
    const { isPythagorasPractice, pythagorasAnswer } = await server.ssrLoadModule('/src/math/pythagoras.ts')
    const { pythagorasDrawing } = await server.ssrLoadModule('/src/math/pythagoras-drawings.ts')
    const exercises = new Set(Object.values(geometryPractice))
    for (const { id: topic } of geometryTopics) {
      const type = typesForTopic(topic).find(({ id }) => exercises.has(id) || isPythagorasPractice(id))
      assert(type, topic)
      const config = { ...defaultPage('géométrie'), topic, exerciseType: type.id, count: 1, columns: 1 }
      const build = seed => buildWorksheets([config], seed)[0].items[0]
      assert.deepEqual(build(41), build(41), topic)
      const signatures = new Set()
      for (let seed = 1; seed <= 16; seed++) {
        const { isometry, measurementWorkshop: workshop, worksheetPractice, answer } = build(seed)
        if (isometry) {
          const drawing = isometryDrawing(isometry)
          assert(drawing.original.length && drawing.solution.length)
          signatures.add(isometry.modelId)
          continue
        }
        const pythagoras = worksheetPractice?.pythagoras
        if (pythagoras) {
          const diagram = pythagorasDrawing(pythagoras)
          assert(diagram.marks.length && diagram.width > 0 && diagram.height > 0)
          assert.equal(answer, pythagorasAnswer(pythagoras))
          signatures.add(JSON.stringify(diagram))
          continue
        }
        assert(workshop.marks.length && workshop.width > 0 && workshop.height > 0)
        assert.equal(answer, workshop.questions.map(question => question.solution).join(' · '))
        for (const { prompt, solution, choices } of workshop.questions) {
          assert(prompt && solution)
          if (choices) assert(choices.includes(solution))
        }
        signatures.add(JSON.stringify(workshop))
      }
      assert(signatures.size > 1, topic)
    }
  })

  await test('Isométrie shares selected figures, keeps each transformation exact and hides student solutions', async () => {
    const { topicsForDomain, exerciseTypeById } = await server.ssrLoadModule('/src/math/catalog.ts')
    const { isometryDrawing, isometryFigures, isometryModelsFor, isometryVariants, projectGridPoint, REFLECTION_GRID_EXERCISE } = await server.ssrLoadModule('/src/math/isometry.ts')
    const { worksheetBlockColumns } = await server.ssrLoadModule('/src/math/worksheet-columns.ts')
    const { IsometryBlock } = await server.ssrLoadModule('/src/components/item-view/isometry.tsx')
    const { createElement } = await import('react')
    const { renderToStaticMarkup } = await import('react-dom/server')
    const topics = topicsForDomain('géométrie')
    const position = topics.findIndex(({ id }) => id === 'reperage')
    assert.deepEqual(topics.slice(position + 1, position + 3).map(({ label }) => label), ['Isométrie', 'Vues solides'])
    assert.equal(topics.at(-1).label, 'Pythagore')
    assert(!topics.some(({ label }) => label === 'Heures et durées'))
    assert.equal(new Set(isometryFigures.map(({ id }) => id)).size, isometryFigures.length)
    assert.equal(isometryFigures.length, 300)
    assert.equal(new Set(isometryFigures.map(model => model.label)).size, isometryFigures.length)
    assert.equal(new Set(isometryFigures.map(model => JSON.stringify(model.paths))).size, isometryFigures.length)
    // Les numéros des planches suivent l'ordre du sélecteur de figures.
    assert.deepEqual([100, 101, 121, 141, 161, 181, 200, 201, 221, 241, 261, 281, 300].map(n => isometryFigures[n - 1].label), [
      'Tente de camping', 'Tête de lion', 'Camion de pompiers', 'Télévision à antennes',
      'Fraise', 'Couronne', 'Chapiteau de cirque',
      'Tête de tigre', 'Tour Eiffel', 'Tournevis', 'Tulipe', 'Dé à jouer', 'Coffre au trésor',
    ])
    for (const { id, paths } of isometryFigures) {
      for (const { points, radius } of paths) {
        if (radius != null) {
          assert(radius > 0 && points.length === 1, id)
        } else {
          assert(points.length >= 2, id)
        }
        assert(points.every(point => point.every(Number.isInteger)), id)
      }
    }
    const mushrooms = isometryFigures.find(model => model.id === 'champignons-a-damier')
    const cap = mushrooms.paths.find(({ points }) => points.some(([x, y]) => x === 10 && y === 4))
    assert.deepEqual(cap.points[0], cap.points.at(-1))
    assert(cap.points.some(([x, y]) => x === 3 && y === 4))
    const robot = isometryFigures.find(model => model.id === 'robot-en-cases-grises')
    assert.deepEqual(robot.paths.flatMap(({ fill }) => fill == null ? [] : [fill]), [0, 0])
    assert(!isometryFigures.some(({ id }) => /^(frise-|polygone-|hexagone-|quadrilatere-|silhouette-crenelee)/.test(id)))
    assert(isometryDrawing({ operation: 'copy', modelId: 'frise-de-triangles', variant: 'grille' }))
    for (const modelId of ['triangle-rectangle', 'fleche-en-zigzag', 'fleche-concave', 'navette-a-ailette',
      'rectangle-vertical', 'losange-vertical', 'losange-horizontal', 'triangle-oblique',
      'trapeze-rectangle', 'triangle-renverse', 'polygone-a-encoche', 'pentagone-a-pointe-laterale',
      'frise-a-segments-inclines', 'pentagone-irregulier', 'lettre-t-sur-quadrillage']) {
      assert(!isometryFigures.some(({ id }) => id === modelId), modelId)
    }
    for (const [exerciseType, operation] of [
      ['figures-reproduire', 'copy'], ['figures-agrandir', 'enlarge'], ['transformations-reduire', 'reduce'],
    ]) {
      assert(!Object.hasOwn(isometryVariants(exerciseType), 'original'))
      const legacy = { operation, modelId: 'tete-dours-sur-un-quadrillage-en-biais', variant: 'original' }
      assert.deepEqual(isometryDrawing(legacy), isometryDrawing({ ...legacy, variant: 'grille' }))
    }
    const types = ['figures-reproduire', 'figures-agrandir', 'transformations-reduire', 'transformations-translation',
      'transformations-quart-tour', 'transformations-symetrie-quadrillage', 'transformations-demi-tour-quadrillage']
    assert.deepEqual(Object.keys(isometryVariants('figures-reproduire')), ['amorce', 'repere', 'grille', 'points'])
    assert.deepEqual(Object.entries(isometryVariants('figures-agrandir')), Object.entries(isometryVariants('figures-reproduire')))
    assert.deepEqual(Object.entries(isometryVariants('transformations-reduire')), Object.entries(isometryVariants('figures-agrandir')))
    assert.deepEqual(Object.entries(isometryVariants(REFLECTION_GRID_EXERCISE)), Object.entries(isometryVariants('figures-reproduire')))
    assert.deepEqual(Object.entries(isometryVariants('transformations-translation')), Object.entries(isometryVariants('figures-reproduire')))
    assert.deepEqual(Object.entries(isometryVariants('transformations-quart-tour')), Object.entries(isometryVariants('figures-reproduire')))
    assert.deepEqual(Object.entries(isometryVariants('transformations-demi-tour-quadrillage')), Object.entries(isometryVariants('figures-reproduire')))
    assert.equal(exerciseTypeById[REFLECTION_GRID_EXERCISE].preferredCount, 2)
    const legacyReflection = { operation: 'reflect', modelId: isometryFigures[0].id, variant: 'horizontal' }
    assert.deepEqual(isometryDrawing(legacyReflection), isometryDrawing({ ...legacyReflection, variant: 'grille', reflectionAxis: 'x' }))
    for (const exerciseType of types) {
      assert.equal(exerciseTypeById[exerciseType].topic, 'transformations')
      const reflection = exerciseType === REFLECTION_GRID_EXERCISE
      const cases = Object.keys(isometryVariants(exerciseType)).flatMap(variant =>
        (reflection ? ['x', 'y'] : [undefined]).map(coordSymmetryAxis => ({ variant, coordSymmetryAxis })))
      for (const { variant, coordSymmetryAxis } of cases) {
        const config = { ...defaultPage('géométrie'), topic: 'transformations', exerciseType, count: 2, columns: 1,
          geometryWorkshopVariant: variant, coordSymmetryAxis }
        const worksheet = buildWorksheets([config], 41)
        const items = worksheet.flatMap(({ items }) => items)
        assert.equal(new Set(items.map(({ isometry }) => isometry.modelId)).size, 2)
        assert.deepEqual(worksheet.map(({ items }) => items.length), reflection ? [2] : [1, 1])
        assert.equal(worksheetBlockColumns(worksheet[0].blocks[0]), coordSymmetryAxis === 'x' ? 2 : 1)
        const operation = items[0].isometry.operation
        const models = isometryModelsFor(operation)
        if (reflection) assert(models.length > 0 && models.length <= isometryFigures.length)
        else assert.equal(models.length, isometryFigures.length)
        if (operation === 'copy') {
          assert(items.every(({ isometry }) => models.some(({ id }) => id === isometry.modelId)))
          for (const id of ['tete-de-chat-geometrique', 'bateau-a-quatre-hublots', 'papillon-a-points-sur-les-ailes',
            'deux-tours-a-losanges', 'petite-voiture', 'vaisseau-a-hublot-octogonal', 'cerises',
            'champignons-a-damier', 'parapluie-dentele', 'fusee-quadrillee', 'chien-de-profil', 'oiseaux-et-montagnes',
            'voilier-devant-la-ville', 'maison-a-trois-fenetres', 'baleine',
            'montgolfiere-a-motifs', 'fusee-a-hublots-carres',
            'animal-de-profil-sur-grille-oblique', 'maison-au-soleil-et-palissade', 'maison-a-losange-et-frise',
            'patin-a-glace', 'fusee-a-hublot-rond',
            'tortue-a-carapace-octogonale', 'robot-en-cases-grises', 'sapin-a-branches-etagees', 'escargot-en-escaliers']) {
            assert(models.some(model => model.id === id), id)
          }
        }
        for (const { id: modelId } of models) {
          const practice = { ...items[0].isometry, modelId }
          for (const reverse of practice.operation === 'rotate' ? [false, true] : [false]) {
            const { panels, original, solution, starter, center, axis, slide, guide } = isometryDrawing({ ...practice, reverse })
            const paired = ['copy', 'reduce', 'enlarge'].includes(operation)
            assert.equal(panels.length, paired ? 2 : 1)
            const horizontal = coordSymmetryAxis === 'x'
            const dimensions = reflection ? horizontal ? [15, 30] : [30, 15] : [16, 16]
            assert(panels.every(({ columns, rows }) => columns === dimensions[0] && rows === dimensions[1]))
            if (reflection) assert.deepEqual(axis, horizontal ? [[0, 15], [15, 15]] : [[15, 0], [15, 15]])
            for (const k of [0, 1]) {
              for (const paths of paired ? [original, solution] : [[...original, ...solution]]) {
                const values = paths.flatMap(({ points, radius = 0 }) => {
                  const reach = reflection ? Math.ceil(radius) : radius
                  return points.flatMap(point => [point[k] - reach, point[k] + reach])
                })
                const panel = paths === solution ? panels.at(-1) : panels[0]
                const middle = projectGridPoint(panel, [panel.columns / 2, panel.rows / 2])[k]
                const step = panel.basis[k][k]
                // Odd-sized figures need a one-cell difference between opposite margins.
                assert(Math.abs((Math.min(...values) + Math.max(...values)) / 2 - middle) <= .500001 * step,
                  `${operation} ${modelId} centering ${k}`)
              }
            }
            if (operation === 'copy') {
              const [model, answer] = panels
              assert.deepEqual(panels.map(({ columns, rows }) => [columns, rows]), [[16, 16], [16, 16]])
              assert.equal(model.x, answer.x)
              assert(answer.y > model.y + model.rows)
            }
            if (operation === 'enlarge' || operation === 'reduce') {
              const [model, answer] = panels
              assert.equal(model.y, answer.y)
              assert(answer.x > model.x + model.columns * model.basis[0][0])
              if (operation === 'enlarge') assert.deepEqual(original, isometryDrawing({ ...practice, operation: 'copy' }).original)
            }
            const ratio = practice.operation === 'enlarge' ? 2 : practice.operation === 'reduce' ? .5 : 1
            assert.equal(Boolean(starter), variant === 'amorce')
            if (center) {
              assert(center.every(n => Number.isInteger(2 * n)), modelId)
              assert(guide && original.some(({ points }, path) => points.some((point, i) =>
                point === guide.start && solution[path].points[i] === guide.end)), modelId)
              if (operation === 'rotate') {
                assert.equal(guide.arc.clockwise, !reverse)
                for (const [x, y] of [guide.start, guide.end]) {
                  assert(Math.abs(Math.hypot(x - center[0], y - center[1]) - guide.arc.radius) < 1e-6, modelId)
                }
              } else {
                assert.equal(guide.arc, undefined)
                assert.deepEqual(guide.start.map((n, k) => (n + guide.end[k]) / 2), center)
              }
            }
            if (slide) assert(slide.every(point => point.every(Number.isInteger)), modelId)
            for (const [paths, panel] of [[original, panels[0]], [solution, panels.at(-1)]]) {
              const step = operation === 'enlarge' && paths === solution || operation === 'reduce' && paths === original ? 2 : 1
              assert.deepEqual(panel.basis, [[step, 0], [0, step]])
              for (const { points, radius = 0 } of paths) {
                if (!radius) continue
                const [[x, y]] = points
                assert(x - panel.x >= radius - 1e-6 && x - panel.x <= panel.columns * step - radius + 1e-6, modelId)
                assert(y - panel.y >= radius - 1e-6 && y - panel.y <= panel.rows * step - radius + 1e-6, modelId)
              }
              const vertices = paths.flatMap(({ points, holes = [] }) => [...points, ...holes.flat()])
              if (reflection) assert(paths.every(({ points, holes = [], radius = 0 }) =>
                [...points, ...holes.flat()].every(point => paths === original
                  ? point[horizontal ? 1 : 0] + radius <= 15 : point[horizontal ? 1 : 0] - radius >= 15)), modelId)
              const fullSize = paired || reflection
              const divisions = fullSize ? 1 : 2
              const points = [[0, 0], [panel.columns, 0], [panel.columns, panel.rows], [0, panel.rows]]
                .map(point => projectGridPoint(panel, point))
              const [u, v] = panel.basis
              const det = u[0] * v[1] - u[1] * v[0]
              for (const [x, y] of vertices) {
                const a = x - points[0][0]
                const b = y - points[0][1]
                const column = (a * v[1] - b * v[0]) / det
                const row = (b * u[0] - a * u[1]) / det
                for (const value of [column, row]) {
                  assert(Math.abs(value * divisions - Math.round(value * divisions)) < 1e-6,
                    `${operation} ${modelId} off grid: ${column}, ${row}`)
                }
                assert(column >= -1e-6 && column <= panel.columns + 1e-6, `${exerciseType}/${variant}/${modelId} column ${column}`)
                assert(row >= -1e-6 && row <= panel.rows + 1e-6, `${exerciseType}/${variant}/${modelId} row ${row}`)
              }
            }
            // Compare every vertex, including small details in the original drawings.
            const start = original[0].points[0]
            const finish = solution[0].points[0]
            for (const [index, { points, radius }] of original.entries()) {
              if (radius) assert.equal(solution[index].radius, radius * ratio)
              for (const [i, [x, y]] of points.entries()) {
                const [a, b] = solution[index].points[i]
                let expected
                if (paired) expected = [finish[0] + ratio * (x - start[0]), finish[1] + ratio * (y - start[1])]
                else if (slide) expected = [x + slide[1][0] - slide[0][0], y + slide[1][1] - slide[0][1]]
                else if (axis) expected = horizontal ? [x, 30 - y] : [30 - x, y]
                else if (operation === 'half-turn') expected = [16 - x, 16 - y]
                else {
                  const sign = reverse ? -1 : 1
                  expected = [center[0] - sign * (y - center[1]), center[1] + sign * (x - center[0])]
                }
                assert(Math.hypot(a - expected[0], b - expected[1]) < 1e-6, `${operation} ${modelId}`)
              }
            }
          }
        }
        const practice = items[0].isometry
        const student = renderToStaticMarkup(createElement(IsometryBlock, { practice, showAnswer: false }))
        const correction = renderToStaticMarkup(createElement(IsometryBlock, { practice, showAnswer: true }))
        assert.doesNotMatch(student, /data-isometry-tracing="answer"/)
        assert.equal(Boolean(student.includes('data-isometry-starter')), variant === 'amorce')
        if (operation === 'enlarge' || operation === 'reduce') {
          for (const sheet of [student, correction]) {
            assert.match(sheet, /data-isometry-tracing="model".*?stroke="#000"/)
            assert.doesNotMatch(sheet, /stroke="var\(--purple\)"/)
          }
        }
        if (operation === 'translate') assert.match(student, /refX="5" refY="3"/)
        if (operation === 'rotate') assert.match(student, /data-isometry-guide="rotation"[^>]+stroke-width="0.065"[^>]+marker-end=/)
        if (operation === 'half-turn') {
          assert.match(student, /data-isometry-guide="central-symmetry"[^>]+stroke-width="0.065"/)
          assert.doesNotMatch(student, /marker-end=/)
        }
        assert.match(correction, /data-isometry-tracing="answer"/)
      }
    }
  })

  await test('Les axes de symétrie donnent une question par figure et douze figures par page', async () => {
    const { exerciseTypeById, isArchivedMathPractice } = await server.ssrLoadModule('/src/math/catalog.ts')
    const { SYMMETRY_WORKSHOP } = await server.ssrLoadModule('/src/math/geometry-workshop.ts')
    const type = exerciseTypeById[SYMMETRY_WORKSHOP]
    const former = 'transformations-tracer-axes'
    assert(isArchivedMathPractice(former))
    assert(!typesForTopic('transformations').some(({ id }) => id === former))
    assert.equal(type.preferredCount, 12)

    for (const variant of ['voir', 'tracer']) {
      const config = { ...defaultPage('géométrie'), topic: 'transformations', exerciseType: SYMMETRY_WORKSHOP,
        count: type.preferredCount, columns: 1, geometryWorkshopVariant: variant }
      const [sheet, ...overflow] = buildWorksheets([config], 41)
      assert.equal(overflow.length, 0)
      assert.equal(sheet.items.length, 12)
      assert(sheet.items.every(({ geometryWorkshop, hideItemNumber, answer }) =>
        hideItemNumber && answer && geometryWorkshop.symmetryCard && geometryWorkshop.panels.length === 1))
      const figures = sheet.items.map(({ geometryWorkshop }) => geometryWorkshop.panels[0])
      assert.equal(new Set(figures.map(({ paths }) => JSON.stringify(paths))).size, 12)
      assert(figures.some(({ solution }) => solution.length > 0) && figures.some(({ solution }) => solution.length === 0))
      assert(figures.every(({ grid, choice }) => variant === 'tracer' ? grid === 16 && choice === undefined : typeof choice === 'boolean'))

      const withOverflow = buildWorksheets([{ ...config, count: 14 }], 41)
      assert.deepEqual(withOverflow.map(({ items }) => items.length), [12, 2])
      assert.equal(withOverflow[1].blocks[0].itemOffset, 12)

      const oldItem = { layout: 'text', answer: 'Ancien corrigé', geometryWorkshop: { columns: 3, panels: figures.slice(0, 9), variant } }
      const [restored] = buildWorksheets([{ ...config, count: 1, libreItems: [oldItem] }], 41)
      assert.deepEqual(restored.items.map(({ geometryWorkshop }) => geometryWorkshop.panels[0]), oldItem.geometryWorkshop.panels)
    }
  })

  await test('Isométrie centres 16 × 16 coordinate grids and preserves manually placed points', async () => {
    const { AXIAL_SYMMETRY_ON_AXES, AXIAL_SYMMETRY_VARIANTS, CENTRAL_SYMMETRY_ON_AXES, CENTRAL_SYMMETRY_VARIANTS, generateTransformations, transformationPoints } =
      await server.ssrLoadModule('/src/math/coord-transformations.ts')
    const { createRng } = await server.ssrLoadModule('/src/math/rng.ts')
    assert.deepEqual(Object.values(CENTRAL_SYMMETRY_VARIANTS), ['Figure donnée', 'Points à placer'])
    const types = typesForTopic('transformations')
    assert.equal(types.find(({ id }) => id === CENTRAL_SYMMETRY_ON_AXES).label, 'Symétrie centrale sur des axes')
    assert(!types.some(({ id }) => id === 'transformations-centrale-placer'))
    const central = { ...defaultPage('géométrie'), topic: 'transformations', exerciseType: CENTRAL_SYMMETRY_ON_AXES, count: 5 }
    const legacy = generateTransformations({ ...central, exerciseType: 'transformations-centrale-placer' }, createRng(42))
    const points = buildWorksheets([{ ...central, geometryWorkshopVariant: 'placer' }], 42)[0].items[0]
    assert(points.coordColumns)
    assert.deepEqual(generateTransformations({ ...central, geometryWorkshopVariant: 'placer' }, createRng(42)), legacy)
    assert.equal(buildWorksheets([central], 42)[0].items[0].coordColumns, undefined)
    assert.deepEqual(Object.values(AXIAL_SYMMETRY_VARIANTS), ['Symétrie Ox', 'Symétrie Oy', 'Points à placer Ox', 'Points à placer Oy'])
    assert.equal(types.find(({ id }) => id === AXIAL_SYMMETRY_ON_AXES).label, 'Symétrie axiale')
    assert(!types.some(({ id }) => id === 'transformations-axiale-placer'))
    const axial = { ...central, exerciseType: AXIAL_SYMMETRY_ON_AXES }
    const { transformations } = mathTheoryUnitsByTopic
    assert(transformations[2].exercises.includes('transformations-reduire'))
    assert.equal(transformations[2].parts[0].guide.numeral, 'III')
    assert(transformations[5].exercises.includes(AXIAL_SYMMETRY_ON_AXES))
    assert.equal(transformations[6].parts[0].guide.numeral, 'VII')
    for (const [variant, axis, placer] of [['ox', 'x', false], ['oy', 'y', false], ['placer-ox', 'x', true], ['placer-oy', 'y', true]]) {
      const [question] = buildWorksheets([{ ...axial, geometryWorkshopVariant: variant }], 42)[0].items
      assert.equal(question.coordScene.symmetryAxis, axis)
      assert.equal(Boolean(question.coordColumns), placer)
      assert.equal(question.coordScene.marks.filter(mark => mark.reveal === 'always').length, placer ? 1 : 5)
    }
    for (const exerciseType of ['transformations-axiale-figure', 'transformations-centrale-figure',
      'transformations-axiale-placer', 'transformations-centrale-placer']) {
      const config = { ...defaultPage('géométrie'), topic: 'transformations', exerciseType, count: 10 }
      for (let seed = 1; seed <= 24; seed++) {
        const [item] = generateTransformations(config, createRng(seed)).items
        const scene = item.coordScene
        assert.deepEqual([scene.cols, scene.rows, scene.cellMm], [16, 16, 10])
        assert.equal(scene.marks.filter(mark => mark.label !== 'Ω').length, 20)
        assert(scene.marks.every(({ x, y }) => Math.abs(x) <= 8 && Math.abs(y) <= 8))
        const custom = { ...config, coordLibre: true, coordCols: 20, coordRows: 18, coordCellMm: 6,
          coordMarks: transformationPoints(scene), coordSymmetryAxis: scene.symmetryAxis }
        const restored = generateTransformations(custom, createRng(seed + 20)).items[0].coordScene
        assert.deepEqual([restored.cols, restored.rows, restored.cellMm], [20, 18, 6])
        assert.deepEqual(restored.marks, scene.marks)
      }
    }
  })

  await test('multipage transformations preserve the title and order of surrounding exercises', () => {
    const transformations = configs.find((page) => page.topic === 'transformations')
    const mixed = {
      ...defaultPage('géométrie'),
      topic: 'figures',
      exerciseType: 'figures-nommer',
      extraBlocks: [transformations, { topic: 'aires', exerciseType: 'aires-rectangle', count: 1, columns: 1 }],
    }
    const sheets = buildWorksheets([mixed], 41)
    const firstPages = openings(sheets)
    assert.equal(firstPages.length, 9)
    assert.deepEqual(firstPages.map((sheet) => sheet.blocks[0].sourceBlockIndex), [0, 1, 1, 1, 1, 1, 1, 1, 2])
    assert(sheets.slice(1, -1).every(({ blocks }, index) => blocks[0].mathStudyPage === 1 + index % 2))
    assert.deepEqual(firstPages.slice(1, -1).map((sheet) => sheet.items[0].mathTheory.illustration),
      ['translation', 'rotation', 'symetrie-axiale', 'symetrie-centrale', 'agrandissement', 'transformations-axes-theorie', 'transformations-coordonnees-theorie'])
    assert.equal(sheets.at(-1).blocks[0].exerciseType, 'aires-rectangle')
  })
} finally {
  await server.close()
}
