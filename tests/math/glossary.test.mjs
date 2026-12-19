import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

const require = createRequire(import.meta.url)
const { root, load } = require('../../scripts/gattegno-loader.cjs')
const { MATH_GLOSSARY_TOPICS } = load(root + '/src/math/glossary-topics.ts')
const { mathGlossaryBank, ALGEBRA_GLOSSARY, GEOMETRY_GLOSSARY, FORMES_VOCABULARY } = load(
  root + '/src/math/glossary-banks.ts',
)
const { GlossaryFigure } = load(root + '/src/components/math/GlossaryFigure.tsx')
const render = (id, legacyId) => renderToStaticMarkup(createElement(GlossaryFigure, { id, legacyId }))

test('chaque notion possède une définition et une illustration ou un exemple distinct dans son thème', () => {
  let total = 0
  for (const [topic, entries] of Object.entries(MATH_GLOSSARY_TOPICS)) {
    const bank = mathGlossaryBank('math-glossaire-' + topic)
    assert.equal(entries.length, bank.length)
    const visuals = new Set()
    for (const { figure, definition, term } of bank) {
      const html = render(figure)
      assert(term.trim() && definition.trim(), figure)
      assert.match(html, /class="glossary-(diagram|text-example)"/, figure)
      assert.doesNotMatch(html, /NaN|undefined|Infinity|\{[cg]\}|\/n/, figure)
      if (html.includes('<svg')) assert.match(html, /aria-label="[^"]+"/, figure)
      const drawing = html.slice(html.includes('</title>') ? html.indexOf('</title>') : 0)
      assert(!visuals.has(drawing), figure)
      visuals.add(drawing)
      total++
    }
  }
  assert(total >= 460)
})

test('les cartes des formes et les deux anciens glossaires restent illustrés', () => {
  for (const { id, figure } of [...ALGEBRA_GLOSSARY, ...GEOMETRY_GLOSSARY, ...mathGlossaryBank(FORMES_VOCABULARY)]) {
    assert(render(figure, id).length, id)
  }
})

test('les cases se lisent sur la même grille, avec un seul repère actif', () => {
  assert.match(render('reperage/ligne'), /width="72" height="18"/)
  assert.match(render('reperage/colonne'), /width="18" height="54"/)
  assert.match(render('reperage/case'), /width="18" height="18"/)
  assert.match(render('reperage/intersection'), /<circle cx="80" cy="37"/)
})

test('chaque thème actif propose son glossaire complet dans le générateur', () => {
  const { algebraTopics, geometryTopics, exerciseTypes } = load(root + '/src/math/catalog.ts')
  for (const { id: topic } of [...algebraTopics, ...geometryTopics]) {
    const id = 'math-glossaire-' + topic
    const type = exerciseTypes.find((type) => type.id === id && type.topic === topic)
    const bank = mathGlossaryBank(id)
    assert(bank?.length, topic)
    assert.equal(type?.preferredCount, bank.length, topic)
    assert.equal(type.maxCount, bank.length, topic)
  }
})
