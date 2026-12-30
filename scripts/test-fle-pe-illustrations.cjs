// Vérifie que le sujet choisi retrouve son illustration dans les deux versions de la fiche.
const assert = require('node:assert/strict')
const { existsSync } = require('node:fs')
const { test } = require('node:test')
const { createElement } = require('react')
const { renderToStaticMarkup } = require('react-dom/server')
const { root, load } = require('./gattegno-loader.cjs')
const get = name => load(root + '/src/fle/' + name)
const { writingBank, writingVersion } = get('ecriture/bank')
const { writingImage } = get('ecriture/a1/illustrations')
const { ScenarioPage } = get('scenarios/ScenarioPage')

for (const unit of ['portrait', 'caractere', 'descriptionLieu', 'dateInvitation', 'saisons', 'heureInvitation', 'a1-l03', 'buffet',
  'adresse', 'logements', 'a1-l04', 'a1-l05', 'reparateurs', 'pannes', 'a1-l06', 'qualites', 'voisinage', 'animaux']) {
  test('Production écrite illustrée en A1 · ' + unit, () => {
    const images = new Set()
    for (const [scenario, row] of writingBank(unit).entries()) {
      const image = writingImage(unit, row[0])
      if (!image && !row[7]) continue
      if (image) {
        assert.ok(!row[7], row[0] + ' a déjà un cadran')
        assert.ok(image[1].trim(), row[0])
        assert.ok(existsSync(root + '/public' + image[0]), image[0])
        assert.ok(!images.has(image[0]), image[0] + ' est utilisé deux fois')
        images.add(image[0])
      } else {
        const clock = '/lib/images/grammaire/fle/supports/horloge-' + row[7] + '.webp'
        assert.ok(existsSync(root + '/public' + clock), clock)
        images.add(clock)
      }
      for (const advanced of [false, true]) {
        const face = { unit, part: 'PE', options: { part: 'PE', scenario, advanced, ...writingVersion(unit) } }
        const html = renderToStaticMarkup(createElement(ScenarioPage, { face, level: 'A1', correction: false }))
        assert.ok(html.includes(image ? image[0] : 'fd-writing-clock'), row[0])
        assert.equal((html.match(/<img /g) ?? []).length, 1, row[0])
      }
    }
    assert.ok(images.size >= 10, unit + ' possède seulement ' + images.size + ' illustrations')
  })
}
