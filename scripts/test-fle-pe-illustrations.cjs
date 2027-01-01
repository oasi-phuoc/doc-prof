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

// Les numéros précédents identifient encore les scénarios, les sujets TCF et les réponses.
const { extraWriting, writtenChoices, dedicatedReplies } = get('documents')
const { initiatives } = get('documents/initiatives')
const { writtenPractice } = get('scenarios/production-practice')
const expressions = new Set()
for (const [unit, start] of Object.entries({ 'a1-l11': 41, boissons: 41, marche: 40, 'a1-l12': 40, viennoiseries: 40, patisseries: 40, recette: 41, monCorps: 40, monVisage: 40, 'a1-l13': 40, consultation: 40, symptomes: 40, soignants: 40, centres: 40, 'a1-l14': 40, medicaments: 40, soins: 40, blessures: 40, garde: 40, 'a1-l15': 40, itineraire: 40, lieuxVille: 40, 'a1-l16': 40, billets: 40, voiture: 40, autocar: 40, 'a1-l17': 40, bagages: 40, formalites: 40, 'a1-l18': 40, pension: 40, chambre: 40, paysages: 40, 'a1-l19': 40, meteo: 40, 'a1-l20': 40, musees: 40, lieuxCulturels: 40, artistes: 40 })) {
  test('Situation illustrée et conservation des anciens indices · ' + unit, () => {
    const choices = writtenChoices(unit, 'PE')
    const replies = dedicatedReplies(unit)
    const subjects = initiatives[unit]
    assert.equal(replies.length, 20)
    replies.forEach((reply, i) => assert.equal(extraWriting(unit, start - replies.length + i), reply))
    assert.equal(extraWriting(unit, 19), undefined)
    assert.ok(subjects.length >= 10)
    assert.equal(new Set(subjects.map(s => s.image[0])).size, subjects.length)
    subjects.forEach((subject, i) => {
      const scenario = start + i
      const { image: [src, alt], row } = subject
      assert.equal(extraWriting(unit, scenario), subject)
      assert.deepEqual(choices[scenario], { title: row[0], genre: 'situation' })
      assert.ok(alt && existsSync(root + '/public' + src), src)
      for (const value of row.slice(0, 7)) {
        assert.ok(value.trim() && !expressions.has(value), value)
        expressions.add(value)
      }
      for (const advanced of [false, true]) {
        const face = { unit, part: 'PE', options: { part: 'PE', scenario, advanced } }
        const render = correction => renderToStaticMarkup(createElement(ScenarioPage, { face, level: 'A1', correction }))
        const sheet = render(false)
        const answer = render(true)
        const model = row[advanced ? 6 : 4]
        assert.deepEqual(writtenPractice(face).select()[0], row)
        for (const html of [sheet, answer]) {
          assert.ok(html.includes(src) && html.includes(alt), row[0])
          assert.equal((html.match(/<img /g) ?? []).length, 1)
          assert.ok(html.includes(row[advanced ? 2 : 1]), row[0])
          assert.ok(html.replace(/<[^>]*>/g, '').includes(row[advanced ? 5 : 3]), row[0])
        }
        assert.ok(!sheet.includes(model) && answer.includes(model), row[0])
        assert.ok(!answer.includes(row[advanced ? 4 : 6]), row[0])
      }
    })
  })
}
