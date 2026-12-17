import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import test from 'node:test'

const require = createRequire(import.meta.url)
const { load, root } = require('../../scripts/gattegno-loader.cjs')
const { buildPage, buildWorksheets } = load(root + '/src/math/generate.ts')
const { createRng } = load(root + '/src/math/rng.ts')
const { buildSoutienSeriesPages } = load(root + '/src/francais/soutien/series.ts')
const { soutienBankById } = load(root + '/src/francais/soutien/banks.ts')
const { lessonPhonemeSegmentsFromGraphemes, lessonSegmentsByPart, lessonWordsByLetter, lessonWordsBySound, wordHasLessonSound } =
  load(root + '/src/francais/soutien/phoneme.ts')
const { findCvVcBlank } = load(root + '/src/francais/soutien/complete-blank.ts')
const { countSoundInPhrase } = load(root + '/src/francais/soutien/gen-kind-helpers.ts')
const { parseFicheRecipe } = load(root + '/src/fiches/recipe.ts')
const { buildType10DetsFromWords, pluralizeFrNoun } = load(root + '/src/francais/soutien/det-plurals.ts')

const lower = (word) => word.toLocaleLowerCase('fr-FR')
const assertDependencies = (worksheets, prefix, markLetters = false) => {
  const blocks = worksheets.flatMap(({ blocks }) => blocks)
  const item = (kind) => blocks.find(({ exerciseType }) => exerciseType === `${prefix}-${kind}`).items[0]
  const vocabulary = new Set(item('mots').vocabEntries.map(({ label }) => lower(label)))
  const related = item('relier').vocabPairs.map(({ left, right }) => lower(left + right))
  assert(related.length > 0)
  assert(related.every((word) => vocabulary.has(word)), prefix)
  if (markLetters) {
    // Si l’on augmente le nombre de mots au-delà du jeu de cartes, les nouveaux viennent après.
    const marked = item('souligner-maj').markLetterWords.map(lower)
    assert.equal(new Set(marked).size, 12)
    assert.deepEqual(new Set(marked.slice(0, vocabulary.size)), vocabulary)
    assert(marked.every(word => wordHasLessonSound(word, soutienBankById('y'))))
  }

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

test('les leçons I et Y distinguent /i/ des semi-voyelles et des nasales', () => {
  const wrongY = ['noyau', 'noyaux', 'yoga', 'voyage', 'kayak', 'canyon', 'thym', 'poney', 'tramway']
  const i = soutienBankById('i')
  const y = soutienBankById('y')
  const yWords = lessonWordsByLetter(y)
  const yAudioWords = lessonWordsBySound(y)
  const iWords = lessonWordsByLetter(i)
  for (const word of ['stylo', 'bicyclette', 'gymnase', 'pyjama']) assert(yWords.includes(word))
  for (const word of wrongY) {
    assert(!yWords.includes(word), word)
    assert(!yAudioWords.includes(word), word)
    assert.equal(countSoundInPhrase(word, y), 0, word)
  }
  for (const word of ['pied', 'miel', 'avion', 'chaîne', 'boîte', 'œil', 'grenouille']) {
    assert(!iWords.includes(word), word)
    assert.equal(countSoundInPhrase(word, i), 0, word)
  }
  const sentence = 'Yves lit un livre près du noyau.'
  assert.equal(countSoundInPhrase(sentence, y), 3)
  assert.equal(countSoundInPhrase(sentence, i), 3)
  assert.equal(countSoundInPhrase('Il y a une fille sur la paille.', y), 2)
  const segments = lessonPhonemeSegmentsFromGraphemes(sentence, y.graphemes)
  assert.equal(segments.map(({ text }) => text).join(''), sentence)
  assert.deepEqual(segments.filter(({ hit }) => hit).map(({ text }) => text), ['Y'])
})

test('le comptage de /i/ propose des mots de contraste pour I et Y', () => {
  const contrast = /\b(?:noyaux?|crayons?|voyage|voyager|yoga)\b/i
  for (const letter of ['i', 'y']) {
    const page = { domain: 'soutien-fr', topic: 'soutien-voyelles', exerciseType: `soutien-${letter}-compter`,
      difficulty: 'facile', count: 12 }
    const [item] = buildPage(page, 23).items
    assert.equal(item.countSoundItems.length, 12)
    assert(item.countSoundItems.filter(({ phrase }) => contrast.test(phrase)).length >= 4)
    const bank = soutienBankById(letter)
    for (const { phrase, count } of item.countSoundItems) assert.equal(count, countSoundInPhrase(phrase, bank))
  }
})

test('le son /s/ de la lettre C est compté et surligné sans les C de « coupe » et « chaise »', () => {
  const bank = soutienBankById('c-s')
  const sentence = 'Cécile coupe ce citron sur une chaise. C’est pour François.'
  const segments = lessonPhonemeSegmentsFromGraphemes(sentence, bank.graphemes)
  assert.deepEqual(segments.filter(({ hit }) => hit).map(({ text }) => text), ['C', 'c', 'c', 'c', 'C', 'ç'])
  assert.equal(segments.map(({ text }) => text).join(''), sentence)
  assert.equal(countSoundInPhrase(sentence, bank), 6)
  assert.equal(countSoundInPhrase('Ça reste un succès.', bank), 2)
})

test('le C prononcé /k/ est distingué du C doux, du C muet et du groupe CH', () => {
  const bank = soutienBankById('c-k')
  const sentence = 'Cécile pose un sac blanc sur une chaise. Claude est d’accord.'
  const segments = lessonPhonemeSegmentsFromGraphemes(sentence, bank.graphemes)
  assert.deepEqual(segments.filter(({ hit }) => hit).map(({ text }) => text), ['c', 'C', 'c'])
  assert.equal(segments.map(({ text }) => text).join(''), sentence)
  assert.equal(countSoundInPhrase(sentence, bank), 3)
  assert.equal(countSoundInPhrase('Quel succès au parc !', bank), 2)
})

test('le son E distingue e, eu et œu des voyelles accentuées et du e muet', () => {
  const bank = soutienBankById('e')
  const highlight = (text, graphemes = bank.graphemes) => lessonPhonemeSegmentsFromGraphemes(text, graphemes)
    .filter(({ hit }) => hit).map(({ text }) => text)
  assert.deepEqual(highlight('Cheval, bleu, cœur, chemise, œufs.'), ['e', 'eu', 'œu', 'e', 'œu'])
  assert.deepEqual(highlight('École, rêve, tableau, soleil, eu, mère, cerf.'), [])
  assert.deepEqual(highlight('Je regarde le jeu de ma sœur.', ['e', 'é', 'è', 'ê']), ['e', 'e', 'e', 'eu', 'e', 'œu'])
  assert.equal(countSoundInPhrase('Le cheval a peur de la table.', bank), 4)
  for (const pool of [lessonWordsByLetter(bank), lessonWordsBySound(bank)]) {
    for (const word of ['cheval', 'beurre', 'œuf', 'cœur', 'sœur']) assert(pool.includes(word), word)
    for (const word of ['école', 'bébé', 'cerf', 'sèche', 'table', 'eu']) assert(!pool.includes(word), word)
  }
  assert.deepEqual(lessonSegmentsByPart(['che', 'mise'], bank.graphemes).map((part) => part.filter(({ hit }) => hit).map(({ text }) => text)), [['e'], []])
  assert.equal(findCvVcBlank('bleu', bank.graphemes, false, bank.sound).blank, 'eu')
  assert.equal(findCvVcBlank('table', bank.graphemes, false, bank.sound), null)
})

test('la graphie OU est marquée quand elle note /u/ dans le mot', () => {
  const bank = soutienBankById('ou')
  const text = 'Oui, l’alouette vole. La roue roule sur la route, près d’une citrouille.'
  const segments = lessonPhonemeSegmentsFromGraphemes(text, bank.graphemes)
  assert.equal(segments.map((seg) => seg.text).join(''), text)
  assert.deepEqual(segments.filter(({ hit }) => hit).map(({ text }) => text), ['ou', 'ou', 'ou', 'ou'])
  assert.equal(countSoundInPhrase(text, bank), 4)
  assert(!wordHasLessonSound('jouet', bank))
})

test('le surlignage distingue les lectures de G, S et X et protège les graphies composées', () => {
  const highlight = (bankId, text) => {
    const bank = soutienBankById(bankId)
    return lessonPhonemeSegmentsFromGraphemes(text, bank.graphemes, bank.sound)
      .filter(({ hit }) => hit).map(({ text }) => text)
  }
  assert.deepEqual(highlight('g-g', 'guitare, girafe, gomme, montagne'), ['gu', 'g'])
  assert.deepEqual(highlight('g-j', 'guitare, girafe, mangeons, gâteau'), ['g', 'ge'])
  assert.deepEqual(highlight('s-s', 'salon, tasse, vase, est'), ['s', 'ss'])
  assert.deepEqual(highlight('s-z', 'salon, tasse, vase, est'), ['s'])
  assert.deepEqual(highlight('x-ks', 'examen, axe, noix, texte, prix'), ['x', 'x'])
  assert.deepEqual(highlight('x-gz', 'examen, axe, noix, texte, prix'), ['x'])
  assert.deepEqual(highlight('an', 'Anne chante en ramenant le linge.'), ['an', 'en', 'an'])
  assert.deepEqual(highlight('n', 'Anne monte sur la montagne.'), ['n', 'n'])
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

test('l’exercice 13 combine les filtres, garde le son et recharge le même tirage', () => {
  const page = { domain: 'soutien-fr', topic: 'soutien-voyelles', exerciseType: 'soutien-y-ordre',
    difficulty: 'facile', count: 12, columns: 1, verbGroup: 'ir', phrasePolarity: 'negative',
    phraseSentenceType: 'interrogative', phraseVoice: 'passive',
    phraseCategories: { adverbe: false, adjectif: false, conjonction: false, preposition: false } }
  const { items } = buildPage(page, 42)
  assert.equal(items.length, 12)
  assert.equal(new Set(items.map(({ answer }) => answer)).size, 12)
  const bank = soutienBankById('y')
  for (const item of items) {
    assert.equal(item.layout, 'phrase-order')
    assert.equal(item.phraseQuestion, true)
    assert.match(item.answer, /\?$/)
    assert(item.tokens.some(({ verbPart, text }) =>
      verbPart === 'participle' && /^(?:choisi|fini|nourri|rempli)e?s?$/.test(text)))
    assert(item.tokens.some(({ text }) => text === 'pas'))
    assert(item.tokens.every(({ category, text }) => !['adjectif', 'conjonction', 'preposition'].includes(category) &&
      (category !== 'adverbe' || ['ne', 'n’', 'pas'].includes(text))))
    assert(countSoundInPhrase(item.answer, bank) > 0, item.answer)
  }
  const saved = parseFicheRecipe(JSON.parse(JSON.stringify({
    version: 1, pages: [page], institutional: {}, seed: 42, evalMode: false,
    pointsPerQuestion: 1, libreMode: false, libreSnapshot: null,
  })))
  assert.deepEqual(buildPage(saved.pages[0], saved.seed).items, items)
  for (const [a5, capacity] of [[false, 3], [true, 2]]) {
    const sheets = buildWorksheets([page], 42, 1, { a5 })
    assert.deepEqual(sheets.flatMap((sheet) => sheet.items), items)
    assert(sheets.every((sheet) => sheet.items.length === capacity))
    assert.deepEqual(sheets.map((sheet) => sheet.blocks[0].itemOffset),
      sheets.map((_, index) => index * capacity))
  }
})

test('les réglages mixtes proposent les deux formes et les anciennes fiches gardent la banque de la lettre', () => {
  const page = { domain: 'soutien-fr', topic: 'soutien-voyelles', exerciseType: 'soutien-a-ordre',
    difficulty: 'facile', count: 9, columns: 1 }
  const { items } = buildPage({ ...page, verbGroup: 'mixte', phrasePolarity: 'mixed',
    phraseSentenceType: 'mixed', phraseVoice: 'mixed' }, 27)
  assert.equal(items.length, 9)
  for (const condition of [
    (item) => item.phraseQuestion,
    (item) => item.tokens.some(({ text }) => text === 'pas'),
    (item) => item.tokens.some(({ verbPart }) => verbPart === 'participle'),
  ]) {
    assert(items.some(condition))
    assert(items.some((item) => !condition(item)))
  }
  assert(buildPage(page, 27).items.every(({ tokens }) => tokens.every(({ verbPart }) => verbPart === undefined)))
})


test('Les deux séries commencent par le mémo, puis 12 mots illustrés dans l’exercice 1', () => {
  const { buildAlphaLetterSeriesPages } = load(root + '/src/alphabetisation/series.ts')
  for (const pages of [buildAlphaLetterSeriesPages('a', 'alpha-voyelles'), buildSoutienSeriesPages('a', 'soutien-voyelles')]) {
    const [memo, first] = buildWorksheets(pages.slice(0, 2), 42)
    assert.equal(memo.title, 'Lettre A et le son /a/')
    assert.equal(memo.items[0].soundMemo.rows.length, 5)
    assert.equal(first.blocks[0].exerciseIndex, 1)
    assert.equal(first.items[0].vocabEntries.length, 12)
  }
})

test('Les deux exercices de soulignement peuvent dépasser le nombre de cartes, indépendamment', () => {
  const { buildAlphaLetterSeriesPages } = load(root + '/src/alphabetisation/series.ts')
  const pages = buildAlphaLetterSeriesPages('a', 'alpha-voyelles').slice(0, 4)
  const lengths = () => buildWorksheets(pages, 42).at(-1).items.map(item => item.markLetterWords.length)
  assert.deepEqual(lengths(), [8, 8])
  pages[3] = { ...pages[3], count: 16, extraBlocks: [{ ...pages[3].extraBlocks[0], count: 11 }] }
  assert.deepEqual(lengths(), [16, 11])
})
