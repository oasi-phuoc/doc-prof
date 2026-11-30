import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createServer } from 'vite'

test('les copies TPM et TCM gardent les tirages, les exercices groupés et le barème à la relecture', async () => {
  const server = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' })
  try {
    const [tpm, cfr, csc, assessment, { buildPage, buildWorksheets }, catalog, { pageBlocks, setPageBlock }, { parseFicheRecipe }, totals] = await Promise.all([
      server.ssrLoadModule('/src/tpm/test.ts'), server.ssrLoadModule('/src/tcm-cfr/test.ts'),
      server.ssrLoadModule('/src/tcm-csc/pages.ts'), server.ssrLoadModule('/src/tpm/assessment.ts'),
      server.ssrLoadModule('/src/math/generate.ts'), server.ssrLoadModule('/src/math/catalog.ts'),
      server.ssrLoadModule('/src/math/page-model.ts'),
      server.ssrLoadModule('/src/fiches/recipe.ts'), server.ssrLoadModule('/src/components/generator/generator-derived.ts'),
    ])
    const seed = 42
    for (const exerciseType of ['tpm-operations', 'tpm-quatre-ops']) {
      const { topic, maxCount } = catalog.exerciseTypeById[exerciseType]
      const generated = buildPage({ ...catalog.defaultPage('tpm'), topic, exerciseType, count: 30 }, seed)
      assert.equal(maxCount, 6)
      assert.equal(generated.items.length, maxCount)
    }
    const render = (pages) => buildWorksheets(pages, seed)
    const content = (sheets, index) => sheets.filter((sheet) => sheet.configIndex === index)
      .flatMap((sheet) => sheet.blocks.map(({ exerciseType, instruction, items }) => ({ exerciseType, instruction, items })))
    for (const create of [tpm.buildTpmTestPages, cfr.buildTcmCfrTestPages, csc.buildTcmCscTestPages]) {
      const standard = create()
      const original = render(standard)
      assert.equal(assessment.mathAssessmentFormat(standard, true).custom, false)
      assert.equal(assessment.mathAssessmentFormat([standard[1]], true), null)
      const copy = assessment.markMathAssessmentCopy(standard)
      assert.equal(standard[0].customMathAssessment, undefined)
      assert.equal(assessment.mathAssessmentFormat(copy, true).custom, true)
      const copied = render(copy)
      assert.deepEqual(copied.slice(1), original.slice(1))
      const moved = assessment.moveMathAssessmentPage(copy, seed, 1, 2)
      assert.deepEqual(content(render(moved), 2), content(original, 1))
      assert.deepEqual(content(render(moved), 1), content(original, 2))
      assert.equal(totals.sheetTotalPoints(render(moved), 1), totals.sheetTotalPoints(original, 1))

      const multi = moved.findIndex((page, index) => index > 0 && assessment.mathAssessmentBlockGroups(page).length > 1)
      const groups = assessment.mathAssessmentBlockGroups(moved[multi])
      const reordered = assessment.moveMathAssessmentBlock(moved, seed, multi, groups[0][0], 1)
      const reorderedBlocks = pageBlocks(reordered.pages[multi])
      assert.deepEqual(reorderedBlocks.slice(0, groups[1].length).map(({ exerciseType }) => exerciseType),
        groups[1].map((index) => pageBlocks(moved[multi])[index].exerciseType))
      assert.equal(reordered.blockIndex, groups[1].length)
      assert.equal(totals.sheetTotalPoints(render(reordered.pages), 1), totals.sheetTotalPoints(original, 1))

      const selectedType = ({ tpm: 'tpm-equations', 'tcm-csc': 'tcm-csc-ex14', 'tcm-cfr': 'tcm-cfr-ex04' })[standard[0].domain]
      const eligible = reordered.pages.findIndex((page) => pageBlocks(page).some(({ exerciseType }) => exerciseType === selectedType))
      assert(eligible > 0)
      const selectedBlock = pageBlocks(reordered.pages[eligible]).findIndex(({ exerciseType }) => exerciseType === selectedType)
      const adjusted = reordered.pages.map((page, index) => index === eligible ? setPageBlock(page, selectedBlock, { pointsPerQuestion: 0 }) : page)
      const newSheets = render(adjusted)
      const total = totals.sheetTotalPoints(newSheets, 1)
      assert(total < totals.sheetTotalPoints(original, 1))
      assert(newSheets[0].items.some(({ theoryBlock }) => theoryBlock?.text === 'Évaluation personnalisée'))
      assert(newSheets[0].items.some(({ theoryBlock }) => theoryBlock?.text === `Le score maximum est de ${String(total).replace('.', ',')} points.`))
      const raw = { version: 1, pages: adjusted, seed, evalMode: true, institutional: {},
        pointsPerQuestion: 1, libreMode: true, libreSnapshot: adjusted }
      const reopened = parseFicheRecipe(JSON.parse(JSON.stringify(raw)))
      assert.equal(reopened.pages[0].customMathAssessment, true)
      assert.equal(totals.sheetTotalPoints(render(reopened.pages), 1), total)
      assert.equal(parseFicheRecipe({ ...raw, pages: [adjusted[1], adjusted[0]] }), null)
    }
  } finally {
    await server.close()
  }
})
