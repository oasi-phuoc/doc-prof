import assert from 'node:assert/strict'
import { readFileSync, statSync } from 'node:fs'
import { createRequire } from 'node:module'
import test from 'node:test'

const { get, load, root } = createRequire(import.meta.url)('../../scripts/gattegno-loader.cjs')
const { createRng } = load(root + '/src/math/rng.ts')
const { generateAlphaLetterKind } = load(root + '/src/alphabetisation/alpha-letter-generate.ts')
const { displayVocabLabel } = get('display-vocab-label')
const { allSoutienBankDefs } = get('soutien/themes')
const { soutienBankById } = get('soutien/banks')
const { genKind } = get('soutien/gen-kind')
const { otherWords } = get('soutien/gen-kind-helpers')
const { wordReading, READING_WORDS } = get('soutien/word-reading')
const { OTHER_WORD_READINGS } = get('soutien/lecture-word-items-extra')
const { PHRASE_WORD_READINGS } = get('soutien/phrase-word-readings')
const { syllabifyFr } = get('soutien/syllabify-fr')
const { type1WordPool } = get('soutien/type1-words')
const { findCvVcBlank } = get('soutien/complete-blank')
const { SOUND_MEMO_EXAMPLES } = get('soutien/sound-memo-examples')
const { lessonSyllableHits, wordHasLessonSound, wordHasLessonLetter, lessonWordsByLetter, lessonWordsBySound,
  lessonWordsForText, lessonPhonemeSegments, countLessonPhonemeInText, ALL_VOCAB_LABELS } = get('soutien/phoneme')
const banks = allSoutienBankDefs().map(({ sound }) => soutienBankById(sound.bankId))

test('Chaque graphie correspond à son mot et chaque syllabe à un seul noyau oral', () => {
  for (const word of ALL_VOCAB_LABELS) assert(wordReading(word), word)
  for (const item of [...READING_WORDS, ...OTHER_WORD_READINGS, ...PHRASE_WORD_READINGS]) {
    const { label } = item
    const reading = wordReading(label)
    assert.equal(reading.item, item, label)
    assert.equal(reading.parts.join(''), displayVocabLabel(label).toLowerCase().replaceAll("'", '’'), label)
    assert.deepEqual(reading.groups.map(g => g.sound).filter(Boolean), item.phonemes, label)
    for (const [index, part] of reading.parts.entries()) {
      const sounds = reading.groups.filter(g => g.syllable === index).map(g => g.sound).join('')
      assert.equal(sounds.match(/[aeiouyɛœøɔəɑ]/gu)?.length, 1, label + ' · ' + part)
    }
  }
})

test('Sons en ordre, répétitions, groupes complexes et finales muettes', () => {
  for (const [word, sounds] of Object.entries({
    ballon: 'b a l ɔ̃', bonbon: 'b ɔ̃ b ɔ̃', fille: 'f i j', ville: 'v i l', ail: 'a j', chat: 'ʃ a',
    abricot: 'a b r i k o', album: 'a l b ɔ m', bois: 'b wa', lampe: 'l ɑ̃ p', oiseau: 'wa z o',
    guitare: 'g i t a r', bateau: 'b a t o', enfant: 'ɑ̃ f ɑ̃', montagne: 'm ɔ̃ t a ɲ',
    maison: 'm ɛ z ɔ̃', poisson: 'p wa s ɔ̃', pharmacie: 'f a r m a s i', avion: 'a v j ɔ̃',
    taxi: 't a ks i', examen: 'ɛ gz a m ɛ̃', œil: 'œ j', soleil: 's o l ɛ j', wagon: 'v a g ɔ̃',
    éleveur: 'e l ə v œ r', liseron: 'l i z ə r ɔ̃', tisserin: 't i s ə r ɛ̃',
    monnaie: 'm ɔ n ɛ', styliste: 's t i l i s t', papyrus: 'p a p i r y s',
    guidon: 'g i d ɔ̃', gobelet: 'g ɔ b ə l ɛ', souvenirs: 's u v ə n i r', châtaigne: 'ʃ a t ɛ ɲ',
    poignée: 'p wa ɲ e', grillage: 'g r i j a ʒ', physicien: 'f i z i s j ɛ̃', lycée: 'l i s e',
  })) assert.deepEqual(wordReading(word)?.item.phonemes, sounds.split(' ').map(s => '/' + s + '/'), word)
  const bank = soutienBankById
  assert.deepEqual(banks.filter(b => wordHasLessonLetter('ballon', b)).map(b => b.id).sort(), ['a', 'b', 'l', 'on'])
  assert.deepEqual(lessonSyllableHits(syllabifyFr('bonbon'), bank('on')), [0, 1])
  assert.equal(countLessonPhonemeInText('Ballon, balle et ballon.', bank('l')), 3)
  assert.equal(countLessonPhonemeInText('Un chat et un tapis.', bank('t')), 1)
  for (const [word, id] of [['chat','t'],['pain','n'],['bonbon','o'],['guitare','u'],['poisson','i'],
    ['loup','p'],['tapis','s-s'],['wagon','w'],['huile','u'],['montagne','g-g'],['ville','ill'],['pied','i'],
    ['cœur','o'],['chapeau','c-k'],['stylo','i'],['phare','p'],['chambre','h'],['taxi','x-gz']]) {
    assert(!wordHasLessonLetter(word, bank(id)), word + ' · ' + id)
  }
  for (const [word, id] of [['dauphin','f'],['bateau','o'],['stylo','i'],['garçon','s-s']]) {
    assert(wordHasLessonSound(word, bank(id)), word)
    assert(!wordHasLessonLetter(word, bank(id)), word)
  }
})

test('Graphies, mots des mémos, blancs, écoutes et leurres des 40 leçons', () => {
  for (const b of banks) {
    const written = lessonWordsByLetter(b)
    assert(type1WordPool(b).length, b.id)
    for (const word of new Set([...written, ...lessonWordsForText(b), ...b.words,
      ...SOUND_MEMO_EXAMPLES[b.id].map(([, , word]) => word)])) {
      const key = b.id + ' · ' + word
      assert(wordReading(word), key)
      assert(wordHasLessonSound(word, b), key)
      assert(wordHasLessonLetter(word, b), key)
      assert(lessonSyllableHits(syllabifyFr(word), b).length > 0, key)
      const shown = displayVocabLabel(word)
      const segments = lessonPhonemeSegments(shown, b)
      assert.equal(segments.map(s => s.text).join(''), shown, key)
      const parts = findCvVcBlank(word, b.graphemes, b.topic === 'soutien-sons-complexes', b.sound)
      if (parts) {
        assert.equal(parts.before + parts.blank + parts.after, shown, key)
        let offset = 0
        assert(segments.some(s => {
          const start = offset
          offset += s.text.length
          return s.hit && start >= parts.before.length && offset <= parts.before.length + parts.blank.length
        }), key)
      }
    }
    for (const word of lessonWordsBySound(b)) assert(wordHasLessonSound(word, b), b.id + ' · ' + word)
    for (const word of otherWords(b)) assert(!wordHasLessonSound(word, b), b.id + ' · ' + word)
    for (const kind of ['ecouter', 'ecouter-image']) {
      const [item] = genKind(kind, b, 15, createRng(71), 'facile').items
      assert(item.labels.length, b.id)
      assert(item.optionAudioSrcs.every(Boolean), b.id)
      assert.deepEqual(item.labels, item.options.filter(word => wordHasLessonSound(word, b)), b.id)
    }
  }
})

test('Chaque mot des premières fiches illustrées dispose d’un enregistrement', () => {
  const { soutienAudioFor } = get('soutien/audio')
  for (const word of new Set(banks.flatMap(bank => type1WordPool(bank)))) {
    const mp3 = soutienAudioFor(word)
    assert(mp3, word)
    assert(statSync(root + '/public' + mp3).size > 500, word)
  }
})

test('Chaque entrée du répertoire illustré retrouve ses sons, son image, son MP3 et ses leçons', () => {
  const { soutienImageFor } = get('soutien/images')
  const { soutienAudioFor, soutienAudioAbsoluteUrl } = get('soutien/audio')
  const csv = readFileSync(root + '/docs/phonetique/mots-illustrables.csv', 'utf8')
  const expected = new Map()
  const images = new Set()
  for (const row of csv.trim().split(/\r?\n/u).slice(1)) {
    const [letter, sounds, word, count, parts, phones] = row.split(';')
    const bank = banks.find(b => b.letterUpper === letter && (b.id === 'h' || sounds.includes(b.sound)))
    assert(bank, row)
    const reading = wordReading(word)
    assert.equal(reading.parts.length, Number(count), word)
    assert.equal(reading.parts.join(' · '), parts, word)
    assert.deepEqual(reading.item.phonemes, phones.split(/\s+/u), word)
    if (!expected.has(word)) expected.set(word, new Set())
    expected.get(word).add(bank.id)
    const image = soutienImageFor(word)
    assert(image?.endsWith('/' + word + '.webp'), word)
    images.add(image)
  }
  assert.equal(images.size, expected.size)
  for (const image of images) {
    const webp = readFileSync(root + '/public' + image)
    assert.equal(webp.toString('ascii', 8, 16), 'WEBPVP8X', image)
    assert(webp[20] & 0x10, 'Canal alpha absent · ' + image)
    assert.equal(webp.readUIntLE(24, 3) + 1, 800, image)
    assert.equal(webp.readUIntLE(27, 3) + 1, 600, image)
  }
  const pools = banks.map(bank => [bank.id, new Set(type1WordPool(bank))])
  const recordings = new Set()
  for (const [word, lessons] of expected) {
    assert.deepEqual(new Set(pools.filter(([, pool]) => pool.has(word)).map(([id]) => id)), lessons, word)
    const mp3 = soutienAudioFor(word)
    assert.match(mp3, /^\/lib\/audio\/vocabulaire\/.+\.mp3$/u, word)
    assert.equal(decodeURIComponent(new URL(soutienAudioAbsoluteUrl(mp3)).pathname), mp3, word)
    assert(statSync(root + '/public' + mp3).size > 500, word)
    assert(!recordings.has(mp3), word)
    recordings.add(mp3)
  }
})

test('Les pluriels en s et en x muets conservent les sons et changent d’illustration', () => {
  const { soutienImageFor } = get('soutien/images')
  for (const word of ['brindille', 'papillote', 'étoile', 'flamant', 'gagnant', 'insecte', 'châtaigne', 'gâteau', 'cadeau']) {
    const plural = word + (word.endsWith('eau') ? 'x' : 's')
    assert.deepEqual(wordReading(word).item.phonemes, wordReading(plural).item.phonemes, word)
    assert(soutienImageFor(word), word)
    assert(soutienImageFor(plural), plural)
    assert.notEqual(soutienImageFor(word), soutienImageFor(plural), word)
  }
})

test('Les mots illustrés d’Alphabétisation privilégient deux syllabes, puis trois, sans doublon', () => {
  for (const bank of banks) {
    for (const seed of [1, 42, 199]) {
      const entries = generateAlphaLetterKind('mots', bank, 9, createRng(seed), 'facile').items[0].vocabEntries
      assert.equal(new Set(entries.map(e => e.imageSrc)).size, entries.length, bank.id)
      const lengths = entries.map(e => syllabifyFr(e.label).length)
      assert.equal(entries.length, 9, bank.id)
      if (bank.id === 'x-gz') {
        assert(lengths.every(n => n >= 2 && n <= 4))
      } else {
        assert(lengths.every(n => n === 2 || n === 3), bank.id)
        assert(lengths.filter(n => n === 2).length >= 5, bank.id)
      }
    }
  }
})

test('Les leurres de voyelles proposent des graphies complexes sans le son cible ailleurs dans le mot', () => {
  const contrasts = { a: ['an', 'au'], i: ['in', 'ain'], y: ['y'], o: ['ou', 'on'],
    u: ['ou', 'eu', 'au'], e: ['en', 'eau', 'ei'] }
  for (const [id, spellings] of Object.entries(contrasts)) {
    const bank = soutienBankById(id)
    for (const kind of ['ecouter', 'ecouter-image']) {
      for (const seed of [1, 12, 42, 199]) {
        const [item] = generateAlphaLetterKind(kind, bank, 9, createRng(seed), 'facile').items
        const negatives = item.options.filter(word => !item.labels.includes(word))
        assert.equal(negatives.length, 4, id)
        for (const word of negatives) assert(!wordHasLessonSound(word, bank), word)
        for (const spelling of spellings) {
          assert(negatives.some(word => wordReading(word).groups.some(g => g.sound && g.spelling === spelling)),
            id + ' · ' + spelling + ' · ' + negatives.join(', '))
        }
      }
    }
  }
  for (const [id, word] of [['i', 'piscine'], ['i', 'infirmier'], ['o', 'cochon'], ['a', 'maman']]) {
    assert(wordHasLessonSound(word, soutienBankById(id)), word)
    assert(!otherWords(soutienBankById(id)).includes(word), word)
  }
})

test('Y oppose la voyelle de pyramide au son ill de crayon dans les deux domaines', () => {
  const y = soutienBankById('y')
  assert(lessonWordsBySound(y).includes('pyramide'))
  assert(!lessonWordsBySound(y).includes('tuyau'))
  for (const word of ['crayon', 'noyau', 'voyage']) assert(otherWords(y).includes(word), word)
  for (const word of otherWords(y)) {
    assert(wordReading(word).groups.some(g => g.spelling === 'y' && g.sound === '/j/'), word)
    assert(!wordHasLessonSound(word, y), word)
  }
  for (const generate of [generateAlphaLetterKind, genKind]) {
    for (const kind of ['ecouter', 'ecouter-image']) {
      for (const seed of [1, 29, 43, 103]) {
        const [item] = generate(kind, y, 9, createRng(seed), 'facile').items
        assert.equal(item.options.length, 9)
        assert.equal(item.labels.length, 5)
        assert(item.optionAudioSrcs.every(Boolean))
        for (const word of item.options) {
          const sound = item.labels.includes(word) ? '/i/' : '/j/'
          assert(wordReading(word).groups.some(g => g.spelling === 'y' && g.sound === sound), word)
        }
      }
    }
  }
})

test('E regroupe e prononcé, eu, œ et œu et ignore les e muets', () => {
  const bank = soutienBankById('e')
  for (const word of ['cheval', 'jeu', 'beurre', 'œuf', 'œil', 'cœur', 'coeur']) {
    assert(wordHasLessonLetter(word, bank), word)
    assert(wordHasLessonSound(word, bank), word)
  }
  for (const word of ['blanche', 'érable', 'table', 'balle', 'tasse', 'école', 'mère', 'elle']) {
    assert(!wordHasLessonSound(word, bank), word)
  }
  assert.deepEqual(syllabifyFr('blanche'), ['blanche'])
  assert.deepEqual(syllabifyFr('érable'), ['é', 'rable'])
  assert.equal(countLessonPhonemeInText('Le cheval regarde une fleur blanche.', bank), 4)
  for (const word of lessonWordsBySound(bank)) {
    assert(wordHasLessonLetter(word, bank), word)
    if (word !== 'je') assert(!wordReading(word).item.groups.endsWith(' e'), word)
  }
})

test('Le comptage oral distingue les voyelles et les groupes complexes dans les phrases', () => {
  const count = (id, text) => countLessonPhonemeInText(text, soutienBankById(id))
  assert.equal(count('i', 'Ici, un lapin mange du pain.'), 2)
  assert.equal(count('o', 'Le mouton monte sur le bateau.'), 1)
  assert.equal(count('a', 'Maman arrive au jardin.'), 3)
  for (const [id, groups] of Object.entries({ i: ['in', 'ain'], a: ['an', 'au'], o: ['ou', 'on'] })) {
    const bank = soutienBankById(id)
    const [item] = genKind('compter', bank, 9, createRng(77), 'facile').items
    const words = item.countSoundItems.flatMap(({ phrase }) => phrase.match(/\p{L}+/gu))
    for (const spelling of groups) {
      assert(words.some(w => !wordHasLessonSound(w, bank) && wordReading(w)?.groups.some(g => g.spelling === spelling)), spelling)
    }
  }
})

test('Une syllabe isolée utilise sa propre piste et garde le son de la leçon', () => {
  const { audioOrderChoices } = get('soutien/audio-order')
  const { soutienAudioFor } = get('soutien/audio')
  for (const bank of banks) {
    const choices = audioOrderChoices(bank, 'associer-syllabe')
    if (bank.id !== 'x-gz') assert(choices.length >= 4, bank.id)
    assert.equal(new Set(choices.map(c => c.audioSrc)).size, choices.length)
    for (const clip of choices) {
      assert.equal(clip.audioSrc, soutienAudioFor(clip.word), clip.word)
      assert(wordHasLessonLetter(clip.word, bank), clip.word)
    }
    const page = generateAlphaLetterKind('associer-syllabe', bank, 2, createRng(4), 'facile')
    assert.equal(page.items.length, Math.min(2, Math.floor(choices.length / 4)))
  }
  assert(!audioOrderChoices(soutienBankById('s-z'), 'associer-syllabe').some(c => c.word === 'si'))
})


test('Les 40 sons proposent cinq cartes mémo et douze autres mots avec images et audios', () => {
  const { soundMemoBatch } = get('soutien/sound-memo')
  for (const bank of banks) {
    const { rows } = soundMemoBatch(bank).items[0].soundMemo
    const memo = new Set(rows.map(row => row.word.toLowerCase()))
    assert.equal(memo.size, 5, bank.id)
    assert(rows.every(row => row.imageSrc && row.wordStart >= 0), bank.id)
    for (const seed of [1, 42, 123]) {
      for (const generate of [genKind, generateAlphaLetterKind]) {
        const cards = generate('mots', bank, 12, createRng(seed), 'facile').items[0].vocabEntries
        assert.equal(cards.length, 12, bank.id)
        assert.equal(new Set(cards.map(card => card.imageSrc)).size, 12, bank.id)
        assert.equal(new Set(cards.map(card => card.label)).size, 12, bank.id)
        for (const { label, imageSrc, audioSrc } of cards) {
          assert(imageSrc && audioSrc && !memo.has(label.toLowerCase()), bank.id + ' · ' + label)
        }
      }
    }
  }
})
