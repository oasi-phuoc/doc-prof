import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { test } from 'node:test'
import { dossierMaths } from '../../scripts/logistique-dossier-maths.mjs'

const require = createRequire(import.meta.url)
const fixture = require('./fixture.json')

// A new guided section is a heading and its list. Compare all original course content
// independently of those additions, including the order and placement of the diagrams.
function originalCourse(blocks) {
  return blocks.filter((block, i) => !block.logistiqueGuide && !(block.kind === 'heading' && blocks[i + 1]?.logistiqueGuide))
}
const palletPhoto = require('../../docs/logistique/preparation/306-v004.json').visuals[0]
const illustratedRevisions = new Map([
  ['105', require('../../docs/logistique/preparation/105-v004.json')],
  ['405', { ...require('../../docs/logistique/preparation/405-v005.json'),
    visuals: [...require('../../docs/logistique/preparation/405-v004.json').visuals,
      ...require('../../docs/logistique/preparation/405-v005.json').visuals],
    summaryVisuals: [...require('../../docs/logistique/preparation/405-v004.json').summaryVisuals,
      ...require('../../docs/logistique/preparation/405-v005.json').summaryVisuals] }],
  ['406', require('../../docs/logistique/preparation/406-v004.json')],
  ['408', require('../../docs/logistique/preparation/408-v006.json')],
  ['503', require('../../docs/logistique/preparation/503-v004.json')],
  ['504', require('../../docs/logistique/preparation/504-v004.json')],
  ['601', require('../../docs/logistique/preparation/601-v004.json')],
  ['602', require('../../docs/logistique/preparation/602-v004.json')],
  ['603', require('../../docs/logistique/preparation/603-v004.json')],
  ['604', require('../../docs/logistique/preparation/604-v004.json')],
  ['605', require('../../docs/logistique/preparation/605-v004.json')],
  ['606', require('../../docs/logistique/preparation/606-v004.json')],
  ['607', require('../../docs/logistique/preparation/607-v004.json')],
  ...['804', '805', '806', '807', '808', '809'].map((code) =>
    [code, require(`../../docs/logistique/preparation/${code}-v004.json`)]),
])
const { load, root } = require('../../scripts/gattegno-loader.cjs')
const catalog = load(root + '/src/logistique/catalog.ts')
const { generateLogistique, logistiqueDocumentTitle, logistiqueHasFalc, logistiqueHasTheoryOption, logistiqueHasSummary,
  logistiqueQuestionItems, logistiqueQuestionPhotos } = load(root + '/src/logistique/generate.ts')
const { assignLogistiqueReplacement, availableLogistiqueQuestions, logistiqueReplacementChoices,
  retainLogistiqueQuestions, newLogistiqueQuestion, reviewableLogistiqueAnswer,
  drawLogistiqueToPoints, fillLogistiqueEvaluation, redrawLogistiqueEvaluation, logistiqueRemainingSlots } = load(root + '/src/logistique/libre.ts')
const { buildPage } = load(root + '/src/math/generate.ts')
const { initialLogistiqueStory, allocateLogistiquePoints, applyLogistiqueStoryChange, logistiqueDuration,
  logistiqueStoryVariant, validLogistiqueStory } = load(root + '/src/logistique/evaluation.ts')
const { initialInventoryStory } = load(root + '/src/logistique/inventory-story.ts')
const { initialDispatchStory } = load(root + '/src/logistique/dispatch-story.ts')
const { initialWeighingStory, initialReturnsStory, weighingStoryModules, returnsStoryModules } = load(root + '/src/logistique/receiving-stories.ts')
const { editLogistiqueGaps, logistiqueGapDistractors, validLogistiqueGaps } = load(root + '/src/logistique/gaps.ts')
const { logistiqueCasePoints, validLogistiqueExerciseTable } = load(root + '/src/logistique/tables.ts')
const { freezeLogistiquePages, validLogistiquePages } = load(root + '/src/logistique/recipe.ts')
const { canReuseLogistiqueEvaluation, reuseLogistiqueEvaluation } = load(root + '/src/logistique/model.ts')
const { parseFicheRecipe } = load(root + '/src/fiches/recipe.ts')
const { currentLogistiquePublication, logistiquePublications } = load(root + '/src/logistique/approved-banks.ts')
const { splitLogistiquePages } = load(root + '/src/logistique/pagination.ts')
const { blockItemsForConfig } = load(root + '/src/components/generator/sheet-items.ts')
const { pageForA5Half } = load(root + '/src/components/generator/sheet-format.ts')
const { applyLogistiqueWording } = load(root + '/src/logistique/wording.ts')
const { LOGISTIQUE_CORRECT_PHOTO, LOGISTIQUE_DISTRACTOR_PHOTO } = load(root + '/src/logistique/visual-exercises.ts')
const { logistiqueArchiveImageAlias, logistiqueRasterImagePath } = load(root + '/src/logistique/archive-images.ts')

function config(diploma, module, kind) {
  const tag = diploma.toLowerCase()
  return {
    domain: 'logistique-' + tag,
    topic: `log-${tag}-theme-${module[0]}00`,
    exerciseType: `log-${tag}-${module}-${kind}`,
    count: 1,
    columns: 1,
  }
}

test('le tirage au barème optimise le total sous le plafond, conserve les choix et respecte les quotas', () => {
  const page = { ...config('AFP', '306', 'verification'), domain: 'logistique-eva',
    logistiqueSelection: { modules: ['306', '308'], quantities: { 306: 2, 308: 2 } } }
  const type = catalog.logistiqueType(page.exerciseType)
  const question = (id, module, points, prompt = id) => ({
    layout: 'text', prompt, answer: id, points, logistiqueSource: { id, module, revision: 'v1' },
  })
  const manual = { ...question('choisie', '306', 2), logistiqueManual: true, libreId: 'place-1' }
  const occupied = question('autre-activité', '308', 4.5, 'Une question déjà utilisée')
  const pool = [question('longue', '306', 5), question('courte', '306', 2.5), question('milieu', '308', 3),
    question('petite', '308', 1.5), question('autre-version', '308', 4.5, occupied.prompt)]
  const draw = (maximum) => drawLogistiqueToPoints(page, type, [manual], pool, [occupied], maximum, 1, 42)
  const exact = draw(6)
  assert.equal(exact.total, 6)
  assert.equal(exact.items[0], manual)
  assert.deepEqual(new Set(exact.items.slice(1).map(({ logistiqueSource }) => logistiqueSource.id)), new Set(['courte', 'petite']))
  assert.equal(draw(5.5).total, 5)
  assert.deepEqual(draw(1.5), { error: 'protected' })
})

test('compléter des places libres conserve les places occupées et signale un quota impossible', () => {
  const page = { ...config('CFC', '306', 'verification'), domain: 'logistique-eva', count: 3 }
  const [question] = generateLogistique(page, 42).items
  const result = fillLogistiqueEvaluation(page, [question], 91)
  assert.equal(result.items.length, 3)
  assert.equal(result.items[0], question)
  assert.equal(new Set(result.items.map(({ logistiqueSource }) => logistiqueSource.id)).size, 3)
  assert(fillLogistiqueEvaluation({ ...page, count: 300, logistiqueSelection: { modules: ['306'], quantities: { 306: 300 } } },
    [question], 91).missing > 0)
})

test('le catalogue propose les types généraux et les activités d’Option Distribution', () => {
  for (const [diploma, themes, modules] of [['CFC', 9, 91], ['AFP', 7, 63]]) {
    const domain = 'logistique-' + diploma.toLowerCase()
    const topics = catalog.logistiqueTopics.filter((topic) => topic.domain === domain)
    const subthemes = topics.flatMap((topic) => catalog.logistiqueSubthemes(topic.id))
    assert.equal(topics.length, themes)
    assert.equal(subthemes.length, modules)
    for (const subtheme of subthemes) {
      const first = catalog.logistiqueTypeForSubtheme(subtheme.id, '')
      assert.deepEqual(catalog.logistiqueTypeChoices(subtheme.topic, first.id).map((type) => type.kind),
        subtheme.distributionOption ? ['theorie', 'atelier', 'situation'] : ['objectifs-apercu', 'theorie', 'atelier', 'maths', 'verification', 'situation', 'glossaire'])
    }
  }
  assert.equal(new Set(catalog.logistiqueTypes.map((type) => type.id)).size, 1034)
  for (const code of ['501', '506', '604', '612', '702', '705', '805', '807', '901', '902']) {
    assert.equal(catalog.logistiqueType(`log-afp-${code}-theorie`), undefined)
  }
})

test('le domaine Évaluation réutilise les banques des deux diplômes et garde un seul diplôme par fiche', () => {
  const { canAccessLogistiquePq, logistiqueAccessDomains } = load(root + '/src/logistique/domains.ts')
  assert.deepEqual(logistiqueAccessDomains('logisitique-afp, logisitique-cfc, logisitique-Eva, algèbre'),
    ['logistique-afp', 'logistique-cfc', 'logistique-eva', 'logistique-pq'])
  assert.deepEqual(logistiqueAccessDomains('algèbre'), [])
  for (const account of ['admin', 'log']) assert.equal(canAccessLogistiquePq(account), true, account)
  for (const account of ['full', 'partial', null]) assert.equal(canAccessLogistiquePq(account), false, String(account))
  assert.equal(catalog.logistiqueEvaluationType('CFC', 'log-afp-405-theorie').id, 'log-cfc-405-maths')
  const forEvaluation = (diploma, kind) => ({ ...config(diploma, '308', kind), domain: 'logistique-eva' })
  const afp = forEvaluation('AFP', 'maths')
  const cfc = forEvaluation('CFC', 'maths')
  assert(!validLogistiquePages([afp, cfc]))
  assert(!validLogistiquePages([{ ...afp, extraBlocks: [cfc] }]))
  assert(!validLogistiquePages([forEvaluation('AFP', 'theorie')]))
  for (const page of [afp, cfc]) {
    assert(validLogistiquePages([page]))
    assert(generateLogistique(page, 7).items.length > 0)
    assert.equal(logistiqueDocumentTitle([page]), 'Évaluation : module 308')
  }
})

test('les références actives séparent objectifs, aperçu et théorie illustrée sans modifier les anciennes recettes', () => {
  for (const type of catalog.logistiqueTypes.filter(({ kind }) => kind === 'theorie')) {
    const theoryPage = config(type.diploma, type.module, type.kind)
    const introPage = config(type.diploma, type.module, 'objectifs-apercu')
    if (!catalog.logistiqueType(introPage.exerciseType)) continue
    const theory = generateLogistique(theoryPage, 7).items.map((item) => item.theoryBlock)
    const intro = generateLogistique(introPage, 7).items.map((item) => item.theoryBlock)
    assert.equal(validLogistiquePages(freezeLogistiquePages([introPage])), true, type.id)
    assert(intro.some((block) => block.kind === 'heading' && /^Objectifs/.test(block.text)), type.id)
    assert(intro.some((block) => block.kind === 'heading' && /^Aperçu/.test(block.text)), type.id)
    assert.doesNotMatch(JSON.stringify(intro), /EnterSite|ASFL|SVBL|"text":"Source"/i, type.id)
    assert(!theory.some((block) => block.kind === 'heading' && /^(?:Objectifs du module|Aperçu)/.test(block.text)), type.id)
    const figureCount = theory.reduce((count, block) => count + (block.kind === 'image-row' ? block.cells.length : Number(block.kind === 'image')), 0)
    assert(figureCount >= 2, type.id)
  }
  const historical = { ...config('AFP', '105', 'theorie'), logistiqueBankRevision: 'logistique-105-v001' }
  assert.equal(freezeLogistiquePages([historical])[0].logistiqueBankRevision, historical.logistiqueBankRevision)
  assert.equal(generateLogistique(historical, 7).items.length, 98)
})

test('tous les types proposés des modules CFC et AFP disposent de contenu à générer', () => {
  for (const type of catalog.logistiqueTypes) {
    const page = config(type.diploma, type.module, type.kind)
    assert(generateLogistique(page, 20261127).items.length > 0, type.id)
  }
})

test('les glossaires de manutention incluent leurs nouveaux termes dans les deux diplômes', () => {
  const modules = [['306', 'Box-palette', 34], ['407', 'Diagramme de capacité', 22], ['409', 'AutoStore', 27], ['410', 'Palonnier', 23]]
  for (const diploma of ['CFC', 'AFP']) {
    for (const [code, term, count] of modules) {
      const page = config(diploma, code, 'glossaire')
      const blocks = generateLogistique(page, 7).items.map(({ theoryBlock }) => theoryBlock.text)
      assert.equal(blocks.length, count)
      assert(blocks.some((text) => text.startsWith(`{g}${term}{/g} — `)))
      assert.equal(new Set(blocks.map((text) => text.split('{/g}')[0])).size, count)
      const historical = { ...page, logistiqueBankRevision: 'logistique-theorie-306-v004' }
      const before = generateLogistique(historical, 7).items.map(({ theoryBlock }) => theoryBlock.text)
      assert.equal(before.length, 12)
      assert(before.every((text) => blocks.includes(text)))
    }
  }
})

test('chaque notion de glossaire a son propre visuel et garde la définition de la recette', () => {
  let combinations = 0
  for (const type of catalog.logistiqueTypes.filter(({ kind }) => kind === 'glossaire')) {
    const page = config(type.diploma, type.module, type.kind)
    const { items } = generateLogistique(page, 7)
    const previous = generateLogistique({ ...page, logistiqueBankRevision: 'logistique-textes-a-trous-v006' }, 7)
    const figures = items.filter((item) => item.logistiqueGlossaryFigure)
    const unit = currentLogistiquePublication.units.find((entry) =>
      entry.kind === 'glossaire' && entry.module === type.module)
    assert.equal(figures.length, items.length, type.id)
    assert.equal(figures.length, Object.keys(unit.illustrations).length, type.id)
    assert.equal(new Set(figures.map(({ logistiqueGlossaryFigure }) => logistiqueGlossaryFigure.src)).size, items.length, type.id)
    const preserved = new Set(items.map(({ theoryBlock }) => theoryBlock.text))
    assert(previous.items.every(({ theoryBlock }) => preserved.has(theoryBlock.text)), type.id)
    assert(previous.items.every((item) => item.logistiqueGlossaryFigure && item.logistiqueGlossaryEntry), type.id)
    for (const { theoryBlock, logistiqueGlossaryEntry, logistiqueGlossaryFigure } of figures) {
      const term = theoryBlock.text.match(/^\{g\}(.+?)\{\/g\}/)?.[1]
      const { src, alt } = logistiqueGlossaryFigure
      assert(alt && src.endsWith('.webp') && existsSync(root + '/public/' + src.replace(/^\//, '')), term)
      assert(/\/(?:commun|glossaire)\//.test(src) || src.includes('/' + type.diploma.toLowerCase() + '/'), type.id)
      assert(src.endsWith(unit.illustrations[term].src), term)
      assert.equal(logistiqueGlossaryEntry?.term, term)
      assert(logistiqueGlossaryEntry?.definition.trim().length, term)
    }
    combinations += 1
  }
  assert.equal(combinations, 143)
  assert.equal(currentLogistiquePublication.units.filter(({ kind }) => kind === 'glossaire')
    .reduce((sum, { illustrations }) => sum + Object.keys(illustrations).length, 0), 1170)
})

test('la version des résumés illustrés v124 reste distincte du cours et figée dans les recettes', () => {
  const revision = 'logistique-ancienne-banque-v124'
  const publication = logistiquePublications.find((entry) => entry.revision === revision)
  const publishedTheories = publication.units.filter((unit) => unit.kind === 'theorie' && unit.summaryBlocks)
  assert.equal(publishedTheories.length, 80)
  assert.equal(new Set(publishedTheories.map(({ module }) => module)).size, 80)
  const images = (blocks) => blocks.flatMap((block) => block.kind === 'image' ? [block] : block.kind === 'image-row' ? block.cells : [])
  const textBlocks = (blocks) => blocks.filter((block) => block.kind !== 'image' && block.kind !== 'image-row')
  for (const { module: code, approvedFor } of publishedTheories) {
    for (const diploma of approvedFor) {
      const full = { ...config(diploma, code, 'theorie'), logistiqueBankRevision: revision }
      const [summary] = freezeLogistiquePages([{ ...full, logistiqueTheoryView: 'resume' }])
      assert(logistiqueHasSummary(full.exerciseType, revision))
      assert(validLogistiquePages([summary]))
      assert.equal(summary.logistiqueTheoryView, 'resume')
      const blocks = generateLogistique(summary, 7).items.map((item) => item.theoryBlock)
      const fullBlocks = generateLogistique(full, 7).items.map((item) => item.theoryBlock)
      assert(blocks.length < fullBlocks.length)
      for (const [view, version] of [[summary, blocks], [full, fullBlocks]]) {
        const baseline = { ...view, logistiqueBankRevision: 'logistique-theories-projets-v002' }
        const previous = generateLogistique(baseline, 7).items.map((item) => item.theoryBlock)
        const figures = images(version)
        assert(figures.length > images(previous).length, `${diploma} ${code}`)
        assert(figures.every((figure) => figure.src.endsWith('.webp') && figure.alt && figure.caption), `${diploma} ${code}`)
        if (code !== '101') {
          const plan = illustratedRevisions.get(code)
          const additions = code === '306' ? [palletPhoto] :
            (view.logistiqueTheoryView === 'resume' ? plan?.summaryVisuals : undefined) ?? plan?.visuals ?? []
          const referenceRevision = code === '408' ? 'logistique-dangers-entrepot-illustres-v043'
            : code === '602' ? 'logistique-ancienne-banque-v088'
            : ['105', '405'].includes(code) ? 'logistique-pictogrammes-sgh-v033' : undefined
          const retained = referenceRevision
            ? generateLogistique({ ...view, logistiqueBankRevision: referenceRevision }, 7).items
              .map(({ theoryBlock }) => theoryBlock)
            : version
          for (const addition of code === '306' ? [] : additions) {
            const position = retained.findIndex((block) => addition.cells
              ? block.kind === 'image-row' && block.label === addition.label
              : block.kind === 'image' && block.src.endsWith(addition.file))
            assert(position > 0, `${diploma} ${code} ${addition.file ?? addition.label}`)
            if (addition.prose) {
              const paragraphs = addition.prose.split(/\n\s*\n/)
              assert.deepEqual(retained.slice(position + 1, position + 1 + paragraphs.length).map(({ text }) => text), paragraphs)
            }
            if (addition.logistiquePlacement) assert.equal(retained[position].logistiquePlacement, addition.logistiquePlacement)
          }
          const insertedText = new Set(additions.flatMap(({ prose }) => prose?.split(/\n\s*\n/) ?? []))
          const originalText = textBlocks(retained).filter((block) => !insertedText.has(block.text))
          assert.deepEqual(originalText, textBlocks(previous), `${diploma} ${code}`)
        }
      }
      const historical = { ...full, logistiqueBankRevision: 'logistique-901-v001' }
      assert(!logistiqueHasSummary(full.exerciseType, historical.logistiqueBankRevision))
      assert(generateLogistique(historical, 7).items.some(({ theoryBlock }) =>
        theoryBlock?.src?.endsWith('-archive.webp') && existsSync(`${root}/public${theoryBlock.src}`)))
      assert(!validLogistiquePages([{ ...historical, logistiqueTheoryView: 'resume' }]))
    }
  }
  assert(!validLogistiquePages([{ ...config('AFP', '101', 'maths'), logistiqueTheoryView: 'resume' }]))
})

function validateReviewedTheorySummaries(previousRevision, revision, expectedCounts, registerPath) {
  const previous = logistiquePublications.find((entry) => entry.revision === previousRevision)
  const publication = logistiquePublications.find((entry) => entry.revision === revision)
  const changes = publication.units.filter((unit, index) => unit !== previous.units[index])
  assert.deepEqual(changes.map(({ module }) => module).sort(), Object.keys(expectedCounts).sort())
  const register = readFileSync(new URL(registerPath, import.meta.url), 'utf8').trim().split('\n')
    .slice(1).map((row) => row.split('\t'))
  assert.equal(register.length, Object.values(expectedCounts).reduce((sum, count) => sum + count, 0))
  const figures = (blocks) => blocks.flatMap((block) => block.kind === 'image' ? [block.src]
    : block.kind === 'image-row' ? block.cells.map(({ src }) => src) : [])
  let courseProseLength = 0
  let summaryProseLength = 0
  for (const unit of changes) {
    const old = previous.units.find(({ id }) => id === unit.id)
    assert.equal(unit.kind, 'theorie')
    assert.equal(unit.blocks, old.blocks, unit.id)
    assert.equal(unit.approvedFor, old.approvedFor, unit.id)
    assert.equal(unit.revision, old.revision, unit.id)
    const entries = register.filter(([id]) => id.startsWith(unit.module + '-P'))
    const sourceParagraphs = unit.blocks.flatMap(({ kind }, index) => kind === 'paragraph' ? [index + 1] : [])
    const summaryParagraphs = unit.summaryBlocks.flatMap(({ kind }, index) => kind === 'paragraph' ? [index + 1] : [])
    assert.equal(entries.length, expectedCounts[unit.module])
    assert.deepEqual(entries.map((row) => Number(row[5])), sourceParagraphs, unit.id)
    assert.deepEqual(entries.map((row) => Number(row[6])), summaryParagraphs, unit.id)
    const sha = createHash('sha256').update(JSON.stringify(unit.blocks)).digest('hex')
    for (const [, diplomas, sourceRevision, sourceSha, section, , target, anchor, terms] of entries) {
      assert.equal(diplomas, unit.approvedFor.join('/'))
      assert.equal(sourceRevision, unit.revision)
      assert.equal(sourceSha, sha)
      assert(section && anchor)
      const summary = unit.summaryBlocks[Number(target) - 1].text.replace(/\{\/?g\}/g, '')
      assert(summary.startsWith(anchor), anchor)
      assert(terms.split(' · ').every((term) => summary.toLowerCase().includes(term.toLowerCase())), anchor)
    }
    const courseProse = sourceParagraphs.map((index) => unit.blocks[index - 1].text).join('\n')
    const summaryProse = summaryParagraphs.map((index) => unit.summaryBlocks[index - 1].text).join('\n')
    assert.notEqual(summaryProse, courseProse, unit.id)
    courseProseLength += courseProse.length
    summaryProseLength += summaryProse.length
    const images = figures(unit.summaryBlocks)
    assert(figures(old.summaryBlocks).every((src) => images.includes(src)), unit.id)
    assert(images.every((src) => existsSync(root + '/public' + src)), unit.id)
    for (const diploma of unit.approvedFor) {
      const page = { ...config(diploma, unit.module, 'theorie'), logistiqueTheoryView: 'resume', logistiqueBankRevision: revision }
      const [saved] = freezeLogistiquePages([page])
      assert(validLogistiquePages([saved]), unit.id)
      assert.deepEqual(generateLogistique(saved, 7).items.map(({ theoryBlock }) => theoryBlock.text),
        unit.summaryBlocks.map(({ text }) => text), unit.id)
      const [archived] = freezeLogistiquePages([{ ...page, logistiqueBankRevision: previousRevision }])
      assert.deepEqual(generateLogistique(archived, 7).items.map(({ theoryBlock }) => theoryBlock.text),
        old.summaryBlocks.map(({ text }) => text), unit.id)
    }
  }
  assert(summaryProseLength < courseProseLength, revision)
  return changes
}

test('les résumés 100 à 104 reprennent les 115 paragraphes du cours dans l’ordre', () => {
  const reviewed = validateReviewedTheorySummaries('logistique-ancienne-banque-v124', 'logistique-resumes-fondations-v125',
    { 100: 5, 101: 23, 102: 48, 103: 16, 104: 23 }, '../../docs/logistique/preparation/registre-resumes-100-104-v125.tsv')
  const text = (code) => reviewed.find(({ module }) => code === module).summaryBlocks.map((block) => block.text ?? block.items?.join('\n')).join('\n')
  assert.match(text('101'), /Gizeh[\s\S]*plusieurs dizaines de tonnes[\s\S]*Assouan/)
  assert.match(text('102'), /Organisation mondiale du commerce \(OMC\)[\s\S]*Supply Chain Management \(SCM\)[\s\S]*flux financiers/)
  assert.match(text('103'), /efficacité[\s\S]*efficience[\s\S]*6B[\s\S]*7B[\s\S]*8B/)
  assert.match(text('104'), /Approvisionnement → Transport \/ Transbordement \/ Stockage[\s\S]*méta-logistique/)
})

test('les résumés 105 à 110 reprennent les 214 paragraphes tout en gardant les références et les calculs', () => {
  const reviewed = validateReviewedTheorySummaries('logistique-resumes-fondations-v125', 'logistique-resumes-fondations-v126',
    { 105: 44, 106: 44, 107: 44, 108: 23, 109: 22, 110: 37 }, '../../docs/logistique/preparation/registre-resumes-105-110-v126.tsv')
  const text = (code) => reviewed.find(({ module }) => code === module).summaryBlocks.map(({ text }) => text).join('\n')
  assert.match(text('105'), /−18 °C[\s\S]*humidité relative[\s\S]*environ \{g\}90 %/)
  assert.match(text('106'), /art\. 7, al\. 6[\s\S]*250 postes à plein temps[\s\S]*cinq types de décharges/)
  assert.match(text('107'), /90 à 99 %[\s\S]*1983[\s\S]*OLED[\s\S]*OMoD[\s\S]*OREA/)
  assert.match(text('108'), /ISO 14001[\s\S]*ISO 20121[\s\S]*17 objectifs[\s\S]*169 sous-objectifs/)
  assert.match(text('109'), /179 CP[\s\S]*321ter CP[\s\S]*321a, al\. 4, CO[\s\S]*LPD/)
  assert.match(text('110'), /250 pièces nécessaires − 100 disponibles − 50 attendues[\s\S]*360 ÷ 1,5[\s\S]*90,46 %[\s\S]*53,25 %/)
})

test('les résumés 201 à 205 reprennent les 112 paragraphes sur la relation client, le marché et le marketing', () => {
  const reviewed = validateReviewedTheorySummaries('logistique-resumes-fondations-v126', 'logistique-resumes-service-client-v127',
    { 201: 14, 202: 29, 203: 24, 204: 16, 205: 29 }, '../../docs/logistique/preparation/registre-resumes-201-205-v127.tsv')
  const text = (code) => reviewed.find(({ module }) => code === module).summaryBlocks
    .map(({ text, items, caption }) => text ?? items?.join('\n') ?? caption).join('\n')
  assert.match(text('201'), /acheteur[\s\S]*débiteur[\s\S]*client interne[\s\S]*chiffre d’affaires[\s\S]*encaissement/)
  assert.match(text('202'), /Corporate Identity[\s\S]*Management by Objectives \(MbO\)[\s\S]*management by exception/)
  assert.match(text('203'), /fenêtre de Johari[\s\S]*Zone aveugle[\s\S]*eustress[\s\S]*distress[\s\S]*ergonomie/)
  assert.match(text('204'), /Monopole[\s\S]*Oligopole[\s\S]*Polypole[\s\S]*Monopsone[\s\S]*180 bacs sur 1 200[\s\S]*15 %/)
  assert.match(text('205'), /Product, Price, Place et Promotion[\s\S]*AIDA[\s\S]*taux de clics[\s\S]*taux de conversion/)
})

test('les résumés 206 à 209 couvrent 123 paragraphes de la communication au service après-vente', () => {
  const reviewed = validateReviewedTheorySummaries('logistique-resumes-service-client-v127', 'logistique-resumes-service-client-v128',
    { 206: 43, 207: 13, 208: 43, 209: 24 }, '../../docs/logistique/preparation/registre-resumes-206-209-v128.tsv')
  const summary = (code) => reviewed.find(({ module }) => code === module).summaryBlocks
  const text = (code) => summary(code).map(({ text }) => text).join('\n')
  assert.match(text('206'), /émetteur[\s\S]*récepteur[\s\S]*feedback[\s\S]*écoute active[\s\S]*QQOQCP/)
  assert.deepEqual(summary('206').find((block) => block.headers?.[0] === 'Niveau').rows.map(([level]) => level),
    ['{g}Contenu factuel{/g}', '{g}Révélation de soi{/g}', '{g}Relation{/g}', '{g}Appel{/g}'])
  assert.match(text('207'), /pyramide de Maslow[\s\S]*réalisation de soi[\s\S]*grille de scoring[\s\S]*pondération/)
  assert.match(text('208'), /cross-selling[\s\S]*art\. 184, al\. 1, CO[\s\S]*conditions générales de vente \(CGV\)[\s\S]*art\. 8 LCD/)
  assert.match(text('209'), /art\. 197 CO[\s\S]*deux ans[\s\S]*dès la livraison \(art\. 210 CO\)[\s\S]*dès la découverte[\s\S]*art\. 201 CO/)
  assert.match(text('209'), /geste commercial[\s\S]*un an pour un bien d’occasion[\s\S]*usage personnel ou familial[\s\S]*garantie commerciale/)
})

test('les résumés 301 à 306 suivent les 154 paragraphes, du besoin à l’échange des supports', () => {
  const reviewed = validateReviewedTheorySummaries('logistique-resumes-service-client-v128', 'logistique-resumes-approvisionnement-v129',
    { 301: 23, 302: 25, 303: 17, 304: 31, 305: 30, 306: 28 }, '../../docs/logistique/preparation/registre-resumes-301-306-v129.tsv')
  const text = (code) => reviewed.find(({ module }) => code === module).summaryBlocks.map(({ text }) => text).join('\n')
  assert.match(text('301'), /6B[\s\S]*Make or Buy[\s\S]*externalisation[\s\S]*nombre de commandes par an/)
  assert.match(text('302'), /Cournot[\s\S]*élasticité[\s\S]*équilibre du marché[\s\S]*confirmation de commande/)
  assert.match(text('303'), /art\. 184 CO[\s\S]*flux matériel[\s\S]*réception planifiée[\s\S]*réception non planifiée/)
  assert.match(text('304'), /scellé douanier[\s\S]*trois exemplaires originaux[\s\S]*réception sous réserve[\s\S]*CVIM/)
  assert.match(text('305'), /80 cm[\s\S]*120 cm[\s\S]*art\. 6 et 8 OPA[\s\S]*chariot \+ charge \+ conducteur/)
  assert.match(text('306'), /1 200 × 800 × 144 mm[\s\S]*30 palettes[\s\S]*bon d’échange[\s\S]*compte courant[\s\S]*600 × 400 mm/)
})

test('les résumés 307 à 312 reprennent 139 paragraphes et conservent les calculs du cours', () => {
  const reviewed = validateReviewedTheorySummaries('logistique-resumes-approvisionnement-v129', 'logistique-resumes-approvisionnement-v130',
    { 307: 25, 308: 20, 309: 21, 310: 20, 311: 32, 312: 21 }, '../../docs/logistique/preparation/registre-resumes-307-312-v130.tsv')
  const text = (code) => reviewed.find(({ module }) => code === module).summaryBlocks.map(({ text }) => text).join('\n')
  assert.match(text('307'), /60°[\s\S]*indicateur de choc[\s\S]*infrarouge[\s\S]*protocole des dégâts/i)
  assert.match(text('308'), /1 pied = 0,3048 m[\s\S]*1 536 pièces[\s\S]*303[\s\S]*newtons[\s\S]*art\. 125 Cst\./)
  assert.match(text('309'), /quarantaine[\s\S]*Tol n[\s\S]*150 contrôles et 3 défauts/)
  assert.match(text('310'), /stock minimum et le stock de sécurité[\s\S]*10 000 unités[\s\S]*disponible et le total/)
  assert.match(text('311'), /Qopt = √\( 2 × M × B \/ \(P × L\) \)[\s\S]*28 % = 0,28[\s\S]*7 715 pièces[\s\S]*4 commandes par an/)
  assert.match(text('312'), /Stock minimum[\s\S]*consommation journalière × délai de réapprovisionnement en jours[\s\S]*Point de commande[\s\S]*délai de réapprovisionnement \+ stock de sécurité/)
})

test('les résumés 401 à 405 reprennent 121 paragraphes et gardent les repères de sécurité', () => {
  const reviewed = validateReviewedTheorySummaries('logistique-resumes-approvisionnement-v130', 'logistique-resumes-stockage-manutention-v131',
    { 401: 11, 402: 27, 403: 32, 404: 16, 405: 35 }, '../../docs/logistique/preparation/registre-resumes-401-405-v131.tsv')
  const text = (code) => reviewed.find(({ module }) => code === module).summaryBlocks.map(({ text }) => text).join('\n')
  assert.match(text('401'), /réserves obligatoires[\s\S]*stock de sécurité[\s\S]*fonction de transformation[\s\S]*entrepôts de maturation/)
  assert.match(text('402'), /en amont[\s\S]*intermédiaire[\s\S]*en aval[\s\S]*transbordement[\s\S]*consignation/i)
  assert.match(text('403'), /drive-in[\s\S]*drive-through[\s\S]*FIFO[\s\S]*push-back[\s\S]*LIFO[\s\S]*AutoStore/)
  assert.match(text('404'), /à ciel ouvert[\s\S]*couvert[\s\S]*fermé[\s\S]*15 m[\s\S]*45 m/)
  assert.match(text('405'), /charge au sol[\s\S]*75 kg ≈ 750 N[\s\S]*STOP[\s\S]*Alerter → Sauver → Éteindre[\s\S]*fiche de données de sécurité/)
})

test('les résumés 406 à 410 reprennent 128 paragraphes et gardent les calculs et les consignes de manutention', () => {
  const reviewed = validateReviewedTheorySummaries('logistique-resumes-stockage-manutention-v131', 'logistique-resumes-stockage-manutention-v132',
    { 406: 12, 407: 20, 408: 34, 409: 36, 410: 26 }, '../../docs/logistique/preparation/registre-resumes-406-410-v132.tsv')
  const text = (code) => reviewed.find(({ module }) => code === module).summaryBlocks.map(({ text }) => text).join('\n')
  assert.match(text('406'), /FIFO[\s\S]*FEFO[\s\S]*LIFO[\s\S]*HIFO[\s\S]*48 CHF avant 32 CHF/)
  assert.match(text('407'), /0,4 m × 200 N = 80 Nm = 0,8 m × 100 N[\s\S]*plaque de charge/)
  assert.match(text('408'), /1 350 ÷ 2 650 × 100[\s\S]*51 %[\s\S]*2 160 ÷ 6 750 × 100[\s\S]*32 %[\s\S]*4 ÷ 6 × 100[\s\S]*67 %/)
  assert.match(text('409'), /R4[\s\S]*R1[\s\S]*R2[\s\S]*R3[\s\S]*centre de gravité[\s\S]*double jeu[\s\S]*AutoStore/)
  assert.match(text('410'), /convoyeur en S[\s\S]*portique roulant[\s\S]*mouflage[\s\S]*1:2[\s\S]*1:4[\s\S]*convoyeur à accumulation/)
})

test('les résumés CFC 501 à 506 reprennent 100 paragraphes et gardent les méthodes et les exemples', () => {
  const reviewed = validateReviewedTheorySummaries('logistique-resumes-stockage-manutention-v132', 'logistique-resumes-production-v133',
    { 501: 13, 502: 10, 503: 19, 504: 18, 505: 13, 506: 27 }, '../../docs/logistique/preparation/registre-resumes-501-506-v133.tsv')
  assert(reviewed.every(({ approvedFor }) => approvedFor.length === 1 && approvedFor[0] === 'CFC'))
  const text = (code) => reviewed.find(({ module }) => code === module).summaryBlocks.map(({ text }) => text).join('\n')
  assert.match(text('501'), /inputs[\s\S]*outputs[\s\S]*4 à 9 ans[\s\S]*11,8 millions[\s\S]*modèle fonctionnel[\s\S]*modèle de série/)
  assert.match(text('502'), /règle des 6B[\s\S]*prévention[\s\S]*valorisation[\s\S]*élimination/)
  assert.match(text('503'), /fabrication unitaire[\s\S]*production de masse[\s\S]*production en série[\s\S]*production par lots[\s\S]*goulot[\s\S]*Lean Production/)
  const comparison = reviewed.find(({ module }) => module === '503').summaryBlocks.find(({ label }) => label === 'Comparer trois tailles de fabrication')
  assert.deepEqual(comparison?.cells.map(({ caption }) => caption), ['Fabrication unitaire', 'Fabrication par lots', 'Production de masse'])
  assert.match(text('504'), /Kanban[\s\S]*flux tiré[\s\S]*Two-Bin[\s\S]*Just in Time[\s\S]*18 pièces[\s\S]*Just in Sequence[\s\S]*dans l’ordre du montage[\s\S]*Jidoka/)
  assert.match(text('505'), /100 voitures[\s\S]*400 pneus[\s\S]*100 pneus en stock[\s\S]*300 pneus[\s\S]*quantitative[\s\S]*structurelle[\s\S]*modulaire[\s\S]*variantes/)
  assert.match(text('506'), /management de la qualité \(MQ\)[\s\S]*assurance qualité \(AQ\)[\s\S]*contrôle qualité[\s\S]*PDCA[\s\S]*Pareto 20\/80[\s\S]*SN EN ISO 9001:2015[\s\S]*traçabilité[\s\S]*rappel/)
})

test('les résumés 601 à 605 reprennent 92 paragraphes et gardent les repères métier', () => {
  const reviewed = validateReviewedTheorySummaries('logistique-resumes-production-v133', 'logistique-resumes-distribution-transports-v134',
    { 601: 11, 602: 17, 603: 18, 604: 25, 605: 21 }, '../../docs/logistique/preparation/registre-resumes-601-605-v134.tsv')
  const text = (code) => reviewed.find(({ module }) => code === module).summaryBlocks.map(({ text }) => text).join('\n')
  assert.deepEqual(reviewed.filter(({ approvedFor }) => !approvedFor.includes('AFP')).map(({ module }) => module), ['604'])
  assert.match(text('601'), /picking dynamique[\s\S]*temps réel[\s\S]*collecte multi-zones[\s\S]*ABC[\s\S]*Pick-and-Pack/)
  assert.match(text('602'), /zone de déformation[\s\S]*VCI[\s\S]*ISPM-15[\s\S]*ISO 780:2015/)
  assert.match(text('603'), /arrimage[\s\S]*section en mm² × résistance en N\/mm²[\s\S]*éprouvettes de laboratoire[\s\S]*200 à 210 mm[\s\S]*5 %/)
  assert.match(text('604'), /vente directe[\s\S]*vente indirecte[\s\S]*Cross Docking[\s\S]*Incoterms 2020[\s\S]*EXW, FCA, CPT, CIP, DAP, DPU, DDP[\s\S]*FAS, FOB, CFR, CIF/)
  assert.match(text('605'), /3 à 6 lignes[\s\S]*10 mm[\s\S]*1950 Sion[\s\S]*affranchissement[\s\S]*tri séquencé[\s\S]*My Post 24/)
})

test('les résumés 606 à 610 reprennent 100 paragraphes et gardent les contraintes des modes de transport', () => {
  const reviewed = validateReviewedTheorySummaries('logistique-resumes-distribution-transports-v134', 'logistique-resumes-distribution-transports-v135',
    { 606: 23, 607: 28, 608: 18, 609: 18, 610: 13 }, '../../docs/logistique/preparation/registre-resumes-606-610-v135.tsv')
  const text = (code) => reviewed.find(({ module }) => code === module).summaryBlocks.map(({ text }) => text).join('\n')
  assert(reviewed.every(({ approvedFor }) => approvedFor.includes('AFP') && approvedFor.includes('CFC')))
  assert.match(text('606'), /9,81 m\/s²[\s\S]*20 %[\s\S]*25 %[\s\S]*zone verte[\s\S]*122 km[\s\S]*98,35 CHF[\s\S]*72,30 CHF/)
  assert.match(text('607'), /Lötschberg[\s\S]*34,7 km[\s\S]*Saint-Gothard[\s\S]*57 km[\s\S]*Ceneri[\s\S]*15,4 km[\s\S]*1:2[\s\S]*1:3[\s\S]*25 %[\s\S]*RID[\s\S]*numéro ONU/)
  assert.match(text('608'), /BUP[\s\S]*ULD[\s\S]*belly freight[\s\S]*DGR[\s\S]*Air Waybill \(AWB\)[\s\S]*non négociable/)
  assert.match(text('609'), /2 800 t[\s\S]*147 camions[\s\S]*1 mile nautique \(NM\) = 1,852 km[\s\S]*1 TEU[\s\S]*2 TEU[\s\S]*spreader[\s\S]*roulis[\s\S]*tangage/)
  assert.match(text('610'), /ferroutage accompagné \(ROLA\)[\s\S]*ferroutage non accompagné[\s\S]*1 pied = 30,48 cm[\s\S]*ACTS[\s\S]*Cargo Domino[\s\S]*Cargo Sous Terrain/)
})

test('les résumés 611 à 616 reprennent 82 paragraphes et gardent les calculs de picking et les contrôles de distribution', () => {
  const reviewed = validateReviewedTheorySummaries('logistique-resumes-distribution-transports-v135', 'logistique-resumes-distribution-transports-v136',
    { 611: 14, 612: 24, 613: 12, 614: 11, 615: 10, 616: 11 }, '../../docs/logistique/preparation/registre-resumes-611-616-v136.tsv')
  const text = (code) => reviewed.find(({ module }) => code === module).summaryBlocks.map(({ text }) => text).join('\n')
  assert.deepEqual(reviewed.filter(({ approvedFor }) => !approvedFor.includes('AFP')).map(({ module }) => module), ['612'])
  assert.match(text('611'), /42,35 pos\.\/h[\s\S]*2 CHF\/pos\.[\s\S]*36,3 h[\s\S]*5 préparateurs[\s\S]*288 positions/)
  assert.match(text('612'), /LIFO[\s\S]*Make or Buy[\s\S]*chaîne du froid[\s\S]*−18 °C[\s\S]*HACCP[\s\S]*CCP[\s\S]*documenter[\s\S]*Cross-Docking/)
  assert.match(text('613'), /6B[\s\S]*LPMVM[\s\S]*flux monétaire net[\s\S]*entrées dépassent les sorties/)
  assert.match(text('614'), /prise en charge[\s\S]*points non desservis[\s\S]*pick@home[\s\S]*confidentialité[\s\S]*personnel autorisé/)
  assert.match(text('615'), /envoi spécial[\s\S]*sans toucher au contenu[\s\S]*NPA[\s\S]*quatre chiffres[\s\S]*hub[\s\S]*cross-docking/)
  assert.match(text('616'), /tri séquentiel \(GFS\)[\s\S]*bandes transversales[\s\S]*9485–9498[\s\S]*IATA[\s\S]*Härkingen[\s\S]*Daillens/)
})

test('les résumés FICO 701 à 705 reprennent 92 paragraphes et gardent les calculs de gestion', () => {
  const reviewed = validateReviewedTheorySummaries('logistique-resumes-distribution-transports-v136', 'logistique-resumes-fico-v137',
    { 701: 14, 702: 10, 703: 9, 704: 28, 705: 31 }, '../../docs/logistique/preparation/registre-resumes-701-705-v137.tsv')
  const text = (code) => reviewed.find(({ module }) => code === module).summaryBlocks.map(({ text }) => text).join('\n')
  assert.deepEqual(reviewed.filter(({ approvedFor }) => approvedFor.includes('AFP')).map(({ module }) => module), ['701'])
  assert.match(text('701'), /958c, al\. 2[\s\S]*10 ans[\s\S]*inventaire permanent[\s\S]*échantillon représentatif[\s\S]*différence d’inventaire/)
  assert.match(text('702'), /coûts fixes \+ coûts variables[\s\S]*5 000 CHF[\s\S]*2 %[\s\S]*amortissement linéaire[\s\S]*Valeur nette comptable/)
  assert.match(text('703'), /brut[\s\S]*net[\s\S]*AVS, AI, APG, AC[\s\S]*4 800 CHF − 510 CHF = 4 290 CHF[\s\S]*EPI/)
  assert.match(text('704'), /14 000 ÷ 2 000 = 7[\s\S]*51,4 jours[\s\S]*1 300 ÷ 150 ≈ 8,67 jours[\s\S]*98,4 %[\s\S]*22 ÷ 550 × 100 = 4 %/)
  assert.match(text('705'), /coûts totaux ÷ chiffre d’affaires × 100[\s\S]*3 600 CHF[\s\S]*10 800 CHF[\s\S]*Point de commande = délai d’approvisionnement × consommation journalière \+ stock de sécurité[\s\S]*7,46 %[\s\S]*9,96 %/)
})

test('les résumés ICT 801 à 803 reprennent 55 paragraphes sur l’identification, le suivi et les logiciels', () => {
  const reviewed = validateReviewedTheorySummaries('logistique-resumes-fico-v137', 'logistique-resumes-ict-v138',
    { 801: 20, 802: 18, 803: 17 }, '../../docs/logistique/preparation/registre-resumes-801-803-v138.tsv')
  const text = (code) => reviewed.find(({ module }) => code === module).summaryBlocks.map(({ text }) => text).join('\n')
  assert(reviewed.every(({ approvedFor }) => approvedFor.includes('AFP') && approvedFor.includes('CFC')))
  assert.match(text('801'), /SSCC[\s\S]*18 chiffres[\s\S]*\(00\)[\s\S]*9783765711114[\s\S]*Data Matrix[\s\S]*3 116 chiffres[\s\S]*400 et 800 mm[\s\S]*50 mm[\s\S]*RFID/)
  assert.match(text('802'), /chaîne du froid[\s\S]*enregistreur[\s\S]*Track & Trace[\s\S]*dernier événement transmis[\s\S]*LIFO[\s\S]*en dernier/)
  assert.match(text('803'), /ERP[\s\S]*CRM[\s\S]*PCP[\s\S]*CoFi[\s\S]*controlling[\s\S]*EDI[\s\S]*WebEDI/)
})

test('les résumés ICT 804 et 805 reprennent 102 paragraphes et gardent les étapes illustrées', () => {
  const reviewed = validateReviewedTheorySummaries('logistique-resumes-ict-v138', 'logistique-resumes-ict-v139',
    { 804: 39, 805: 63 }, '../../docs/logistique/preparation/registre-resumes-804-805-v139.tsv')
  const ent = reviewed.find(({ module }) => module === '804')
  const word = reviewed.find(({ module }) => module === '805')
  const text = (unit) => unit.summaryBlocks.map(({ text }) => text).join('\n')
  assert(ent.approvedFor.includes('AFP') && ent.approvedFor.includes('CFC'))
  assert.deepEqual(word.approvedFor, ['CFC'])
  assert(ent.summaryBlocks.some(({ caption }) => caption === 'Teams · Remettre le devoir'))
  assert.match(text(ent), /ent\.vs\.ch[\s\S]*10 à 50 signes[\s\S]*Affectations[\s\S]*Joindre[\s\S]*Remettre[\s\S]*Corbeille → Restaurer[\s\S]*Éléments envoyés[\s\S]*plagiat/)
  assert.match(text(word), /Habillage du texte → Encadré[\s\S]*texte de remplacement[\s\S]*Première page différente[\s\S]*Références → Table des matières[\s\S]*Gérer les sources[\s\S]*Insérer une citation[\s\S]*Insérer une légende[\s\S]*Insérer une table des illustrations/)
})

test('les résumés ICT 806 à 809 reprennent 63 paragraphes avec les commandes et les cas d’usage', () => {
  const reviewed = validateReviewedTheorySummaries('logistique-resumes-ict-v139', 'logistique-resumes-ict-v140',
    { 806: 18, 807: 19, 808: 13, 809: 13 }, '../../docs/logistique/preparation/registre-resumes-806-809-v140.tsv')
  const text = (code) => reviewed.find(({ module }) => code === module).summaryBlocks.map(({ text }) => text).join('\n')
  assert.deepEqual(reviewed.filter(({ approvedFor }) => approvedFor.includes('AFP')).map(({ module }) => module).sort(), ['808', '809'])
  assert.match(text('806'), /=C2-B2[\s\S]*\$A\$1[\s\S]*A\$1[\s\S]*\$A1[\s\S]*\[h\]:mm[\s\S]*Afficher les formules[\s\S]*Sélection des destinataires/)
  assert.match(text('807'), /réception, rangement et expédition[\s\S]*masque des diapositives[\s\S]*Maj\+Entrée[\s\S]*transition[\s\S]*animation[\s\S]*Volet Animation/)
  assert.match(text('808'), /section Réception[\s\S]*coédition[\s\S]*Fichier → Partager[\s\S]*Enregistrer l’audio[\s\S]*Personnaliser mes balises[\s\S]*modèle de page/)
  assert.match(text('809'), /poste de contrôle[\s\S]*identifiant et le dernier mouvement[\s\S]*WMS[\s\S]*KPI[\s\S]*heure du relevé[\s\S]*contrôle opérationnel/)
})

test('les résumés Integrate reprennent 31 paragraphes et terminent la couverture des 80 modules', () => {
  const revision = 'logistique-resumes-integrate-v141'
  const reviewed = validateReviewedTheorySummaries('logistique-resumes-ict-v140', revision,
    { 901: 12, 902: 19 }, '../../docs/logistique/preparation/registre-resumes-901-902-v141.tsv')
  const text = (code) => reviewed.find(({ module }) => code === module).summaryBlocks.map(({ text }) => text).join('\n')
  assert(reviewed.every(({ approvedFor }) => approvedFor.length === 1 && approvedFor[0] === 'CFC'))
  assert.match(text('901'), /étude de faisabilité[\s\S]*mandat écrit[\s\S]*chemin critique[\s\S]*2 \+ 6 \+ 2 = 10 jours[\s\S]*coût réel et le budget sur le même périmètre/)
  assert.match(text('902'), /contraintes impératives[\s\S]*quantité reçue − quantité attendue[\s\S]*manque[\s\S]*dommage[\s\S]*stock physique[\s\S]*stock disponible[\s\S]*plus petit nombre de lots[\s\S]*coût par colis[\s\S]*Taux de livraisons à l’heure/)

  const earlier = logistiquePublications.find((entry) => entry.revision === 'logistique-ancienne-banque-v124')
  const publication = logistiquePublications.find((entry) => entry.revision === revision)
  const original = new Map(earlier.units.filter(({ kind }) => kind === 'theorie').map((unit) => [unit.id, unit]))
  const theories = publication.units.filter(({ kind }) => kind === 'theorie')
  assert.equal(theories.length, 80)
  assert.equal(theories.filter(({ approvedFor }) => approvedFor.includes('AFP')).length, 63)
  let paragraphs = 0
  for (const unit of theories) {
    assert.equal(unit.blocks, original.get(unit.id).blocks, unit.id)
    assert.notEqual(unit.summaryBlocks, original.get(unit.id).summaryBlocks, unit.id)
    const count = (blocks) => blocks.filter(({ kind }) => kind === 'paragraph').length
    assert.equal(count(unit.summaryBlocks), count(unit.blocks), unit.id)
    paragraphs += count(unit.summaryBlocks)
  }
  assert.equal(paragraphs, 1823)
})

// Les contrôles éditoriaux des anciens résumés relisent leur banque, hors de l’éditeur.
function theorySource(diploma, module, logistiqueTheoryView) {
  const page = { ...config(diploma, module, 'theorie'), logistiqueTheoryView }
  return logistiqueTheoryView === 'resume' ? { ...page, logistiqueBankRevision: 'logistique-theorie-pratique-v152' } : page
}

test('le module 105 associe les critères et les températures à des photos dans les deux versions', () => {
  for (const diploma of ['CFC', 'AFP']) {
    for (const logistiqueTheoryView of ['complet', 'resume']) {
      const page = theorySource(diploma, '105', logistiqueTheoryView)
      const blocks = generateLogistique(page, 7).items.map(({ theoryBlock }) => theoryBlock)
      const rows = blocks.filter(({ kind }) => kind === 'image-row')
      const criteria = rows.find(({ label }) => label === 'Trois critères pour choisir un lieu de stockage')
      assert.deepEqual(criteria.cells.map(({ caption }) => caption), ['Dangerosité', 'Manutention', 'Périssabilité'])
      assert.equal(new Set(criteria.cells.map(({ src }) => src)).size, 3)
      const temperatures = rows.filter(({ label }) =>
        label === 'Températures indicatives du cours' || label === 'Antichambres et surgelés')
      const temperatureCells = temperatures.flatMap(({ cells }) => cells)
      assert.deepEqual(temperatureCells.map(({ description }) => description),
        ['0 à +2 °C', '+2 à +4 °C', '+4 à +6 °C', '+4 à +6 °C', 'En dessous de −18 °C'])
      assert.equal(new Set(temperatureCells.map(({ src }) => src)).size, 5)
      const figures = rows.flatMap(({ cells }) => cells)
      assert(figures.every(({ src, alt }) => alt && existsSync(root + '/public' + src)))
      const legacy = { ...page, logistiqueBankRevision: 'logistique-pictogrammes-sgh-v033' }
      assert.equal(generateLogistique(legacy, 7).items.filter(({ theoryBlock }) => theoryBlock.kind === 'image-row').length, 3)
    }
  }
})

test('le module 405 illustre STOP et les dispositifs incendie dans le cours et le résumé', () => {
  for (const diploma of ['CFC', 'AFP']) {
    for (const logistiqueTheoryView of ['complet', 'resume']) {
      const page = theorySource(diploma, '405', logistiqueTheoryView)
      const rows = generateLogistique(page, 7).items.map(({ theoryBlock }) => theoryBlock)
        .filter(({ kind }) => kind === 'image-row')
      const stop = rows.filter(({ label }) => label.startsWith('STOP ·')).flatMap(({ cells }) => cells)
      assert.deepEqual(stop.map(({ caption }) => caption.slice(0, 1)), ['S', 'T', 'O', 'P'])
      assert.equal(new Set(stop.map(({ src }) => src)).size, 4)
      const fire = rows.find(({ label }) => label === 'Trois dispositifs de détection ou d’extinction')
      assert.deepEqual(fire.cells.map(({ caption }) => caption), ['Détecteur', 'Sprinkler', 'Extinction au CO₂'])
      assert(rows.flatMap(({ cells }) => cells).every(({ src, alt }) => alt && existsSync(root + '/public' + src)))
      const previous = { ...page, logistiqueBankRevision: 'logistique-marchandises-illustrees-v042' }
      assert.equal(generateLogistique(previous, 7).items.filter(({ theoryBlock }) => theoryBlock.kind === 'image-row').length, 1)
    }
  }
})

test('les images des anciennes fiches résolvent leurs archives WebP', () => {
  const archived = new Set()
  for (const { units } of logistiquePublications) {
    for (const unit of units) {
      for (const block of [...(unit.blocks ?? []), ...(unit.summaryBlocks ?? [])]) {
        const figures = block.kind === 'image-row' ? block.cells : block.kind === 'image' ? [block] : []
        for (const { src } of figures) {
          assert(!src.endsWith('.svg'), src)
          if (src.endsWith('-archive.webp')) archived.add(src)
        }
      }
    }
  }
  assert(archived.size > 0)
  for (const src of archived) {
    assert(existsSync(`${root}/public${src}`), src)
    const old = logistiqueArchiveImageAlias(src)
    assert(old.endsWith('.svg') && !existsSync(`${root}/public${old}`), old)
    assert.equal(logistiqueRasterImagePath(old), src)
    assert.equal(logistiqueRasterImagePath('/doc-prof' + old), '/doc-prof' + src)
  }
  assert.equal(logistiqueRasterImagePath('/logos/epca.svg'), '/logos/epca.svg')
})

test('le 306 compare les palettes de formats différents et les supports spéciaux sur des photos individuelles', () => {
  for (const diploma of ['CFC', 'AFP']) {
    for (const logistiqueTheoryView of ['complet', 'resume']) {
      const page = theorySource(diploma, '306', logistiqueTheoryView)
      const blocks = generateLogistique(page, 7).items.map(({ theoryBlock }) => theoryBlock)
      const index = blocks.findIndex((block) => block.kind === 'image-row' && block.label === 'Support plat ou caisse-palette')
      assert(index > 0)
      assert.deepEqual(blocks[index].cells.map(({ caption }) => caption), ['Palette synthétique', 'Box-palette métallique'])
      const previousHeading = blocks.slice(0, index).findLast((block) => block.kind === 'heading')
      assert.equal(previousHeading?.text, palletPhoto.anchor)
      if (logistiqueTheoryView === 'resume') {
        assert.match(blocks[index + 1].text, /palette synthétique[\s\S]*box-palette métallique[\s\S]*entrées de fourches[\s\S]*CHEP/)
        const previous = generateLogistique({ ...page, logistiqueBankRevision: 'logistique-resumes-service-client-v128' }, 7)
          .items.map(({ theoryBlock }) => theoryBlock)
        const oldIndex = previous.findIndex((block) => block.kind === 'image-row' && block.label === 'Support plat ou caisse-palette')
        assert(oldIndex > 0)
        assert.equal(previous.slice(0, oldIndex).findLast(({ kind }) => kind === 'heading')?.text, palletPhoto.summaryAnchor)
        assert.equal(previous[oldIndex + 1].text, palletPhoto.prose)
      } else {
        assert.equal(blocks[index + 1].text, palletPhoto.prose)
      }
      const formats = blocks.find((block) => block.kind === 'image-row' && block.label === 'Deux dimensions de palettes')
      assert.deepEqual(formats.cells.map(({ description }) => description), ['1 200 × 1 000 mm au sol.', '800 × 600 mm au sol.'])
      assert.equal(new Set([...blocks[index].cells, ...formats.cells].map(({ src }) => src)).size, 4)
      const saved = { ...page, logistiqueBankRevision: 'logistique-exercices-approvisionnement-complet-v005' }
      assert(generateLogistique(saved, 7).items.every(({ theoryBlock }) => !theoryBlock.src?.endsWith(palletPhoto.file)))
    }
  }
})

test('les palettes spéciales et les formes de stockage ont des vues propres dans le cours, le résumé et le glossaire', () => {
  const codes = [['306', 14, 'Varitainer', 'varitainer'], ['403', 14, 'Drive-through', 'drive-through'], ['404', 4, 'Entrepôt ouvert', 'a-ciel-ouvert']]
  for (const [code, count, term, photo] of codes) for (const diploma of ['CFC', 'AFP']) {
    const matches = (src) => src?.includes('-photo-v011.webp')
    const glossary = generateLogistique(config(diploma, code, 'glossaire'), 7).items
    assert(glossary.some(({ theoryBlock, logistiqueGlossaryFigure }) =>
      theoryBlock.text.startsWith(`{g}${term}{/g}`) && logistiqueGlossaryFigure?.src.includes(`-${photo}-photo-v011.webp`)))
    for (const logistiqueTheoryView of ['complet', 'resume']) {
      const page = theorySource(diploma, code, logistiqueTheoryView)
      const figures = (cfg) => generateLogistique(cfg, 7).items.flatMap(({ theoryBlock }) =>
        theoryBlock.kind === 'image-row' ? theoryBlock.cells : theoryBlock.kind === 'image' ? [theoryBlock] : [])
      const current = figures(page).filter(({ src }) => matches(src))
      const reviewed = figures({ ...page, logistiqueBankRevision: 'logistique-service-client-tableaux-v069' }).filter(({ src }) => matches(src))
      assert.equal(reviewed.length, count)
      assert(reviewed.every(({ src, caption }) => current.some((figure) =>
        figure.src === src && (figure.caption === caption || figure.caption.startsWith(caption + '.')))))
      assert(current.every(({ src, alt, caption }) => alt && caption && existsSync(root + '/public' + src)))
      const legacy = figures({ ...page, logistiqueBankRevision: 'logistique-tableaux-v007' })
      assert(legacy.every(({ src }) => !matches(src)))
    }
  }
})

test('le râtelier vertical et le stockage en épis ont une illustration dans les deux cours et glossaires', () => {
  for (const diploma of ['CFC', 'AFP']) {
    for (const [module, word, file] of [
      ['403', 'Râtelier vertical', 'log-403-ratelier-vertical-photo-v011.webp'],
      ['408', 'Stockage en épis', 'log-408-epis-photo-v005.webp'],
    ]) {
      const glossary = generateLogistique(config(diploma, module, 'glossaire'), 7).items
      assert(glossary.some(({ theoryBlock, logistiqueGlossaryFigure }) =>
        theoryBlock.text.startsWith(`{g}${word}{/g}`) && logistiqueGlossaryFigure?.src.endsWith(file)))
      for (const logistiqueTheoryView of ['complet', 'resume']) {
        const page = theorySource(diploma, module, logistiqueTheoryView)
        const { items } = generateLogistique(page, 7)
        const figure = items.flatMap(({ theoryBlock }) =>
          theoryBlock.kind === 'image-row' ? theoryBlock.cells : [theoryBlock]).find(({ src }) => src?.endsWith(file))
        assert(figure?.caption.trim() && existsSync(root + '/public' + figure.src), `${module} ${diploma} ${logistiqueTheoryView}`)
      }
    }
  }
})

test('le cours 408 compare les formes de stockage, les charges et les surfaces en photos', () => {
  const earlier = 'logistique-dangers-entrepot-illustres-v043'
  const illustrated = 'logistique-resumes-stockage-manutention-v131'
  const text = (blocks) => blocks.filter(({ kind }) => kind !== 'image' && kind !== 'image-row')
  const topics = [
    ['Trois façons de ranger au sol', ['En blocs', 'En rangées', 'En épis']],
    ['Les charges qui s’exercent sur le sol', ['Charge statique', 'Charge ponctuelle', 'Charge dynamique']],
    ['Surface globale, brute et nette', ['Surface globale', 'Surface brute', 'Surface nette']],
  ]
  for (const diploma of ['CFC', 'AFP']) for (const logistiqueTheoryView of ['complet', 'resume']) {
    const page = theorySource(diploma, '408', logistiqueTheoryView)
    const blocks = generateLogistique(page, 7).items.map(({ theoryBlock }) => theoryBlock)
    const previous = generateLogistique({ ...page, logistiqueBankRevision: earlier }, 7).items.map(({ theoryBlock }) => theoryBlock)
    const archived = generateLogistique({ ...page, logistiqueBankRevision: illustrated }, 7).items.map(({ theoryBlock }) => theoryBlock)
    assert.deepEqual(text(archived), text(previous))
    if (logistiqueTheoryView === 'complet') assert.deepEqual(text(blocks), text(archived))
    for (const [label, captions] of topics) {
      const row = blocks.find((block) => block.kind === 'image-row' && block.label === label)
      assert.deepEqual(row?.cells.map(({ caption }) => caption), captions)
      assert(row.cells.every(({ alt, description, src }) => alt && description && existsSync(root + '/public' + src)))
    }
  }
})

test('les glossaires repris fournissent une photo individuelle pour chaque notion', () => {
  const photoGlossaries = [
    ['100', 13], ['101', 16], ['102', 25], ['103', 15], ['104', 20], ['105', 45], ['106', 14], ['107', 15],
    ['108', 13], ['109', 15], ['110', 16], ['201', 14], ['202', 14], ['203', 14],
    ['204', 14], ['205', 14], ['206', 14],
    ['207', 14], ['208', 14], ['209', 14],
    ['301', 12], ['302', 12], ['303', 12], ['304', 12], ['305', 12],
    ['306', 34], ['307', 12], ['308', 25], ['309', 12], ['310', 12], ['311', 12], ['312', 12],
    ['401', 12], ['402', 12], ['403', 27], ['404', 12], ['407', 22], ['409', 27], ['410', 23],
    ['501', 12],
  ]
  for (const [code, count] of photoGlossaries) for (const diploma of ['CFC', 'AFP']) {
    const page = config(diploma, code, 'glossaire')
    if (diploma === 'AFP' && !catalog.logistiqueType(page.exerciseType)) continue
    for (const logistiqueBankRevision of [undefined, 'logistique-glossaires-tableaux-v006']) {
      const { items } = generateLogistique({ ...page, logistiqueBankRevision }, 7)
      const photos = items.map(({ logistiqueGlossaryFigure }) => logistiqueGlossaryFigure)
      assert.equal(photos.length, count)
      assert(photos.every((photo) => photo?.alt.trim() && /-photo-v\d+\.webp$/.test(photo.src) && existsSync(root + '/public' + photo.src)))
      assert.equal(new Set(photos.map(({ src }) => src)).size, photos.length)
    }
  }
})

test('les cours de transport utilisent les photos sans modifier les anciens glossaires', () => {
  for (const [module, count, publication] of [
    ['608', 10, 'logistique-flux-formulations-v045'], ['609', 9, 'logistique-mesures-formulations-v048'],
    ['610', 7, 'logistique-glossaires-photos-partagees-v050'],
  ]) {
    const glossary = config('AFP', module, 'glossaire')
    const previous = generateLogistique({ ...glossary, logistiqueBankRevision: publication }, 9).items
      .map(({ logistiqueGlossaryFigure }) => logistiqueGlossaryFigure.src)
    assert.equal(previous.filter((src) => src.endsWith('-schema-v006.webp')).length, count)
    for (const diploma of ['AFP', 'CFC']) {
      const figures = generateLogistique(config(diploma, module, 'glossaire'), 9).items
        .map(({ logistiqueGlossaryFigure }) => logistiqueGlossaryFigure)
      assert.equal(new Set(figures.map(({ src }) => src)).size, 12)
      assert(figures.every(({ src, alt }) => alt && /-photo-v\d+\.webp$/.test(src) && existsSync(root + '/public' + src)))
      const newPhotos = figures.filter(({ src }) => src.endsWith('-photo-v013.webp'))
      assert.equal(newPhotos.length, count)
      for (const logistiqueTheoryView of ['complet', 'resume']) {
        const page = theorySource(diploma, module, logistiqueTheoryView)
        const rows = generateLogistique(page, 9).items.flatMap(({ theoryBlock }) =>
          theoryBlock.kind === 'image-row' ? theoryBlock.cells.map(({ src }) => src) : [])
        assert(newPhotos.every(({ src }) => rows.includes(src)))
      }
    }
  }
})

test('les photos réutilisées conservent une illustration distincte et la définition de chaque notion', () => {
  const before = logistiquePublications.find(({ revision }) => revision === 'logistique-navigation-illustree-v049')
  const after = logistiquePublications.find(({ revision }) => revision === 'logistique-glossaires-photos-partagees-v050')
  const previous = new Map(before.units.map((unit) => [unit.id, unit]))
  let replacements = 0
  for (const unit of after.units) {
    const old = previous.get(unit.id)
    if (unit === old) continue
    assert.equal(unit.kind, 'glossaire')
    assert.deepEqual(unit.approvedFor, old.approvedFor)
    assert.deepEqual(unit.blocks, old.blocks)
    assert.equal(new Set(Object.values(unit.illustrations).map(({ src }) => src)).size, unit.blocks.length)
    for (const [term, figure] of Object.entries(unit.illustrations)) {
      if (figure === old.illustrations[term]) continue
      const { src, alt } = figure
      assert(old.illustrations[term].src.endsWith('-schema-v006.webp'))
      assert(alt && /-photo-v\d+\.webp$/.test(src) && existsSync(root + '/public' + src))
      replacements++
    }
  }
  assert.equal(replacements, 17)
})

test('les nouveaux visuels figurent dans le glossaire et les deux versions du cours', () => {
  const historical = 'logistique-transport-combine-illustre-v051'
  for (const [module, count, diplomas, revision, suffix = '-photo-v014.webp'] of [
    ['611', 9, ['AFP', 'CFC'], 'logistique-preparation-tournees-illustrees-v052'],
    ['612', 7, ['CFC'], 'logistique-preparation-tournees-illustrees-v052'],
    ['613', 17, ['AFP', 'CFC'], 'logistique-service-depots-illustres-v053'],
    ['614', 10, ['AFP', 'CFC'], 'logistique-service-depots-illustres-v053'],
    ['615', 7, ['AFP', 'CFC'], 'logistique-tri-distribution-illustres-v054'],
    ['616', 9, ['AFP', 'CFC'], 'logistique-tri-distribution-illustres-v054'],
    ['701', 9, ['AFP', 'CFC'], 'logistique-inventaire-illustre-v056'],
    ['702', 11, ['CFC'], 'logistique-couts-personnel-illustres-v057'],
    ['703', 11, ['CFC'], 'logistique-couts-personnel-illustres-v057'],
    ['704', 6, ['CFC'], 'logistique-indicateurs-rentabilite-illustres-v058'],
    ['705', 10, ['CFC'], 'logistique-indicateurs-rentabilite-illustres-v058'],
    ['801', 9, ['AFP', 'CFC'], 'logistique-identification-exemples-v061', '-exemple-v001.webp'],
    ['802', 4, ['AFP', 'CFC'], 'logistique-transport-outils-numeriques-illustres-v062'],
    ['803', 6, ['AFP', 'CFC'], 'logistique-transport-outils-numeriques-illustres-v062'],
    ['804', 11, ['AFP', 'CFC'], 'logistique-transport-outils-numeriques-illustres-v062'],
    ['805', 22, ['CFC'], 'logistique-bureautique-exemples-v063', '-exemple-v001.webp'],
    ['806', 12, ['CFC'], 'logistique-bureautique-exemples-v063', '-exemple-v001.webp'],
    ['807', 11, ['CFC'], 'logistique-bureautique-exemples-v063', '-exemple-v001.webp'],
    ['808', 11, ['AFP', 'CFC'], 'logistique-bureautique-exemples-v063', '-exemple-v001.webp'],
    ['809', 4, ['AFP', 'CFC'], 'logistique-transport-outils-numeriques-illustres-v062'],
  ]) for (const diploma of diplomas) {
    const glossary = config(diploma, module, 'glossaire')
    const getItems = (page) => generateLogistique({ logistiqueBankRevision: revision, ...page }, 9).items
    const getOldItems = (page) => getItems({ ...page, logistiqueBankRevision: historical })
    const before = getOldItems(glossary)
    const after = getItems(glossary)
    assert.deepEqual(after.map(({ theoryBlock }) => theoryBlock), before.map(({ theoryBlock }) => theoryBlock))
    const figures = after.map(({ logistiqueGlossaryFigure }) => logistiqueGlossaryFigure)
    assert.equal(new Set(figures.map(({ src }) => src)).size, after.length)
    assert(figures.every(({ src, alt }) => alt.trim() && /-(?:photo|exemple)-v\d+\.webp$/.test(src) && existsSync(root + '/public' + src)))
    const newPhotos = figures.filter(({ src }) => src.endsWith(suffix))
    assert.equal(newPhotos.length, count, module)
    for (const logistiqueTheoryView of ['complet', 'resume']) {
      const page = { ...config(diploma, module, 'theorie'), logistiqueTheoryView }
      const blocks = getItems(page).map(({ theoryBlock }) => theoryBlock)
      const oldBlocks = getOldItems(page).map(({ theoryBlock }) => theoryBlock)
      const newRow = (block) => block.kind === 'image-row' && block.cells.some(({ src }) => src.endsWith(suffix))
      assert.deepEqual(blocks.filter((block) => !newRow(block)), oldBlocks)
      const photosInCourse = blocks.filter(newRow).flatMap(({ cells }) => cells)
      assert.deepEqual(photosInCourse.map(({ src }) => src).sort(), newPhotos.map(({ src }) => src).sort(), module)
    }
  }
  for (const module of ['612', '702', '703', '704', '705', '805', '806', '807']) {
    assert.deepEqual(generateLogistique(config('AFP', module, 'glossaire'), 9).items, [])
  }
})

test('les listes des cours Distribution, Inventaire et finances et Informatique ont un tableau illustré dans leur section', () => {
  for (const [theme, beforeRevision, afterRevision, expected] of [
    ['6', 'logistique-tri-distribution-illustres-v054', 'logistique-distribution-tableaux-illustres-v055', 14],
    ['7', 'logistique-indicateurs-rentabilite-illustres-v058', 'logistique-inventaire-finances-tableaux-v059', 8],
    ['8', 'logistique-bureautique-exemples-v063', 'logistique-informatique-tableaux-v064', 47],
  ]) {
    const historical = logistiquePublications.find(({ revision }) => revision === beforeRevision)
    const illustrated = logistiquePublications.find(({ revision }) => revision === afterRevision)
    let lists = 0
    for (const unit of illustrated.units.filter((item) => item.kind === 'theorie' && item.module.startsWith(theme))) {
      const previous = historical.units.find(({ id }) => id === unit.id)
      for (const field of ['blocks', 'summaryBlocks']) {
        const nonTable = (block) => block.kind !== 'image-row'
        assert.deepEqual(unit[field].filter(nonTable), previous[field].filter(nonTable), `${unit.module} ${field}`)
      }
      let heading = ''
      const illustratedSections = new Set()
      const listSections = []
      for (const block of unit.blocks) {
        if (block.kind === 'heading') heading = block.text
        if (block.kind === 'list') listSections.push(heading)
        if (block.kind === 'image-row') {
          illustratedSections.add(heading)
          assert(block.cells.length >= 1 && block.cells.length <= 3)
          for (const { src, alt, description } of block.cells) {
            assert(alt && description && existsSync(root + '/public' + src), src)
          }
        }
      }
      lists += listSections.length
      for (const section of listSections) assert(illustratedSections.has(section), `${unit.module} ${section}`)
    }
    assert.equal(lists, expected)
  }
})

test('les projets illustrent les notions et les tableaux dans les deux versions du cours CFC', () => {
  const previous = logistiquePublications.find(({ revision }) => revision === 'logistique-projets-formulations-v066')
  const current = logistiquePublications.find(({ revision }) => revision === 'logistique-projets-illustres-v067')
  const currentVisual = (src) => /-(?:photo-v014|exemple-v001)\.webp$/.test(src)
  for (const [module, total, added] of [['901', 12, 11], ['902', 22, 17]]) {
    const page = config('CFC', module, 'glossaire')
    const before = generateLogistique({ ...page, logistiqueBankRevision: previous.revision }, 9).items
    const after = generateLogistique({ ...page, logistiqueBankRevision: current.revision }, 9).items
    assert.deepEqual(after.map(({ theoryBlock }) => theoryBlock), before.map(({ theoryBlock }) => theoryBlock))
    const figures = after.map(({ logistiqueGlossaryFigure }) => logistiqueGlossaryFigure)
    assert.equal(figures.length, total)
    assert.equal(new Set(figures.map(({ src }) => src)).size, total)
    assert(figures.every(({ src, alt }) => alt.trim() && /-(?:photo|exemple)-v\d+\.webp$/.test(src) && existsSync(root + '/public' + src)))
    const newSources = figures.map(({ src }) => src).filter(currentVisual).sort()
    assert.equal(newSources.length, added)
    assert.deepEqual(generateLogistique(config('AFP', module, 'glossaire'), 9).items, [])

    const theory = current.units.find(unit => unit.module === module && unit.kind === 'theorie')
    const earlierTheory = previous.units.find(({ id }) => id === theory.id)
    for (const field of ['blocks', 'summaryBlocks']) {
      const blocks = theory[field]
      const rows = blocks.filter(({ kind }) => kind === 'image-row')
      assert.deepEqual(blocks.filter(({ kind }) => kind !== 'image-row'), earlierTheory[field])
      assert.deepEqual(rows.flatMap(({ cells }) => cells.map(({ src }) => src)).filter(currentVisual).sort(), newSources)
      assert(rows.every(({ cells }) => cells.length <= 3 && cells.every(({ alt, description }) => alt && description)))
    }
    let heading = ''
    const sectionsWithCharts = new Set()
    const sectionsWithTables = []
    for (const block of theory.blocks) {
      if (block.kind === 'heading') heading = block.text
      if (block.kind === 'image-row') sectionsWithCharts.add(heading)
      if (block.kind === 'table') sectionsWithTables.push(heading)
    }
    assert.equal(sectionsWithTables.length, 2)
    assert(sectionsWithTables.every(section => sectionsWithCharts.has(section)))
  }
})

test('les nouvelles listes illustrées conservent le texte et placent les visuels près des puces', () => {
  for (const [beforeRevision, afterRevision, count] of [
    ['logistique-projets-illustres-v067', 'logistique-fondations-tableaux-v068', 12],
    ['logistique-fondations-tableaux-v068', 'logistique-service-client-tableaux-v069', 15],
    ['logistique-service-client-tableaux-v069', 'logistique-approvisionnement-tableaux-v070', 16],
    ['logistique-approvisionnement-tableaux-v070', 'logistique-stockage-tableaux-v071', 11],
  ]) {
    const previous = logistiquePublications.find(({ revision }) => revision === beforeRevision)
    const current = logistiquePublications.find(({ revision }) => revision === afterRevision)
    const oldUnits = new Map(previous.units.map(unit => [unit.id, unit]))
    let lists = 0
    for (const unit of current.units) {
      const earlier = oldUnits.get(unit.id)
      if (unit === earlier) continue
      assert.equal(unit.kind, 'theorie')
      assert.deepEqual(unit.approvedFor, earlier.approvedFor)
      for (const field of ['blocks', 'summaryBlocks']) {
        const added = unit[field].filter(block => !earlier[field].includes(block))
        assert(added.length, `${unit.module} ${field}`)
        assert.deepEqual(unit[field].filter(block => !added.includes(block)), earlier[field])
        for (const block of added) {
          assert.equal(block.kind, 'image-row')
          assert(block.cells.length >= 1 && block.cells.length <= 3)
          for (const { src, caption, alt, description } of block.cells) {
            assert(caption && alt && description && src.endsWith('.webp') && existsSync(root + '/public' + src), src)
          }
          if (field === 'blocks') {
            const before = unit.blocks[unit.blocks.indexOf(block) - 1]
            if (before.kind === 'list') lists++
            else {
              assert(added.includes(before))
              assert.equal(block.label, `${before.label}, suite`)
            }
          }
        }
      }
    }
    assert.equal(lists, count)
  }
})

test('les nouvelles publications conservent le tirage des recettes du thème 600', () => {
  const page = { ...config('AFP', '616', 'maths'), count: 6 }
  const historical = { ...page, logistiqueBankRevision: 'logistique-614-615-616-v001' }
  const previous = generateLogistique(historical, 20261127)
  assert(previous.items.length > 0)
  const beforeEnrichment = { ...page, logistiqueBankRevision: 'logistique-exercices-production-v005' }
  assert.deepEqual(generateLogistique(beforeEnrichment, 20261127), previous)
  assert.deepEqual(generateLogistique(freezeLogistiquePages([historical])[0], 20261127), previous)
  assert.deepEqual(generateLogistique({
    ...config('CFC', '901', 'maths'), logistiqueBankRevision: historical.logistiqueBankRevision,
  }, 20261127).items, [])
})

test('le tirage est déterministe et limité aux unités approuvées pour le diplôme', () => {
  const maths = config('AFP', '105', 'maths')
  const result = generateLogistique({ ...maths, count: 9 }, 109, [...fixture.units, ...fixture.units])
  assert.deepEqual(result, generateLogistique(maths, 109, fixture.units))
  assert.equal(result.bankQuestionCap, 1)
  assert.match(result.items[0].calcAnswer, /42 kg/)
  assert.equal(result.items[0].responseAnswer, 'Le poids total est de 42 kg.')
  assert.deepEqual(generateLogistique(config('AFP', '105', 'verification'), 109, fixture.units).items, [])
  assert.equal(generateLogistique(config('CFC', '105', 'verification'), 109, fixture.units).items.length, 1)
  assert.deepEqual(generateLogistique({
    ...config('AFP', '100', 'maths'), logistiqueBankRevision: 'logistique-initiale',
  }, 109).items, [], 'une révision sans banque ne produit pas d’exercice')
  assert.equal(generateLogistique({ ...maths, logistiqueBankRevision: 'logistique-theories-projets-v002' }, 109).bankQuestionCap, 2)
  assert.deepEqual(generateLogistique({ ...maths, domain: 'logistique-cfc' }, 109, fixture.units).items, [])
})

test('les tableaux de données et de dates renvoient au cours et gardent le tirage habituel des recettes', () => {
  const modules = [
    ['306', 'verification', 'tableau-donnees'],
    ['308', 'maths', 'tableau-donnees'],
    ['406', 'maths', 'tableau-dates'],
  ]
  for (const diploma of ['CFC', 'AFP']) for (const [code, kind, presentation] of modules) {
    const usual = { ...config(diploma, code, kind), count: 12 }
    const before = { ...usual, logistiqueBankRevision: 'logistique-glossaires-illustres-v003' }
    const after = { ...usual, logistiqueBankRevision: 'logistique-tableaux-v007' }
    assert.deepEqual(generateLogistique(after, 12), generateLogistique(before, 12))
    const page = { ...usual, logistiquePresentation: presentation, logistiqueBankRevision: 'logistique-tableaux-v007' }
    const { items, bankQuestionCap } = generateLogistique(page, 12)
    assert.equal(bankQuestionCap, 4)
    assert.equal(items.length, 4)
    assert(items.every(({ logistiqueTable }) => validLogistiqueExerciseTable(logistiqueTable)))
    const type = catalog.logistiqueType(page.exerciseType)
    assert.equal(logistiqueQuestionItems(type, [code], after.logistiqueBankRevision, presentation).length, 4)
    assert.equal(logistiqueQuestionItems(type, [code], before.logistiqueBankRevision, presentation).length, 0)
    const headings = new Set(generateLogistique(config(diploma, code, 'theorie'), 12).items
      .map(({ theoryBlock }) => theoryBlock.text))
    for (const item of items) {
      const source = currentLogistiquePublication.units.find(({ id }) => id === item.logistiqueSource.id)
      assert(headings.has(source.theorySection), item.logistiqueSource.id)
      if (kind === 'maths') assert(item.calcAnswer && item.responseAnswer, item.logistiqueSource.id)
    }
    const [saved] = freezeLogistiquePages([{ ...page, libreItems: items }])
    assert.equal(saved.logistiquePresentation, presentation)
    assert(validLogistiquePages([saved]))
    const invalidItem = { ...items[0], logistiqueTable: { ...items[0].logistiqueTable, rows: [['donnée']] } }
    assert(!validLogistiquePages([{ ...saved, libreItems: [invalidItem] }]))
    if (code === '406') {
      const leap = items.find(({ logistiqueSource }) => logistiqueSource.id.includes('bissextile'))
      assert.deepEqual(leap?.logistiqueTable.rows[0], ['A', '28.02.2028', '02.03.2028', { answer: '3' }])
    }
  }
  assert(!validLogistiquePages([{ ...config('CFC', '306', 'theorie'), logistiquePresentation: 'tableau-donnees' }]))
})

test('les exercices des acquis couvrent tous les modules avec des questions distinctes et une référence au cours', () => {
  const kinds = ['maths', 'verification', 'situation']
  const previous = logistiquePublications.find(({ revision }) => revision === 'logistique-palettes-et-stockage-v005')
  const publication = logistiquePublications.find(({ revision }) => revision === 'logistique-exercices-acquis-v008')
  const added = publication.units.filter(({ revision }) => revision === 'acquis-v008')
  assert.equal(added.length, 286)
  const normalize = (text) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ').trim()
  const prompts = new Set(previous.units.filter(({ kind }) => kinds.includes(kind)).map(({ module, kind, prompt }) =>
    `${module}/${kind}/${normalize(prompt)}`))
  for (const { id, module, kind, prompt, answer, calculation, theorySection } of added) {
    const key = `${module}/${kind}/${normalize(prompt)}`
    assert(!prompts.has(key), id)
    prompts.add(key)
    assert(answer.trim(), id)
    assert.equal(Boolean(calculation), kind === 'maths', id)
    const theory = previous.units.find((unit) => unit.module === module && unit.kind === 'theorie')
    assert(theory.blocks.some((block) => block.kind === 'heading' && block.text === theorySection), id)
  }
  const publishedTypes = catalog.logistiqueTypes.filter(({ kind, defaultPresentation }) =>
    kinds.includes(kind) && !defaultPresentation)
  for (const { diploma, module, kind } of publishedTypes) {
    const relevant = added.filter((unit) => unit.module === module && unit.kind === kind && unit.approvedFor.includes(diploma))
    assert(relevant.length, `${diploma} ${module} ${kind}`)
    const page = { ...config(diploma, module, kind), count: 999 }
    const { items, bankQuestionCap } = generateLogistique({ ...page, logistiqueBankRevision: publication.revision }, 20261127)
    const old = generateLogistique({ ...page, logistiqueBankRevision: previous.revision }, 20261127)
    assert.equal(items.length, bankQuestionCap)
    assert.equal(items.length, old.items.length + relevant.length)
    assert.equal(items.length, new Set(items.map(({ logistiqueSource }) => logistiqueSource.id)).size)
  }
})

test('l’évaluation combine des modules de plusieurs thèmes et applique chaque quota séparément', () => {
  for (const diploma of ['CFC', 'AFP']) {
    const base = { ...config(diploma, '105', 'maths'), count: 8 }
    const page = { ...base, logistiqueSelection: { modules: ['105', '308'], quantities: { '105': 3, '308': 1 } } }
    const draw = generateLogistique(page, 32, [...fixture.units, ...fixture.units])
    assert.deepEqual(draw.items.map(({ logistiqueSource }) => logistiqueSource.module), ['105', '308'])
    assert.equal(draw.bankQuestionCap, 2)
    assert.match(draw.title, /105 et 308/)
    const pooled = { ...page, logistiqueSelection: { modules: ['105', '308'] } }
    assert.deepEqual(generateLogistique(pooled, 32, fixture.units), generateLogistique(pooled, 32, fixture.units))
    assert.equal(generateLogistique({ ...page, logistiqueSelection: { modules: [] } }, 32, fixture.units).items.length, 0)
    assert.equal(validLogistiquePages(freezeLogistiquePages([page])), true)
  }
  const base = config('AFP', '105', 'maths')
  for (const selection of [{ modules: ['501'] }, { modules: ['105', '105'] },
    { modules: ['105'], quantities: { '308': 2 } }, { modules: ['105'], quantities: { '105': -1 } }]) {
    const page = { ...base, logistiqueSelection: selection }
    assert.equal(generateLogistique(page, 32, fixture.units).items.length, 0)
    assert.equal(validLogistiquePages([page]), false)
  }
})

test('le choix en Libre écarte les doublons et conserve les questions retouchées lors d’un nouveau tirage', () => {
  const page = { ...config('AFP', '105', 'maths'), count: 4, logistiqueSelection: { modules: ['105', '308'] } }
  const type = catalog.logistiqueType(page.exerciseType)
  const original = generateLogistique(page, 7).items
  const candidates = logistiqueQuestionItems(type, ['105', '308'])
  const newQuestion = availableLogistiqueQuestions(candidates, original)
    .find((item) => item.logistiqueSource.module === '308')
  assert(newQuestion)
  assert(!availableLogistiqueQuestions(candidates, [{ prompt: newQuestion.prompt }]).includes(newQuestion))
  assert.deepEqual(logistiqueQuestionItems(type, ['501']), [])

  const retained = { ...newQuestion, calcAnswer: 'Calcul relu par le formateur', logistiqueRetained: true }
  const editable = { ...page, libreItems: [...original, retained], libreInstruction: 'Présentez le calcul.' }
  for (const evalMode of [true, false]) {
    const draw = retainLogistiqueQuestions(evalMode ? { ...editable, count: 5 } : editable, 41, evalMode)
    assert.equal(draw.libreItems.length, 5)
    assert.equal(draw.libreItems.at(-1), retained)
    assert.equal(draw.libreInstruction, editable.libreInstruction)
    assert.equal(new Set(draw.libreItems.map((item) => item.logistiqueSource.id)).size, 5)
    if (!evalMode) assert(draw.libreItems.slice(0, -1).every((item) => item.logistiqueSource.module === '105'))
  }
})

test('un tirage mixte conserve les places protégées, les quotas et les autres activités', () => {
  for (const diploma of ['AFP', 'CFC']) {
    const quantities = { '105': 2, '308': 2 }
    const page = { ...config(diploma, '105', 'maths'), domain: 'logistique-eva', count: 4,
      logistiqueSelection: { modules: ['105', '308'], quantities } }
    const type = catalog.logistiqueType(page.exerciseType)
    const items = generateLogistique(page, 42).items.map((item, index) => ({ ...item, libreId: `q-${index}` }))
    items[0] = { ...items[0], libreLocked: true, points: 3.5 }
    items[3] = { ...items[3], logistiqueRetained: true, answer: 'Réponse revue' }
    const bank = logistiqueQuestionItems(type, ['105', '308'])
    const [elsewhere] = availableLogistiqueQuestions(bank, items)
    const result = redrawLogistiqueEvaluation(page, items, 12345, [elsewhere])
    assert(result)
    assert.equal(result[0], items[0])
    assert.equal(result[3], items[3])
    assert.equal(result.length, 4)
    assert.deepEqual(logistiqueRemainingSlots(result, '105', quantities), { '105': 0, '308': 0 })
    assert.equal(new Set(result.map(({ logistiqueSource }) => logistiqueSource.id)).size, 4)
    assert(result.every(({ logistiqueSource }) => logistiqueSource.id !== elsewhere.logistiqueSource.id))
    assert.deepEqual(result.map(({ libreId }) => libreId), items.map(({ libreId }) => libreId))
    const targeted = redrawLogistiqueEvaluation(page, items, 12345, [elsewhere], 'q-1')
    assert(targeted)
    assert.deepEqual([targeted[0], targeted[2], targeted[3]], [items[0], items[2], items[3]])
    assert.notEqual(targeted[1].logistiqueSource.id, items[1].logistiqueSource.id)
    assert.equal(targeted[1].logistiqueSource.module, items[1].logistiqueSource.module)
    assert.equal(redrawLogistiqueEvaluation(page, items, 12345, [], 'q-0'), null)
    assert.equal(redrawLogistiqueEvaluation(page, items, 12345, bank), null)
    const [frozen] = freezeLogistiquePages([{ ...page, libreItems: result }], true)
    assert(validLogistiquePages([frozen]))
    const rebuilt = buildPage(frozen, 24).items
    assert.deepEqual(rebuilt, buildPage({ ...page, libreItems: result }, 24).items)
    assert.equal(rebuilt[0].points, 3.5)
    assert.equal(rebuilt[0].libreLocked, true)
    assert.equal(rebuilt[3].answer, 'Réponse revue')
  }
})

test('le remplacement manuel conserve la place et le barème dans le module et le format de la question', () => {
  for (const diploma of ['CFC', 'AFP']) {
    const page = config(diploma, '306', 'verification')
    const type = catalog.logistiqueType(page.exerciseType)
    const bank = logistiqueQuestionItems(type, ['306'], 'logistique-choix-v011')
    const [original, alreadyUsed] = bank.filter((item) => item.layout === 'text' && !item.logistiqueResponseLines)
    const previous = { ...original, libreId: 'question-2', points: 3.5,
      logistiqueAssessment: { minutes: 5, pointsLocked: true }, libreCorrectionPending: true }
    const otherItems = [alreadyUsed, previous, { prompt: bank[2].prompt.toUpperCase().replace(/ /g, '  ') }]
    const candidates = logistiqueReplacementChoices(type, previous, otherItems, 'logistique-choix-v011')
    assert(candidates.length > 0, diploma)
    assert(candidates.every((item) => item.logistiqueSource.module === '306' && item.layout === 'text' &&
      !item.logistiqueResponseLines && !otherItems.some((used) => used.logistiqueSource?.id === item.logistiqueSource.id)))
    assert(!candidates.some((item) => item.prompt === bank[2].prompt))
    assert.deepEqual(logistiqueReplacementChoices(type, { ...previous, libreLocked: true }, otherItems), [])
    assert.deepEqual(logistiqueReplacementChoices(type, previous, otherItems, 'revision-inconnue'), [])
    const replacement = assignLogistiqueReplacement(previous, candidates[0], true)
    assert.equal(replacement.libreId, 'question-2')
    assert.equal(replacement.points, 3.5)
    assert.equal(replacement.libreLocked, true)
    assert.equal(replacement.libreCorrectionPending, undefined)
    assert.deepEqual(replacement.logistiqueAssessment, { minutes: 5, pointsLocked: true })
    assert.equal(replacement.answer, candidates[0].answer)
    assert(validLogistiquePages([{ ...page, logistiqueBankRevision: 'logistique-choix-v011', libreItems: [replacement] }]))
  }
})

test('les deux présentations des textes à trous gardent le même tirage et la même correction', () => {
  for (const diploma of ['CFC', 'AFP']) {
    for (const code of ['101', '105', '306', '308', '409']) {
      const page = { ...config(diploma, code, 'verification'), count: 4 }
      const older = { ...page, logistiqueBankRevision: 'logistique-glossaires-supports-manutention-v002' }
      const gapsPublication = { ...page, logistiqueBankRevision: 'logistique-textes-a-trous-v006' }
      assert.deepEqual(generateLogistique(gapsPublication, 27), generateLogistique(older, 27))
      const without = generateLogistique({ ...page, logistiqueGapMode: 'sans-liste' }, 27)
      const withWords = { ...page, logistiqueGapMode: 'avec-liste' }
      const withList = generateLogistique(withWords, 27)
      assert.equal(withList.bankQuestionCap, code === '105' ? 4 : 3)
      const keys = (result) => result.items.map(({ logistiqueSource, prompt, logistiqueGaps }) =>
        [logistiqueSource.id, prompt, logistiqueGaps.answers])
      assert.deepEqual(keys(withList), keys(without))
      assert.deepEqual(withList, generateLogistique(freezeLogistiquePages([withWords])[0], 27))
      assert(without.items.every((item) => item.logistiqueGaps.words === undefined))
      for (const item of withList.items) {
        const { answers, words } = item.logistiqueGaps
        assert.equal(item.prompt.match(/___/g).length, answers.length)
        assert(answers.every((word) => words.includes(word)))
        assert.equal(new Set(words).size, words.length)
      }
      const theory = currentLogistiquePublication.units.find((unit) => unit.module === code && unit.kind === 'theorie')
      for (const unit of currentLogistiquePublication.units.filter((entry) => entry.module === code && entry.gaps)) {
        assert(theory.blocks.some(({ kind, text }) => kind === 'heading' && text === unit.theorySection), unit.id)
      }
    }
  }
  assert(!validLogistiquePages([{ ...config('AFP', '105', 'maths'), logistiqueGapMode: 'sans-liste' }]))
})

test('l’édition des blancs assemble la liste et les réponses dans une seule mise à jour valide', () => {
  const previous = { answers: ['bac', 'bac'], words: ['bac', 'chariot', 'bac'] }
  assert.deepEqual(logistiqueGapDistractors(previous), ['chariot'])
  const draft = { prompt: 'Deux ___, puis un ___.', answers: 'lots\n colis ', distractors: ' chariot ', showWords: true }
  const { patch } = editLogistiqueGaps(draft, previous)
  assert.equal(patch.answer, 'lots / colis')
  assert.deepEqual(patch.logistiqueGaps.words.toSorted(), ['chariot', 'colis', 'lots'])
  assert(validLogistiqueGaps(patch.prompt, patch.logistiqueGaps))
  assert.equal(editLogistiqueGaps({ ...draft, showWords: false }, previous).patch.logistiqueGaps.words, undefined)
  assert.match(editLogistiqueGaps({ ...draft, answers: 'lots' }, previous).error, /2 blanc\(s\)/)
  assert.match(editLogistiqueGaps({ ...draft, distractors: 'COLIS' }, previous).error, /distinct/)
  assert(!validLogistiqueGaps('___ et ___', { answers: ['lots', 'colis'], words: ['lots', 'autre'] }))
})

test('la photo d’une question reste attachée à son item et le catalogue refuse une source incompatible', () => {
  const page = config('AFP', '105', 'maths')
  const type = catalog.logistiqueType(page.exerciseType)
  const photos = logistiqueQuestionPhotos(type, ['105']).get('105')
  assert(photos.length > 1)
  assert(photos.every(({ src }) => catalog.logistiquePhotoPath(src, 'AFP')))
  const item = generateLogistique(page, 11).items[0]
  const image = { ...photos[0], caption: 'Photo de contrôle', width: 140, placement: 'droite', visibility: 'answers' }
  const attached = { ...page, libreItems: [{ ...item, logistiqueImage: image }] }
  assert(validLogistiquePages(freezeLogistiquePages([attached])))
  for (const half of ['left', 'right']) {
    assert.deepEqual(pageForA5Half(attached, half).libreItems, attached.libreItems)
  }
  for (const src of ['https://example.com/photo.webp', 'blob:temporary', '/assets/logistique/900/901/cfc/log-901-photo-v001.webp']) {
    assert(!validLogistiquePages([{ ...page, libreItems: [{ ...item, logistiqueImage: { ...image, src } }] }]))
  }
})

test('les banques enrichies augmentent la capacité par diplôme et préservent les tirages enregistrés', () => {
  const additions = { CFC: { maths: 5, verification: 5, situation: 4 }, AFP: { maths: 4, verification: 5, situation: 3 } }
  const lots = [
    [/^10[0-9]$|^110$/, 'logistique-theories-projets-v002', 'logistique-exercices-fondations-v003', additions],
    [/^20[1-9]$/, 'logistique-exercices-fondations-v003', 'logistique-exercices-service-client-v003', additions],
    [/^30[1-9]$|^31[0-2]$/, 'logistique-maths-fondations-service-v004', 'logistique-exercices-approvisionnement-v004', {
      CFC: { ...additions.CFC, maths: 6 }, AFP: { ...additions.AFP, maths: 5 },
    }],
  ]
  for (const [pattern, previousRevision, expandedRevision, expected] of lots) {
    for (const type of catalog.logistiqueTypes.filter(({ module }) => pattern.test(module))) {
      const extra = expected[type.diploma][type.kind]
      if (!extra) continue
      const page = { ...config(type.diploma, type.module, type.kind), count: 30 }
      const historical = { ...page, logistiqueBankRevision: previousRevision }
      const expanded = { ...page, logistiqueBankRevision: expandedRevision }
      const before = generateLogistique(historical, 20261127)
      const after = generateLogistique(expanded, 20261127)
      assert.equal(after.bankQuestionCap, before.bankQuestionCap + extra, type.id)
      const prompts = new Set(after.items.map(({ prompt }) => prompt))
      assert.equal(prompts.size, after.items.length, type.id)
      assert(before.items.every(({ prompt }) => prompts.has(prompt)), type.id)
      assert.deepEqual(generateLogistique(freezeLogistiquePages([historical])[0], 20261127), before, type.id)
    }
  }
})

test('les problèmes ajoutés et relus se rattachent à une section de leur cours', () => {
  const original = logistiquePublications.find(({ revision }) => revision === 'logistique-illustrations-fico-ict-projets-v003')
  const priorMaths = original.units.filter((unit) => unit.kind === 'maths' && /^(?:fondations|service-client)-exercices-v003$/.test(unit.revision))
  const currentById = new Map(currentLogistiquePublication.units.map((unit) => [unit.id, unit]))
  const sections = new Map(currentLogistiquePublication.units.filter((unit) => unit.kind === 'theorie').map((unit) => [
    unit.module, new Set(unit.blocks.filter(({ kind }) => kind === 'heading').map(({ text }) => text)),
  ]))
  assert.equal(priorMaths.length, 100)
  for (const exercise of priorMaths) {
    const reviewed = currentById.get(exercise.id)
    assert.equal(reviewed.kind, 'maths', exercise.id)
    assert.deepEqual(reviewed.approvedFor, exercise.approvedFor, exercise.id)
    assert(sections.get(exercise.module).has(reviewed.theorySection), exercise.id)
  }
  const procurementMaths = currentLogistiquePublication.units.filter((unit) => unit.kind === 'maths' && unit.revision === 'approvisionnement-exercices-v004')
  assert.equal(procurementMaths.length, 72)
  for (const exercise of procurementMaths) {
    assert(sections.get(exercise.module).has(exercise.theorySection), exercise.id)
  }
  const hygiene = currentById.get('log-202-maths-v003-05')
  assert.match(hygiene.prompt, /lavage des mains/)
  assert.match(hygiene.calculation, /6 \+ 4 − 2 = 8/)
  const saved = { ...config('CFC', '202', 'maths'), count: 30, logistiqueBankRevision: original.revision }
  const [frozen] = freezeLogistiquePages([saved])
  assert(generateLogistique(frozen, 7).items.some(({ prompt }) => prompt.includes('CHF 58 par veste')))
})

test('les neuf thèmes atteignent les cibles de banque pour chacun des modules CFC et AFP', () => {
  const targets = { maths: 30, verification: 50, situation: 20 }
  const units = currentLogistiquePublication.units
  const activeThemes = new Set(units.flatMap(({ revision }) => revision.match(/^dossiers-(\d00)-v005$/)?.[1] ?? []))
  const sectionsByModule = new Map(units.filter(({ kind }) => kind === 'theorie').map((unit) => [
    unit.module, new Set(unit.blocks.filter(({ kind }) => kind === 'heading').map(({ text }) => text)),
  ]))
  assert.deepEqual([...activeThemes].sort(), ['100', '200', '300', '400', '500', '600', '700', '800', '900'])
  const exerciseModules = new Set(catalog.logistiqueTypes.filter(({ kind }) => kind === 'maths').map(({ module }) => module))
  for (const module of exerciseModules) {
    if (!activeThemes.has(module[0] + '00')) continue
    const additions = units.filter((unit) => unit.module === module && unit.revision.startsWith('dossiers-'))
    assert(additions.length > 0, module)
    for (const unit of additions) assert(sectionsByModule.get(module).has(unit.theorySection), unit.id)
  }
  for (const type of catalog.logistiqueTypes) {
    if (!exerciseModules.has(type.module) || !activeThemes.has(type.module[0] + '00') || !targets[type.kind]) continue
    const page = { ...config(type.diploma, type.module, type.kind), count: 50 }
    const bank = generateLogistique(page, 20261127)
    assert(bank.bankQuestionCap >= targets[type.kind], type.id)
    assert.equal(new Set(bank.items.map(({ prompt }) => prompt)).size, bank.items.length, type.id)
  }
})

test('les calculs des dossiers conservent les unités, les décimales et les références utilisées dans le cours', () => {
  const [, redevance] = dossierMaths.tonneDistance('trajets', [312, 18, 0.025, 245, 22, 35])
  assert.match(redevance[0], /0,025/)
  assert.equal(redevance[1], 'CHF 140,4')
  const copiedFormula = dossierMaths.spreadsheet('colis', [43, 59, 36, 62, 4, 9])[3]
  assert.match(copiedFormula[0], /B2\*\$E\$1/)
  assert.equal(copiedFormula[1], '=B3*$E$1, soit CHF 236')
  const cycle = dossierMaths.cycle('pièces', [174, 12, 96, 5, 112, 40])
  assert.deepEqual(cycle.map(([, answer]) => answer), ['7 jours', '36 pièces', '148 pièces', '-4 pièces', '12 pièces par jour'])
})

test('les anciennes théories résumées reprennent le cours normal en conservant les compléments et le contenu libre', () => {
  const old = { ...config('CFC', '101', 'theorie'), difficulty: 'moyen', logistiqueTheoryView: 'resume' }
  const postal = { ...config('CFC', '615', 'theorie'), difficulty: 'moyen', logistiqueTheoryView: 'resume-distribution' }
  for (const [page, view] of [[old, 'complet'], [postal, 'option-distribution']]) {
    const normal = generateLogistique({ ...page, logistiqueTheoryView: view }, 7)
    assert(normal.items.length > 0)
    assert.deepEqual(generateLogistique(page, 7), normal)
    assert.deepEqual(buildPage(page, 7).blocks[0].items, buildPage({ ...page, logistiqueTheoryView: view }, 7).blocks[0].items)
    assert.equal(freezeLogistiquePages([page])[0].logistiqueTheoryView, view)
  }
  const page = { ...old, logistiqueBankRevision: 'logistique-theorie-pratique-v152', extraBlocks: [postal] }
  const libreItems = [{ layout: 'theory', prompt: 'Cours personnalisé', answer: '',
    theoryBlock: { kind: 'paragraph', text: 'Une précision pour ma classe.' } }]
  const parsed = parseFicheRecipe({ version: 1, seed: 7, evalMode: false, pointsPerQuestion: 1, institutional: {},
    libreMode: true, pages: [{ ...page, libreItems }], libreSnapshot: [page] })
  assert.deepEqual(parsed.pages[0].libreItems, libreItems)
  for (const [restored] of [parsed.pages, parsed.libreSnapshot]) {
    assert.equal(restored.logistiqueTheoryView, 'complet')
    assert.equal(restored.extraBlocks[0].logistiqueTheoryView, 'option-distribution')
    assert.equal(restored.logistiqueBankRevision, page.logistiqueBankRevision)
  }
})

test('les titres et les recettes conservent les modules, le diplôme et la révision', () => {
  const a = config('CFC', '105', 'maths')
  const b = config('CFC', '101', 'verification')
  assert.equal(logistiqueDocumentTitle([a]), 'Mathématiques : module 105')
  assert.equal(logistiqueDocumentTitle([a, b], true), 'Évaluation : modules 101 et 105')
  assert.equal(logistiqueDocumentTitle([config('AFP', '105', 'glossaire')]), 'Glossaire : module 105')
  for (const diploma of ['AFP', 'CFC']) {
    const theory = config(diploma, '101', 'theorie')
    assert.equal(logistiqueDocumentTitle([theory]), 'Théorie : module 101')
    assert.equal(logistiqueDocumentTitle([{ ...theory, logistiqueTheoryView: 'resume' }]), 'Théorie : module 101')
  }
  const pages = freezeLogistiquePages([{ ...a, extraBlocks: [b] }])
  assert.equal(pages[0].logistiqueBankRevision, currentLogistiquePublication.revision)
  assert.equal(pages[0].extraBlocks[0].logistiqueBankRevision, currentLogistiquePublication.revision)
  assert.equal(validLogistiquePages(pages), true)
  assert.equal(validLogistiquePages([a, config('AFP', '105', 'maths')]), false)
  assert.equal(validLogistiquePages([config('AFP', '902', 'theorie')]), false)
  assert.equal(validLogistiquePages([{ ...a, extraBlocks: [null] }]), false)
  assert.equal(validLogistiquePages([{ ...a, logistiqueBankRevision: 'inconnue' }]), false)
})

test('les questions locales sont imprimables et protégées même avec un filtre sans banque', () => {
  for (const diploma of ['AFP', 'CFC']) {
    const page = { ...config(diploma, '100', 'maths'), logistiqueSelection: { modules: [] } }
    const draft = newLogistiqueQuestion('100', 'maths', 'open')
    assert(draft.libreId && draft.libreCorrectionPending)
    assert(!reviewableLogistiqueAnswer(draft))
    assert.equal(draft.logistiqueSource, undefined)
    const completed = { ...draft, prompt: 'De 12 colis, 4 sont expédiés.\nCombien en reste-t-il ?',
      calcAnswer: '12 − 4 = 8', answer: '8 colis', responseAnswer: '8 colis', libreCorrectionPending: false }
    assert(reviewableLogistiqueAnswer(completed))
    const local = { ...page, libreId: 'log-activity', libreItems: [completed] }
    assert.equal(validLogistiquePages([local]), true)
    assert.deepEqual(buildPage(local, 7).items, [completed])
    assert.deepEqual(retainLogistiqueQuestions(local, 7, true).libreItems, [completed])
    assert.equal(validLogistiquePages([{ ...local, libreItems: [{ ...completed, logistiqueLocalModule: '000' }] }]), false)
    const selected = config(diploma, '100', 'maths')
    assert.deepEqual(buildPage({ ...selected, libreItems: [] }, 7).items, [])
  }
  const qcm = newLogistiqueQuestion('100', 'verification', 'qcm')
  assert(!reviewableLogistiqueAnswer({ ...qcm, prompt: 'Quel colis reste en réserve ?', answer: 'A' }))
  assert(reviewableLogistiqueAnswer({ ...qcm, prompt: 'Quel colis reste en réserve ?', options: ['Le bleu, fermé', 'Le rouge'], answer: 'Le bleu, fermé' }))
})

test('les réponses simples, les listes numérotées et les QCM tirent les unités compatibles du diplôme', () => {
  const authored = currentLogistiquePublication.units.filter((unit) => unit.revision === 'reponses-v009')
  assert.equal(authored.length, 22)
  for (const unit of authored) {
    const course = currentLogistiquePublication.units.find(({ module, kind }) => module === unit.module && kind === 'theorie')
    assert(course?.blocks.some((block) => block.kind === 'heading' && block.text === unit.theorySection), unit.id)
    for (const diploma of unit.approvedFor) {
      const presentation = unit.options ? 'qcm' : 'lignes-numerotees'
      const page = { ...config(diploma, unit.module, 'verification'), logistiquePresentation: presentation,
        logistiqueBankRevision: 'logistique-fondations-chapitres-illustres-v078' }
      const result = generateLogistique(page, 37)
      assert.equal(result.bankQuestionCap, 1)
      assert.equal(result.items[0].logistiqueSource.id, unit.id)
      if (presentation === 'qcm') {
        assert.equal(new Set(result.items[0].options).size, 4)
        assert(result.items[0].options.includes(result.items[0].answer), unit.id)
      } else {
        assert.deepEqual(result.items[0].logistiqueResponseLines.answers, unit.numberedAnswers)
        assert.equal(result.items[0].logistiqueResponseLines.ordered, unit.orderedAnswers)
      }
      assert(validLogistiquePages([{ ...page, libreItems: result.items }]))
      assert.equal(generateLogistique({ ...page, logistiqueBankRevision: 'logistique-theorie-103-v004' }, 37).bankQuestionCap, 0)
    }
  }
  const simple = { ...config('AFP', '105', 'verification'), logistiquePresentation: 'lignes-simples', count: 4 }
  assert(generateLogistique(simple, 7).items.every((item) =>
    item.layout === 'text' && item.logistiqueResponseLines.count === 2 && !item.logistiqueGaps && !item.logistiqueTable))
  assert.equal(validLogistiquePages([{ ...config('AFP', '105', 'maths'), logistiquePresentation: 'qcm' }]), false)
})

test('les formats de comparaison, classement et ordre conservent les données et la correction du tableau', () => {
  const authored = currentLogistiquePublication.units.filter((unit) => unit.revision === 'structures-v009')
  assert.equal(authored.length, 9)
  for (const unit of authored) {
    const course = currentLogistiquePublication.units.find(({ module, kind }) => module === unit.module && kind === 'theorie')
    assert(course?.blocks.some((block) => block.kind === 'heading' && block.text === unit.theorySection), unit.id)
    assert(validLogistiqueExerciseTable(unit.table), unit.id)
    for (const diploma of unit.approvedFor) {
      const page = { ...config(diploma, unit.module, unit.kind), logistiquePresentation: unit.table.presentation }
      const draw = generateLogistique(page, 23, [unit])
      assert.equal(draw.bankQuestionCap, 1, unit.id)
      assert.deepEqual(draw.items[0].logistiqueTable, unit.table)
      assert(validLogistiquePages([{ ...page, libreItems: draw.items }]))
    }
  }
})

// La révision d’une question peut changer, son identifiant reste le même.
function currentUnitsFrom(revision) {
  const original = logistiquePublications.find(p => p.revision === 'logistique-' + revision)
  const ids = new Set(original.units.filter(u => u.revision === revision).map(u => u.id))
  return currentLogistiquePublication.units.filter(u => ids.has(u.id))
}

test('les choix multiples et les verdicts restent exacts dans le tirage et dans les recettes', () => {
  const units = currentUnitsFrom('choix-v011')
  assert.equal(units.length, 18)
  for (const unit of units) {
    const course = currentLogistiquePublication.units.find(({ module, kind }) => module === unit.module && kind === 'theorie')
    assert(course?.blocks.some((block) => block.kind === 'heading' && block.text === unit.theorySection), unit.id)
    const presentation = unit.choice.kind === 'multiple' ? 'qcm-multiple' : 'vrai-faux'
    for (const diploma of ['CFC', 'AFP']) {
      const page = { ...config(diploma, unit.module, 'verification'), logistiquePresentation: presentation }
      const result = generateLogistique(page, 43, [unit])
      assert.equal(result.bankQuestionCap, Number(unit.approvedFor.includes(diploma)))
      if (!result.bankQuestionCap) continue
      const [item] = result.items
      assert.equal(item.logistiqueSource.id, unit.id)
      assert(reviewableLogistiqueAnswer(item))
      const [frozen] = freezeLogistiquePages([{ ...page, libreItems: [item] }])
      assert(validLogistiquePages([frozen]))
      assert.deepEqual(buildPage(frozen, 71).items, [item])
      assert.equal(generateLogistique({ ...page, logistiqueBankRevision: 'logistique-reponses-v009' }, 43).bankQuestionCap, 0)
      if (item.logistiqueChoice.kind === 'multiple') {
        assert.deepEqual(item.logistiqueChoice.correct, unit.choice.correct)
        assert.deepEqual(new Set(item.options), new Set(unit.options))
        assert(!validLogistiquePages([{ ...frozen, libreItems: [{ ...item, options: ['Autre', 'Choix'] }] }]))
      } else {
        assert.deepEqual(item.options, ['Vrai', 'Faux'])
        assert.equal(item.logistiqueChoice.justification, unit.choice.justification)
      }
    }
  }
  const local = newLogistiqueQuestion('103', 'verification', 'vrai-faux')
  assert(!reviewableLogistiqueAnswer({ ...local, prompt: 'Vérifiez cette affirmation.' }))
  assert(!reviewableLogistiqueAnswer({ ...local, prompt: 'Vérifiez cette affirmation.', answer: 'Vrai', logistiqueChoice: { kind: 'true-false', justification: '' } }))
  assert(reviewableLogistiqueAnswer({ ...local, prompt: 'Vérifiez cette affirmation.', answer: 'Vrai' }))
})

test('les documents professionnels gardent leurs sous-questions et leur corrigé après pagination', () => {
  const units = currentLogistiquePublication.units.filter(({ revision }) => revision === 'documents-v012')
  assert.equal(units.length, 4)
  for (const unit of units) {
    const course = currentLogistiquePublication.units.find(({ module, kind }) => module === unit.module && kind === 'theorie')
    assert(course?.blocks.some((block) => block.kind === 'heading' && block.text === unit.theorySection), unit.id)
    assert(validLogistiqueExerciseTable(unit.table), unit.id)
    const incomplete = { ...unit.table, questions: unit.table.questions.slice(0, 2) }
    assert.equal(validLogistiqueExerciseTable(incomplete), false)
    for (const diploma of unit.approvedFor) {
      const page = { ...config(diploma, unit.module, unit.kind), logistiquePresentation: unit.table.presentation, logistiqueWordingMode: 'normal' }
      const worksheet = buildPage(page, 25)
      const [item] = worksheet.items
      assert.deepEqual(item.logistiqueTable, unit.table)
      assert(reviewableLogistiqueAnswer(item))
      const [frozen] = freezeLogistiquePages([{ ...page, libreItems: [item] }])
      assert(validLogistiquePages([frozen]))
      assert.deepEqual(buildPage(frozen, 91).items, [item])
      const questions = [...unit.table.questions, ...unit.table.questions, ...unit.table.questions.slice(0, 2)]
      const longItem = { ...item, logistiqueTable: { ...unit.table, questions } }
      const longWorksheet = { ...worksheet, items: [longItem], blocks: [{ ...worksheet.blocks[0], items: [longItem] }] }
      const pages = splitLogistiquePages(longWorksheet, { a5: true, fontScale: 1.5 }).map((sheet) => ({ ...sheet, configIndex: 0 }))
      const ranges = pages.flatMap(({ blocks }) => blocks.flatMap(({ logistiqueTheorySlices }) => logistiqueTheorySlices ?? []))
        .flatMap(({ subquestionRange }) => subquestionRange ? [subquestionRange] : [])
      assert(ranges.length > 1)
      assert.deepEqual(ranges.flatMap(({ start, end }) => questions.slice(start, end)), questions)
      assert.deepEqual(blockItemsForConfig(pages, 0, 0).items, [longItem])
    }
  }
})

test('les associations textuelles mélangent les définitions sans perdre les paires corrigées', () => {
  const units = currentUnitsFrom('associations-v013')
  assert.equal(units.length, 8)
  for (const unit of units) {
    const theory = currentLogistiquePublication.units.find(({ module, kind }) => module === unit.module && kind === 'theorie')
    assert(theory?.blocks.some((block) => block.kind === 'heading' && block.text === unit.theorySection), unit.id)
    for (const diploma of ['CFC', 'AFP']) {
      const page = { ...config(diploma, unit.module, 'verification'), logistiquePresentation: 'associer-textes' }
      const [item] = buildPage(page, 201).items
      assert.equal(item.logistiqueSource.id, unit.id)
      assert.deepEqual(item.vocabPairs, unit.pairs)
      const definitions = unit.pairs.map(({ right }) => right)
      assert.notDeepEqual(item.options, definitions)
      assert.deepEqual(new Set(item.options), new Set(definitions))
      assert(reviewableLogistiqueAnswer(item))
      const [frozen] = freezeLogistiquePages([{ ...page, libreItems: [item] }])
      assert(validLogistiquePages([frozen]))
      assert.deepEqual(buildPage(frozen, 82).items, [item])
      assert.equal(generateLogistique({ ...page, logistiqueBankRevision: 'logistique-documents-v012' }, 23).bankQuestionCap, 0)
    }
  }
  const unfinished = newLogistiqueQuestion('306', 'verification', 'associer-textes')
  assert(validLogistiquePages([{ ...config('AFP', '306', 'verification'), libreItems: [unfinished] }]))
  assert(!reviewableLogistiqueAnswer({ ...unfinished, prompt: 'Reliez les paires.' }))
  const sample = buildPage({ ...config('AFP', '406', 'verification'), logistiquePresentation: 'associer-textes' }, 25)
  const original = sample.items[0]
  const complete = [...original.vocabPairs, { left: 'Entrée', right: 'Arrivée des articles.' }, { left: 'Sortie', right: 'Départ des articles.' }]
  const extended = { ...original, vocabPairs: complete, labels: complete.map(({ left }) => left),
    options: complete.map(({ right }) => right).reverse() }
  const pages = splitLogistiquePages({ ...sample, items: [extended], blocks: [{ ...sample.blocks[0], items: [extended] }] },
    { a5: true, fontScale: 1.5 }).map((page) => ({ ...page, configIndex: 0 }))
  assert.equal(pages.length, 2)
  assert.deepEqual(pages.map(({ blocks }) => blocks[0].logistiqueTheorySlices[0].subquestionRange),
    [{ start: 0, end: 3 }, { start: 3, end: 6 }])
  assert.deepEqual(blockItemsForConfig(pages, 0, 0).items, [extended])
})

test('frises et décisions utilisent les sections du cours et respectent les diplômes', () => {
  const units = currentUnitsFrom('complementaires-v015')
  assert.equal(units.length, 8)
  for (const unit of units) {
    const theory = currentLogistiquePublication.units.find(({ module, kind }) => module === unit.module && kind === 'theorie')
    assert(theory?.blocks.some((block) => block.kind === 'heading' && block.text === unit.theorySection), unit.id)
    assert(validLogistiqueExerciseTable(unit.table), unit.id)
    for (const diploma of ['CFC', 'AFP']) {
      const page = { ...config(diploma, unit.module, unit.kind), count: 5,
        logistiquePresentation: unit.table.presentation, logistiqueWordingMode: 'normal' }
      const draw = generateLogistique(page, 71)
      const item = draw.items.find((entry) => entry.logistiqueSource.id === unit.id)
      assert.equal(Boolean(item), unit.approvedFor.includes(diploma))
      if (!item) continue
      assert.deepEqual(item.logistiqueTable, unit.table)
      const [frozen] = freezeLogistiquePages([{ ...page, libreItems: [item] }])
      assert(validLogistiquePages([frozen]))
      assert.deepEqual(buildPage(frozen, 267).items, [item])
    }
  }
})

test('les cas mixtes réunissent les trois réponses et dérivent le barème des sous-questions', () => {
  const units = currentLogistiquePublication.units.filter(({ revision }) => revision === 'cas-mixtes-v016')
  assert.equal(units.length, 4)
  for (const unit of units) {
    const theory = currentLogistiquePublication.units.find(({ module, kind }) => module === unit.module && kind === 'theorie')
    assert(theory?.blocks.some((block) => block.kind === 'heading' && block.text === unit.theorySection), unit.id)
    assert(validLogistiqueExerciseTable(unit.table), unit.id)
    assert.equal(logistiqueCasePoints(unit.table), 6)
    const { questions } = unit.table
    assert.deepEqual(questions.map(({ kind }) => kind ?? 'redaction'), ['choix', 'calcul', 'redaction'])
    assert(!validLogistiqueExerciseTable({ ...unit.table, questions: questions.with(0, { ...questions[0], answer: 'Autre choix' }) }))
    assert(!validLogistiqueExerciseTable({ ...unit.table, questions: questions.with(1, { ...questions[1], calculation: '' }) }))
    for (const diploma of unit.approvedFor) {
      const page = { ...config(diploma, unit.module, 'situation'), logistiquePresentation: 'cas-mixte',
        logistiqueBankRevision: 'logistique-cas-mixtes-v016' }
      const worksheet = buildPage(page, 40)
      const [item] = worksheet.items
      assert.equal(item.points, 6)
      assert(reviewableLogistiqueAnswer(item))
      assert(allocateLogistiquePoints([item], 2, 1).conflict)
      assert(!validLogistiquePages([{ ...page, libreItems: [{ ...item, points: 2 }] }]))
      const [frozen] = freezeLogistiquePages([{ ...page, libreItems: [item] }], true)
      assert(validLogistiquePages([frozen]))
      const split = splitLogistiquePages(worksheet, { a5: true, fontScale: 1.5, evaluation: true }).map((sheet) => ({ ...sheet, configIndex: 0 }))
      assert.deepEqual(blockItemsForConfig(split, 0, 0).items, [item])
    }
  }
})

test('les processus gardent les étapes, les réponses et les suites dans l’ordre du cours', () => {
  const units = currentLogistiquePublication.units.filter(({ revision }) => revision === 'processus-v017')
  assert.equal(units.length, 6)
  for (const unit of units) {
    const theory = currentLogistiquePublication.units.find(({ module, kind }) => module === unit.module && kind === 'theorie')
    assert(theory?.blocks.some((block) => block.kind === 'heading' && block.text === unit.theorySection), unit.id)
    assert(validLogistiqueExerciseTable(unit.table), unit.id)
    for (const diploma of unit.approvedFor) {
      const page = { ...config(diploma, unit.module, unit.kind), logistiquePresentation: 'processus-a-completer' }
      const worksheet = buildPage(page, 40)
      const [item] = worksheet.items
      assert.deepEqual(item.logistiqueTable, unit.table)
      assert(reviewableLogistiqueAnswer(item))
      const [frozen] = freezeLogistiquePages([{ ...page, libreItems: [item] }])
      assert(validLogistiquePages([frozen]))
      assert.equal(generateLogistique({ ...page, logistiqueBankRevision: 'logistique-cas-mixtes-v016' }, 20).bankQuestionCap, 0)
      const rows = [...unit.table.rows, ['Tracer', 'Enregistrer le résultat.'], ['Confirmer', { answer: 'Informer le prochain poste.' }]]
      const long = { ...item, logistiqueTable: { ...unit.table, rows } }
      assert(validLogistiqueExerciseTable(long.logistiqueTable))
      const pages = splitLogistiquePages({ ...worksheet, items: [long], blocks: [{ ...worksheet.blocks[0], items: [long] }] },
        { a5: true, fontScale: 1.5 }).map((sheet) => ({ ...sheet, configIndex: 0 }))
      assert.equal(pages.length, 2)
      assert.deepEqual(pages.flatMap(({ blocks }) => blocks[0].logistiqueTheorySlices ?? [])
        .flatMap(({ subquestionRange }) => rows.slice(subquestionRange.start, subquestionRange.end)), rows)
      assert.deepEqual(blockItemsForConfig(pages, 0, 0).items, [long])
    }
  }
})

test('les applications 300 à 600 suivent le cours, le programme du diplôme et les révisions de banque', () => {
  const units = currentLogistiquePublication.units.filter(({ revision }) => revision === 'applications-v019')
  assert.equal(units.length, 8)
  assert.equal(units.filter(({ approvedFor }) => approvedFor.includes('AFP')).length, 6)
  assert.deepEqual(units.map(({ module }) => module), ['302', '309', '402', '404', '502', '504', '602', '605'])
  for (const unit of units) {
    const theory = currentLogistiquePublication.units.find(({ module, kind }) => module === unit.module && kind === 'theorie')
    assert(theory?.blocks.some((block) => block.kind === 'heading' && block.text === unit.theorySection), unit.id)
    assert(validLogistiqueExerciseTable(unit.table), unit.id)
    for (const diploma of ['CFC', 'AFP']) {
      const page = { ...config(diploma, unit.module, unit.kind), logistiquePresentation: unit.table.presentation }
      const [item] = generateLogistique(page, 20, [unit]).items
      assert.equal(item?.logistiqueSource.id, unit.approvedFor.includes(diploma) ? unit.id : undefined)
      assert.equal(generateLogistique({ ...page, logistiqueBankRevision: 'logistique-graphiques-v018' }, 20).bankQuestionCap, 0)
      if (!item) continue
      assert(reviewableLogistiqueAnswer(item), unit.id)
      const [frozen] = freezeLogistiquePages([{ ...page, libreItems: [item] }], true)
      assert(validLogistiquePages([frozen]), unit.id)
      assert.deepEqual(buildPage(frozen, 30).items, [item])
    }
  }
})

test('les questions sur photo imposent un support élève et conservent leur présentation et leurs réponses', () => {
  const units = currentLogistiquePublication.units.filter(({ revision }) => revision === 'questions-photo-v023')
  assert.equal(units.length, 7)
  for (const unit of units) {
    const theory = currentLogistiquePublication.units.find(({ module, kind }) => module === unit.module && kind === 'theorie')
    assert(theory?.blocks.some((block) => block.kind === 'heading' && block.text === unit.theorySection), unit.id)
    const { image, lines, presentation } = unit.photoTask
    assert(existsSync(root + '/public' + image.src), unit.id)
    for (const diploma of ['CFC', 'AFP']) {
      const page = { ...config(diploma, unit.module, 'verification'), logistiquePresentation: presentation }
      const [item] = generateLogistique({ ...page, logistiqueBankRevision: 'logistique-questions-photo-v023' }, 20).items
      assert.equal(item?.logistiqueSource.id, unit.approvedFor.includes(diploma) ? unit.id : undefined)
      assert.equal(generateLogistique({ ...page, logistiqueBankRevision: 'logistique-distribution-illustree-v022' }, 20).bankQuestionCap, 0)
      if (!item) continue
      assert.equal(item.answer, unit.answer)
      assert.equal(item.logistiquePhotoPresentation, presentation)
      assert.deepEqual(item.logistiqueImage, image)
      assert.deepEqual(item.logistiqueResponseLines, { kind: 'simple', count: lines })
      assert(reviewableLogistiqueAnswer(item))
      const [frozen] = freezeLogistiquePages([{ ...page, libreItems: [item] }])
      assert(validLogistiquePages([frozen]))
      assert.deepEqual(buildPage(frozen, 30).items, [item])
      const missing = { ...item, logistiqueImage: undefined }
      const hidden = { ...item, logistiqueImage: { ...image, visibility: 'answers' } }
      assert(!reviewableLogistiqueAnswer(missing))
      assert(!validLogistiquePages([{ ...frozen, libreItems: [missing] }]))
      assert(!validLogistiquePages([{ ...frozen, a5RightLibre: { id: 'droite', items: [hidden] } }]))
    }
  }
})

test('les associations et classements gardent les paires en changeant de tirage et de formulation', () => {
  const units = currentLogistiquePublication.units.filter((unit) => unit.visualExercise && unit.visualExercise.presentation !== 'qcm-photos')
  assert.equal(new Set(units.map(({ visualExercise }) => visualExercise.presentation)).size, 3)
  for (const unit of units) {
    const { presentation, photos } = unit.visualExercise
    assert(photos.every(({ src }) => existsSync(`${root}/public${src}`)), unit.id)
    for (const diploma of ['CFC', 'AFP']) {
      const page = { ...config(diploma, unit.module, 'verification'), logistiquePresentation: presentation }
      const read = (exercise) => new Map(exercise.photos.map(({ src, target }) => [src, target]))
      const letterOrders = new Set()
      for (const seed of [6, 13, 29, 43, 109, 293, 1821, 4053]) {
        const [item] = generateLogistique(page, seed, [unit]).items
        const [falc] = generateLogistique({ ...page, logistiqueWordingMode: 'falc' }, seed, [unit]).items
        assert.deepEqual(item.logistiqueVisualExercise, falc.logistiqueVisualExercise, unit.id)
        assert.deepEqual(read(item.logistiqueVisualExercise), read(unit.visualExercise), unit.id)
        assert.equal(falc.prompt, unit.wording.falc)
        assert(reviewableLogistiqueAnswer(item))
        const letters = item.logistiqueVisualExercise.targets.map(({ id }) => id)
        letterOrders.add(letters.join('|'))
        const [frozen] = freezeLogistiquePages([{ ...page, libreItems: [falc] }])
        assert(validLogistiquePages([frozen]))
        assert.deepEqual(buildPage(frozen, 50).items, [falc])
        const invalid = { ...falc, logistiqueVisualExercise: { ...falc.logistiqueVisualExercise,
          photos: [{ ...photos[0], src: '/assets/logistique/600/604/cfc/log-604-canal-direct-photo-v010.webp' }, ...photos.slice(1)],
        } }
        if (diploma === 'AFP') assert(!validLogistiquePages([{ ...frozen, libreItems: [invalid] }]))
      }
      assert(letterOrders.size > 1, unit.id)
    }
  }
})

test('les trois activités du 105 reprennent une fois chacun des neuf pictogrammes SGH de la théorie', () => {
  for (const diploma of ['CFC', 'AFP']) {
    const theory = generateLogistique(config(diploma, '105', 'theorie'), 7)
    const symbols = theory.items.flatMap(({ theoryBlock }) => theoryBlock?.kind === 'image-row'
      ? theoryBlock.cells.map(({ src }) => src).filter((src) => src.includes('pictogramme'))
      : [])
    const uses = []
    for (const logistiquePresentation of ['associer-photos-termes', 'associer-photos-definitions', 'classer-photos']) {
      const cfg = { ...config(diploma, '105', 'verification'), logistiquePresentation, logistiqueBankRevision: 'logistique-exercices-sgh-v039' }
      const [item] = generateLogistique(cfg, 25).items
      assert(item.logistiqueWording?.falc && item.logistiqueWording?.normal)
      assert(item.logistiqueVisualExercise.photos.every(({ src }) => existsSync(root + '/public' + src)))
      uses.push(...item.logistiqueVisualExercise.photos.map(({ src }) => src))
      const [saved] = freezeLogistiquePages([{ ...cfg, libreItems: [item] }], true)
      assert(validLogistiquePages([saved]))
      assert.deepEqual(buildPage(saved, 45).items, [item])
    }
    assert.equal(uses.length, 9)
    assert.deepEqual(uses.sort(), symbols.sort())
  }
})

test('le QCM illustré mélange trois choix et garde une seule bonne photo après enregistrement', () => {
  for (const diploma of ['CFC', 'AFP']) for (const module of ['105', '306', '403', '405', '408', '409', '410', '601', '602', '608', '801']) {
    for (const domain of [`logistique-${diploma.toLowerCase()}`, 'logistique-eva']) {
      const page = { ...config(diploma, module, 'verification'), domain, logistiquePresentation: 'qcm-photos' }
      const positions = new Set()
      for (let seed = 1; seed <= 48; seed++) {
        const [item] = generateLogistique(page, seed * 104729).items
        const { photos } = item.logistiqueVisualExercise
        assert.equal(photos.length, 3)
        assert.equal(new Set(photos.map(({ src }) => src)).size, 3)
        assert(photos.every(({ src, alt }) => alt && existsSync(root + '/public' + src)))
        const correct = photos.findIndex(({ target }) => target === LOGISTIQUE_CORRECT_PHOTO)
        positions.add(correct)
        assert.equal(item.answer, `Photo ${'ABC'[correct]}`)
        assert.equal(photos.filter(({ target }) => target === LOGISTIQUE_DISTRACTOR_PHOTO).length, 2)
        const [saved] = freezeLogistiquePages([{ ...page, libreItems: [item] }], true)
        assert(validLogistiquePages([saved]))
        assert.deepEqual(buildPage(saved, 27).items, [item])
        const invalid = { ...item, logistiqueVisualExercise: { ...item.logistiqueVisualExercise,
          photos: photos.map((photo) => ({ ...photo, target: LOGISTIQUE_CORRECT_PHOTO })) } }
        assert(!validLogistiquePages([{ ...saved, libreItems: [invalid] }]))
      }
      assert.equal(positions.size, 3)
    }
  }
})

test('les QCM des supports de charge et des formes de stockage gardent les photos du cours et les barèmes', () => {
  const before = logistiquePublications.find(({ revision }) => revision === 'logistique-entrainements-reception-production-v114')
  const after = logistiquePublications.find(({ revision }) => revision === 'logistique-qcm-photos-v115')
  assert.deepEqual(after.units.slice(0, before.units.length), before.units)
  const additions = after.units.slice(before.units.length)
  assert.equal(additions.length, 9)
  for (const module of ['306', '403']) {
    const bank = additions.filter(unit => unit.module === module)
    assert.equal(bank.length, module === '306' ? 5 : 4)
    assert.equal(new Set(bank.map(({ visualExercise }) => visualExercise.photos[0].src)).size, bank.length)
    for (const unit of bank) {
      assert.deepEqual(unit.approvedFor, ['CFC', 'AFP'])
      assert.equal(unit.assessment.points, 1)
      assert.equal(unit.assessment.bloom, 'comprendre')
      assert(unit.assessment.criteria && unit.theorySection && unit.wording.falc !== unit.wording.normal)
      assert(unit.visualExercise.photos.every(({ src }) => existsSync(root + '/public' + src)))
    }
  }
})

test('les QCM illustrés v148 couvrent cinq modules et conservent les révisions précédentes', () => {
  const previous = logistiquePublications.find(({ revision }) => revision === 'logistique-falc-illustrations-v147')
  const publication = logistiquePublications.find(({ revision }) => revision === 'logistique-qcm-photos-v148')
  const expectedSections = { 101: '1.1 Activités logistiques', 209: '9.1.1 Le droit de réclamation' }
  const relinked = []
  for (const [index, before] of previous.units.entries()) {
    const after = publication.units[index]
    if (before === after) continue
    assert.equal(after.theorySection, expectedSections[before.module], before.id)
    assert.notEqual(after.theorySection, before.theorySection, before.id)
    assert.deepEqual(after, { ...before, theorySection: after.theorySection })
    relinked.push(before.module)
  }
  assert.deepEqual(relinked.sort(), [...Array(14).fill('101'), '209'])
  const additions = publication.units.slice(previous.units.length)
  assert.equal(additions.length, 26)
  assert.equal(new Set(additions.map(({ id }) => id)).size, additions.length)
  const byModule = { 409: 6, 410: 6, 601: 5, 602: 5, 801: 4 }
  for (const [module, count] of Object.entries(byModule)) {
    const bank = additions.filter((unit) => unit.module === module)
    assert.equal(bank.length, count)
    assert.equal(new Set(bank.map(({ visualExercise }) => visualExercise.photos[0].src)).size, count)
    for (const unit of bank) {
      assert.equal(unit.kind, 'verification')
      assert.deepEqual(unit.approvedFor, ['CFC', 'AFP'])
      assert.equal(unit.assessment.points, 1)
      assert(unit.assessment.criteria && unit.theorySection && unit.wording.falc !== unit.wording.normal)
      assert.equal(unit.visualExercise.presentation, 'qcm-photos')
      assert(unit.visualExercise.photos.every(({ src, alt }) => alt && existsSync(root + '/public' + src)))
    }
    for (const diploma of ['CFC', 'AFP']) {
      const type = catalog.logistiqueType(config(diploma, module, 'verification').exerciseType)
      assert.equal(logistiqueQuestionItems(type, [module], previous.revision, 'qcm-photos').length, 0)
      const items = logistiqueQuestionItems(type, [module], publication.revision, 'qcm-photos')
      assert.equal(items.length, count)
      assert(items.every(({ logistiqueSource, points, logistiqueAssessment }) =>
        logistiqueSource.module === module && points === 1 && logistiqueAssessment.bloom === 'comprendre'))
    }
  }

  const page = { ...config('AFP', '409', 'verification'), logistiqueBankRevision: publication.revision,
    logistiquePresentation: 'qcm-photos' }
  const items = logistiqueQuestionItems(catalog.logistiqueType(page.exerciseType), ['409'], publication.revision, 'qcm-photos')
  const sheets = splitLogistiquePages(buildPage({ ...page, count: items.length, libreItems: items }, 42))
  assert.equal(sheets[0].items.length, 2)
  assert.deepEqual(sheets.flatMap((sheet) => sheet.items), items)
})

test('les formulations relues gardent les données, le corrigé et les droits des mêmes exercices', () => {
  const previous = new Map(logistiquePublications.find(({ revision }) => revision === 'logistique-supports-4-3-v024').units
    .map((unit) => [unit.id, unit]))
  const reviewed = logistiquePublications.find(({ revision }) => revision === 'logistique-distribution-formulations-v105')
  const units = reviewed.units.filter((unit) => unit.wording && previous.has(unit.id))
  const values = (text) => (text.match(/\d+(?:[’'.,]\d+)*/g) ?? []).sort()
  assert(units.length >= 600)
  assert.equal(new Set(units.filter(({ approvedFor }) => approvedFor.includes('AFP')).map(({ module }) => module)).size, 63)
  for (const unit of units) {
    const old = previous.get(unit.id)
    assert.deepEqual([unit.module, unit.kind, unit.answer, unit.calculation, unit.approvedFor],
      [old.module, old.kind, old.answer, old.calculation, old.approvedFor], unit.id)
    assert.equal(unit.prompt, unit.wording.normal)
    assert.notEqual(unit.wording.normal, unit.wording.falc, unit.id)
    assert.deepEqual(values(unit.wording.normal), values(old.prompt), unit.id)
    assert.deepEqual(values(unit.wording.falc), values(old.prompt), unit.id)
    for (const [index, question] of (unit.table?.questions ?? []).entries()) {
      const { wording, ...unchanged } = question
      assert.deepEqual(unchanged, old.table.questions[index], unit.id)
      if (wording) assert.deepEqual(values(wording.falc), values(unchanged.prompt), unit.id)
    }
  }
})

test('les relectures FALC respectent les diplômes et gardent les données et corrigés', () => {
  for (const [scope, beforeRevision, afterRevision, count, afpCount, subquestionCount] of [
    ['7', 'logistique-inventaire-finances-tableaux-v059', 'logistique-inventaire-finances-formulations-v060', 130, 24, 6],
    ['8', 'logistique-informatique-tableaux-v064', 'logistique-informatique-formulations-v065', 168, 102, 0],
    ['9', 'logistique-informatique-formulations-v065', 'logistique-projets-formulations-v066', 50, 0, 3],
    [['105'], 'logistique-stockage-tableaux-v071', 'logistique-marchandises-formulations-v072', 35, 29, 0],
    [['106', '107'], 'logistique-marchandises-formulations-v072', 'logistique-dechets-formulations-v073', 68, 58, 0],
    [['108', '109', '110'], 'logistique-dechets-formulations-v073', 'logistique-environnement-donnees-stocks-formulations-v074', 118, 105, 0],
    [['201', '202', '203'], 'logistique-environnement-donnees-stocks-formulations-v074', 'logistique-relation-equipe-formulations-v075', 115, 100, 0],
    [['204', '205', '206'], 'logistique-relation-equipe-formulations-v075', 'logistique-marche-marketing-communication-formulations-v076', 132, 112, 0],
    [['207', '208', '209'], 'logistique-marche-marketing-communication-formulations-v076', 'logistique-avant-vente-vente-sav-formulations-v077', 119, 101, 3],
    ['3', 'logistique-ancienne-banque-v101', 'logistique-approvisionnement-formulations-v102', 464, 408, 6],
    ['4', 'logistique-approvisionnement-formulations-v102', 'logistique-stockage-formulations-v103', 184, 174, 9],
    ['5', 'logistique-stockage-formulations-v103', 'logistique-production-formulations-v104', 102, 0, 3],
    ['6', 'logistique-production-formulations-v104', 'logistique-distribution-formulations-v105', 274, 227, 15],
  ]) {
    const inScope = (module) => Array.isArray(scope) ? scope.includes(module) : module.startsWith(scope)
    const previous = logistiquePublications.find(({ revision }) => revision === beforeRevision)
    const current = logistiquePublications.find(({ revision }) => revision === afterRevision)
    const before = new Map(previous.units.map((unit) => [unit.id, unit]))
    const rewritten = current.units.filter((unit) => unit !== before.get(unit.id))
    const numbers = (text) => (text.match(/[−-]?\d+(?:[’'.,]\d+)*/g) ?? []).sort()
    assert.equal(rewritten.length, count)
    assert.equal(rewritten.filter(({ approvedFor }) => approvedFor.includes('AFP')).length, afpCount)
    let reviewedSubquestions = 0
    for (const unit of rewritten) {
      const old = before.get(unit.id)
      const { wording, ...unchanged } = unit
      assert(inScope(unit.module) && !old.wording, unit.id)
      assert.equal(wording.normal, old.prompt, unit.id)
      assert.notEqual(wording.falc, old.prompt, unit.id)
      assert.deepEqual(numbers(wording.falc), numbers(old.prompt), unit.id)
      assert.equal(wording.falc.split('___').length, old.prompt.split('___').length, unit.id)
      if (unit.table !== old.table) {
        const questions = unit.table.questions.map(({ wording, ...question }, index) => {
          assert.equal(wording.normal, old.table.questions[index].prompt, unit.id)
          assert.notEqual(wording.falc, wording.normal, unit.id)
          assert.deepEqual(numbers(wording.falc), numbers(wording.normal), unit.id)
          reviewedSubquestions++
          return question
        })
        unchanged.table = { ...unchanged.table, questions }
      }
      assert.deepEqual(unchanged, old, unit.id)
    }
    assert.equal(reviewedSubquestions, subquestionCount)
    assert(current.units.filter((unit) => inScope(unit.module) && 'prompt' in unit).every((unit) => unit.wording))
  }
})

test('la relecture des calculs corrige les répétitions sans modifier le lot déjà relu', () => {
  const earlier = logistiquePublications.find(({ revision }) => revision === 'logistique-formulations-v025')
  const current = logistiquePublications.find(({ revision }) => revision === 'logistique-calculs-formulations-v026')
  const updated = new Map(current.units.map((unit) => [unit.id, unit]))
  for (const unit of earlier.units.filter(({ wording, kind }) => wording || kind !== 'maths')) {
    assert.strictEqual(updated.get(unit.id), unit)
  }
  const id = 'log-409-maths-v005-controle-1'
  assert.match(earlier.units.find((unit) => unit.id === id).prompt, /contrôles contrôlés/)
  const { wording } = updated.get(id)
  assert.match(wording.normal, /Le relevé porte sur 124 contrôles\. Il indique 13 écarts/)
  assert.match(wording.falc, /Il indique 13 écarts\.\nCalculez le taux d’écart en pourcentage/)
})

test('les problèmes de transport et de bureautique reformulés conservent leur calcul et leur corrigé', () => {
  const older = logistiquePublications.find(({ revision }) => revision === 'logistique-transport-ferroviaire-illustre-v037')
  const current = logistiquePublications.find(({ revision }) => revision === 'logistique-transport-numerique-formulations-v038')
  const originals = new Map(older.units.map((unit) => [unit.id, unit]))
  const revised = current.units.filter((unit) => originals.get(unit.id) !== unit)
  assert.equal(revised.length, 49)
  assert.equal(revised.filter(({ approvedFor }) => approvedFor.includes('AFP')).length, 20)
  for (const { wording, prompt, ...unit } of revised) {
    const { prompt: previous, ...original } = originals.get(unit.id)
    assert.equal(unit.kind, 'maths')
    assert.notEqual(previous, prompt)
    assert.equal(wording.normal, prompt)
    assert.notEqual(wording.normal, wording.falc)
    assert(wording.falc.includes('\n'), unit.id)
    assert.deepEqual(unit, original)
  }
  for (const diploma of ['CFC', 'AFP']) {
    const type = catalog.logistiqueType(config(diploma, '606', 'maths').exerciseType)
    const examples = logistiqueQuestionItems(type, ['606'], current.revision)
    const sample = examples.find(({ logistiqueSource }) => logistiqueSource.id === 'log-606-maths-v005-rplp-2')
    assert.equal(sample.prompt, sample.logistiqueWording[diploma === 'AFP' ? 'falc' : 'normal'])
    assert.equal(sample.answer, 'CHF 140,4')
  }
})

test('les vérifications des dossiers ont une version FALC qui garde la notion et les références', () => {
  const publication = logistiquePublications.find(({ revision }) => revision === 'logistique-verification-formulations-v027')
  const units = publication.units.filter(({ revision, kind }) => /^dossiers-\d{3}-v005$/.test(revision) && kind === 'verification')
  assert(units.every(({ wording }) => wording))
  assert.match(units.find(({ id }) => id === 'log-401-verification-v005-terme-1').wording.falc,
    /^Que veut dire « Affinage » \?\nRépondez avec vos mots\.$/u)
  assert.match(units.find(({ prompt }) => prompt.includes('$E$1')).wording.falc, /\$E\$1/u)
})

test('les deux premiers modules ont les deux formulations jusque dans les frises et les textes à trous', () => {
  const publication = logistiquePublications.find(({ revision }) => revision === 'logistique-fondations-formulations-v028')
  const units = publication.units.filter(({ module, kind }) => ['100', '101'].includes(module) &&
    ['maths', 'verification', 'situation'].includes(kind))
  assert(units.every(({ wording }) => wording))
  for (const [presentation, count] of [['avec-liste', 3], ['frise-chronologique', 2]]) {
    const cfc = { ...config('CFC', '101', 'verification'), count, logistiquePresentation: presentation, logistiqueBankRevision: publication.revision }
    const afp = { ...cfc, ...config('AFP', '101', 'verification'), count }
    const normal = generateLogistique(cfc, 17).items
    const falc = generateLogistique({ ...cfc, logistiqueWordingMode: 'falc' }, 17).items
    assert.equal(normal.length, count)
    const content = ({ prompt, ...item }) => item
    assert.deepEqual(falc.map(content), normal.map(content))
    const afpPrompts = new Map(generateLogistique(afp, 17).items.map((item) => [item.logistiqueSource.id, item.prompt]))
    for (const item of falc) {
      assert.equal(item.prompt, item.logistiqueWording.falc)
      assert.equal(afpPrompts.get(item.logistiqueSource.id), item.prompt)
    }
  }
})

test('le choix Normal ou FALC garde le tirage, les deux moitiés et les changements locaux', () => {
  const page = { ...config('CFC', '301', 'maths'), count: 40 }
  const normal = generateLogistique(page, 17).items
  const falc = generateLogistique({ ...page, logistiqueWordingMode: 'falc' }, 17).items
  const afp = generateLogistique({ ...page, ...config('AFP', '301', 'maths'), count: 40 }, 17).items
  assert.deepEqual(falc.map(({ logistiqueSource, answer, calcAnswer }) => [logistiqueSource, answer, calcAnswer]),
    normal.map(({ logistiqueSource, answer, calcAnswer }) => [logistiqueSource, answer, calcAnswer]))
  const sample = falc.find((item) => item.logistiqueWording)
  assert(sample)
  assert.equal(sample.prompt, sample.logistiqueWording.falc)
  assert.equal(afp.find((item) => item.logistiqueSource.id === sample.logistiqueSource.id)?.prompt, sample.prompt)
  assert.equal(normal.find((item) => item.logistiqueSource.id === sample.logistiqueSource.id)?.prompt, sample.logistiqueWording.normal)
  const historical = generateLogistique({ ...page, logistiqueWordingMode: 'falc', logistiqueBankRevision: 'logistique-supports-4-3-v024' }, 17).items
  assert.equal(historical.find((item) => item.logistiqueSource.id === sample.logistiqueSource.id)?.logistiqueWording, undefined)

  const left = { ...sample, libreId: 'question-a', points: 3.5, libreLocked: true }
  const right = { ...left, libreId: 'question-b', prompt: 'Énoncé personnalisé par le formateur.', libreCorrectionPending: true }
  const [frozen] = freezeLogistiquePages([{ ...page, libreId: 'exercice-a', logistiqueWordingMode: 'falc', libreItems: [left],
    a5RightLibre: { id: 'exercice-b', items: [right] } }])
  assert(validLogistiquePages([frozen]))
  assert.equal(buildPage(pageForA5Half(frozen, 'left'), 17).items[0].prompt, left.prompt)
  assert.equal(buildPage(pageForA5Half(frozen, 'right'), 17).items[0].prompt, right.prompt)
  assert.deepEqual(applyLogistiqueWording(left, 'normal'), { ...left, prompt: left.logistiqueWording.normal })
  assert.strictEqual(applyLogistiqueWording(right, 'normal'), right)
  assert(!validLogistiquePages([{ ...frozen, logistiqueWordingMode: 'simplifie' }]))

  const casePage = { ...config('CFC', '308', 'situation'), logistiquePresentation: 'cas-mixte', count: 2 }
  const mixed = generateLogistique(casePage, 17).items.find(({ logistiqueSource }) => logistiqueSource.id === 'log-308-cas-masse-v016')
  assert(mixed)
  const simplified = applyLogistiqueWording(mixed, 'falc')
  assert.notEqual(simplified.prompt, mixed.prompt)
  assert.deepEqual(simplified.logistiqueTable.questions.map(({ prompt, wording, ...question }) => question),
    mixed.logistiqueTable.questions.map(({ prompt, wording, ...question }) => question))
  assert.equal(simplified.points, 6)
})

test('les deux présentations de graphiques gardent les valeurs, les repères et le corrigé', () => {
  const units = currentLogistiquePublication.units.filter(({ revision }) => revision === 'graphiques-v018')
  assert.equal(units.length, 4)
  for (const unit of units) {
    const theory = currentLogistiquePublication.units.find(({ module, kind }) => module === unit.module && kind === 'theorie')
    assert(theory?.blocks.some((block) => block.kind === 'heading' && block.text === unit.theorySection), unit.id)
    assert(validLogistiqueExerciseTable(unit.table), unit.id)
    assert(!validLogistiqueExerciseTable({ ...unit.table, rows: [['A', '12'], ['A', '5']] }))
    assert(!validLogistiqueExerciseTable({ ...unit.table, rows: [['A', '-1'], ['B', '5']] }))
    for (const diploma of unit.approvedFor) {
      const page = { ...config(diploma, unit.module, unit.kind), logistiquePresentation: unit.table.presentation, logistiqueWordingMode: 'normal' }
      const [item] = buildPage(page, 30).items
      assert.deepEqual(item.logistiqueTable, unit.table)
      assert(reviewableLogistiqueAnswer(item))
      const [frozen] = freezeLogistiquePages([{ ...page, libreItems: [item] }])
      assert(validLogistiquePages([frozen]))
      assert.deepEqual(buildPage(frozen, 161).items, [item])
      assert.equal(generateLogistique({ ...page, logistiqueBankRevision: 'logistique-processus-v017' }, 20).bankQuestionCap, 0)
    }
  }
})

test('la trame de réception calcule les étapes liées, respecte les protections et fige le document', () => {
  const scenario = initialLogistiqueStory
  for (const diploma of ['CFC', 'AFP']) {
    const page = { ...config(diploma, '303', 'maths'), count: 3,
      logistiqueSelection: { modules: ['601', '303', '312'], quantities: { 303: 1, 312: 1, 601: 1 } },
      logistiqueEvaluation: { mode: 'histoire', story: scenario } }
    const draw = generateLogistique(page, 31)
    assert.equal(draw.bankQuestionCap, 3)
    assert.deepEqual(draw.items.map(({ logistiqueSource }) => logistiqueSource.module), ['303', '312', '601'])
    assert.match(draw.items[0].logistiqueNarrative, /Chez EnterSite, vous suivez/)
    assert(!draw.items[1].logistiqueNarrative.includes(scenario.company))
    assert.equal(draw.items[0].calcAnswer, '56 − 60 = -4')
    assert.equal(draw.items[1].calcAnswer, '56 − 5 = 51')
    assert.match(draw.items[2].answer, /44 unité.*7 unité.*0 unité/)
    assert.equal(draw.items.reduce((points, item) => points + item.points, 0), 9)
    assert.equal(validLogistiquePages([page]), true)
    const updatedStory = { ...scenario, ordered: 55 }
    const updated = applyLogistiqueStoryChange(scenario, updatedStory, page.logistiqueSelection.modules, draw.items)
    assert.strictEqual(updated.items[0], draw.items[0])
    assert.strictEqual(updated.items[1], draw.items[1])
    assert.match(updated.items[2].answer, /51 unité.*0 unité.*4 unité/)
    assert(applyLogistiqueStoryChange(scenario, updatedStory, page.logistiqueSelection.modules,
      draw.items.with(2, { ...draw.items[2], libreLocked: true })).conflict)
    assert(applyLogistiqueStoryChange({ ...scenario, introductionLocked: true },
      { ...updatedStory, introductionLocked: true }, page.logistiqueSelection.modules).conflict)
    const [frozen] = freezeLogistiquePages([page], true)
    assert.deepEqual(frozen.libreItems, draw.items)
    assert.deepEqual(buildPage(frozen, 55).items, draw.items)
    const independent = { ...frozen, logistiqueEvaluation: { mode: 'independantes', story: scenario } }
    assert(buildPage(independent, 55).items.every((item) => !item.logistiqueNarrative))
    assert.match(frozen.libreItems[0].logistiqueNarrative, /Chez EnterSite/)
    assert.equal(validLogistiquePages([{ ...page, logistiqueSelection: { modules: ['105'] } }]), false)
    assert.equal(validLogistiquePages([{ ...page, logistiqueEvaluation: { mode: 'histoire', story: { ...scenario, held: 99 } } }]), false)
  }
  assert(validLogistiqueStory(logistiqueStoryVariant(scenario, 20261127)))
  assert.deepEqual(logistiqueStoryVariant(scenario, 20261127), logistiqueStoryVariant(scenario, 20261127))
})

test('une introduction longue se poursuit avant les calculs sans dupliquer les questions', () => {
  const story = {
    ...initialLogistiqueStory,
    introduction: Array(11).fill('Le lot reste au quai pendant le contrôle.').join('\n'),
  }
  const page = buildPage({ ...config('AFP', '303', 'maths'), count: 3,
    logistiqueSelection: { modules: ['303', '312', '601'], quantities: { 303: 1, 312: 1, 601: 1 } },
    logistiqueEvaluation: { mode: 'histoire', story },
  }, 31)
  const sheets = splitLogistiquePages(page, { a5: true, fontScale: 1.5, evaluation: true })
  assert.deepEqual(sheets.flatMap((sheet) => sheet.items), page.items)
  const contexts = sheets.flatMap((sheet) => sheet.blocks.filter((block) => block.document))
  assert(contexts.length > 1)
  assert.equal(contexts.map((block) => block.document.text).join(' ').replace(/\s+/g, ' '),
    page.items[0].logistiqueNarrative.replace(/\s+/g, ' '))
  assert(sheets.slice(0, contexts.length).every((sheet) => !sheet.items.length))
  assert.deepEqual(sheets[contexts.length].blocks[0].logistiqueDetachedNarratives, [0])
})

test('une évaluation enregistrée peut servir de modèle avec des questions renouvelées par module', () => {
  for (const diploma of ['CFC', 'AFP']) {
    const page = { ...config(diploma, '303', 'maths'), count: 4,
      logistiqueSelection: { modules: ['303', '312'], quantities: { 303: 2, 312: 2 } },
      logistiqueEvaluation: { mode: 'independantes', targetPoints: 10, targetMinutes: 15 }, contentSeed: 17 }
    const seed = 110
    const fromBank = buildPage(page, seed).items
    const slots = fromBank.map((item, index) => ({ ...item, libreId: `question-${index}`, points: index + 1 }))
    slots[0].libreLocked = true
    const savedPage = { ...page, libreId: 'activite-garde', libreItems: slots, libreInstruction: 'Montrez votre démarche.' }
    const recipe = { version: 1, pages: freezeLogistiquePages([savedPage], true), seed, evalMode: true,
      institutional: { documentTitle: 'Évaluation logistique' }, pointsPerQuestion: 1, libreMode: false, libreSnapshot: null }
    const untouched = structuredClone(recipe)
    assert(canReuseLogistiqueEvaluation(recipe))
    const result = reuseLogistiqueEvaluation(recipe, 20261128)
    assert(!result.error, result.error)
    assert.match(result.notice, /3 questions renouvelées/)
    const [fresh] = result.recipe.pages
    assert.deepEqual(recipe, untouched)
    assert.strictEqual(fresh.libreItems[0], slots[0])
    assert.equal(fresh.libreInstruction, page.libreInstruction ?? savedPage.libreInstruction)
    assert.deepEqual(fresh.logistiqueSelection, page.logistiqueSelection)
    assert.deepEqual(fresh.logistiqueEvaluation, page.logistiqueEvaluation)
    assert.deepEqual(fresh.libreItems.map((item) => item.points), [1, 2, 3, 4])
    assert.deepEqual(fresh.libreItems.map((item) => item.logistiqueSource.module), slots.map((item) => item.logistiqueSource.module))
    assert(fresh.libreItems.slice(1).every((item) => !slots.some((source) => source.logistiqueSource.id === item.logistiqueSource.id)))
    assert(parseFicheRecipe(result.recipe))
    const double = reuseLogistiqueEvaluation({ ...recipe, sheetFormat: 'a5-double-landscape' }, 20261128)
    assert(!double.error, double.error)
    assert(parseFicheRecipe(double.recipe))
    const [both] = double.recipe.pages
    assert.strictEqual(both.libreItems[0], slots[0])
    assert(both.a5RightLibre.items.length > 0)
    assert(buildPage(pageForA5Half(both, 'left'), seed).items.every((item, index) => item.answer === both.libreItems[index].answer))
    assert.deepEqual(buildPage(pageForA5Half(both, 'right'), seed).items, both.a5RightLibre.items)
  }
})

test('un nouveau tirage narratif respecte les passages protégés et laisse l’original intact', () => {
  const story = { ...initialLogistiqueStory, passages: { 303: { text: 'Vous contrôlez la réception.', locked: true } } }
  const page = { ...config('AFP', '303', 'maths'), count: 3,
    logistiqueSelection: { modules: ['303', '312', '601'], quantities: { 303: 1, 312: 1, 601: 1 } },
    logistiqueEvaluation: { mode: 'histoire', story } }
  const recipe = { version: 1, pages: freezeLogistiquePages([page], true), institutional: {},
    seed: 99, evalMode: true, pointsPerQuestion: 1, libreMode: false, libreSnapshot: null }
  const result = reuseLogistiqueEvaluation(recipe, 20261128)
  assert(!result.error, result.error)
  const [fresh] = result.recipe.pages
  assert.equal(fresh.logistiqueEvaluation.story.expected, story.expected)
  assert.equal(fresh.logistiqueEvaluation.story.received, story.received)
  assert.deepEqual(fresh.logistiqueEvaluation.story.passages, story.passages)
  assert.deepEqual(fresh.libreItems[0], recipe.pages[0].libreItems[0])
  assert.notDeepEqual(fresh.libreItems[2], recipe.pages[0].libreItems[2])
  assert(parseFicheRecipe(result.recipe))
  const blocked = { ...page, logistiqueEvaluation: { mode: 'histoire', story: { ...story, introductionLocked: true } } }
  assert.match(reuseLogistiqueEvaluation({ ...recipe, pages: [blocked] }, 20261128).error, /Déverrouillez l’introduction/)
  assert.match(reuseLogistiqueEvaluation({ ...recipe, pages: [{ ...page, logistiqueBankRevision: 'absente' }] }, 25).error, /révision de banque/)
})

test('la trame inventaire, FIFO et préparation recalcule les seules questions liées', () => {
  for (const diploma of ['CFC', 'AFP']) {
    const story = initialInventoryStory
    const page = { ...config(diploma, '701', 'maths'), count: 3,
      logistiqueSelection: { modules: ['601', '701', '406'], quantities: { 601: 1, 701: 1, 406: 1 } },
      logistiqueEvaluation: { mode: 'histoire', story } }
    const items = generateLogistique(page, 25).items
    assert.deepEqual(items.map((item) => item.logistiqueSource.module), ['701', '406', '601'])
    assert.equal(items[0].calcAnswer, '84 − 88 = -4')
    assert.match(items[1].answer, /24 unités.*34 unités/)
    assert.match(items[2].answer, /58 unités.*26 unités.*0 unité/)
    const changed = applyLogistiqueStoryChange(story, { ...story, held: 28 }, page.logistiqueSelection.modules, items)
    assert.strictEqual(changed.items[0], items[0])
    assert.match(changed.items[1].answer, /28 unités.*30 unités/)
    assert.strictEqual(changed.items[2], items[2])
    const enlarged = generateLogistique({ ...page, logistiqueEvaluation: { ...page.logistiqueEvaluation,
      story: { ...story, ordered: 100 } } }, 25).items
    assert.match(enlarged[1].answer, /24 unités.*60 unités/)
    assert.match(enlarged[2].answer, /84 unités.*0 unité.*16 unités/)
    const intendedOrder = { ...story, passages: { 406: { text: 'Le lot ancien sort d’abord.', locked: true } } }
    assert(applyLogistiqueStoryChange(intendedOrder, { ...intendedOrder, held: 20 }, page.logistiqueSelection.modules).conflict)
    assert(!applyLogistiqueStoryChange(intendedOrder, { ...intendedOrder, expected: 81 }, page.logistiqueSelection.modules).conflict)
    assert(validLogistiquePages([page]))
    assert(!validLogistiquePages([{ ...page, logistiqueSelection: { modules: ['312'] } }]))
    assert(!validLogistiqueStory({ ...story, passages: { 303: { text: 'Au quai.' } } }))
    const [frozen] = freezeLogistiquePages([page], true)
    assert.deepEqual(buildPage(frozen, 77).items, items)
  }
})

test('la trame d’expédition relie le carton disponible, le cerclage, le tarif et le reliquat', () => {
  const story = initialDispatchStory
  for (const diploma of ['CFC', 'AFP']) {
    const page = { ...config(diploma, '602', 'maths'), count: 3,
      logistiqueSelection: { modules: ['605', '602', '603'], quantities: { 602: 1, 603: 1, 605: 1 } },
      logistiqueEvaluation: { mode: 'histoire', story } }
    assert(validLogistiquePages([page]))
    const items = generateLogistique(page, 25).items
    assert.deepEqual(items.map(({ logistiqueSource }) => logistiqueSource.id),
      ['602', '603', '605'].map((code) => 'log-histoire-expedition-' + code + '-v036'))
    assert.deepEqual(items.map(({ answer }) => answer), [
      'Il faut 10 cartons. Vous en préparez 9.',
      'Prévoyez 18 bandes de cerclage.',
      'L’affranchissement coûte CHF 63. Il reste 2 pièces à expédier.',
    ])
    const [frozen] = freezeLogistiquePages([page], true)
    assert.deepEqual(buildPage(frozen, 77).items, items)

    const changed = applyLogistiqueStoryChange(story, { ...story, ordered: 10 }, page.logistiqueSelection.modules, items)
    assert.deepEqual(changed.items.map(({ answer }) => answer), [
      'Il faut 8 cartons. Vous en préparez 8.',
      'Prévoyez 16 bandes de cerclage.',
      'L’affranchissement coûte CHF 56. Il reste 0 pièce à expédier.',
    ])
    const empty = applyLogistiqueStoryChange(story, { ...story, received: 2 }, page.logistiqueSelection.modules, items)
    assert.equal(empty.items[1].answer, 'Prévoyez 0 bande de cerclage.')
    assert.equal(empty.items[2].answer, 'L’affranchissement coûte CHF 0. Il reste 74 pièces à expédier.')
    const locked = { ...story, passages: { 605: { text: 'Affranchissement de neuf colis.', locked: true } } }
    assert(applyLogistiqueStoryChange(locked, { ...locked, ordered: 10 }, page.logistiqueSelection.modules).conflict)
    assert(!validLogistiqueStory({ ...story, ordered: 0 }))
    assert(!validLogistiqueStory({ ...story, held: 12 }))
    for (let seed = 20; seed < 40; seed++) assert(validLogistiqueStory(logistiqueStoryVariant(story, seed)))
  }
})

test('les trames de pesage et de retour mêlent les formats et protègent les étapes', () => {
  for (const diploma of ['CFC', 'AFP']) {
    for (const [story, modules, formats] of [
      [initialWeighingStory, weighingStoryModules, ['text', 'select', 'text']],
      [initialReturnsStory, returnsStoryModules, ['text', 'select', 'text']],
    ]) {
      const page = { ...config(diploma, modules[0], 'maths'), domain: 'logistique-eva', count: 3,
        logistiqueSelection: { modules: [...modules].reverse(), quantities: Object.fromEntries(modules.map(code => [code, 1])) },
        logistiqueEvaluation: { mode: 'histoire', story } }
      assert(validLogistiquePages([page]))
      const { instruction, items } = generateLogistique(page, 25)
      assert.match(instruction, /consigne de chaque étape/)
      assert.deepEqual(items.map(item => item.logistiqueSource.module), [...modules])
      assert.deepEqual(items.map(item => item.layout), formats)
      assert.equal(items[1].options.filter(option => option === items[1].answer).length, 1)
      assert(items.every(item => item.logistiqueAssessment.bloom && item.logistiqueAssessment.criteria))
      assert.deepEqual(buildPage(freezeLogistiquePages([page], true)[0], 77).items, items)

      const updatedStory = { ...story, received: story.received + 26 }
      const next = applyLogistiqueStoryChange(story, updatedStory, modules, items)
      assert.equal(next.conflict, undefined)
      assert.notEqual(next.items[2].answer, items[2].answer)
      assert.deepEqual(next.items[1].options, items[1].options)
      const protectedItems = items.map((item, index) => index === 2 ? { ...item, libreLocked: true } : item)
      assert.match(applyLogistiqueStoryChange(story, updatedStory, modules, protectedItems).conflict, /verrouillée/)
      for (let seed = 20; seed < 40; seed++) assert(validLogistiqueStory(logistiqueStoryVariant(story, seed)))
      if (story.template === 'pesage') {
        assert.match(items[0].answer, /96 kg.*48 pièces/)
        assert.equal(items[2].answer, 'Il faut 3 emplacements.')
        assert(!validLogistiqueStory({ ...story, expected: 0 }))
        assert(!validLogistiqueStory({ ...story, received: story.received + 1 }))
      } else {
        assert.match(items[0].answer, /R-217 pour 18 unités/)
        assert.equal(items[2].answer, 'Vous réintégrez 13 unités. Le nouveau stock disponible est de 55 unités.')
      }
    }
  }
})

test('le barème atteint la cible par demi-points et la durée compte une seule lecture commune', () => {
  const page = { ...config('AFP', '303', 'maths'), count: 3,
    logistiqueSelection: { modules: ['303', '312', '601'], quantities: { 303: 1, 312: 1, 601: 1 } },
    logistiqueEvaluation: { mode: 'histoire', story: initialLogistiqueStory, targetPoints: 10, readingMinutes: 3.5, reviewMinutes: 1.5 },
  }
  const [first, second, third] = generateLogistique(page, 7).items
  const locked = { ...first, logistiqueAssessment: { ...first.logistiqueAssessment, pointsLocked: true } }
  const ungraded = { layout: 'text', prompt: 'Rappel', answer: '', noPoints: true }
  const items = [locked, second, third, ungraded]
  const result = allocateLogistiquePoints(items, 10, 1)
  assert.deepEqual(result.items.slice(0, 3).map(({ points }) => points), [3, 2.5, 4.5])
  assert.strictEqual(result.items[0], locked)
  assert.strictEqual(result.items[3], ungraded)
  assert(result.items[1].logistiqueRetained)
  assert(allocateLogistiquePoints(items, 3.5, 1).conflict)
  assert(allocateLogistiquePoints(items, 10, 0).conflict)
  assert(allocateLogistiquePoints([locked, { ...third, libreLocked: true }], 12, 1).conflict)
  const [frozen] = freezeLogistiquePages([{ ...page, libreItems: result.items }], true)
  assert(validLogistiquePages([frozen]))
  assert.deepEqual(buildPage(frozen, 23).items, result.items)
  assert.deepEqual(logistiqueDuration(items.slice(0, 3), page.logistiqueEvaluation, 'AFP'),
    { questions: 10.5, reading: 3.5, review: 1.5, total: 16 })
  assert.equal(logistiqueDuration(items.slice(0, 3), { mode: 'histoire' }, 'AFP').total, 14)
  assert.equal(validLogistiquePages([{ ...page, logistiqueEvaluation: { ...page.logistiqueEvaluation, readingMinutes: '2' } }]), false)
})

test('les questions restent dans l’ordre et partagent les pages sauf saut manuel', () => {
  const items = generateLogistique({ ...config('CFC', '110', 'maths'), count: 6 }, 20261126).items
  const block = { title: 'Exercice 1', items, exerciseIndex: 1, exerciseType: 'log-cfc-110-maths' }
  const sheets = splitLogistiquePages({ blocks: [block], items })
  assert.deepEqual(sheets.flatMap((sheet) => sheet.items), items)
  assert(sheets.every((sheet) => sheet.items.length > 1))
  assert.deepEqual(sheets.map((sheet) => sheet.blocks[0].itemOffset), [0, 2, 4])
  const withBreak = splitLogistiquePages({ blocks: [{ ...block, tcfPageBreakAfter: [true] }], items })
  assert.deepEqual(withBreak[0].items, items.slice(0, 1))
  assert.deepEqual(withBreak.flatMap((sheet) => sheet.items), items)
})

test('les problèmes courts gardent chacun la place de leur grille et de la réponse', () => {
  const items = Array.from({ length: 6 }, () => ({ layout: 'text', prompt: 'Calculez 2 + 3.', answer: '5', calcAnswer: '2 + 3 = 5' }))
  const block = { title: 'Exercice 1', items, exerciseIndex: 1, exerciseType: 'log-cfc-302-maths' }
  const pages = splitLogistiquePages({ blocks: [block], items })
  assert.deepEqual(pages.map((page) => page.items.length), [2, 2, 2])
})

test('le texte habille la photo sur la même page et un saut manuel reste prioritaire', () => {
  const items = [
    { kind: 'heading', text: 'Supports de charge' },
    { kind: 'paragraph', text: 'Consigne de contrôle. '.repeat(54) },
    { kind: 'heading', sub: true, text: 'Comparer les deux supports' },
    { kind: 'image', src: '/assets/logistique/log-306-supports-photo-v004.webp', alt: 'Deux supports', caption: 'Palette et box-palette.' },
    { kind: 'paragraph', text: 'Vérifiez le type de marchandise et le mode de prise avant de choisir le support de charge. '.repeat(3) },
  ].map((theoryBlock) => ({ layout: 'theory', theoryBlock, answer: '' }))
  const block = { title: 'Théorie', items, exerciseIndex: 1, exerciseType: 'log-afp-306-theorie' }
  for (const a5 of [false, true]) {
    const sheets = splitLogistiquePages({ items, blocks: [block] }, { a5 })
    assert.deepEqual(sheets.flatMap((sheet) => sheet.items), items)
    const wrapped = sheets.find(({ items: pageItems }) => pageItems.includes(items[3])).blocks[0]
    assert.deepEqual(wrapped.logistiqueWrappedFigures.map(({ start, end }) => wrapped.items.slice(start, end)), [items.slice(3)])
    assert(wrapped.items.includes(items[2]), 'Le titre reste avec la photo')
  }

  const withBreak = { ...block, tcfPageBreakAfter: [false, false, false, true] }
  const sheets = splitLogistiquePages({ items, blocks: [withBreak] })
  assert.equal(sheets.find(({ items: pageItems }) => pageItems.includes(items[3])).items.at(-1), items[3])
  assert(sheets.every(({ blocks }) => blocks.every(({ logistiqueWrappedFigures }) => !logistiqueWrappedFigures?.length)))
  assert.deepEqual(sheets.flatMap((sheet) => sheet.items), items)
})

test('le 101 compare les étapes anciennes et modernes et présente une carte pour chaque route', () => {
  for (const diploma of ['CFC', 'AFP']) for (const logistiqueTheoryView of ['complet', 'resume']) {
    const page = theorySource(diploma, '101', logistiqueTheoryView)
    const blocks = generateLogistique(page, 7).items.map(({ theoryBlock }) => theoryBlock)
    const previous = generateLogistique({ ...page, logistiqueBankRevision: 'logistique-glossaires-tableaux-v006' }, 7)
      .items.map(({ theoryBlock }) => theoryBlock)
    const chain = blocks.find((block) => block.kind === 'image-row' && block.headers)
    assert.deepEqual(chain?.headers, ['Avant', 'Maintenant'])
    assert.deepEqual(chain.cells.map(({ caption }) => caption), [
      'Chasser', 'Approvisionnement', 'Transformer', 'Production', 'Consommer', 'Distribution',
    ])
    assert.equal(new Set(chain.cells.map(({ src }) => src)).size, 6)
    const archived = generateLogistique({ ...page, logistiqueBankRevision: 'logistique-resumes-integrate-v141' }, 7)
    assert(archived.items.some(({ theoryBlock }) => theoryBlock.kind === 'image-row' &&
      theoryBlock.label === 'Approvisionnement, production, distribution' && theoryBlock.cells.length === 3))
    for (const [route, word] of [['soie', 'Soie'], ['ambre', 'ambre']]) {
      const index = blocks.findIndex((block) => block.src?.endsWith(`log-101-carte-${route}-v004.webp`))
      assert(index > 0 && blocks[index - 1].kind === 'paragraph', route)
      assert(blocks.slice(0, index).findLast((block) => block.kind === 'heading')?.text.includes(word), route)
    }
    assert(previous.some((block) => block.src?.endsWith('log-101-chaine-moderne-photo-v002.webp')))
  }
})

test('le module 101 complet garde le schéma et ses six photos ensemble, sauf saut manuel', () => {
  for (const diploma of ['AFP', 'CFC']) {
    const base = { ...config(diploma, '101', 'theorie'), logistiqueTheoryView: 'complet' }
    const page = buildPage(base, 42)
    const diagram = page.items.findIndex(({ theoryBlock }) => theoryBlock.src?.includes('log-101-avant-maintenant-'))
    assert(diagram > 0)
    const pair = page.items.slice(diagram, diagram + 2)
    for (const a5 of [false, true]) for (const fontScale of [1, 1.25, 1.5]) {
      const sheets = splitLogistiquePages(page, { a5, fontScale })
      const comparisons = sheets.flatMap(s => s.blocks).filter(b => b.logistiqueHistoryComparison)
      assert.equal(comparisons.length, 1)
      const [block] = comparisons
      const index = block.items.indexOf(pair[0])
      assert(index >= 0)
      assert.equal(block.items[index + 1], pair[1])
      assert.equal((block.logistiqueTheorySlices?.[index + 1]?.theoryBlock ?? pair[1].theoryBlock).cells.length, 6)
    }
    const manual = { ...page, blocks: page.blocks.map(block => ({
      ...block, tcfPageBreakAfter: block.items.map(item => item === pair[0]),
    })) }
    const sheets = splitLogistiquePages(manual)
    assert(sheets.some(s => s.items.at(-1) === pair[0]))
    assert(sheets.some(s => s.items[0] === pair[1]))
    assert(!sheets.some(s => s.blocks.some(b => b.logistiqueHistoryComparison)))
  }
})

test('le 103 place les objectifs avant les activités, numérote les 6 B en deux colonnes et conserve les illustrations', () => {
  for (const diploma of ['CFC', 'AFP']) for (const logistiqueTheoryView of ['complet', 'resume']) {
    const page = theorySource(diploma, '103', logistiqueTheoryView)
    const blocks = generateLogistique(page, 7).items.map(({ theoryBlock }) => theoryBlock)
    const objectives = blocks.findIndex((block) => block.kind === 'heading' && block.text === 'Objectifs de la logistique')
    assert(objectives >= 0)
    assert(blocks[objectives + 1].src.endsWith('log-103-objectifs-schema-v004.webp'))
    assert.match(blocks[objectives + 2].text, logistiqueTheoryView === 'complet' ? /^Les principales activités/ : /^Les activités principales/)

    const controls = blocks.find((block) => block.kind === 'examples' && block.columns === 2)
    assert.equal(controls?.marker, 'numeros')
    assert.deepEqual(controls.items, [
      '{g}Bonne marchandise{/g}', '{g}Bonne quantité{/g}', '{g}Bonne qualité{/g}',
      '{g}Bon moment{/g}', '{g}Bon endroit{/g}', '{g}Bon prix{/g}, ou coût adapté au service dans le contexte des opérations',
    ])
    const rows = blocks.filter((block) => block.kind === 'image-row' && /^Les [26] B de la logistique/.test(block.label))
    assert.deepEqual(rows.map(({ cells }) => cells.length), [3, 3, 2])
    assert.equal(rows[0].caption, 'Les 6 B de la logistique')
    assert.equal(rows[2].caption, 'Les 2 B complémentaires')
    const cells = rows.flatMap((row) => row.cells)
    assert.deepEqual(cells.map(({ caption }) => caption), [
      'Bonne marchandise', 'Bonne quantité', 'Bonne qualité', 'Bon moment',
      'Bon endroit', 'Bon prix / coût', 'Bonnes informations', 'Bon client',
    ])
    assert.equal(new Set(cells.map(({ src }) => src)).size, 8)
    assert(cells.every(({ src, alt, description }) => src.endsWith('.webp') && alt && description))
    const previous = generateLogistique({ ...page, logistiqueBankRevision: 'logistique-theorie-101-v004' }, 7)
    assert(!previous.items.some(({ theoryBlock }) => theoryBlock.kind === 'image-row'))
  }
})

test('le 104 place les quatre schémas dans leurs sections', () => {
  const diagrams = [
    ['Chaîne de processus (rappel)', 'chaine-processus'],
    ['4.6.1 Flux de marchandises — Prestataires de services', 'flux-prestataire'],
    ['4.6.2 Flux de marchandises — Producteur', 'flux-producteur'],
    ['4.7 Tailles logistiques', 'tailles-logistiques'],
  ]
  for (const diploma of ['CFC', 'AFP']) for (const logistiqueTheoryView of ['complet', 'resume']) {
    const page = theorySource(diploma, '104', logistiqueTheoryView)
    const blocks = generateLogistique(page, 7).items.map(({ theoryBlock }) => theoryBlock)
    assert(!blocks.some(({ text }) => text?.includes('Approvisionnement → Transport / Transbordement / Stockage')))
    for (const [title, suffix] of diagrams) {
      const image = blocks.find((block, index) => block.kind === 'image' &&
        block.src.endsWith(`log-104-${suffix}-schema-v005.webp`) &&
        blocks.slice(0, index).findLast(({ kind }) => kind === 'heading')?.text === title)
      assert(image?.alt && image.caption && existsSync(`${root}/public${image.src}`), title)
    }
  }
})

test('le 105 illustre une fois chaque section sur l’humidité, la lumière et le vieillissement', () => {
  for (const diploma of ['CFC', 'AFP']) for (const logistiqueTheoryView of ['complet', 'resume']) {
    const page = theorySource(diploma, '105', logistiqueTheoryView)
    const blocks = generateLogistique(page, 7).items.map(({ theoryBlock }) => theoryBlock)
    for (const [section, name] of [['5.4.4', 'humidite'], ['5.5.4', 'lumiere'], ['5.5.5', 'vieillissement']]) {
      const start = blocks.findIndex(({ kind, text }) => kind === 'heading' && text.startsWith(`${section} `))
      assert(start >= 0, section)
      const following = blocks.slice(start + 1)
      const nextHeading = following.findIndex(({ kind }) => kind === 'heading')
      const photos = following.slice(0, nextHeading < 0 ? following.length : nextHeading).filter(({ kind }) => kind === 'image')
      assert.equal(photos.length, 1, section)
      const [photo] = photos
      assert(photo.src.endsWith(`log-105-${name}-photo-v005.webp`) && existsSync(`${root}/public${photo.src}`), section)
    }
  }
})

test('la revue PDF publie les figures et le plan de contrôle 309 sans déplacer les fiches archivées', () => {
  const previous = 'logistique-mises-en-page-fondations-v142'
  const commonDiagrams = { 102: 1, 106: 4, 108: 1, 203: 1, 204: 1, 205: 1, 206: 1, 207: 1,
    305: 1, 307: 1, 309: 2, 407: 1, 503: 1, 504: 1, 505: 1, 506: 1 }
  const blocksFor = (page) => generateLogistique(page, 7).items.map(({ theoryBlock }) => theoryBlock)
  for (const [module, count] of Object.entries(commonDiagrams)) {
    for (const logistiqueTheoryView of ['complet', 'resume']) {
      const page = theorySource('CFC', module, logistiqueTheoryView)
      const originalSources = new Set(blocksFor({ ...page, logistiqueBankRevision: previous }).map(({ src }) => src))
      const figures = blocksFor(page).filter(({ src }) => src?.includes(`/log-${module}-`) && src.endsWith('-schema-v001.webp') &&
        !originalSources.has(src))
      assert.equal(figures.length, count, `${module} ${logistiqueTheoryView}`)
      assert(figures.every(({ src, alt, caption }) => alt && caption && existsSync(root + '/public' + src)), module)
    }
  }

  for (const diploma of ['CFC', 'AFP']) {
    const page = config(diploma, '309', 'theorie')
    const planTables = (blocks) => blocks.filter(({ headers }) => headers?.includes('1,50 · n / Tol n'))
    assert.deepEqual(planTables(blocksFor(page)).map(({ rows }) => rows.length), [3, 9, 9, 9])
    assert.equal(planTables(blocksFor(theorySource(diploma, '309', 'resume'))).length, 1)
    assert.equal(planTables(blocksFor({ ...page, logistiqueBankRevision: previous })).length, 0)
    const steps = blocksFor(page).find(({ headers }) => headers?.includes('Défauts au total'))
    assert.deepEqual(steps.rows.map((row) => row[2]), ['1', '1', '2', '3', '3'])
    assert.deepEqual(steps.rows.at(-1), ['5', '150', '3', 'Accepter'])
  }
})

test('la revue PDF réserve les compléments Stockage aux fiches CFC choisies et enregistre cette version', () => {
  const options = [
    ['110', 'sankey-fabrication'], ['311', 'couts-quantite-optimale'], ['312', 'Retour de 200 au fournisseur'],
    ['408', 'flux-par-zone'], ['409', 'Cycle simple'], ['410', 'transferts-convoyeurs'],
  ]
  for (const [module, content] of options) {
    const page = { ...config('CFC', module, 'theorie'), logistiqueTheoryView: 'option-stockage' }
    const [saved] = freezeLogistiquePages([page])
    assert(logistiqueHasTheoryOption(page.exerciseType, 'option-stockage'))
    assert(validLogistiquePages([saved]))
    assert.equal(saved.logistiqueBankRevision, currentLogistiquePublication.revision)
    assert.match(logistiqueDocumentTitle([saved]), /Option Stockage/)
    const items = generateLogistique(saved, 7).items
    assert(items.some(({ theoryBlock }) => theoryBlock.kind === 'note' && theoryBlock.text.includes('Option Stockage')))
    assert(items.some(({ theoryBlock }) => JSON.stringify(theoryBlock).includes(content)), module)
    for (const { theoryBlock } of items) {
      if (theoryBlock.kind === 'image' && theoryBlock.src.includes('/cfc/') && theoryBlock.src.endsWith('-schema-v001.webp')) {
        assert(existsSync(root + '/public' + theoryBlock.src), theoryBlock.src)
      }
    }
    const archived = { ...page, logistiqueBankRevision: 'logistique-mises-en-page-fondations-v142' }
    const afp = { ...config('AFP', module, 'theorie'), logistiqueTheoryView: 'option-stockage' }
    assert(!validLogistiquePages([archived]))
    assert(!validLogistiquePages([afp]))
    assert.equal(generateLogistique(archived, 7).items.length, 0)
    assert.equal(generateLogistique(afp, 7).items.length, 0)
    const general = generateLogistique({ ...page, logistiqueTheoryView: 'complet' }, 7).items
    assert(!general.some(({ theoryBlock }) => JSON.stringify(theoryBlock).includes(content)))
  }
})

test('les onze cours Distribution archivés en v144 gardent leur résumé et leurs schémas', () => {
  for (let code = 617; code <= 627; code++) {
    const module = String(code)
    const page = { ...config('CFC', module, 'theorie'), logistiqueBankRevision: 'logistique-revue-pdf-transport-v144' }
    const subtheme = catalog.logistiqueSubthemes(page.topic).find((entry) => entry.code === module)
    assert.match(subtheme.label, /Option Distribution/)
    assert.equal(catalog.logistiqueTypeForSubtheme(subtheme.id, 'log-cfc-616-maths').id, page.exerciseType)
    assert(!catalog.logistiqueType(config('AFP', module, 'theorie').exerciseType))
    assert(!catalog.logistiqueType(config('CFC', module, 'verification').exerciseType))
    const [saved] = freezeLogistiquePages([page])
    assert(validLogistiquePages([saved]))
    const complete = generateLogistique(saved, 7).items.map(({ theoryBlock }) => theoryBlock)
    const summary = generateLogistique({ ...saved, logistiqueTheoryView: 'resume' }, 7).items.map(({ theoryBlock }) => theoryBlock)
    assert(complete.length > summary.length, module)
    assert.deepEqual(summary.filter(({ kind }) => kind === 'heading'), complete.filter(({ kind }) => kind === 'heading'), module)
    assert(summary.some(({ kind, text }) => kind === 'note' && text.includes('Option Distribution')))
    const figures = complete.filter(({ kind }) => kind === 'image')
    assert.equal(figures.length, module === '618' ? 0 : 1, module)
    for (const figure of figures) assert(figure.alt && figure.caption && existsSync(root + '/public' + figure.src), figure.src)
  }
  const density = generateLogistique(config('CFC', '626', 'theorie'), 7).items
    .find(({ theoryBlock }) => theoryBlock.kind === 'table' && theoryBlock.headers.includes('Trajets pour 18 m³')).theoryBlock
  assert.deepEqual(density.rows, [['60 %', '7,2 m³', '3', '480 CHF'], ['90 %', '10,8 m³', '2', '320 CHF']])
})

test('la revue PDF Transport préserve les cours communs et valide les compléments des deux options', () => {
  const previous = 'logistique-revue-pdf-v143'
  const cases = [
    ['option-stockage', '611', 'temps-preparation'], ['option-stockage', '612', 'chaine-froid'],
    ['option-stockage', '704', 'releves-stock'], ['option-stockage', '705', 'seuil-commande'],
    ['option-stockage', '809', 'poste-flux-decision'], ['option-distribution', '613', 'trois-flux-distribution'],
    ['option-distribution', '614', '14.5.5 Point commercial'], ['option-distribution', '615', 'Lire la séparation par sept'],
    ['option-distribution', '616', 'tri-entree-sortie'],
  ]
  for (const [option, module, expected] of cases) {
    const base = config('CFC', module, 'theorie')
    const page = { ...base, logistiqueTheoryView: option }
    const [saved] = freezeLogistiquePages([page])
    assert(validLogistiquePages([saved]), module)
    assert(!validLogistiquePages([{ ...page, logistiqueBankRevision: previous }]), module)
    assert(!validLogistiquePages([{ ...config('AFP', module, 'theorie'), logistiqueTheoryView: option }]), module)
    const common = generateLogistique({ ...base, logistiqueBankRevision: 'logistique-revue-pdf-transport-v144' }, 7).items
    assert.deepEqual(common, generateLogistique({ ...base, logistiqueBankRevision: previous }, 7).items, module)
    const items = generateLogistique(saved, 7).items
    assert(items.some(({ theoryBlock }) => JSON.stringify(theoryBlock).includes(expected)), module)
    for (const { theoryBlock } of items) {
      if (theoryBlock.kind === 'image' && theoryBlock.src.endsWith('-schema-v144.webp')) {
        assert(theoryBlock.alt && theoryBlock.caption && existsSync(root + '/public' + theoryBlock.src))
      }
    }
  }
})

test('les quinze cours Distribution offrent leurs schémas, leur résumé structuré et une fiche FALC enregistrable', () => {
  const previous = 'logistique-revue-pdf-transport-v144'
  const revision = 'logistique-distribution-falc-v145'
  const expected = [1, 2, 3, 3, 1, 3, 1, 1, 1, 1, 1, 1, 2, 2, 2]
  const blocksFor = (page) => generateLogistique(page, 7).items.map(({ theoryBlock }) => theoryBlock)
  const newImages = (blocks) => blocks.filter(({ kind, src }) => kind === 'image' && src.endsWith('-schema-v145.webp'))
  for (let code = 613; code <= 627; code++) {
    const module = String(code)
    const page = config('CFC', module, 'theorie')
    const fullView = code <= 616 ? 'option-distribution' : 'complet'
    const summaryView = code <= 616 ? 'resume-distribution' : 'resume'
    const full = blocksFor({ ...page, logistiqueTheoryView: fullView })
    const summaryPage = { ...page, logistiqueTheoryView: summaryView, logistiqueBankRevision: 'logistique-theorie-pratique-v152' }
    const summary = blocksFor(summaryPage)
    assert(validLogistiquePages([summaryPage]), module)
    const newFigures = newImages(full)
    assert.equal(new Set(newFigures.map(({ src }) => src)).size, expected[code - 613], module)
    assert.deepEqual(newImages(summary), newFigures, module)
    assert.equal(newImages(blocksFor({ ...page, logistiqueTheoryView: fullView, logistiqueBankRevision: previous })).length, 0)
    for (const { src, alt, caption } of newFigures) {
      assert(alt && caption && existsSync(root + '/public' + src), src)
    }
    if (code > 616) {
      const structure = (items) => items.filter(({ kind }) => kind !== 'paragraph')
      assert.deepEqual(structure(summary), structure(full), module)
      assert(JSON.stringify(summary).length < JSON.stringify(full).length, module)
    }

    const falc = { ...page, logistiqueTheoryView: 'falc' }
    const [saved] = freezeLogistiquePages([falc])
    assert.equal(saved.logistiqueBankRevision, currentLogistiquePublication.revision)
    assert(logistiqueHasFalc(page.exerciseType))
    assert(validLogistiquePages([saved]))
    assert(!validLogistiquePages([{ ...saved, logistiqueBankRevision: previous }]))
    assert(!validLogistiquePages([{ ...config('AFP', module, 'theorie'), logistiqueTheoryView: 'falc', logistiqueBankRevision: revision }]))
    assert.match(logistiqueDocumentTitle([saved]), /FALC/)
    const content = blocksFor({ ...saved, logistiqueBankRevision: 'logistique-theorie-pratique-v152' })
    const ideas = content.filter(({ logistiqueFalcTone }) => logistiqueFalcTone)
    assert(ideas.length >= 3, module)
    assert(content.some(({ kind }) => kind === 'image'), module)
    assert(ideas.every((heading) => content[content.indexOf(heading) + 1].kind === 'list'), module)
    const archived = blocksFor({ ...falc, logistiqueBankRevision: revision })
    assert.deepEqual(originalCourse(content), archived, module)
  }
  const seven = blocksFor({ ...config('CFC', '615', 'theorie'), logistiqueTheoryView: 'option-distribution' })
  const index = seven.findIndex(({ src }) => src?.includes('-separation-sept-'))
  assert.equal(seven[index - 1].text, '15.9 Lire la séparation par sept')
  assert.equal(seven[index + 1].rows.length, 7)
})

test('la théorie FALC couvre les neuf thèmes et respecte les diplômes dans les recettes', () => {
  const types = catalog.logistiqueTypes.filter(({ kind }) => kind === 'theorie')
  assert.equal(new Set(types.map(({ module }) => module)).size, 91)
  const storageModules = new Set(['110', '311', '312', '408', '409', '410', '611', '612', '704', '705', '809'])
  const previous = 'logistique-distribution-falc-v145'
  for (const { id, diploma, module } of types) {
    const base = config(diploma, module, 'theorie')
    const [page] = freezeLogistiquePages([{ ...base, difficulty: 'moyen', logistiqueTheoryView: 'falc' }])
    assert(logistiqueHasFalc(id), id)
    assert(validLogistiquePages([page]), id)
    const recipe = { version: 1, seed: 7, evalMode: false, pointsPerQuestion: 1, institutional: {},
      libreMode: false, libreSnapshot: null, pages: [page] }
    const parsed = parseFicheRecipe(JSON.parse(JSON.stringify(recipe)))
    assert.equal(parsed?.pages[0].logistiqueTheoryView, 'falc', id)
    const items = generateLogistique(parsed.pages[0], 7).items
    const lessons = items.map(({ logistiqueLesson }) => logistiqueLesson)
    assert(lessons.length >= 3, id)
    assert(!lessons.some(lesson => lesson.subtitle.startsWith('Option Stockage')), id)
    if (module === '101') {
      assert.equal(lessons.length, 7)
      assert.equal(lessons[0].comparison.length, 6)
      assert.equal(lessons[0].pictures.length, 7)
    }
    const storage = { ...page, logistiqueTheoryView: 'falc-stockage' }
    const hasStorage = diploma === 'CFC' && storageModules.has(module)
    assert.equal(validLogistiquePages([storage]), hasStorage, id)
    const complement = generateLogistique(storage, 7).items.map(({ logistiqueLesson }) => logistiqueLesson)
    if (hasStorage) {
      assert(complement.at(-1).subtitle.startsWith('Option Stockage'), id)
      assert.equal(parseFicheRecipe({ ...recipe, pages: [storage] })?.pages[0].logistiqueTheoryView, 'falc-stockage', id)
    } else {
      assert.equal(complement.length, 0, id)
    }
    for (const lesson of [...lessons, ...complement]) {
      assert(lesson.title && lesson.subtitle && lesson.warning.body && lesson.example.body, id)
      assert.doesNotMatch(lesson.subtitle, /^(Je |J’|Objectif$|Mots$)/)
      assert.equal(lesson.diploma, diploma)
      assert(lesson.pictures.length || lesson.flow?.length || lesson.groups, id + ' ' + lesson.subtitle)
      for (const { src, alt } of lesson.pictures) assert(alt && existsSync(root + '/public' + src), src)
    }
    for (const a5 of [true, false]) {
      const sheets = splitLogistiquePages({ ...page, items, blocks: [{ exerciseType: id, items, columns: 1, exerciseIndex: 1 }] }, { a5 })
      assert.deepEqual(sheets.map(sheet => sheet.items), items.map(item => [item]), id)
    }
    for (const view of ['complet', 'resume']) {
      const normal = { ...base, logistiqueTheoryView: view }
      const previousFalc = 'logistique-theorie-falc-v146'
      assert.deepEqual(generateLogistique({ ...normal, logistiqueBankRevision: previousFalc }, 7).items,
        generateLogistique({ ...normal, logistiqueBankRevision: previous }, 7).items, id)
    }
  }
  const calculation = generateLogistique({ ...config('CFC', '705', 'theorie'), logistiqueTheoryView: 'falc-stockage' }, 2).items
  assert(calculation.some(({ logistiqueLesson }) => JSON.stringify(logistiqueLesson).includes('130 pièces')))
  assert(!logistiqueHasFalc('log-afp-311-theorie', previous))
  assert(logistiqueHasFalc('log-afp-311-theorie'))
})

test('la pagination FALC conserve les idées, leur texte et le contexte des schémas', () => {
  const archive = 'logistique-theorie-falc-v146'
  const diagrams = new Set()
  const listContent = (blocks) => blocks.flatMap((block) =>
    block.kind === 'list' ? block.items : block.kind === 'image' ? [block.src] : [])
  for (const { diploma, module, kind } of catalog.logistiqueTypes) {
    if (kind !== 'theorie') continue
    const base = config(diploma, module, 'theorie')
    const alternatives = logistiqueHasTheoryOption(base.exerciseType, 'falc-stockage') ? ['falc-stockage'] : []
    for (const logistiqueTheoryView of ['falc', ...alternatives]) {
      const configuration = { ...base, logistiqueTheoryView, logistiqueBankRevision: 'logistique-theorie-pratique-v152' }
      const { items, title, instruction } = generateLogistique(configuration, 73)
      const initial = items.map(({ theoryBlock }) => theoryBlock)
      for (const block of initial) {
        if (block.kind === 'image' && block.src.endsWith('-schema-v147.webp')) diagrams.add(block.src)
      }
      const archived = generateLogistique({ ...configuration, logistiqueBankRevision: archive }, 73).items
      const newContent = originalCourse(initial).filter(block => block.kind !== 'image')
      assert.deepEqual(newContent, archived.map(({ theoryBlock }) => theoryBlock).filter(({ kind }) => kind !== 'image'))
      const page = { ...configuration, items, title, instruction,
        blocks: [{ title, instruction, items, exerciseType: base.exerciseType, columns: 1, exerciseIndex: 1 }] }
      for (const a5 of [false, true]) {
        for (const fontScale of [1, 1.25, 1.5]) {
          const pages = splitLogistiquePages(page, { a5, fontScale })
          const content = []
          for (const printed of pages) {
            assert(printed.blocks.some((block) => block.logistiqueFalcContinuation ||
              block.items.some(({ theoryBlock }) => theoryBlock?.logistiqueFalcTone)), `${title} · ${fontScale}`)
            for (const block of printed.blocks) {
              const blocks = block.items.map((item, index) => block.logistiqueTheorySlices?.[index]?.theoryBlock ?? item.theoryBlock)
              assert(!blocks.at(-1)?.logistiqueFalcTone, `${title} · ${fontScale}`)
              if (blocks[0]?.kind === 'image' || blocks[0]?.kind === 'list') {
                assert(block.logistiqueFalcContinuation?.logistiqueFalcTone, `${title} · ${fontScale}`)
              }
              content.push(...listContent(blocks))
            }
          }
          assert.deepEqual(content, listContent(initial), `${title} · ${fontScale}`)
        }
      }
    }
  }
  assert.equal(diagrams.size, 7)
})

test('les schémas complètent toutes les présentations de théorie et respectent les options', () => {
  const before = 'logistique-falc-illustrations-v147'
  const isDiagram = (block) => block.kind === 'image' && block.src.includes('-schema-')
  const seen = new Set()
  const added = new Set()
  for (const { id, kind, diploma, module } of catalog.logistiqueTypes) {
    if (kind !== 'theorie') continue
    seen.add(module)
    const base = config(diploma, module, 'theorie')
    const options = catalog.logistiqueTheoryOptions.filter((option) => logistiqueHasTheoryOption(id, option))
    for (const logistiqueTheoryView of ['complet', 'resume', 'falc', ...options]) {
      const page = { ...base, logistiqueTheoryView, logistiqueBankRevision: 'logistique-theorie-pratique-v152' }
      const current = generateLogistique(page, 43).items.map(({ theoryBlock }) => theoryBlock)
      const previous = generateLogistique({ ...page, logistiqueBankRevision: before }, 43).items.map(({ theoryBlock }) => theoryBlock)
      const diagrams = current.filter(isDiagram)
      assert(diagrams.length > 0, `${id} · ${logistiqueTheoryView}`)
      assert.equal(new Set(diagrams.map(({ src }) => src)).size, diagrams.length, `${id} · ${logistiqueTheoryView}`)
      const original = new Set(previous.filter(isDiagram).map(({ src }) => src))
      assert.deepEqual(originalCourse(current).filter(block => !isDiagram(block) || original.has(block.src)), previous)
      for (const diagram of diagrams.filter(({ src }) => !original.has(src))) {
        assert(diagram.alt && diagram.caption && existsSync(root + '/public' + diagram.src), diagram.src)
        if (diagram.src.endsWith('-schema-v148.webp')) added.add(diagram.src)
      }
      if (module === '409') {
        assert.equal(diagrams.some(({ src }) => src.includes('simple-et-double-jeu')),
          logistiqueTheoryView.endsWith('-stockage'))
      }
    }
  }
  assert.equal(seen.size, 91)
  assert.equal(added.size, 30)
})

test('les nouvelles photos de fondations sont individuelles et ancrées sans modifier le cours', () => {
  const previous = 'logistique-avant-vente-vente-sav-formulations-v077'
  const illustrated = 'logistique-fondations-chapitres-illustres-v078'
  const modules = [
    ['100', 1, 1], ['102', 6, 1], ['103', 1, 1], ['104', 4, 4],
    ['105', 3, 1], ['106', 1, 1], ['107', 1, 0], ['110', 1, 1],
  ]
  const isNewPhoto = (block) => block.kind === 'image' && block.src.endsWith('-photo-v078.webp')
  for (const [code, courseCount, summaryCount] of modules) {
    for (const diploma of ['AFP', 'CFC']) {
      for (const [logistiqueTheoryView, count] of [['complet', courseCount], ['resume', summaryCount]]) {
        const page = { ...config(diploma, code, 'theorie'), logistiqueTheoryView }
        const current = generateLogistique({ ...page, logistiqueBankRevision: illustrated }, 7)
          .items.map(({ theoryBlock }) => theoryBlock)
        const archived = generateLogistique({ ...page, logistiqueBankRevision: previous }, 7)
          .items.map(({ theoryBlock }) => theoryBlock)
        assert.deepEqual(current.filter((block) => !isNewPhoto(block)), archived, code)
        const photos = current.filter(isNewPhoto)
        assert.equal(new Set(photos.map(({ src }) => src)).size, count, code)
        for (const photo of photos) {
          assert(existsSync(`${root}/public${photo.src}`), photo.src)
          assert(photo.alt && photo.caption && photo.logistiquePlacement, photo.src)
          assert.equal(current[current.indexOf(photo) + 1]?.kind, 'paragraph', photo.src)
        }
      }
    }
  }
})

test('la banque historique propose les versions AFP et CFC et conserve les cas en un seul tirage', () => {
  const prior = 'logistique-fondations-chapitres-illustres-v078'
  const previous = logistiquePublications.find(({ revision }) => revision === prior)
  const revisionV079 = 'logistique-ancienne-banque-v079'
  const imported = logistiquePublications.find(({ revision }) => revision === revisionV079)
    .units.filter(({ revision }) => revision === 'ancienne-banque-v079')
  const ids = new Set(previous.units.map(({ id }) => id))
  assert(imported.length > 60)
  assert(imported.every(({ id }) => !ids.has(id)))
  for (const entry of imported) {
    for (const diploma of entry.approvedFor) {
      const page = config(diploma, entry.module, entry.kind)
      const type = catalog.logistiqueType(page.exerciseType)
      assert(type, entry.id)
      const presentation = entry.table?.presentation ??
        (entry.gaps ? 'sans-liste' : entry.choice?.kind === 'multiple' ? 'qcm-multiple' :
          entry.options ? 'qcm' : entry.numberedAnswers ? 'lignes-numerotees' : undefined)
      const current = logistiqueQuestionItems(type, [entry.module], revisionV079, presentation)
      const item = current.find(({ logistiqueSource }) => logistiqueSource.id === entry.id)
      assert.equal(item?.prompt, entry.wording[diploma === 'AFP' ? 'falc' : 'normal'], entry.id)
      assert(!logistiqueQuestionItems(type, [entry.module], prior, presentation).some(({ logistiqueSource }) => logistiqueSource.id === entry.id))
      if (!entry.table?.questions) continue
      assert.equal(item.logistiqueTable.questions.length, entry.table.questions.length)
      assert(validLogistiqueExerciseTable(item.logistiqueTable))
      assert.deepEqual(item.logistiqueTable.questions.map(({ prompt }) => prompt),
        entry.table.questions.map(({ wording }) => wording[diploma === 'AFP' ? 'falc' : 'normal']))
      const [saved] = freezeLogistiquePages([{ ...page, logistiquePresentation: 'cas-mixte', libreItems: [item] }])
      assert(validLogistiquePages([JSON.parse(JSON.stringify(saved))]), entry.id)
      for (const question of item.logistiqueTable.questions) {
        if (!question.figure) continue
        assert(existsSync(root + '/public' + question.figure.src))
        if (question.figure.correctionSrc) assert(existsSync(root + '/public' + question.figure.correctionSrc))
      }
    }
  }
  for (const [code, count] of [['408', 5], ['603', 12], ['604', 15]]) {
    const unit = imported.find(({ module, kind }) => module === code && kind === 'situation')
    assert.equal(unit?.table.questions.length, count, code)
  }
  const calc = (id) => imported.find((entry) => entry.id.includes(`pdf-${id}-`))
  assert.equal(calc('0035').answer, 'CHF 86,25')
  assert.match(calc('0038').answer, /466,67 %/)
  assert.match(calc('0040').answer, /CHF 121,34/)
})

test('les paragraphes continuent à habiller la même photo jusqu’au saut de page explicite', () => {
  const items = [
    { kind: 'image', src: '/assets/logistique/log-101-ambre-photo-v003.webp', alt: 'Ambre',
      caption: 'Échange d’ambre sur la côte baltique.', logistiquePlacement: 'gauche' },
    { kind: 'paragraph', text: 'Des marchands examinent l’ambre sur les plages de la côte baltique. ' },
    { kind: 'paragraph', text: 'La résine est utilisée pour faire des bijoux et se vend plus au sud.' },
    { kind: 'heading', text: 'Suivre la route' },
  ].map((theoryBlock) => ({ layout: 'theory', theoryBlock, answer: '' }))
  const block = { title: 'Théorie', items, exerciseIndex: 1, exerciseType: 'log-afp-101-theorie' }
  const [sheet] = splitLogistiquePages({ items, blocks: [block] })
  assert.deepEqual(sheet.blocks[0].logistiqueWrappedFigures, [{ start: 0, end: 3, placement: 'gauche' }])
  const pages = splitLogistiquePages({ items, blocks: [{ ...block, tcfPageBreakAfter: [false, true] }] })
  assert.deepEqual(pages[0].items, items.slice(0, 2))
  assert.deepEqual(pages[1].items, items.slice(2))
})

test('les tableaux longs répètent leurs en-têtes en A5 et restent entiers dans les données de la fiche', () => {
  const title = { kind: 'heading', text: 'Comparaison des supports' }
  const table = { kind: 'table', headers: ['Support', 'Contrôle'], rows: Array.from(
    { length: 12 }, (_, index) => [`Support ${index + 1}`, 'Vérifier le marquage du support et relever les défauts avant l’échange.'],
  ) }
  const prose = { kind: 'paragraph', text: 'Relever les écarts dans le registre.' }
  const items = [title, table, prose].map((theoryBlock) => ({ layout: 'theory', theoryBlock, answer: '' }))
  const block = { title: 'Théorie', instruction: 'Lire le tableau.', items, exerciseIndex: 1, exerciseType: 'log-afp-306-theorie' }
  const sheet = { items, blocks: [{ ...block, tcfPageBreakAfter: [false, true] }] }
  const a4 = splitLogistiquePages(sheet)
  assert.deepEqual(a4.flatMap((page) => page.items), items)
  assert(a4.every(({ blocks }) => blocks.every((entry) => !entry.logistiqueTheorySlices)))

  const a5 = splitLogistiquePages(sheet, { a5: true }).map((page) => ({ ...page, configIndex: 0 }))
  const slices = a5.flatMap(({ blocks }) => blocks.flatMap((entry) => entry.logistiqueTheorySlices))
    .filter((part) => part.theoryBlock?.kind === 'table')
  assert(slices.length > 1)
  assert(slices.every((part) => part.sourceIndex === 1 && part.theoryBlock.headers === table.headers))
  assert.deepEqual(slices.flatMap(({ theoryBlock }) => theoryBlock.rows), table.rows)
  assert.deepEqual(slices.map(({ isLast }) => isLast), [...Array(slices.length - 1).fill(false), true])
  assert.deepEqual(a5.at(-1).items, [items[2]], 'Le saut manuel vient après la dernière partie du tableau')
  assert.deepEqual(blockItemsForConfig(a5, 0, 0), { items, instruction: block.instruction })
})

test('le bon de préparation FALC du module 601 se poursuit entre deux questions en double A5', () => {
  const unit = currentLogistiquePublication.units.find(({ id }) => id === 'log-601-lire-preparation-v012')
  const recipe = { ...config('CFC', '601', 'situation'), logistiqueWordingMode: 'falc', logistiquePresentation: 'lire-document' }
  const { items } = generateLogistique(recipe, 164, [unit])
  const sheet = buildPage({ ...recipe, libreItems: items }, 164)

  const a4 = splitLogistiquePages(sheet)
  assert.equal(a4.length, 1)
  assert.equal(a4[0].items[0].logistiqueTable.questions.length, 3)

  const a5 = splitLogistiquePages(sheet, { a5: true })
  assert.equal(a5.length, 2)
  assert.deepEqual(a5.map(({ blocks }) => blocks[0].logistiqueTheorySlices[0].subquestionRange), [
    { start: 0, end: 2 }, { start: 2, end: 3 },
  ])
  assert(a5.every(({ items: [item] }) => item.logistiqueTable === sheet.items[0].logistiqueTable))
})

test('les longues listes A5 se poursuivent en gardant chaque entrée entière', () => {
  const list = { kind: 'list', items: Array.from({ length: 12 }, (_, index) =>
    `Consigne ${index + 1} pour reconnaître le pictogramme et lire l’étiquette avant de déplacer le lot.`) }
  const item = { layout: 'theory', theoryBlock: list, answer: '' }
  const block = { title: 'Théorie', items: [item], exerciseIndex: 1, exerciseType: 'log-afp-105-theorie' }
  const pages = splitLogistiquePages({ blocks: [block], items: [item] }, { a5: true })
  assert(pages.length > 1)
  const fragments = pages.flatMap((page) => page.blocks[0].logistiqueTheorySlices)
  assert.deepEqual(fragments.flatMap(({ theoryBlock }) => theoryBlock.items), list.items)
})

function historicalPresentation(unit) {
  return unit.table?.presentation ?? unit.photoTask?.presentation ?? unit.visualExercise?.presentation ??
    (unit.gaps ? 'sans-liste' : unit.choice?.kind === 'multiple' ? 'qcm-multiple'
      : unit.options ? 'qcm' : unit.numberedAnswers ? 'lignes-numerotees' : undefined)
}

function validateHistoricalLot(prior, lot, count, expectedDiplomas = () => ['AFP', 'CFC'], retainedIds = []) {
  const archived = logistiquePublications.find(({ revision }) => revision === `logistique-ancienne-banque-${prior}`)
  const revision = `logistique-ancienne-banque-${lot}`
  const publication = logistiquePublications.find((entry) => entry.revision === revision)
  const units = publication.units.filter((unit) => unit.revision === `ancienne-banque-${lot}`)
  const publishedIds = new Set(archived.units.map(({ id }) => id))
  assert.equal(units.length, count)
  const sourceRefs = units.map(({ id }) => id.match(/pdf-(\d+)-v\d+$/)?.[1])
  assert(sourceRefs.every(Boolean))
  assert.equal(new Set(sourceRefs).size, units.length)
  for (const unit of units) {
    assert.equal(publishedIds.has(unit.id), retainedIds.includes(unit.id), unit.id)
    assert.notEqual(unit.wording.normal, unit.wording.falc, unit.id)
    assert.deepEqual(unit.approvedFor, expectedDiplomas(unit.module), unit.id)
    const presentation = historicalPresentation(unit)
    for (const diploma of unit.approvedFor) {
      const page = config(diploma, unit.module, unit.kind)
      const type = catalog.logistiqueType(page.exerciseType)
      assert(type, unit.id)
      const item = logistiqueQuestionItems(type, [unit.module], revision, presentation)
        .find(({ logistiqueSource }) => logistiqueSource.id === unit.id)
      const register = diploma === 'AFP' ? 'falc' : 'normal'
      assert.equal(item?.prompt, unit.wording[register], unit.id)
      if (item.logistiqueTable) assert(validLogistiqueExerciseTable(item.logistiqueTable), unit.id)
      if (unit.table?.questions) {
        assert.deepEqual(item.logistiqueTable.questions.map(({ prompt }) => prompt),
          unit.table.questions.map(({ wording }) => wording[register]))
      }
      const figures = (item.logistiqueTable?.questions ?? []).flatMap(({ figure }) => figure ? [figure] : [])
      const photos = (item.logistiqueVisualExercise?.photos ?? []).map(({ src }) => src)
      if (item.logistiqueImage) photos.push(item.logistiqueImage.src)
      const identities = [...figures.map(({ src, correctionSrc }) => correctionSrc ? `${src}|${correctionSrc}` : src), ...photos]
      assert.equal(new Set(identities).size, identities.length, unit.id)
      const assets = [...figures.flatMap(({ src, correctionSrc }) => correctionSrc ? [src, correctionSrc] : [src]), ...photos]
      assert(assets.every((src) => existsSync(root + '/public' + src)), unit.id)
      const [saved] = freezeLogistiquePages([{ ...page, logistiquePresentation: presentation, libreItems: [item] }])
      assert(validLogistiquePages([JSON.parse(JSON.stringify(saved))]), unit.id)
    }
  }
  return units
}

test('le lot v080 de la banque historique conserve ses références, ses versions et ses supports individuels', () => {
  const units = validateHistoricalLot('v079', 'v080', 255)
  const lookup = (id) => units.find((unit) => unit.id.includes(`pdf-${id}-`))
  const call = lookup('2091').table
  assert.equal(call.presentation, 'cas-mixte')
  assert.equal(call.supportOnce, true)
  assert.equal(call.questions.length, 5)
  assert.match(call.questions[1].answer, /Fait.*Expression de soi.*Relation.*Appel/)
  assert.equal(lookup('0329').table.questions.filter(({ figure }) => figure).length, 4)
  assert.match(lookup('0169').answer, /98,87 g/)
  assert.match(lookup('0237').answer, /1 500 kg/)
  assert.match(lookup('0340').answer, /32 mm.*19 mm/)
})

test('un tableau de conversion historique long conserve ses lignes et son en-tête lors du découpage A5', () => {
  const page = config('AFP', '308', 'maths')
  const item = logistiqueQuestionItems(catalog.logistiqueType(page.exerciseType), ['308'], 'logistique-ancienne-banque-v080', 'tableau-donnees')
    .find(({ logistiqueSource }) => logistiqueSource.id.includes('pdf-0213-'))
  const block = { title: 'Conversions', items: [item], exerciseIndex: 1, exerciseType: page.exerciseType }
  const sheets = splitLogistiquePages({ items: [item], blocks: [block] }, { a5: true })
  const ranges = sheets.flatMap(({ blocks }) => blocks.flatMap((entry) => entry.logistiqueTheorySlices.map(({ subquestionRange }) => subquestionRange)))
  assert(ranges.length > 1)
  assert.deepEqual(ranges.flatMap(({ start, end }) => item.logistiqueTable.rows.slice(start, end)), item.logistiqueTable.rows)
})

test('le lot v081 conserve les onze étapes de formation et les données de calcul corrigées', () => {
  const units = validateHistoricalLot('v080', 'v081', 90)
  const lookup = (reference) => units.find(({ id }) => id.includes(`pdf-${reference}-`))
  const { table } = lookup('2080')
  assert.equal(table.presentation, 'cas-mixte')
  assert.equal(table.supportOnce, true)
  assert.equal(table.questions.length, 11)
  assert.match(table.questions[0].answer, /émetteur.*message.*récepteur/)
  assert.match(table.questions[10].answer, /à choix multiples/)
  assert.match(lookup('0434').answer, /20,00 m³/)
  assert.match(lookup('0450').answer, /5 117,32 dm³/)
  assert.match(lookup('0464').answer, /3 318 081,20/)
  assert.match(lookup('0472').answer, /riz.*sucre.*blé panifiable/)
})

test('le lot v082 distingue les sites postaux, ferroviaires et aéroportuaires et utilise une carte par exercice', () => {
  const units = validateHistoricalLot('v081', 'v082', 57)
  const maps = units.filter(({ photoTask }) => photoTask?.image.src.includes('-carte-'))
  assert.equal(new Set(maps.map(({ photoTask }) => photoTask.image.src)).size, 4)
  const lookup = (reference) => units.find(({ id }) => id.includes(`pdf-${reference}-`))
  assert.match(lookup('0502').answer, /Bâle-Mulhouse se trouve en France/)
  assert.match(lookup('0534').answer, /dernier entré, premier sorti/)
  assert.match(lookup('0556').answer, /même couloir/)
})

test('le lot v083 garde les huit mouvements de stock et les soldes dans l’ordre', () => {
  const units = validateHistoricalLot('v082', 'v083', 36)
  const lookup = (reference) => units.find(({ id }) => id.includes(`pdf-${reference}-`))
  assert.match(lookup('0563').answer, /1,69 m.*Quatre niveaux/)
  assert.match(lookup('0578').answer, /dernier entré, premier sorti/)
  const { table } = lookup('0595')
  assert.equal(table.presentation, 'cas-mixte')
  assert.equal(table.supportOnce, true)
  assert.equal(table.questions.length, 8)
  assert.match(table.questions[0].answer, /5 000 · 0.*\nSoldes : 0 · 5 000 · 0 · 25 000 · 30 000/)
  assert.match(table.questions[4].answer, /0 · 5 250.*\nSoldes : 0 · 0 · 0 · 20 550 · 20 550/)
  assert.match(table.questions[7].answer, /0 · 3 000.*\nSoldes : 0 · 10 000 · 0 · 10 050 · 20 050/)
})

test('le lot v084 garde les quatorze mouvements du registre et trois schémas indépendants', () => {
  const units = validateHistoricalLot('v083', 'v084', 61)
  const get = (reference) => units.find(({ id }) => id.includes(`pdf-${reference}-`))
  assert.equal(new Set(['0596', '0597', '0598'].map((id) => get(id).photoTask.image.src)).size, 3)
  assert.match(get('0622').answer, /Disponible et total : inchangés/)
  const { table } = get('0630')
  assert.equal(table.supportOnce, true)
  assert.equal(table.questions.length, 14)
  const pairs = table.questions.map(({ answer }) => [...answer.matchAll(/([\d ]+) pièces/g)]
    .map(([, value]) => Number(value.replaceAll(' ', ''))))
  assert.deepEqual(pairs, [
    [25000, 30800], [28900, 29800], [23300, 24100], [19750, 21000],
    [11150, 12400], [7150, 21400], [3700, 14900], [8500, 10700],
    [1850, 4700], [6250, 21700], [5900, 20700], [12100, 12300],
    [17500, 18200], [10000, 11000],
  ])
})

test('le lot v085 distingue les parcours de préparation et les réseaux de distribution', () => {
  const units = validateHistoricalLot('v084', 'v085', 71, (code) => code === '604' ? ['CFC'] : ['AFP', 'CFC'])
  const get = (reference) => units.find(({ id }) => id.includes(`pdf-${reference}-`))
  assert.equal(get('0679').table.rows.length, 13)
  assert.match(get('0680').answer, /16,575 h/)
  assert.equal(get('0703').table.rows.length, 14)
  assert(!get('0710'))
  assert.match(get('0708').answer, /sans entrer dans un stock intermédiaire/)
  assert.equal(new Set(['0693','0694','0695','0696','0697','0704','0731','0732']
    .map((id) => get(id).photoTask.image.src)).size, 8)
  const page = { ...config('CFC', '604', 'verification'), logistiqueWordingMode: 'falc', logistiquePresentation: 'decrire-photo' }
  const [item] = generateLogistique(page, 43, [get('0731')]).items
  assert.equal(item.prompt, get('0731').wording.falc)
})

test('le lot v086 distingue les catégories postales et sépare les recettes des coûts de tournée', () => {
  const units = validateHistoricalLot('v085', 'v086', 82, (code) => code === '604' ? ['CFC'] : ['AFP', 'CFC'])
  const get = (reference) => units.find(({ id }) => id.includes(`pdf-${reference}-`))
  assert.match(get('0820').answer, /50 g.*20 kg.*30 kg/)
  assert.match(get('0807').answer, /22 581,775 millions/)
  assert.match(get('0830').answer, /8\. Traitement manuel/)
  const { table } = get('0848')
  assert.equal(table.supportOnce, true)
  assert.match(table.questions[0].answer, /60,91/)
  assert.match(table.questions[1].answer, /5,35.*50/)
  assert.match(table.questions[2].answer, /50,91.*−CHF 44,65/)
})

test('le lot v087 conserve l’envoi du vase et la lettre de retour dans un seul cas', () => {
  const units = validateHistoricalLot('v086', 'v087', 10)
  const { table } = units.find(({ id }) => id.includes('pdf-0849-'))
  assert.equal(table.supportOnce, true)
  assert.equal(table.questions.length, 16)
  assert.match(table.questions[3].answer, /non réservé/)
  assert.match(table.questions[6].answer, /Sion à Vétroz.*Vétroz à Frauenfeld/)
  assert.match(table.questions[9].answer, /voie 8.*étape 2/)
  assert(table.questions[9].figure)
  assert.match(table.questions[12].prompt, /CLRV/)
  assert.match(table.questions[15].answer, /ruban adhésif.*Éviter la ficelle/)
})

test('le lot v088 réemploie six schémas distincts dans le document de vocabulaire', () => {
  const units = validateHistoricalLot('v087', 'v088', 52)
  const source = (reference) => units.find(({ id }) => id.includes(`pdf-${reference}-`))
  const figures = source('0933').table.questions.map(({ figure }) => figure.src)
  assert.equal(figures.length, 6)
  assert.deepEqual(figures, ['0912', '0910', '0901', '0890', '0904', '0921']
    .map((reference) => source(reference).photoTask.image.src))
  assert.match(source('0924').answer, /5\. Garder les colis à l’abri/)
  assert.match(source('0908').answer, /traitement thermique.*bois/)
  assert.match(source('0911').answer, /protocole d’essai/)
  assert.equal(source('0940').answer, '120 cm')
})

test('le lot v089 vérifie le plan de palette et le circuit de réemploi des bacs', () => {
  const units = validateHistoricalLot('v088', 'v089', 25)
  const source = (reference) => units.find(({ id }) => id.includes(`pdf-${reference}-`))
  assert.match(source('0942').calculation, /861 ÷ 600 = 1,435\. 574 ÷ 400 = 1,435/)
  const plan = source('0953').table.questions
  assert.match(plan[2].answer, /0,96 m².*0,48 m²/)
  assert.notEqual(plan[1].figure.src, plan[1].figure.correctionSrc)
  assert(existsSync(root + '/public' + plan[1].figure.correctionSrc))
  const cycle = source('0969').table.questions
  assert.equal(cycle.length, 9)
  assert.match(cycle[5].answer, /reprend le bac vidé/)
  assert.match(cycle[6].answer, /nettoie le bac/)
  assert.equal(cycle[7].answer, 'Pool fermé.')
  assert.match(source('0972').answer, /ThermoCare Box Cold/)
  const theory = logistiquePublications.at(-1).units.find(({ id }) => id === 'log-602-theorie-source')
  assert(theory.blocks.some(({ text }) => text?.includes('La ventilation dépend du produit et du trajet.')))
})

test('le lot v090 distingue les inscriptions trilingues et la norme de marquage', () => {
  const units = validateHistoricalLot('v089', 'v090', 24)
  const source = (reference) => units.find(({ id }) => id.includes(`pdf-${reference}-`))
  const { rows } = source('1002').table
  assert.equal(rows.length, 8)
  assert(rows.every((row) => row.filter((cell) => typeof cell !== 'string').length === 1))
  assert.deepEqual(rows[0], [{ answer: 'Zerbrechlich' }, 'Fragile', 'Fragile'])
  assert.match(source('1023').answer, /^Verre\./)
  assert.match(source('0978').answer, /International Organization for Standardization/)
  const theory = currentLogistiquePublication.units.find(({ id }) => id === 'log-602-theorie-source')
  assert(theory.blocks.some(({ text }) => text?.includes('ISO 780:2015')))
})

test('le cas ferroviaire v091 conserve le déroulement et valide chaque barème', () => {
  const [unit] = validateHistoricalLot('v090', 'v091', 1)
  const { table } = unit
  assert.equal(table.supportOnce, true)
  assert.equal(table.questions.length, 33)
  assert.equal(table.questions.filter(({ figure }) => figure).length, 10)
  assert(table.questions.every(({ assessment, points }) =>
    assessment.bloom && assessment.criteria.reduce((sum, criterion) => sum + criterion.points, 0) === points))
  assert.equal(table.questions.reduce((sum, { points }) => sum + points, 0), 41.5)
  assert.match(table.questions[6].answer, /Convention internationale pour la protection des végétaux/)
  assert.match(table.questions[14].answer, /charges placées au-dessus.*500 kg/)
  assert.equal(table.questions[23].kind, 'calcul')
  assert.deepEqual(table.questions[23].assessment.criteria.map(({ points }) => points), [1, 0.5, 0.5])
  assert.match(table.questions.at(-1).answer, /compression/)

  for (const change of [{ points: 2 }, { assessment: { ...table.questions[0].assessment, bloom: 'inconnu' } }]) {
    const questions = table.questions.with(0, { ...table.questions[0], ...change })
    assert(!validLogistiqueExerciseTable({ ...table, questions }))
  }
})

test('le cas des produits frais v093 conserve le circuit du bac et les contrôles d’emballage', () => {
  const [unit] = validateHistoricalLot('v091', 'v093', 1)
  const { questions } = unit.table
  assert.equal(questions.length, 22)
  assert.equal(questions.reduce((sum, { points }) => sum + points, 0), 27)
  assert.match(questions[5].answer, /Commander les bacs.*Recevoir les bacs vides/)
  assert.match(questions[6].answer, /livre le bac.*nettoie/)
  assert.equal(questions[8].answer, 'Ruban adhésif pour colis.')
  assert.match(questions[13].answer, /Huit colis.*neuf colis/)
  assert.match(questions[16].answer, /contact alimentaire/)
  assert(questions.every(({ assessment }) => assessment?.bloom))
})

test('le cas du garage v094 conserve les protections, le retour des bacs et l’analyse des chutes', () => {
  const [unit] = validateHistoricalLot('v093', 'v094', 1)
  const { table } = unit
  const { questions } = table
  assert.equal(table.supportOnce, true)
  assert.equal(questions.length, 18)
  assert.equal(questions.reduce((sum, { points }) => sum + points, 0), 29.5)
  assert.match(questions[6].answer, /chocs.*barrière à l’humidité.*emballage ESD/)
  assert.match(questions[10].answer, /Convention internationale pour la protection des végétaux/)
  assert.match(questions[15].answer, /livre le bac.*nettoie/)
  assert.match(questions[17].answer, /hauteur de chute.*masse.*surface.*orientation/)
  assert(questions.every(({ assessment }) => assessment?.bloom))
})

test('les prestations postales v095 publient leurs réglages de réponse et leur barème', () => {
  const units = validateHistoricalLot('v094', 'v095', 44)
  assert(units.every(({ assessment }) => assessment.bloom && assessment.points > 0 && assessment.criteria))
  for (const diploma of ['CFC', 'AFP']) {
    const page = config(diploma, '605', 'verification')
    const type = catalog.logistiqueType(page.exerciseType)
    const items = logistiqueQuestionItems(type, ['605'])
    const find = (ref) => items.find(({ logistiqueSource }) => logistiqueSource.id.includes(`pdf-${ref}-v095`))
    assert.equal(find('1128').answer, 'Six jours ouvrables au maximum')
    assert.equal(find('1155').answer, 'CHF 10 000')
    assert.match(find('1162').answer, /2 kg.*CHF 1 000/s)
    assert.equal(find('1163').answer, 'CHF 5 000')
    assert.equal(find('1130').logistiqueResponseLines.count, 3)
    assert.equal(find('1144').logistiqueResponseLines.count, 2)
    assert.equal(find('1139').logistiqueResponseLines.answers.length, 3)
    assert.equal(find('1139').logistiqueResponseLines.columns, undefined)
    assert.equal(find('1148').logistiqueResponseLines.columns, 2)
    assert.equal(find('1148').points, 1)
    assert.equal(find('1148').logistiqueAssessment.bloom, 'appliquer')
    const revised = { ...find('1148'), logistiqueResponseLines: { ...find('1148').logistiqueResponseLines, linesPerAnswer: 2 } }
    const [saved] = freezeLogistiquePages([{ ...page, libreItems: [revised] }])
    assert(validLogistiquePages([saved]))
    assert.deepEqual(buildPage(saved, 30).items[0].logistiqueResponseLines, revised.logistiqueResponseLines)
    assert(!validLogistiquePages([{ ...saved, libreItems: [{ ...revised,
      logistiqueResponseLines: { ...revised.logistiqueResponseLines, columns: 3 } }],
    }]))

    const sixBPage = config(diploma, '103', 'verification')
    const sixBType = catalog.logistiqueType(sixBPage.exerciseType)
    const sixB = logistiqueQuestionItems(sixBType, ['103'], undefined, 'lignes-numerotees')
      .find(({ logistiqueSource }) => logistiqueSource.id === 'log-103-verification-source-2')
    assert.equal(sixB.logistiqueResponseLines.answers.length, 6)
    assert.equal(sixB.logistiqueResponseLines.columns, 2)
    assert.equal(sixB.points, 3)
  }
})

test('les trois cas v096 gardent leurs consignes et leurs barèmes avec les lignes ajustées', () => {
  const prior = logistiquePublications.find(({ revision }) => revision === 'logistique-ancienne-banque-v095')
  const revised = logistiquePublications.find(({ revision }) => revision === 'logistique-ancienne-banque-v096')
  const cases = revised.units.filter(({ revision }) => revision === 'ancienne-banque-v096')
  assert.equal(cases.length, 3)
  for (const unit of cases) {
    const original = prior.units.find(({ id }) => id === unit.id)
    assert(validLogistiqueExerciseTable(unit.table))
    assert.deepEqual(unit.table.questions.map(({ responseLines, ...question }) => question), original.table.questions)
    for (const diploma of ['CFC','AFP']) {
      const page = { ...config(diploma, '602', 'situation'), logistiquePresentation: 'cas-mixte' }
      const type = catalog.logistiqueType(page.exerciseType)
      const [item] = logistiqueQuestionItems(type, ['602'], revised.revision, 'cas-mixte')
        .filter(({ logistiqueSource }) => logistiqueSource.id === unit.id)
      assert.equal(item.logistiqueTable.questions.some(({ responseLines }) => responseLines?.columns === 2), true)
      const [saved] = freezeLogistiquePages([{ ...page, libreItems: [item] }])
      assert(validLogistiquePages([saved]))
      assert.deepEqual(buildPage(saved, 30).items[0].logistiqueTable, item.logistiqueTable)
    }
  }
  const railway = cases.find(({ id }) => id.includes('1025'))
  assert.equal(railway.table.questions[18].responseLines.answers.length, 5)
  assert.equal(railway.table.questions[18].responseLines.columns, undefined)
  assert.equal(railway.table.questions[21].responseLines.count, 3)
  assert.equal(railway.table.questions[23].kind, 'calcul')
  assert.equal(railway.table.questions[29].responseLines.linesPerAnswer, 2)
  const page = config('AFP', '602', 'situation')
  const type = catalog.logistiqueType(page.exerciseType)
  const railwayItem = logistiqueQuestionItems(type, ['602'], revised.revision, 'cas-mixte')
    .find(({ logistiqueSource }) => logistiqueSource.id === railway.id)
  assert(reviewableLogistiqueAnswer(railwayItem))
  const cited = railwayItem.logistiqueTable.questions[18]
  const unanswered = { ...cited, responseLines: { ...cited.responseLines, answers: [...cited.responseLines.answers, ''] } }
  assert(!reviewableLogistiqueAnswer({ ...railwayItem, logistiqueTable: {
    ...railwayItem.logistiqueTable, questions: railwayItem.logistiqueTable.questions.with(18, unanswered),
  } }))
})

test('le lot postal v097 publie les corrigés d’adressage et numérote les repères illustrés', () => {
  const units = validateHistoricalLot('v096', 'v097', 18)
  assert(units.every(({ module, assessment }) => module === '605' && assessment?.points && assessment?.criteria))
  const find = (reference) => units.find(({ id }) => id.includes(`pdf-${reference}-`))
  for (const reference of [1173, 1175]) {
    const { figure } = find(reference).table.questions.at(-1)
    assert.notEqual(figure.src, figure.correctionSrc)
    assert(existsSync(root + '/public' + figure.correctionSrc))
  }
  for (const diploma of ['AFP', 'CFC']) {
    const page = config(diploma, '605', 'verification')
    const type = catalog.logistiqueType(page.exerciseType)
    const revision = 'logistique-ancienne-banque-v097'
    const images = logistiqueQuestionItems(type, ['605'], revision, 'identifier-photo')
    for (const [reference, count, columns] of [[1180, 5, 2], [1182, 6, 2], [1186, 4, 1]]) {
      const item = images.find(({ logistiqueSource }) => logistiqueSource.id === find(reference).id)
      assert.equal(item.logistiqueResponseLines.answers.length, count)
      assert.equal(item.logistiqueResponseLines.ordered, true)
      assert.equal(item.logistiqueResponseLines.columns ?? 1, columns)
      assert.equal(item.points, count / 2)
      const updated = { ...item, logistiqueResponseLines: { ...item.logistiqueResponseLines, linesPerAnswer: 2 } }
      const [saved] = freezeLogistiquePages([{ ...page, logistiquePresentation: 'identifier-photo', libreItems: [updated] }])
      assert(validLogistiquePages([saved]))
      const [regenerated] = buildPage(saved, 42).items
      assert.deepEqual(regenerated.logistiqueResponseLines, updated.logistiqueResponseLines)
      assert.deepEqual(regenerated.logistiqueImage, item.logistiqueImage)
    }
  }
  assert.equal(find(1177).numberedAnswers.length, 6)
  assert.equal(find(1188).answer, 'Nora Dumas\nCase postale\n1951 Sion')
  assert.match(find(1204).answer, /adresse de Verbier se trouve dans une zone desservie/)
})

test('le lot v098 conserve les quatre cas, leurs réponses et leurs barèmes en AFP et en CFC', () => {
  const units = validateHistoricalLot('v097', 'v098', 167)
  const cases = units.filter(({ kind }) => kind === 'situation')
  assert.deepEqual(cases.map(({ table }) => table.questions.length), [12, 8, 24, 29])
  assert.deepEqual(cases.map(({ table }) => table.questions.reduce((total, { points }) => total + points, 0)), [17.5, 9.5, 29.5, 44.5])
  for (const { table } of cases) {
    assert.equal(table.supportOnce, true)
    assert(table.questions.every(({ assessment }) => assessment?.bloom && assessment.criteria.length))
  }
  const [rappels, , stage, transport] = cases
  assert.equal(rappels.table.questions[6].responseLines.ordered, true)
  assert.equal(rappels.table.questions[6].responseLines.answers.length, 6)
  assert.equal(stage.table.questions[11].responseLines.linesPerAnswer, 2)
  const calculs = transport.table.questions.filter(({ kind }) => kind === 'calcul')
  assert.deepEqual(calculs.map(({ points, answer }) => [points, answer]), [
    [2, 'CHF 294,69 au centime.'], [2, 'CHF 427,03 au centime.'],
  ])
  assert.equal(transport.table.questions[1].responseLines.answers.length, 8)
  for (const index of [13, 14]) {
    const { figure } = transport.table.questions[index]
    assert.notEqual(figure.src, figure.correctionSrc)
    assert(existsSync(root + '/public' + figure.correctionSrc))
  }
  assert(units.filter(({ kind }) => kind !== 'situation').every(({ assessment }) => assessment?.points && assessment.criteria))
})

test('le lot v099 préserve les cas, les cartes et les deux lignes par définition', () => {
  const revisedCaseId = 'log-603-cas-palettes-midano-pdf-1602-v079'
  const units = validateHistoricalLot('v098', 'v099', 199, undefined, [revisedCaseId])
  const cases = units.filter(({ kind }) => kind === 'situation')
  assert.deepEqual(cases.map(({ table }) => table.questions.length), [36, 12, 3, 3])
  assert.deepEqual(cases.map(({ table }) => table.questions.reduce((total, { points }) => total + points, 0)), [53.5, 20, 3.5, 6.5])
  assert(cases.every(({ table }) => table.questions.every(({ assessment }) => assessment?.criteria.length)))
  const prior = logistiquePublications.find(({ revision }) => revision === 'logistique-ancienne-banque-v098')
  const current = logistiquePublications.find(({ revision }) => revision === 'logistique-ancienne-banque-v099')
  assert.equal(prior.units.find(({ id }) => id === revisedCaseId).revision, 'ancienne-banque-v079')
  assert.deepEqual(current.units.filter(({ id }) => id.includes('pdf-1602-')), [cases[1]])
  assert(units.filter(({ kind }) => kind !== 'situation').every(({ assessment }) => assessment?.points))
  const placement = cases[2].table.questions[1].figure
  assert.notEqual(placement.src, placement.correctionSrc)
  assert(existsSync(root + '/public' + placement.correctionSrc))
  for (const diploma of ['AFP', 'CFC']) {
    const page = config(diploma, '102', 'verification')
    const type = catalog.logistiqueType(page.exerciseType)
    const [item] = logistiqueQuestionItems(type, ['102'], 'logistique-ancienne-banque-v099', 'lignes-numerotees')
      .filter(({ logistiqueSource }) => logistiqueSource.id.includes('pdf-1798-'))
    assert.equal(item.points, 2)
    assert.equal(item.logistiqueResponseLines.answers.length, 2)
    assert.equal(item.logistiqueResponseLines.linesPerAnswer, 2)
    assert(reviewableLogistiqueAnswer(item))
  }
})

test('les visuels métier révisés remplacent les dessins dans la publication active et préservent les archives', () => {
  const prior = logistiquePublications.find(({ revision }) => revision === 'logistique-ancienne-banque-v098')
  const active = logistiquePublications.find(({ revision }) => revision === 'logistique-ancienne-banque-v099')
  const priorUnits = new Map(prior.units.map((unit) => [unit.id, unit]))
  const revised = active.units.filter(({ revision }) => revision === 'ancienne-banque-visuels-v099')
  const paths = (unit) => [
    ...(unit.photoTask ? [unit.photoTask.image.src] : []),
    ...(unit.table?.questions ?? []).flatMap(({ figure }) =>
      figure ? [figure.src, ...(figure.correctionSrc ? [figure.correctionSrc] : [])] : []),
  ]
  const photos = new Set()
  for (const unit of revised) {
    const original = priorUnits.get(unit.id)
    assert(original, unit.id)
    assert.equal(unit.answer, original.answer, unit.id)
    assert.deepEqual(unit.table?.questions?.map(({ points, answer }) => ({ points, answer })),
      original.table?.questions?.map(({ points, answer }) => ({ points, answer })), unit.id)
    const originalPaths = new Set(paths(original))
    const updatedPaths = paths(unit)
    assert.equal(updatedPaths.length, originalPaths.size, unit.id)
    const newPhotos = updatedPaths.filter((src) => !originalPaths.has(src))
    assert(newPhotos.length > 0, unit.id)
    for (const src of newPhotos) {
      assert.match(src, /-photo-v099\.webp$/)
      assert(existsSync(root + '/public' + src))
      photos.add(src)
    }
  }
  assert.equal(revised.length, 15)
  assert.equal(photos.size, 16)
})

test('le lot v100 conserve les cinq activités, les plans de contrôle et les réponses ajustables', () => {
  const units = validateHistoricalLot('v099', 'v100', 182)
  const cases = units.filter(({ kind }) => kind === 'situation')
  assert.deepEqual(cases.map(({ table }) => table.questions.length), [15, 4, 7, 3, 4])
  assert.deepEqual(cases.map(({ table }) => table.questions.reduce((total, { points }) => total + points, 0)), [20, 6, 11, 4.5, 5.5])
  assert(cases.every(({ table }) => table.questions.every(({ assessment }) => assessment?.criteria.length)))
  assert(units.filter(({ kind }) => kind !== 'situation').every(({ assessment }) => assessment?.points))

  const find = (ref) => units.find(({ id }) => id.includes(`pdf-${ref}-`))
  assert.deepEqual([1842, 1851, 1867, 1870].map((ref) => find(ref).answer), [
    'Lot accepté après 150 pièces contrôlées.',
    'Lot refusé après 120 pièces contrôlées.',
    'Lot accepté après 60 pièces contrôlées.',
    'Lot refusé après 90 pièces contrôlées.',
  ])
  assert.deepEqual(find(1849).table.rows.map(([, cell]) => cell.answer), [
    '75 · Refusé', '35 · Accepté', '15 · Refusé',
  ])
  assert.equal(find(1838).numberedLinesPerAnswer, 2)
  assert.equal(find(1841).options.length, 6)
  assert.equal(find(1841).choice.correct.length, 3)
  assert.equal(find(2054).orderedAnswers, true)
  assert.equal(find(2050).numberedAnswers.length, 6)
  assert.equal(find(2050).assessment.points, 3)
  assert.match(cases[1].table.questions[3].answer, /25\.03\.2020, commande 2366/)
  assert.match(cases[4].table.questions[2].answer, /Douze vases.*sept ensembles/)
})

test('le lot v101 classe les activités par diplôme et corrige les calculs du marché et de la production', () => {
  const units = validateHistoricalLot('v100', 'v101', 170, (code) => /^50[1-6]$/.test(code) ? ['CFC'] : ['AFP', 'CFC'])
  const cases = units.filter(({ kind }) => kind === 'situation')
  assert.deepEqual(cases.map(({ table }) => table.questions.length), [4, 5, 6, 13, 11, 9])
  assert.deepEqual(cases.map(({ table }) => table.questions.reduce((total, { points }) => total + points, 0)), [6, 3.5, 9.5, 22, 20.5, 16.5])
  assert(units.every((unit) => unit.kind === 'situation'
    ? unit.table.questions.every(({ assessment }) => assessment?.criteria.length) : unit.assessment?.points))
  const find = (ref) => units.find(({ id }) => id.includes(`pdf-${ref}-`))
  assert.match(find(2128).answer, /^20 % des ventes/)
  assert.match(find(2226).answer, /^13,75 % du potentiel/)
  assert.match(find(2246).answer, /^2,51 % du potentiel/)
  assert.match(find(2250).answer, /^31,33 % du potentiel/)
  assert.equal(find(2373).table.questions[7].answer, '191,25 m de tapis.')
  assert.equal(find(2373).table.questions[11].answer, '176,00 m de tapis.')
  assert.match(find(2380).table.questions[5].answer, /CHF 11,90\.$/)
  assert.match(find(2380).table.questions[10].answer, /CHF 11,46\.$/)
  assert.match(find(2385).table.questions[5].calculation, /703,72 m³/)
  assert.equal(find(2385).table.questions[6].answer, 'Silo rempli à 77,93 %.')
  assert.equal(find(2385).table.questions[8].answer, '36,56 jours théoriques, soit 36 jours complets.')
  const photos = units.flatMap((unit) => [
    ...(unit.photoTask ? [unit.photoTask.image.src] : []),
    ...(unit.table?.questions ?? []).flatMap(({ figure }) => figure ? [figure.src] : []),
  ])
  assert.equal(photos.length, 11)
  assert.equal(new Set(photos).size, 11)
  assert(photos.every((src) => src.endsWith('-photo-v101.webp') && existsSync(root + '/public' + src)))
})

test('le lot v108 publie les exercices de production et leurs barèmes dans les deux formulations', () => {
  const units = validateHistoricalLot('v101', 'v108', 73, (code) =>
    ['104', '108'].includes(code) ? ['AFP', 'CFC'] : ['CFC'])
  const find = (ref) => units.find(({ id }) => id.includes(`pdf-${ref}-`))
  assert(units.every(({ assessment }) => assessment?.points > 0 && assessment.bloom && assessment.criteria))
  assert.equal(find(2526).answer, '10 m/min, soit 0,60 km/h.')
  assert.equal(find(2527).answer, '0,55 km/h.')
  assert.equal(find(2584).numberedAnswers.length, 4)
  assert.equal(find(2584).orderedAnswers, true)
  assert.equal(find(2584).assessment.points, 2)
  const previous = logistiquePublications.find(({ revision }) => revision === 'logistique-chapitres-500-900-illustres-v107')
  const publication = logistiquePublications.find(({ revision }) => revision === 'logistique-ancienne-banque-v108')
  assert.deepEqual(publication.units.slice(0, previous.units.length), previous.units)
})

test('le lot v112 conserve les diplômes, les six associations ISO et le dessin corrigé', () => {
  const units = validateHistoricalLot('v111', 'v112', 9, (code) =>
    code.startsWith('50') ? ['CFC'] : ['AFP', 'CFC'])
  const find = (ref) => units.find(({ id }) => id.includes(`pdf-${ref}-`))
  const { figure } = find('0986').table.questions[1]
  assert.equal(figure.compact, true)
  assert.notEqual(figure.src, figure.correctionSrc)
  assert(existsSync(root + '/public' + figure.correctionSrc))
  assert.deepEqual(find(2611).table.rows.map(([, cell]) => cell.answer), [
    'ISO 9001', 'ISO 14001', 'ISO 22000', 'ISO 28000', 'ISO 45001', 'ISO 50001',
  ])
  assert(units.every(({ assessment }) => assessment?.points > 0 && assessment.bloom && assessment.criteria))
})

test('le lot v113 conserve les dimensions et les vitesses connues dans ses deux formulations', () => {
  const units = validateHistoricalLot('v112', 'v113', 4, (code) =>
    code.startsWith('50') ? ['CFC'] : ['AFP', 'CFC'])
  const find = (ref) => units.find(({ id }) => id.includes(`pdf-${ref}-`))
  const capacity = find(2458)
  assert.equal(capacity.answer, '40,25 m³.')
  assert(Object.values(capacity.wording).every((wording) => wording.includes('2,5 m') && wording.includes('8,2 m')))
  assert.equal(find(2522).answer, '18,33 m/min puis 11,67 m/min.')
  assert.equal(find(2579).choice.correct.length, 2)
})

test('les entraînements v114 interprètent treize marquages distincts et gardent les données des cas', () => {
  const revision = 'logistique-entrainements-reception-production-v114'
  const previous = logistiquePublications.find((publication) => publication.revision === 'logistique-ancienne-banque-v113')
  const { units } = logistiquePublications.find((publication) => publication.revision === revision)
  assert.deepEqual(units.slice(0, previous.units.length), previous.units)
  const added = units.slice(previous.units.length)
  const markings = added.filter(({ photoTask }) => photoTask)
  assert.equal(markings.length, 13)
  assert.equal(new Set(markings.map(({ photoTask }) => photoTask.image.src)).size, 13)
  assert(markings.every(({ photoTask }) => photoTask.image.caption === '' && existsSync(root + '/public' + photoTask.image.src)))
  const cases = added.filter(({ kind }) => kind === 'situation')
  assert.deepEqual(cases.map(({ table }) => table.questions.length), [4, 3, 4, 4])
  assert.equal(cases[0].table.questions[1].answer, '4 boîtes manquent.')
  assert.equal(cases[1].table.questions[1].answer, '70 % des clients interrogés.')
  assert.equal(cases[2].table.questions[2].answer, '6 vis.')
  assert.equal(cases[3].table.questions[2].answer, '192 vis V4.')
  assert.match(cases[3].table.questions[3].answer, /^32 vis V4 manquent/)
  for (const entry of added) {
    if (entry.table) assert(validLogistiqueExerciseTable(entry.table), entry.id)
    for (const diploma of entry.approvedFor) {
      const page = { ...config(diploma, entry.module, entry.kind), logistiqueBankRevision: revision,
        logistiquePresentation: entry.table?.presentation ?? entry.photoTask?.presentation }
      const [item] = generateLogistique(page, 43, [entry]).items
      assert.equal(item?.prompt, entry.wording[diploma === 'AFP' ? 'falc' : 'normal'], entry.id)
      assert(validLogistiquePages([{ ...page, libreItems: [item] }]), entry.id)
    }
  }
})

test('le lot v116 termine l’index et conserve une image individuelle pour les schémas d’origine', () => {
  const units = validateHistoricalLot('v113', 'v116', 39, (code) => /^50[1-6]$/.test(code) ? ['CFC'] : ['AFP', 'CFC'])
  const at = (number) => units.find(({ id }) => Number(id.match(/pdf-(\d+)-v116$/)?.[1]) === number)
  assert.equal(units.filter(({ kind }) => kind === 'situation').length, 12)
  const drawings = at(975).table.questions.flatMap(({ figure }) => figure ? [figure.correctionSrc] : [])
  assert.equal(new Set(drawings).size, 13)
  assert(drawings.every((src) => src.endsWith('-schema-v116.webp') && existsSync(root + '/public' + src)))
  const wallauto = at(2528).table.questions
  assert.equal(wallauto.length, 25)
  assert.equal(wallauto[6].answer, '65,45 s.')
  assert.equal(wallauto[7].answer, '0,35 km/h.')
  const phases = wallauto.slice(16, 21)
  assert.equal(new Set(phases.map(({ figure }) => figure.src)).size, 5)
  assert.equal(phases.reduce((sum, question) => sum + question.points, 0), 2.5)
  assert.match(at(2522).answer, /29,45 s/)
  assert.match(at(2523).answer, /61,71 s/)
  assert.equal(at(2430).table.questions[18].answer, '600 m.')
  const quantity = ({ answer }) => Number(answer.match(/^[\d'’\s]+/)[0].replace(/\D/g, ''))
  assert.equal(quantity(at(2557).table.questions[1]), 3978)
  assert.equal(quantity(at(2559).table.questions[1]), 56848)
  assert.equal(quantity(at(2566).table.questions[2]), 5152)
  assert.equal(quantity(at(2572).table.questions.at(-1)), 3484)
  const index = readFileSync(root + '/docs/logistique/preparation/banque-historique-index-v116.csv', 'utf8').trim().split('\n')
  assert.equal(index.length, 2619)
  assert(!index.some((line) => line.startsWith('710;') || /;À relire;/.test(line)))
  assert(index.every((line) => [...line.matchAll(/log-\d{3}-[^ ;]+-v116/g)]
    .every(([id]) => units.some((unit) => unit.id === id))))
})

test('un tableau de nomenclature long précède les questions du cas en double A5', () => {
  const recipe = { ...config('CFC', '505', 'situation'), logistiquePresentation: 'cas-mixte' }
  const item = logistiqueQuestionItems(catalog.logistiqueType(recipe.exerciseType), ['505'], undefined, 'cas-mixte')
    .find(({ logistiqueSource }) => logistiqueSource.id.endsWith('pdf-2566-v116'))
  const sheets = splitLogistiquePages(buildPage({ ...recipe, libreItems: [item] }, 42), { a5: true, evaluation: true })
  const ranges = sheets.flatMap(({ blocks }) => blocks.flatMap(({ logistiqueTheorySlices }) =>
    logistiqueTheorySlices.map(({ subquestionRange }) => subquestionRange)))
  assert.deepEqual(ranges[0], { start: 0, end: 0 })
  assert(ranges.slice(1).every(({ hideSupport }) => hideSupport))
  assert.deepEqual(ranges.flatMap(({ start, end }) => item.logistiqueTable.questions.slice(start, end)), item.logistiqueTable.questions)
})

test('le lot v117 évalue les questions structurées de la banque historique et laisse la publication précédente reproductible', () => {
  const archived = logistiquePublications.find(({ revision }) => revision === 'logistique-ancienne-banque-v116')
  const reviewed = logistiquePublications.find(({ revision }) => revision === 'logistique-ancienne-banque-v117')
  assert.deepEqual(reviewed.units.map(({ id }) => id), archived.units.map(({ id }) => id))
  const changes = reviewed.units.filter((unit, index) => unit !== archived.units[index])
  assert.equal(changes.length, 302)
  const find = (id) => changes.find(unit => unit.id.includes(`pdf-${id}-`))
  assert.equal(find('0035').assessment.points, 2)
  assert.equal(find('0040').assessment.points, 4)
  assert.equal(find('0213').assessment.points, 5)
  assert.match(find('0680').calculation, /28 080 positions/)
  assert.equal(find('0502').shortAnswers, true)
  assert.deepEqual(find('0502').numberedAnswers, ['3', '4', '2', '5', '1'])
  assert.equal(find('0002').choice.scoreEachOption, true)
  for (const unit of changes) {
    assert(unit.assessment?.bloom && unit.assessment.criteria, unit.id)
    assert(Number.isInteger(unit.assessment.points * 2) && unit.assessment.points > 0, unit.id)
    const presentation = historicalPresentation(unit)
    for (const diploma of unit.approvedFor) {
      const page = { ...config(diploma, unit.module, unit.kind), logistiquePresentation: presentation }
      const [item] = generateLogistique(page, 42, [unit]).items
      assert.equal(item?.points, unit.assessment.points, unit.id)
      const [frozen] = freezeLogistiquePages([{ ...page, libreItems: [item] }])
      assert(validLogistiquePages([JSON.parse(JSON.stringify(frozen))]), unit.id)
    }
  }
})

test('le lot v118 note chaque sous-question historique et conserve la somme du barème dans la recette', () => {
  const previous = logistiquePublications.find(({ revision }) => revision === 'logistique-ancienne-banque-v117')
  const reviewed = logistiquePublications.find(({ revision }) => revision === 'logistique-ancienne-banque-v118')
  const changes = reviewed.units.filter((unit, index) => unit !== previous.units[index])
  assert.equal(changes.length, 15)
  assert.equal(changes.reduce((sum, unit) => sum + unit.table.questions.length, 0), 109)
  const postal = changes.find(unit => unit.id.includes('pdf-1173-'))
  assert.equal(logistiqueCasePoints(postal.table), 3)
  assert.deepEqual(postal.table.questions.map(({ points }) => points), [0.5, 0.5, 2])
  assert(!validLogistiqueExerciseTable({ ...postal.table, questions: postal.table.questions.with(0,
    { ...postal.table.questions[0], points: undefined, assessment: undefined }) }))
  for (const unit of changes) {
    assert(validLogistiqueExerciseTable(unit.table), unit.id)
    assert(unit.table.questions.every(({ points, assessment }) =>
      assessment?.bloom && assessment.criteria.reduce((sum, criterion) => sum + criterion.points, 0) === points), unit.id)
    const total = logistiqueCasePoints(unit.table)
    for (const diploma of unit.approvedFor) {
      const page = { ...config(diploma, unit.module, unit.kind), logistiquePresentation: unit.table.presentation }
      const [item] = generateLogistique(page, 42, [unit]).items
      assert.equal(item?.points, total, unit.id)
      const [frozen] = freezeLogistiquePages([{ ...page, libreItems: [item] }])
      assert(validLogistiquePages([JSON.parse(JSON.stringify(frozen))]), unit.id)
    }
  }
})

function validateHistoricalOpenRubrics(before, after, expectedByModule) {
  const previous = logistiquePublications.find(({ revision }) => revision === `logistique-ancienne-banque-${before}`)
  const reviewed = logistiquePublications.find(({ revision }) => revision === `logistique-ancienne-banque-${after}`)
  assert.deepEqual(reviewed.units.map(({ id }) => id), previous.units.map(({ id }) => id))
  const changes = reviewed.units.flatMap((unit, index) => unit === previous.units[index] ? [] : [[previous.units[index], unit]])
  const counts = {}
  for (const [old, unit] of changes) {
    const { bloom, points, criteria } = unit.assessment
    assert.equal(old.assessment, undefined, unit.id)
    assert.equal(unit.kind, 'verification', unit.id)
    counts[unit.module] = (counts[unit.module] ?? 0) + 1
    assert.deepEqual(unit.approvedFor, old.approvedFor)
    assert(['memoriser', 'comprendre', 'appliquer', 'analyser', 'evaluer', 'creer'].includes(bloom), unit.id)
    const sum = criteria.split('\n').reduce((total, line) => total + Number(line.split(' ')[0].replace(',', '.')), 0)
    assert.equal(sum, points, unit.id)
    const response = unit.numberedAnswers
      ? { kind: 'numbered', answers: unit.numberedAnswers, ordered: unit.orderedAnswers, columns: 2 } : { kind: 'simple', count: unit.responseLineCount }
    assert(unit.numberedAnswers?.length === 6 || (unit.responseLineCount >= 1 && unit.responseLineCount <= 6), unit.id)
    for (const diploma of unit.approvedFor) for (const logistiqueWordingMode of ['normal', 'falc']) {
      const page = { ...config(diploma, unit.module, unit.kind), domain: 'logistique-eva',
        logistiquePresentation: unit.numberedAnswers ? 'lignes-numerotees' : 'lignes-simples',
        logistiqueWordingMode, logistiqueBankRevision: reviewed.revision }
      const [item] = generateLogistique(page, 42, [unit]).items
      assert.equal(item.prompt, unit.wording[logistiqueWordingMode], unit.id)
      assert.equal(item.answer, unit.answer, unit.id)
      assert.equal(item.points, points, unit.id)
      assert.deepEqual(item.logistiqueResponseLines, response, unit.id)
      assert(validLogistiquePages([{ ...page, libreItems: [item] }]), unit.id)
    }
  }
  assert.deepEqual(counts, expectedByModule)
  return new Map(changes.map(([old, unit]) => [Number(unit.id.match(/-pdf-(\d+)/)[1]), { old, unit }]))
}

test('le lot v119 attribue un barème et un espace de réponse à 85 questions ouvertes des Fondations', () => {
  const examples = validateHistoricalOpenRubrics('v118', 'v119', { 101: 1, 102: 4, 103: 1, 104: 11, 105: 64, 106: 1, 107: 3 })
  assert.match(examples.get(49).unit.answer, /entrer des marchandises/)
  assert.match(examples.get(50).unit.answer, /envoyer des marchandises vers un autre pays/)
  assert.deepEqual(examples.get(593).unit.numberedAnswers,
    ['Réception', 'Contrôle de réception', 'Stockage', 'Prélèvement', 'Emballage', 'Livraison'])
  assert.equal(examples.get(25).unit.assessment.bloom, 'creer')
  assert.match(examples.get(437).unit.wording.falc, /expliquez pourquoi/)
  assert.equal(examples.get(49).old.responseLineCount, undefined)
})

test('le lot v120 attribue des critères aux 44 questions ouvertes de Service client', () => {
  const examples = validateHistoricalOpenRubrics('v119', 'v120', { 204: 7, 205: 13, 208: 18, 209: 6 })
  assert.equal(examples.get(721).unit.assessment.bloom, 'analyser')
  assert.match(examples.get(721).unit.assessment.criteria, /une marge/)
  assert.equal(examples.get(110).unit.assessment.points, 1.5)
  assert.equal(examples.get(78).unit.assessment.points, 2.5)
  assert.match(examples.get(78).unit.assessment.criteria, /dès la découverte du défaut caché/)
  assert.match(examples.get(78).unit.assessment.criteria, /deux ans[\s\S]*la livraison/)
})

test('le lot v121 note les 145 questions ouvertes d’Approvisionnement', () => {
  const examples = validateHistoricalOpenRubrics('v120', 'v121', {
    301: 10, 302: 5, 303: 8, 304: 17, 305: 2, 306: 37, 307: 15, 308: 30, 309: 5, 310: 4, 312: 12,
  })
  assert.equal(examples.get(237).unit.assessment.bloom, 'evaluer')
  assert.match(examples.get(237).unit.assessment.criteria, /1 500 kg/)
  assert.equal(examples.get(106).unit.assessment.points, 3)
  assert.equal(examples.get(106).unit.orderedAnswers, false)
  assert.match(examples.get(106).unit.assessment.criteria, /dimensions, le délai et les consignes de manutention/)
  assert.match(examples.get(418).unit.assessment.criteria, /fiche de données de sécurité/)
  assert.equal(examples.get(103).unit.assessment.bloom, 'creer')
  assert.match(examples.get(103).unit.assessment.criteria, /contrôle différé et son motif/)
  assert.match(examples.get(218).unit.answer, /recule, le volume de la chambre augmente/)
  assert.match(examples.get(227).unit.assessment.criteria, /l’étalonnage[\s\S]*le tarage/)
  assert.match(examples.get(620).unit.assessment.criteria, /baisse du stock disponible[\s\S]*hausse équivalente du stock réservé/)
})

test('le lot v122 note les 99 questions ouvertes de Stockage et manutention', () => {
  const examples = validateHistoricalOpenRubrics('v121', 'v122', {
    401: 12, 402: 20, 403: 18, 404: 11, 405: 15, 406: 6, 407: 6, 408: 3, 409: 4, 410: 4,
  })
  assert.equal(examples.get(485).unit.assessment.bloom, 'evaluer')
  assert.match(examples.get(485).unit.assessment.criteria, /−15 °C est plus chaude que le maximum de −18 °C/)
  assert.match(examples.get(525).unit.assessment.criteria, /montants[\s\S]*lisses[\s\S]*diagonales/)
  assert.match(examples.get(530).unit.assessment.criteria, /butée[\s\S]*dispositif antichute adapté/)
  assert.match(examples.get(569).unit.assessment.criteria, /consignation[\s\S]*redémarrage inopiné/)
  assert.match(examples.get(577).unit.assessment.criteria, /rayonnage dynamique[\s\S]*drive-through[\s\S]*accès individuel/)
  assert.equal(examples.get(313).unit.assessment.points, 2)
})

test('le lot v123 note les 144 questions ouvertes de Distribution et transports', () => {
  const examples = validateHistoricalOpenRubrics('v122', 'v123', {
    601: 5, 602: 62, 603: 3, 604: 20, 605: 20, 606: 2, 607: 3, 608: 2, 610: 9, 611: 8, 616: 10,
  })
  for (const { unit } of examples.values()) {
    assert.equal(unit.approvedFor.includes('AFP'), unit.module !== '604', unit.id)
    assert(unit.approvedFor.includes('CFC'), unit.id)
  }
  assert.match(examples.get(730).unit.assessment.criteria, /trajet physique[\s\S]*intermédiaire commercial/)
  assert.match(examples.get(810).unit.assessment.criteria, /50 g inclus[\s\S]*trafic intérieur et le courrier importé/)
  assert.match(examples.get(820).unit.assessment.criteria, /50 g inclus[\s\S]*20 kg[\s\S]*30 kg/)
  assert.match(examples.get(806).unit.assessment.criteria, /sans réserve[\s\S]*paiement du transport/)
  assert.match(examples.get(806).unit.answer, /exceptions.*dol ou de faute grave/)
  assert.match(examples.get(827).unit.assessment.criteria, /trajets locaux[\s\S]*trajet principal[\s\S]*même unité de chargement/)
})

test('le lot v124 note les 42 dernières questions ouvertes historiques de FICO et ICT', () => {
  const examples = validateHistoricalOpenRubrics('v123', 'v124', { 701: 20, 801: 21, 803: 1 })
  assert.match(examples.get(633).unit.assessment.criteria, /dettes et les capitaux propres/)
  assert.match(examples.get(642).unit.assessment.criteria, /relevé initial conservé[\s\S]*la date et la personne/)
  assert.match(examples.get(654).unit.assessment.criteria, /dix ans[\s\S]*fin de l’exercice/)
  assert.match(examples.get(339).unit.assessment.criteria, /400 à 800 mm[\s\S]*50 mm/)
  assert.match(examples.get(340).unit.assessment.criteria, /32 mm[\s\S]*19 mm/)
  assert.match(examples.get(341).unit.assessment.criteria, /fabrication impossible à établir[\s\S]*attribution du numéro GS1/)
  const publication = logistiquePublications.find(({ revision }) => revision === 'logistique-ancienne-banque-v124')
  const remaining = publication.units.filter((unit) => unit.revision.startsWith('ancienne-banque-')
    && ['verification', 'situation', 'maths'].includes(unit.kind) && !unit.assessment?.bloom && !unit.table?.questions?.length)
  assert.deepEqual(remaining.map(({ id }) => id), [])
})

test('les variantes Libre de chaque trame conservent les modules, les notes et les données partagées', () => {
  const { logistiqueStoryTemplates, logistiqueStoryQuestions, logistiqueStoryQuestionChoices,
    originalLogistiqueStoryQuestion } = load(root + '/src/logistique/evaluation.ts')
  for (const [template, definition] of Object.entries(logistiqueStoryTemplates)) {
    const story = { ...definition.initial, template }
    const modules = [...definition.modules]
    const page = { ...config('CFC', modules[0], 'maths'), count: 3,
      logistiqueSelection: { modules }, logistiqueEvaluation: { mode: 'histoire', story } }
    const original = logistiqueStoryQuestions(story, modules)
      .map((question, index) => ({ ...question, libreId: `trame-${index}` }))
    assert.equal(original.length, 3)
    for (const question of original) {
      const variants = logistiqueStoryQuestionChoices(story, modules, question)
      assert.equal(variants.length, 1)
      assert.notEqual(variants[0].prompt, question.prompt)
      assert.equal(variants[0].logistiqueSource.module, question.logistiqueSource.module)
      assert.equal(variants[0].logistiqueNarrative, question.logistiqueNarrative)
      assert.equal(variants[0].points, question.points)
      assert.notEqual(variants[0].logistiqueSource.id, question.logistiqueSource.id)
      if (variants[0].options) assert(variants[0].options.includes(variants[0].answer))
    }
    const locked = { ...original[0], libreLocked: true }
    const fixed = { ...original[1], logistiqueRetained: true }
    const regenerated = redrawLogistiqueEvaluation(page, [locked, fixed, original[2]], 42)
    assert.equal(regenerated[0], locked, template)
    assert.equal(regenerated[1], fixed, template)
    assert.equal(regenerated[2].libreId, original[2].libreId, template)
    assert.match(regenerated[2].logistiqueSource.id, /-variante$/)
    const targeted = redrawLogistiqueEvaluation(page, original, 42, [], original[1].libreId)
    assert.equal(targeted[0], original[0], template)
    assert.equal(targeted[2], original[2], template)
    assert.match(targeted[1].logistiqueSource.id, /-variante$/)
    assert.deepEqual(originalLogistiqueStoryQuestion(story, modules, targeted[1]), logistiqueStoryQuestions(story, modules, true)[1])
    const [frozen] = freezeLogistiquePages([{ ...page, libreId: 'activite-trame', libreItems: targeted }], true)
    assert(validLogistiquePages([JSON.parse(JSON.stringify(frozen))]), template)
  }
  const original = logistiqueStoryQuestions(initialLogistiqueStory, ['303', '312', '601'], true)
  const updated = applyLogistiqueStoryChange(initialLogistiqueStory,
    { ...initialLogistiqueStory, received: 70 }, ['303', '312', '601'], original)
  assert(!updated.conflict)
  assert.match(updated.items[0].calcAnswer, /60 − 70 = -10/)
  assert.match(updated.items[0].logistiqueSource.id, /-variante$/)
})

test('le tirage de plusieurs formats garde les quotas et une occurrence par question', () => {
  const { logistiqueModuleCapacities } = load(root + '/src/logistique/generate.ts')
  const { logistiqueItemPresentation } = load(root + '/src/logistique/libre.ts')
  for (const diploma of ['AFP', 'CFC']) {
    const page = { ...config(diploma, '306', 'verification'), domain: 'logistique-eva', count: 3,
      logistiqueSelection: { modules: ['306'], quantities: { 306: 3 } },
      logistiquePresentation: ['lignes-simples', 'qcm-multiple', 'vrai-faux'] }
    const items = generateLogistique(page, 12, fixture.units).items
    assert.equal(items.length, 3)
    assert.equal(new Set(items.map(({ logistiqueSource }) => logistiqueSource.id)).size, 3)
    assert.deepEqual(new Set(items.map(logistiqueItemPresentation)), new Set(page.logistiquePresentation))
    assert.deepEqual(generateLogistique(page, 12, fixture.units).items, items)
    assert(validLogistiquePages([{ ...page, libreItems: items }]))
    const type = catalog.logistiqueType(page.exerciseType)
    const all = logistiqueModuleCapacities(type, ['306'], undefined, 'tous').get('306')
    const usual = logistiqueModuleCapacities(type, ['306']).get('306')
    assert(all > usual)
    assert(!validLogistiquePages([{ ...page, logistiquePresentation: ['vrai-faux', 'vrai-faux'] }]))
    assert(!validLogistiquePages([{ ...page, logistiquePresentation: [] }]))
  }
})

test('les nouvelles trames AFP et CFC mélangent calcul et choix et régénèrent les étapes non protégées', () => {
  const { initialSupplyStory, supplyStoryModules, initialPostalStory, postalStoryModules } =
    load(root + '/src/logistique/supply-postal-stories.ts')
  for (const [story, modules] of [[initialSupplyStory, supplyStoryModules], [initialPostalStory, postalStoryModules]]) {
    for (const diploma of ['AFP', 'CFC']) {
      const page = { ...config(diploma, modules[0], 'maths'), domain: 'logistique-eva',
        count: modules.length, logistiqueSelection: { modules }, logistiqueEvaluation: { mode: 'histoire', story } }
      const { items } = generateLogistique(page, 6)
      assert.deepEqual(items.map(({ logistiqueSource }) => logistiqueSource.module), modules)
      assert.equal(items.filter(({ calcAnswer }) => calcAnswer).length, 2)
      assert.equal(items.filter(({ options }) => options).length, 1)
      const manual = { ...items[0], libreId: 'choix-manuel', libreLocked: true, points: 5 }
      const mixed = redrawLogistiqueEvaluation(page, [manual, ...items.slice(1)], 19)
      assert.equal(mixed[0], manual)
      assert(mixed.slice(1).every(({ logistiqueSource }) => logistiqueSource.id.endsWith('-variante')))
      assert(validLogistiquePages([{ ...page, libreItems: mixed }]))
      for (let seed = 1; seed < 20; seed++) assert(validLogistiqueStory(logistiqueStoryVariant(story, seed)))
    }
  }
})

test('les images privées d’une question restent dans la recette et les sources incompatibles sont rejetées', () => {
  const page = { ...config('AFP', '105', 'maths'), domain: 'logistique-eva', difficulty: 'moyen' }
  const [item] = generateLogistique(page, 19).items
  const png = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+kvZcAAAAASUVORK5CYII='
  const main = { src: png, alt: 'Bon de commande', caption: 'Document A', placement: 'avant', width: 140, visibility: 'both' }
  const correction = { ...main, caption: 'Procédure corrigée', visibility: 'answers' }
  const edited = { ...item, logistiqueImage: main, logistiqueAdditionalImages: [correction], logistiqueRetained: true }
  const fixture = { version: 1, seed: 19, evalMode: true, pointsPerQuestion: 1, institutional: {},
    libreMode: false, libreSnapshot: null, pages: [{ ...page, libreItems: [edited] }] }
  const parsed = parseFicheRecipe(JSON.parse(JSON.stringify(fixture)))
  assert(parsed)
  for (const half of ['left', 'right']) {
    const actual = pageForA5Half(parsed.pages[0], half).libreItems[0]
    assert.deepEqual(actual.logistiqueImage, main)
    assert.deepEqual(actual.logistiqueAdditionalImages, [correction])
  }
  for (const extra of [[{ ...correction, src: 'blob:test' }], [{ ...correction, src: 'data:image/png;base64,AAAA' }], Array(4).fill(correction)]) {
    assert(!validLogistiquePages([{ ...page, libreItems: [{ ...edited, logistiqueAdditionalImages: extra }] }]))
  }
})

test('les mises en pratique complètent les 154 cours FALC sans modifier les autres vues', () => {
  const before = logistiquePublications.find(p => p.revision === 'logistique-verifications-pilotes-v151')
  const after = logistiquePublications.find(p => p.revision === 'logistique-theorie-pratique-v152')
  let courses = 0
  for (const [i, unit] of after.units.entries()) {
    const original = before.units[i]
    if (unit.kind !== 'theorie') {
      assert.equal(unit, original)
      continue
    }
    assert.deepEqual({ ...unit, falcBlocks: original.falcBlocks }, original)
    for (const diploma of unit.approvedFor) {
      const blocks = unit.falcBlocks[diploma]
      assert.deepEqual(originalCourse(blocks), original.falcBlocks[diploma], unit.id)
      const guided = blocks.filter(b => b.logistiqueGuide)
      const find = key => guided.find(b => b.logistiqueGuide === key)
      for (const step of ['goal', 'words', 'discovery', 'explanation', 'warning', 'trial', 'solution', 'summary']) {
        assert(find(step)?.items.every(t => t.trim().length > 0), unit.id + ' ' + step)
      }
      assert.equal(find('words').items.length, 2)
      assert(find('words').items.every(t => /^\{g\}.+\{\/g\} .+$/.test(t)))
      assert.notDeepEqual(find('trial').items, find('solution').items)
      assert(guided.indexOf(find('trial')) < guided.indexOf(find('solution')))
      courses++
    }
  }
  assert.equal(courses, 154)
})

test('les 166 vérifications pilotes sont distinctes, rattachées au cours et disponibles dans les deux formulations', () => {
  const before = logistiquePublications.find(p => p.revision === 'logistique-plans-3d-modules-v150')
  const after = logistiquePublications.find(p => p.revision === 'logistique-verifications-pilotes-v151')
  const updated = after.units.filter((unit, i) => unit !== before.units[i])
  assert.equal(updated.length, 166)
  assert.equal(new Set(updated.map(unit => unit.prompt)).size, updated.length)
  assert.equal(new Set(updated.map(unit => unit.wording.falc)).size, updated.length)
  assert.deepEqual(after.units.map(u => u.id), before.units.map(u => u.id))
  for (const code of ['307','308','406','801']) {
    const headings = new Set(after.units.find(u => u.module === code && u.kind === 'theorie').blocks
      .filter(b => b.kind === 'heading').map(b => b.text))
    const type = catalog.logistiqueType('log-cfc-' + code + '-verification')
    for (const mode of ['falc','normal']) {
      const bank = logistiqueQuestionItems(type, [code], after.revision, 'lignes-simples', mode)
      for (const unit of updated.filter(u => u.module === code)) {
        const item = bank.find(q => q.logistiqueSource.id === unit.id)
        assert(headings.has(item.logistiqueSource.theorySection), unit.id)
        assert.equal(item.prompt, unit.wording[mode])
        assert.equal(item.answer, unit.answer)
        assert.notEqual(unit.wording.normal, unit.wording.falc)
        assert(!/(?<!\p{L})(tu|toi|tes|ton|ta)(?!\p{L})/iu.test(item.prompt))
      }
    }
  }
})

test('le cours illustré conserve les notions et les schémas des cours par diplôme et par option', () => {
  const previous = 'logistique-theorie-pratique-v152'
  let pages = 0
  for (const { id, module, diploma, kind } of catalog.logistiqueTypes) {
    if (kind !== 'theorie') continue
    const option = logistiqueHasTheoryOption(id, 'falc-stockage') ? ['falc-stockage'] : []
    for (const logistiqueTheoryView of ['complet', 'falc', ...option]) {
      const page = { ...config(diploma, module, kind), logistiqueTheoryView }
      // Conserver le contrôle des 529 pages de la dernière édition avant les guides de bureautique.
      const current = generateLogistique({ ...page, logistiqueBankRevision: 'logistique-decisions-metier-v156' }, 4).items
      const archived = generateLogistique({ ...page, logistiqueBankRevision: previous }, 4).items
      if (!logistiqueTheoryView.startsWith('falc')) {
        assert.deepEqual(current, archived, id)
        continue
      }
      pages += current.length
      if (module === '101') continue
      const lessons = current.map(item => item.logistiqueLesson)
      const source = originalCourse(archived.map(item => item.theoryBlock))
      // La deuxième explication de la v152 approfondit la notion sur quatre modules.
      const supplements = archived.map(item => item.theoryBlock)
        .filter(block => block.logistiqueGuide === 'explanation').slice(1)
      assert.deepEqual(lessons.flatMap(page => page.paragraphs),
        [...source, ...supplements].flatMap(block => block.items ?? []), id)
      for (const block of source.filter(block => block.kind === 'image')) {
        assert(lessons.some(page => page.pictures.some(photo => photo.src === block.src)), id + ' ' + block.src)
      }
      assert.equal(lessons.flatMap(page => page.terms).length, 2)
    }
  }
  assert.equal(pages, 529)
})

test('les quatre situations PQ conservent les actions, les références et les questions de chaque entretien', () => {
  const { workSituationTasks, workTaskDocuments } = load(root + '/src/logistique-pq/work-situations.ts')
  const { logistiquePqInterviewDocuments, logistiquePqInterviewSubjects } = load(root + '/src/logistique-pq/catalog.ts')
  const { generateLogistiquePq, interviewPages } = load(root + '/src/logistique-pq/generate.ts')
  const tasks = Object.values(workSituationTasks).flat()
  assert.equal(tasks.length, 13)
  assert.equal(tasks.flatMap(t => t.actions).length, 58)
  for (const task of tasks) {
    const pages = workTaskDocuments([task])
    assert.deepEqual(pages.flatMap(p => p.actions), task.actions)
    assert.equal(pages.filter(page => page.pqReview).length, 1)
    assert(pages.at(-1).pqReview.example)
    for (const [index, page] of pages.entries()) {
      assert.equal(page.actionOffset, index * 4)
      assert(page.text.includes(task.references))
      assert(page.pqSteps.length >= 3)
      for (const { text, image } of page.actions) {
        assert.match(text, /^\*\*.+?\*\* /)
        assert(image.alt && existsSync(root + '/public' + image.src), image.src)
      }
    }
  }
  assert.equal(logistiquePqInterviewDocuments.size, 4)
  const subjects = new Set()
  for (const [exerciseType, documents] of logistiquePqInterviewDocuments) {
    assert.deepEqual(documents.map(doc => doc.title), ['Déroulement de l’entretien', 'Thèmes principaux', 'Guide de l’expert'])
    assert.match(documents[2].text, /7 minutes et 30 secondes/)
    const choices = logistiquePqInterviewSubjects(exerciseType)
    const number = exerciseType.split('-')[3].toUpperCase()
    const stationTasks = workSituationTasks[number]
    assert.equal(choices[0].id, 'toutes')
    assert.deepEqual(choices.filter(subject => subject.practical).map(s => s.id), stationTasks.map(t => t.id))
    const complete = generateLogistiquePq({ exerciseType }, 42).items
    assert.deepEqual(complete.map(item => item.logistiquePqStep.taskId),
      stationTasks.flatMap(task => Array(task.actions.length * 5).fill(task.id)))
    for (const subject of choices) {
      subjects.add(subject.id)
      const config = { exerciseType, count: subject.questions.length, logistiquePqInterviewSubject: subject.id }
      const { items } = generateLogistiquePq(config, 42)
      assert.equal(items.length, subject.questions.length)
      assert.equal(new Set(items.map(x => x.prompt)).size, items.length)
      assert(items.every(item => item.answer && item.prompt.includes('?') && !/(tu|toi)/i.test(item.prompt)))
      const pages = interviewPages(items)
      assert.deepEqual(pages.flatMap(page => page.items), items)
      for (const page of pages) {
        assert.equal(page.items[0], items[page.offset])
        assert.equal(new Set(page.items.map(item => item.logistiquePqStep.taskId)).size, 1)
        assert([5, 10].includes(page.items.length))
        for (let index = 0; index < page.items.length; index += 5) {
          const step = page.items[index].logistiquePqStep
          assert(step.title && step.example)
          assert(page.items.slice(index, index + 5).every(item => item.logistiquePqStep === step))
          if (index) assert.equal(step.number, page.items[0].logistiquePqStep.number + 1)
          if (!subject.practical && subject.id !== 'toutes') continue
          const task = stationTasks.find(task => task.id === step.taskId)
          assert.equal(step.total, task.actions.length)
          assert.equal(step.task, task.title)
          const action = task.actions[step.number - 1]
          assert(action.text.startsWith('**' + step.title + '.**'))
          assert.deepEqual(step.image, action.image)
        }
      }
      const short = generateLogistiquePq({ ...config, count: 7 }, 42).items
      assert.equal(short.length, 7)
      assert(short.slice(0, 5).every(item => item.logistiquePqStep === short[0].logistiquePqStep))
      assert.deepEqual(short, items.filter(item => short.some(chosen => chosen.prompt === item.prompt)))
    }
  }
  assert.equal(subjects.size, 20)
  const previous = generateLogistiquePq({ exerciseType: 'logistique-pq-entretien-identification-dechargement' }, 42)
  assert.equal(previous.items.length, 50)
  assert.equal(interviewPages(previous.items).length, 5)
})

test('les 148 vérifications des modules 100 et 101 gardent leurs formats, leurs points et leur lien au cours', () => {
  checkReviewedQuestions('logistique-falc-illustre-v153', 'logistique-verifications-bases-v154', [['100', 52], ['101', 96]])
})

test('les 220 vérifications des modules 102 à 104 et du tri des colis restent utilisables en AFP et CFC', () => {
  checkReviewedQuestions('logistique-verifications-bases-v154', 'logistique-verifications-flux-v155',
    [['102', 76], ['103', 62], ['104', 78], ['616', 4]])
})

function checkReviewedQuestions(previous, next, counts) {
  const before = logistiquePublications.find(p => p.revision === previous)
  const after = logistiquePublications.find(p => p.revision === next)
  assert.deepEqual(after.units.map(u => u.id), before.units.map(u => u.id))
  const revised = after.units.filter((u, i) => u !== before.units[i])
  assert.equal(revised.length, counts.reduce((sum, [, count]) => sum + count, 0))
  for (const mode of ['normal', 'falc']) {
    assert.equal(new Set(revised.map(u => u.wording[mode])).size, revised.length)
  }
  for (const [code, count] of counts) {
    const headings = new Set(after.units.find(u => u.kind === 'theorie' && u.module === code).blocks
      .filter(b => b.kind === 'heading').map(b => b.text))
    const units = revised.filter(u => u.module === code)
    assert.equal(units.length, count)
    for (const unit of units) {
      const old = before.units.find(u => u.id === unit.id)
      assert.equal(unit.kind, 'verification')
      assert(headings.has(unit.theorySection), unit.id)
      const fixedAnswer = old.assessment || old.gaps || old.table || old.pairs || old.choice || old.options || old.numberedAnswers
      assert.deepEqual(unit, { ...old, revision: after.revision, wording: unit.wording, prompt: unit.wording.normal,
        theorySection: unit.theorySection, answer: fixedAnswer ? old.answer : unit.answer,
        ...(unit.photoTask?.markers && { photoTask: { ...old.photoTask, markers: unit.photoTask.markers } }) })
      assert.notEqual(unit.wording.normal, unit.wording.falc)
      for (const wording of Object.values(unit.wording)) {
        assert.equal(wording.split('___').length - 1, unit.gaps?.answers.length ?? 0, unit.id)
        assert(!/(?<!\p{L})(tu|toi|tes|ton|ta)(?!\p{L})/iu.test(wording), unit.id)
      }
    }
    for (const diploma of ['afp', 'cfc']) {
      const type = catalog.logistiqueType('log-' + diploma + '-' + code + '-verification')
      for (const mode of ['normal', 'falc']) {
        const bank = logistiqueQuestionItems(type, [code], after.revision, 'tous', mode)
        const expected = before.units.filter(u => u.kind === 'verification' && u.module === code && u.approvedFor.includes(diploma.toUpperCase()))
        assert.equal(bank.length, expected.length, type.id)
        for (const unit of units) {
          const item = bank.find(q => q.logistiqueSource.id === unit.id)
          assert.equal(item?.prompt, unit.wording[mode], unit.id)
          assert.equal(item.logistiqueSource.theorySection, unit.theorySection)
          if (unit.assessment) assert.equal(item.points, unit.assessment.points)
        }
      }
    }
  }
}

test('les numéros du schéma suivent la question jusque dans le corrigé, l’éditeur et les fiches enregistrées', () => {
  const { createElement } = require('react')
  const { renderToStaticMarkup } = require('react-dom/server')
  const { StackedPrompt } = load(root + '/src/components/item-view/problems.tsx')
  const { LogistiqueResponseEditor } = load(root + '/src/components/generator/LogistiqueResponseEditor.tsx')
  const { validLogistiqueResponseLines } = load(root + '/src/logistique/responses.ts')
  const revision = 'logistique-verifications-flux-v155'
  const expected = { 104: [[1, 2, 5, 6], [3, 4, 5, 6]], 616: [[2, 4, 6, 8], [1, 3, 5, 7], [2, 3, 6, 7], [1, 4, 5, 8]] }
  for (const [code, sequences] of Object.entries(expected)) {
    const page = config('AFP', code, 'verification')
    const type = catalog.logistiqueType(page.exerciseType)
    const items = logistiqueQuestionItems(type, [code], revision, 'tous').filter(item => item.logistiqueResponseLines?.markers)
    assert.deepEqual(items.map(item => item.logistiqueResponseLines.markers), sequences)
    for (const item of items) {
      const response = item.logistiqueResponseLines
      const { markers, answers } = response
      assert.equal(item.answer, answers.map((text, i) => markers[i] + '. ' + text + '.').join(' '))
      for (const mode of ['student', 'answers']) {
        const html = renderToStaticMarkup(createElement(StackedPrompt, { item, mode }))
        assert.deepEqual([...html.matchAll(/<li value="(\d+)"/g)].map(m => Number(m[1])), markers)
      }
      const editor = renderToStaticMarkup(createElement(LogistiqueResponseEditor, { response, onChange() {} }))
      assert.deepEqual([...editor.matchAll(/Réponse (\d+)/g)].map(m => Number(m[1])), markers)
      const [frozen] = freezeLogistiquePages([{ ...page, logistiqueBankRevision: revision, libreItems: [item] }])
      assert(validLogistiquePages([frozen]))
      assert.deepEqual(buildPage(frozen, 91).items[0].logistiqueResponseLines, response)
      for (const invalid of [[1, 2], [1, 2, 2, 3], [0, 1, 2, 3], [1, 2, 3, 4.5]]) {
        assert(!validLogistiqueResponseLines({ ...response, markers: invalid }))
      }
    }
    const previous = logistiqueQuestionItems(type, [code], 'logistique-verifications-bases-v154', 'tous')
    assert(!previous.some(item => item.logistiqueResponseLines?.markers))
  }
})

test('le guide de bureautique ne modifie que les cinq théories FALC et respecte les fiches archivées', () => {
  const prior = logistiquePublications.find(p => p.revision === 'logistique-decisions-metier-v156')
  const next = logistiquePublications.find(p => p.revision === 'logistique-bureautique-falc-v157')
  const sizes = {804:24, 805:20, 806:18, 807:16, 808:10}
  assert.equal(prior.units.length, next.units.length)
  assert.deepEqual(next.units.filter((u, i) => u !== prior.units[i]).map(u => u.module).sort(), Object.keys(sizes))
  const { createElement } = require('react')
  const { renderToStaticMarkup } = require('react-dom/server')
  const { LogistiqueLessonView } = load(root + '/src/components/item-view/logistique-lesson.tsx')
  for (const [module, size] of Object.entries(sizes)) {
    const course = next.units.find(u => u.module === module && u.kind === 'theorie')
    for (const diploma of course.approvedFor) {
      const cfg = config(diploma, module, 'theorie')
      const items = (p, view) => generateLogistique({ ...cfg, logistiqueBankRevision: p.revision, logistiqueTheoryView: view }, 24).items
      assert.deepEqual(items(next, 'complet'), items(prior, 'complet'))
      assert(items(prior, 'falc').every(i => !i.logistiqueLesson.guide))
      const guides = items(next, 'falc')
      assert.equal(guides.length, size)
      assert.equal(new Set(guides.map(i => i.logistiqueLesson.subtitle)).size, size)
      for (const [idx, { logistiqueLesson: page, layout, answer }] of guides.entries()) {
        assert.equal(layout, 'theory')
        assert.equal(answer, '')
        assert.equal(page.guide.index, idx + 1)
        assert.equal(page.guide.count, size)
        assert.equal(page.guide.actions.length, 3)
        assert(page.guide.actions.every(([label, text]) => label && text.length > 10))
        const markup = renderToStaticMarkup(createElement(LogistiqueLessonView, { page }))
        assert.doesNotMatch(markup, /undefined|\[object Object\]|<input|<button/)
        assert.deepEqual([...markup.matchAll(/class="og-marker"[^>]*>(\d)/g)].map(m => m[1]), ['1','2','3','1','2','3'])
        if (module === '806' && idx === 2) {
          assert.match(markup, /=C2-B2/)
          assert.match(markup, /data-selected="true">−2/)
        }
      }
    }
  }
})
