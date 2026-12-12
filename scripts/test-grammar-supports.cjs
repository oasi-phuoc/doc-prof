const assert = require('node:assert/strict')
const fs = require('node:fs')
const { createHash } = require('node:crypto')
const { load, root } = require('./gattegno-loader.cjs')
const { GRAMMAIRE_TOPICS } = load(root + '/src/grammaire/catalog.ts')
const { GRAMMAR_CO_BANK } = load(root + '/src/grammaire/exercises/co-bank.ts')
const {
  grammarChosenSupport, grammarSkillGroups, grammarSkillGroupForType, grammarSkillSupports,
  grammarSupportKey, grammarTypeForMenu,
} = load(root + '/src/grammaire/exercises/skill-banks.ts')
const { typeMenuChoicesForBlock } = load(root + '/src/components/generator/generator-derived.ts')
const { applyType } = load(root + '/src/components/generator/page-helpers.ts')
const { grammarSupportChange } = load(root + '/src/components/generator/GrammarSupportPicker.tsx')
const { tryGenerateGrammaireBlock } = load(root + '/src/grammaire/generate.ts')
const { generateGrammarSelection, canRerollGrammarSelection } = load(root + '/src/grammaire/curriculum/generate.ts')
const { grammarBankFor } = load(root + '/src/grammaire/curriculum/registry.ts')
const { buildFicheRecipe, parseFicheRecipe } = load(root + '/src/fiches/recipe.ts')
const { convertRecipe } = load(root + '/src/interactive/domain/convert.ts')
const { blockFromPage, pageAsConfig } = load(root + '/src/math/page-model.ts')

const audioIds = new Set()
for (const { id: topic } of GRAMMAIRE_TOPICS) {
  const groups = grammarSkillGroups(topic)
  assert.equal(new Set(groups.map(group => group.skill)).size, groups.length)
  for (const group of groups) {
    const options = grammarSkillSupports(group)
    const keys = options.flatMap(({ source, supports }) => supports.map(support => grammarSupportKey(source, support)))
    assert.equal(keys.length, new Set(keys).size)
    assert(keys.length > 0)
    for (const { source, supports } of options) {
      const block = { topic, exerciseType: source.type.id }
      const choices = typeMenuChoicesForBlock('grammaire', block)
      assert.equal(choices.filter(type => type.id === group.menuType.id).length, 1)
      assert(!choices.some(type => type.id === source.type.id))
      assert.equal(grammarSkillGroupForType(topic, source.type.id), group)
      assert(grammarTypeForMenu(topic, group.menuType.id, source.subthemeId))
      supports.forEach(support => {
        if (support.kind === 'audio') audioIds.add(support.id)
      })
    }
  }
}
assert.equal(audioIds.size, GRAMMAR_CO_BANK.filter(entry => entry.audioChecked).length)

const save = pages => parseFicheRecipe(JSON.parse(JSON.stringify(buildFicheRecipe({
  pages, seed: 109, institutional: {}, evalMode: false, pointsPerQuestion: 1, libreMode: false, libreSnapshot: null,
}))))
const theme = 'gram-se-presenter'
const bySkill = skill => grammarSkillGroups(theme).find(group => group.skill === skill)
const base = { domain: 'grammaire', topic: theme, difficulty: 'facile', count: 4, columns: 1 }
const select = (block, row, entry) => ({ ...block, ...grammarSupportChange(block, row.source, entry) })

const audioRows = grammarSkillSupports(bySkill('CO'))
const initialAudio = { ...base, ...applyType(audioRows[0].source.type) }
const familyAudio = audioRows.find(row => row.source.subthemeId === 'famille')
const chosenAudio = familyAudio.supports.at(-1)
const listening = select(initialAudio, familyAudio, chosenAudio)
assert.equal(listening.grammarCoAudioId, chosenAudio.id)
assert.equal(listening.grammarCoLevel, chosenAudio.level)
const listeningBlock = tryGenerateGrammaireBlock(listening, 109)
const renderedAudio = listeningBlock.items.find(item => item.tcf?.kind === 'support')?.tcf.exercise
assert.equal(renderedAudio.id, chosenAudio.id)
assert.deepEqual(renderedAudio.support, chosenAudio.entry.exercise.support)
assert.equal(listeningBlock.bankQuestionCap, chosenAudio.entry.exercise.questions.length)
assert.equal(save([listening]).pages[0].grammarCoAudioId, chosenAudio.id)
const listeningPair = save([{ ...initialAudio, extraBlocks: [blockFromPage(listening)] }]).pages[0]
assert.equal(pageAsConfig(listeningPair, listeningPair.extraBlocks[0]).grammarCoAudioId, chosenAudio.id)

for (const skill of ['CE', 'PE', 'PO']) {
  const group = bySkill(skill)
  const options = grammarSkillSupports(group)
  const first = options[0]
  const other = options.at(-1)
  const original = { ...base, ...applyType(first.source.type) }
  const support = other.supports.at(-1)
  const page = select(original, other, support)
  assert.equal(grammarChosenSupport(page, options), grammarSupportKey(other.source, support))
  assert.equal(grammarSkillGroupForType(theme, page.exerciseType), group)
  assert.equal(generateGrammarSelection(page, 109).questions[0].id, support.id)
  assert.equal(generateGrammarSelection(page, 251).questions[0].id, support.id)
  const restored = save([page]).pages[0]
  assert.equal(restored.grammarSupportId, support.id)
  assert.deepEqual(generateGrammarSelection(restored, 109), restored.grammarSnapshot)
  assert(!canRerollGrammarSelection(restored.grammarSnapshot, restored))
  const generated = tryGenerateGrammaireBlock(restored, 109)
  if (skill === 'CE') {
    const document = restored.grammarSnapshot.questions[0].unit
    assert.equal(generated.items.filter(item => item.grammar.readingPart.kind === 'question').length, document.questions.length)
  }
  const multiBlock = save([{ ...initialAudio, extraBlocks: [blockFromPage(page)] }]).pages[0]
  const restoredExtra = pageAsConfig(multiBlock, multiBlock.extraBlocks[0])
  assert.equal(restoredExtra.grammarSupportId, support.id)
  assert.equal(generateGrammarSelection(restoredExtra, 10116).questions[0].id, support.id)
  const unpinned = select(restored, other)
  assert.equal(unpinned.grammarSupportId, undefined)
  assert.equal(JSON.parse(generateGrammarSelection(unpinned, 109).requestKey).support, undefined)
  assert.throws(() => generateGrammarSelection({ ...page, grammarSupportId: 'support-retiré' }, 109),
    error => error.code === 'GRAMMAR_SUPPORT_UNAVAILABLE')
}

const oralVisual = grammarSkillSupports(grammarSkillGroups('gram-present').find(group => group.skill === 'PO'))
  .find(row => row.source.type.id.endsWith('po-sequence'))
const sequence = oralVisual.supports.at(-1)
const visualPage = select({ ...base, topic: 'gram-present', ...applyType(oralVisual.source.type) }, oralVisual, sequence)
const visual = tryGenerateGrammaireBlock(save([visualPage]).pages[0], 109).items[0].tcf.exercise
assert.equal(visual.scene, sequence.label)
assert.equal(visual.support.images.length, 4)

const identityType = 'gram-ex-a1-po-images'
const identityRow = grammarSkillSupports(bySkill('PO')).find(row => row.source.type.id === identityType)
const identityBase = { ...base, ...applyType(identityRow.source.type) }
const identityManifest = require('../docs/grammaire/implementation/po-illustree/po-illustree-a1-medias.json')
for (const subject of identityManifest.sujets) {
  const support = identityRow.supports.find(candidate => candidate.id === subject.id)
  assert(support, subject.id)
  assert.equal(support.label, subject.titre)
  const recipe = save([select(identityBase, identityRow, support)])
  const page = recipe.pages[0]
  const unit = page.grammarSnapshot.questions[0].unit
  assert.equal(page.grammarSupportId, subject.id)
  assert.equal(unit.id, subject.id)
  assert.equal(unit.mode, 'oral')
  assert.equal(unit.answers.length, 2)
  assert.deepEqual(unit.imageSupports.map(image => image.sha256), subject.images.map(image => image.sha256))
  const [question] = convertRecipe(recipe).questions
  assert.equal(question.compatibility, 'teacher-led')
  assert.deepEqual(question.grammarImages, unit.imageSupports)
  assert(!('answer' in question) && !('model' in question))
  for (const image of unit.imageSupports) {
    const bytes = fs.readFileSync(root + '/public' + image.src)
    assert.equal(createHash('sha256').update(bytes).digest('hex'), image.sha256)
    assert.deepEqual(bytes, fs.readFileSync(root + '/public' + image.source.path))
  }
}
for (const subject of identityManifest.sujetsEnCours ?? []) {
  assert(!identityRow.supports.some(candidate => candidate.id === subject.id), subject.id)
}
const previousIdentity = grammarBankFor(identityType, 'A1', 'a1-po-images-2026-11-21.1')
const previousIdentityPage = save([{
  ...identityBase,
  grammarBankRevision: previousIdentity.revision,
  grammarSupportId: previousIdentity.units[0].id,
  count: 1,
}]).pages[0]
assert.deepEqual(previousIdentityPage.grammarSnapshot.questions[0].unit, previousIdentity.units[0])

const illustratedA2Manifest = require('../docs/grammaire/implementation/po-illustree/po-illustree-a2-lot-100.json')
for (const subject of illustratedA2Manifest.sujets) {
  const bank = grammarBankFor(subject.banque, 'A2')
  const group = grammarSkillGroups(bank.topic).find(({ skill }) => skill === 'PO')
  const row = grammarSkillSupports(group).find(({ source }) => source.type.id === subject.banque)
  const support = row.supports.find(candidate => candidate.id === subject.id)
  assert(support, subject.id)
  assert.equal(support.label, subject.titre)
  const recipe = save([select({ ...base, topic: bank.topic, ...applyType(row.source.type) }, row, support)])
  const { unit } = recipe.pages[0].grammarSnapshot.questions[0]
  assert.equal(unit.id, subject.id)
  assert.equal(unit.imageSupports.length, 1)
  const [image] = unit.imageSupports
  assert.equal(image.src, subject.image.src)
  assert.equal(createHash('sha256').update(fs.readFileSync(root + '/public' + image.src)).digest('hex'), image.sha256)
  const [question] = convertRecipe(recipe).questions
  assert.equal(question.compatibility, 'teacher-led')
  assert.deepEqual(question.grammarImages, unit.imageSupports)
}
assert.equal(new Set(illustratedA2Manifest.sujets.map(({ id }) => id)).size, 100)

console.log(`Grammaire · ${GRAMMAIRE_TOPICS.length} thèmes, ${audioIds.size} audios, choix CE/PE/PO, questions et réouverture vérifiés.`)
