import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import test from 'node:test'

const require = createRequire(import.meta.url)
const { load, root } = require('../../scripts/gattegno-loader.cjs')
const { generateLogistique, logistiqueModuleCapacities } = load(root + '/src/logistique/generate.ts')
const { logistiqueType } = load(root + '/src/logistique/catalog.ts')
const { validLogistiqueExerciseTable } = load(root + '/src/logistique/tables.ts')
const { currentLogistiquePublication, logistiquePublications } = load(root + '/src/logistique/approved-banks.ts')
const { freezeLogistiquePages, validLogistiquePages } = load(root + '/src/logistique/recipe.ts')
const { LOGISTIQUE_PLANS_3D_REVISION } = load(root + '/src/logistique/banks/pilotes-3d-v149.ts')
const { truck, tour, storage } = require('../../src/logistique/banks/pilotes-3d.scenarios.json')

test('les trois pilotes sont disponibles dans leurs modules avec deux versions de chaque vue', () => {
  const previous = logistiquePublications[logistiquePublications.findIndex(({ revision }) => revision === LOGISTIQUE_PLANS_3D_REVISION) - 1]
  const images = new Set()

  for (const [module, diplomas, views] of [['403', ['afp', 'cfc'], 3], ['606', ['afp', 'cfc'], 2], ['612', ['cfc'], 2]]) {
    for (const diploma of diplomas) {
      const exerciseType = `log-${diploma}-${module}-situation`
      const page = {
        domain: 'logistique-' + diploma,
        topic: `log-${diploma}-theme-${module[0]}00`,
        exerciseType, count: 1, columns: 1, logistiquePresentation: 'plan-3d',
      }
      const type = logistiqueType(exerciseType)
      assert.equal(logistiqueModuleCapacities(type, [module], previous.revision, 'plan-3d').get(module), 0)
      assert.equal(logistiqueModuleCapacities(type, [module], currentLogistiquePublication.revision, 'plan-3d').get(module), 1)
      const [saved] = freezeLogistiquePages([page])
      assert(validLogistiquePages([saved]))
      assert.equal(saved.logistiqueBankRevision, currentLogistiquePublication.revision)
      const { items } = generateLogistique(saved, 42)
      assert.equal(items.length, 1)
      const [item] = items
      const unit = currentLogistiquePublication.units.find(({ id }) => id === item.logistiqueSource.id)
      assert(validLogistiqueExerciseTable(unit.table))
      const diagrams = unit.table.questions.flatMap(({ figure }) => figure ? [figure] : [])
      assert.equal(diagrams.length, views)
      for (const { src, correctionSrc } of diagrams) {
        const student = readFileSync(root + '/public' + src)
        const answers = readFileSync(root + '/public' + correctionSrc)
        for (const image of [student, answers]) assert.equal(image.toString('ascii', 8, 12), 'WEBP')
        assert(!student.equals(answers))
        images.add(src)
        images.add(correctionSrc)
      }
    }
  }
  assert.equal(images.size, 14)
})

test('le camion est chargé dans l’ordre inverse des arrêts et respecte les limites', () => {
  const pallets = new Map(truck.pallets.map(pallet => [pallet.id, pallet]))
  assert.deepEqual(Object.values(truck.placement).sort(), [...pallets.keys()].sort())
  const masses = truck.lanes.map(lane => {
    const placed = Array.from({ length: truck.rows }, (_, row) => pallets.get(truck.placement[lane.id + (row + 1)]))
    assert.deepEqual(placed.map(({ stop }) => stop), [...truck.deliveryOrder].reverse())
    assert(placed.every(({ width }) => width <= lane.width))
    return placed.reduce((sum, { mass }) => sum + mass, 0)
  })
  assert(masses[0] + masses[1] <= truck.capacity)
  assert(Math.abs(masses[0] - masses[1]) <= truck.maxDifference)
})

test('un seul ordre permet de respecter tous les créneaux de la tournée', () => {
  const orders = tour.stops.flatMap(first =>
    tour.stops.filter(second => second !== first).map(second => [first, second, tour.stops.find(stop => stop !== first && stop !== second)]))
  const travel = (a, b) => tour.roads.find(({ from, to }) => (from === a && to === b) || (from === b && to === a)).minutes
  const valid = []
  for (const order of orders) {
    let departure = tour.start
    let previous = tour.origin.id
    for (const [index, stop] of order.entries()) {
      const beginning = Math.max(departure + travel(previous, stop.id), stop.opens)
      if (beginning > stop.closes) break
      departure = beginning + stop.service
      previous = stop.id
      if (index === order.length - 1) {
        valid.push({ order: order.map(({ id }) => id), returnTime: departure + travel(previous, tour.origin.id) })
      }
    }
  }
  assert.deepEqual(valid, [{ order: tour.order, returnTime: 9 * 60 + 21 }])
})

test('le rangement respecte les dimensions et les charges du rayonnage et du bloc', () => {
  const pallets = new Map(storage.pallets.map(pallet => [pallet.id, pallet]))
  assert.deepEqual(Object.values(storage.placement).flat().sort(), [...pallets.keys()].sort())
  for (const slot of storage.rack) {
    const pallet = pallets.get(storage.placement[slot.id])
    assert.equal(pallet.storage, 'rack')
    assert(pallet.width <= slot.width && pallet.height <= slot.height && pallet.mass <= slot.capacity)
  }
  const stack = storage.placement.Z1.map(id => pallets.get(id))
  const fits = (block) => stack.every(pallet => pallet.storage === 'block' && pallet.width <= block.width) &&
    stack.reduce((sum, pallet) => sum + pallet.height, 0) <= block.height &&
    stack.reduce((sum, pallet) => sum + pallet.mass, 0) <= block.capacity
  assert.deepEqual(storage.blocks.filter(fits).map(({ id }) => id), ['Z1'])
})
