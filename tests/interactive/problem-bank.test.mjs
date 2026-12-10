import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { createRequire } from 'node:module'
import test from 'node:test'

const { load, root } = createRequire(import.meta.url)('../../scripts/gattegno-loader.cjs')
const {
  ALL_OPERATIONS_PROBLEMS, groupedProblemFamilies, groupedProblemItems, groupedProblemOperations, groupedProblemOptions,
  groupedProblemQuestionLimit, problemSelectionForOperations,
} = load(root + '/src/math/grouped-problems.ts')
const { withoutWrittenProblemTitle } = load(root + '/src/math/falc-problems.ts')
const { additionalProblemBank, illustratedProblemBank } = load(root + '/src/math/illustrated-problems/index.ts')
const additionScenes = load(root + '/src/math/illustrated-problems/addition-scenes.json')
const combinedOperationScenes = load(root + '/src/math/illustrated-problems/combined-operation-scenes.json')
const multiplicationDivisionScenes = load(root + '/src/math/illustrated-problems/multiplication-division-scenes.json')
const { problemIllustrations, problemNetDimensions } = load(root + '/src/math/problem-illustrations.ts')
const { problemActionSequence } = load(root + '/src/math/problem-action-sequences.ts')
const { changeProblemNumber, problemNumberSource, reviseSavedProblemWording } = load(root + '/src/math/problem-number-source.ts')
const { problemReadingText, splitWrittenProblem } = load(root + '/src/math/problem-statement.ts')
const { complexProblemItems, complexProblemOptions } = load(root + '/src/math/complex-problems.ts')
const { createRng } = load(root + '/src/math/rng.ts')
const { fmt } = load(root + '/src/math/column-arith.ts')

const family = ALL_OPERATIONS_PROBLEMS
const options = groupedProblemOptions(family)
const once = (id, seed = 52) => groupedProblemItems(family, 1, createRng(seed), 'facile', id)[0]
const addedIds = new Set(additionalProblemBank.map(({ id }) => id))
const additionalScenes = load(root + '/src/math/illustrated-problems/additional-scenes.json')

for (const [operation, folder, bank] of [
  ['+', 'addition', additionScenes],
  ['×÷', 'multiplication-division', multiplicationDivisionScenes],
]) {
  test(`chaque action de la banque ${operation} a sa propre image`, () => {
    const ids = new Set(groupedProblemOptions(family, operation).map(({ id }) => id).filter(id => !addedIds.has(id)))
    assert.deepEqual(new Set(Object.keys(bank)), ids)
    const images = new Set()
    for (const [id, scenes] of Object.entries(bank)) {
      assert(scenes.length >= 2, id)
      const item = once(id)
      const sequence = problemActionSequence(item)
      const figures = problemIllustrations(item)
      assert.equal(figures.length, scenes.length, id)
      for (const { image, label, scene, count } of figures) {
        assert(scene && (label || sequence?.statement) && count === undefined, id)
        assert(image.includes(`/actions/${folder}/`), image)
        assert(!images.has(image), image)
        images.add(image)
      }
    }
  })
}

test('la banque atteint les quotas et les tirages par opération ne répètent aucun modèle', () => {
  const allKeys = ['+', '−', '×', '÷', '+−', '+×', '+÷', '−×', '−÷', '×÷', 'multiple']
  assert.equal(options.length, 1100)
  assert.equal(new Set(options.map(({ id }) => id)).size, options.length)
  for (const type of Object.keys(groupedProblemFamilies)) {
    const keys = type === 'problemes-additions-soustractions' ? ['+', '−', '+−']
      : type === 'problemes-multiplications-divisions' ? ['×', '÷', '+×', '+÷', '−×', '−÷', '×÷', 'multiple'] : allKeys
    const groups = groupedProblemOperations(type)
    assert.deepEqual(groups.map(({ key, count }) => [key, count]), keys.map(key => [key, 100]), type)
    const available = new Set(groupedProblemOptions(type).map(({ id }) => id))
    assert.equal(groupedProblemQuestionLimit(type), available.size)
    const items = groupedProblemItems(type, available.size + 1, createRng(85), 'facile')
    assert.equal(items.length, available.size, type)
    assert.deepEqual(new Set(items.map(({ problemTemplateId }) => problemTemplateId)), available, type)
    for (const { key, count } of groups) {
      const allowed = new Set(groupedProblemOptions(type, key).map(({ id }) => id))
      const selection = problemSelectionForOperations(key)
      assert.equal(groupedProblemQuestionLimit(type, selection), count)
      const selected = groupedProblemItems(type, count + 1, createRng(85), 'facile', selection)
      assert.equal(selected.length, count, key)
      assert.deepEqual(new Set(selected.map(({ problemTemplateId }) => problemTemplateId)), allowed, key)
      if (key === 'multiple') assert(selected.some(item => item.calcAnswer.split('\n').length >= 4), type)
    }
  }
})

function statementWithoutNumbers(statement) {
  return statement.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
    .replace(/\d+(?:[,.\u00a0\u202f ]\d+)*/gu, '#')
    .replace(/[^\p{L}#]+/gu, ' ').trim()
}

test('les énoncés sont distincts sans les valeurs numériques et les visuels référencés existent', () => {
  const assets = new Set(execFileSync('git', ['ls-files', '-z', 'public/lib/images/maths/collections', 'public/lib/images/vocabulaire'], { cwd: root, encoding: 'utf8', maxBuffer: 8 * 1024 * 1024 }).split('\0'))
  const statements = new Map()
  const actionImages = new Set()
  const illustratedOperationFolders = new Map([
    ['−', 'soustraction'], ['+−', 'addition-soustraction'],
    ['−×', 'soustraction-multiplication'], ['−÷', 'soustraction-division'],
  ])
  for (const { id, label, operations } of options) {
    const item = once(id)
    const prompt = withoutWrittenProblemTitle(item.prompt)
    const prefix = `${label}\n`
    assert.equal(prompt, item.prompt.startsWith(prefix) ? item.prompt.slice(prefix.length) : item.prompt, id)
    const statement = statementWithoutNumbers(prompt)
    assert(!statements.has(statement), `${id} répète ${statements.get(statement)}`)
    statements.set(statement, id)
    const figures = problemIllustrations(item)
    if (!addedIds.has(id)) assert(figures.length || problemNetDimensions(item.prompt), `Illustration absente pour ${id}`)
    const actionFolder = illustratedOperationFolders.get(operations.join(''))
    if (actionFolder && !addedIds.has(id)) {
      assert(problemActionSequence(item), id)
      assert(figures.length && figures.every(figure => figure.scene), id)
      for (const { image } of figures) {
        assert(image.includes(`/actions/${actionFolder}/`), id)
        assert(!actionImages.has(image), image)
        actionImages.add(image)
      }
    }
    for (const { image } of figures) {
      const asset = 'public' + image
      assert(assets.has(asset) || existsSync(root + '/' + asset), `${id} référence une image absente : ${image}`)
    }
  }
})

test('chaque série de scènes couvre toutes les actions et garde le corrigé et les légendes synchronisés', () => {
  const assets = new Set(execFileSync('git', ['ls-files', '-z', 'public/lib/images'], {
    cwd: root, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024,
  }).split('\0'))
  const statements = new Set()
  const checked = new Set()
  for (const type of Object.keys(groupedProblemFamilies).filter(type => type !== family)) {
    const items = groupedProblemItems(type, groupedProblemQuestionLimit(type), createRng(52), 'facile')
    for (const item of items.filter(({ problemTemplateId }) => addedIds.has(problemTemplateId))) {
      const { problemTemplateId: id, prompt } = item
      const facts = withoutWrittenProblemTitle(prompt)
      const statement = statementWithoutNumbers(facts)
      assert(!statements.has(statement), id)
      statements.add(statement)
      const sequence = problemActionSequence(item)
      const registered = Object.hasOwn(additionalScenes, id)
      if (registered) {
        assert(sequence, id)
        checked.add(id)
        assert.equal([...sequence.scenes.map(({ label }) => label), sequence.question].join('\n'), facts, id)
        const images = sequence.scenes.map(({ image }) => image)
        assert.equal(new Set(images).size, sequence.scenes.length, id)
        for (const image of images) {
          assert(image.includes('/actions/'), image)
          assert(assets.has('public' + image) || existsSync(root + '/public' + image), image)
        }
      } else {
        assert.equal(sequence, undefined, id)
        assert.deepEqual(problemIllustrations(item), [], id)
      }
      checkCorrection(item)
      const source = problemNumberSource(item)
      assert(source, id)
      const first = source.controls[0].key
      const value = source.values[first]
      const edited = [1, 6, 12, 60].map(delta => changeProblemNumber(item, source, first, value + delta)).find(Boolean)
      assert(edited, id)
      assert.notEqual(edited.responseAnswer, item.responseAnswer, id)
      const updated = problemActionSequence(edited)
      if (sequence) {
        assert(updated, id)
        assert.equal([...updated.scenes.map(({ label }) => label), updated.question].join('\n'), withoutWrittenProblemTitle(edited.prompt), id)
        assert.deepEqual(updated.scenes.map(({ image }) => image), sequence.scenes.map(({ image }) => image), id)
      } else {
        assert.equal(updated, undefined, id)
      }
    }
  }
  assert.deepEqual(checked, new Set(Object.keys(additionalScenes)))
})

test('la banque de problèmes illustre chaque action avec une image distincte', () => {
  for (const type of Object.keys(groupedProblemFamilies)) {
    for (const { key, count } of groupedProblemOperations(type)) {
      const selection = problemSelectionForOperations(key)
      const items = groupedProblemItems(type, count, createRng(52), 'facile', selection)
      assert.equal(items.length, count, `${type} ${key}`)
      for (const item of items) {
        const { problemTemplateId: id } = item
        const sequence = problemActionSequence(item)
        assert(sequence?.scenes.length >= (key.length > 1 ? 2 : 1), id)
        const images = sequence.scenes.map(({ image }) => image)
        assert.equal(new Set(images).size, images.length, id)
        assert.deepEqual(problemIllustrations(item).map(({ image }) => image), images, id)
      }
    }
  }
})

test('les deux groupes du cirque restent distincts après réouverture d’une fiche', () => {
  const id = 'probleme-objets-t-6'
  const [item] = groupedProblemItems('problemes-additions-soustractions', 1, createRng(52), 'facile', id)
  const source = problemNumberSource(item)
  const generated = source.build({ a: 12, b: 8 })
  const saved = {
    ...generated,
    prompt: 'Répétition des jongleurs · Deux réserves réunies\nAu local du cirque, une équipe apporte 12 balles le matin.\nUne autre en apporte 8 l’après-midi.\nCombien en ont-elles apporté en tout ?',
    answer: 'Elles en ont apporté 20.',
    responseAnswer: 'Elles en ont apporté 20.',
  }
  const itemRevised = reviseSavedProblemWording(saved)
  const { scenes, question } = problemActionSequence(itemRevised)
  assert.match(scenes[0].label, /des filles apportent 12 balles le matin/)
  assert.match(scenes[1].label, /D’autres filles en apportent 8 l’après-midi/)
  assert.notEqual(scenes[0].image, scenes[1].image)
  assert.match(scenes[0].image, /classe-o-t-6-1-/)
  assert.match(scenes[1].image, /classe-o-t-6-2-/)
  assert.equal(question, 'Combien en a-t-on apporté en tout ?')
  assert.equal(itemRevised.calcAnswer, saved.calcAnswer)
  assert.equal(itemRevised.responseAnswer, 'On en a apporté 20 en tout.')
  const custom = { ...saved, prompt: saved.prompt.replace('le matin', 'avant le repas') }
  assert.equal(reviseSavedProblemWording(custom), custom)
  const [football] = groupedProblemItems('problemes-multiplications-divisions', 1, createRng(52), 'facile', 'wp2-buts')
  assert.match(football.prompt, /L’équipe gagnante/)
})

const arithmetic = {
  '+': (a, b) => a + b, '−': (a, b) => a - b, '×': (a, b) => a * b, '÷': (a, b) => a / b,
}
const numberTokens = text => text.match(/\d+(?:[’'\u202f\u00a0]\d{3})*(?:[,.]\d+)?/gu) ?? []
const parse = text => Number(text.replace(',', '.'))

test('les problèmes combinés repris ont chacun des scènes indépendantes et toutes leurs données', () => {
  const operations = ['+×', '+÷', 'multiple']
  const oldModels = operations.flatMap(operation => groupedProblemOptions(family, operation))
    .map(({ id }) => id).filter(id => !addedIds.has(id))
  assert.deepEqual(new Set(Object.keys(combinedOperationScenes)), new Set(oldModels))

  const images = new Set()
  for (const id of oldModels) {
    const item = once(id)
    const sequence = problemActionSequence(item)
    assert(sequence, id)
    assert(sequence.scenes.length >= 2, id)
    for (const { image } of sequence.scenes) {
      assert(image.includes('/actions/operations-combinees/'), image)
      assert(existsSync(root + '/public' + image), image)
      assert(!images.has(image), image)
      images.add(image)
    }
    const text = [...sequence.scenes.map(({ label }) => label), sequence.statement, sequence.question].filter(Boolean).join(' ')
    assert.deepEqual(numberTokens(text), numberTokens(withoutWrittenProblemTitle(item.prompt)), id)
  }
})

function checkCorrection(item) {
  let last
  let remainder
  for (const line of item.calcAnswer.split('\n')) {
    const match = /^(\S+) ([+−×÷]) (\S+) = (\S+)(?: reste (\S+))?$/u.exec(line)
    assert(match, line)
    const [, left, sign, right, result, rest] = match
    const a = parse(left)
    const b = parse(right)
    last = parse(result)
    if (rest === undefined) {
      assert(Math.abs(arithmetic[sign](a, b) - last) < 1e-7, line)
    } else {
      remainder = parse(rest)
      assert(sign === '÷' && last * b + remainder === a && remainder >= 0 && remainder < b, line)
    }
  }
  const shown = parse(item.responseAnswer.match(/\d+(?:,\d+)?/u)?.[0] ?? '')
  assert(shown === last || shown === remainder, item.responseAnswer)
}

test('les nouveaux problèmes recalculent leur réponse et leurs illustrations après édition', () => {
  assert.equal(illustratedProblemBank.length, 432)
  for (const { id, operations } of illustratedProblemBank) {
    const hasOneScenePerValue = ['−', '+−'].includes(operations.join(''))
    let changed = false
    for (const seed of [1, 23, 42, 90, 177, 655]) {
      const item = once(id, seed)
      const source = problemNumberSource(item)
      assert(source, id)
      checkCorrection(item)
      const sequence = problemActionSequence(item)
      const usesContextualScenes = Object.hasOwn(additionScenes, id) || Object.hasOwn(multiplicationDivisionScenes, id)
      const illustrations = problemIllustrations(item)
      const figures = illustrations.filter(figure => !figure.scene)
      if (hasOneScenePerValue) assert.equal(sequence?.scenes.length, source.controls.length, id)
      if (!sequence && !usesContextualScenes) assert.equal(figures.length, source.controls.length, id)
      source.controls.forEach(({ key, label }, index) => {
        const value = source.values[key]
        if (hasOneScenePerValue) assert(sequence.scenes[index].label.includes(fmt(value)), id)
        if (!sequence && !usesContextualScenes) assert(figures[index].label.startsWith(`${label} · ${fmt(value)}`), id)
        if (changed) return
        for (const offset of [1, 2, 3, 4, 5, 6, 12, 24, 36]) {
          const edited = changeProblemNumber(item, source, key, value + offset)
          if (!edited || edited.responseAnswer === item.responseAnswer) continue
          assert.notEqual(edited.prompt, item.prompt, id)
          checkCorrection(edited)
          if (sequence) {
            const editedSequence = problemActionSequence(edited)
            assert(editedSequence, id)
            assert.deepEqual(editedSequence.scenes.map(scene => scene.image), sequence.scenes.map(scene => scene.image), id)
            if (hasOneScenePerValue) {
              assert(editedSequence.scenes[index].label.includes(fmt(value + offset)), id)
            } else {
              const illustratedPrompt = [...editedSequence.scenes.map(scene => scene.label), editedSequence.statement, editedSequence.question]
                .filter(Boolean).join(' ')
              assert.deepEqual(numberTokens(illustratedPrompt), numberTokens(withoutWrittenProblemTitle(edited.prompt)), id)
              assert.equal(editedSequence.question, splitWrittenProblem(edited.prompt).questions.join(' '), id)
            }
          } else if (usesContextualScenes) {
            assert.deepEqual(problemIllustrations(edited), illustrations, id)
          } else {
            const editedFigures = problemIllustrations(edited).filter(figure => !figure.scene)
            assert(editedFigures[index].label.startsWith(`${label} · ${fmt(value + offset)}`), id)
          }
          changed = true
          break
        }
      })
    }
    assert(changed, `Aucune modification vérifiée pour ${id}`)
  }
})

test('les divisions illustrées présentent une scène différente par phrase de l’énoncé', () => {
  const divisions = load(root + '/src/math/division-problem-scenes.json')
  const ids = new Set(groupedProblemOptions(family, '÷').map(({ id }) => id))
  assert.deepEqual(new Set(Object.keys(divisions)), ids)
  const images = new Set()
  for (const [id, files] of Object.entries(divisions)) {
    assert(ids.has(id), id)
    const item = once(id)
    const sequence = problemActionSequence(item)
    assert(sequence, id)
    assert.equal(sequence.scenes.length, files.length, id)
    const illustratedPrompt = [...sequence.scenes.map(scene => scene.label), sequence.question].join(' ')
    assert.equal(illustratedPrompt, withoutWrittenProblemTitle(item.prompt).replaceAll(/\s+/gu, ' ').trim(), id)
    assert.equal(problemIllustrations(item).length, files.length, id)
    for (const { image } of sequence.scenes) {
      assert(image.includes('/actions/division/'), image)
      assert(!images.has(image), image)
      images.add(image)
    }
  }
})

test('le format A2 enrichit la lecture et conserve les données et les questions', () => {
  for (const { id } of options) {
    const item = once(id)
    const a1 = problemReadingText(item, 'a1')
    const a2 = problemReadingText(item, 'a2')
    assert.equal(a2.question, a1.question.replaceAll('\n', ' '), id)
    assert(!a2.text.includes('\n'), id)
    if (a1.text) assert(a2.text.length > a1.text.length && a2.text.includes(a1.text.replaceAll('\n', ' ')), id)
  }
  const cartons = once('illustration-deux-cartons-a-porter')
  const captions = problemActionSequence(cartons).scenes.map(scene => scene.label)
  assert.deepEqual(captions, [
    'Un carton de brochures pèse ' + fmt(cartons.problemVars.a) + ' kg.',
    'Un carton de cahiers pèse ' + fmt(cartons.problemVars.b) + ' kg.',
  ])
  const { createElement } = createRequire(import.meta.url)('react')
  const { renderToStaticMarkup } = createRequire(import.meta.url)('react-dom/server')
  const { GroupedProblemPrompt } = load(root + '/src/components/item-view/grouped-problem-illustrations.tsx')
  const a2 = problemReadingText(cartons, 'a2')
  assert(!renderToStaticMarkup(createElement(GroupedProblemPrompt, { ...a2, paragraph: true })).includes('<br'), captions.join(' '))
})

test('les problèmes complexes ont chacun leurs données, une question et un corrigé', () => {
  const items = complexProblemItems(51, 'facile', createRng(52))
  assert.equal(complexProblemOptions.length, 51)
  assert.equal(new Set(items.map(({ problemTemplateId }) => problemTemplateId)).size, 51)
  for (const item of items) {
    const { title, image, question, cards, crateLabels } = item.complexProblem
    assert(title && image && question.includes('?') && cards.length >= 3 && item.responseAnswer && item.calcAnswer)
    if (!crateLabels) continue
    const capacity = Number(item.prompt.match(/au maximum (\d+) kg/u)[1])
    const weights = new Map(cards.map(({ label, lines }) => [label, Number.parseInt(lines[0])]))
    const loads = item.calcAnswer.split('\n').filter(line => /^[A-G](?: \+ [A-G])* · /u.test(line))
    assert.deepEqual(loads.flatMap(line => line.split(' · ')[0].split(' + ')).sort(), [...weights.keys()])
    for (const load of loads) {
      const crates = load.split(' · ')[0].split(' + ')
      const total = crates.reduce((sum, letter) => sum + weights.get(letter), 0)
      assert(total <= capacity)
      assert(load.endsWith('= ' + total + ' kg'))
      if (item.problemTemplateId !== 'demenagement') assert.equal(crates.includes('A'), crates.includes('B'))
    }
  }
})
