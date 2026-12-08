import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import test from 'node:test'

const { load, root } = createRequire(import.meta.url)('../../scripts/gattegno-loader.cjs')
const { tcfBank, tcfExerciseById } = load(root + '/src/tcf/loader.ts')
const { tcfBankQuestionKey } = load(root + '/src/tcf/ce-questions.ts')
const { tcfCeTagsOf } = load(root + '/src/tcf/content-tags.ts')
const { isAssociationAnnonce } = load(root + '/src/tcf/association-documents.ts')
const { buildWorksheets } = load(root + '/src/math/generate.ts')
const { interactionTurns, interactionCorrectionPages } = load(root + '/src/tcf/interaction-lines.ts')
const oralVariants = load(root + '/src/tcf/content/po-csc-variants.json')

const csc = 'tcf-csc'
const base = tcfBank('A0-A1', 'CE')
const expanded = tcfBank('A0-A1', 'CE', undefined, csc)
const ceSlots = { instructions: 1, temps: 2, espace: 3, informations: 4 }
const pageFor = (exercise, extra = {}) => ({
  domain: csc, topic: 'tcf-ce', exerciseType: `tcf-ce-ex-${ceSlots[tcfCeTagsOf(exercise)[0]] ?? 4}`,
  difficulty: 'facile', count: 1, columns: 1,
  tcfBankId: exercise.id, tcfAudioPickMode: 'libre', ...extra,
})
const questionsOf = (pages) => pages.flatMap(({ items }) => items.filter(({ tcf }) => tcf?.kind === 'qcm' || tcf?.kind === 'lignes'))

test('CSC reading adds distinct questions and assessment metadata to every ordinary source', () => {
  assert.equal(expanded.length, base.length)
  for (const [index, exercise] of expanded.entries()) {
    const original = base[index]
    assert.equal(exercise.id, original.id)
    assert.equal(tcfExerciseById(exercise.id, 'tpf'), original)
    assert.deepEqual(exercise.support, original.support)
    assert.deepEqual(exercise.questions.slice(0, original.questions.length), original.questions)
    if (exercise.type_exercice === 'annonce' && isAssociationAnnonce(exercise)) continue
    assert.ok(tcfCeTagsOf(exercise).length, exercise.id)
    assert.ok(exercise.questions.length > original.questions.length, exercise.id)
    assert.equal(new Set(exercise.questions.map(tcfBankQuestionKey)).size, exercise.questions.length, exercise.id)
    for (const question of exercise.questions.slice(original.questions.length)) {
      assert.ok(question.lecture.competence, exercise.id)
      assert.ok(question.lecture.illustration === null || question.lecture.illustration.trim(), exercise.id)
      if (question.type_reponse === 'qcm_texte') {
        const correct = question.choix.filter(({ correct }) => correct)
        assert.equal(correct.length, 1, exercise.id)
        assert.equal(question.formes.lignes.reponse_modele, correct[0].texte, exercise.id)
      } else {
        assert.ok(question.reponse_modele, exercise.id)
      }
    }
    assert.equal(questionsOf(buildWorksheets([pageFor(exercise)], 42)).length, 6, exercise.id)
  }
})

test('CSC extended selection keeps questions in bank order across reading format and page breaks', () => {
  const exercise = expanded.find((ex) => ex.id === 'delf-a1s-ce-028')
  const config = pageFor(exercise, { tcfQuestionCount: exercise.questions.length })
  for (const format of ['texte', 'falc', 'image']) {
    const pages = buildWorksheets([{ ...config, tcfCeFormat: format }], 42)
    assert.ok(pages.length > 2)
    assert.deepEqual(questionsOf(pages).map(({ tcf }) => tcf.enonce), exercise.questions.map(({ enonce }) => enonce))
  }
})

test('CSC oral corrections keep chronological numbering and show the new variants under their original turn', () => {
  const scenes = tcfBank('A0-A1', 'PO', 'image_interaction')
  assert.ok(scenes.length > 0)
  for (const exercise of scenes) {
    const plain = interactionTurns(exercise)
    const detailed = interactionTurns(exercise, true)
    assert.equal(plain.length, detailed.length)
    const variants = Object.entries(oralVariants[exercise.id])
    assert.ok(variants.length > 0, exercise.id)
    for (const [original, variant] of variants) {
      const index = exercise.support.repliques.findIndex(({ texte }) => texte === original)
      assert.ok(index >= 0, exercise.id)
      assert.ok(detailed[index].alternatives.some((lines) => lines.join(' ') === variant), exercise.id)
      assert.equal(plain[index].alternatives, undefined)
    }
    for (const speaker of ['examinateur', 'eleve']) {
      const pages = interactionCorrectionPages(exercise, speaker, true)
      assert.deepEqual(pages.flat().map(({ number }) => number), plain.filter((turn) => turn.speaker === speaker).map(({ number }) => number))
    }
    assert.ok(detailed.some((turn) => turn.alternatives?.length), exercise.id)
  }
})
