import assert from 'node:assert/strict'
import test from 'node:test'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

const server = await createServer({
  cacheDir: '/tmp/clairfle-math-worksheet-banks',
  server: { watch: null, middlewareMode: true, hmr: false, ws: false },
  appType: 'custom',
})

try {
  const { buildPage } = await server.ssrLoadModule('/src/math/generate.ts')
  const { defaultPage, exerciseTypeById, typesForTopic, topicsForDomain } = await server.ssrLoadModule('/src/math/catalog.ts')
  const { NUMERACY_VARIANTS } = await server.ssrLoadModule('/src/math/numeracy-workshop.ts')
  const { evalPrioriteExpression } = await server.ssrLoadModule('/src/tpm/priorite.ts')
  const { ReadingChartView } = await server.ssrLoadModule('/src/components/item-view/reading-chart.tsx')
  const { AlgebraEvaluationTable } = await server.ssrLoadModule('/src/components/item-view/algebra.tsx')
  const { EquationBlock } = await server.ssrLoadModule('/src/components/item-view/problems.tsx')
  const { hasRenewedNumbers, renewedWorksheetSeed } = await server.ssrLoadModule('/src/math/worksheet-renewal.ts')
  const { linearEquationTemplates } = await server.ssrLoadModule('/src/math/linear-equation-bank.ts')

  function draw(id, numeracyVariant, seed, count = 3) {
    const { topic } = exerciseTypeById[id]
    const config = { ...defaultPage('algèbre'), topic, exerciseType: id, count, columns: 1, numeracyVariant }
    return buildPage(config, seed).blocks.flatMap(block => block.items)
  }

  await test('the catalogue separates root exercises and groups system methods as variants', () => {
    assert(topicsForDomain('algèbre').some(topic => topic.id === 'racines'))
    assert(typesForTopic('racines').some(({ id }) => id === 'puissances-racine'))
    assert(!typesForTopic('puissances').some(({ id }) => ['puissances-racine', 'puissances-encadrer-racine'].includes(id)))
    assert(!typesForTopic('equations').some(({ id }) => id === 'equations-systeme-add'))
    assert.deepEqual(Object.keys(NUMERACY_VARIANTS['equations-systeme']), ['substitution', 'combinaison', 'choix'])
  })

  await test('equation banks vary algebraic structure independently of the numbers', () => {
    const equations = typesForTopic('equations').map(({ id }) => id)
    assert(!equations.includes('math-theorie-equations-addition-membres'))
    assert(!equations.includes('equations-graphiques'))
    assert(exerciseTypeById['equations-graphiques'])
    const simple = ['classique', 'variees'].flatMap(variant => linearEquationTemplates('equations-simple', variant))
    assert(new Set(simple.map(template => template.join('='))).size >= 100)
    for (const [type, variants] of [
      ['equations-deux-cotes', ['classique', 'parentheses', 'revisions']],
      ['equations-fractions', ['classique', 'denoms', 'revisions']],
      ['equations-systeme', ['substitution', 'combinaison', 'choix']],
    ]) for (const variant of variants) {
      const drawn = new Set()
      for (let seed = 1; seed <= 30; seed++) {
        const items = draw(type, variant, seed * 7919, 12)
        assert.equal(items.length, 12)
        for (const { prompt, answer } of items) {
          assert(answer, `${type}: ${variant}`)
          assert(!/NaN|Infinity/.test(prompt))
          drawn.add(prompt.replace(/[−-]?\d+(?:,\d+)?/g, '#'))
        }
      }
      assert(drawn.size >= 100, `${type}: ${variant} (${drawn.size})`)
    }
  })

  await test('worksheet variants generate corrected, reproducible items and renew the numerical draw', () => {
    const topics = ['racines', 'priorites-operatoires', 'expressions', 'equations', 'proportionnalite', 'fonctions', 'lecture-graphiques']
    const families = /^(racines-|puissances-racine|puissances-encadrer-racine|puissances-priorite|priorites-|expressions-|equations-|proportion-|fonctions-|graphiques-)/
    let tested = 0
    for (const topic of topics) for (const type of typesForTopic(topic).filter(({ id }) => families.test(id))) {
      const variants = Object.keys(NUMERACY_VARIANTS[type.id] ?? {})
      for (const variant of variants.length ? variants : [undefined]) {
        tested++
        const count = Math.min(type.maxCount ?? 3, 3)
        const samples = [10516, 27129, 303671].map(seed => draw(type.id, variant, seed, count))
        for (const items of samples) {
          assert(items.length > 0, type.id)
          for (const item of items) {
            assert(item.answer?.trim(), `${type.id}: ${variant}`)
            assert(!/NaN|Infinity|undefined/.test(JSON.stringify(item)), `${type.id}: ${variant}`)
          }
        }
        assert.deepEqual(draw(type.id, variant, 10516, count), samples[0], type.id)
        assert(new Set(samples.map(items => JSON.stringify(items))).size > 1, `${type.id}: ${variant}`)
      }
    }
    assert(tested >= 70)
  })

  await test('priority corrections evaluate to the requested targets across refreshed draws', () => {
    // Les cibles peuvent être des fractions signées, y compris après une division.
    function checkCalculation(expression, target) {
      const number = /^([−-]?\d+(?:,\d+)?)(?:\/(\d+))?$/.exec(target.trim())
      assert(number, target)
      const expected = Number(number[1].replace('−', '-').replace(',', '.')) / Number(number[2] ?? 1)
      const normalized = expression.replace(/\[|\{/g, '(').replace(/\]|\}/g, ')')
        .replace(/\)([²³])/g, (_, power) => power === '²' ? ')**2' : ')**3')
      const actual = evalPrioriteExpression(normalized)
      assert(Number.isFinite(expected), target)
      assert(Math.abs(actual - expected) < 1e-8, `${expression} → ${target} (valeur calculée : ${actual})`)
    }

    for (let seed = 100; seed < 145; seed++) {
      for (const variant of ['parentheses', 'crochets', 'accolades']) {
        for (const { prompt, answer } of draw('puissances-priorite', variant, seed, 8)) {
          checkCalculation(prompt.replace(/\s*=\s*$/, ''), answer)
        }
        for (const { prompt, answer } of draw('priorites-placer-parentheses', variant, seed, 8)) {
          const [expression, target] = answer.split(' = ')
          assert.equal(target, prompt.split(' = ')[1], prompt)
          checkCalculation(expression, target)
        }
      }
      for (const type of ['priorites-placer-signes', 'priorites-egalite', 'priorites-nombre-cible']) {
        for (const { prompt, answer } of draw(type, undefined, seed, 8)) {
          const [expression, target = prompt.split('=').at(-1)] = answer.split('=')
          checkCalculation(expression, target)
        }
      }
    }
  })

  await test('renewal rejects an identical numerical draw even if the prompt is rephrased', () => {
    const previousItem = { layout: 'text', prompt: 'Prix pour 3 unités : 15 CHF.', answer: '5 CHF' }
    assert(!hasRenewedNumbers({ items: [previousItem] }, { items: [{ ...previousItem, prompt: '15 CHF pour 3 unités.' }] }))
    for (const [exerciseType, numeracyVariant] of [
      ['puissances-racine', 'indices'], ['puissances-priorite', 'decimaux'], ['expressions-equivalentes', 'corriger'],
      ['equations-graphiques', 'intersections'], ['proportion-tableaux', 'completer'], ['fonctions-tracer-droite', 'parabole'],
      ['graphiques-deplacements', 'associer'],
    ]) {
      const { topic } = exerciseTypeById[exerciseType]
      const config = { ...defaultPage('algèbre'), topic, exerciseType, count: 1, columns: 1, numeracyVariant }
      let previous = buildPage(config, 200).blocks[0]
      for (let i = 0; i < 12; i++) {
        const contentSeed = renewedWorksheetSeed(config, 200, 200, i, previous)
        assert.notEqual(contentSeed, undefined, exerciseType)
        const next = buildPage({ ...config, contentSeed }, 200).blocks[0]
        assert(hasRenewedNumbers(previous, next), exerciseType)
        previous = next
      }
    }
  })

  await test('compound fractions stack vertically and construction charts show lines only in the correction', () => {
    const table = draw('expressions-tableaux', undefined, 555, 5).find(item => item.algebraEvaluationTable.expression.includes('/'))
    assert(table)
    const tableHtml = renderToStaticMarkup(React.createElement(AlgebraEvaluationTable, { table: table.algebraEvaluationTable, show: true }))
    assert.match(tableHtml, /fraction-stack.*fraction-bar/)
    const equation = draw('equations-fractions', 'denoms', 275, 8).find(item => item.prompt.includes(')/('))
    assert(equation)
    const equationHtml = renderToStaticMarkup(React.createElement(EquationBlock, { item: equation, mode: 'answers' }))
    assert.match(equationHtml, /fraction-stack.*fraction-bar/)

    for (const [id, variant] of [['graphiques-tracer-situation', 'robinets'], ['equations-graphiques', 'tracer'], ['fonctions-graphe-tableau', 'situation']]) {
      const { readingChart: chart } = draw(id, variant, 13571, 1)[0]
      assert(chart.construction)
      const render = show => renderToStaticMarkup(React.createElement(ReadingChartView, { chart, show }))
      assert.doesNotMatch(render(false), /<polyline/)
      assert.match(render(true), /<polyline/)
    }
  })
} finally {
  await server.close()
}
