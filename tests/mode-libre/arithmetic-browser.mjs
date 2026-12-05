import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { createServer } from 'vite'

const server = process.env.BASE_URL ? null : await createServer({ server: { host: '127.0.0.1', port: 0 } })
let browser

const operations = [
  { topic: 'addition', op: '+', result: 15, later: 24 },
  { topic: 'soustraction', op: '−', result: 9, later: 18 },
  { topic: 'multiplication', op: '×', result: 36, later: 63 },
  { topic: 'division', op: '÷', result: 4, later: 7 },
]

function state({ topic, op, result }, hole) {
  const item = { layout: 'inline', a: 12, b: 3, result, op, missing: hole ? 'a' : 'result',
    prompt: `${hole ? '□' : 12} ${op} 3 = ${hole ? result : '□'}`, answer: String(hole ? 12 : result) }
  return {
    version: 1, seed: 20261127, institutional: {}, evalMode: false, pointsPerQuestion: 1,
    libreMode: false, libreSnapshot: null,
    pages: [{
      domain: 'algèbre', topic, exerciseType: topic + (hole ? '-trou' : '-ligne'),
      difficulty: 'moyen', count: 1, columns: 1, libreItems: [item],
    }],
  }
}

async function checkCalculation(context, operation, hole) {
  const page = await context.newPage()
  await page.addInitScript((recipe) => history.replaceState({
    ...history.state, clairfleFiche: { id: 'arithmetic-fixture', name: 'Calcul témoin', recipe },
  }, ''), state(operation, hole))
  const button = (name) => page.getByRole('button', { name, exact: true })
  try {
    await page.goto('/generateur')
    assert.equal(await page.locator('#activity-editor').getByRole('button', { name: 'Valider les changements', exact: true }).count(), 0)
    await button('Fiche élève (cliquer pour corrigé)').click()
    const calculation = page.getByRole('group', { name: 'Calcul 1', exact: true })
    const updated = calculation.getByRole('textbox', { name: hole ? 'Résultat' : '1ʳᵉ', exact: true })
    const equation = page.locator('.a4-frame .eq-row').first()
    await updated.fill(String(hole ? operation.later : 21))
    assert.equal((await equation.innerText()).replace(/[^0-9+−×÷=]/g, ''), `21${operation.op}3=${operation.later}`)

    if (operation.op === '÷') {
      const divisor = calculation.getByRole('textbox', { name: '2ᵉ', exact: true })
      await divisor.fill('0')
      assert.equal(await divisor.getAttribute('aria-invalid'), 'true')
      assert.match(await calculation.getByRole('alert').innerText(), /diviseur/)
      assert.equal((await equation.innerText()).replace(/[^0-9÷=]/g, ''), '21÷3=7')
    }
  } finally {
    await page.close()
  }
}

async function checkDoubleA5(context) {
  const page = await context.newPage()
  const recipe = state(operations[0], false)
  recipe.sheetFormat = 'a5-double-landscape'
  recipe.pages[0].count = 2
  recipe.pages[0].libreItems = undefined
  recipe.pages[0].contentSeedTwin = 42
  recipe.pages[0].a5RightLibre = {
    id: 'ancienne-activite-droite',
    items: [321, 724].map((a, index) => ({
      ...state(operations[0], false).pages[0].libreItems[0],
      a, result: a + 3, answer: String(a + 3), prompt: `${a} + 3 = □`,
      libreId: `ancien-calcul-${index}`, libreLocked: index === 0,
    })),
  }
  recipe.libreMode = true
  recipe.libreSnapshot = structuredClone(recipe.pages)
  await page.addInitScript((value) => history.replaceState({
    ...history.state, clairfleFiche: { id: 'a5-fixture', name: 'Calcul double A5', recipe: value },
  }, ''), recipe)
  const button = (name) => page.getByRole('button', { name, exact: true })
  const visible = (half) => page.locator(`.a4-frame .a5-half.is-${half} .eq-row`).allTextContents()
  try {
    await page.goto('/generateur')
    await page.locator('#activity-editor').waitFor()
    assert.equal(await button('Mode libre').count(), 0)
    assert(await page.locator('#activity-editor').isVisible())
    const beforeLeft = await visible('left')
    const beforeRight = await visible('right')
    assert.equal(beforeLeft.length, 2)
    assert.equal(beforeRight.length, 2)
    assert.match(beforeRight[0], /321/)
    const half = page.getByRole('group', { name: 'Demi-feuille à modifier' })
    await half.getByRole('button', { name: 'Droite', exact: true }).click()
    await button('Régénérer les questions déverrouillées').click()
    assert.deepEqual(await visible('left'), beforeLeft)
    const updatedRight = await visible('right')
    assert.equal(updatedRight[0], beforeRight[0])
    assert.notEqual(updatedRight[1], beforeRight[1])
    const print = await page.locator('.print-only-sheets .a5-half.is-right').last().textContent()
    assert.match(print, /321/)
  } finally {
    await page.close()
  }
}

async function checkStructuredCalculations(context) {
  const fixtures = [
    {
      config: { domain: 'algèbre', topic: 'division', exerciseType: 'division-colonne-poser', libreItems: [
        { layout: 'division-column', a: 12, b: 3, dividend: 12, divisor: 3, quotient: 4, op: '÷', blankOperands: true, answer: '4', prompt: '12 ÷ 3' },
      ] },
      async check(page, scope) {
        const calculation = page.getByRole('group', { name: 'Calcul colonne 1', exact: true })
        await calculation.getByRole('textbox', { name: 'Premier nombre' }).fill('14')
        assert.equal(await calculation.getByRole('status', { name: 'Corrigé 1' }).textContent(), '4 reste 2')
        const grid = scope.locator('.division-column').first()
        assert.match(await grid.innerText(), /14 ÷ 3/)
        const divisor = calculation.getByRole('textbox', { name: 'Second nombre' })
        await divisor.fill('0')
        assert.equal(await divisor.getAttribute('aria-invalid'), 'true')
        assert.match(await grid.innerText(), /14 ÷ 3/)
      },
    },
    {
      config: { domain: 'géométrie', topic: 'conversions', exerciseType: 'conversions-longueur', libreItems: [
        { layout: 'inline', convert: { value: '2', from: 'm', to: 'cm', family: 'longueur' }, prompt: '2 m =', answer: '200 cm' },
      ] },
      async check(page, scope) {
        await page.getByRole('textbox', { name: 'Valeur 1', exact: true }).fill('2,5')
        const panel = page.getByRole('group', { name: 'Conversion 1', exact: true })
        assert.equal(await panel.getByRole('status', { name: 'Corrigé conversion 1' }).textContent(), '250 cm')
        const row = scope.locator('.convert-row').first()
        assert.match(await row.innerText(), /2,5/)
        assert.doesNotMatch(await row.innerText(), /250/)
        await page.getByRole('button', { name: 'Fiche élève (cliquer pour corrigé)', exact: true }).click()
        assert.match(await row.innerText(), /250/)
      },
    },
  ]
  for (const { config, check } of fixtures) {
    const page = await context.newPage()
    const recipe = state(operations[0], false)
    recipe.pages = [{ ...recipe.pages[0], ...config }]
    await page.addInitScript((value) => history.replaceState({
      ...history.state, clairfleFiche: { id: 'structured-math-fixture', name: 'Calcul témoin', recipe: value },
    }, ''), recipe)
    try {
      await page.goto('/generateur')
      assert.equal(await page.locator('#activity-editor').getByRole('button', { name: 'Valider les changements', exact: true }).count(), 0)
      await check(page, page.locator('.a4-frame'))
    } finally {
      await page.close()
    }
  }
}

async function checkBatch(context) {
  const page = await context.newPage()
  const recipe = state(operations[0], false)
  recipe.pages[0].count = 3
  recipe.pages[0].columns = 2
  recipe.pages[0].libreItems = [12, 24, 36].map((a) => ({
    layout: 'inline', a, b: 3, result: a + 3, op: '+', missing: 'result', prompt: `${a} + 3 = □`, answer: String(a + 3),
  }))
  recipe.pages[0].extraBlocks = [{ topic: 'soustraction', exerciseType: 'soustraction-ligne', count: 2, columns: 1, difficulty: 'moyen' }]
  await page.addInitScript((value) => history.replaceState({
    ...history.state, clairfleFiche: { id: 'batch-fixture', name: 'Sélection de calculs', recipe: value },
  }, ''), recipe)
  const button = (name) => page.getByRole('button', { name, exact: true })
  try {
    await page.goto('/generateur')
    const pdfItems = page.locator('.print-only-sheets .eq-row')
    await pdfItems.first().waitFor({ state: 'attached' })
    const initial = await pdfItems.allTextContents()
    const grids = page.locator('.a4-frame .exercise-grid')
    assert.equal(await grids.count(), 2)
    const secondarySpacing = await grids.nth(1).evaluate((grid) => getComputedStyle(grid).rowGap)
    await page.getByText('Espacement de l’activité', { exact: true }).click()
    await page.getByRole('slider', { name: 'Entre les lignes de questions', exact: true }).fill('24')
    await page.getByRole('combobox', { name: 'Entre les colonnes', exact: true }).selectOption('20')
    assert.equal(await grids.first().evaluate((grid) => getComputedStyle(grid).rowGap), '24px')
    assert.equal(await grids.first().evaluate((grid) => getComputedStyle(grid).columnGap), '20px')
    assert.equal(await grids.nth(1).evaluate((grid) => getComputedStyle(grid).rowGap), secondarySpacing)
    assert.deepEqual(await pdfItems.allTextContents(), initial)
    await page.getByText('Sélectionner des questions', { exact: true }).click()
    const search = page.getByRole('searchbox', { name: 'Rechercher par numéro ou énoncé' })
    await search.fill('24 +')
    await button('Questions visibles').click()
    await page.getByText('1 sélectionnée sur 3', { exact: true }).waitFor()
    assert.deepEqual(await pdfItems.allTextContents(), initial)
    await search.fill('')
    await page.getByRole('checkbox', { name: 'Sélectionner la question 3', exact: true }).check()
    await button('Verrouiller la sélection').click()
    assert.equal(await button('Verrou de la question 1').getAttribute('aria-pressed'), 'false')
    assert.equal(await button('Verrou de la question 2').getAttribute('aria-pressed'), 'true')
    assert.equal(await button('Verrou de la question 3').getAttribute('aria-pressed'), 'true')
    await button('Annuler').click()
    assert.equal(await button('Verrou de la question 2').getAttribute('aria-pressed'), 'false')
    assert.equal(await button('Verrou de la question 3').getAttribute('aria-pressed'), 'false')
    await button('Régénérer la sélection déverrouillée').click()
    const changed = await pdfItems.allTextContents()
    assert.equal(changed[0], initial[0])
    assert.notDeepEqual(changed, initial)
    await button('Annuler').click()
    assert.deepEqual(await pdfItems.allTextContents(), initial)
  } finally {
    await page.close()
  }
}

async function checkNumericTests(context) {
  async function open(config) {
    const page = await context.newPage()
    const recipe = { ...state(operations[0], false), evalMode: true, printCorrections: false,
      pages: [{ difficulty: 'moyen', columns: 1, count: 1, ...config }] }
    await page.addInitScript((value) => history.replaceState({
      ...history.state, clairfleFiche: { id: 'numeric-test-fixture', name: 'Comparaison et tri', recipe: value },
    }, ''), recipe)
    await page.goto('/generateur')
    const printItems = page.locator('.print-only-sheets .exercise-item')
    await printItems.first().waitFor({ state: 'attached' })
    const baseline = await printItems.allTextContents()
    assert.equal(await page.locator('#activity-editor').getByRole('button', { name: 'Valider les changements', exact: true }).count(), 0)
    assert.deepEqual(await printItems.allTextContents(), baseline)
    return { page, printItems }
  }
  const { page: csc, printItems } = await open({
    domain: 'tcm-csc', topic: 'tcm-csc-test', exerciseType: 'tcm-csc-ex07', pointsPerQuestion: 0.5, count: 2,
  })
  try {
    const first = csc.getByRole('textbox', { name: 'Gauche 1', exact: true })
    const second = csc.getByRole('textbox', { name: 'Droite 1', exact: true })
    const initial = await first.getAttribute('data-applied-value')
    await first.fill('101')
    assert.equal(await first.getAttribute('aria-invalid'), 'true')
    assert.equal(await first.getAttribute('data-applied-value'), initial)
    await first.fill('27')
    await second.fill('8')
    assert.equal(await csc.getByRole('status', { name: 'Corrigé signe 1', exact: true }).innerText(), '>')
    assert.match(await printItems.first().textContent(), /27/)
    assert.equal(await printItems.count(), 2)
    assert.equal(await csc.getByRole('button', { name: 'Actions de la question 1', exact: true }).count(), 0)
  } finally {
    await csc.close()
  }

  const { page: cfr } = await open({
    domain: 'tcm-cfr', topic: 'tcm-cfr-test', exerciseType: 'tcm-cfr-ex03', pointsPerQuestion: 2, orderAscending: false,
  })
  try {
    const numbers = cfr.getByRole('group', { name: 'Nombres 1', exact: true })
    const input = numbers.getByRole('textbox', { name: 'Nombres 1 1', exact: true })
    const other = await numbers.getByRole('textbox', { name: 'Nombres 1 2', exact: true }).inputValue()
    await input.fill(other)
    assert.equal(await input.getAttribute('aria-invalid'), 'true')
    await input.fill('750,25')
    assert.equal(await input.getAttribute('aria-invalid'), null)
    assert.match(await cfr.getByRole('status', { name: 'Corrigé 1', exact: true }).innerText(), /750,25/)
    assert.equal(await cfr.getByRole('button', { name: 'Ajouter un nombre', exact: true }).count(), 0)
    assert.equal(await cfr.getByRole('combobox', { name: 'Ordre 1', exact: true }).count(), 0)
  } finally {
    await cfr.close()
  }

  const { page: notation, printItems: notationItems } = await open({
    domain: 'algèbre', topic: 'nombres', exerciseType: 'nombres-chiffres',
  })
  try {
    const number = notation.getByRole('textbox', { name: 'Nombre 1', exact: true })
    await number.fill('102')
    assert.match(await notationItems.first().textContent(), /cent[- ]deux/)
    assert.equal(await notation.getByRole('status', { name: 'Corrigé 1', exact: true }).innerText(), '102')
  } finally {
    await notation.close()
  }

  const { page: position } = await open({
    domain: 'algèbre', topic: 'nombres', exerciseType: 'nombres-position',
  })
  try {
    await position.getByRole('textbox', { name: 'Nombre 1', exact: true }).fill('1234')
    await position.getByRole('combobox', { name: 'Position du chiffre 1', exact: true }).selectOption('centaines')
    assert.equal(await position.getByRole('status', { name: 'Corrigé 1', exact: true }).innerText(), '2')
  } finally {
    await position.close()
  }

  const { page: boundary } = await open({
    domain: 'algèbre', topic: 'nombres', exerciseType: 'nombres-encadrer-100',
  })
  try {
    const number = boundary.getByRole('textbox', { name: 'Nombre 1', exact: true })
    const baseline = await number.getAttribute('data-applied-value')
    await number.fill('300')
    assert.equal(await number.getAttribute('aria-invalid'), 'true')
    assert.equal(await number.getAttribute('data-applied-value'), baseline)
    await number.fill('305')
    assert.equal(await boundary.getByRole('status', { name: 'Corrigé 1', exact: true }).innerText(), '300 < 305 < 400')
  } finally {
    await boundary.close()
  }

  const { page: sequence } = await open({
    domain: 'algèbre', topic: 'nombres', exerciseType: 'nombres-suite',
  })
  try {
    const series = sequence.getByRole('group', { name: 'Suite 1', exact: true })
    const terms = sequence.getByRole('group', { name: 'Termes à compléter', exact: true }).getByRole('button')
    const blanks = await terms.evaluateAll((buttons) => buttons.flatMap((button, index) =>
      button.getAttribute('aria-pressed') === 'true' ? [index] : []))
    assert.equal(blanks.length, 3)
    await series.getByRole('textbox', { name: 'Premier terme', exact: true }).fill('2')
    await series.getByRole('textbox', { name: 'Pas de la suite', exact: true }).fill('3')
    assert.equal(await sequence.getByRole('status', { name: 'Corrigé 1', exact: true }).innerText(),
      blanks.map((index) => String(2 + index * 3)).join(' ; '))
    assert.deepEqual(await terms.allTextContents(), ['2', '5', '8', '11', '14', '17', '20', '23'])
  } finally {
    await sequence.close()
  }

  const { page: assessedSequence } = await open({
    domain: 'tcm-csc', topic: 'tcm-csc-test', exerciseType: 'tcm-csc-ex04',
  })
  try {
    const step = assessedSequence.getByRole('group', { name: 'Suite 1', exact: true })
      .getByRole('textbox', { name: 'Pas de la suite', exact: true })
    await step.fill('80')
    assert.equal(await step.getAttribute('aria-invalid'), 'true')
    assert.equal(await assessedSequence.getByRole('group', { name: 'Termes à compléter', exact: true }).count(), 0)
  } finally {
    await assessedSequence.close()
  }
}

try {
  await server?.listen()
  const baseURL = process.env.BASE_URL ?? 'http://127.0.0.1:' + server.httpServer.address().port
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH ?? '/usr/bin/chromium' })
  const context = await browser.newContext({ baseURL, viewport: { width: 1366, height: 900 } })
  await context.addCookies([{ name: 'clairfle-fiche-access', value: 'partial', url: baseURL }])
  for (const operation of operations) {
    await checkCalculation(context, operation, false)
    await checkCalculation(context, operation, true)
  }
  await checkDoubleA5(context)
  await checkStructuredCalculations(context)
  await checkBatch(context)
  await context.close()
  const teacher = await browser.newContext({ baseURL, viewport: { width: 1366, height: 900 } })
  await teacher.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url: baseURL }])
  await checkNumericTests(teacher)
  await teacher.close()
  console.log('Calculs, conversions, double A5, notation, encadrement et contraintes des tests mathématiques vérifiés.')
} finally {
  await browser?.close()
  await server?.close()
}
