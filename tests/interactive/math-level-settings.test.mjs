import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import test from 'node:test'

const { load, root } = createRequire(import.meta.url)('../../scripts/gattegno-loader.cjs')
const { buildPage, buildWorksheets } = load(root + '/src/math/generate.ts')
const { exerciseTypeById, topicsForDomain, typesForTopic } = load(root + '/src/math/catalog.ts')
const { worksheetValueError, worksheetValueKind, worksheetValueRange } = load(root + '/src/math/worksheet-values.ts')
const { freeDivisionColumnItem, normalizeLegacyArithmeticVariant, normalizeLegacySchoolColumn } = load(root + '/src/math/column-arith.ts')
const { normalizeLegacyOperationTable } = load(root + '/src/math/op-table.ts')
const { worksheetBlockColumns } = load(root + '/src/math/worksheet-columns.ts')
const { chocolateDivisionResult, normalizeLegacyMentalBlock, pictureMathTypes } = load(root + '/src/math/arithmetic-pictures.ts')
const { DECIMAL_NUMBER_LINE, DECIMAL_SURFACES, LARGE_COLLECTIONS, NUMBER_SEQUENCE, numberWorkshopAnswer, THROWING_GAME } = load(root + '/src/math/numeracy-workshop.ts')
const { workshopValueEditor } = load(root + '/src/math/libre-workshop-values.ts')
const { numberSequence } = load(root + '/src/components/generator/libre/number-sequence.ts')
const { textExerciseEditor } = load(root + '/src/math/libre-text-exercises.ts')
const { createRng } = load(root + '/src/math/rng.ts')
const { SHEEP_PEN_SUBTRACTION, SUBTRACTION_IMAGES, sheepPenItems, subtractionObjectItems } = load(root + '/src/math/subtraction-objects.ts')
const { BAG_ADD, BAG_SUBTRACT, bagArithmeticItems, bagSweets, CALCULATION_CHAIN, FISHING_DIVISION, FISHING_MULTIPLICATION, fishingDecoys, MISSING_SIGNS, SUBTRACTION_TARGETS } = load(root + '/src/math/illustrated-arithmetic.ts')
const { illustratedArithmeticValueEditor } = load(root + '/src/math/libre-illustrated-arithmetic.ts')
const { numericExerciseFields } = load(root + '/src/math/libre-numeric-exercises.ts')
const { withMathObjectQuantities } = load(root + '/src/math/object-quantities.ts')
const { pictureMathEditor } = load(root + '/src/math/libre-picture-math.ts')
const { mentalValueEditor } = load(root + '/src/math/libre-mental-values.ts')
const { DIVISION_MOSAIC, PRODUCT_MOSAIC, productCategory } = load(root + '/src/math/product-mosaic.ts')
const { completePriorityGrid, DECIMAL_EQUAL_RESULTS, equalResultCards, CROSSED_DIVISIONS, CROSSED_NUMBERS, ESTIMATE_QUOTIENTS_ON_TRACK } = load(root + '/src/math/worksheet-practice.ts')
const { worksheetPracticeValueEditor } = load(root + '/src/math/libre-worksheet-practice.ts')
const { PERCENTAGE_FRUITS, PERCENTAGE_PRODUCTS, percentageCollectionDetails, percentageProductIndex } = load(root + '/src/math/percentage-practice.ts')
const { worksheetItemNumbers, renewedWorksheetSeed } = load(root + '/src/math/worksheet-renewal.ts')
const { updateColumnCalculation } = load(root + '/src/components/generator/libre/column-calculation.ts')
const { rerollFlatActivity } = load(root + '/src/components/generator/libre/flat-items.ts')
const { mathTopicVariants } = load(root + '/src/components/generator/math-topic-variants.ts')
const { CONNECT_NUMBERS, FRENCH_NUMBER_THEORY } = load(root + '/src/math/number-reading.ts')
const { pageBlocks, setPageBlock } = load(root + '/src/math/page-model.ts')
const { ILLUSTRATED_DIVISION, divisionPictureResult } = load(root + '/src/math/illustrated-division.ts')
const { ALL_OPERATIONS_PROBLEMS, groupedProblemFamilies, groupedProblemOptions, isGroupedProblemSource, singleProblemOperation } = load(root + '/src/math/grouped-problems.ts')
const { problemIllustrations, problemNetDimensions } = load(root + '/src/math/problem-illustrations.ts')
const { rebuildAlgebraProblem } = load(root + '/src/math/word-problems.ts')

const readNumbers = (text = '') => (text.match(/\d+(?:,\d+)?/g) ?? []).map(value => Number(value.replace(',', '.')))
const worksheet = (domain, exerciseType, difficulty, seed, extra = {}) => buildWorksheets([{
  domain, exerciseType, difficulty, topic: exerciseTypeById[exerciseType].topic, count: 5, columns: 1, ...extra,
}], seed).flatMap(({ items }) => items)

test('percentage practice variants are in the theme and keep their answers consistent after editing', () => {
  const types = typesForTopic('proportionnalite').map(({ id }) => id)
  const order = ['proportion-grille', 'proportion-notion', 'proportion-collection', 'proportion-reperes',
    'proportion-de', 'proportion-taux-total', 'proportion-var', 'proportion-remises-images', 'proportion-problemes']
  assert.deepEqual(types.filter(type => order.includes(type)), order)
  assert.equal(exerciseTypeById['proportion-de'].preferredCount, 10)
  assert.equal(exerciseTypeById['proportion-var'].preferredCount, 10)
  assert(PERCENTAGE_PRODUCTS.length >= 200)
  assert.equal(percentageProductIndex(3), 3)
  assert.deepEqual(mathTopicVariants('proportion-grille').map(({ numeracyVariant }) => numeracyVariant), ['lire', 'colorier'])
  assert.deepEqual(mathTopicVariants('proportion-taux-total').map(({ numeracyVariant }) => numeracyVariant), ['taux', 'total'])

  for (const [exerciseType, numeracyVariant, count, columns] of [
    ['proportion-grille', 'lire', 10, 2], ['proportion-grille', 'colorier', 10, 2],
    ['proportion-collection', undefined, 4, 2], ['proportion-reperes', undefined, 5, 1],
    ['proportion-taux-total', 'taux', 8, 2], ['proportion-taux-total', 'total', 8, 2],
    ['proportion-remises-images', undefined, 8, 2],
  ]) {
    const type = exerciseTypeById[exerciseType]
    assert.deepEqual([type.preferredCount, type.preferredColumns], [count, columns])
    for (const difficulty of ['facile', 'moyen', 'avance']) {
      const pages = buildWorksheets([{
        domain: 'algèbre', topic: type.topic, exerciseType, difficulty, count, columns, numeracyVariant,
      }], 42)
      const items = pages.flatMap(page => page.items)
      assert.equal(items.length, count)
      assert(pages.every(page => worksheetBlockColumns(page.blocks[0]) === columns))
      if (exerciseType === 'proportion-grille' || exerciseType === 'proportion-remises-images') {
        const rates = items.map(item => item.worksheetPractice.percentage.rate)
        assert.equal(new Set(rates).size, count)
        assert.equal(rates.filter(rate => rate % 5 === 0).length, count / 2)
        if (exerciseType === 'proportion-remises-images') {
          const products = items.map(item => item.worksheetPractice.percentage.product)
          assert.equal(new Set(products).size, count)
          assert(products.every(product => PERCENTAGE_PRODUCTS[percentageProductIndex(product)].image === product))
        }
      }
      for (const item of items) {
        const practice = item.worksheetPractice.percentage
        const editor = worksheetPracticeValueEditor(item, exerciseType)
        assert(editor?.controls.length)
        switch (practice.kind) {
          case 'grid': {
            assert.equal(practice.colorIn, numeracyVariant === 'colorier')
            assert(practice.rate > 0 && practice.rate < 100)
            assert.equal(editor.change(0, 39).answer, '39/100 = 39 %')
            break
          }
          case 'collection': {
            const changed = editor.change(1, 2)
            const { count, total, target, other } = percentageCollectionDetails(practice)
            const edited = percentageCollectionDetails(changed.worksheetPractice.percentage)
            assert(total > count && count > 0)
            assert.equal(item.hideItemNumber, true)
            assert.deepEqual([edited.count, edited.total, edited.target, edited.other], [2, total, target, other])
            assert.equal(readNumbers(changed.answer).at(-1), 200 / total)
            break
          }
          case 'benchmarks': {
            const revised = editor.change(0, 200)
            assert.deepEqual(readNumbers(revised.answer), [10, 20, 1, 2, practice.rate, 2 * practice.rate])
            break
          }
          case 'missing': {
            assert.equal(practice.missing, numeracyVariant)
            assert.equal(practice.part * 100, practice.total * practice.rate)
            assert.equal(readNumbers(item.answer)[0], numeracyVariant === 'taux' ? practice.rate : practice.total)
            if (numeracyVariant === 'taux') assert.equal(editor.change(1, 0).answer, '0 %')
            else assert.equal(editor.change(1, 100).answer, String(practice.part))
            break
          }
          case 'discount': {
            const revised = editor.change(2, 25)
            assert.deepEqual(readNumbers(revised.answer), [practice.initial / 4, practice.initial * 3 / 4])
            break
          }
        }
      }
    }
  }
})

test('fruit collection regeneration changes the counts in each frame and uses ten fruit species', () => {
  const config = {
    domain: 'algèbre', topic: 'proportionnalite', exerciseType: 'proportion-collection', difficulty: 'facile', count: 4, columns: 2,
  }
  const legacy = { worksheetPractice: { percentage: { kind: 'collection', apples: [true, false, false, true] } } }
  assert.deepEqual(worksheetItemNumbers(legacy), [2, 2])
  let previous = buildPage(config, 42, 1, 42).blocks[0]
  const varieties = new Set()
  for (let candidate = 1; candidate <= 20; candidate++) {
    const seed = renewedWorksheetSeed(config, 42, 42, candidate, previous)
    assert.notEqual(seed, undefined)
    const next = buildPage({ ...config, contentSeed: seed }, 42, 1, 42).blocks[0]
    next.items.forEach((item, index) => {
      assert.notDeepEqual(worksheetItemNumbers(item), worksheetItemNumbers(previous.items[index]))
      const { target, other, contents } = percentageCollectionDetails(item.worksheetPractice.percentage)
      assert.notEqual(target, other)
      assert(contents.every(fruit => Object.hasOwn(PERCENTAGE_FRUITS, fruit)))
      varieties.add(target.endsWith('Apple') ? 'apple' : target)
    })
    previous = next
  }
  assert.equal(varieties.size, 10)
})

test('proportion tables have one column and a shared instruction for each available variant', () => {
  const exerciseType = 'proportion-tableaux'
  assert.equal(exerciseTypeById[exerciseType].preferredColumns, 1)
  assert.deepEqual(mathTopicVariants(exerciseType).map(({ numeracyVariant }) => numeracyVariant), ['completer', 'facteur'])
  for (const numeracyVariant of ['completer', 'facteur', 'verifier']) {
    const factor = numeracyVariant === 'facteur'
    const [page] = buildWorksheets([{
      domain: 'algèbre', topic: 'proportionnalite', exerciseType, difficulty: 'facile', count: 4, columns: 3, numeracyVariant,
    }], 42)
    const [block] = page.blocks
    assert.equal(worksheetBlockColumns(block), 1)
    assert.match(block.instruction, factor ? /coefficient.*x vers y/ : /Complétez les cases vides/)
    for (const item of block.items) {
      assert.equal(item.prompt, undefined)
      assert.equal(item.functionPairs.filter(pair => pair.hidden || pair.hiddenX).length, factor ? 0 : 2)
      const { coefficient } = item.proportionTable
      assert.equal(coefficient !== undefined, factor)
      if (factor) assert(item.functionPairs.every(({ x, y }) => x * coefficient === y))
    }
  }
})

test('relative worksheets use readable scales, show the requested operations and respect the configured bounds', () => {
  const types = typesForTopic('relatifs').map(({ id }) => id)
  assert(!types.includes('relatifs-oppose'))
  assert.equal(types.indexOf('relatifs-soustraction-droite') + 1, types.indexOf('relatifs-soustraction'))
  assert.equal(types.indexOf('relatifs-mul') + 1, types.indexOf('relatifs-facteur-diviseur-manquant'))
  const draw = (exerciseType, count, extra = {}) => buildWorksheets([{
    domain: 'algèbre', topic: 'relatifs', exerciseType, difficulty: 'facile', count, columns: 3, ...extra,
  }], 42)
  for (const [id, count, columns] of [['relatifs-droite', 6, 1], ['relatifs-temperature', 6, 2], ['relatifs-variation-temperature', 3, 1]]) {
    assert.equal(exerciseTypeById[id].preferredCount, count)
    const pages = draw(id, count)
    assert.equal(pages.flatMap(page => page.items).length, count)
    assert(pages.every(page => worksheetBlockColumns(page.blocks[0]) === columns))
    if (id !== 'relatifs-droite') {
      assert.equal(pages.length, 1)
      assert(pages[0].items.every(item => item.hideItemNumber))
    } else for (const { counting } of pages.flatMap(page => page.items)) {
      assert(counting.blanks.length >= 2 && counting.blanks.length <= 3)
      assert(counting.slopePercent >= 0 && counting.slopePercent <= 5)
    }
  }
  for (const [id, op] of [['relatifs-deplacements', '+'], ['relatifs-soustraction-droite', '−']]) {
    assert.deepEqual([worksheetValueRange({ exerciseType: id }).min, worksheetValueRange({ exerciseType: id }).max], [1, 10])
    const items = draw(id, 6, { numberLibre: true, numberMin: 32, numberMax: 35 }).flatMap(page => page.items)
    assert.equal(items.length, 6)
    for (const { a, b, numberLine, prompt } of items) {
      const end = op === '+' ? a + b : a - b
      assert(Math.abs(a) >= 32 && Math.abs(a) <= 35 && Math.abs(b) >= 32 && Math.abs(b) <= 35)
      assert(numberLine.start >= -50 && numberLine.start + numberLine.intervals <= 50)
      assert.equal(numberLine.start + numberLine.target, end)
      assert(prompt.includes(` ${op} `))
    }
  }
  for (const [id, operators] of [['relatifs-terme-manquant', ['+', '−']], ['relatifs-facteur-diviseur-manquant', ['×', '÷']]]) {
    assert.equal(exerciseTypeById[id].preferredCount, 8)
    const items = draw(id, 8).flatMap(page => page.items)
    assert.equal(items.length, 8)
    for (const op of operators) assert.equal(items.filter(item => item.op === op).length, 4)
    for (const { a, b, missing, op, result, layout } of items) {
      assert.equal(layout, 'inline')
      assert.equal(missing, 'b')
      assert.equal(result, op === '+' ? a + b : op === '−' ? a - b : op === '×' ? a * b : a / b)
    }
  }
})

test('percentage notation gives one conversion direction and the matching instruction', () => {
  const exerciseType = 'proportion-notion'
  assert.deepEqual(mathTopicVariants(exerciseType).map(({ numeracyVariant }) => numeracyVariant), ['versFraction', 'versPourcentage'])
  for (const numeracyVariant of [undefined, 'versFraction', 'versPourcentage']) {
    const pages = buildWorksheets([{
      domain: 'algèbre', topic: 'proportionnalite', exerciseType, difficulty: 'facile', count: 6, columns: 2, numeracyVariant,
    }], 42)
    const toPercentage = numeracyVariant === 'versPourcentage'
    for (const page of pages) for (const { items, instruction } of page.blocks) {
      assert.equal(instruction, toPercentage ? 'Écrivez chaque fraction sous forme de pourcentage.'
        : 'Écrivez chaque pourcentage sous forme de fraction.')
      for (const { prompt, answer } of items) {
        const fraction = toPercentage ? prompt : answer
        const percentage = toPercentage ? answer : prompt
        assert.match(fraction, /^\d+\/\d+/)
        assert.match(percentage, /^\d+ %/)
        const [top, bottom] = readNumbers(fraction)
        assert.equal(top * 100, readNumbers(percentage)[0] * bottom)
      }
    }
  }
})

test('le catalogue des puissances garde quatre théories et les formats de calcul demandés', () => {
  const { mathTheoryUnitForType } = load(root + '/src/math/theory-lessons.ts')
  const types = typesForTopic('puissances')
  const numerals = types.flatMap(({ id }) => mathTheoryUnitForType(id)?.parts[0].guide?.numeral ?? [])
  assert.deepEqual(numerals, ['I', 'II', 'III', 'IV'])
  for (const id of ['puissances-chaines', 'puissances-problemes', 'puissances-10', 'puissances-cubes-images']) {
    assert(!types.some(type => type.id === id))
    assert(exerciseTypeById[id])
  }
  for (const id of ['calcul', 'calculer-completer', 'comparer-ordonner', 'simplifier', 'effectuer-calculs']) {
    const exerciseType = 'puissances-' + id
    const { preferredCount: count, preferredColumns: columns } = exerciseTypeById[exerciseType]
    assert.deepEqual([count, columns], id === 'effectuer-calculs' ? [4, 1] : [12, 3])
    const page = { domain: 'algèbre', topic: 'puissances', exerciseType, count, columns }
    const pages = buildWorksheets([page], 153)
    assert.equal(pages.length, 1)
    assert.equal(pages[0].items.length, count)
    assert.equal(worksheetBlockColumns(pages[0].blocks[0]), columns)
    if (id === 'comparer-ordonner') assert(pages[0].items.every(item => item.layout === 'compare' && ['<', '=', '>'].includes(item.answer)))
    if (id === 'calculer-completer') assert(pages[0].items.every(item => !item.worksheetPractice.powerQuestion.prompt))
  }
})

test('le maximum du résultat est facultatif et indépendant des bornes des nombres', () => {
  const { worksheetHasResultMax } = load(root + '/src/math/worksheet-values.ts')
  for (const domain of ['algèbre', 'géométrie']) for (const topic of topicsForDomain(domain)) {
    for (const { id: exerciseType } of typesForTopic(topic.id)) {
      if (!worksheetHasResultMax(worksheetValueKind({ exerciseType }))) continue
      assert.equal(worksheetValueRange({ exerciseType }).resultMax, undefined, exerciseType)
      assert.equal(worksheetValueRange({ exerciseType, numberResultMax: 22 }).resultMax, 22, exerciseType)
    }
  }
  const bounds = { numberLibre: true, numberMin: 9, numberMax: 9 }
  assert(worksheet('algèbre', 'addition-ligne', undefined, 42, bounds).every(item => item.result === 18))
  assert(worksheet('géométrie', 'aires-carre', undefined, 42, bounds).every(item => readNumbers(item.answer)[0] === 81))
  const exerciseType = 'puissances-calcul'
  assert.deepEqual(worksheetValueRange({ exerciseType }), {
    min: 1, max: 10, secondMin: 1, secondMax: 4, decimals: false, resultMax: undefined,
  })
  const draw = extra => worksheet('algèbre', exerciseType, undefined, 616, { count: 12, ...extra })
  assert(draw({ numberResultMax: 25 }).every(item => Number(item.answer) <= 25))
  const fixed = { ...bounds, numberSecondMin: 2, numberSecondMax: 3 }
  assert.deepEqual(new Set(draw(fixed).map(item => item.answer)), new Set(['81', '729']))
  assert(draw({ ...fixed, numberResultMax: 90 }).every(item => item.prompt === '9² =' && item.answer === '81'))
  assert(worksheetValueError({ exerciseType, ...fixed, numberResultMax: 80 }))
})

test('le nouveau tirage du produit à la puissance renouvelle chaque position déverrouillée', () => {
  const config = { domain: 'algèbre', topic: 'puissances', exerciseType: 'puissances-produit-puissance', count: 8, columns: 2 }
  const items = buildPage(config, 42).items.map((item, i) => ({ ...item, libreId: 'q' + i, libreLocked: i === 0 }))
  for (let index = 1; index <= 20; index++) {
    const next = rerollFlatActivity({ ...config, libreItems: items }, 0, 0, 42, 527 * index, new Set()).libreItems
    assert.equal(new Set(next.map(item => item.answer)).size, 8)
    assert.deepEqual(next[0], items[0])
    for (let i = 1; i < 8; i++) assert.notEqual(next[i].answer, items[i].answer)
  }
})

test('les carrés en images proposent huit côtés distincts sans numéro, même après un nouveau tirage', () => {
  const exerciseType = 'puissances-carres-images'
  const config = { domain: 'algèbre', topic: 'puissances', exerciseType, count: 8, columns: 2, difficulty: 'facile' }
  const sides = items => items.map(item => item.worksheetPractice.power.side)
  for (const difficulty of ['facile', 'moyen', 'avance']) {
    const draws = new Set()
    for (let seed = 1; seed <= 20; seed++) {
      const pages = buildWorksheets([{ ...config, difficulty }], seed)
      assert.equal(pages.length, 1)
      const items = pages[0].items
      assert.equal(items.length, 8)
      assert.equal(new Set(sides(items)).size, 8)
      draws.add(sides(items).join(','))
      for (const item of items) {
        const { side } = item.worksheetPractice.power
        assert(side >= 2 && side <= 10)
        assert.equal(item.hideItemNumber, true)
        assert.equal(item.answer, `${side}² = ${side ** 2}`)
      }
    }
    assert(draws.size > 1)
  }
  const items = buildPage(config, 42, 1, 42).items.map((item, i) => ({ ...item, libreId: 'q' + i, libreLocked: i === 0 }))
  const page = { ...config, libreItems: items }
  for (const target of ['q3', undefined]) {
    const next = rerollFlatActivity(page, 0, 0, 42, 527, new Set(), target).libreItems
    assert.equal(new Set(sides(next)).size, 8)
    assert.notDeepEqual(sides(next), sides(items))
    assert.deepEqual(next[0], items[0])
    if (target) assert.deepEqual(next.filter((_, i) => i !== 3), items.filter((_, i) => i !== 3))
  }
})

test('power, root and priority practice are available in their respective themes', () => {
  const powers = typesForTopic('puissances').map(({ id }) => id)
  const roots = typesForTopic('racines').map(({ id }) => id)
  const themes = topicsForDomain('algèbre').map(({ id }) => id)
  assert.deepEqual(themes.slice(themes.indexOf('puissances'), themes.indexOf('puissances') + 3), ['puissances', 'racines', 'priorites-operatoires'])
  assert(!powers.includes('puissances-priorite'))
  assert(!powers.includes('puissances-cubes-images'))
  assert.equal(worksheet('algèbre', 'puissances-cubes-images', 'facile', 42, { count: 4 }).length, 4)
  assert(!powers.includes('math-theorie-puissances-priorites'))
  assert(!roots.includes('puissances-encadrer-racine'))
  assert.deepEqual(roots.filter(id => !id.startsWith('math-theorie-')), [
    'racines-carrees-images', 'racines-notation', 'puissances-racine', 'racines-completer', 'racines-comparer',
    'racines-calculer-completer', 'racines-operations', 'racines-extraire', 'math-glossaire-racines',
  ])
  assert.deepEqual(typesForTopic('priorites-operatoires').slice(0, 2).map(({ id }) => id),
    ['math-theorie-puissances-priorites', 'puissances-priorite'])

  for (const [exerciseType, numeracyVariant, count] of [
    ['puissances-carres-images', undefined, 8], ['racines-carrees-images', undefined, 8],
    ['puissances-produit-puissance', 'puissance', 8], ['puissances-produit-puissance', 'produit', 8],
    ['puissances-completer', 'base', 6], ['puissances-completer', 'exposant', 6], ['puissances-encadrer-racine', undefined, 6],
  ]) {
    const isRoot = exerciseType === 'racines-carrees-images' || exerciseType === 'puissances-encadrer-racine'
    if (exerciseType !== 'puissances-encadrer-racine') assert((isRoot ? roots : powers).includes(exerciseType))
    const type = exerciseTypeById[exerciseType]
    assert.equal(type.preferredCount, count)
    assert.equal(type.preferredColumns, 2)
    const items = worksheet('algèbre', exerciseType, 'facile', 42, { count, columns: 2, numeracyVariant })
    assert.equal(items.length, count)
    for (const item of items) {
      const power = item.worksheetPractice.power
      const editor = worksheetPracticeValueEditor(item, exerciseType)
      switch (power.kind) {
        case 'square':
          assert.equal(power.root, isRoot)
          assert.equal(editor.change(0, 4).answer, power.root ? '√16 = 4' : '4² = 16')
          break
        case 'cube':
          assert.match(editor.change(0, 3).answer, /9 par couche · 3 couches · 3³ = 27/u)
          break
        case 'notation':
          assert.equal(power.expand, numeracyVariant === 'produit')
          assert.equal(editor.change(1, 4).answer, Array(4).fill(power.base).join(' × ') + ' = ' + power.base + '⁴ = ' + String(power.base ** 4))
          break
        case 'missing':
          assert.equal(power.missing, numeracyVariant)
          assert.equal(editor.change(0, 5).answer, power.missing === 'base' ? '5' : String(power.exponent))
          break
        case 'root-bounds': {
          const [lower, radicand, upper] = readNumbers(item.answer)
          assert.equal(radicand, power.radicand)
          assert.equal(upper, lower + 1)
          assert(lower ** 2 < radicand && radicand < upper ** 2)
          assert.equal(typeof editor.change(0, 36), 'string')
          assert.equal(editor.change(0, 37).answer, '6 < √37 < 7')
          break
        }
      }
    }
  }
})

test('coloring number-line intervals adds fifteen pixels between questions', () => {
  for (const exerciseType of ['nombres-droite-graduee', DECIMAL_NUMBER_LINE]) {
    const config = { domain: 'algèbre', topic: exerciseTypeById[exerciseType].topic, exerciseType,
      difficulty: 'facile', count: 3, columns: 1 }
    for (const [settings, expected] of [[{}, 25], [{ questionGapPx: 7 }, 22]]) {
      const [page] = buildWorksheets([{ ...config, numeracyVariant: 'intervalles', ...settings }], 1025)
      assert.equal(page.blocks[0].questionGapPx, expected)
      const [other] = buildWorksheets([{ ...config, numeracyVariant: 'fleches', ...settings }], 1025)
      assert.equal(other.blocks[0].questionGapPx, settings.questionGapPx)
    }
  }
})

test('decimal clue lines balance three angles and support up to ten printed numbers', () => {
  for (const numeracyVariant of ['bulles', 'ecart']) {
    const build = (seed, extra = {}) => worksheet('algèbre', DECIMAL_NUMBER_LINE, 'facile', seed,
      { count: 9, numeracyVariant, ...extra })
    const firstAngles = new Set()
    for (let seed = 1; seed <= 12; seed++) {
      const lines = build(seed).map(item => item.counting)
      assert.equal(lines.length, 9)
      for (const angle of [-10, 0, 10]) assert.equal(lines.filter(line => line.angle === angle).length, 3)
      assert(lines.every(line => line.known.length >= 2 && line.known.length <= 4))
      firstAngles.add(build(seed, { count: 1 })[0].counting.angle)
    }
    assert.equal(firstAngles.size, 3)
    for (const count of [2, 4, 10]) {
      const item = build(42, { count: 1, decimalLineKnownCount: count })[0]
      const { known, blanks, graduations, start, step, decimalScale } = item.counting
      assert.equal(known.length, count)
      assert.equal(new Set([...known, ...blanks]).size, known.length + blanks.length)
      assert([...known, ...blanks].every(at => at >= 0 && at < graduations))
      const answers = blanks.map(at => (start + at * step) / decimalScale)
      if (numeracyVariant === 'ecart') answers.unshift(step / decimalScale)
      assert.deepEqual(readNumbers(item.answer), answers)
    }
  }

  const block = { exerciseType: DECIMAL_NUMBER_LINE, topic: 'decimaux', difficulty: 'facile',
    columns: 1, count: 3, numeracyVariant: 'ecart' }
  const combined = buildWorksheets([{ ...block, domain: 'algèbre', decimalLineKnownCount: 10, extraBlocks: [block] }], 42)
    .flatMap(sheet => sheet.items).map(item => item.counting.known.length)
  assert.deepEqual(combined.slice(0, 3), [10, 10, 10])
  assert(combined.slice(3).every(count => count >= 2 && count <= 4))
})

test('decimal equal-results questions have one pair and an independent card count', () => {
  const exerciseType = DECIMAL_EQUAL_RESULTS
  const { preferredCount, preferredColumns, label } = exerciseTypeById[exerciseType]
  assert.equal(label, 'Résultats égaux')
  assert.deepEqual([preferredCount, preferredColumns], [6, 1])
  const choices = typesForTopic('decimaux').map(({ id }) => id)
  assert.equal(choices[choices.indexOf('math-theorie-decimaux-comparaison') - 1], exerciseType)

  const config = { domain: 'algèbre', topic: 'decimaux', exerciseType, difficulty: 'facile',
    count: preferredCount, columns: preferredColumns }
  const [page, extra] = buildWorksheets([config], 42)
  assert.equal(extra, undefined)
  assert.match(page.blocks[0].instruction, /coloriez les deux cartes/u)
  assert.equal(page.items.length, 6)
  for (const seed of [1, 42, 234, 501]) {
    for (const item of worksheet('algèbre', exerciseType, 'facile', seed, { count: preferredCount })) {
      const { equalResults } = item.worksheetPractice
      const cards = equalResultCards(equalResults)
      assert.equal(cards.length, 5)
      assert.equal(item.hideItemNumber, false)
      for (const { text, result } of equalResults.cards) {
        const [a, b] = readNumbers(text)
        assert.equal(Math.round((text.includes('+') ? a + b : a - b) * 100), result)
      }
      for (const count of [3, 8]) {
        const editor = worksheetPracticeValueEditor(item, exerciseType)
        const revised = editor.change(0, count)
        const adjusted = equalResultCards(revised.worksheetPractice.equalResults)
        assert.equal(adjusted.length, count)
        assert.equal(adjusted.filter(card => card.result === equalResults.result).length, 2)
        assert.equal(new Set(adjusted.map(card => card.result)).size, count - 1)
        assert.equal(revised.answer, item.answer)
      }
    }
  }
  const [first, second, ...rest] = page.items
  const changed = worksheetPracticeValueEditor(first, exerciseType).change(0, 8)
  const frozen = { ...config, libreItems: [{ ...changed, libreId: 'question-1' }, second, ...rest] }
  const rerolled = rerollFlatActivity(frozen, 0, 0, 42, 523, new Set(), 'question-1')
  assert.equal(rerolled.libreItems[0].worksheetPractice.equalResults.count, 8)
  assert.notDeepEqual(rerolled.libreItems[0].worksheetPractice.equalResults.cards, changed.worksheetPractice.equalResults.cards)
  assert.equal(rerolled.libreItems[1].worksheetPractice.equalResults.count, 5)
})

test('decimal bounds use one menu entry with unit and tenth variants', () => {
  const exerciseType = 'decimaux-encadrer'
  const choices = typesForTopic('decimaux').map(({ id }) => id)
  assert.equal(choices[choices.indexOf('decimaux-droite-graduee') + 1], exerciseType)
  assert(!choices.includes('decimaux-encadrer-dixieme'))
  assert.deepEqual(mathTopicVariants(exerciseType).map(({ numeracyVariant }) => numeracyVariant), ['unite', 'dixieme'])
  for (const [numeracyVariant, step, wording] of [['unite', 1, /entiers/u], ['dixieme', 0.1, /dixièmes/u]]) {
    const [page] = buildWorksheets([{ domain: 'algèbre', topic: 'decimaux', exerciseType,
      difficulty: 'facile', columns: 2, count: 6, numeracyVariant }], 42)
    assert.equal(page.blocks[0].intervalStep, step)
    assert.match(page.blocks[0].instruction, wording)
    for (const item of page.items) {
      const value = readNumbers(item.prompt)[0]
      assert(item.a < value && value < item.b)
      assert(Math.abs(item.b - item.a - step) < 1e-8)
    }
  }
})

test('the decimal exercise menu places the comparison with surfaces right before Compare', () => {
  const types = typesForTopic('decimaux').map(({ id }) => id)
  const compare = types.indexOf('decimaux-comparer')
  assert(compare > 0)
  assert.equal(types[compare - 1], 'decimaux-surfaces-comparer')
})

test('all decimal surface variants default to six squares with varied, stable fill colors', () => {
  const count = exerciseTypeById[DECIMAL_SURFACES].preferredCount
  assert.equal(count, 6)
  for (const numeracyVariant of ['lire', 'fraction', 'decimal']) {
    const items = worksheet('algèbre', DECIMAL_SURFACES, 'facile', 42, { count, numeracyVariant, columns: 2 })
    assert.equal(items.length, count)
    const grids = items.map(item => item.worksheetPractice.grids[0])
    assert.equal(new Set(grids.map(grid => grid.color)).size, 6)
    assert.equal(grids.filter(grid => grid.parts === 10).length, 3)
    assert(grids.every(grid => Boolean(grid.given) === (numeracyVariant === 'lire')))
    const edited = worksheetPracticeValueEditor(items[0], DECIMAL_SURFACES).change(1, 2)
    assert.equal(edited.worksheetPractice.grids[0].color, grids[0].color)
  }
})

test('decimal addition and subtraction with unit squares default to two stacked exercises per page', () => {
  for (const exerciseType of ['decimaux-surfaces-addition', 'decimaux-surfaces-soustraction']) {
    const { preferredCount, preferredColumns } = exerciseTypeById[exerciseType]
    assert.equal(preferredCount, 2)
    const config = { domain: 'algèbre', exerciseType, topic: 'decimaux', difficulty: 'facile',
      count: preferredCount, columns: preferredColumns }
    for (const a5 of [false, true]) {
      const [sheet, extra] = buildWorksheets([config], 42, 1, { a5 })
      assert.equal(extra, undefined)
      assert.equal(sheet.items.length, 2)
      assert.equal(worksheetBlockColumns(sheet.blocks[0]), 1)
      const longer = buildWorksheets([{ ...config, count: 5 }], 42, 1, { a5 })
      assert.deepEqual(longer.map(page => page.items.length), [2, 2, 1])
    }
  }
})

test('decimal unit-square calculations keep three squares per addend and six for subtraction', () => {
  for (const subtract of [false, true]) {
    const type = subtract ? 'decimaux-surfaces-soustraction' : 'decimaux-surfaces-addition'
    const maxFirst = subtract ? 600 : 300
    for (let seed = 1; seed <= 24; seed++) {
      const items = worksheet('algèbre', type, 'facile', seed, { count: 12 })
      for (const { worksheetPractice: { grids, track } } of items) {
        const [first, second] = track.points.map(point => point.at)
        assert(first >= 0 && first <= maxFirst && second >= 0 && second <= 600)
        assert(Math.abs(second - first) <= 300)
        assert(track.end > track.start)
        if (subtract) {
          assert(second <= first)
          assert.deepEqual(grids.map(grid => grid.units), [6])
          assert.equal(grids[0].removed, first - second)
        } else {
          assert(second >= first && grids.length === 2 && grids.every(grid => grid.units <= 3))
        }
      }
    }
    const [item] = worksheet('algèbre', type, 'facile', 42, { count: 1 })
    const editor = worksheetPracticeValueEditor(item, type)
    const start = subtract ? 6 : 3
    const end = subtract ? 3 : 6
    const updated = editor.change(4, end, [0, 6, 0.02, start, end])
    assert.deepEqual(updated.worksheetPractice.grids.map(grid => grid.units), subtract ? [6] : [3, 3])
    assert.equal(typeof editor.change(4, end - 0.01 * (subtract ? 1 : -1), [0, 7, 0.02, start, end]), 'string')
    assert.equal(typeof editor.change(3, start + 0.01), 'string')
  }
})

test('Compter en images has one editable square grid and reopens older collections', () => {
  const ids = typesForTopic('nombres').map(type => type.id)
  assert.equal(ids[ids.indexOf(THROWING_GAME) - 1], LARGE_COLLECTIONS)
  assert.equal(exerciseTypeById[LARGE_COLLECTIONS].preferredCount, 1)
  const build = extra => worksheet('algèbre', LARGE_COLLECTIONS, 'facile', 42, extra)
  const generated = build({ count: 3 })
  assert.equal(generated.length, 1)
  assert.equal(generated[0].numberWorkshop.subject, 'carres')

  const oldMarbles = { layout: 'text', answer: '28', numberWorkshop: { kind: 'collection', subject: 'billes', number: 175, goal: 203 } }
  const oldSquares = { layout: 'text', answer: '34', numberWorkshop: { kind: 'collection', subject: 'carres', number: 34 } }
  const reopened = build({ count: 3, libreItems: [oldMarbles, oldSquares] })
  assert.equal(reopened.length, 1)
  assert.equal(reopened[0].answer, '34')
  const rows = workshopValueEditor(reopened[0], LARGE_COLLECTIONS).change(0, 3)
  const columns = workshopValueEditor(rows, LARGE_COLLECTIONS).change(1, 5)
  assert.equal(columns.answer, '15')
  const edited = workshopValueEditor(columns, LARGE_COLLECTIONS).change(2, 11)
  const [saved] = build({ libreItems: [edited] })
  assert.deepEqual(saved.numberWorkshop, { kind: 'collection', subject: 'carres', rows: 3, columns: 5, number: 11 })
  assert.equal(saved.answer, '11')
  const [converted] = build({ libreItems: [oldMarbles] })
  assert.equal(converted.numberWorkshop.subject, 'carres')
  assert.equal(converted.answer, '175')
})

test('illustrated division shares pencils, ice cream and marbles with independently editable bounds', () => {
  const exerciseType = ILLUSTRATED_DIVISION
  const division = typesForTopic('division').map(type => type.id)
  assert(division.includes(exerciseType) && division.indexOf(exerciseType) < division.indexOf('division-ligne'))
  assert.deepEqual(mathTopicVariants(exerciseType).map(variant => variant.numeracyVariant), ['crayons', 'glaces', 'billes'])

  for (const [numeracyVariant, low, high] of [['crayons', 4, 12], ['glaces', 1, 12], ['billes', 7, 12]]) {
    const range = worksheetValueRange({ exerciseType, numeracyVariant })
    assert.deepEqual([range.min, range.max, range.secondMin, range.secondMax], [4, 144, low, high])
    const items = worksheet('algèbre', exerciseType, 'facile', 42, { numeracyVariant, count: 3 })
    assert.equal(items.length, 3)
    assert.equal(new Set(items.map(item => item.pictureMath.illustration)).size, 3)
    for (const item of items) {
      const { total, capacity, form } = item.pictureMath
      assert.equal(form, numeracyVariant)
      assert(total >= 4 && total <= 144 && capacity >= low && capacity <= high)
      assert.equal(total % capacity, 0)
      assert.equal(item.answer, divisionPictureResult(item.pictureMath).answer)
    }
  }

  const fixed = { numberLibre: true, numberMin: 29, numberMax: 29, numberSecondMin: 6, numberSecondMax: 6, count: 1 }
  const [impossible] = worksheet('algèbre', exerciseType, 'facile', 42, fixed)
  assert(impossible.noPoints)
  const [remainder] = worksheet('algèbre', exerciseType, 'facile', 42, { ...fixed, divisionWithRemainder: true })
  assert.equal(remainder.answer, '4 boîtes pleines et 5 crayons restants')
  const [capped] = worksheet('algèbre', exerciseType, 'facile', 42, { ...fixed, divisionWithRemainder: true, numberResultMax: 3 })
  assert(capped.noPoints)
  const editor = pictureMathEditor(remainder)
  assert.equal(editor.change(0, 31).answer, '5 boîtes pleines et 1 crayon restant')
  assert.equal(editor.change(1, 7).answer, '4 boîtes pleines et 1 crayon restant')
  assert.equal(typeof editor.change(1, 13), 'string')
  const exact = { ...remainder, pictureMath: { ...remainder.pictureMath, total: 30, allowRemainder: false } }
  assert.equal(pictureMathEditor(exact).change(0, 36).answer, '6 boîtes pleines')
  assert.equal(typeof pictureMathEditor(exact).change(0, 31), 'string')
  assert(worksheetValueError({ exerciseType, numberMin: 0 }))
  assert(worksheetValueError({ exerciseType, numeracyVariant: 'glaces', numberSecondMax: 13 }))
})

test('editing ice cream scoops updates the platter and keeps the requested count', () => {
  const pictureMath = { kind: 'divide', form: 'glaces', total: 21, capacity: 3, illustration: 1, allowRemainder: false }
  const item = { layout: 'picture-math', pictureMath, answer: '7 coupes' }
  const editor = pictureMathEditor(item)
  const fourScoops = editor.change(1, 4)
  assert.deepEqual([fourScoops.pictureMath.total, fourScoops.pictureMath.capacity, fourScoops.answer], [20, 4, '5 plateaux'])
  const twentyFive = pictureMathEditor(fourScoops).change(0, 25)
  assert.deepEqual([twentyFive.pictureMath.total, twentyFive.pictureMath.capacity, twentyFive.answer], [25, 5, '5 plateaux'])
  const twelveScoops = editor.change(1, 12)
  assert.deepEqual([twelveScoops.pictureMath.total, twelveScoops.pictureMath.capacity, twelveScoops.answer], [24, 12, '2 plateaux'])
  const withRemainder = pictureMathEditor({ ...item, pictureMath: { ...pictureMath, allowRemainder: true } }).change(1, 4)
  assert.deepEqual([withRemainder.pictureMath.total, withRemainder.pictureMath.capacity, withRemainder.answer], [21, 4, '5 plateaux et 1 boule restante'])

  const [saved] = buildWorksheets([{
    domain: 'algèbre', topic: 'division', exerciseType: ILLUSTRATED_DIVISION, numeracyVariant: 'glaces', count: 1, columns: 1,
    libreItems: [item],
    libreInstruction: 'Lisez le nombre de boules de glace sur le pot.\nComptez les boules dans la coupe.\nCalculez combien de coupes identiques vous pouvez servir.',
  }], 19)
  assert.match(saved.blocks[0].instruction, /Comptez les boules sur le plateau/)
  assert.equal(saved.items[0].answer, '7 plateaux')
})

test('editing pencil box capacity uses a pending pencil count and updates the solution', () => {
  const pictureMath = { kind: 'divide', form: 'crayons', total: 40, capacity: 4, illustration: 1, allowRemainder: false }
  const item = { layout: 'picture-math', pictureMath, answer: '10 boîtes pleines' }
  const editor = pictureMathEditor(item)
  assert.match(editor.change(0, 35), /multiple de 4/)
  const fivePlaces = editor.change(1, 5, [35])
  assert.deepEqual([fivePlaces.pictureMath.total, fivePlaces.pictureMath.capacity, fivePlaces.answer], [35, 5, '7 boîtes pleines'])
  const sixPlaces = pictureMathEditor(fivePlaces).change(1, 6)
  assert.deepEqual([sixPlaces.pictureMath.total, sixPlaces.pictureMath.capacity, sixPlaces.answer], [36, 6, '6 boîtes pleines'])
  const withRemainder = pictureMathEditor({ ...item, pictureMath: { ...pictureMath, allowRemainder: true } }).change(1, 6)
  assert.deepEqual([withRemainder.pictureMath.total, withRemainder.pictureMath.capacity, withRemainder.answer],
    [40, 6, '6 boîtes pleines et 4 crayons restants'])
})

test('the hunt and the chocolate bars precede line division and both have exact corrections', () => {
  const chocolate = pictureMathTypes.chocolateDivision
  const types = typesForTopic('division').map(type => type.id)
  const next = types.indexOf('division-ligne')
  const organised = 'division-quotients-organises'
  assert.deepEqual(types.slice(next - 6, next), [ILLUSTRATED_DIVISION, FISHING_DIVISION, chocolate,
    DIVISION_MOSAIC, CROSSED_DIVISIONS, 'division-coccinelles'])
  assert.deepEqual(types.slice(-3), [organised, ESTIMATE_QUOTIENTS_ON_TRACK, 'math-glossaire-division'])
  assert.equal(exerciseTypeById[FISHING_DIVISION].label, 'La grande chasse')

  const [hunt] = worksheet('algèbre', FISHING_DIVISION, 'facile', 19, {
    count: 1, fishingRodCount: 20, fishingDecoyCount: 10,
  })
  const { operation, sums, totals, decoyCount } = hunt.illustratedArithmetic
  assert.equal(operation, '÷')
  assert.equal(sums.length, 20)
  assert.equal(new Set(totals).size, 20)
  assert(sums.every(([a, b]) => b >= 2 && a % b === 0 && totals.includes(a / b)))
  assert.equal(decoyCount, 10)
  const wrong = fishingDecoys(totals, createRng(63), decoyCount)
  assert.equal(new Set(wrong).size, 10)
  assert(wrong.every(total => !totals.includes(total)))
  const huntEditor = illustratedArithmeticValueEditor(hunt)
  assert.equal(huntEditor.objects.label, 'Fusil')
  assert.equal(typeof huntEditor.change(0, sums[0][0] - 1), 'string')

  const portraits = new Set()
  for (let seed = 101; seed < 111; seed++) {
    const bars = worksheet('algèbre', chocolate, 'facile', seed, { count: 6 })
    assert.equal(new Set(bars.map(({ pictureMath }) => pictureMath.portrait)).size, 6)
    for (const item of bars) {
      const { squares, rows, columns, groups, portrait } = item.pictureMath
      assert(squares >= 1 && squares <= 12 && rows * columns * groups % squares === 0)
      assert.equal(item.answer, chocolateDivisionResult(item.pictureMath).answer)
      portraits.add(portrait)
    }
  }
  assert.equal(portraits.size, 10)
  const [withRemainder] = worksheet('algèbre', chocolate, 'facile', 19, {
    count: 1, divisionWithRemainder: true, numberLibre: true, numberMin: 108, numberMax: 108,
    numberSecondMin: 5, numberSecondMax: 5,
  })
  assert.equal(withRemainder.answer, '21 fois et il reste 3 carrés')
  assert.equal(pictureMathEditor(withRemainder).change(0, 7).answer, '15 fois et il reste 3 carrés')
  assert.equal(typeof pictureMathEditor(withRemainder).change(0, 13), 'string')
})

test('picture subtraction numbers run from zero to ten in the draw and the editors', () => {
  const bank = subtractionObjectItems(createRng(42), 100)
  assert.equal(bank.length, 66)
  for (const item of bank) {
    const { start, removed } = item.subtractionObjects
    assert.ok(removed >= 0 && removed <= start && start <= 10)
    assert.equal(item.answer, String(start - removed))
  }
  const zero = bank.find(({ a }) => a === 0)
  const counts = { 'math:0:total': 10, 'math:0:enleves': 10 }
  const ten = withMathObjectQuantities(zero, 0, counts, SUBTRACTION_IMAGES)
  assert.deepEqual([ten.a, ten.b, ten.answer], [10, 10, '0'])
  const editor = illustratedArithmeticValueEditor(ten)
  assert.deepEqual(editor.controls.map(({ min, max }) => [min, max]), [[0, 10], [0, 10]])
  assert.equal(editor.change(1, 0).answer, '10')
})

test('subtraction and addition share bag limits and illustrations', () => {
  const defaults = type => {
    const { preferredColumns, preferredCount, maxCount } = exerciseTypeById[type]
    return [preferredColumns, preferredCount, maxCount]
  }
  assert.deepEqual(defaults(BAG_SUBTRACT), defaults(BAG_ADD))
  const bank = bagArithmeticItems(BAG_SUBTRACT, 2000, createRng(42))
  assert.equal(bank.length, 1810)
  assert.ok(bank.every(({ a, b, result, bagObject }) => a >= 1 && a <= 100 && b >= 1 && b <= Math.min(20, a) &&
    result === a - b && bagObject === 'bonbon'))
  assert.equal(new Set(bagSweets(100, 20)).size, 10)
  assert.notDeepEqual(bagSweets(100, 20), bagSweets(99, 20))
  const first = bank.find(({ a, b }) => a === 1 && b === 1)
  const counts = { 'math:0:premier-groupe': 100, 'math:0:deuxieme-groupe': 20 }
  const updated = withMathObjectQuantities(first, 0, counts, BAG_SUBTRACT)
  assert.deepEqual([updated.a, updated.b, updated.answer], [100, 20, '80'])
  assert.deepEqual(numericExerciseFields(updated, BAG_SUBTRACT).fields.map(({ min, max }) => [min, max]),
    [[1, 100], [1, 20]])
})

test('sheep pens and the target game are generated and ordered in the subtraction topic', () => {
  const order = typesForTopic('soustraction').map(({ id }) => id)
  const first = order.indexOf(SHEEP_PEN_SUBTRACTION)
  assert.deepEqual(order.slice(first, first + 5), [SHEEP_PEN_SUBTRACTION, SUBTRACTION_IMAGES, BAG_SUBTRACT, SUBTRACTION_TARGETS, CALCULATION_CHAIN])
  assert.equal(sheepPenItems(createRng(42), 25).length, 25)
  const [sheet, extra] = buildWorksheets([{
    domain: 'algèbre', topic: 'soustraction', exerciseType: SHEEP_PEN_SUBTRACTION, difficulty: 'facile', count: 2, columns: 1,
  }], 42, 1, { a5: true, mathMaxItemsByConfig: { 0: 1 } })
  assert.equal(extra, undefined)
  const pens = sheet.items
  assert.equal(pens.length, 2)
  for (const pen of pens) {
    assert.ok(pen.hideItemNumber && pen.b <= pen.a && pen.a <= 10)
    assert.equal(pen.answer, String(pen.a - pen.b))
    assert.equal(illustratedArithmeticValueEditor(pen).change(2, 3).illustratedArithmetic.dogs, 3)
  }
  const players = new Set()
  for (let seed = 1; seed <= 100; seed++) {
    const [item] = worksheet('algèbre', SUBTRACTION_TARGETS, 'facile', seed, { count: 1, bubbleCount: 24, bubbleTarget: seed })
    const { differences, target, player } = item.illustratedArithmetic
    players.add(player)
    assert.equal(target, seed)
    assert.equal(differences.length, 24)
    assert.equal(new Set(differences.map(pair => pair.join())).size, 24)
    const correct = differences.filter(([a, b]) => a - b === target)
    assert.equal(correct.length, 8)
    assert.equal(item.answer, correct.map(pair => pair.join(' − ')).join(', '))
  }
  assert.equal(players.size, 10)

  const [saved] = worksheet('algèbre', SUBTRACTION_TARGETS, 'facile', 42, { count: 1, bubbleTarget: 57 })
  const [reopened] = buildWorksheets([{
    domain: 'algèbre', topic: 'soustraction', exerciseType: SUBTRACTION_TARGETS, count: 1, columns: 1,
    libreItems: [saved], libreInstruction: 'Effectuez les soustractions sur les cibles. Entourez celles qui donnent le résultat demandé.',
  }], 77)
  assert.equal(reopened.blocks[0].instruction, 'Entourez toutes les cibles qui donnent 57.')
})

test('calculation link counts retain saved steps and missing signs default to twelve in two columns', () => {
  const build = (type, settings) => worksheet('algèbre', type, 'facile', 42, settings)
  const saved = build(CALCULATION_CHAIN, { count: 1 })[0]
  const chain = saved.illustratedArithmetic
  assert.equal(chain.changes.length, 8)
  for (const loops of [2, 4, 9, 12]) {
    const [item] = build(CALCULATION_CHAIN, { count: 1, chainLoopCount: loops, libreItems: [saved] })
    const changes = item.illustratedArithmetic.changes
    assert.equal(changes.length, loops - 1)
    assert.deepEqual(changes.slice(0, chain.changes.length), chain.changes.slice(0, loops - 1))
    let value = chain.start
    for (const step of changes) {
      value += step
      assert.ok(value >= 0 && value <= 20)
    }
    assert.equal(item.answer, String(value))
  }
  const { preferredCount, preferredColumns } = exerciseTypeById[MISSING_SIGNS]
  assert.deepEqual([preferredCount, preferredColumns], [12, 2])
  for (const columns of [1, 2, 3]) {
    const items = build(MISSING_SIGNS, { count: preferredCount, columns })
    assert.equal(worksheetBlockColumns({ exerciseType: MISSING_SIGNS, columns, items }), columns)
    assert.equal(items.length, 12)
  }
})

test('the illustrated subtraction grids, keys and treasure chest have the requested counts', () => {
  const build = (type, extra) => worksheet('algèbre', 'soustraction-images-' + type, 'facile', 42, { count: 1, ...extra })[0]
  const maze = build('chemins', { subtractionPathColumns: 12, subtractionPathRows: 12 })
  assert.equal(maze.hideItemNumber, true)
  assert.equal(maze.pictureMath.cells.length, 144)
  const editor = pictureMathEditor(maze)
  assert.equal(editor.controls.length, 2)
  const changed = editor.change(0, 0)
  const resized = build('chemins', { subtractionPathColumns: 9, subtractionPathRows: 12, libreItems: [changed] })
  assert.deepEqual(resized.pictureMath.pathTargets, changed.pictureMath.pathTargets)
  for (const cell of resized.pictureMath.cells) {
    const [a, b] = cell.text.split(' − ').map(Number)
    if (cell.route === undefined) assert.ok(!resized.pictureMath.pathTargets.includes(a - b))
    else assert.equal(a - b, resized.pictureMath.pathTargets[cell.route])
  }

  const defaults = build('cles').pictureMath
  assert.equal(defaults.keys.length, 10)
  const resizedKeys = build('cles', { keyCount: 20, doorCount: 9, doorDecoyCount: 4 }).pictureMath
  assert.equal(resizedKeys.keys.length, 20)
  assert.equal(resizedKeys.doors.length, 13)
  assert.equal(new Set(resizedKeys.keys.map(({ result }) => result)).size, 9)
  assert.equal(new Set(resizedKeys.keys.map(({ text }) => text)).size, 20)
  assert.ok(resizedKeys.keys.every(({ text, result }) => {
    const [a, b] = text.split(' − ').map(Number)
    return a - b === result && resizedKeys.doors.includes(result)
  }))
  const chest = build('pirates')
  const verifyChest = ({ pictureMath: { code, scrolls }, answer, hideItemNumber }) => {
    const compare = (a, b) => a - b
    assert.equal(hideItemNumber, true)
    assert.equal(new Set(code).size, 4)
    assert.equal(new Set(scrolls.map(({ name }) => name)).size, 6)
    assert.deepEqual(scrolls.map(({ calculations }) => calculations.length), [4, 4, 4, 4, 4, 4])
    const calculations = new Set()
    for (const scroll of scrolls) {
      const results = scroll.calculations.map(({ text, result }) => {
        const [a, sign, b] = text.split(' ')
        const [first, second] = [Number(a), Number(b)]
        assert.equal(result, sign === '−' ? first - second : first + second)
        calculations.add(sign === '−' ? text : [first, second].sort(compare).join(' + '))
        return result
      })
      assert.equal(scroll.valid, results.sort(compare).join() === [...code].sort(compare).join())
    }
    assert.equal(calculations.size, 24)
    const winners = scrolls.filter(({ valid }) => valid)
    assert.equal(winners.length, 2)
    assert.equal(answer, winners.map(({ name }) => name).join(', '))
  }
  verifyChest(chest)
  verifyChest(build('pirates', { libreItems: [{ ...chest, hideItemNumber: false }] }))
  const { code, scrolls } = chest.pictureMath
  const previous = scrolls.filter(({ valid }) => !valid).slice(0, 2).concat(scrolls.find(({ valid }) => valid))
  const reopened = build('pirates', { libreItems: [{ ...chest, pictureMath: { kind: 'pirates', code, scrolls: previous } }] })
  verifyChest(reopened)
  for (const saved of previous) assert.deepEqual(reopened.pictureMath.scrolls.find(({ name }) => name === saved.name), saved)
})

test('both arithmetic strategies have the same layout and the theory is ordered before mental calculation', () => {
  for (const additionMentalVariant of ['compenser', 'dizaine']) {
    const add = worksheet('algèbre', 'addition-decompose', 'facile', 42, { additionMentalVariant })
    const subtract = worksheet('algèbre', 'soustraction-decompose', 'facile', 42, { additionMentalVariant })
    assert.deepEqual(subtract.map(({ pictureMath }) => pictureMath.missing), add.map(({ pictureMath }) => pictureMath.missing))
    for (const { pictureMath: { formula }, answer } of subtract) {
      const [a, , b, , left, , first, sign, second] = formula
      assert.equal(left - first + (sign === ' + ' ? second : -second), a - b)
      assert.equal(Number(answer), a - b)
    }
  }
  const subtraction = typesForTopic('soustraction').map(({ id }) => id)
  const strategy = 'math-theorie-soustraction-decomposition'
  assert.ok(subtraction.indexOf(strategy) < subtraction.indexOf('soustraction-decompose'))
  assert.ok(!subtraction.includes('math-theorie-soustraction-en-deux-sauts'))
  assert.ok(!subtraction.includes('math-theorie-soustraction-compter-en-avant'))
  const theories = subtraction.filter(type => type.startsWith('math-theorie-')).map(type =>
    worksheet('algèbre', type, 'facile', 42, { count: 1 })[0].mathTheory)
  assert.deepEqual(theories.map(lesson => lesson.subtraction.numeral), ['I', 'II', 'III', 'IV'])
  assert.deepEqual(theories[1].jumps, { start: 54, moves: [-20, -3] })
})

test('estimation groups the rounding theory and respects the question and distractor settings', () => {
  const exercises = typesForTopic('estimation').map(({ id }) => id)
  for (const retired of ['estimation-remplacer-nombres-ronds', 'estimation-placer-resultats', 'estimation-nombres-cibles', 'math-theorie-estimation-centaine']) {
    assert.ok(!exercises.includes(retired), retired)
  }
  const [theory] = worksheet('algèbre', 'math-theorie-estimation-dizaine', 'facile', 42, { count: 1 })
  assert.deepEqual(theory.mathTheory.illustrations.map(({ title }) => title), ['À la dizaine', 'À la centaine'])
  for (const type of ['estimation-dizaine', 'estimation-somme', 'estimation-difference']) {
    const { preferredColumns, preferredCount } = exerciseTypeById[type]
    assert.deepEqual([preferredColumns, preferredCount], [3, 15])
  }
  const type = 'estimation-differences-proches'
  for (const [count, closestDecoyCount, expected] of [[1, undefined, 5], [10, 1, 10], [12, 5, 10]]) {
    const items = worksheet('algèbre', type, 'facile', 42, { count, closestDecoyCount })
    assert.equal(items.length, expected)
    const choices = items.map(({ mentalPractice }) => mentalPractice)
    const results = [...choices.map(({ target }) => target), ...choices[0].distractors]
    assert.equal(new Set(results).size, expected + (closestDecoyCount ?? 3))
    for (const { calculation, target } of choices) {
      const [a, b] = calculation.split(' − ').map(Number)
      assert.ok(results.every(value => value === target || Math.abs(a - b - target) < Math.abs(a - b - value)))
    }
  }
  const sheets = buildWorksheets([{ domain: 'algèbre', exerciseType: type, difficulty: 'facile', topic: 'estimation',
    count: 8, columns: 1, closestGroupCount: 5, closestDecoyCount: 4 }], 42)
  const printed = new Map()
  for (const [pageIndex, sheet] of sheets.entries()) {
    for (const { mentalPractice } of sheet.items) {
      const { group, target, distractors } = mentalPractice
      const print = printed.get(group) ?? { pageIndex, targets: new Set(), distractors }
      assert.equal(print.pageIndex, pageIndex)
      assert.deepEqual(print.distractors, distractors)
      print.targets.add(target)
      printed.set(group, print)
    }
  }
  assert.equal(printed.size, 5)
  for (const { targets, distractors } of printed.values()) {
    assert.equal(targets.size, 8)
    assert.equal(new Set([...targets, ...distractors]).size, 12)
  }
})

test('subtraction blackjack starts above the target and closes the difference in both variants', () => {
  const type = 'soustraction-images-blackjack'
  const order = typesForTopic('soustraction').map(({ id }) => id)
  assert.ok(order.indexOf(type) >= 0 && order.indexOf(type) < order.indexOf('soustraction-decompose'))
  for (const blackjackCards of [2, 4]) {
    const items = worksheet('algèbre', type, 'facile', 42, { count: 9, blackjackCards, blackjackTarget: 30 })
    assert.equal(items.length, 9)
    assert.equal(new Set(items.map(item => item.pictureMath.values[0])).size, 9)
    for (const item of items) {
      const { values, target, hidden } = item.pictureMath
      const [start, ...removed] = values
      assert.equal(values.length, blackjackCards)
      assert.equal(hidden, blackjackCards - 1)
      assert.ok(start > target)
      assert.equal(start - removed.reduce((sum, amount) => sum + amount, 0), target)
      assert.equal(Number(item.answer), values[hidden])
      const adjusted = pictureMathEditor(item).change(0, start + 1)
      assert.equal(Number(adjusted.answer), Number(item.answer) + 1)
    }
  }
})

test('algebra and geometry use the worksheet values regardless of the legacy level', () => {
  const families = [
    ['algèbre', 'nombres-chiffres', item => [Number(item.answer)]],
    ['algèbre', 'nombres-lettres', item => [Number(item.prompt)]],
    ['algèbre', 'nombres-encadrer-100', ({ a, b, prompt }) => [a, b, Number(prompt)]],
    ['algèbre', 'nombres-suite', ({ numberWorkshop }) => numberWorkshop.values],
    ['algèbre', 'nombres-droite-graduee', ({ numberWorkshop: { start, step, divisions, marks } }) => [start, start + step * divisions, ...marks]],
    ['algèbre', 'comparaison-briques', ({ comparison }) => comparison.numbers],
    ['algèbre', 'addition-ligne', ({ a, b, lineOperands, result }) => [...(lineOperands ?? [a, b]), result], { lineTermCount: 5 }],
    ['algèbre', 'addition-colonne', ({ a, b, result }) => [a, b, result]],
    ['algèbre', 'multiplication-ligne', ({ a, b, result }) => [a, b, result]],
    ['algèbre', 'division-colonne', ({ dividend, divisor, quotient, remainder }) => [dividend, divisor, quotient, remainder]],
    ['algèbre', 'addition-decompose', ({ decompose: { a, b, result } }) => [a, b, result]],
    ['géométrie', 'conversions-longueur', ({ convert, answer }) => [...readNumbers(convert.value), ...readNumbers(answer)]],
    ['géométrie', 'conversions-volume', ({ convert, answer }) => [...readNumbers(convert.value), ...readNumbers(answer)]],
    ['géométrie', 'perimetres-cercle', ({ dims, answer }) => [dims.radius, Number(answer.split(' ')[0].replace(',', '.'))]],
    ['géométrie', 'aires-carre', ({ dims, answer }) => [dims.side, Number(answer.split(' ')[0].replace(',', '.'))]],
    ['géométrie', 'volumes-sphere', ({ dims, answer }) => [dims.radius, Number(answer.split(' ')[0].replace(',', '.'))]],
  ]
  for (const [domain, type, numbers, extra] of families) {
    const draw = difficulty => Array.from({ length: 10 }, (_, index) => 42 + index * 197)
      .flatMap(seed => worksheet(domain, type, difficulty, seed, { numberResultMax: 100, ...extra }).flatMap(numbers))
    const values = draw('facile')
    assert.ok(values.length > 0 && values.every(value => value >= 0 && value <= 100), type)
    assert.deepEqual(draw('avance'), values, type)
  }
  assert.ok(worksheet('algèbre', 'nombres-lettres', undefined, 42).every(item => Number(item.prompt) >= 1))
})

test('column multiplication keeps independent factor bounds and a full grid after edits', () => {
  for (const type of ['multiplication-colonne', 'multiplication-colonne-poser', 'multiplication-2chiffres', 'multiplication-2chiffres-poser']) {
    const twoDigits = type.includes('2chiffres')
    const secondMin = twoDigits ? 11 : 2
    const secondMax = twoDigits ? 99 : 9
    const range = worksheetValueRange({ exerciseType: type })
    assert.deepEqual([range.min, range.max, range.secondMin, range.secondMax], [11, 999, secondMin, secondMax])
    assert.equal(exerciseTypeById[type].preferredColumns, 3)
    assert.equal(exerciseTypeById[type].preferredCount, 6)
    for (const seed of [13, 42, 246]) {
      const items = worksheet('algèbre', type, 'avance', seed, { numberLibre: true, numberMin: 120, numberMax: 130,
        numberSecondMin: secondMin, numberSecondMax: secondMin + 1, numberResultMax: 125 * (secondMin + 1) })
      assert.equal(items.length, 5, type)
      for (const item of items) {
        assert.ok(item.a >= 120 && item.a <= 130 && item.b >= secondMin && item.b <= secondMin + 1, type)
        assert.equal(item.result, item.a * item.b)
        assert(item.result <= 125 * (secondMin + 1))
        assert.equal(item.digitsA.length, 5)
        assert.equal(item.digitsPartials?.length ?? 0, twoDigits ? 2 : 0)
        const edited = updateColumnCalculation(item, type, 11, secondMin).item
        assert.equal(edited.result, 11 * secondMin)
        assert.equal(edited.digitsA.length, item.digitsA.length)
        assert.equal(edited.digitsResult.length, item.digitsResult.length)
        assert(edited.digitsPartials.every(row => row.length === item.digitsA.length))
      }
    }
  }
})

test('posed operations share the setting for grid width and keep a minimum gap in both directions', () => {
  for (const [topic, exerciseType] of [['addition', 'addition-colonne'], ['soustraction', 'soustraction-colonne'],
    ['multiplication', 'multiplication-colonne']]) {
    const config = { domain: 'algèbre', topic, exerciseType, count: 6, columns: 3, difficulty: 'facile' }
    const worksheets = buildWorksheets([{ ...config, additionColumnDigits: 8, questionGapPx: 6, columnGapPx: 4 }], 42)
    assert(worksheets.every(({ blocks }) => blocks.every(block => block.questionGapPx === 56 && block.columnGapPx === 54)))
    const items = worksheets.flatMap(sheet => sheet.items)
    assert(items.every(item => item.digitsA.length === 8 && item.digitsResult.length === 8))
    const restored = buildWorksheets([{ ...config, libreItems: items }], 42).flatMap(sheet => sheet.items)
    assert(restored.every((item, index) => item.digitsA.length === 5 && item.answer === items[index].answer))
  }
})

test('decimal column sums and differences have a six-digit grid and independent precision bounds', () => {
  for (const type of ['decimaux-add-colonne', 'decimaux-add-colonne-poser', 'decimaux-sub-colonne', 'decimaux-sub-colonne-poser']) {
    assert.equal(worksheetValueRange({ exerciseType: type }).resultMax, undefined)
    const items = worksheet('algèbre', type, 'facile', 1025, { count: 40 })
    assert.equal(items.length, 40)
    assert(items.every(item => item.result >= 0 && item.result <= 200 && item.digitsA.length === 6))
    for (const index of [0, 1]) {
      assert.deepEqual([...new Set(items.map(item => item.freeOperandPlaces[index]))].sort(), [0, 1, 2, 3])
    }
    assert(items.some(item => item.freeOperandPlaces.every(places => places === 0)))
    const custom = { numberLibre: true, numberDecimalPlacesMin: 2, numberDecimalPlaces: 3,
      numberSecondDecimalPlacesMin: 0, numberSecondDecimalPlaces: 0, numberResultMax: 44, additionColumnDigits: 8 }
    const edited = worksheet('algèbre', type, 'facile', 1025, custom)
    assert(edited.every(item => item.result <= 44 && item.freeOperandPlaces[0] >= 2 && item.freeOperandPlaces[1] === 0 && item.digitsA.length === 8))
    assert(worksheetValueError({ ...custom, exerciseType: type, numberDecimalPlacesMin: 3, numberDecimalPlaces: 1 }))
  }
})

test('decimal column multiplication keeps two partial products and limits the second factor', () => {
  for (const type of ['decimaux-mul-colonne', 'decimaux-mul-colonne-poser']) {
    const items = worksheet('algèbre', type, 'facile', 5432, { count: 30 })
    assert.equal(items.length, 30)
    assert.deepEqual([...new Set(items.map(item => item.freeOperandPlaces[0]))].sort(), [0, 3])
    assert.deepEqual([...new Set(items.map(item => item.freeOperandPlaces[1]))].sort(), [1, 2])
    for (const item of items) {
      const [first, second] = item.freeOperandPlaces
      assert(item.b <= (second === 2 ? 0.99 : 9.9))
      assert.equal(item.digitsPartials.length, 2)
      const correction = item.digitsPartials.reduce((sum, digits) => sum + Number(digits.join('')), 0)
      assert.equal(correction / 10 ** (first + second), item.result)
    }
    const revised = updateColumnCalculation(items[0], type, 12, 0.32).item
    assert.equal(revised.result, 3.84)
    assert.equal(revised.digitsPartials.length, 2)
    assert(updateColumnCalculation(items[0], type, 12, 1.01).error)
  }
})

test('regular column multiplication with decimals limits the multiplier to two working digits', () => {
  const type = 'multiplication-colonne'
  const range = worksheetValueRange({ exerciseType: type, numberDecimals: true })
  assert.deepEqual([range.secondMin, range.secondMax], [0, 9.9])
  for (const numeracyVariant of ['poses', 'a-poser']) {
    const options = { numberLibre: true, numberDecimals: true, numeracyVariant }
    const items = worksheet('algèbre', type, 'facile', 342, { ...options, count: 40 })
    assert.equal(items.length, 40)
    assert(items.some(item => item.b > 1 && !Number.isInteger(item.b)))
    assert(items.some(item => item.b < 1))
    for (const item of items) {
      const secondPlaces = item.freeOperandPlaces[1]
      assert(item.b >= 0 && item.b <= 9.9)
      assert(secondPlaces <= (item.b > 1 ? 1 : 2))
      assert.equal(item.digitsPartials.length, 2)
      assert.equal(item.blankOperands, numeracyVariant === 'a-poser')
    }
    const [sample] = items
    assert(updateColumnCalculation(sample, type, 36.3, 1.11).error)
    const product = updateColumnCalculation(sample, type, 36.3, 9.9).item
    assert.equal(product.result, 359.37)
    assert.equal(product.digitsPartials.length, 2)
    const [fixed] = worksheet('algèbre', type, 'facile', 342, { ...options, numberMin: 36.3, numberMax: 36.3,
      numberSecondMin: 9.9, numberSecondMax: 9.9, count: 1 })
    assert.equal(fixed.result, 359.37)
    assert.equal(fixed.digitsPartials.length, 2)
  }
})

test('decimal column divisions use an integer divisor of 1 to 9 and reopen without shifting it', () => {
  for (const type of ['decimaux-div-colonne', 'decimaux-div-colonne-poser']) {
    const items = worksheet('algèbre', type, 'facile', 7891, { count: 15, numberLibre: true,
      numberSecondMin: 1, numberSecondMax: 120, numberSecondDecimalPlaces: 2, numberDecimalPlaces: 3 })
    assert.equal(items.length, 15)
    for (const item of items) {
      assert(Number.isInteger(item.b) && item.b >= 1 && item.b <= 9)
      assert.equal(item.freeOperandPlaces[1], 0)
      assert.equal(Number(item.digitsB.join('')), item.b)
      assert(!item.prompt?.includes('→'))
      assert(Math.abs(item.result * item.b - item.a) < 1e-9)
    }
    const old = freeDivisionColumnItem(70.2, 9, type.endsWith('-poser'), [1, 1], 1)
    const [restored] = worksheet('algèbre', type, 'facile', 42, { libreItems: [old], count: 1 })
    assert.equal(restored.answer, '7,8')
    assert.equal(Number(restored.digitsB.join('')), 9)
    assert.equal(restored.prompt, type.endsWith('-poser') ? '70,2 ÷ 9' : undefined)
    assert(updateColumnCalculation(restored, type, 70.2, 12).error)
  }
})

test('bounds and precision constrain the operands and computed totals', () => {
  const custom = { numberLibre: true, numberMin: 2.5, numberMax: 12, numberResultMax: 12, numberDecimals: true, numberDecimalPlaces: 1,
    numberSecondDecimalPlaces: 2 }
  for (const type of ['addition-ligne', 'addition-colonne', 'multiplication-ligne']) {
    const items = worksheet('algèbre', type, 'avance', 246, { ...custom, lineRoundPair: false })
    assert.equal(items.length, 5, type)
    assert(items.every(({ a, b, result, freeOperandPlaces }) => [a, b].every(value => value >= 2.5 && value <= 12)
      && result <= 12 && (type === 'addition-colonne'
        ? freeOperandPlaces.some(places => places > 0) && freeOperandPlaces.every(places => places <= 3)
        : freeOperandPlaces[0] === 1 && freeOperandPlaces[1] === 2)), type)
  }
  const geometry = worksheet('géométrie', 'perimetres-carre', undefined, 42, { ...custom, numberMin: 2.1 })
  assert(geometry.every(({ dims, answer }) => dims.side >= 2.1 && dims.side <= 3 && readNumbers(answer)[0] <= 12))
  const tables = worksheet('algèbre', 'addition-tableau', undefined, 42, { numberResultMax: 100 })
  assert(tables.every(({ opTable }) => opTable.rows.every(row => opTable.cols.every(col => row >= 1 && col >= 1 && row + col <= 100))))
  const suites = worksheet('algèbre', NUMBER_SEQUENCE, undefined, 42, { ...custom,
    numberMax: 2.55, numberDecimalPlaces: 2, count: 2 })
  assert.deepEqual(suites.map(({ numberWorkshop }) => numberWorkshop.step).sort(), [-0.01, 0.01])
  assert(suites.every(({ numberWorkshop }) => numberWorkshop.values.every(value => value >= 2.5 && value <= 2.55)))
  assert(worksheetValueError({ ...custom, exerciseType: 'addition-ligne', numberMin: 15 }))
  assert(worksheet('algèbre', 'addition-ligne', undefined, 42, { ...custom, numberMin: 9 }).every(({ noPoints }) => noPoints))
})

test('independent factor, dividend and divisor bounds apply to complete, missing and posed calculations', () => {
  for (const [type, variant, bounds, ceiling] of [
    ['multiplication-ligne', 'complet', [3, 5, 18, 21], 100],
    ['multiplication-ligne', 'trous', [3, 5, 18, 21], 100],
    ['multiplication-2chiffres', 'a-poser', [101, 128, 18, 21], 2000],
    ['division-ligne', 'complet', [240, 260, 12, 16], 25],
    ['division-ligne', 'trous', [240, 260, 12, 16], 25],
    ['division-colonne', 'poses', [6, 8, 11, 13], 0],
    ['division-colonne', 'a-poser', [240, 260, 12, 16], 20],
  ]) {
    const [numberMin, numberMax, numberSecondMin, numberSecondMax] = bounds
    const settings = { numberLibre: true, numberMin, numberMax, numberSecondMin, numberSecondMax,
      numberResultMax: ceiling, numeracyVariant: variant }
    assert.equal(worksheetValueError({ exerciseType: type, ...settings }), undefined, type)
    for (const seed of [42, 109, 300]) {
      const items = worksheet('algèbre', type, 'facile', seed, settings)
      assert.equal(items.length, 5, type)
      for (const item of items) {
        assert(item.a >= numberMin && item.a <= numberMax, type)
        assert(item.b >= numberSecondMin && item.b <= numberSecondMax, type)
        assert((item.quotient ?? item.result) <= ceiling, type)
        if (type === 'division-colonne') {
          assert.equal(item.a, item.b * item.quotient + item.remainder)
          assert.equal(item.blankOperands, variant === 'a-poser')
        } else {
          assert.equal(item.result, item.op === '×' ? item.a * item.b : item.a / item.b)
        }
      }
    }
  }
  const decimal = { numberLibre: true, numberDecimals: true, numberDecimalPlaces: 1, numberSecondDecimalPlaces: 1,
    numberMin: 12.6, numberMax: 12.6, numberSecondMin: 0.3, numberSecondMax: 0.3 }
  const [item] = worksheet('algèbre', 'division-ligne', 'facile', 42, decimal)
  assert.deepEqual([item.a, item.b, item.result], [12.6, 0.3, 42])
  assert(worksheetValueError({ exerciseType: 'division-ligne', ...decimal, numberSecondMin: 0, numberSecondMax: 0 }))
  const [infeasible] = worksheet('algèbre', 'division-ligne', 'facile', 42,
    { numberLibre: true, numberMin: 241, numberMax: 241, numberSecondMin: 13, numberSecondMax: 15 })
  assert.equal(infeasible.noPoints, true)
})

test('arithmetic variants use one menu entry and both column division variants default to four grids with six dividend cells', () => {
  for (const topic of ['addition', 'soustraction', 'multiplication', 'division']) {
    const type = `${topic}-ligne`
    assert(!typesForTopic(topic).some(({ id }) => id === `${topic}-trou`))
    assert(!typesForTopic(topic).some(({ id }) => id === `${topic}-colonne-poser`))
    assert.deepEqual(mathTopicVariants(type).map(({ numeracyVariant }) => numeracyVariant), ['complet', 'trous'])
    const [withBlank] = worksheet('algèbre', type, 'facile', 42, { numeracyVariant: 'trous' })
    assert(['a', 'b'].includes(withBlank.missing), type)
    assert.deepEqual(normalizeLegacyArithmeticVariant({ exerciseType: `${topic}-trou` }), { exerciseType: type, numeracyVariant: 'trous' })
  }
  const { preferredCount, preferredColumns } = exerciseTypeById['division-colonne']
  assert.deepEqual([preferredCount, preferredColumns], [4, 2])
  for (const numeracyVariant of ['poses', 'a-poser']) {
    const items = worksheet('algèbre', 'division-colonne', 'facile', 42,
      { numeracyVariant, count: preferredCount, columns: preferredColumns })
    assert.equal(items.length, 4)
    for (const item of items) {
      assert.deepEqual([item.digitsA.length, item.digitsB.length, item.digitsResult.length], [6, 5, 5])
      assert.equal(item.blankOperands, numeracyVariant === 'a-poser')
    }
  }
})

test('a custom number range remains available for existing worksheets', () => {
  const items = worksheet('algèbre', 'nombres-lettres', 'facile', 42, { numberLibre: true, numberMin: 2500, numberMax: 2600 })
  assert.ok(items.every(item => Number(item.prompt) >= 2500 && Number(item.prompt) <= 2600))
})

test('the result ceiling is independent from the operand range', () => {
  const range = { numberLibre: true, numberMin: 1, numberMax: 50 }
  for (const [type, ceiling, options] of [
    ['addition-ligne', 12, { lineTermCount: 4 }],
    ['soustraction-ligne', 2, { lineTermCount: 4 }],
    ['soustraction-colonne', 0, { numberDecimals: true, numberDecimalPlaces: 2, numberSecondDecimalPlaces: 1 }],
    ['multiplication-ligne', 8, {}],
    ['division-ligne', 2, {}],
    ['division-colonne', 0, {}],
  ]) {
    for (const seed of [13, 42, 246]) {
      const items = worksheet('algèbre', type, undefined, seed, { ...range, numberResultMax: ceiling, ...options })
      assert.equal(items.length, 5, type)
      for (const item of items) {
        const result = item.result ?? item.quotient
        assert(result >= 0 && result <= ceiling, type)
        assert((item.lineOperands ?? [item.a, item.b]).every(value => value >= 1 && value <= 50), type)
      }
    }
  }
  const larger = worksheet('algèbre', 'multiplication-ligne', undefined, 42,
    { ...range, numberMin: 4, numberMax: 6, numberResultMax: 36 })
  assert(larger.every(({ result }) => result >= 16 && result <= 36))
  const tables = worksheet('algèbre', 'addition-tableau', undefined, 42,
    { ...range, numberMax: 5, numberResultMax: 100 })
  assert(tables.every(({ opTable }) => [...opTable.rows, ...opTable.cols].every(value => value <= 5)))
  const conversions = worksheet('géométrie', 'conversions-longueur', undefined, 42, { ...range, numberResultMax: .25 })
  assert.equal(conversions.length, 5)
  assert(conversions.every(({ answer }) => readNumbers(answer)[0] <= .25))
})

test('each sequence cell can anchor the progression and be shown independently', () => {
  const [fresh] = worksheet('algèbre', 'nombres-suite', undefined, 42)
  for (const item of [fresh, { ...fresh, numberWorkshop: { kind: 'sequence', step: 10, values: [1, 11, 21, 31, 41, 51, 61], clues: [1, 4] } }]) {
    const series = numberSequence(item, 'nombres-suite', 0)
    assert.equal(series.terms.length, item === fresh ? 6 : 7)
    const changed = series.apply(53 - 2 * series.step, series.step, [0, 1, 3, 4])
    assert.equal(changed.numberWorkshop.values[2], 53)
    assert(changed.numberWorkshop.clues.includes(2))
    assert.equal(changed.numberWorkshop.values[3], 53 + series.step)
    assert(changed.answer.includes(String(53 + series.step)))
  }
})

test('editing algebra questions updates the numbers used by their printed exercises', () => {
  const edits = [
    ['comparaison-paquets', 0, 125, item => [item.comparison.left, Number(item.answer)], [125, 125]],
    ['nombres-atelier-comparaison-entre', 0, 5, item => item.numberWorkshop.lower, 5],
    ['multiplication-images-oeufs', 0, 3, item => item.pictureMath.groups, 3],
    ['multiplication-rectangle-decoupe', 0, 2, item => item.measurementWorkshop.questions[0].solution.startsWith('2 × '), true],
    ['multiplication-boite-chocolats', 0, 4, item => item.mentalPractice.rows, 4],
  ]
  for (const [type, field, value, read, expected] of edits) {
    const [item] = worksheet('algèbre', type, undefined, 42)
    const model = textExerciseEditor(item, type)
    assert(model, type)
    const edited = model.change(field, value)
    assert.equal(typeof edited, 'object', type)
    assert.deepEqual(read(edited), expected, type)
  }
})

test('the original drawings follow Theory I and replace saved generic dot scenes', () => {
  const legacyType = 'compter-points-a-relier'
  const types = typesForTopic('nombres').map(({ id }) => id)
  assert.deepEqual(types.slice(0, 2), [FRENCH_NUMBER_THEORY, CONNECT_NUMBERS])
  assert(!types.includes(legacyType))

  const legacy = { domain: 'algèbre', topic: 'compter', exerciseType: legacyType, count: 1, columns: 1,
    libreItems: [{ layout: 'picture-math', answer: 'Fusée', counting: { kind: 'dots', scene: 2 } }] }
  assert.equal(pageBlocks(legacy)[0].exerciseType, CONNECT_NUMBERS)
  const drawings = ['cerf-volant', 'elephant', 'poney', 'renard-foret', 'vache']
  assert.deepEqual(mathTopicVariants(CONNECT_NUMBERS), [{}])
  const config = setPageBlock(legacy, 0, {})
  const fox = buildWorksheets([config], 42)[0].items[0]
  assert.equal(fox.numberDrawing.id, 'renard-foret')
  const editor = textExerciseEditor(fox, CONNECT_NUMBERS)
  assert.equal(editor.controls[0].options.length, 5)
  const kite = editor.change(0, 2)
  assert.equal(kite.numberDrawing.id, 'cerf-volant')
  const pair = { ...config, count: 2, libreId: 'dessins', libreItems: [
    { ...fox, libreId: 'fox' }, { ...kite, libreId: 'kite' },
  ] }
  const redrawn = rerollFlatActivity(pair, 0, 0, 42, 483, new Set(), 'kite')
  assert.deepEqual(redrawn.libreItems[0], pair.libreItems[0])
  assert.equal(redrawn.libreItems[1].numberDrawing.id, kite.numberDrawing.id)
  assert.notEqual(redrawn.libreItems[1].numberDrawing.first, kite.numberDrawing.first)
  for (const numberDrawingTemplateId of drawings) {
    for (const numberDrawingMode of ['consecutive', 'gaps']) {
      const config = setPageBlock(legacy, 0, { numberDrawingTemplateId, numberDrawingMode })
      assert.equal(config.exerciseType, CONNECT_NUMBERS)
      const [page] = buildWorksheets([config], 42)
      const { numberDrawing, counting } = page.items[0]
      assert.equal(page.blocks[0].exerciseType, CONNECT_NUMBERS)
      assert.equal(counting, undefined)
      assert.equal(numberDrawing.id, numberDrawingTemplateId)
      assert(numberDrawing.first >= 1 && numberDrawing.last <= 100)
      if (numberDrawingMode === 'gaps') {
        assert.equal(numberDrawing.numbers.length, numberDrawing.outline.length)
        assert(numberDrawing.numbers.every((value, i, numbers) => i === 0 || value > numbers[i - 1]))
        assert(numberDrawing.numbers.some((value, i, numbers) => i > 0 && value - numbers[i - 1] > 1))
      } else {
        assert.equal(numberDrawing.numbers, undefined)
        assert.equal(numberDrawing.last - numberDrawing.first + 1, numberDrawing.outline.length)
      }
    }
  }
})

test('subtraction uses the addition layouts for lines, columns, tables and comparisons', () => {
  const build = (type, extra) => worksheet('algèbre', 'soustraction-' + type, 'moyen', 42, extra)
  const toPlace = build('colonne', { additionColumnVariant: 'a-poser', additionColumnDigits: 8 })
  assert.equal(toPlace.length, 5)
  assert.ok(toPlace.every(item => item.layout === 'column-empty' && item.digitsA.length === 8 &&
    item.prompt.includes('−') && item.result === item.a - item.b))
  for (const variant of ['cells', 'headers', 'mixed']) {
    assert.ok(build('tableau', { additionTableVariant: variant }).every(({ opTable }) =>
      opTable.op === '−' && opTable.variant === variant && opTable.rows.length === 4))
  }
  assert.ok(build('comparer').every(({ cscTask }) => cscTask?.kind === 'compare-line'))
  assert.ok(build('comparer', { numeracyVariant: 'pastilles' }).every(({ cscTask }) => !cscTask))
  const items = build('ligne', { lineTermCount: 5 })
  assert.equal(worksheetBlockColumns({ columns: 2, exerciseType: 'soustraction-ligne', items }), 2)
  assert.deepEqual(normalizeLegacySchoolColumn({ exerciseType: 'soustraction-colonne-poser' }),
    { exerciseType: 'soustraction-colonne', additionColumnVariant: 'a-poser' })
  assert.deepEqual(normalizeLegacyOperationTable({ exerciseType: 'soustraction-tableau-melange' }),
    { exerciseType: 'soustraction-tableau', additionTableVariant: 'mixed' })
  const mental = normalizeLegacyMentalBlock({ exerciseType: 'soustraction-decompose-dizaine' })
  assert.deepEqual(mental, { exerciseType: 'soustraction-decompose', additionMentalVariant: 'dizaine' })
  assert.ok(build('decompose', mental).every(({ pictureMath }) => pictureMath?.kind === 'decompose' &&
    pictureMath.formula[1] === ' − ' && !pictureMath.example))
})

test('mixed suites use distinct magnitudes and both directions, and keep their answers editable', () => {
  for (const difficulty of ['facile', 'moyen', 'avance']) {
    const items = worksheet('algèbre', NUMBER_SEQUENCE, difficulty, 63, { count: 12, sequenceStepDisplay: 'signe' })
    const steps = items.map(({ numberWorkshop }) => numberWorkshop.step)
    assert.equal(new Set(steps.map(Math.abs)).size, 12)
    assert.equal(steps.filter(step => step > 0).length, 6)
    for (const item of items) {
      const sequence = item.numberWorkshop
      assert.equal(sequence.stepDisplay, 'signe')
      assert(sequence.values.every((value, index) => value === sequence.values[0] + index * sequence.step))
      const reversed = workshopValueEditor(item, NUMBER_SEQUENCE).change(0, Number(sequence.step > 0))
      assert.deepEqual(reversed.numberWorkshop.values, sequence.values.toReversed())
      assert.deepEqual(reversed.numberWorkshop.clues.map(index => reversed.numberWorkshop.values[index]),
        sequence.clues.map(index => sequence.values[index]).reverse())
      const shifted = workshopValueEditor(reversed, NUMBER_SEQUENCE).change(1, 1_000)
      const resized = workshopValueEditor(shifted, NUMBER_SEQUENCE).change(2, 11)
      assert.equal(resized.numberWorkshop.values[resized.numberWorkshop.clues[0]], 1_000)
      assert.equal(Math.abs(resized.numberWorkshop.step), 11)
      assert.equal(resized.answer, numberWorkshopAnswer(resized.numberWorkshop))
    }
  }
})

test('four large-number lines stay grouped on A4 and can continue on A5', () => {
  for (const a5 of [false, true]) {
    const pages = buildWorksheets([{
      domain: 'algèbre', exerciseType: 'nombres-placer-entiers', topic: 'suites-nombres',
      difficulty: 'avance', count: 4, columns: 1, worksheetPaper: a5 ? 'a5' : 'a4',
    }], 63)
    assert.equal(pages.flatMap(({ items }) => items.filter(item => item.worksheetPractice?.track)).length, 4)
    if (!a5) assert.equal(pages.length, 1)
  }
})

test('organised multiplication uses the same nearest-result groups and answer choices as estimation', () => {
  const type = 'multiplication-produits-decomposer'
  assert.equal(new Set(worksheet('algèbre', type, 'facile', 57).map(item => item.mentalPractice.group)).size, 5)
  const items = worksheet('algèbre', type, 'facile', 57, { count: 10, closestGroupCount: 5, closestDecoyCount: 5 })
  assert.equal(items.length, 50)
  assert.equal(exerciseTypeById[type].preferredCount, exerciseTypeById['estimation-differences-proches'].preferredCount)
  for (let group = 0; group < 5; group++) {
    const entries = items.filter(({ mentalPractice }) => mentalPractice.group === group)
    const possible = [...entries.map(({ mentalPractice }) => mentalPractice.target), ...entries[0].mentalPractice.distractors]
    assert.equal(new Set(possible).size, 15)
    for (const { mentalPractice: { calculation, target }, answer } of entries) {
      const [a, b] = calculation.split(' × ').map(Number)
      assert(a >= 1 && b >= 1 && a <= 12 && b <= 12)
      assert.equal(answer, String(target))
      assert(possible.every(n => n === target || Math.abs(a * b - target) < Math.abs(a * b - n)))
    }
  }
  const editor = mentalValueEditor({
    layout: 'picture-math', answer: '90',
    mentalPractice: { kind: 'closest', calculation: '7 × 12', target: 80, distractor: 40, distractors: [40], unit: 10 },
  })
  const edited = editor.change(0, 9)
  assert.equal(edited.mentalPractice.calculation, '9 × 12')
  assert.equal(edited.answer, '110')
})

test('number placement and product estimation have editable integer tracks and exact default bounds', () => {
  for (const [exerciseType, max] of [['nombres-placer-entiers', 100], ['multiplication-placer-produits', 150]]) {
    assert.equal(worksheetValueKind({ exerciseType }), 'integer')
    const bounds = worksheetValueRange({ exerciseType })
    assert.deepEqual([bounds.min, bounds.max, bounds.decimals], [0, max, false])
    const config = { domain: 'algèbre', exerciseType, topic: exerciseTypeById[exerciseType].topic,
      difficulty: 'facile', count: 4, columns: 1 }
    for (const a5 of [false, true]) {
      const pages = buildWorksheets([{ ...config, worksheetPaper: a5 ? 'a5' : 'a4' }], 63)
      const items = pages.flatMap(page => page.items)
      assert.equal(items.length, 4)
      for (const item of items) {
        const { track, trackProducts } = item.worksheetPractice
        assert.deepEqual([track.start, track.end, item.hideItemNumber], [0, max, false])
        assert([track.step, ...track.points.map(({ at }) => at)].every(Number.isInteger))
        if (trackProducts) assert.deepEqual(track.points.map(({ at }) => at), trackProducts.map(([a, b]) => a * b))
      }
    }
    const [item] = worksheet('algèbre', exerciseType, 'facile', 63, { numberLibre: true, numberMin: 30, numberMax: 65, numberDecimals: true })
    const { track } = item.worksheetPractice
    assert(track.start >= 30 && track.end <= 65)
    assert(track.labels.every(({ at }) => Number.isInteger(at)))
  }
  const legacy = { layout: 'picture-math', answer: '', worksheetPractice: { compactTrack: true,
    track: { start: 4, end: 7, step: .1, labelEvery: 1, labels: [], points: [{ at: 4.1, label: 'A' }] },
  } }
  const [item] = worksheet('algèbre', 'nombres-placer-entiers', 'facile', 63, { count: 1, libreItems: [legacy] })
  assert.equal(item.worksheetPractice.track.end, 100)
})

test('the hidden-product mosaic has fifteen distinct patterns with three colours and white borders', () => {
  const items = worksheet('algèbre', PRODUCT_MOSAIC, 'facile', 63, { count: 15 })
  assert.equal(items.length, 15)
  const categories = new Set()
  for (const { worksheetPractice: { mosaic } } of items) {
    assert.equal(mosaic.values.length, 15)
    assert(mosaic.values.every(row => row.length === 15))
    assert.equal(new Set(mosaic.legend.map(({ color }) => color)).size, 3)
    assert.deepEqual([...new Set(mosaic.values.flat().map(({ category }) => category))].sort(), [0, 1, 2, 3])
    assert(mosaic.values.every((row, y) => row.every(({ category }, x) =>
      x > 1 && x < 13 && y > 1 && y < 13 || category === 0)))
    categories.add(mosaic.values.map(row => row.map(({ category }) => category).join('')).join('/'))
    for (const { category, text } of mosaic.values.flat()) {
      const [a, b] = text.split(' × ').map(Number)
      assert(a >= 1 && b >= 1 && a <= 12 && b <= 12)
      assert.equal(category, productCategory(a * b, mosaic.low, mosaic.middle, mosaic.high))
    }
  }
  assert.equal(categories.size, 15)
})

test('four movable clues solve the priority grid and both grid activities can reroll', () => {
  const type = 'addition-nombres-prioritaires'
  const samples = Array.from({ length: 20 }, (_, seed) => worksheet('algèbre', type, 'facile', seed * 7919 + 42)).flat()
  assert(new Set(samples.map(item => item.worksheetPractice.priority.printed.join(','))).size > 8)
  for (const item of samples) {
    const { printed, values } = item.worksheetPractice.priority
    assert.equal(new Set(printed).size, 4)
    const clues = printed.map(index => values[index])
    assert.deepEqual(completePriorityGrid(printed, clues), values)
    assert.deepEqual(worksheetPracticeValueEditor(item, type).controls.map(control => control.value), clues)
  }
  for (const exerciseType of [type, PRODUCT_MOSAIC]) {
    const page = { domain: 'algèbre', topic: exerciseTypeById[exerciseType].topic, exerciseType, difficulty: 'facile', count: 2, columns: 1 }
    const original = buildWorksheets([page], 42).flatMap(sheet => sheet.items)
    const updated = rerollFlatActivity(page, 0, 0, 42, 510873, new Set())
    assert.equal(updated.libreItems.length, 2)
    assert.notDeepEqual(updated.libreItems.map(item => item.worksheetPractice), original.map(item => item.worksheetPractice))
  }
})

test('crossed numbers use four unnumbered grids in two columns and compute the indicated operation', () => {
  for (const type of [CROSSED_NUMBERS, CROSSED_DIVISIONS]) {
    const { preferredCount, preferredColumns } = exerciseTypeById[type]
    assert.deepEqual([preferredCount, preferredColumns], [4, 2])
    const [sheet] = buildWorksheets([{ domain: 'algèbre', topic: exerciseTypeById[type].topic, exerciseType: type, count: 4, columns: 2 }], 63)
    assert.equal(worksheetBlockColumns(sheet.blocks[0]), 2)
    const items = worksheet('algèbre', type, 'facile', 63, { count: 12 })
    const shapes = new Set()
    for (const { worksheetPractice: { arithmeticGrid: grid }, hideItemNumber } of items) {
      assert.equal(hideItemNumber, true)
      shapes.add(`${grid.values.length}×${grid.columnTotals.length}`)
      const result = values => values.reduce((a, b) => type === CROSSED_DIVISIONS ? a / b : a * b)
      assert.deepEqual(grid.rowTotals, grid.values.map(result))
      assert.deepEqual(grid.columnTotals, grid.values[0].map((_, x) => result(grid.values.map(line => line[x]))))
      assert([...grid.rowTotals, ...grid.columnTotals].every(Number.isInteger))
    }
    assert.deepEqual([...shapes].sort(), ['2×3', '3×2'])
  }
})

test('division practice generates solvable estimates, 25 unique mosaics and 30 distinct leaves', () => {
  const organisedType = 'division-quotients-organises'
  const estimates = worksheet('algèbre', organisedType, 'facile', 23)
  assert.equal(estimates.length, 25)
  for (const { mentalPractice: { calculation, target, distractors }, answer } of estimates) {
    const [dividend, divisor] = readNumbers(calculation)
    assert.equal(dividend % divisor, 0)
    assert.equal(Math.round(dividend / divisor / 10) * 10, target)
    assert(distractors.every(decoy => Math.abs(dividend / divisor - decoy) > Math.abs(dividend / divisor - target)))
    assert.equal(answer, String(target))
  }
  const [track] = worksheet('algèbre', ESTIMATE_QUOTIENTS_ON_TRACK, 'facile', 23, { count: 1 })
  const practice = track.worksheetPractice
  assert.equal(practice.track.points.length, 4)
  assert(practice.track.points.every(({ at }, i) => practice.trackProducts[i][0] / practice.trackProducts[i][1] === at))
  assert.match(practice.rows[0].question, /÷/)
  const mosaics = worksheet('algèbre', DIVISION_MOSAIC, 'facile', 23, { count: 25 })
    .map(({ worksheetPractice }) => worksheetPractice.mosaic)
  assert.equal(mosaics.length, 25)
  assert.equal(new Set(mosaics.map(({ name }) => name)).size, 25)
  assert.equal(new Set(mosaics.map(({ values }) => values.map(line => line.map(({ category }) => category > 0).join()).join())).size, 25)
  for (const { values, low, middle, high } of mosaics) {
    for (const { text, category } of values.flat()) {
      const [dividend, divisor] = readNumbers(text)
      assert.match(text, /÷/)
      assert.equal(dividend % divisor, 0)
      assert.equal(productCategory(dividend / divisor, low, middle, high), category)
    }
  }
  const [ladies] = worksheet('algèbre', 'division-coccinelles', 'facile', 23, { count: 1 })
  const { targets, leaves } = ladies.mentalPractice
  assert.equal(new Set(targets).size, 4)
  assert.equal(leaves.length, 30)
  assert.equal(new Set(leaves.map(({ dividend, divisor }) => `${dividend}/${divisor}`)).size, 30)
  assert.deepEqual(new Set(leaves.map(({ dividend, divisor }) => dividend % divisor)), new Set(targets))
  assert.equal(mentalValueEditor(ladies).objects.groups.length, 30)
})

test('the first pastry tray is large and all the trays fit within twelve rows and columns', () => {
  for (let seed = 1; seed <= 6; seed++) {
    const trays = worksheet('algèbre', pictureMathTypes.dessertTrays, 'facile', seed, { count: 6 })
    assert.equal(trays.length, 6)
    assert(trays[0].pictureMath.rows >= 5 && trays[0].pictureMath.columns >= 7)
    assert(trays.every(({ pictureMath }) => pictureMath.rows <= 12 && pictureMath.columns <= 12))
  }
})

test('the problems menu keeps the reading and comprehension exercises with their requested defaults', () => {
  const types = typesForTopic('problemes')
  assert.equal(types[0].id, 'problemes-lire')
  assert.equal(types[0].preferredCount, 8)
  assert.equal(types.find(type => type.id === 'problemes-comprendre').preferredCount, 6)
  assert(!types.some(type => /^théorie|^theorie/i.test(type.label)))
  const reading = worksheet('algèbre', 'problemes-lire', 'facile', 42, { count: 50 })
  assert.equal(reading.length, 50)
  assert(reading.every(({ problemStudy }) => problemStudy.kind === 'recognise' && !problemStudy.picture))
  const items = worksheet('algèbre', 'problemes-comprendre', 'facile', 42, { count: 8 })
  assert.equal(items.length, 8)
  for (const { problemStudy } of items) {
    assert.match(problemStudy.picture.src, /\/comprendre-probleme\/.*\.webp$/u)
    assert.equal(problemStudy.quantities.length, 2)
  }
})

test('contextual problem illustrations use the facts and current quantities', () => {
  const cues = prompt => problemIllustrations({ prompt })
  const party = cues('Une fête\nIl y a 128 personnes dans la salle.\nPuis 67 personnes sortent.\nCombien reste-t-il de personnes ?')
  assert.deepEqual(party.map(({ label }) => label), ['128 personnes dans la salle', '67 personnes sortent'])
  assert.equal(new Set(party.map(({ image }) => image)).size, 2)
  const bouquets = cues('Deux bouquets\nLa fleuriste prépare 26 bouquets.\nElle met 5 roses dans chaque bouquet.\nCombien de roses utilise-t-elle ?')
  assert.deepEqual(bouquets.map(({ label, count }) => [label, count]), [['bouquets', 26], ['5 roses par bouquet', undefined]])
  assert.equal(bouquets[0].group, true)
  assert.deepEqual(problemNetDimensions('Les trous du filet\nLe filet a 6 rangées.\nChaque rangée contient 28 trous.'),
    { rows: 6, columns: 28 })
  assert.deepEqual(cues('Le filet a 6 rangées. Chaque rangée contient 28 trous.'), [])
})

test('problem families keep selectable sources and cover four operations in each random mixed draw', () => {
  const visible = typesForTopic('problemes').map(({ id }) => id)
  for (const [id, label] of Object.entries(groupedProblemFamilies)) {
    assert(visible.includes(id), label)
    assert(groupedProblemOptions(id).length > 0, label)
  }
  assert(!visible.some(isGroupedProblemSource))
  assert(visible.includes('problemes-complexes'))
  for (const id of ['problemes-demenagement', 'problemes-donnees-utiles', 'problemes-mots-pour-calculer', 'problemes-mots-pour-le-dire']) {
    assert(!visible.includes(id), id)
  }
  const page = { domain: 'algèbre', topic: 'problemes', exerciseType: ALL_OPERATIONS_PROBLEMS, count: 4, columns: 1 }
  const symbols = new Set(['+', '−', '×', '÷'])
  assert.equal(buildWorksheets([{ ...page, count: 2 }], 42).flatMap(({ items }) => items).length, 4)
  for (const seed of [12, 42, 95, 616]) {
    const items = buildWorksheets([page], seed).flatMap(({ items }) => items)
    assert.deepEqual(new Set(items.map(singleProblemOperation)), symbols)
    const refreshed = rerollFlatActivity(page, 0, 0, seed, 918372, new Set())
    assert.deepEqual(new Set(refreshed.libreItems.map(singleProblemOperation)), symbols)
  }

  const template = { ...page, exerciseType: 'problemes-multiplications-divisions', count: 1, problemSelection: 'wp-pattes' }
  const [text] = buildWorksheets([template], 42)
  const [images] = buildWorksheets([{ ...template, problemHelp: true }], 42)
  assert.equal(text.items[0].problemTemplateId, 'wp-pattes')
  assert.deepEqual(images.items, text.items)
  assert.equal(images.blocks[0].problemHelp, true)

  const animalProblem = rebuildAlgebraProblem('wp-pattes', { a: 2, b: 2, c: 0 })
  assert.equal(animalProblem.answer, '12')
  const scenes = problemIllustrations(animalProblem)
  assert.deepEqual(scenes.map(({ label }) => label), [
    'Dans un pré, il y a 2 vaches, 2 poules et aucun cheval.',
    'Une vache ou un cheval a 4 pattes, une poule en a 2.',
  ])
  assert(scenes.every(({ scene, image }) => scene && image.endsWith('.webp')))
  assert.notEqual(scenes[0].image, scenes[1].image)

  assert(groupedProblemOptions('problemes-argent').some(({ id }) => id === 'wp-billets'))
  assert.equal(groupedProblemOptions('problemes-horaires').filter(({ id }) => id.startsWith('problemes-courts-horaires-')).length, 9)
})

test('birds match unique net products and butterfly targets keep the selected flower counts', () => {
  const butterfly = 'multiplication-papillon'
  assert.equal(exerciseTypeById[FISHING_MULTIPLICATION].label, 'La chasse aux oiseaux')
  assert.equal(exerciseTypeById[butterfly].label, 'Papillons et fleurs')
  const types = typesForTopic('multiplication').map(type => type.id)
  const at = types.indexOf('multiplication-ligne')
  assert.deepEqual(types.slice(at - 2, at), [FISHING_MULTIPLICATION, butterfly])
  for (const [rods, requested, decoys] of [[10, undefined, 5], [20, 10, 10]]) {
    const [item] = worksheet('algèbre', FISHING_MULTIPLICATION, 'facile', 63, {
      count: 1, fishingRodCount: rods, fishingDecoyCount: requested,
    })
    const { sums, totals, decoyCount, operation } = item.illustratedArithmetic
    assert.equal(operation, '×')
    assert.equal(new Set(totals).size, rods)
    assert(sums.every(([a, b]) => (a % 10 === 0 || b % 10 === 0) && totals.includes(a * b)))
    const wrong = fishingDecoys(totals, createRng(63), decoyCount, true)
    assert.equal(new Set(wrong).size, decoys)
    assert(wrong.every(value => !totals.includes(value)))
  }
  for (const [flowerCount, decoyCount] of [[undefined, undefined], [24, 16]]) {
    const page = { domain: 'algèbre', topic: 'multiplication', exerciseType: butterfly, difficulty: 'facile',
      count: 1, butterflyFlowerCount: flowerCount, butterflyDecoyCount: decoyCount }
    const [item] = buildWorksheets([page], 63).flatMap(sheet => sheet.items)
    const { targets, flowers } = item.mentalPractice
    assert.equal(new Set(targets).size, 4)
    assert(flowers.every(({ left, right, total }) => left * right === total))
    assert.equal(flowers.filter(({ total }) => targets.includes(total)).length, flowerCount ?? 24)
    assert.equal(flowers.filter(({ total }) => !targets.includes(total)).length, decoyCount ?? 8)
    for (const target of targets) {
      const factorizations = flowers.filter(({ total }) => total === target)
        .map(({ left, right }) => Math.min(left, right))
      assert(new Set(factorizations).size > 1)
    }
    const matchingIndex = flowers.findIndex(({ total }) => total === targets[0])
    const editor = mentalValueEditor(item)
    assert.equal(editor.objects.groups.length, flowers.length)
    const swapped = editor.change(editor.objects.groups[matchingIndex][0], flowers[matchingIndex].right)
    assert.equal(swapped.mentalPractice.flowers[matchingIndex].left, flowers[matchingIndex].right)
    assert.equal(swapped.mentalPractice.flowers[matchingIndex].total, targets[0])

    const legacy = { ...item, mentalPractice: { ...item.mentalPractice, flowers: flowers.map(({ total }) => total) } }
    const [restored] = buildWorksheets([{ ...page, libreItems: [legacy],
      libreInstruction: 'Coloriez chaque fleur avec la couleur du papillon qui porte le même résultat. Laissez les autres fleurs blanches.',
    }], 63)
    assert.deepEqual(restored.items[0].mentalPractice.flowers.map(({ total }) => total), legacy.mentalPractice.flowers)
    assert(!restored.blocks[0].instruction.includes('Laissez les autres fleurs blanches'))
    const rerolled = rerollFlatActivity({ ...page, libreItems: [item] }, 0, 0, 63, 510873, new Set())
    const next = rerolled.libreItems[0].mentalPractice
    assert.notDeepEqual(next, item.mentalPractice)
    assert.equal(next.flowers.filter(({ total }) => next.targets.includes(total)).length, flowerCount ?? 24)
    assert.equal(next.flowers.filter(({ total }) => !next.targets.includes(total)).length, decoyCount ?? 8)
  }
})

test('more algebra activities use the editable operand bounds and result ceiling', () => {
  const range = { numberLibre: true, numberMin: 3, numberMax: 9, numberResultMax: 36, count: 3 }
  const values = worksheet('algèbre', 'multiplication-images-quadrillages', 'facile', 612, range)
  for (const { pictureMath: { rows, columns }, answer } of values) {
    assert(rows >= 3 && rows <= 9 && columns >= 3 && columns <= 9)
    assert.equal(rows * columns, Number(answer))
    assert(Number(answer) <= 36)
  }
  const repeated = worksheet('algèbre', 'multiplication-addition-iteree', 'facile', 612, range)
  for (const { prompt, answer } of repeated) {
    const terms = readNumbers(prompt)
    assert(terms.every(value => value >= 3 && value <= 9))
    assert(terms.reduce((sum, value) => sum + value, 0) <= 36)
    assert.equal(readNumbers(answer).at(-1), terms.reduce((sum, value) => sum + value, 0))
  }
})

test('problem numbers rebuild the statements, illustrations and corrections', () => {
  const family = 'problemes-multiplications-divisions'
  const [animals] = worksheet('algèbre', family, 'facile', 13, { count: 1, problemSelection: 'wp-pattes' })
  const change = (item, position, value) => {
    const next = textExerciseEditor(item, family).change(position, value)
    assert.equal(typeof next, 'object')
    return next
  }
  const updated = change(change(change(animals, 0, 3), 1, 2), 2, 0)
  assert.match(updated.prompt, /3 vaches, 2 poules et aucun cheval/u)
  assert.equal(updated.responseAnswer, 'Il y a 16 pattes.')
  const originalScenes = problemIllustrations(animals)
  const updatedScenes = problemIllustrations(updated)
  assert.deepEqual(updatedScenes.map(({ image }) => image), originalScenes.map(({ image }) => image))
  assert.equal(updatedScenes[0].label, 'Dans un pré, il y a 3 vaches, 2 poules et aucun cheval.')
  const withHorse = change(updated, 2, 1)
  assert.equal(problemIllustrations(withHorse)[0].label, 'Dans un pré, il y a 3 vaches, 2 poules et 1 cheval.')
  assert.equal(withHorse.responseAnswer, 'Il y a 20 pattes.')
  assert.equal(typeof textExerciseEditor(updated, family).change(0, 3.5), 'string')

  const addition = 'problemes-additions-soustractions'
  const sofiaId = groupedProblemOptions(addition).find(({ label }) => label === 'Deux séries de sauts').id
  const [skipping] = worksheet('algèbre', addition, 'facile', 13, { count: 1, problemSelection: sofiaId })
  const scenes = problemIllustrations(skipping)
  assert.equal(scenes.length, 3)
  assert(scenes.every(scene => scene.scene))
  const edited = change(skipping, 0, 53)
  assert.match(edited.prompt, /53 sauts/u)
  assert.equal(edited.calcAnswer, '53 + 36 = 89')
  assert.equal(edited.responseAnswer, 'Sofia fait 89 sauts.')
  assert.deepEqual(problemIllustrations(edited).map(({ image }) => image), scenes.map(({ image }) => image))
  assert.equal(new Set(scenes.map(({ image }) => image)).size, 3)

  const suiteId = groupedProblemOptions(ALL_OPERATIONS_PROBLEMS).find(({ id }) => id.startsWith('wp2-')).id
  const [suiteItem] = worksheet('algèbre', ALL_OPERATIONS_PROBLEMS, 'facile', 35, { count: 1, problemSelection: suiteId })
  const suiteEditor = textExerciseEditor(suiteItem, ALL_OPERATIONS_PROBLEMS)
  const value = suiteEditor.controls[0].value + 1
  const revised = suiteEditor.change(0, value)
  assert.equal(revised.problemTemplateId, suiteId)
  assert.notEqual(revised.prompt, suiteItem.prompt)
})

test('decimal settings apply to problem prices and geometry measures', () => {
  const prices = 'problemes-argent'
  const selection = groupedProblemOptions(prices).find(({ label }) => label === 'Sandwich et jus').id
  for (const places of [0, 1, 2]) {
    const settings = { numberLibre: true, numberDecimals: places > 0, numberDecimalPlaces: places }
    const moneyScale = places ? 20 : 1
    const items = worksheet('algèbre', prices, 'facile', 29, {
      ...settings, problemSelection: selection, numberMin: 2.05, numberMax: 6.87,
    })
    const scale = 10 ** places
    assert.ok(items.length && items.every(item => Object.values(item.problemVars).every(value => value >= 2.05 && value <= 6.87 &&
      Math.abs(value * moneyScale - Math.round(value * moneyScale)) < 1e-8)))
    if (places) assert.ok(items.some(item => Object.values(item.problemVars).some(value => !Number.isInteger(value))))
    const geometry = worksheet('géométrie', 'aires-carre', 'facile', 29, { ...settings, numberMin: 2, numberMax: 9 })
    assert.ok(geometry.every(item => item.dims.side >= 2 && item.dims.side <= 9 &&
      Math.abs(item.dims.side * scale - Math.round(item.dims.side * scale)) < 1e-8))
  }
})

test('posed decimal calculations permit changing the precision and require an integer divisor', () => {
  const base = { numberLibre: true, numberDecimals: true, numberMin: 12.34, numberMax: 12.34,
    numberSecondMin: 2.3, numberSecondMax: 2.3, numberDecimalPlaces: 2, numberSecondDecimalPlaces: 1 }
  for (const variant of ['poses', 'a-poser']) {
    const [product] = worksheet('algèbre', 'multiplication-colonne', 'facile', 42, { ...base, numeracyVariant: variant })
    assert.deepEqual([product.a, product.b, product.result], [12.34, 2.3, 28.382])
    assert.deepEqual(product.freeOperandPlaces, [2, 1])
    const revised = updateColumnCalculation(product, 'multiplication-colonne', 18.25, 2.5).item
    assert.equal(revised.result, 45.625)
    assert.ok(revised.digitsA.length >= product.digitsA.length)
    assert.deepEqual(updateColumnCalculation(product, 'multiplication-colonne', 18.253, 2.5).item.freeOperandPlaces, [3, 1])
    assert.ok(updateColumnCalculation(product, 'multiplication-colonne', 18.2535, 2.55).error)
    assert.equal(product.blankOperands, variant === 'a-poser')

    const [division] = worksheet('algèbre', 'division-colonne', 'facile', 42, {
      ...base, numeracyVariant: variant,
      numberMin: 10.35, numberMax: 10.35, numberSecondMin: 3, numberSecondMax: 3,
    })
    assert.deepEqual([division.dividend, division.divisor, division.quotient, division.remainder], [10.35, 3, 3.45, 0])
    assert.equal(division.blankOperands, variant === 'a-poser')
    const edited = updateColumnCalculation(division, 'division-colonne', 10.36, 4).item
    assert.equal(edited.quotient, 2.59)
    assert.equal(edited.remainder, 0)
    assert.equal(edited.prompt, variant === 'a-poser' ? '10,36 ÷ 4' : undefined)
    assert.match(updateColumnCalculation(division, 'division-colonne', 10.35, 1.5).error, /diviseur entier/u)
  }
})

test('operation properties generate balanced judgments, valid shortcuts and aligned visual products', () => {
  const { operationPropertyAnswer, operationPropertyJudgment, operationPropertyLines } = load(root + '/src/math/operation-properties.ts')
  const types = typesForTopic('proprietes-operations')
  assert.equal(types.filter(({ id }) => id.startsWith('math-theorie-')).length, 7)
  assert.equal(types.filter(({ id }) => !id.startsWith('math-theorie-')).length, 8)
  for (const [id, numeracyVariant] of [
    ['proprietes-echanger-facteurs'], ['proprietes-rectangle-decompose', 'difference'],
    ['proprietes-regrouper', 'produit'], ['proprietes-distribuer-factoriser', 'facteur-difference'],
    ['proprietes-compenser', 'quotient'], ['proprietes-vrai-faux'],
  ]) {
    const pages = buildWorksheets([{ domain: 'algèbre', topic: 'proprietes-operations',
      exerciseType: id, numeracyVariant, count: 6, columns: 2, difficulty: 'avance' }], 112, 1)
    const items = pages.flatMap(({ items }) => items)
    assert.equal(items.length, 6)
    let trueCount = 0
    for (const item of items) {
      const property = item.worksheetPractice.operationProperty
      assert.equal(item.answer, operationPropertyAnswer(property))
      if (property.kind === 'arrays') {
        assert.notEqual(property.rows, property.columns)
        const lines = operationPropertyLines(property)
        assert.equal(lines[0].at(-1).answer, property.rows * property.columns)
        assert.equal(lines[1].at(-1).answer, lines[0].at(-1).answer)
        const updated = worksheetPracticeValueEditor(item, id).change(0, property.columns === 3 ? 4 : 3)
        assert.notEqual(typeof updated, 'string')
        assert.equal(updated.answer, operationPropertyAnswer(updated.worksheetPractice.operationProperty))
      }
      if (property.kind === 'distribution' || property.kind === 'split-grid') {
        assert.equal(property.subtract, true)
        assert(property.b > property.c)
        const lines = operationPropertyLines(property)
        assert.equal(lines.at(-1).at(-1).answer, property.a * (property.b - property.c))
      }
      if (property.kind === 'group') assert.equal((property.a * property.c) % 10, 0)
      if (property.kind === 'compensation') assert.equal(property.a % property.b, 0)
      if (property.kind === 'judgment') trueCount += Number(operationPropertyJudgment(property).correct)
    }
    if (id === 'proprietes-vrai-faux') assert.equal(trueCount, 3)
  }
})

test('chart activities compute values from their data and keep construction variants editable', () => {
  const { OPERATION_PROPERTIES_TOPIC, PROPERTY_ARRAYS } = load(root + '/src/math/operation-properties.ts')
  const { CHART_TOPIC, CHART_DRAW, CHART_PIE, CHART_GROUPED, CHART_SCALE, CHART_CHANGE } = load(root + '/src/math/reading-chart-practice.ts')
  const themes = topicsForDomain('algèbre').map(({ id }) => id)
  assert.equal(themes[themes.indexOf('priorites-operatoires') + 1], 'expressions')
  assert.equal(themes[themes.indexOf('fonctions') + 1], CHART_TOPIC)
  assert(!themes.includes(OPERATION_PROPERTIES_TOPIC))
  // Une ancienne fiche permet toujours de retrouver les propriétés des opérations.
  assert(topicsForDomain('algèbre', PROPERTY_ARRAYS).some(({ id }) => id === OPERATION_PROPERTIES_TOPIC))
  assert.equal(exerciseTypeById['math-theorie-lecture-graphiques'].topic, CHART_TOPIC)
  const theories = typesForTopic(CHART_TOPIC).map(({ id }) => id).filter(id => id.startsWith('math-theorie-'))
  assert.deepEqual(theories, ['axes', 'barres', 'courbes', 'secteurs', 'construire'].map(unit => `math-theorie-${CHART_TOPIC}-${unit}`))
  for (const [exerciseType, numeracyVariant] of [[CHART_SCALE], [CHART_GROUPED], [CHART_CHANGE], [CHART_PIE], [CHART_DRAW, 'barres'], [CHART_DRAW, 'courbe']]) {
    const [page] = buildWorksheets([{ domain: 'algèbre', topic: CHART_TOPIC, exerciseType, numeracyVariant, count: 1, columns: 1 }], 57, 1)
    const item = page.items[0]
    const chart = item.readingChart
    assert.equal(item.answer, chart.questions.map(({ answer }) => answer).join(' · '))
    if (exerciseType === CHART_DRAW) {
      assert.equal(chart.kind, numeracyVariant === 'courbe' ? 'lines' : 'bars')
      assert.equal(chart.construction, true)
      const updated = workshopValueEditor(item, exerciseType).change(2, 23)
      assert.equal(updated.readingChart.endAt, 25)
      if (numeracyVariant === 'courbe') assert.equal(updated.readingChart.questions[0].answer, '23 L')
    }
    if (chart.kind === 'pie') {
      assert.equal(chart.sectors.reduce((total, sector) => total + sector.percent, 0), 100)
      const hidden = chart.sectors.find(sector => sector.hidden)
      assert.equal(chart.questions[0].answer, `${hidden.percent} %`)
      assert.equal(chart.questions[1].answer, `${chart.total * hidden.percent / 100} personnes`)
      const edited = workshopValueEditor(item, exerciseType).change(0, 200)
      assert.equal(edited.readingChart.questions[1].answer, `${hidden.percent * 2} personnes`)
    }
  }
})
