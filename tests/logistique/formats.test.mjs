import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const { root, load } = require('../../scripts/gattegno-loader.cjs')
const read = name => load(root + '/src/logistique/' + name + '.ts')
const { currentLogistiquePublication: publication, logistiquePublication } = read('approved-banks')
const { practiceRevision } = read('practice')
const { generateLogistique, logistiqueQuestionItems } = read('generate')
const { logistiqueType } = read('catalog')
const { formatCandidates } = read('question-formats')
const { allocateLogistiqueThemes, assignLogistiqueReplacement, availableLogistiqueQuestions, reviewableLogistiqueAnswer } = read('libre')
const { validLogistiquePages } = read('recipe')
const { itemSignature } = read('distinct')

test('les nouveaux cas et les définitions se rattachent au cours et gardent les corrections dans chaque format', () => {
  const bank = logistiquePublication(practiceRevision)
  const before = logistiquePublication('logistique-verifications-flux-v155')
  assert.deepEqual(bank.units.slice(0, before.units.length), before.units)
  const additions = bank.units.slice(before.units.length)
  const verifications = additions.filter(unit => unit.kind === 'verification')
  const cases = verifications.filter(unit => unit.variants.explanation)
  assert.equal(cases.length, 80)
  assert.equal(cases.filter(unit => unit.approvedFor.includes('AFP')).length, 63)
  assert.equal(additions.filter(unit => unit.kind === 'situation').length, 11)
  assert(verifications.length > 900)
  assert.equal(new Set(verifications.map(unit => unit.answer.toLowerCase())).size, verifications.length)
  assert.equal(new Set(additions.map(unit => unit.prompt)).size, additions.length)
  const key = text => text.toLowerCase().replace(/[’']/g, '’').replace(/\s+/g, ' ').trim().replace(/[.!?]+$/, '')
  const previousAnswers = new Set(before.units.filter(unit => unit.kind === 'verification').map(unit => key(unit.answer)))
  assert(verifications.every(unit => !previousAnswers.has(key(unit.answer))))
  const courses = new Map(before.units.filter(unit => unit.kind === 'theorie').map(unit => [unit.module, unit]))
  for (const unit of additions) {
    const course = courses.get(unit.module)
    assert.deepEqual(unit.approvedFor, course.approvedFor)
    assert(course.blocks.some(block => block.kind === 'heading' && block.text === unit.theorySection), unit.id)
    if (unit.kind === 'verification') {
      assert.equal(new Set(unit.options.map(option => option.toLowerCase())).size, 3)
      assert.equal(unit.options.filter(option => option === unit.answer).length, 1)
    } else {
      const type = logistiqueType('log-cfc-' + unit.module + '-situation')
      assert(logistiqueQuestionItems(type, [unit.module], bank.revision, 'tous')
        .some(item => item.logistiqueSource.id === unit.id))
    }
  }
  for (const { module, approvedFor } of cases) for (const diploma of approvedFor) {
    const type = logistiqueType('log-' + diploma.toLowerCase() + '-' + module + '-verification')
    const page = { topic: type.topic, domain: type.domain, exerciseType: type.id, count: 1, columns: 1, difficulty: 'moyen' }
    for (const format of ['lignes-simples', 'lignes-numerotees', 'qcm', 'qcm-photos']) {
      const items = logistiqueQuestionItems(type, [module], bank.revision, format)
        .filter(item => item.logistiqueSource.revision === bank.revision)
      if (format !== 'qcm-photos') assert(items.length, type.id)
      assert(validLogistiquePages([{ ...page, logistiquePresentation: format, libreItems: items }]), type.id)
      for (const item of items) {
        assert(reviewableLogistiqueAnswer(item), item.logistiqueSource.id)
        assert(!item.prompt.includes('undefined'), item.logistiqueSource.id)
        if (format === 'qcm-photos') {
          const photos = item.logistiqueVisualExercise.photos
          assert(photos.every(photo => existsSync(root + '/public' + photo.src)))
          assert.equal(item.answer, 'Photo ' + 'ABC'[photos.findIndex(photo => photo.target === 'correcte')])
        }
      }
    }
  }
})

test('passer du cas au QCM, à la justification et aux images conserve le barème et respecte le verrou', () => {
  const type = logistiqueType('log-afp-409-verification')
  const question = logistiqueQuestionItems(type, ['409'], practiceRevision, 'lignes-simples')
    .find(item => item.logistiqueSource.id === 'log-409-decision-v156')
  let row = { ...question, libreId: 'place-2', points: 3 }
  for (const format of ['qcm', 'lignes-numerotees', 'qcm-photos', 'lignes-simples']) {
    const [next] = formatCandidates(row, [row], 'AFP', format, practiceRevision)
    row = assignLogistiqueReplacement(row, next, false)
    assert.equal(row.logistiqueSource.id, question.logistiqueSource.id)
    assert.equal(row.libreId, 'place-2')
    assert.equal(row.points, 3)
    assert(reviewableLogistiqueAnswer(row))
    if (format === 'lignes-numerotees') assert.deepEqual(row.logistiqueResponseLines.answers, [question.answer, question.logistiqueAssessment.criteria])
    if (format === 'qcm') assert(row.options.includes(question.answer))
    if (format === 'qcm-photos') assert.equal(row.logistiqueVisualExercise.presentation, format)
  }
  assert.deepEqual(formatCandidates({ ...row, libreLocked: true }, [row], 'AFP', 'qcm'), [])
  assert.deepEqual(availableLogistiqueQuestions([row], [{ prompt: 'Autre question', answer: '  TRANSPALETTE. ' }]), [])
})

test('les quotas de thèmes répartissent les places disponibles et le tirage écarte les corrigés répétés', () => {
  const capacities = new Map([['301', 1], ['302', 8], ['409', 12]])
  const groups = [{ codes: ['301', '302'], count: 4 }, { codes: ['409'], count: 2 }]
  const selection = allocateLogistiqueThemes(groups, capacities)
  assert.deepEqual(selection, { modules: ['301', '302', '409'], quantities: { 301: 1, 302: 3, 409: 2 } })
  assert.equal(allocateLogistiqueThemes([{ codes: ['301'], count: 2 }], capacities), undefined)
  for (const diploma of ['afp', 'cfc']) {
    const type = logistiqueType('log-' + diploma + '-301-verification')
    const page = { domain: 'logistique-eva', topic: type.topic, exerciseType: type.id, logistiqueSelection: selection,
      logistiquePresentation: 'tous', count: 6, columns: 1, logistiqueBankRevision: publication.revision }
    for (let seed = 1; seed <= 12; seed++) {
      const { items } = generateLogistique(page, seed)
      assert.deepEqual(items.map(item => item.logistiqueSource.module), ['301', '302', '302', '302', '409', '409'])
      const answers = items.map(item => itemSignature(item)[1]).filter(Boolean)
      assert.equal(answers.length, new Set(answers).size)
    }
  }
})
