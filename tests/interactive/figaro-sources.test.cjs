const { test } = require('node:test')
const assert = require('node:assert/strict')
const { root, load } = require('../../scripts/gattegno-loader.cjs')
const figaro = path => load(root + '/src/interactive/figaro/' + path)
const { labels, inventory } = figaro('policy')
const { items } = require('../../src/interactive/pools/catalog.generated.json')
const access = { account: 'admin', domains: [...Object.keys(labels), 'logistique-cfc', 'français'] }
const full = { ...access, account: 'full' }
const numbers = { domain: 'algèbre', topic: 'comparaison', exerciseType: 'nombres-comparer' }
const plus = { domain: 'algèbre', topic: 'addition', exerciseType: 'addition-ligne' }
function sheet(pages, options = {}) {
  return { id: 'test', name: 'Comparaison', updatedAt: 'v1', domains: [...new Set(pages.map(page => page.domain))],
    recipe: { version: 1, seed: 13, pages, libreSnapshot: null, evalMode: false, ...options } }
}

test('Inventaire de la banque directe, après droits et avant validation des formats', () => {
  const all = inventory(access, items)
  assert.equal(all.length, 86)
  assert.equal(all.filter(i => i.guided).length, 2)
  assert.equal(inventory(full, items).length, 82)
  assert.equal(inventory({ ...access, account: null }, items).length, 0)
  assert.equal(inventory({ account: 'partial', domains: ['géométrie'] }, items).length, 18)
  assert.equal(inventory({ ...access, domains: ['logistique-cfc', 'tpf', 'logisitique-eva'] }, items).length, 0)
})

test('Droits des fiches, blocs secondaires, instantanés, contenus hors périmètre et tentatives de renommage', () => {
  const { accessibleWorksheet: check } = figaro('worksheet-access')
  assert.ok(check(access, sheet([numbers, plus])))
  assert.ok(check(full, sheet([numbers])))
  const french = { ...numbers, domain: 'français' }
  assert.ok(check(access, sheet([numbers, french])))
  assert.equal(check(access, sheet([french])), false)
  assert.equal(check({ ...access, domains: ['algèbre'] }, sheet([numbers, french])), false)
  for (const source of [sheet([numbers, plus]), sheet([numbers], { libreSnapshot: [plus] }),
    sheet([{ ...numbers, extraBlocks: [plus] }]), sheet([{ ...plus, topic: 'comparaison' }]),
    sheet([{ ...numbers, domain: 'logistique-eva' }]), sheet([{ ...numbers, domain: 'logistique-pq' }]),
    sheet([{ ...numbers, extraBlocks: [{ ...numbers, domain: 'logistique-cfc' }] }]),
    { ...sheet([numbers]), domains: ['algèbre', 'logistique-pq'] }]) {
    assert.equal(check(full, source), false)
  }
  assert.equal(check(access, sheet([{ ...numbers, domain: 'logistique-pq' }])), false)
  assert.equal(check(access, sheet([{ ...numbers, domain: 'géométrie' }])), false)
  assert.equal(check(access, sheet([{ ...numbers, domain: 'logistique-cfc' }])), false)
})

test('Douze comparaisons sur plusieurs pages, une saisie libre et le même tirage que la fiche', () => {
  const { copyWorksheet } = figaro('worksheet')
  const { buildWorksheets, buildPage } = load(root + '/src/math/generate')
  const { defaultPage } = load(root + '/src/math/catalog')
  const first = { ...defaultPage('algèbre'), ...numbers, count: 6 }
  const rows = buildPage(first, 13, 1, 13).blocks[0].items
  const edited = structuredClone(rows)
  edited[0] = { layout: 'compare', left: '1/3', right: '0,3', answer: '>' }
  const worksheet = sheet([{ ...first, libreItems: edited }, { ...first }])
  const input = structuredClone(worksheet)
  const copy = copyWorksheet(access, worksheet)
  assert.deepEqual(input, worksheet)
  assert.deepEqual(copy, copyWorksheet(access, worksheet))
  assert.equal(copy.questions.length, 12, JSON.stringify(copy.source.issues))
  const print = buildWorksheets(worksheet.recipe.pages, 13).flatMap(p => p.blocks.flatMap(b => b.items))
  assert.equal(print.length, 12)
  assert.equal(new Set(copy.questions.map(q => q.origin.id)).size, 12)
  copy.questions.forEach((q, i) => {
    assert.equal(q.prompt, 'Compare : ' + print[i].left + ' □ ' + print[i].right)
    assert.equal(q.choices[q.correct], print[i].answer)
    assert.equal(q.origin.source.page, Math.floor(i / 6))
  })
  const rerolled = copyWorksheet(access, worksheet, 14)
  assert.deepEqual(copy.questions.slice(0, 6).map(q => q.prompt), rerolled.questions.slice(0, 6).map(q => q.prompt))
  assert.notDeepEqual(copy.questions.slice(6).map(q => q.prompt), rerolled.questions.slice(6).map(q => q.prompt))
  const mixed = copyWorksheet(access, sheet([{ ...first, domain: 'français' }, first]))
  assert.deepEqual(mixed.questions, copy.questions.slice(6))
  assert.match(mixed.source.issues[0].reason, /périmètre/)
  assert.throws(() => copyWorksheet(full, sheet([plus])))
})

test('Chaque sous-thème FLE, chaque module de vérification EVA et chaque rubrique de mathématiques fournit un tirage vérifié', async () => {
  const { branches, prepareSelection, selectedUnits } = figaro('programmes')
  const decisions = new Set()
  for (const [domain, count] of Object.entries({ 'fle-a1':85, 'fle-a2':55, 'fle-b1':15, 'algèbre':30,
    'géométrie':18, 'logistique-eva':143, 'logistique-pq':13 })) {
    const topics = branches(access, domain)
    assert.equal(topics.flatMap(t => t.units).length, count, domain)
    for (const branch of topics) {
      for (const unit of branch.units) {
        const selection = { domain, topic:branch.topic, ids:[unit.id], seed:19 }
        const series = await prepareSelection(access,domain === 'logistique-eva'
          ? { ...selection, evaKinds:['verification','maths','situation'] } : selection)
        if (domain === 'logistique-eva') {
          assert.equal(series.tasks.length, 2, unit.id)
          for (const task of series.tasks) assert.ok(task.prompt && task.model, unit.id)
        }
        if (domain.startsWith('fle-')) {
          assert.ok(series.tasks.some(t => t.skill === 'PE' && t.prompt && t.model), unit.id)
          assert.ok(series.tasks.some(t => t.skill === 'PO' && t.prompt && t.model), unit.id)
          const listening = await prepareSelection(access, { ...selection, listening: true })
          assert.ok(listening.questions.length, domain + ' ' + unit.id)
          const first = listening.questions[0]
          assert.ok(first.audio && first.group)
          assert.ok(require('node:fs').existsSync(root + '/public' + first.audio), first.audio)
          for (const q of listening.questions) {
            assert.equal(q.unit, unit.name)
            assert.equal(q.audio, first.audio)
            assert.equal(q.group, first.group)
            assert.equal(q.maxListens, 2)
          }
        }
        if (domain === 'logistique-pq') {
          assert.equal(series.questions.length,0)
          const training = await prepareSelection(access, { ...selection, decisions: true })
          assert.deepEqual(training.tasks, series.tasks)
          assert.ok(training.chapter.context)
          assert.equal(training.questions.length, 3)
          const { invalidQuestion } = figaro('catalog')
          for (const q of training.questions) {
            assert.equal(q.group, unit.id)
            assert.equal(q.origin.source.exerciseType, unit.id)
            assert.equal(invalidQuestion(q, []), '', q.prompt)
            decisions.add(q.prompt)
          }
          await assert.rejects(prepareSelection(full, { ...selection, decisions: true }))
          assert.ok(series.tasks[0].criteria.length && series.tasks[0].context && series.tasks[0].model)
          assert.ok(series.tasks[0].actions.length)
          for (const action of series.tasks[0].actions) {
            assert.ok(action.text && action.image.alt)
            assert.ok(require('node:fs').existsSync(root + '/public' + action.image.src), action.image.src)
          }
          const { copyWorksheet } = figaro('worksheet')
          const { defaultPage } = load(root + '/src/math/catalog')
          const saved = sheet([{ ...defaultPage(domain), topic:branch.topic, exerciseType:unit.id }])
          assert.deepEqual(copyWorksheet(access, saved).tasks, series.tasks)
          assert.throws(() => selectedUnits(full, selection))
        } else {
          assert.ok(series.questions.length > 0, domain + ' ' + unit.id)
          for (const q of series.questions) assert.ok(q.choices[q.correct] && q.unit === unit.name)
        }
      }
    }
  }
  assert.equal(decisions.size, 39)
  assert.equal(branches(full, 'algèbre').some(b => b.topic === 'addition'), false)
  assert.deepEqual(branches(full, 'logistique-eva'), [])
  const both = { domain:'logistique-eva', topic:'log-afp-theme-300', seed:19,
    ids:['log-afp-307-verification','log-afp-308-verification'] }
  const pair = await prepareSelection(access,both)
  assert.equal(pair.questions.length,12)
  const one = await prepareSelection(access,{ ...both, ids:both.ids.slice(1) })
  assert.deepEqual(one.questions,pair.questions.slice(6))
  assert.throws(() => selectedUnits(access,{ ...both,ids:['log-cfc-307-verification'] }))
  assert.throws(() => selectedUnits(access,{ ...both,ids:[both.ids[0],both.ids[0]] }))
})


test('Les quatre compétences TCF gardent leurs supports et leurs réponses sous contrôle enseignant', async () => {
  const { branches, prepareSelection } = figaro('programmes')
  for (const domain of ['tcf-csc','tcf-cfr','tcf-b1']) {
    const topics = branches(access,domain)
    assert.equal(topics.length,4)
    for (const { topic, units } of topics) {
      let count = 0
      for (const unit of units) {
        const series = await prepareSelection(access,{ domain, topic, ids:[unit.id], seed:19 })
        const key = domain + ' ' + unit.id + ' ' + JSON.stringify(series.issues)
        assert.ok(series.tasks.length || series.questions.length,key)
        if (domain === 'tcf-cfr' && unit.id === 'tcf-pe-ex-2' && series.issues.length) {
          assert.match(series.tasks[0].unit,/Entraînement complémentaire/)
          for (const seed of [0,1,2]) {
            const task = figaro('tcf-tasks').writingWithPictures(seed)
            assert.equal(task.context.match(/_____/g).length,5)
            assert.equal(task.images.length,5)
            task.images.forEach((url,i) => {
              assert.ok(require('node:fs').existsSync(root + '/public' + url))
              assert.ok(url.endsWith('/' + task.model.split('\n')[i].slice(4) + '.webp'))
            })
          }
        }
        count++
        for (const task of series.tasks) {
          assert.ok(task.model && task.prompt,key)
          if (topic === 'tcf-co') assert.ok(task.images.length && task.audio.length,key)
        }
        if (topic === 'tcf-co') for (const q of series.questions) {
          assert.ok(q.audio && q.group,key)
        }
      }
      assert.ok(count, domain + ' ' + topic)
    }
  }
})

test('Les deux épreuves TCM gardent leurs supports et les quatre figures de CSC 17', async () => {
  const { branches, prepareSelection } = figaro('programmes')
  for (const domain of ['tcm-csc','tcm-cfr']) {
    const topics = branches(access,domain)
    assert.equal(topics.flatMap(topic => topic.units).length,domain === 'tcm-csc' ? 13 : 9)
    for (const { topic, units } of topics) for (const { id } of units) {
      const series = await prepareSelection(access,{ domain, topic, ids:[id], seed:19 })
      assert.ok(series.questions.length,id)
      for (const q of series.questions) assert.ok(q.choices[q.correct],id)
      if (id === 'tcm-csc-ex17') {
        assert.equal(series.questions.length,4)
        assert.equal(new Set(series.questions.map(q => q.figure.type)).size,4)
        for (const q of series.questions) assert.equal(q.choices.length,4)
        assert.deepEqual(series.questions.map(q => q.choices[q.correct]).sort(),['carré','cercle','rectangle','triangle'])
      }
    }
  }
})
