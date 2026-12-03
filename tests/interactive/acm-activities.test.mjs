import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { access, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { after, before, test } from 'node:test'
import { createServer } from 'vite'

const expandedThemes = [
  'acm-quilling',
  'acm-paper-layering',
  'acm-cartes-pop-up',
  'acm-pate-a-sel',
  'acm-creations-saisonnieres',
  'acm-perspective-espace',
  'acm-ombrage-volume-lumiere',
  'acm-peinture',
  'acm-paysage-papier-dechire',
]

let server
let catalog
let defaultPage
let buildWorksheets

before(async () => {
  server = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' })
  const [acm, math, generate] = await Promise.all([
    server.ssrLoadModule('/src/acm/catalog.ts'),
    server.ssrLoadModule('/src/math/catalog.ts'),
    server.ssrLoadModule('/src/math/generate.ts'),
  ])
  catalog = acm
  defaultPage = math.defaultPage
  buildWorksheets = generate.buildWorksheets
})

after(() => server?.close())

test('ACM exposes at least twenty distinct activities in each expanded theme', () => {
  const { ACM_TOPICS, ACM_EXERCISE_TYPES } = catalog
  assert.equal(new Set(ACM_EXERCISE_TYPES.map(({ id }) => id)).size, ACM_EXERCISE_TYPES.length)
  for (const topic of expandedThemes) {
    assert.ok(ACM_TOPICS.some(({ id }) => id === topic))
    const titles = ACM_EXERCISE_TYPES.filter((type) => type.topic === topic).map(({ label }) => label)
    assert.ok(new Set(titles).size >= 20, topic)
  }
})

for (const theme of [
  'acm-illusions-optiques',
  'acm-arts-anciens',
  'acm-arts-contemporains',
  'acm-carton-recuperation',
  'acm-animation-sur-papier',
  'acm-tissage-et-tressage',
  'acm-bande-dessinee-sans-paroles',
  'acm-marionnettes-articulees',
  'acm-sculpture-en-papier-mache',
  'acm-livres-d-artiste',
]) {
  test(`${theme} offers twenty activities per level with a distinct image per step`, async () => {
    const activities = catalog.ACM_EXERCISE_TYPES
      .filter(({ topic }) => topic === theme)
      .map(({ id }) => catalog.getAcmActivity(id))
    assert.equal(activities.length, 40)
    for (const level of ['simple', 'avance']) {
      const titles = activities.filter((activity) => activity.level === level).map(({ title }) => title)
      assert.equal(titles.length, 20, level)
      assert.equal(new Set(titles).size, titles.length, level)
    }

    const images = activities.flatMap(({ stepImages }) => stepImages)
    assert.ok(images.every((image) => 'src' in image))
    assert.equal(new Set(images.map(({ src }) => src)).size, images.length)
    const sourcesByHash = new Map()
    for (const { src } of images) {
      const contents = await readFile(join('public', src))
      const hash = createHash('sha256').update(contents).digest('hex')
      assert.ok(!sourcesByHash.has(hash), `${src} duplicates ${sourcesByHash.get(hash)}`)
      sourcesByHash.set(hash, src)
    }
  })
}

test('Symmetry worksheets pair each activity with its own printable student model', async () => {
  const activities = catalog.ACM_EXERCISE_TYPES
    .filter(({ topic }) => topic === 'acm-symetrie-a-completer')
    .map(({ id }) => catalog.getAcmActivity(id))
  assert.equal(activities.length, 40)
  assert.equal(activities.filter(({ level }) => level === 'simple').length, 20)
  assert.equal(activities.filter(({ level }) => level === 'avance').length, 20)
  assert.equal(new Set(activities.map(({ title }) => title)).size, 40)
  assert.equal(new Set(activities.map(({ studentModelPdf }) => studentModelPdf)).size, 40)

  const stepSources = activities.flatMap(({ stepImages }) => stepImages.map(({ src }) => src))
  assert.ok(stepSources.every((src) => typeof src === 'string'))
  assert.equal(new Set(stepSources).size, stepSources.length)
  for (const { studentModelPdf, stepImages } of activities) {
    assert.match(studentModelPdf, /^\/lib\/images\/acm\/symetrie-[\w-]+\/modele-eleve\.pdf$/)
    const modelFolder = studentModelPdf.slice(0, studentModelPdf.lastIndexOf('/') + 1)
    assert.ok(stepImages.every(({ src }) => src.startsWith(modelFolder)))
    const pdf = await readFile(join('public', studentModelPdf))
    assert.equal(pdf.subarray(0, 5).toString(), '%PDF-')
  }
})

test('ACM keeps each photo or brief paired with its numbered step across worksheet pages', async () => {
  for (const { id, topic } of catalog.ACM_EXERCISE_TYPES) {
    const activity = catalog.getAcmActivity(id)
    assert.equal(activity.stepImages.length, activity.steps.length, id)
    for (const [worksheetPaper, fontScale, continuationSteps] of [[undefined, 1, 4], ['a5', 1, 2], [undefined, 1.5, 2]]) {
      const pages = buildWorksheets([{ ...defaultPage('acm'), topic, exerciseType: id, worksheetPaper }], 42, 1, { fontScale })
      const items = pages.flatMap(({ items }) => items)
      assert.equal(items.length, pages.length, id)
      assert.ok(items.every((item) => item.layout === 'acm'), id)
      assert.deepEqual(items.flatMap(({ acm }) => acm.steps), activity.steps, id)
      assert.deepEqual(items.flatMap(({ acm }) => acm.stepImages), activity.stepImages, id)

      items.forEach((item, index) => {
        const offset = index === 0 ? 0 : 2 + (index - 1) * continuationSteps
        const stepsPerPage = index === 0 ? 2 : continuationSteps
        assert.equal(item.acmStepOffset ?? 0, offset, id)
        assert.equal(item.acm.steps.length, Math.min(stepsPerPage, activity.steps.length - offset), id)
      })
    }
    for (const [index, visual] of activity.stepImages.entries()) {
      if ('src' in visual) {
        assert.match(visual.src, /^\/lib\/images\/acm\/.*\.webp$/)
        assert.ok(visual.alt.trim(), id)
        await access(join('public', decodeURI(visual.src)))
        if (visual.nextFold) {
          const { from, to, ratio } = visual.nextFold
          assert.ok(index + 1 < activity.steps.length, id)
          assert.ok(Number.isFinite(ratio) && ratio > 0, id)
          assert.notDeepEqual(from, to, id)
          assert.ok([...from, ...to].every(value => value > 0 && value < 100), id)
        }
      } else {
        assert.ok(visual.brief.trim(), id)
      }
    }
  }
})
