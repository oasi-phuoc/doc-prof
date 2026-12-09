import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { createRequire } from 'node:module'
import test from 'node:test'

const { load, root } = createRequire(import.meta.url)('../../scripts/gattegno-loader.cjs')
const { COUNT_COLLECTIONS, COUNTING_CASES, countPictureSource, countingCollectionDefaultCount, countingCollectionItems, countingCollectionPageSize,
  countingInstructionParts, matchingPaintPots } = load(root + '/src/math/counting-collections.ts')
const { createRng } = load(root + '/src/math/rng.ts')

function generate(id, { count = 1, seed = 27, quantities, range } = {}) {
  return countingCollectionItems(count, createRng(seed), id, quantities, range)
}

function panelTotal(panel) {
  return panel.contents.reduce((sum, { count }) => sum + count, 0)
}

function checkDrawingAndCorrection(item) {
  const { panels, questions = [] } = item.countingCase
  for (const panel of panels) {
    const total = panelTotal(panel)
    if (panel.count != null) assert.equal(panel.count, total)
    if (panel.circle) assert(panel.circle.count > 0 && panel.circle.count <= total)
    if (panel.applePositions) assert.equal(panel.applePositions.length, total)
    if (panel.basketPositions) assert.equal(panel.basketPositions.length, total)
    if (panel.shelf) assert.equal(panel.shelf.positions.filter(Boolean).length, total)
  }
  const answers = [
    ...questions.map(({ answer }) => answer),
    ...panels.flatMap(panel => [panel.question?.answer, panel.count, panel.draw?.count, panel.circle?.count]),
  ].filter(value => value != null)
  assert.equal(item.answer, answers.join(' · '))
}

test('les modèles exposent des quantités et gardent le tirage sans réglage', () => {
  for (const { id } of COUNTING_CASES) {
    const items = generate(id)
    const [item] = items
    assert.equal(item.countingCase.id, id)
    const { quantityFields } = item.countingCase
    assert(quantityFields?.length, id)
    assert.equal(new Set(quantityFields.map(({ key }) => key)).size, quantityFields.length, id)
    for (const field of quantityFields) {
      assert(field.key && field.label, id)
      assert(Number.isInteger(field.value), `${id} · ${field.label}`)
      assert(field.value >= field.min && field.value <= field.max, `${id} · ${field.label}`)
    }
    assert.deepEqual(generate(id, { quantities: {} }), items, id)
    items.forEach(checkDrawingAndCorrection)
  }
})

test('la fiche tire les quantités dans les bornes par défaut ou choisies', () => {
  const { buildPage } = load(root + '/src/math/generate.ts')
  const { worksheetValueError, worksheetValueRange } = load(root + '/src/math/worksheet-values.ts')
  const page = { domain: 'algèbre', topic: 'nombres', exerciseType: COUNT_COLLECTIONS, count: 1, columns: 1,
    countingCollectionTemplate: 'moutons' }
  assert.deepEqual(worksheetValueRange(page), { min: 1, max: 25, decimals: false })
  const generated = new Set(Array.from({ length: 50 }, (_, seed) => Number(buildPage(page, seed).items[0].answer)))
  assert([...generated].every(count => count >= 1 && count <= 25))
  assert(generated.has(1) && generated.has(25))

  const fixed = { ...page, numberLibre: true, numberMin: 25, numberMax: 25 }
  const mixed = new Set(['dessins', 'hiver', 'tableau-de-formes'])
  for (const { id } of COUNTING_CASES) {
    const [item] = buildPage({ ...fixed, countingCollectionTemplate: id }, 27).items
    assert(item.countingCase, id)
    for (const [index, panel] of item.countingCase.panels.entries()) {
      if (!panel.draw) assert.equal(panelTotal(panel), mixed.has(id) || id === 'pinceaux' && index === 0 ? 50 : 25, id)
    }
    checkDrawingAndCorrection(item)
  }

  const [manual] = buildPage({ ...fixed, countingCollectionQuantities: { '1:moutons:moutons': 35 } }, 27).items
  assert.equal(panelTotal(manual.countingCase.panels[0]), 35)
  assert(worksheetValueError({ ...fixed, numberMin: 2.5 }))
  assert(worksheetValueError({ ...fixed, numberMin: 26 }))
  const [tooFewForTen] = buildPage({ ...fixed, numberMin: 1, numberMax: 9, countingCollectionTemplate: 'groupes-de-dix' }, 27).items
  assert(tooFewForTen.noPoints)
  assert.match(tooFewForTen.prompt, /Aucune collection/)
})

test('le pré mélange dix moutons et garde tous les animaux à l’intérieur, sans recouvrement', () => {
  assert.deepEqual(COUNTING_CASES.slice(0, 2).map(({ id }) => id), ['moutons', 'espace'])
  assert.equal(countingCollectionPageSize('moutons'), 1)
  assert.equal(countingCollectionPageSize('moutons', true), 1)
  for (const quantity of [1, 10, 57, 200]) {
    const [item] = generate('moutons', { quantities: { '1:moutons:moutons': quantity } })
    const { panels: [pasture], questions: [question], instructions } = item.countingCase
    assert.equal(panelTotal(pasture), quantity)
    assert.equal(question.answer, quantity)
    assert.equal(item.answer, String(quantity))
    assert(countingInstructionParts(instructions[0]).some(part => part.bold && part.text === 'Comptez'))
    assert(countingInstructionParts(instructions[0]).some(part => part.icon === 'mouton-1'))
    const images = new Set(pasture.contents.map(({ icon }) => countPictureSource(icon)))
    assert.equal(images.size, Math.min(10, quantity))
    for (const src of images) assert(existsSync(root + '/public' + src), src)
    const { positions, symbolWidth, symbolHeight = symbolWidth, columns, rows } = pasture.scatterLayout
    assert.equal(positions.length, quantity)
    positions.forEach(({ x, y }, index) => {
      assert(x >= symbolWidth / 2 && x <= columns - symbolWidth / 2)
      assert(y >= symbolHeight / 2 && y <= rows - symbolHeight / 2)
      assert(positions.slice(0, index).every(other => Math.abs(x - other.x) >= symbolWidth || Math.abs(y - other.y) >= symbolHeight))
    })
  }
})

test('Verger propose dix fruits distincts dans des cadres, sans pommier', () => {
  const fruits = new Map()
  for (let seed = 0; seed < 40; seed++) {
    const items = generate('verger', { seed, count: 4 })
    const panels = items.flatMap(({ countingCase }) => countingCase.panels)
    assert(items.every(({ countingCase }) => countingCase.title === 'Verger'))
    assert.equal(panels.length, 4)
    assert.equal(new Set(panels.map(({ label }) => label)).size, 4)
    for (const panel of panels) {
      assert.equal(panel.base, undefined)
      assert.equal(panel.basket, undefined)
      assert.equal(panel.contents.length, 1)
      assert.equal(panel.count, panelTotal(panel))
      const [{ icon }] = panel.contents
      const src = countPictureSource(icon)
      assert(src && existsSync(root + '/public' + src), icon)
      fruits.set(panel.label, src)
    }
  }
  assert.deepEqual([...fruits.keys()].sort(), ['Bananes', 'Cerises', 'Citrons', 'Fraises', 'Kiwis', 'Oranges', 'Poires', 'Pommes', 'Prunes', 'Pêches'].sort())
  assert.equal(new Set(fruits.values()).size, 10)
})

test('Pinceaux associe les mêmes pots pleins et vides et entoure le nombre de pots vides', () => {
  for (let seed = 0; seed < 12; seed++) {
    const [item] = generate('pinceaux', { seed })
    const { panels: [pots, brushes], pictures } = item.countingCase
    const filled = pots.contents.find(({ icon }) => icon === 'potBrush')
    const empty = pots.contents.find(({ icon }) => icon === 'pot')
    assert(filled.count > 0)
    assert(empty.count > 0)
    assert.equal(pots.question.answer, empty.count)
    assert.equal(brushes.circle.count, empty.count)
    assert(panelTotal(brushes) >= empty.count)
    const pair = matchingPaintPots(pictures.pot)
    assert.equal(pair.pot.replace('-empty-', '-filled-'), pair.potBrush)
    for (const icon of Object.values(pair)) assert(existsSync(root + '/public' + countPictureSource(icon)), icon)
    checkDrawingAndCorrection(item)
  }
})

test('Otarie et Dessins calculent les réponses à partir des collections illustrées', () => {
  for (let seed = 0; seed < 12; seed++) {
    const [otarie] = generate('otarie', { seed })
    const exercise = otarie.countingCase
    const predators = exercise.animals.filter(({ count }) => count != null)
    assert.equal(predators.length, 3)
    assert.equal(exercise.questions[0].answer, panelTotal(exercise.panels[0]) - predators.reduce((sum, { count }) => sum + count, 0))
    for (const { label, count } of predators) {
      assert(exercise.instructions.some(line => line.toLowerCase().includes(`${label.toLowerCase()} mange ${count} poisson${count > 1 ? 's' : ''}`)), label)
    }
    checkDrawingAndCorrection(otarie)

    const [drawings] = generate('dessins', { seed })
    const { panels: [{ contents }], questions, instructions } = drawings.countingCase
    const fish = contents.filter(({ icon }) => icon.startsWith('classroom-fish-')).reduce((sum, { count }) => sum + count, 0)
    const houses = contents.filter(({ icon }) => icon.startsWith('classroom-house-')).reduce((sum, { count }) => sum + count, 0)
    assert.deepEqual(questions.map(({ answer }) => answer), [fish + 2])
    assert(houses > 0)
    assert(instructions.some(line => /Laura et Mia sont malades/u.test(line)))
    checkDrawingAndCorrection(drawings)
  }
})

test('les quantités de Pinceaux sont indépendantes pour chaque exercice de la feuille', () => {
  const quantities = {
    '1:pinceaux:pots-pleins': 11, '1:pinceaux:pots-vides': 6, '1:pinceaux:pinceaux-disponibles': 10,
    '2:pinceaux:pots-pleins': 12, '2:pinceaux:pots-vides': 7, '2:pinceaux:pinceaux-disponibles': 13,
  }
  const items = generate('pinceaux', { count: 2, quantities })
  assert.equal(items.length, 2)
  items.forEach((item, index) => {
    const { panels: [pots, brushes], quantityFields } = item.countingCase
    const prefix = `${index + 1}:pinceaux:`
    const empty = quantities[prefix + 'pots-vides']
    assert.equal(pots.contents.find(({ icon }) => icon === 'potBrush').count, quantities[prefix + 'pots-pleins'])
    assert.equal(pots.contents.find(({ icon }) => icon === 'pot').count, empty)
    assert.equal(pots.question.answer, empty)
    assert.equal(brushes.circle.count, empty)
    assert.equal(panelTotal(brushes), quantities[prefix + 'pinceaux-disponibles'])
    for (const { key, value } of quantityFields) if (key in quantities) assert.equal(value, quantities[key], key)
    checkDrawingAndCorrection(item)
  })
})

test('les réglages actualisent les consignes, les nombres dessinés et les réponses liées', () => {
  const [otarie] = generate('otarie', { quantities: {
    '1:otarie:poissons': 70, '1:otarie:dauphin': 22, '1:otarie:orque': 16, '1:otarie:requin': 19,
  } })
  const { panels, animals, instructions, questions } = otarie.countingCase
  assert.equal(panelTotal(panels[0]), 70)
  assert.deepEqual(animals.map(({ count }) => count), [22, 16, 19, undefined])
  assert.match(instructions.join(' '), /dauphin mange 22 poissons.*orque mange 16 poissons.*requin mange 19 poissons/u)
  assert.equal(questions[0].answer, 13)
  checkDrawingAndCorrection(otarie)

  const [dessins] = generate('dessins', { quantities: { '1:dessins:poissons': 13, '1:dessins:maisons': 8 } })
  assert.equal(panelTotal(dessins.countingCase.panels[0]), 21)
  assert.deepEqual(dessins.countingCase.questions.map(({ answer }) => answer), [15])
  checkDrawingAndCorrection(dessins)

  const quantities = Object.fromEntries([8, 14, 17, 19].map((value, index) => [`${index + 1}:verger:collection-1`, value]))
  const verger = generate('verger', { quantities, count: 4 })
  assert.deepEqual(verger.flatMap(({ countingCase }) => countingCase.panels.map(panelTotal)), [8, 14, 17, 19])
  verger.forEach(checkDrawingAndCorrection)
})

test('les paquets d’œufs utilisent des boîtes de quatre, avec quotient et reste', () => {
  const [item] = generate('paquets-d-oeufs', { quantities: { '1:paquets-d-oeufs:oeufs-par-boite': 4, '1:paquets-d-oeufs:oeufs': 19 } })
  const { panels, questions, instructions, instructionPicture } = item.countingCase
  assert.equal(panelTotal(panels[0]), 19)
  assert.match(instructions.join(' '), /(?:boîtes|groupes) de 4/u)
  assert.equal(instructionPicture.icon, 'eggCartonFour')
  assert(existsSync(root + '/public' + countPictureSource(instructionPicture.icon)))
  assert.deepEqual(questions.map(({ answer }) => answer), [4, 3])
  checkDrawingAndCorrection(item)
})

test('les tailles de boîte, les consignes et les corrections varient ensemble', () => {
  const sizes = new Set()
  for (let seed = 1; seed <= 40; seed++) {
    const [item] = generate('paquets-d-oeufs', { seed })
    const { eggCartonSize, panels, instructions, questions } = item.countingCase
    const eggs = panelTotal(panels[0])
    sizes.add(eggCartonSize)
    assert(instructions.includes(`Faites des groupes de ${eggCartonSize} œufs.`))
    assert.deepEqual(questions.map(({ answer }) => answer), [Math.floor(eggs / eggCartonSize), eggs % eggCartonSize])
  }
  assert.deepEqual([...sizes].sort((a, b) => a - b), [4, 6, 8, 10, 12])
})

test('les tables et les tapis partagent les totaux d’un seul exercice', () => {
  for (const id of ['hiver', 'paires-de-moufles', 'paires-de-chaussures']) {
    for (const count of [1, 2, 3, 4, 5]) {
      const items = generate(id, { count })
      assert.equal(items.length, 1)
      const [item] = items
      const { panels, questions } = item.countingCase
      assert.equal(panels.length, Math.min(count, 4))
      const total = panels.reduce((sum, panel) => sum + panelTotal(panel), 0)
      const hats = panels.flatMap(panel => panel.contents).filter(({ icon }) => icon.startsWith('winter-hat-'))
        .reduce((sum, { count }) => sum + count, 0)
      assert.deepEqual(questions.map(({ answer }) => answer), id === 'hiver'
        ? [hats, total - hats, total - 2 * hats] : [total, Math.floor(total / 2), total % 2])
      if (id !== 'hiver') assert.equal(new Set(panels.map(panel => panel.contents[0].icon)).size, 1)
      checkDrawingAndCorrection(item)
    }
  }
})

test('le nombre de pommiers change la collection, sans répéter les questions', () => {
  assert.equal(countingCollectionDefaultCount('pommier-le-plus-charge'), 4)
  for (const count of [3, 4, 5, 6, 7]) {
    const items = generate('pommier-le-plus-charge', { count })
    assert.equal(items.length, 1)
    const { panels, questions } = items[0].countingCase
    const apples = panels.map(panelTotal)
    assert.equal(panels.length, Math.min(count, 6))
    assert.deepEqual(questions.map(({ answer }) => answer), [Math.max(...apples), Math.min(...apples)]
      .map(value => 'ABCDEF'[apples.indexOf(value)]))
  }
})

test('une place par pot accepte jusqu’à huit étages et conserve les places libres', () => {
  const [{ countingCase: ordinary }] = generate('places-des-pots')
  assert.equal(ordinary.panels[0].shelf.rows, 4)
  const [item] = generate('places-des-pots', { quantities: {
    '1:places-des-pots:etages': 8, '1:places-des-pots:pots': 5, '1:places-des-pots:places': 17,
  } })
  const { panels: [{ shelf }], questions } = item.countingCase
  assert.equal(shelf.rows, 8)
  assert.equal(shelf.positions.length, 17)
  assert.equal(questions[0].answer, 12)
  checkDrawingAndCorrection(item)
})

test('Compléter la collection utilise les cinq silhouettes d’étoiles sur ses cinq exercices', () => {
  const id = 'collection-a-completer'
  const count = countingCollectionDefaultCount(id)
  assert.equal(count, 5)
  const silhouettes = generate(id, { count }).map(item => {
    const { panels: [given, missing], questions } = item.countingCase
    const icon = given.contents[0].icon
    assert.equal(missing.draw.icon, icon)
    assert.equal(questions[0].answer, missing.draw.count)
    assert(existsSync(root + '/public' + countPictureSource(icon)), icon)
    checkDrawingAndCorrection(item)
    return icon
  })
  assert.deepEqual(silhouettes.sort(), Array.from({ length: 5 }, (_, i) => `completion-star-${i + 1}`))
})

test('les paniers gardent une seule variété de pomme pour toute une génération', () => {
  const varieties = new Set()
  for (let seed = 0; seed < 12; seed++) {
    const items = generate('paniers', { count: 3, seed })
    const apple = items[0].countingCase.pictures.apple
    const picture = countPictureSource(apple)
    assert.match(apple, /^basket-apple-(?:[1-9]|10)$/u)
    assert(existsSync(root + '/public' + picture), apple)
    for (const item of items) {
      const { panels: [firstBasket, secondBasket], instructions, pictures, questions } = item.countingCase
      assert.deepEqual(firstBasket.contents.map(({ icon }) => icon), ['apple'])
      const instructionApple = instructions.flatMap(countingInstructionParts).find(({ icon }) => icon === 'apple')
      assert(instructionApple)
      assert.equal(countPictureSource(pictures[instructionApple.icon]), picture)
      assert.equal(countPictureSource(pictures[firstBasket.contents[0].icon]), picture)
      assert.equal(questions[0].answer, panelTotal(firstBasket) + panelTotal(secondBasket))
      checkDrawingAndCorrection(item)
    }
    assert.deepEqual(generate('paniers', { count: 3, seed }), items)
    varieties.add(apple)
  }
  assert(varieties.size > 1, 'une nouvelle série peut choisir une autre variété')
})

test('les objets à compter sont dispersés sans chevauchement et les supports structurés gardent leur disposition', () => {
  for (const id of ['verger', 'dessins', 'otarie', 'fete']) {
    const [{ countingCase }] = generate(id, { range: { min: 5, max: 25 } })
    for (const panel of countingCase.panels) {
      const { positions, columns, rows, symbolWidth, symbolHeight = symbolWidth } = panel.scatterLayout
      const halfWidth = symbolWidth / 2
      const halfHeight = symbolHeight / 2
      assert.equal(positions.length, panelTotal(panel), id)
      assert(new Set(positions.map(({ x }) => Math.round(x * 100))).size > columns, id)
      assert(new Set(positions.map(({ y }) => Math.round(y * 100))).size > rows, id)
      positions.forEach(({ x, y }, index) => {
        assert(x >= halfWidth && x <= columns - halfWidth && y >= halfHeight && y <= rows - halfHeight, id)
        for (const other of positions.slice(index + 1)) {
          assert(Math.abs(x - other.x) >= symbolWidth || Math.abs(y - other.y) >= symbolHeight, id)
        }
      })
    }
  }

  for (const id of ['paniers', 'pommier-le-plus-charge', 'places-des-pots', 'groupes-de-dix']) {
    const [{ countingCase }] = generate(id)
    assert(countingCase.panels.every(({ scatterLayout }) => scatterLayout === undefined), id)
  }
})

test('les pommes à partager peuvent atteindre cent, avec un quotient et un reste exacts', () => {
  const [item] = generate('pommes-a-partager', { quantities: { '1:pommes-a-partager:pommes': 100 } })
  const { panels, questions, children } = item.countingCase
  assert.equal(panelTotal(panels[0]), 100)
  assert.deepEqual(questions.map(({ answer }) => answer), [Math.floor(100 / children.length), 100 % children.length])
})

test('les quantités persistent dans une recette enregistrée et une ancienne collection garde ses données', () => {
  const { buildPage } = load(root + '/src/math/generate.ts')
  const { parseFicheRecipe } = load(root + '/src/fiches/recipe.ts')
  const page = {
    domain: 'algèbre', topic: 'nombres', exerciseType: COUNT_COLLECTIONS, difficulty: 'moyen', count: 1, columns: 1,
    countingCollectionTemplate: 'dessins',
    countingCollectionQuantities: { '1:dessins:poissons': 13, '1:dessins:maisons': 8 },
  }
  const saved = parseFicheRecipe(JSON.parse(JSON.stringify({
    version: 1, pages: [page], seed: 27, institutional: {}, evalMode: false,
    pointsPerQuestion: 1, libreMode: false, libreSnapshot: null,
  })))
  assert(saved)
  assert.deepEqual(saved.pages[0].countingCollectionQuantities, page.countingCollectionQuantities)
  const [block] = buildPage(saved.pages[0], saved.seed).blocks
  assert.deepEqual(block.items[0].countingCase.questions.map(({ answer }) => answer), [15])

  const [item] = generate('dessins')
  const { quantityFields, ...countingCase } = item.countingCase
  const [oldBlock] = buildPage({ ...page, countingCollectionQuantities: undefined, libreItems: [{ ...item, countingCase }] }, 49).blocks
  assert.deepEqual(oldBlock.items[0].countingCase, countingCase)
})
