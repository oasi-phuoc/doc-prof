import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { existsSync } from 'node:fs'
import { test } from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

const require = createRequire(import.meta.url)
const { load, root } = require('../../scripts/gattegno-loader.cjs')
const source = name => load(root + '/src/' + name)
const { logistiqueTypes, logistiqueTypeForDomain } = source('logistique/catalog.ts')
const { validWorkshopOptions } = source('logistique/atelier.ts')
const { workshopDefaults } = source('logistique/atelier-content.ts')
const { validLogistiqueGaps } = source('logistique/gaps.ts')
const { freezeLogistiquePages, validLogistiquePages } = source('logistique/recipe.ts')
const { buildWorksheets } = source('math/generate.ts')
const { parseFicheRecipe } = source('fiches/recipe.ts')
const { LogistiqueWorkshop } = source('components/item-view/logistique-atelier.tsx')
const workshops = logistiqueTypes.filter(type => type.kind === 'atelier')
const config = (type, logistiqueWorkshop) => ({ domain: type.domain, topic: type.topic, exerciseType: type.id,
  columns: 1, count: 1, difficulty: 'moyen', logistiqueWorkshop })
const render = (page, answers) => renderToStaticMarkup(createElement(LogistiqueWorkshop, { page, answers }))
const get = id => workshops.find(type => type.id === id)
const sheet = (page, a5 = false) => buildWorksheets([page], 43, 1, { a5 })

test('Les ateliers des 91 modules respectent le diplôme et les deux faces de la fiche', () => {
  assert.equal(workshops.length, 154)
  assert.equal(workshops.filter(type => type.diploma === 'AFP').length, 63)
  assert.equal(new Set(workshops.map(type => type.module)).size, 91)
  const grids = new Set()
  for (const type of workshops) {
    assert(!logistiqueTypeForDomain(type.id, 'logistique-eva'))
    const configPage = config(type)
    const pages = sheet(configPage)
    assert.deepEqual(pages.map(p => p.items.map(it => it.logistiqueWorkshopPage?.face)), [['recto'], ['verso']], type.id)
    const front = pages[0].items[0].logistiqueWorkshopPage
    const back = pages[1].items[0].logistiqueWorkshopPage
    const { fields, illustration, guided, words, section, grid } = front
    assert(illustration?.alt && existsSync(root + '/public' + illustration.src), type.id)
    assert(section && fields.meaning && fields.action && fields.check && fields.trace, type.id)
    assert.equal(guided, type.diploma === 'AFP')
    assert.equal(!!words, guided)
    const { entry } = workshopDefaults(type.module)
    assert.equal([fields.context, fields.prompt].filter(Boolean).join(' '), entry.situation.prompt)
    assert(validWorkshopOptions({ edits: fields }), type.id)
    const gap = entry.texteATrous
    assert(validLogistiqueGaps(gap.prompt, gap.gaps), type.id)
    const student = render(back, false)
    assert(!student.includes('atelier-solution') && !student.includes('Réponse possible'), type.id)
    assert(render(back, true).includes('Réponse possible'), type.id)
    for (const format of ['texte', 'situation', 'grille']) {
      const single = sheet(config(type, { format, guided: false, wordBank: false }), true)
      assert.equal(single.length, 1)
      const data = single[0].items[0].logistiqueWorkshopPage
      assert.equal(data.face, format)
      assert.equal(data.words, undefined)
      assert.equal(data.guided, false)
      const plain = render(data, false)
      const corrected = render(data, true)
      assert(!plain.includes('atelier-solution'))
      assert.notEqual(plain, corrected)
      if (format === 'situation') {
        assert.match(plain, /data-atelier-field="documentA"/)
        assert.match(plain, /data-atelier-field="documentB"/)
        assert(!plain.includes('data-atelier-field="message"'))
        assert.match(corrected, /data-atelier-field="message"/)
      }
      if (format === 'grille') {
        grids.add(grid.name)
        assert.equal(grid.entries.length, 6)
        assert(!plain.includes('atelier-key'))
        for (const entry of grid.entries) assert(corrected.includes(entry.sol))
      }
    }
  }
  assert.equal(grids.size, 10)
})

test('Les modifications restent liées au module après sauvegarde et les réglages inconnus sont refusés', () => {
  const options = { format: 'fiche', guided: true, wordBank: false,
    edits: { prompt: 'Quel écart constatez-vous ?', solution: 'Il manque deux pièces.', check: 'Comparez les quantités.' } }
  const page = config(get('log-cfc-308-atelier'), options)
  const mixed = { ...page, extraBlocks: [config(get('log-cfc-307-atelier'), { format: 'situation' })] }
  const frozen = freezeLogistiquePages([mixed])
  const restored = parseFicheRecipe(JSON.parse(JSON.stringify({ version: 1, seed: 43, institutional: {},
    evalMode: false, pointsPerQuestion: 1, pages: frozen, libreMode: false, libreSnapshot: null })))
  assert.deepEqual(restored?.pages[0].logistiqueWorkshop, options)
  const pages = sheet(restored.pages[0])
  assert.deepEqual(pages.map(p => p.blocks[0].sourceBlockIndex), [0, 0, 1])
  assert.equal(pages[1].items[0].logistiqueWorkshopPage.fields.solution, options.edits.solution)
  assert.notEqual(pages[2].items[0].logistiqueWorkshopPage.fields.solution, options.edits.solution)
  assert(!validLogistiquePages([{ ...page, domain: 'logistique-afp' }]))
  assert(!validLogistiquePages([{ ...page, exerciseType: 'log-cfc-308-theorie' }]))
  for (const invalid of [{ format: 'pdf' }, { guided: 'oui' }, { edits: { script: 'test' } }, { edits: { title: 'a'.repeat(200) } }]) {
    assert(!validLogistiquePages([{ ...page, logistiqueWorkshop: invalid }]))
  }
})
