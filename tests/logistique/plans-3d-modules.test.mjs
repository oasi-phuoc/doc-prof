import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import test from 'node:test'

const require = createRequire(import.meta.url)
const { load, root } = require('../../scripts/gattegno-loader.cjs')
const { logistiqueTopics, logistiqueSubthemes, logistiqueType, logistiqueTypeForSubtheme, logistiqueModulesForKind } =
  load(root + '/src/logistique/catalog.ts')
const { generateLogistique, logistiqueModuleCapacities, logistiqueQuestionItems } = load(root + '/src/logistique/generate.ts')
const { freezeLogistiquePages, validLogistiquePages } = load(root + '/src/logistique/recipe.ts')
const { logistiquePublication } = load(root + '/src/logistique/approved-banks.ts')
const { validLogistiqueExerciseTable } = load(root + '/src/logistique/tables.ts')
const { logistiquePlans3DModules, LOGISTIQUE_PLANS_3D_MODULES_REVISION } = load(root + '/src/logistique/banks/plans-3d-v150.ts')

function config(diploma, module, format = 'plan-3d') {
  return {
    domain: `logistique-${diploma}`, topic: `log-${diploma}-theme-${module[0]}00`,
    exerciseType: `log-${diploma}-${module}-situation`, count: 1, columns: 1,
    logistiquePresentation: format,
  }
}

test('tous les modules AFP et CFC ont un cas 3D dans la banque et à l’enregistrement', () => {
  for (const topic of logistiqueTopics) {
    for (const subtheme of logistiqueSubthemes(topic.id)) {
      const { diploma, code, distributionOption } = subtheme
      const page = config(diploma.toLowerCase(), code)
      if (distributionOption) delete page.logistiquePresentation
      const type = logistiqueType(page.exerciseType)
      assert.equal(logistiqueTypeForSubtheme(subtheme.id, page.exerciseType), type)
      const capacity = logistiqueModuleCapacities(type, [code], undefined, page.logistiquePresentation)
      assert.equal(capacity.get(code), 1, type.id)
      const [saved] = freezeLogistiquePages([page])
      assert(validLogistiquePages([saved]), type.id)
      const [item] = generateLogistique(saved, 42).items
      assert.equal(item.logistiqueSource.module, code)
      assert.equal(item.logistiqueTable.presentation, 'plan-3d')
      assert.equal(item.logistiqueTable.questions.length, 3)
      assert.equal(item.points, 6)
    }
  }
})

test('les vues inédites sont validées, lisibles et présentes dans les deux versions', () => {
  assert.equal(logistiquePlans3DModules.length, 88)
  const paths = new Set()
  for (const unit of logistiquePlans3DModules) {
    const { module, table } = unit
    assert(validLogistiqueExerciseTable(table), module)
    assert(table.questions[0].figure, module)
    for (const { figure } of table.questions.filter(({ figure }) => figure)) {
      const images = [figure.src, figure.correctionSrc].map(src => {
        assert(!paths.has(src), src)
        paths.add(src)
        const image = readFileSync(root + '/public' + src)
        assert.equal(image.toString('ascii', 8, 12), 'WEBP', src)
        return image
      })
      assert(!images[0].equals(images[1]), module)
    }
  }
})

test('les modules d’Option Distribution restent CFC et sont proposés en situation d’évaluation', () => {
  const module = '617'
  const exerciseType = config('cfc', module).exerciseType
  const type = logistiqueType(exerciseType)
  assert.equal(logistiqueType(config('afp', module).exerciseType), undefined)
  const maths = logistiqueType('log-cfc-616-maths')
  assert(!logistiqueModulesForKind(maths).some(({ code }) => code === module))
  assert(logistiqueModulesForKind(type).some(({ code }) => code === module))
  assert.equal(logistiqueQuestionItems(type, [module]).length, 1)
  const evaluation = { ...config('cfc', '616'), domain: 'logistique-eva', logistiqueSelection: { modules: [module] } }
  assert(validLogistiquePages([evaluation]))
  assert.equal(generateLogistique(evaluation, 42).items[0].logistiqueSource.module, module)
})

test('les révisions archivées et les trois pilotes conservent leurs références', () => {
  const previous = logistiquePublication('logistique-plans-3d-v149')
  const extended = logistiquePublication(LOGISTIQUE_PLANS_3D_MODULES_REVISION)
  assert.equal(extended.units.length, previous.units.length + 88)
  assert(previous.units.every((unit, index) => extended.units[index] === unit))
  for (const module of ['403', '606', '612']) {
    const page = config('cfc', module)
    const [current] = generateLogistique(page, 42).items
    const [archived] = generateLogistique({ ...page, logistiqueBankRevision: previous.revision }, 42).items
    assert.deepEqual(current, archived)
  }
  assert.equal(generateLogistique({ ...config('cfc', '303'), logistiqueBankRevision: previous.revision }, 42).items.length, 0)
})
