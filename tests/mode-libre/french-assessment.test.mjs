import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createServer } from 'vite'

test('les copies TPF et TCF conservent le tirage et recalculent les points par compétence', async () => {
  const server = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' })
  try {
    const [{ buildTpfFamilyTestPages, resolveTcfExercise, withEditableTcfPoints }, { buildWorksheets },
      { createRng }, assessments, { moveAssessmentPages }, { parseFicheRecipe }] = await Promise.all([
      server.ssrLoadModule('/src/tcf/generate.ts'), server.ssrLoadModule('/src/math/generate.ts'),
      server.ssrLoadModule('/src/math/rng.ts'), server.ssrLoadModule('/src/tcf/assessment.ts'),
      server.ssrLoadModule('/src/tpm/assessment.ts'), server.ssrLoadModule('/src/fiches/recipe.ts'),
    ])
    const seed = 42
    const render = (pages) => buildWorksheets(pages, seed)
    const information = (sheets) => sheets[0].items.find(({ tcf }) => tcf?.kind === 'informations').tcf
    const exercises = (sheets, index) => sheets.filter((sheet) => sheet.configIndex === index)
      .flatMap((sheet) => sheet.blocks.map(({ exerciseType, instruction, items }) => ({ exerciseType, instruction, items })))

    for (const domain of ['tpf', 'tcf-csc', 'tcf-cfr', 'tcf-b1']) {
      const standard = buildTpfFamilyTestPages(domain, seed)
      assert.equal(assessments.frenchAssessmentFormat(standard, true).custom, false)
      assert.equal(assessments.frenchAssessmentFormat([standard[1]], true), null)
      const before = render(standard)
      const copy = assessments.markFrenchAssessmentCopy(standard)
      const cloned = render(copy)
      assert.equal(standard[0].customFrenchAssessment, undefined)
      assert.deepEqual(cloned.slice(1), before.slice(1))
      assert.deepEqual(information(cloned).pointsByCompetence, information(before).pointsByCompetence)
      assert.equal(information(cloned).customParts.reduce((sum, part) => sum + part.count, 0), standard.length - 1)
      const moved = moveAssessmentPages(copy, seed, 1, 2)
      const reordered = render(moved)
      assert.deepEqual(exercises(reordered, 2), exercises(before, 1))
      assert.deepEqual(exercises(reordered, 1), exercises(before, 2))
      assert.deepEqual(information(reordered).pointsByCompetence, information(before).pointsByCompetence)

      const index = moved.findIndex((page) => page.topic === 'tcf-pe')
      assert(index > 0)
      const page = moved[index]
      const score = page.pointsPerQuestion
      const exercise = resolveTcfExercise(page, createRng(seed + index * 7919 + (page.contentSeed ?? 0)))
      const adjusted = moved.map((value, position) => position === index ? {
        ...value, tcfExercise: { ...exercise, points: score + 2 }, pointsPerQuestion: score + 2,
      } : value)
      const raw = { version: 1, pages: adjusted, seed, evalMode: true, institutional: {},
        pointsPerQuestion: 1, libreMode: true, libreSnapshot: adjusted }
      const reopened = parseFicheRecipe(JSON.parse(JSON.stringify(raw)))
      assert.equal(assessments.frenchAssessmentFormat(reopened.pages, true).custom, true)
      assert.equal(information(render(reopened.pages)).pointsByCompetence.PE, information(before).pointsByCompetence.PE + 2)
      assert.equal(parseFicheRecipe({ ...raw, pages: [adjusted[1], adjusted[0]] }), null)
    }

    const audioQuestion = (id, audio, points) => ({
      libreId: id, audio, points, type_reponse: 'lignes', enonce: id, reponse_attendue: id,
    })
    const source = {
      id: 'audio-test', niveau: 'A0-A1', competence: 'CO', type_exercice: 'trois_moyens',
      support: { audios: ['a.mp3', 'b.mp3', 'c.mp3'] },
      questions: [audioQuestion('a', 1), audioQuestion('b', 1), audioQuestion('c', 2, 2), audioQuestion('d', 2, 1), audioQuestion('e', 3)],
    }
    const editable = withEditableTcfPoints(source, 1)
    assert.deepEqual(editable.questions.map(({ points }) => points), [1, 0, 2, 1, 1])
    const questions = assessments.moveTcfQuestion(editable.questions, 1, -1)
    assert.deepEqual(questions.map(({ libreId }) => libreId), ['b', 'a', 'c', 'd', 'e'])
    assert.deepEqual(assessments.keepTcfQuestionSettings(editable, { ...editable, questions }, {
      tcfFormModes: [undefined, 'qcm_texte', 'lignes'], tcfQuestionPageBreakBefore: [3],
    }), { tcfFormModes: [undefined, 'lignes', 'qcm_texte', undefined, undefined, undefined], tcfQuestionPageBreakBefore: [3] })
    const six = { ...source, type_exercice: 'six_courts', questions: [audioQuestion('a', 1, 2), audioQuestion('c', 2, 3), audioQuestion('e', 3, 1)] }
    const switched = assessments.moveSixCourtsAudio(six, 0, 1)
    assert.deepEqual(switched.questions.map((q) => [q.libreId, q.points, switched.support.audios[q.audio - 1]]),
      [['c', 3, 'b.mp3'], ['a', 2, 'a.mp3'], ['e', 1, 'c.mp3']])
  } finally {
    await server.close()
  }
})
