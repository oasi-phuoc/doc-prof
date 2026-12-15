import assert from 'node:assert/strict'
import test from 'node:test'
import { createServer } from 'vite'

test('les séries de nombres croisés, les gabarits de puissances et les calculs de fractions passent par le catalogue', async () => {
  const vite = await createServer({ optimizeDeps: { noDiscovery: true }, server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' })
  try {
    const { numberCrosswordSeries, NUMBER_CROSSWORD_COLORS, NUMBER_CROSSWORDS, NUMBER_CROSSWORDS_TOPIC } = await vite.ssrLoadModule('/src/math/number-crosswords.ts')
    const { powerTemplateCounts, powerTemplateItems } = await vite.ssrLoadModule('/src/math/power-templates.ts')
    const { fractionPriorityItems, FRACTION_PRIORITIES } = await vite.ssrLoadModule('/src/math/fraction-priorities.ts')
    const { createRng } = await vite.ssrLoadModule('/src/math/rng.ts')
    const { topicsForDomain, typesForTopic } = await vite.ssrLoadModule('/src/math/catalog.ts')
    const topics = topicsForDomain('algèbre').map(topic => topic.id)
    assert.deepEqual(topics.slice(topics.indexOf(NUMBER_CROSSWORDS_TOPIC), topics.indexOf(NUMBER_CROSSWORDS_TOPIC) + 3),
      [NUMBER_CROSSWORDS_TOPIC, 'puissances', 'racines'])
    assert(topics.includes('priorites-operatoires'))
    assert(topicsForDomain('algèbre', 'puissances-priorite').some(topic => topic.id === 'priorites-operatoires'))
    assert(typesForTopic('racines').some(type => type.id === 'puissances-racine'))
    assert(!typesForTopic('puissances').some(type => type.id === 'puissances-racine'))
    assert(typesForTopic('fractions').some(type => type.id === FRACTION_PRIORITIES))

    const grids = new Set()
    for (let index = 1; index <= 50; index++) {
      const series = numberCrosswordSeries(index)
      assert.deepEqual(series, numberCrosswordSeries(index))
      assert.equal(series.grids.length, 2)
      for (const { cells, horizontal, vertical } of series.grids) {
        assert.equal(cells.length, 16)
        assert(cells.every(digit => digit === null || Number.isInteger(digit) && digit >= 0 && digit < 10))
        assert(horizontal.every(clue => /^[A-D][12]?$/.test(clue.label) && clue.text))
        assert(vertical.every(clue => /^[E-H][12]?$/.test(clue.label) && clue.text))
        grids.add(JSON.stringify(cells))
      }
    }
    assert.equal(grids.size, 100)

    for (const [type, count] of Object.entries(powerTemplateCounts)) {
      assert(count >= 100, type)
      assert.equal(typesForTopic('puissances').some(entry => entry.id === type), !['puissances-chaines', 'puissances-problemes'].includes(type))
      const drawn = new Set()
      for (let seed = 1; seed <= 280; seed++) {
        const items = powerTemplateItems(type, 12, createRng(seed * 1_000_003), 'avance')
        assert.equal(items.length, 12)
        assert.equal(new Set(items.map(item => item.worksheetPractice.powerQuestion.template)).size, 12)
        for (const item of items) {
          assert(item.answer && !/NaN|Infinity|undefined/.test(item.answer))
          drawn.add(item.worksheetPractice.powerQuestion.template)
        }
      }
      assert.equal(drawn.size, count, type)
    }

    const { gcd } = await vite.ssrLoadModule('/src/math/column-arith.ts')
    for (const templateSeed of [1, 2, 3, 4, 5]) {
      for (let seed = 0; seed < 60; seed++) {
        const items = fractionPriorityItems(10, createRng(seed * 761 + 616), 'avance', createRng(templateSeed * 7919 + seed))
        assert.equal(items.length, 10)
        for (const item of items) {
          const { answer, development, expression } = item.worksheetPractice.fractionPriority
          assert(development.length >= 1)
          assert.equal(development[development.length - 1], answer)
          const [n, d = 1] = answer.replace(/\s/g, '').split('/').map(Number)
          assert(Number.isSafeInteger(n) && Number.isSafeInteger(d) && d > 0 && gcd(Math.abs(n), d) === 1, `${expression} = ${answer}`)
        }
      }
    }

    const { buildPage, buildWorksheets } = await vite.ssrLoadModule('/src/math/generate.ts')
    const { renewedWorksheetSeed } = await vite.ssrLoadModule('/src/math/worksheet-renewal.ts')
    const field = { domain: 'algèbre', difficulty: 'moyen', count: 10, columns: 1 }
    const crosswordConfig = { ...field, topic: NUMBER_CROSSWORDS_TOPIC, exerciseType: NUMBER_CROSSWORDS }
    const pages = buildWorksheets([crosswordConfig, { ...field, topic: 'fractions', exerciseType: FRACTION_PRIORITIES }], 744)
    const [block] = pages[0].blocks
    assert.equal(block.items.length, 1)
    const [item] = block.items
    const crossword = item.worksheetPractice.numberCrossword
    assert.equal(crossword.grids.length, 1)
    assert(grids.has(JSON.stringify(crossword.grids[0].cells)))
    assert(NUMBER_CROSSWORD_COLORS.includes(crossword.color))
    assert(block.instruction.includes(crossword.color))
    const seed = renewedWorksheetSeed(crosswordConfig, 744, 744, 1, block)
    assert.notEqual(seed, undefined)
    const next = buildPage({ ...crosswordConfig, contentSeed: seed }, 744, 1, 744).blocks[0]
    assert.notDeepEqual(next.items[0].worksheetPractice.numberCrossword.grids, crossword.grids)
    assert.equal(pages.flatMap(page => page.items).filter(item => item.worksheetPractice?.fractionPriority).length, 10)
    assert(pages.some(page => page.items.filter(item => item.worksheetPractice?.fractionPriority).length > 1))
  } finally {
    await vite.close()
  }
})
