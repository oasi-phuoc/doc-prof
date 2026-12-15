import { generatorButton } from '../generator-controls.mjs'
import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { createServer } from 'vite'

const server = process.env.BASE_URL ? null : await createServer({ server: { host: '127.0.0.1', port: 0, hmr: false, watch: null } })
const button = (scope, name) => generatorButton(scope, name)
let browser

try {
  await server?.listen()
  const baseURL = process.env.BASE_URL ?? 'http://127.0.0.1:' + server.httpServer.address().port
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH ?? '/usr/bin/chromium' })
  const context = await browser.newContext({ baseURL, viewport: { width: 1366, height: 900 } })
  await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url: baseURL }])
  const variants = ['reperage-lire', 'reperage-placer', 'reperage-cadrans-lire', 'reperage-cadrans-placer', 'reperage-cadrans-libre']
  const fixtures = variants.map((exerciseType) => ({ exerciseType, domain: 'géométrie' }))
  fixtures.push({ exerciseType: 'reperage-cadrans-lire', domain: 'tpm' })
  for (const { exerciseType, domain } of fixtures) {
    const shapes = !exerciseType.includes('cadrans')
    const page = await context.newPage()
    page.setDefaultTimeout(75000)
    await page.addInitScript(({ exerciseType, domain }) => history.replaceState({
      ...history.state,
      clairfleFiche: {
        id: 'repere-a4', name: 'Repérage témoin',
        recipe: {
          version: 1, seed: 20261127, institutional: {}, evalMode: false, pointsPerQuestion: 1,
          libreMode: false, libreSnapshot: null, printCorrections: true,
          pages: [{
            domain, topic: 'reperage', exerciseType, difficulty: 'moyen',
            count: 2, columns: 1, coordCols: 10, coordRows: 10,
          }],
        },
      },
    }, ''), { exerciseType, domain })
    await page.goto('/generateur')
    const printed = page.locator('.print-only-sheets .worksheet-sheet').last().locator('svg.coord-grid').first()
    const preview = page.locator('.a4-frame svg.coord-grid').first()
    await page.locator('.a4-frame .worksheet-diagram-png.coord-grid').first().waitFor()
    if (exerciseType === 'reperage-cadrans-lire') {
      const graduations = await printed.locator('[data-axis-value]').evaluateAll(nodes => nodes.map(label => {
        const axis = label.dataset.axisValue
        const tick = label.closest('svg').querySelector(`[data-axis-tick="${axis}"][data-coordinate="${label.dataset.coordinate}"]`)
        const horizontal = axis === 'x'
        const coordinate = horizontal ? 'y' : 'x'
        const labelPosition = Number(label.getAttribute(coordinate))
        return { axis, value: Number(label.dataset.coordinate), separated: tick && (
          labelPosition < Number(tick.getAttribute(`${coordinate}1`)) ||
          labelPosition > Number(tick.getAttribute(`${coordinate}2`))
        ) }
      }))
      for (const axis of ['x', 'y']) assert(graduations.some(entry => entry.axis === axis && entry.value < 0))
      assert(graduations.every(entry => entry.separated))
      assert((await printed.locator('.grid-point').evaluateAll(points => points.map(point => Number(point.getAttribute('r')))))
        .every(radius => radius === 1.1))
    }
    if (exerciseType === 'reperage-cadrans-placer') {
      const cards = page.locator('.a4-frame .coord-question')
      const styles = await cards.evaluateAll(nodes => nodes.map(node => {
        const style = getComputedStyle(node)
        return { color: style.backgroundColor, radius: parseFloat(style.borderRadius) }
      }))
      assert.equal(new Set(styles.map(({ color }) => color)).size, 2)
      assert(styles.every(({ radius }) => radius > 0))
    }
    const marks = (grid) => shapes
      ? grid.locator('[data-coord-shape]').evaluateAll((nodes) => nodes.map((node) =>
        [node.getAttribute('data-coord-shape'), node.parentElement.getAttribute('data-coord-cell')]))
      : grid.locator('.point-label').evaluateAll((nodes) => nodes.map((node) =>
        [node.textContent, node.getAttribute('x'), node.getAttribute('y')]))
    const original = await marks(printed)
    assert(original.length >= 2)
    const panel = page.locator('#activity-editor')
    assert.equal(await button(panel, 'Valider les changements').count(), 0)
    assert.deepEqual(await marks(printed), original)
    const composition = panel.getByRole('group', { name: shapes ? 'Mode du tableau' : 'Mode du repère', exact: true })
    assert.equal(await preview.locator('.coord-hit').count(), 0)
    await button(composition, 'Libre').click()
    assert.deepEqual(await marks(printed), original)

    if (exerciseType === 'reperage-lire') {
      const palette = panel.getByRole('listbox', { name: 'Formes à placer', exact: true })
      const used = new Set(original.map(([kind]) => kind))
      const available = [['triangle', 'triangle'], ['carré', 'square'], ['disque', 'circle']].find(([, kind]) => !used.has(kind))
      await palette.getByRole('option', { name: available[0], exact: true }).click()
      const empty = preview.locator('g[data-coord-cell]:not(:has([data-coord-shape]))').first()
      const cell = await empty.getAttribute('data-coord-cell')
      const target = preview.locator(`g[data-coord-cell="${cell}"]`)
      await target.locator('.coord-hit').click()
      assert.equal(await target.locator(`[data-coord-shape="${available[1]}"]`).count(), 1)
      await printed.locator('[data-coord-shape]').nth(2).waitFor({ state: 'attached' })
      assert.equal((await marks(printed)).length, 3)
      await target.locator('.coord-hit').click()
      await printed.locator('[data-coord-shape]').nth(2).waitFor({ state: 'detached' })
      assert.deepEqual(await marks(printed), original)
    }
    if (exerciseType === 'reperage-cadrans-lire') {
      const quantity = panel.getByRole('spinbutton', { name: 'Nombre de questions', exact: true })
      await quantity.fill('3')
      await printed.locator('.point-label').nth(2).waitFor({ state: 'attached' })
      const grown = await marks(printed)
      assert.equal(grown.length, 3)
      assert.deepEqual(grown.slice(0, 2), original)
      await button(page, 'Annuler').click()
      await printed.locator('.point-label').nth(2).waitFor({ state: 'detached' })
      assert.deepEqual(await marks(printed), original)
    }
    if (exerciseType === 'reperage-cadrans-libre') {
      const origin = panel.getByRole('group', { name: 'Outil de placement', exact: true })
      await button(origin, 'Origine').click()
      await panel.locator('.coord-axes-editor circle.coord-hit').first().click()
      assert.equal((await marks(printed)).length, original.length)
      await button(page, 'Annuler').click()
      await printed.getByText(original[0][0], { exact: true }).waitFor({ state: 'attached' })
      assert.deepEqual(await marks(printed), original)
    }
    assert.equal(await printed.locator('.coord-hit').count(), 0)
    await page.close()
  }
  async function openActivity(exerciseType, patch = {}) {
    const page = await context.newPage()
    page.setDefaultTimeout(75000)
    await page.addInitScript(({ exerciseType, patch }) => history.replaceState({
      ...history.state,
      clairfleFiche: { id: 'geometrie-a4', name: 'Repérage et plans', recipe: {
        version: 1, seed: 20261127, institutional: {}, evalMode: false, pointsPerQuestion: 1,
        libreMode: false, libreSnapshot: null, printCorrections: true,
        pages: [{ domain: 'géométrie', topic: 'reperage', exerciseType, difficulty: 'moyen', count: 4, columns: 2, ...patch }],
      } },
    }, ''), { exerciseType, patch })
    await page.goto('/generateur')
    await page.locator('.a4-frame [data-exercise-type]').first().waitFor()
    return page
  }

  const board = await openActivity('reperage-lire', { count: 8 })
  assert.equal(await board.locator('.a4-frame .coord-questions.is-shapes').first().evaluate(node => getComputedStyle(node).rowGap), '19px')
  await board.close()

  for (const type of ['reperage-premier-quadrant', 'reperage-identifier-cadran']) {
    const page = await openActivity(type)
    const qcm = page.locator('.a4-frame .coord-point-qcm').first()
    const checkCenter = async () => {
      await qcm.locator('img.coord-grid').waitFor()
      const qs = await qcm.locator('.coord-point-questions').boundingBox()
      const grid = await qcm.locator('.coord-axes-wrap').boundingBox()
      assert(qs.y >= grid.y + grid.height)
      assert(Math.abs(qs.x + qs.width / 2 - (grid.x + grid.width / 2)) < 2)
      assert.equal(await qcm.evaluate(node => getComputedStyle(node).rowGap), '50px')
      assert.equal(await qcm.locator('.coord-point-questions').evaluate(node => getComputedStyle(node).rowGap), '25px')
      assert(Math.abs(await qcm.locator('.coord-point-questions').evaluate(node => parseFloat(getComputedStyle(node).columnGap)) - 4 * 96 / 25.4) < .01)
      const bounds = await qcm.locator('.coord-point-questions > li').evaluateAll(nodes => nodes.map(node => node.getBoundingClientRect().toJSON()))
      assert.equal(bounds.length, 4)
      assert(bounds[1].x > bounds[0].x && bounds[2].y > bounds[0].y)
      assert(bounds.every(({ x, y }, i) => Math.abs(x - bounds[i % 2].x) < 1 && Math.abs(y - bounds[i - i % 2].y) < 1))
      const choices = await qcm.locator('.coord-point-options').first().locator('.coord-choice').evaluateAll(nodes =>
        nodes.map(node => ({ wide: node.offsetWidth > node.offsetHeight, rounded: parseFloat(getComputedStyle(node).borderRadius) > 0,
          color: getComputedStyle(node).borderColor })))
      assert.equal(choices.length, type === 'reperage-premier-quadrant' ? 3 : 4)
      assert(choices.every(choice => choice.wide && choice.rounded))
      assert.equal(new Set(choices.map(choice => choice.color)).size, choices.length)
    }
    await checkCenter()
    const panel = page.locator('#activity-editor')
    if (type === 'reperage-premier-quadrant') {
      const rows = qcm.locator('.coord-point-questions > li')
      const others = (await rows.allTextContents()).slice(1)
      await panel.getByRole('button', { name: 'Point 1', exact: true }).click()
      const x = page.getByRole('spinbutton', { name: 'Abscisse', exact: true })
      const y = await page.getByRole('spinbutton', { name: 'Ordonnée', exact: true }).inputValue()
      const nextX = await x.inputValue() === '4' ? '5' : '4'
      await x.fill(nextX)
      await x.press('Tab')
      await rows.first().getByText(`(${nextX} ; ${y})`, { exact: true }).waitFor()
      assert.deepEqual((await rows.allTextContents()).slice(1), others)
      assert.equal(await panel.getByRole('spinbutton', { name: 'Nombre de points' }).inputValue(), '4')
      await checkCenter()
    }
    if (type === 'reperage-identifier-cadran') {
      await panel.getByRole('button', { name: 'Côté du carré · 10 mm', exact: true }).click()
      assert.deepEqual(await page.getByRole('listbox', { name: 'Côté du carré' }).getByRole('option').allTextContents(), ['6 mm', '10 mm', '14 mm'])
      await page.getByRole('option', { name: '14 mm', exact: true }).click()
      await checkCenter()
      const svg = page.locator('.print-only-sheets .coord-point-qcm svg.coord-grid').first()
      const spacing = await svg.locator('line.grid-line').evaluateAll(lines => {
        const xs = lines.filter(line => line.getAttribute('x1') === line.getAttribute('x2')).map(line => Number(line.getAttribute('x1')))
        return xs[1] - xs[0]
      })
      assert.equal(spacing, 14)
    }
    await page.close()
  }

  for (const type of ['reperage-droites', 'reperage-construire']) {
    const page = await openActivity(type)
    const questions = page.locator('.a4-frame .coord-questions.is-lines').first()
    const layout = await questions.evaluate(node => {
      const sample = document.createElement('span')
      sample.style.color = 'var(--purple)'
      node.append(sample)
      const theme = getComputedStyle(sample).color
      sample.remove()
      return { columns: getComputedStyle(node).gridTemplateColumns,
        numbers: Array.from(node.querySelectorAll('.coord-question-num'), n => getComputedStyle(n).color), theme }
    })
    assert.match(layout.columns, /^[\d.]+px$/)
    assert(layout.numbers.length > 1 && layout.numbers.every(color => color === layout.theme))
    await page.close()
  }

  const composer = await openActivity('reperage-cadrans-libre', { coordGivenCount: 3 })
  const grid = composer.locator('.print-only-sheets .worksheet-sheet').first().locator('svg.coord-grid').first()
  const givenLabels = async () => (await grid.locator('.point-label').allTextContents()).filter(label => label.includes(';'))
  assert.equal((await givenLabels()).length, 3)
  await composer.locator('#activity-editor').getByRole('spinbutton', { name: 'Points donnés', exact: true }).fill('2')
  await grid.locator('.point-label').filter({ hasText: ';' }).nth(2).waitFor({ state: 'detached' })
  assert.equal((await givenLabels()).length, 2)
  const questions = composer.locator('.a4-frame .coord-questions').first()
  assert.equal(await questions.locator('.coord-question').count(), 4)
  assert.match(await questions.evaluate(node => getComputedStyle(node).gridTemplateColumns), /^[\d.]+px [\d.]+px$/)
  await composer.close()

  const maps = await openActivity('reperage-plan-sion', { columns: 1, count: 1 })
  const mapSettings = maps.locator('#activity-editor')
  await mapSettings.getByRole('button', { name: /^Série de plans/ }).click()
  assert.deepEqual(await maps.getByRole('listbox', { name: 'Série de plans' }).getByRole('option').allTextContents(), ['Villes de Suisse', 'Capitales du monde'])
  await maps.getByRole('option', { name: 'Capitales du monde', exact: true }).click()
  await mapSettings.getByRole('button', { name: /^Lieu du plan/ }).click()
  const cities = maps.getByRole('listbox', { name: 'Lieu du plan' }).getByRole('option')
  assert.equal(await cities.count(), 202)
  assert((await cities.allTextContents()).every(city => !city.includes('·')))
  await maps.getByRole('option', { name: 'Paris', exact: true }).click()
  await mapSettings.getByRole('button', { name: /^Mise en page du plan/ }).click()
  await maps.getByRole('option', { name: 'Saut de page après le plan', exact: true }).click()
  const picture = maps.locator('.a4-frame [data-real-map-part="map"]').first()
  await picture.locator('img.math-sion-background[src*="capitale-fr-paris"]').waitFor()
  assert.equal(await picture.locator('.real-map-questions').count(), 0)
  const bounds = await picture.evaluate(section => {
    const sheet = section.closest('.worksheet-sheet')
    const figure = section.querySelector('.real-map-rotated')
    const rotationSpace = section.querySelector('.real-map-rotation-space')
    return [sheet, figure, rotationSpace].map(element => element.getBoundingClientRect().toJSON())
  })
  assert(bounds[0].height > bounds[0].width && bounds[1].height > bounds[1].width)
  assert(bounds[1].height / bounds[2].height > .85 && bounds[1].height <= bounds[2].height + 1)
  assert.equal(await maps.locator('.print-only-sheets [data-real-map-part="questions"] img.math-sion-background').count(), 0)
  const mapQuestions = maps.locator('.print-only-sheets [data-real-map-part="questions"] .real-map-question-list > li > p')
  const previousQuestions = await mapQuestions.allTextContents()
  assert(previousQuestions.length >= 4)
  await picture.getByRole('button', { name: 'Régénérer cet exercice', exact: true }).click()
  await picture.locator('img.math-sion-background:not([src*="capitale-fr-paris"])').waitFor()
  assert.notDeepEqual(await mapQuestions.allTextContents(), previousQuestions)
  await maps.close()
  await context.close()
  console.log('Repérages et plans de Géométrie et TPM vérifiés en A4, y compris tailles, alignement et saut de page.')
} finally {
  await browser?.close()
  await server?.close()
}
