import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import test from 'node:test'

const require = createRequire(import.meta.url)
const { load, root } = require('../../scripts/gattegno-loader.cjs')
const { buildWorksheets } = load(root + '/src/math/generate.ts')
const { createRng } = load(root + '/src/math/rng.ts')
const { buildSoutienSeriesPages } = load(root + '/src/francais/soutien/series.ts')
const { soutienBankById } = load(root + '/src/francais/soutien/banks.ts')
const { wordHasLessonSound } = load(root + '/src/francais/soutien/phoneme.ts')
const { buildType10DetsFromWords, pluralizeFrNoun } = load(root + '/src/francais/soutien/det-plurals.ts')

const lower = (word) => word.toLocaleLowerCase('fr-FR')
const assertDependencies = (worksheets, prefix, markLetters = false) => {
  const blocks = worksheets.flatMap(({ blocks }) => blocks)
  const item = (kind) => blocks.find(({ exerciseType }) => exerciseType === `${prefix}-${kind}`).items[0]
  const vocabulary = new Set(item('mots').vocabEntries.map(({ label }) => lower(label)))
  const related = item('relier').vocabPairs.map(({ left, right }) => lower(left + right))
  assert(related.length > 0)
  assert(related.every((word) => vocabulary.has(word)), prefix)
  if (markLetters) assert(item('souligner-maj').markLetterWords.every((word) => vocabulary.has(lower(word))))

  const completion = new Set(item('completer').syllableCompletes.map(({ word }) => lower(word)))
  const rows = item('determinants').determinantFills
  assert(rows.length > 0)
  assert(rows.every(({ word }) => completion.has(word)))
  assert.equal(new Set(rows.map(({ word, number }) => `${word}:${number}`)).size, rows.length)

  const phoneme = item('lettres-phrase').phraseScrambles
  assert(phoneme.length > 0)
  assert(phoneme.every(({ word }) => /y(?![aeiouàâäéèêëîïôöùûüœæ])/iu.test(word) && wordHasLessonSound(word, soutienBankById('y'))))
  assert(!phoneme.some(({ word }) => /oiseau|voyage|joyeux/.test(word)))
}

test('le Soutien FR reprend les mots affichés dans les exercices 1 et 5 de la même leçon', () => {
  const pages = [
    ...buildSoutienSeriesPages('a', 'soutien-voyelles'),
    ...buildSoutienSeriesPages('y', 'soutien-voyelles'),
  ]
  assertDependencies(buildWorksheets(pages, 28), 'soutien-y')
})

test('les activités partagées réutilisent les mêmes sources en Alphabétisation', () => {
  const page = (kind, count) => ({ domain: 'alphabetisation', topic: 'alpha-voyelles',
    exerciseType: `alpha-y-${kind}`, count, columns: 3, difficulty: 'facile' })
  const pages = [page('mots', 9), page('souligner-maj', 12), page('relier', 12),
    page('completer', 12), page('lettres-phrase', 8), page('determinants', 8)]
  assertDependencies(buildWorksheets(pages, 28), 'alpha-y', true)
})

test('un nom ne figure qu’une fois par nombre, même avec plusieurs phrases de la banque', () => {
  const words = [{ word: 'porte', article: 'Une' }, { word: 'hôtel', article: 'Un' }]
  const phrases = [
    { sentence: 'Une porte ferme la porte.', number: 'sing' },
    { sentence: 'Un hôtel est devant la porte.', number: 'sing' },
    { sentence: 'Les hôtels sont ouverts.', number: 'plur' },
    { sentence: 'Les hôtels sont fermés.', number: 'plur' },
  ]
  const rows = buildType10DetsFromWords(words, createRng(42), 16, phrases)
  assert.equal(rows.length, 4)
  assert.equal(new Set(rows.map(({ word, number }) => `${word}:${number}`)).size, 4)
  for (const { sentence } of rows) assert.equal([...sentence.matchAll(/(?<!\p{L})(?:portes?|hôtels?)(?!\p{L})/giu)].length, 1)
  assert.match(rows.find(({ word, number }) => word === 'hôtel' && number === 'singular').sentence, /l’hôtel/i)
  assert.equal(pluralizeFrNoun('pneu'), 'pneus')
})
