// Contrôle le bouton de régénération, y compris les questions des pages de suite.
const assert = require('node:assert/strict')
const React = require('react')
const { renderToStaticMarkup } = require('react-dom/server')
const { load, root } = require('./gattegno-loader.cjs')
const src = path => load(root + '/src/' + path + '.ts')
const { defaultPage, typesForTopic, topicsForDomain } = src('math/catalog')
const { applyType } = src('components/generator/page-helpers')
const { mathTopicVariants } = src('components/generator/math-topic-variants')
const { buildWorksheets } = src('math/generate')
const { liveEditorProfile, hasFlatRegeneration } = src('components/generator/libre/profiles')
const { useGenerateActions } = src('components/generator/useGenerateActions')
const { blockItemsForConfig } = src('components/generator/sheet-items')
const seed = 583192
src('math/rng').randomSeed = () => 9171234

function refresh(page, worksheets, libreMode) {
  let updated = [page]
  function Fixture() {
    const actions = useGenerateActions({
      pages: [page], activeBlock: page, worksheets, previewWorksheets: worksheets, previewSource: null,
      seed, pageIndex: 0, safeBlockIndex: 0, libreMode, evalMode: false,
      setPages: change => { updated = change(updated) }, setMode() {}, setBlockIndex() {},
    })
    actions.regenerateBlock(0)
    return null
  }
  renderToStaticMarkup(React.createElement(Fixture))
  return buildWorksheets(updated, seed)
}

function questions(sheets) {
  return blockItemsForConfig(sheets, 0, 0).items
    .filter(item => !(item.pictureMath?.kind === 'pyramid' && item.pictureMath.example))
    .map(({ libreId, libreLocked, hideItemNumber, points, noPoints, ...item }) => JSON.stringify(item))
}

const types = new Set()
let checked = 0
for (const domain of ['algèbre', 'géométrie']) {
  const defaults = defaultPage(domain)
  for (const { id: topic } of topicsForDomain(domain)) for (const type of typesForTopic(topic)) {
    const profile = liveEditorProfile(domain, type.id, 'a4-portrait')
    if (profile === 'theorie') continue
    for (const variant of mathTopicVariants(type.id)) {
      const page = { ...defaults, ...applyType(type, defaults), domain, topic, ...variant }
      const sheets = buildWorksheets([page], seed)
      const before = questions(sheets)
      if (!before.length) continue
      for (const libre of hasFlatRegeneration(profile) ? [false, true] : [false]) {
        const after = questions(refresh(page, sheets, libre))
        const scenario = JSON.stringify({ type: type.id, variant, libre })
        assert.equal(after.length, before.length, scenario)
        before.forEach((question, index) => assert.notEqual(question, after[index], scenario + ' — question ' + (index + 1)))
        types.add(type.id)
        checked++
      }
    }
  }
}
console.log(`${types.size} types, ${checked} configurations contrôlées.`)
