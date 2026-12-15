import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import test from 'node:test'

const { load, root } = createRequire(import.meta.url)('../../scripts/gattegno-loader.cjs')
const { exerciseTypeById, topics, typesForTopic } = load(root + '/src/math/catalog.ts')
const { createRng } = load(root + '/src/math/rng.ts')
const { comparisonTypes, COMPARISON_THEORY, compareSign, comparisonItems } = load(root + '/src/math/comparison.ts')
const {
  COMPARISON_WORKSHOP, COMPARISON_WORKSHOP_EXERCISES, comparisonWorkshopExercise, COMPARISON_BOUNDS,
  DECIMAL_NUMBER_LINE, NUMBER_LINE, NUMERACY_VARIANTS, numeracyItems, beamConnections,
} = load(root + '/src/math/numeracy-workshop.ts')
const { countingTypes, frenchCountingCase, FRENCH_COUNTING_CASES, countingItems, countingLineAnswer, countingDotPattern, DOT_COUNTING_CASES, resizeCountingPairs } = load(root + '/src/math/counting.ts')
const { beachSwimmers } = load(root + '/src/math/beach.ts')
const { petanqueBalls } = load(root + '/src/math/petanque.ts')
const { measurementTypes, measurementPictures, paperFigureArea } = load(root + '/src/math/measurement-pictures.ts')
const { pictureMathTypes, pictureMathItems } = load(root + '/src/math/arithmetic-pictures.ts')
const { buildWorksheets } = load(root + '/src/math/generate.ts')
const { pageBlocks } = load(root + '/src/math/page-model.ts')
const { mathTopicVariants } = load(root + '/src/components/generator/math-topic-variants.ts')
const { pictureMathEditor } = load(root + '/src/math/libre-picture-math.ts')
const { worksheetValueRange } = load(root + '/src/math/worksheet-values.ts')
const { tryGenerateNumberRepresentations } = load(root + '/src/math/number-representations.ts')
const { numericExerciseFields } = load(root + '/src/math/libre-numeric-exercises.ts')
const { hasEditableTextExercise, textExerciseEditor } = load(root + '/src/math/libre-text-exercises.ts')
function read(type, seed, caseIndex, count = exerciseTypeById[type].preferredCount) {
  const rng = createRng(seed)
  return comparisonItems(type, count, rng) ?? countingItems(type, count, rng, caseIndex)
    ?? measurementPictures(type, count, rng) ?? pictureMathItems(type, count, rng)
}

test('les nouvelles activités ont une consigne et un corrigé pour chaque question', () => {
  const types = [comparisonTypes, countingTypes, measurementTypes, pictureMathTypes].flatMap(Object.values)
  for (const type of types) {
    const { instruction, preferredCount } = exerciseTypeById[type]
    assert(instruction.endsWith('.') || instruction.endsWith('?'), type)
    const items = read(type, 63)
    const sceneElements = type === measurementTypes.petanque ? petanqueBalls(items[0].measurement)
      : type === measurementTypes.beach ? beachSwimmers(items[0].measurement)
      : type === countingTypes.matching ? items[0].counting.left : undefined
    if (sceneElements) {
      assert.equal(items.length, 1, type)
      assert.equal(sceneElements.length, preferredCount, type)
    } else {
      const questions = items.filter(item => !(item.pictureMath?.kind === 'pyramid' && item.pictureMath.example))
      assert.equal(questions.length, preferredCount, type)
    }
    assert(items.every((item) => item.answer), type)
  }
})

test('les exercices de multiplication illustrée apparaissent une fois dans l’ordre demandé', () => {
  const { multiplicationImages, grids, dessertTrays, chocolate, eggs, counters, patio } = pictureMathTypes
  const ids = typesForTopic('multiplication').map(({ id }) => id)
  assert.deepEqual(ids.slice(1, 12), [multiplicationImages, 'multiplication-produits-decomposer', grids, dessertTrays, chocolate,
    'multiplication-placer-produits', 'multiplication-produits-motifs', 'multiplication-nombres-croises',
    'multiplication-relier-dizaines', 'multiplication-papillon', 'multiplication-ligne'])
  assert.equal(ids[ids.indexOf('multiplication-2chiffres') + 1], pictureMathTypes.productPyramid)
  assert.deepEqual(mathTopicVariants('multiplication-2chiffres').map(({ numeracyVariant }) => numeracyVariant), ['poses', 'a-poser'])
  assert.equal(ids.filter(id => id === pictureMathTypes.productPyramid).length, 1)
  for (const archived of [eggs, counters, patio, 'multiplication-billes-couleur', 'multiplication-petits-gateaux', 'multiplication-boite-chocolats']) {
    assert(!ids.includes(archived))
    assert(exerciseTypeById[archived])
  }
  assert.equal(exerciseTypeById[grids].preferredCount, 4)
  assert.equal(exerciseTypeById[chocolate].preferredColumns, 1)
  for (const exerciseType of [multiplicationImages, grids, dessertTrays, chocolate]) {
    assert.equal(exerciseTypeById[exerciseType].maxCount, 6)
    const libreItems = pictureMathItems(exerciseType, 8, createRng(42))
    const sheets = buildWorksheets([{ domain: 'algèbre', topic: 'multiplication', exerciseType,
      count: 8, columns: 1, libreItems }], 42)
    assert.equal(sheets.flatMap(sheet => sheet.items).length, 6)
    assert(sheets.every(sheet => sheet.blocks.every(block => block.questionGapPx === 25)))
  }
  for (const [id, variants] of [[multiplicationImages, ['eggs', 'counters', 'marbles']],
    [grids, ['grids', 'patio']], [dessertTrays, ['pastries', 'chocolates']]]) {
    assert.deepEqual(mathTopicVariants(id).map(({ numeracyVariant }) => numeracyVariant), variants)
    for (const numeracyVariant of variants) {
      const [item] = pictureMathItems(id, 1, createRng(42), 'facile', { numeracyVariant })
      assert.equal(item.pictureMath.form, numeracyVariant)
      const editor = pictureMathEditor(item)
      assert.equal(typeof editor.change(1, editor.controls[1].max + 1), 'string')
      const edited = editor.change(1, 12)
      assert.equal(Number(edited.answer), 12 * (edited.pictureMath.groupSize ? edited.pictureMath.groups : edited.pictureMath.rows))
    }
  }
})

test('les plateaux de gâteaux et de chocolats calculent le total à partir des rangées et des pièces visibles', () => {
  const exerciseType = pictureMathTypes.dessertTrays
  for (const numeracyVariant of ['pastries', 'chocolates']) {
    const [item] = pictureMathItems(exerciseType, 1, createRng(42), 'facile', { numeracyVariant })
    const editor = pictureMathEditor(pictureMathEditor(item).change(0, 6))
    assert.equal(typeof editor.change(1, 13), 'string')
    const edited = editor.change(1, 12)
    assert.deepEqual([edited.pictureMath.groups, edited.pictureMath.rows, edited.pictureMath.columns, edited.answer],
      [1, 6, 12, '72'])

    const legacy = { ...item, answer: '15', pictureMath: { ...item.pictureMath, groups: 3, groupSize: 5 } }
    const [sheet] = buildWorksheets([{ domain: 'algèbre', topic: 'multiplication', exerciseType, count: 1,
      libreItems: [legacy] }], 42)
    const [restored] = sheet.items
    assert.deepEqual([restored.pictureMath.groups, restored.pictureMath.rows, restored.pictureMath.columns, restored.answer],
      [1, 3, 5, '15'])
  }
})

test('une addition répétée tire entre une carte et le maximum choisi', () => {
  for (const limit of [1, 4, undefined, 12, 13]) {
    const max = Math.min(limit ?? 12, 12)
    const lengths = new Set()
    for (const item of tryGenerateNumberRepresentations('multiplication-addition-iteree', createRng(47), 120, 'facile', undefined, limit)) {
      assert(item.repeatedAdditionCards)
      const terms = item.prompt.replace(' =', '').split(' + ').map(Number)
      lengths.add(terms.length)
      assert(terms.every(value => value >= 1 && value <= 12 && value === terms[0]))
      assert.equal(item.answer, `${terms.length} × ${terms[0]} = ${terms.length * terms[0]}`)
    }
    assert.deepEqual([...lengths].sort((a, b) => a - b), Array.from({ length: max }, (_, i) => i + 1))
  }
  const type = 'multiplication-addition-iteree'
  const [singleCard] = tryGenerateNumberRepresentations(type, createRng(47), 1, 'facile', undefined, 1)
  const editor = numericExerciseFields(singleCard, type)
  assert.equal(editor.fields[0].min, 1)
  assert.equal(editor.change(1, 7).item.answer, '1 × 7 = 7')
  assert.equal(editor.change(0, 1).item.answer, singleCard.answer)
})

test('les tables par défaut vont de 1 à 12 avec un produit maximal de 144', () => {
  for (const id of ['multiplication-ligne', 'multiplication-trou']) {
    assert.deepEqual(worksheetValueRange({ exerciseType: id }), { min: 1, max: 12, decimals: false, resultMax: undefined })
  }
  assert.equal(worksheetValueRange({ exerciseType: 'multiplication-colonne' }).max, 999)
  const rng = createRng(57)
  const bags = pictureMathItems(pictureMathTypes.multiplicationImages, 128, rng, 'facile', { numeracyVariant: 'counters' })
  assert.equal(new Set(bags.map(({ pictureMath }) => pictureMath.bagStyle)).size, 10)
  assert(bags.every(({ answer }) => Number(answer) <= 144))
  const plaques = pictureMathItems(pictureMathTypes.chocolate, 128, rng)
  assert(plaques.every(({ pictureMath: { rows, columns, groups }, answer }) =>
    rows >= 6 && columns >= 6 && groups >= 2 && Number(answer) === rows * columns * groups && Number(answer) <= 144))
})

test('la ruche respecte le niveau, la taille et les cases du chemin', () => {
  for (const [difficulty, max] of [['facile', 100], ['moyen', 1000], ['avance', 10000]]) {
    const [item] = pictureMathItems(pictureMathTypes.bee, 1, createRng(41), difficulty, { beeColumns: 12, beeRows: 8 })
    const { cells, route, width, height, beeTargetMax } = item.pictureMath
    assert.deepEqual([width, height, beeTargetMax], [12, 8, max])
    assert.equal(cells.length, 96)
    assert.equal(route.length, height)
    for (const [index, { text, color }] of cells.entries()) {
      const [a, b] = text.split('+').map(Number)
      assert(a >= 0 && b >= 0 && a + b <= max)
      assert.equal(a + b >= max - 2, route.includes(index))
      if (route.includes(index)) assert.equal(color, a + b)
    }
  }
})

test('les pyramides proposent deux variantes, avec un exemple séparé du nombre de questions', () => {
  const visible = typesForTopic('addition').map(({ id }) => id)
  assert(visible.includes(pictureMathTypes.pyramid))
  assert(!visible.includes(pictureMathTypes.bricks))
  for (const pyramidLevels of [3, 4, 5]) for (const pyramidVariant of ['base', 'trous']) {
    const [example, ...questions] = pictureMathItems(pictureMathTypes.pyramid, 2, createRng(19), 'moyen',
      { pyramidLevels, pyramidVariant })
    assert(example.hideItemNumber && example.noPoints && example.pictureMath.example)
    assert.equal(example.pictureMath.rows.length, 3)
    assert.equal(questions.length, 2)
    for (const { pictureMath } of questions) {
      assert.equal(pictureMath.rows.length, pyramidLevels)
      assert.equal(pictureMath.example, false)
      const shownBase = pictureMath.given.filter(i => i < pyramidLevels)
      assert.equal(shownBase.length, pyramidLevels - (pyramidVariant === 'base' ? 0 : 1))
    }
  }
})

test('Black Jack alterne les contours, les variantes de cartes et le total choisi', () => {
  assert.equal(exerciseTypeById[pictureMathTypes.thirty].label, 'Black Jack')
  assert(!typesForTopic('addition').some(({ id }) => id === pictureMathTypes.maze))
  for (const blackjackCards of [2, 4]) {
    const items = pictureMathItems(pictureMathTypes.thirty, 10, createRng(41), 'moyen', { blackjackCards, blackjackTarget: 71 })
    assert.equal(new Set(items.map(item => item.pictureMath.outline)).size, 10)
    for (const { pictureMath, answer } of items) {
      assert.equal(pictureMath.values.length, blackjackCards)
      assert.equal(pictureMath.values.reduce((a, b) => a + b), 71)
      assert.equal(pictureMath.hidden, blackjackCards - 1)
      assert.equal(Number(answer), pictureMath.values[pictureMath.hidden])
    }
  }
})

test('l’écureuil relie les coins opposés avec les dimensions choisies', () => {
  const { mentalPracticeItems, mentalTypes } = load(root + '/src/math/mental-practice.ts')
  const starts = new Set()
  for (const seed of [34, 1214, 7429, 248125, 934556, 40000, 220000]) {
    const items = mentalPracticeItems({ exerciseType: mentalTypes.squirrel, count: 4, numberMax: 1500,
      squirrelColumns: 7, squirrelRows: 8 }, 'avance', createRng(seed))
    assert.equal(items.length, 1)
    const { width, cells, path } = items[0].mentalPractice.trail
    assert.equal(width, 7)
    assert.equal(cells.length, 56)
    starts.add(path[0])
    assert(path[0] === 0 ? path.at(-1) === 55 : path[0] === 49 && path.at(-1) === 6)
    assert(path.slice(1).every((index, i) => Math.abs(index - path[i]) === 1 || Math.abs(index - path[i]) === width))
    assert(path.slice(2).every((index, i) => Number(cells[index]) === Number(cells[path[i]]) + Number(cells[path[i+1]])))
  }
  assert.equal(starts.size, 2)
})

test('les thèmes et les activités sont placés dans les rubriques demandées', () => {
  assert(exerciseTypeById[COMPARISON_THEORY])
  assert(exerciseTypeById['math-theorie-grandeurs-mesures'])
  const algebra = topics.filter(({ domain }) => domain === 'algèbre')
  const geometry = topics.filter(({ domain }) => domain === 'géométrie')
  const naturalNumbersIndex = algebra.findIndex(({ id }) => id === 'nombres')
  assert.deepEqual(algebra.slice(naturalNumbersIndex, naturalNumbersIndex + 4).map(({ id }) => id),
    ['nombres', 'comparaison', 'suites-nombres', 'addition'])
  assert.equal(exerciseTypeById['nombres-comparer'].topic, 'comparaison')
  for (const id of ['nombres-suite', 'nombres-droite-graduee', 'nombres-encadrer-10', 'nombres-encadrer-100', 'nombres-intercaler', 'nombres-ranger']) {
    assert.equal(exerciseTypeById[id].topic, 'suites-nombres')
  }
  assert.equal(geometry[geometry.findIndex(({ id }) => id === 'figures') + 1].id, 'grandeurs-mesures')
  for (const type of [measurementTypes.paper, measurementTypes.paint]) {
    assert.equal(exerciseTypeById[type].topic, 'aires')
    assert(typesForTopic('aires').some(({ id }) => id === type))
    assert(!typesForTopic('comparaison').some(({ id }) => id === type))
  }
})

test('les exercices de comparaison restent accessibles après le retrait de Ranger les nombres', () => {
  const visible = new Set(typesForTopic('comparaison').map(({ id }) => id))
  assert(!visible.has(comparisonTypes.symbol))
  assert(!visible.has(COMPARISON_WORKSHOP))
  for (const variant of Object.keys(COMPARISON_WORKSHOP_EXERCISES)) {
    const id = comparisonWorkshopExercise(variant)
    assert.equal(visible.has(id), !['ranger', 'encadrer-100'].includes(variant), variant)
    assert(exerciseTypeById[id], id)
  }
  assert.deepEqual(Object.keys(NUMERACY_VARIANTS[COMPARISON_BOUNDS]), ['encadrer-10', 'encadrer-100'])
  for (const step of [10, 100]) {
    const { items } = numeracyItems(COMPARISON_BOUNDS, 4, createRng(42), 'encadrer-' + step)
    assert.equal(items.length, 4)
    assert(items.every(({ numberWorkshop }) => numberWorkshop.kind === 'bounds' && numberWorkshop.step === step))
  }
  assert.equal(exerciseTypeById[comparisonTypes.parcels].maxCount, 18)
})

test('les faisceaux partagent leurs couleurs et relient toutes les paires correspondant aux écarts', () => {
  const colors = { Vert: '#15916a', Rouge: '#dd4153', Bleu: '#1879be', Orange: '#d79408', Violet: '#8a57b4' }
  const result = numeracyItems(comparisonWorkshopExercise('faisceaux'), 12, createRng(63))
  assert.match(result.instruction, /Un nombre peut avoir plusieurs traits\./)
  const legend = [...result.instruction.matchAll(/(\w+) pour (\d+) d’écart\./g)]
  assert.deepEqual(legend.map(match => Number(match[2])), [100, 10, 1])
  const byGap = new Map(legend.map(([, name, gap]) => [Number(gap), colors[name]]))
  assert.equal(new Set(byGap.values()).size, 3)
  assert.equal(result.items.length, 4)
  for (const { numberWorkshop: disc, hideItemNumber, answer } of result.items) {
    assert(hideItemNumber && disc.circle)
    assert.equal(disc.prompt, undefined)
    assert.deepEqual(disc.beamPalette, [...byGap.values()])
    const numbers = disc.options.map(({ text }) => Number(text))
    assert.equal(numbers.length, 12)
    assert.equal(new Set(numbers).size, 12)
    const expected = []
    for (let from = 0; from < numbers.length; from++) {
      for (let to = from + 1; to < numbers.length; to++) {
        const color = byGap.get(Math.abs(numbers[from] - numbers[to]))
        if (color) expected.push({ from, to, color })
      }
    }
    assert(expected.length >= 12)
    assert.deepEqual(beamConnections(disc), expected)
    assert.equal(answer, expected.map(({ from, to }) => numbers[from] + ' – ' + numbers[to]).join(' · '))
  }
})

test('la comparaison en images propose quinze portraits distincts par variante', () => {
  for (const type of [comparisonTypes.girls, comparisonTypes.boys]) {
    const items = read(type, 63, undefined, 15)
    assert.equal(items.length, 15)
    assert.equal(new Set(items.map(item => item.comparison.portrait)).size, 15)
  }
})

test('les 25 grilles ont des listes de mots distinctes et des croisements de lettres cohérents', () => {
  const inventories = new Set()
  for (let i = 0; i < FRENCH_COUNTING_CASES; i++) {
    const { words, bank } = frenchCountingCase(i)
    assert.equal(words.length, 8, String(i + 1))
    assert.equal(bank.length, 12)
    assert.equal(new Set(bank).size, bank.length)
    assert(words.every(({ number }) => bank.includes(number)))
    inventories.add(words.map(({ number }) => number).sort((a, b) => a - b).join(','))
    const cells = new Map()
    for (const { word, x, y, dx, dy } of words) {
      let crossings = 0
      for (const [index, letter] of Array.from(word).entries()) {
        const id = `${x + index * dx},${y + index * dy}`
        if (cells.has(id)) {
          assert.equal(cells.get(id), letter)
          crossings++
        }
        cells.set(id, letter)
      }
      assert(crossings || cells.size === word.length)
    }
  }
  assert.equal(inventories.size, 25)
  assert.equal(read(countingTypes.french, 13, 24)[0].counting.caseIndex, 24)
  assert.equal(read(countingTypes.french, 13, undefined, 25).length, 1)
  assert.deepEqual(mathTopicVariants(countingTypes.french), [{}])
})

test('les exercices déplacés sont accessibles dans leur nouveau thème', () => {
  const natural = typesForTopic('nombres').map(({ id }) => id)
  assert.equal(natural[natural.indexOf('nombres-denombrer-collections') - 1], countingTypes.french)
  const position = natural.indexOf('nombres-position')
  assert.equal(natural[position - 1], countingTypes.matching)
  assert.equal(natural[position + 1], countingTypes.write)
  assert(!natural.includes(countingTypes.tiles))
  assert.equal(exerciseTypeById[countingTypes.tiles].label, 'Les carrelages')
  assert(natural.includes('math-glossaire-nombres'))
  assert(!topics.some(({ id }) => id === 'compter' || id === 'denombrement'))
  const previous = { domain: 'algèbre', topic: 'compter', exerciseType: countingTypes.bubbles, extraBlocks: [
    { topic: 'denombrement', exerciseType: countingTypes.choice },
  ] }
  assert.deepEqual(pageBlocks(previous).map(({ topic }) => topic), ['suites-nombres', 'nombres'])
  assert.deepEqual(Object.keys(NUMERACY_VARIANTS[NUMBER_LINE]), ['fleches', 'bulles', 'ecart', 'intervalles', 'traits'])
  for (const [variant, form] of [['bulles', 'bubbles'], ['ecart', 'interval']]) {
    const { items } = numeracyItems(NUMBER_LINE, 4, createRng(87), variant, undefined, undefined, undefined, undefined,
      'facile', { min: 10, max: 100, decimals: false })
    assert(items.every(({ counting }) => counting.form === form && counting.start >= 10 && counting.start + (counting.graduations - 1) * counting.step <= 100))
  }
})

test('les variantes de la droite graduée décimale exposent leurs valeurs au panneau de question', () => {
  assert(hasEditableTextExercise(DECIMAL_NUMBER_LINE))
  const variants = Object.keys(NUMERACY_VARIANTS[DECIMAL_NUMBER_LINE])
  for (const variant of variants) {
    const { items: [item] } = numeracyItems(DECIMAL_NUMBER_LINE, 1, createRng(87), variant)
    const editor = textExerciseEditor(item, DECIMAL_NUMBER_LINE)
    assert.deepEqual(editor.controls.slice(0, 3).map(({ label }) => label), ['Min de la droite', 'Max de la droite', 'Pas de graduation'])
    assert(editor.controls.length > 3, variant)
    assert.deepEqual(editor.change(0, editor.controls[0].value).answer, item.answer)
  }
  const { items: [item] } = numeracyItems(DECIMAL_NUMBER_LINE, 1, createRng(87), 'fleches')
  const edited = textExerciseEditor(item, DECIMAL_NUMBER_LINE).change(4, 3, [-1, 4, 0.5, 1.5, 3])
  assert.equal(edited.answer, '1,5 · 3')
  assert.deepEqual(edited.numberWorkshop.marks, [1_500_000, 3_000_000])
})

test('les graduations à compléter varient pour les bulles et le calcul de l’écart', () => {
  for (const type of [countingTypes.bubbles, countingTypes.interval]) {
    const patterns = new Set()
    for (let seed = 1; seed <= 20; seed++) {
      const items = countingItems(type, 4, createRng(seed), undefined, undefined, undefined, undefined, true)
      for (const { counting: line, answer } of items) {
        assert(line.blanks.every(index => !line.known.includes(index) && index >= 0 && index < line.graduations))
        assert(line.known.length >= 2)
        assert.equal(answer, countingLineAnswer(line))
      }
      patterns.add(items[0].counting.blanks.join())
    }
    assert(patterns.size > 10)
  }
})

test('le nombre de paires et le nombre de choix sont réglables indépendamment', () => {
  const [short] = read(countingTypes.matching, 31, undefined, 3)
  const [long] = read(countingTypes.matching, 32, undefined, 12)
  const resized = resizeCountingPairs(short, long).counting
  assert.equal(resized.left.length, 12)
  assert.deepEqual(resized.left.slice(0, 3), short.counting.left)
  assert.deepEqual(new Set(resized.left.map(({ value }) => value)), new Set(resized.right.map(({ value }) => value)))
  for (const count of [3, 4, 5]) {
    const items = countingItems(countingTypes.write, 10, createRng(15), undefined, undefined, 'entourer', count)
    assert(items.every(({ counting }) => new Set(counting.candidates).size === count && counting.candidates.includes(counting.value)))
  }
})

test('les solutions restent cohérentes quand le tirage change', () => {
  for (const seed of [34, 1214, 7429, 248125, 934556]) {
    const sample = (type) => read(type, seed)
    for (const { left, right, answer, cscTask } of sample(comparisonTypes.symbol)) {
      assert.equal(answer, compareSign(Number(left), Number(right)))
      assert.equal(cscTask.kind, 'compare-line')
    }
    for (const [type, compare] of [[comparisonTypes.girls, Math.max], [comparisonTypes.boys, Math.min], [comparisonTypes.parcels, Math.max]]) {
      for (const { comparison, answer } of sample(type)) {
        assert.equal(Number(answer), compare(comparison.left, comparison.right))
        assert.equal(Number(answer), comparison[comparison.selected])
      }
    }
    for (const { comparison: { slots, digits, solution } } of sample(comparisonTypes.digits)) {
      assert.deepEqual(solution.flatMap((number, i) => number.filter((_, j) => !slots[i][j])).sort(), [...digits].sort())
      const values = solution.map((number) => Number(number.join('')))
      assert(values.every((value, i) => i === 0 || value > values[i - 1]))
    }
    for (const { pictureMath: { route, cells, target } } of sample(pictureMathTypes.maze)) {
      assert.equal(new Set(route).size, route.length)
      assert.equal(route.reduce((sum, i) => sum + Number(cells[i].text), 0), target)
    }
    const [birds] = sample(pictureMathTypes.birds).map((item) => item.pictureMath)
    assert.deepEqual(birds.birds.flatMap(({ bags }) => bags).sort(), [...birds.bags].sort())
    assert(birds.birds.every(({ bags, given, total }) => [...bags, ...given].reduce((sum, n) => sum + n, 0) === total))
    const [pirates] = sample(pictureMathTypes.pirates).map((item) => item.pictureMath)
    assert.equal(pirates.scrolls.filter(({ valid }) => valid).length, 2)
    for (const { calculations, valid } of pirates.scrolls) {
      assert.equal(calculations.every(({ result }) => pirates.code.includes(result)), valid)
    }
  }
})


test('chaque activité illustrée propose au moins 25 tirages différents', () => {
  const modules = [comparisonTypes, countingTypes, measurementTypes, pictureMathTypes]
  for (const type of modules.flatMap(Object.values)) {
    for (const count of new Set([1, exerciseTypeById[type].preferredCount])) {
      const distinct = new Set()
      for (let i = 0; i < 220 && distinct.size < 25; i++) {
        distinct.add(JSON.stringify(read(type, 92813 + 104729 * i, undefined, count)))
      }
      assert.equal(distinct.size, 25, `${type} × ${count}`)
    }
  }
})

test('les variantes des points à relier et des formes vertes changent aussi le problème posé', () => {
  const sequences = new Set()
  for (let i = 0; i < DOT_COUNTING_CASES; i++) {
    const { points, start } = countingDotPattern(i % 3, i)
    assert.equal(new Set(points.map((point) => point.join(','))).size, points.length)
    assert(start >= 1 && start + points.length - 1 <= 100)
    sequences.add(JSON.stringify([start, points]))
  }
  assert.equal(sequences.size, DOT_COUNTING_CASES)
  const results = new Set()
  const pairs = new Set()
  for (let i = 0; i < 175; i++) {
    const { answer, measurement } = read(measurementTypes.paper, 92813 + 104729 * i)[0]
    const [left, right] = measurement.pair
    assert.notEqual(left, right)
    const area = Math.sign(paperFigureArea(left) - paperFigureArea(right))
    assert.match(answer, area === 0 ? /autant/ : area > 0 ? /forme A/ : /forme B/)
    results.add(area)
    pairs.add(measurement.pair.join(','))
  }
  assert.equal(results.size, 3)
  assert(pairs.size >= 25)
})

test('modifier les données des exercices illustrés recalcule leur corrigé', () => {
  const { workshopValueEditor } = load(root + '/src/math/libre-workshop-values.ts')
  const mazeType = pictureMathTypes.maze
  const maze = read(mazeType, 63, undefined, 1)[0]
  const model = workshopValueEditor(maze, mazeType)
  // Toutes les routes commencent par la première case. La changer déplace le total sans créer de deuxième chemin.
  const edited = model.change(0, model.controls[0].value + 1)
  assert.equal(edited.pictureMath.target, maze.pictureMath.target + 1)
  assert.equal(edited.answer, String(edited.pictureMath.target))

  const pyramidType = pictureMathTypes.bricks
  const pyramid = read(pyramidType, 63, undefined, 1)[0]
  const pyramidModel = workshopValueEditor(pyramid, pyramidType)
  const changedPyramid = pyramidModel.change(0, pyramidModel.controls[0].value + 1)
  assert.equal(changedPyramid.pictureMath.rows.at(-1)[0], pyramid.pictureMath.rows.at(-1)[0] + 1)

  const beachType = measurementTypes.beach
  const beach = read(beachType, 63, undefined, 1)[0]
  const beachModel = workshopValueEditor(beach, beachType)
  const distances = beachModel.controls.flatMap(({ label }, index) => label === 'Distance au rivage (%)' ? [index] : [])
  assert.equal(distances.length, beach.measurement.swimmerCount)
  const closer = beachModel.change(distances[0], 8)
  const ranked = beachSwimmers(closer.measurement).sort((a, b) => a.distance - b.distance).map(person => person.label)
  assert.equal(ranked[0], 'A')
  assert.equal(closer.answer, ranked.join(' < '))
  const reverse = workshopValueEditor(closer, beachType).change(0, 1)
  assert.equal(reverse.answer, ranked.toReversed().join(' > '))
  assert.equal(typeof beachModel.change(distances[0], beachModel.controls[distances[1]].value), 'string')
})
