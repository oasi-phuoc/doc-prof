import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import test from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

const { root, load } = createRequire(import.meta.url)('../../scripts/gattegno-loader.cjs')
const { ItemView } = load(root + '/src/components/ItemView.tsx')
const { defaultPage, exerciseTypeById, topicById } = load(root + '/src/math/catalog.ts')
const { applyType } = load(root + '/src/components/generator/page-helpers.ts')
const { buildPage } = load(root + '/src/math/generate.ts')

function question(id) {
  const type = exerciseTypeById[id]
  const config = { ...defaultPage(topicById[type.topic].domain), ...applyType(type), topic: type.topic, exerciseType: id }
  return buildPage(config, 52).items[0]
}

function draw(item, props = {}) {
  return renderToStaticMarkup(createElement(ItemView, {
    item, mathInstructions: true, index: 11, mode: 'questions', ...props,
  }))
}

test('le numéro apparaît une seule fois dans le cadre de réponse, également au corrigé', () => {
  for (const [frame, exercises] of Object.entries({
    'draft-pad': ['expressions-substituer', 'equations-simple', 'problemes-complexes', 'aires-disque',
      'puissances-effectuer-calculs', 'racines-operations'],
    'math-ruler-answer': ['grandeurs-lire-regle'],
    'pythagoras-work': ['pythagore-calculer-hypotenuse'],
    'numeracy-blank': ['nombres-compter-en-images', 'nombres-echanges-base-dix', 'nombres-jeu-de-lancers'],
    'picture-answer': ['denombrement-ecrire'],
  })) {
    for (const id of exercises) {
      const item = question(id)
      for (const mode of ['questions', 'answers']) {
        const html = draw(item, { mode, centerAlgebraNumber: true })
        assert.equal(html.match(/class="item-number"/g)?.length, 1, id)
        assert.match(html, new RegExp('class="' + frame + '[^>]*><span class="item-number">12[.]</span>'), id)
      }
    }
  }
})

test('les étiquettes personnalisées, les numéros masqués et les autres domaines restent distincts', () => {
  const item = question('aires-disque')
  assert.match(draw(item, { draftGrid: false, itemLabel: 'B' }), /draft-pad[^"]*plain[^>]*><span class="item-number">B\.<\/span>/)
  assert.doesNotMatch(draw(item, { hideNumber: true }), /class="item-number"/)
  assert.doesNotMatch(draw({ ...item, hideItemNumber: true }), /class="item-number"/)
  assert.match(draw(item, { mathInstructions: false }), /class="item-number">12\.<\/div><div class="item-content">/)
})
