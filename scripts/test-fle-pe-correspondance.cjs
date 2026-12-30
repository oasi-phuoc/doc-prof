// Contrôle les deux versions des réponses A1 à partir des choix réellement proposés.
const assert = require('node:assert/strict')
const { createElement } = require('react')
const { renderToStaticMarkup } = require('react-dom/server')
const { root, load } = require('./gattegno-loader.cjs')
const get = name => load(root + '/src/fle/' + name)
const { extraWriting, writtenChoices } = get('documents')
const { ScenarioPage } = get('scenarios/ScenarioPage')
const { writtenPractice } = get('scenarios/production-practice')
const units = [
  'a1-l11', 'boissons', 'marche',
  'a1-l12', 'viennoiseries', 'patisseries', 'recette',
  'monCorps', 'monVisage', 'a1-l13', 'consultation', 'symptomes', 'soignants', 'centres',
  'a1-l14', 'medicaments', 'soins', 'blessures', 'garde',
  'a1-l15', 'itineraire', 'lieuxVille',
  'a1-l16', 'billets', 'voiture', 'autocar',
  'a1-l17', 'bagages', 'formalites',
  'a1-l18', 'pension', 'chambre', 'paysages', 'meteo',
]
const prompts = new Set(), models = new Set()
for (const unit of units) {
  const items = writtenChoices(unit, 'PE')
  for (const format of ['mail', 'sms']) {
    const titles = new Set()
    items.forEach(({ title, genre }, scenario) => {
      if (genre !== format) return
      const { row, from } = extraWriting(unit, scenario)
      if (row[3] === row[5]) return // La banque TCF propose une seule version.
      const label = unit + ' · ' + title
      assert.ok(from?.trim() && !titles.has(title), label)
      titles.add(title)
      for (const advanced of [false, true]) {
        const face = { unit, part:'PE', options:{ part:'PE', scenario, advanced } }
        const source = row[advanced ? 2 : 1], instruction = row[advanced ? 5 : 3], model = row[advanced ? 6 : 4]
        assert.ok(source.trim() && !prompts.has(source), label)
        assert.ok(model.trim() && !models.has(model), label)
        prompts.add(source)
        models.add(model)
        assert.deepEqual(writtenPractice(face).select()[0], row, label)
        const render = correction => renderToStaticMarkup(createElement(ScenarioPage, { face, level:'A1', correction }))
        const pupil = render(false), key = render(true)
        assert.ok(pupil.includes('data-format="' + genre + '"') && pupil.includes(from), label)
        assert.ok(pupil.replace(/<[^>]+>/g, '').includes(instruction), label)
        assert.ok(pupil.includes(source) && !pupil.includes(model), label)
        assert.ok(key.includes(model) && !key.includes(row[advanced ? 4 : 6]), label)
      }
    })
    assert.ok(titles.size >= 10, unit + ' · ' + format)
  }
}
console.log(units.length, 'sous-thèmes A1,', prompts.size, 'versions avec corrigé')
