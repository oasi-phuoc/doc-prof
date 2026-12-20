const { test } = require('node:test')
const assert = require('node:assert/strict')
const { root, load } = require('./gattegno-loader.cjs')
const get = path => load(root + '/src/' + path)
const { defaultPage, topicsForDomain, firstTypeFor } = get('math/catalog')
const { pageBlocks } = get('math/page-model')
const { buildWorksheets } = get('math/generate')
const { prepareWorksheetPlan, buildTopicWorksheetPages } = get('components/generator/usePageNavigation')
const { worksheetChoices, selectWorksheet } = get('components/generator/worksheet-selection')
const { mathTopicOptions } = get('components/generator/math-topic-variants')
const { readingSeries } = get('components/generator/reading-series')
const { buildTpfFamilyTestPages } = get('tcf/generate')
const spacing = () => ({ questionGapPx: 27 })
const template = domain => prepareWorksheetPlan(domain, defaultPage(domain), spacing, null, 122)
const choices = plan => worksheetChoices(plan).flatMap(group => group.choices)
const only = (plan, keep) => selectWorksheet(plan, new Set(choices(plan).filter(item => !keep(item)).map(item => item.id)))

test('Les plans reprennent les réglages par défaut et toute la liste des activités du domaine', () => {
  for (const domain of ['algèbre', 'géométrie', 'gattegno', 'alicia', 'acm', 'calligraphie', 'jeux', 'logique',
    'logistique-afp', 'logistique-cfc', 'logistique-eva', 'logistique-pq', 'vie-scolaire', 'société', 'santé']) {
    const plan = template(domain)
    assert.deepEqual(plan.pages, buildTopicWorksheetPages(domain, defaultPage(domain), spacing), domain)
    assert.ok(plan.pages.length > 0, domain)
    assert.equal(choices(plan).length, plan.pages.flatMap(pageBlocks).length, domain)
    assert.equal(selectWorksheet(plan, new Set()), plan)
    assert.equal(only(plan, () => false), undefined)
    assert.deepEqual(only(plan, item => item.id === '0-0').pages, [plan.pages[0]])
  }
})

test('Chaque variante des thèmes de maths est identifiable et sélectionnable séparément', () => {
  for (const domain of ['algèbre', 'géométrie']) {
    for (const topic of topicsForDomain(domain)) {
      const first = firstTypeFor(domain, topic.id)
      if (!first) continue
      const block = { ...defaultPage(domain), topic: topic.id, exerciseType: first.id }
      const plan = prepareWorksheetPlan(domain, block, spacing, null, 32)
      const items = choices(plan)
      assert.equal(items.length, plan.pages.length, topic.id)
      for (const group of worksheetChoices(plan)) {
        if (group.title) assert.equal(new Set(group.choices.map(c => c.label)).size, group.choices.length, group.title)
      }
      for (const [i, page] of plan.pages.entries()) {
        const variants = mathTopicOptions(page.exerciseType)
        if (variants.length < 2) continue
        const index = i - plan.pages.findIndex(p => p.exerciseType === page.exerciseType)
        assert.equal(items[i].label, variants[index][0], page.exerciseType)
        assert.deepEqual(only(plan, item => item.id === items[i].id).pages, [page])
      }
    }
  }
})

test('Lecture · retirer le premier exercice d’une page conserve le second et supprime les pages vides', () => {
  for (const domain of ['alphabetisation', 'soutien-fr']) {
    const plan = template(domain)
    assert.deepEqual(plan.pages, readingSeries(domain).pages.map(page => ({ ...page, ...spacing() })))
    const second = plan.pages[2].extraBlocks[0]
    const selection = only(plan, item => item.id === '2-1')
    assert.equal(selection.title, plan.title)
    assert.equal(selection.pages.length, 1)
    assert.equal(selection.pages[0].exerciseType, second.exerciseType)
    assert.equal(selection.pages[0].count, second.count)
    assert.equal(selection.pages[0].extraBlocks, undefined)
    assert.equal(plan.pages[2].extraBlocks[0], second)
  }
})

test('TPM et TCM · consignes conservées, nouvelle numérotation et barème personnalisé', () => {
  for (const domain of ['tpm', 'tcm-cfr', 'tcm-csc']) {
    const plan = template(domain)
    assert.equal(selectWorksheet(plan, new Set()), plan)
    assert.equal(only(plan, () => false), undefined)
    const keep = choices(plan).slice(1, 3).map(item => item.id)
    const selected = only(plan, item => keep.includes(item.id))
    assert.equal(selected.pages[0].customMathAssessment, true)
    assert.equal(plan.pages[0].customMathAssessment, undefined)
    assert.deepEqual(selected.pages.slice(1).flatMap(pageBlocks).map(b => b.exerciseNo), [1, 2])
    const sheets = buildWorksheets(selected.pages, selected.seed, 1, { evaluation: true })
    assert.ok(sheets[0].items.some(i => i.prompt === 'evaluation-personnalisee'), domain)
  }
})

test('TCF et TPF · même tirage, compétences filtrées et points du seul exercice coché', () => {
  for (const domain of ['tpf', 'tcf-csc', 'tcf-cfr', 'tcf-b1']) {
    const plan = template(domain)
    assert.deepEqual(plan.pages, buildTpfFamilyTestPages(domain, plan.seed))
    const oral = worksheetChoices(plan).find(g => g.title.includes('Production orale'))
    assert.ok(oral.choices.length > 1)
    assert.equal(new Set(oral.choices.map(c => c.label)).size, oral.choices.length, domain)
    const selected = only(plan, c => c.id === oral.choices.at(-1).id)
    assert.equal(selected.pages[0].customFrenchAssessment, true)
    assert.equal(selected.pages.length, 2)
    assert.equal(selected.pages[1], plan.pages.at(-1))
    const sheets = buildWorksheets(selected.pages, selected.seed, 1, { evaluation: true })
    const information = sheets[0].items.find(i => i.tcf?.kind === 'informations').tcf
    assert.deepEqual(information.customParts, [{ id: 'PO', count: 1 }])
    assert.ok(information.pointsByCompetence.PO > 0)
    assert.equal(information.pointsByCompetence.CO, 0)
  }
})
