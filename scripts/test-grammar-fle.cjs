const assert = require('node:assert/strict')
const { test } = require('node:test')
const fs = require('node:fs')
const { createHash } = require('node:crypto')
const React = require('react')
const { renderToStaticMarkup } = require('react-dom/server')
const { root, load } = require('./gattegno-loader.cjs')
const { libelleMot } = load(root + '/src/fle/vocabulaire/articles')
const { courses, fleSheets, parts, choices, sequence } = load(root + '/src/grammaire/theory/fle/course')
const { isPilotPage, pilotPages, people, registration, shortCourse } = load(root + '/src/fle/enchante/inscription')
const { identityOrder, identitySection, classList } = load(root + '/src/fle/vocabulaire/identite')
const { isFamilyPage, familyViews, familyAudio, isLexicon, portraits, portrait } = load(root + '/src/fle/vocabulaire/famille')
const { thematicUnits, themeOrder } = load(root + '/src/fle/vocabulaire/themes')
const { healthUnits, healthPages, isHealthPage } = load(root + '/src/fle/health-units')
const extraOpenings = require('../src/fle/parcours/situations.json')
const dossierOnlyA1 = ['a1-l21', 'a1-l22', 'a1-l23', 'a1-l24']
const enrichedTopics = ['fle-a1-l01','fle-a1-l02','fle-a1-l10', ...Object.keys(require('../src/fle/parcours/lecons.json')).map(n => 'fle-a1-l'+n.padStart(2,'0'))]
const { FlePage } = load(root + '/src/grammaire/theory/fle/FlePage')

test('Le plan, le menu et les fiches suivent les mêmes leçons', () => {
  const plan = fs.readFileSync(root + '/docs/grammaire/plan-refonte-fle.md', 'utf8')
  const headings = Array.from(plan.matchAll(/^### (\d+\. .+)$/gm), m => m[1])
  assert.deepEqual(headings, courses.map(l => l.n + '. ' + l.title))
  const { fleTopics } = load(root + '/src/fle/catalog')
  const followUp = fs.readFileSync(root + '/docs/grammaire/taches-refonte-fle.md', 'utf8')
  const items = Array.from(followUp.matchAll(/^- \[[ x]\] \*\*(A[12]\.\d+ · .+?)\*\*/gm), m => m[1])
  assert.deepEqual(items, courses.map(c => c.level + '.' + c.n + ' · ' + c.title))
  assert.deepEqual(fleTopics.filter(t => t.domain !== 'fle-b1').map(t => [t.id, t.label]),
    courses.map(c => ['fle-' + c.id, c.n + '. ' + c.title]))
  assert.deepEqual(parts.map(p => p.label), ['Présentation', 'Vocabulaire', 'Grammaire', 'Communication'])
  for (const [level, count] of [['A1', 24], ['A2', 24]]) {
    assert.deepEqual(courses.filter(l => l.level === level).map(l => l.n), Array.from({ length: count }, (_, i) => i + 1))
  }
  assert.deepEqual(courses.flatMap(l => l.sheets), fleSheets)
  assert.equal(new Set(fleSheets.map(s => s.id)).size, 55)
  for (const l of courses) {
    assert.ok(l.sheets.length)
    const order = sequence(l).map(s => s.page)
    assert.deepEqual(order.filter(isPilotPage), l.id === 'a1-l01' ? Object.keys(pilotPages) : [])
    assert.deepEqual(order.filter(isHealthPage), healthUnits[l.id] ? Object.keys(healthPages) : [])
    assert.deepEqual(order.filter(page => !isPilotPage(page) && !isHealthPage(page)), [
      'guide', ...(l.id === 'a1-l01' ? identityOrder : themeOrder[l.id] ?? []), ...familyViews(l.id), 'words', 'images', ...l.sheets.flatMap(() => ['theory', 'scenes', 'text', 'write']), 'dialogue', 'task',
    ])
    assert.equal(new Set(l.words.map(w => w[0])).size, 3)
    assert.equal(new Set(l.words.map(w => w[1])).size, 3)
    for (const s of l.sheets) {
      assert.equal(s.level, l.level)
      assert.equal(s.lesson, l.title)
      assert.equal(s.n, l.n)
      for (const url of [s.image, ...l.words.map(w => w[1])]) {
        assert.ok(url.startsWith('/lib/images/'))
        assert.ok(fs.statSync(root + '/public' + url).size > 200, url)
      }
    }
  }
})

test('Les en-têtes des fiches, des corrigés et des dossiers suivent le numéro du menu', () => {
  const { unitTitles, plan } = load(root + '/src/fle/dossier/parcours')
  const { Dossier } = load(root + '/src/fle/dossier/Dossier')
  const { lessonBank } = load(root + '/src/fle/enchante/bank')
  const { EncounterPage } = load(root + '/src/fle/enchante/EncounterPage')
  for (const lesson of courses) {
    const topic = 'fle-' + lesson.id
    const expected = lesson.level + '.' + lesson.n
    function check(component, props) {
      for (const correction of [false, true]) {
        const html = renderToStaticMarkup(React.createElement(component, { ...props, correction }))
        const headers = [...html.matchAll(/<header[^>]*>(.*?)<\/header>/gs)]
        assert.ok(headers.length, topic)
        for (const [, content] of headers) {
          const header = content.replace(/<[^>]*>/g, ' ').trim()
          const match = header.match(/^(?:FLE )?(A[12])(?: · |\.)(\d+)\b/)
          assert.equal(match && match[1] + '.' + match[2], expected, topic + ' · ' + header)
        }
      }
    }
    for (const step of sequence(lesson)) check(FlePage, { lesson, ...step, variant: 0 })
    const options = { part: 'all' }
    for (const [unit] of unitTitles(topic) ?? [[lesson.id]]) {
      for (const step of plan(lesson, unit, options)) {
        check(Dossier, { lesson, face: { ...step, unit, options } })
      }
    }
    const bank = lessonBank(topic)
    if (healthUnits[lesson.id]) assert.ok(bank, topic)
    if (bank) {
      const selection = bank.drawSelection('task', 42)
      for (const skill of ['CO', 'CE', 'PO', 'PE']) {
        check(EncounterPage, { draw: { topic, exercise: 'task', skill, selection, seed: 42, avoir: false } })
      }
    }
  }
})

test('Les scènes FLE ont chacune un fichier individuel, une source distincte et une description', () => {
  const directory = '/lib/images/grammaire/fle/'
  const { originaux: originals, reemplois } = require(root + '/docs/grammaire/illustrations-fle.json')
  const gallery = new Map(require(root + '/src/gallery/catalog.generated.json')
    .map(entry => [entry.src, entry]))
  const files = new Set()
  const reused = new Set()
  const hashes = new Set()
  const counts = { A1: 0, A2: 0 }
  for (const sheet of fleSheets) {
    const visuals = [sheet, ...sheet.exemples]
    counts[sheet.level] += visuals.length
    if (sheet.level === 'A2') {
      assert.equal(visuals.length, 3, sheet.id)
      for (const example of sheet.exemples) assert.equal(example.quantite, 1, example.image)
    }
    for (const [i, { image, alt }] of visuals.entries()) {
      const name = sheet.id + (i ? '-usage-' + i : '-decouverte')
      assert.ok(alt.trim().split(/\s+/).length >= 3, image)
      const bytes = fs.readFileSync(root + '/public' + image)
      assert.equal(bytes.toString('ascii', 8, 12), 'WEBP', image)
      const hash = createHash('sha256').update(bytes).digest('hex')
      hashes.add(hash)
      assert.equal(gallery.get(image)?.bytes, bytes.length, image)
      if (dossierOnlyA1.some(id => sheet.id.startsWith(id + '-'))) {
        // Le dossier réutilise des cartes existantes avec une description propre à la leçon.
        assert.deepEqual(reemplois[name], { image, sha256WebP: hash }, name)
        assert.ok(gallery.get(image)?.label.trim(), image)
        reused.add(name)
      } else {
        assert.equal(image, directory + name + '.webp')
        assert.equal(bytes.toString('ascii', 12, 16), 'VP8X', image)
        assert.ok(bytes[20] & 0x10, 'Fond transparent attendu pour ' + image)
        assert.equal(gallery.get(image)?.label, alt, image)
        assert.match(originals[name] ?? '', /^[a-f0-9]{64}$/, name)
        files.add(name)
      }
    }
  }
  assert.deepEqual(counts, { A1: 94, A2: 72 })
  assert.equal(files.size, 151)
  assert.equal(reused.size, 15)
  assert.deepEqual(new Set(Object.keys(reemplois)), reused)
  assert.deepEqual(new Set(Object.keys(originals)), files)
  assert.equal(new Set(Object.values(originals)).size, files.size, 'Un PNG original par scène')
  assert.equal(hashes.size, files.size + reused.size, 'Un WebP différent par scène')
})

test('Les QCM ont trois choix distincts et chaque clé suit les permutations', () => {
  for (const s of fleSheets) {
    assert.equal(s.qcm.length, 3)
    assert.equal(s.contextes.length, 3)
    assert.equal(s.production.length, 2)
    for (const row of s.qcm) assert.equal(row[0].split('…').length, 2, row[0])
    for (const row of [...s.qcm, s.phrases]) {
      assert.equal(row.length, 4)
      assert.equal(new Set(row.slice(1)).size, 3)
      const positions = new Set()
      for (const seed of [0, 1, 2]) {
        const { answer, options } = choices(row, seed)
        assert.equal(answer, row[1])
        positions.add(options.indexOf(answer))
      }
      assert.deepEqual(positions, new Set([0, 1, 2]))
    }
  }
})

test('Les dossiers élèves ne contiennent ni script, ni corrigé ni balises éditoriales', () => {
  for (const lesson of courses) {
    for (const { page, sheet } of sequence(lesson).slice(1)) {
      for (const correction of [false, true]) {
        const html = renderToStaticMarkup(React.createElement(FlePage, { page, sheet, lesson, correction, variant: 2 }))
        if (page === 'theory') {
          assert.equal((html.match(/<article/g) ?? []).length, 2)
          assert.equal((html.match(/<h2/g) ?? []).length, 1)
          assert.match(html, /data-fle-face="1".*Je découvre.*Je comprends.*data-fle-face="2".*Je forme.*J’utilise.*Je vérifie.*Pourquoi.*Attention !.*Je retiens/s)
          assert.equal((html.match(/<li>/g) ?? []).length, 3)
          assert.equal(sheet.reperes.length, 3)
          assert.ok(sheet.exemples.length >= 2)
          assert.equal(new Set(sheet.exemples.map(e => e.image)).size, sheet.exemples.length)
          for (const { image, alt, reponse } of sheet.exemples) {
            assert.ok(fs.statSync(root + '/public' + image).size > 200 && alt.length && reponse.length)
          }
          assert.ok(sheet.formes.every(row => row.length === sheet.colonnes.length))
          assert.ok(sheet.verification.length === 3 && sheet.verification.every(Boolean))
          assert.doesNotMatch(html.replace(/<[^>]*>/g, ''), /[{}]/)
        }
        if (page === 'task') {
          assert.equal((html.match(/<section/g) ?? []).length, 4)
          if (correction) assert.ok(html.includes('Exemple possible'))
        }
        const text = html.replace(/<[^>]*>/g, '')
        assert.ok(!text.includes(lesson.audio))
        assert.doesNotMatch(text, /\[|\]|undefined/)
        if (!correction) assert.doesNotMatch(text, /✓|Corrigé|Exemple possible|Message à lire à voix haute/)
        if (correction && ['images', 'text', 'scenes', 'dialogue'].includes(page)) {
          assert.equal((text.match(/✓/g) ?? []).length, page === 'dialogue' ? lesson.sheets.length : 3)
        }
      }
    }
  }
})

test('Chaque mot écouté correspond à la transcription de la banque de vocabulaire', () => {
  const catalog = require(root + '/public/audio-catalog/vocabulaire.json')
  const normalize = text => text.toLowerCase().replace(/^(la |les |le |l’)/, '').normalize('NFD').replace(/[^a-z]/g, '')
  const words = courses.flatMap(l => l.words).filter(([, , url]) => url)
  for (const lesson of courses.filter(l => l.level === 'A2')) {
    for (const [word, , url] of lesson.words) assert.ok(url, lesson.id + ' · ' + word)
  }
  assert.ok(words.length >= 123)
  assert.equal(Object.values(familyAudio).flat().length, 24)
  for (const [word, , url] of [...words, ...Object.values(familyAudio).flat()]) {
    assert.ok(fs.statSync(root + '/public' + url).size > 500, url)
    assert.ok(catalog[url].transcripts.some(t => normalize(t.text) === normalize(word)), word)
  }
})

test('A1.1 · lexiques, fiches, exercices et illustrations au travail', () => {
  const lesson = courses.find(l => l.id === 'a1-l01')
  assert.deepEqual(identityOrder.map(identitySection), [
    ...Array(10).fill('Vocabulaire'), ...Array(5).fill('Fiche'), ...Array(8).fill('Exercice'),
  ])
  const manifest = require(root + '/docs/grammaire/implementation/metiers-identite-a1.json').supports
  assert.deepEqual(new Set(classList.map(p => p.picture)), new Set(manifest.map(row => row.src)))
  assert.equal(new Set(manifest.map(row => row.sha256Original)).size, 6)
  const gallery = require(root + '/src/gallery/catalog.generated.json')
  for (const { src, alt } of manifest) {
    const bytes = fs.readFileSync(root + '/public' + src)
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP')
    assert.ok(bytes[20] & 0x10, src)
    assert.equal(gallery.find(item => item.src === src)?.label, alt)
  }
  for (const page of identityOrder) {
    const render = correction => renderToStaticMarkup(React.createElement(FlePage, { lesson, page, sheet: lesson.sheets[0], correction, variant: 0 }))
    const student = render(false)
    const key = render(true)
    assert.doesNotMatch(student, /Corrigé|undefined|class="fv-blank">[^<]/)
    for (const [,src] of student.matchAll(/<img[^>]* src="([^"]+)"/g)) {
      assert.ok(fs.statSync(root + '/public' + src).size > 500, src)
      assert.ok(key.includes(src), src)
    }
    if (['jobWords', 'jobQuiz'].includes(page)) for (const p of classList) assert.ok(student.includes(p.picture))
    if (identitySection(page) === 'Vocabulaire') {
      assert.equal(student, key)
      assert.doesNotMatch(student, /fv-blank|Écris|Complète|Choisis/)
    } else {
      assert.match(key, /Corrigé/)
      assert.match(student, /class="fv-blank"><\/span>/)
      assert.doesNotMatch(key, /class="fv-blank"><\/span>/)
    }
  }
})

test('A1.2, A1.3, A1.12 et A1.15 · dix pages de vocabulaire, cinq fiches et treize exercices avec corrigés séparés', () => {
  const steps = courses.flatMap(lesson => sequence(lesson).filter(s => isFamilyPage(s.page)).map(s => ({ ...s, lesson })))
  assert.equal(steps.length, 28)
  assert.deepEqual(steps.map(s => s.page).sort(), [
    'familyWords', 'kinWords', 'circleWords', 'faceWords', 'looksWords', 'statusWords', 'lifeWords',
    'clothingWords', 'outsideWords', 'detailsWords',
    'familySheet', 'kinSheet', 'faceSheet', 'outfitSheet', 'askSheet',
    'familyTree', 'kinLinks', 'circleClues', 'matchPortraits', 'labelFace', 'familyLinks', 'presentFamily',
    'lifeClues', 'clothingQuiz', 'outsideQuiz', 'detailsQuiz', 'findOutfit', 'describeGuest',
  ].sort())
  const manifest = require(root + '/docs/grammaire/implementation/portraits-famille-a1.json').supports
  const { familyCards, scenes } = load(root + '/src/fle/vocabulaire/famille-cartes')
  const all = new Set([...Object.keys(portraits).map(portrait), ...familyCards.map(c => c.image), scenes.engagement])
  assert.equal(new Set(manifest.map(row => row.sha256Original)).size, 29)
  assert.deepEqual(new Set([...all].filter(path => path.includes('/fle/famille/'))), new Set(manifest.map(row => row.src)))
  // Les 28 pages de l’album conservent les portraits individuels et les repères du visage.
  const cards = new Set(manifest.filter(row => row.categorie === 'Cartes de vocabulaire').map(row => row.src))
  assert.deepEqual(cards, new Set(Object.values(scenes)))
  const paths = new Set([...all].filter(src => !cards.has(src)))
  const lexiconImages = new Set()
  const practiceImages = new Set()
  const labels = []
  const gallery = require(root + '/src/gallery/catalog.generated.json')
  for (const { src, alt } of manifest) {
    const bytes = fs.readFileSync(root + '/public' + src)
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP')
    assert.ok(bytes[20] & 0x10, src)
    assert.equal(gallery.find(item => item.src === src)?.label, alt)
  }
  for (const { lesson, page, sheet } of steps) {
    const render = correction => renderToStaticMarkup(React.createElement(FlePage, { lesson, page, sheet, correction, variant: 0 }))
    const student = render(false)
    const key = render(true)
    const images = html => [...html.matchAll(/<img [^>]*src="([^"]+)"/g)].map(m => m[1])
    assert.ok(images(student).length && images(student).every(path => paths.has(path)), page)
    assert.deepEqual(images(student), images(key))
    for (const src of images(student)) (isLexicon(page) ? lexiconImages : practiceImages).add(src)
    if (isLexicon(page)) {
      labels.push(student.replace(/<[^>]+>/g, ' ').toLowerCase())
      assert.equal(student, key)
      assert.doesNotMatch(student, /fv-blank|Corrigé|Écris|Complète|Choisis/)
    } else {
      assert.match(key, /Corrigé/)
      assert.match(student, /class="fv-blank"><\/span>/)
      assert.doesNotMatch(student, /class="fv-blank">[^<]/)
      assert.doesNotMatch(key, /class="fv-blank"><\/span>/)
    }
  }
  assert.deepEqual(lexiconImages, paths)
  assert.deepEqual(practiceImages, paths)
  for (const { word } of familyCards) assert.ok(labels.some(line => line.includes(libelleMot(word))), word)
})

test('A1.2 · la fiche et le QCM reprennent les portraits de la famille de Mila', () => {
  const bank = load(root + '/src/fle/enchante/bank').lessonBank('fle-a1-l02')
  const { rows } = bank.opening('words', false)
  assert.deepEqual(bank.opening('images', false).rows, rows)
  const expected = new Map([
    ['le grand-père', 'jean'], ['la grand-mère', 'rosa'], ['le père', 'marc'],
    ['la mère', 'nina'], ['le frère', 'leo'], ['la sœur', 'ines'],
  ])
  assert.ok(rows.every(index => expected.has(bank.images[index].word)))
  for (const [word, person] of expected) {
    const index = bank.images.findIndex(card => card.word === word)
    assert.equal(bank.images[index].image, portrait(person))
    const options = bank.pictureOptions({ exercise: 'images', seed: 42 }, index)
    assert.equal(new Set(options.map(option => option.image)).size, 3)
    assert.ok(options.every(option => expected.has(option.word)))
    assert.equal(options.filter(option => option.word === word).length, 1)
  }
})

test('A1.2 · les 50 mots conservent leur position, leur piste et trois choix illustrés distincts', () => {
  const bank = load(root + '/src/fle/enchante/bank').lessonBank('fle-a1-l02')
  const previous = require('../src/fle/parcours/mots.json')[2]
  const { FamilyPicture } = load(root + '/src/fle/vocabulaire/FamilyPicture')
  assert.equal(bank.images.length, 50)
  for (const [index, entry] of bank.images.entries()) {
    assert.equal(entry.word.replace(/^(?:la |les |le |l’)/, ''), previous[index][0])
    assert.equal(entry.audio, previous[index][2])
    assert.doesNotMatch(entry.image, /images\/vocabulaire/)
    for (const exercise of ['images', 'scenes']) {
      for (let seed = 0; seed < 6; seed++) {
        const options = bank.pictureOptions({ exercise, seed }, index)
        const display = options.map(card => renderToStaticMarkup(React.createElement(FamilyPicture, card)))
        assert.equal(new Set(display).size, 3, entry.word)
        assert.ok(options.every(o => o.group === entry.group))
        assert.equal(options.filter(o => o === entry).length, 1)
      }
    }
  }
})

test('Les fiches de famille et de sport réservent les cartes des autres thèmes au choix manuel', () => {
  const { lessonBank } = load(root + '/src/fle/enchante/bank')
  const { wordBank } = load(root + '/src/fle/dossier/parcours')
  const { familyAlbum } = load(root + '/src/fle/vocabulaire/famille-cartes')
  for (const [id, count] of [['a1-l02', 20], ['a1-l19', 33]]) {
    const lesson = courses.find(c => c.id === id)
    const bank = lessonBank('fle-' + id)
    const active = id === 'a1-l02' ? familyAlbum : bank.images.filter(c => c.group === id)
    assert.equal(active.length, count)
    assert.deepEqual(bank.images.slice(0, count), active)
    const excluded = new Set(bank.images.slice(count).map(c => c.word))
    assert.ok(wordBank(lesson, id).every(c => !excluded.has(c.word)), id)
    for (const exercise of ['words', 'images', 'scenes']) {
      const manual = { rows: [count, 48, 49] }
      assert.deepEqual(bank.drawSelection(exercise, 1, manual), manual)
      for (let seed = 1; seed <= 30; seed++) {
        const { rows } = bank.drawSelection(exercise, seed)
        assert.equal(new Set(rows).size, 3)
        assert.ok(rows.every(i => i < count), id + ' ' + exercise)
      }
    }
  }
})

test('Les prolongements de chaque leçon existent dans la bonne compétence et au bon niveau', () => {
  const path = root + '/src/grammaire/theory/fle/'
  const { communicationChoices, grammarChoices, skills, listeningTracks } = load(path + 'banks')
  const supports = load(path + 'supports.json')
  const drills = load(path + 'entrainements.json')
  assert.deepEqual(Object.keys(supports).sort(), courses.map(c => c.id).sort())
  assert.deepEqual(Object.keys(drills).sort(), fleSheets.map(s => s.id).sort())
  const seen = new Set()
  for (const course of courses) {
    for (const skill of Object.keys(skills)) {
      const choices = communicationChoices(course, skill)
      assert.ok(choices.length >= 2, course.id + skill)
      assert.deepEqual(choices.map(c => c.key), supports[course.id][skill])
      for (const choice of choices) {
        assert.ok(!seen.has(choice.key), choice.key)
        seen.add(choice.key)
        assert.equal(choice.support.level, course.level)
        if (skill === 'CO') {
          assert.ok(listeningTracks(choice.support).length > 0)
          for (const src of listeningTracks(choice.support)) {
            assert.ok(fs.statSync(root + '/public' + src).size > 500, src)
          }
        } else {
          const unit = choice.support.bank.units.find(u => u.id === choice.support.id)
          assert.ok(unit)
          for (const img of unit.imageSupports ?? []) assert.ok(fs.statSync(root + '/public' + img.src).size > 500)
        }
      }
    }
    for (const sheet of course.sheets) {
      const choices = grammarChoices(sheet)
      assert.deepEqual(choices.map(c => c.key), drills[sheet.id])
      for (const { bank, type } of choices) {
        assert.equal(bank.activityId, type.id)
        assert.equal(bank.level, course.level)
        assert.ok(bank.units.length >= 6)
      }
    }
  }
  for (const skill of Object.keys(skills)) {
    const rows = communicationChoices('B1', skill)
    assert.ok(rows.length)
    assert.ok(rows.every(row => row.support.level === 'B1'))
  }
})

test('Les banques d’entraînement FLE ont 50 questions distinctes des exemples', () => {
  const { assertGrammarBank } = load(root + '/src/grammaire/curriculum/validation')
  const { flePracticeBanks } = load(root + '/src/grammaire/curriculum/fle-practice')
  assert.equal(flePracticeBanks.length, 21)
  for (const bank of flePracticeBanks) {
    assertGrammarBank(bank)
    assert.equal(bank.units.length, 50)
    const sheet = fleSheets.find(s => bank.activityId.endsWith('-' + s.id))
    const examples = new Set(sheet.qcm.map(row => row[0]))
    for (const unit of bank.units) assert.ok(!examples.has(unit.prompt.replace('___', '…')), unit.prompt)
  }
})

test('Les trois domaines FLE restent distincts et chaque choix génère une activité du bon niveau', () => {
  const { fleTopics, fleTypes } = load(root + '/src/fle/catalog')
  const { generateFle, fleResources } = load(root + '/src/fle/generate')
  const { defaultPage, topicsForDomain, exerciseTypeById } = load(root + '/src/math/catalog')
  const { buildWorksheets } = load(root + '/src/math/generate')
  assert.equal(fleTopics.length, 64)
  assert.equal(fleTypes.length, new Set(fleTypes.map(t => t.id)).size)
  for (const domain of ['grammaire', 'santé', 'vie-scolaire', 'société']) assert.ok(topicsForDomain(domain).length)
  for (const [domain, count] of [['fle-a1',24], ['fle-a2',24], ['fle-b1',16]]) {
    const topics = topicsForDomain(domain).filter(topic => topic.id.startsWith('fle-'))
    assert.equal(topics.length, count)
    const first = defaultPage(domain)
    assert.equal(first.topic, topics[0].id)
    const level = domain.slice(-2).toUpperCase()
    for (const topic of topics) {
      const types = fleTypes.filter(t => t.topic === topic.id)
      assert.deepEqual(types.slice(-4).map(t => t.skill), ['CO','CE','PO','PE'])
      if (domain !== 'fle-b1') {
        assert.deepEqual([...new Set(types.map(t => t.category))], ['Vocabulaire','Grammaire','Communication'])
        assert.equal(types.filter(t => t.kind === 'drill').length, types[0].lesson.sheets.length)
      }
      for (const type of types) {
        assert.equal(exerciseTypeById[type.id].topic, topic.id)
        const input = { ...first, topic: topic.id, exerciseType: type.id, count: type.preferredCount }
        if (type.kind === 'b1') {
          assert.equal(buildWorksheets([input], 16)[0].items[0].flePage.typeId, type.id)
        } else if (type.kind === 'page') {
          const pages = buildWorksheets([input], 16)
          if (load(root + '/src/fle/enchante/bank').lessonBank(type.topic) && type.page === 'task') {
            assert.deepEqual(pages.map(p => p.items[0].flePage.encounter.skill), ['CO', 'CE', 'PO', 'PE'])
          } else {
            assert.deepEqual(pages.map(p => p.items[0].flePage.face), type.page === 'theory' ? [1, 2] : [undefined])
          }
          for (const page of pages) {
            assert.equal(page.items.length, 1)
            assert.equal(page.items[0].flePage.typeId, type.id)
          }
          assert.equal(type.lesson.level, level)
        } else {
          const options = fleResources(type)
          assert.ok(options.length)
          for (const option of options) {
            const result = generateFle({ ...input, fleResourceKey: option.key }, 16)
            assert.ok(result.items.length && result.bankQuestionCap !== 0, option.key + ' ' + result.items[0]?.prompt)
            assert.equal(option.kind === 'grammar' ? option.bank.level : option.support.level, level)
            if (option.kind === 'grammar') assert.equal(result.items.length, 6, option.key)
            else if (option.support.kind === 'graded') assert.equal(result.items[0].grammar.id, option.support.id)
          }
        }
      }
    }
  }
})

test('FLE · toutes les banques thématiques sont reprises et la société suisse termine le niveau A2', () => {
  const { topicsForDomain, typesForTopic, firstTypeFor } = load(root + '/src/math/catalog')
  const { fleSourceDomain } = load(root + '/src/fle/domains')
  const { fleTypeAtLevel } = load(root + '/src/fle/curriculum')
  const ids = new Set()
  for (const domain of ['fle-a1', 'fle-a2', 'fle-b1']) {
    const topics = topicsForDomain(domain)
    const groups = new Set(topics.map(topic => fleSourceDomain(domain, topic.id)))
    assert.ok(!groups.has('santé') && !groups.has('vie-scolaire'))
    assert.equal(groups.has('société'), domain === 'fle-a2')
    assert.equal(new Set(topics.map(t => t.id)).size, topics.length)
    for (const topic of topics) {
      assert.equal(topic.domain, domain)
      if (topic.id.startsWith('fle-')) {
        for (const type of typesForTopic(topic.id)) if (/^(sante|vie-scolaire)-/.test(type.id)) ids.add(type.id)
        continue
      }
      const types = typesForTopic(topic.id).filter(type => fleTypeAtLevel(domain, type.id))
      assert.ok(types.length, domain + ' / ' + topic.id)
      assert.equal(firstTypeFor(domain, topic.id).id, types[0].id)
      for (const type of types) ids.add(type.id)
    }
  }
  const fromSubjects = ['santé', 'vie-scolaire', 'société'].flatMap(domain => topicsForDomain(domain))
  assert.deepEqual(ids, new Set(fromSubjects.flatMap(topic => typesForTopic(topic.id).map(type => type.id))))
  const society = topicsForDomain('société').map(topic => topic.id)
  assert.deepEqual(topicsForDomain('fle-a2').slice(-society.length).map(topic => topic.id), society)
})

test('FLE · la pagination de chaque banque conserve la position du bloc et le niveau du support', () => {
  const { defaultPage, exerciseTypeById } = load(root + '/src/math/catalog')
  const { buildWorksheets } = load(root + '/src/math/generate')
  const { BODY_GAME_TYPE } = load(root + '/src/sante/jeu-corps')
  const domain = 'fle-a2'
  const blocks = ['vie-scolaire-devoirs-lexique', BODY_GAME_TYPE, 'societe-cantons-ce'].map(exerciseType => {
    const type = exerciseTypeById[exerciseType]
    return { exerciseType, topic: type.topic, difficulty: 'facile', count: type.preferredCount ?? 1, columns: type.preferredColumns ?? 1 }
  })
  const pages = buildWorksheets([{ ...defaultPage(domain), ...blocks[0], extraBlocks: blocks.slice(1) }], 16)
  assert.ok(pages.every(page => page.domain === domain && page.configIndex === 0 && page.items.length))
  assert.deepEqual([...new Set(pages.flatMap(page => page.blocks.map(block => block.sourceBlockIndex)))], [0, 1, 2])
  const health = pages.flatMap(page => page.blocks).filter(block => block.exerciseType === BODY_GAME_TYPE)
  const support = health.flatMap(block => block.items).find(item => item.tcf?.kind === 'support')
  assert.equal(support.tcf.exercise.niveau, 'A1-A2')
})

test('Faire connaissance · les nationalités et les métiers ont leurs propres supports et corrigés', () => {
  const { fleTypes } = load(root + '/src/fle/catalog')
  const { generateFle } = load(root + '/src/fle/generate')
  const { lessonBank } = load(root + '/src/fle/enchante/bank')
  const { accordTopics, accordViews } = load(root + '/src/fle/enchante/accords')
  const { EncounterPage } = load(root + '/src/fle/enchante/EncounterPage')
  const initial = generateFle({ exerciseType: 'fle-a1-l01-words' }, 12).items[0].flePage.encounter
  const identity = lessonBank('fle-a1-l01')
  assert.deepEqual(initial.selection.rows.map(i => identity.images[i].word), ['la carte d’identité', 'l’alphabet', 'un badge'])
  for (const accord of accordTopics) {
    const bank = lessonBank('fle-a1-l01', accord)
    const types = fleTypes.filter(type => type.accord === accord)
    assert.deepEqual(types.map(type => type.page), accordViews)
    assert.equal(new Set(bank.pairs.map(entry => entry.word)).size, 50)
    for (const entry of bank.pairs) {
      assert.ok(fs.statSync(root + '/public' + entry.image).size > 500)
      assert.ok(fs.statSync(root + '/public' + entry.audio).size > 500)
    }
    for (const type of types) {
      const input = { domain: 'fle-a1', topic: type.topic, exerciseType: type.id }
      const draw = generateFle(input, 12).items[0].flePage.encounter
      assert.equal(draw.accord, accord)
      const next = bank.drawSelection(draw.exercise, 16, {}, draw.selection)
      assert.ok(next.rows.every(i => !draw.selection.rows.includes(i)))
      const pinned = generateFle({ ...input, fleSelection: next }, 42).items[0].flePage.encounter
      assert.deepEqual(pinned.selection, next)
      const render = correction => renderToStaticMarkup(React.createElement(EncounterPage, { draw, correction }))
      if (type.page === 'words') {
        assert.match(render(false), /Masculin.*Féminin/s)
      } else if (type.page === 'write') {
        assert.equal((render(true).match(/fle-solution/g) ?? []).length, 4)
      } else {
        assert.equal((render(true).match(/✓/g) ?? []).length, 3)
        assert.doesNotMatch(render(false), /✓/)
      }
      if (type.page === 'text') {
        const cases = bank.casesFor('text',draw.selection)
        assert.equal(cases.length,50)
        for(const [i,c] of cases.entries()) {
          const [prompt,answer,b,d] = bank.questionRow(draw,i)
          assert.equal(prompt.replace('…',answer),c.hint?c.hint+' → '+c.full:c.full)
          assert.equal(new Set([answer,b,d]).size,3)
        }
      }
      // Les séries sauvegardées sans révision restent rattachées à la paire d’origine.
      if (type.page === 'text') for (const [i, pair] of bank.pairs.entries()) {
        const [prompt, answer, other, plural] = bank.questionRow({ ...draw, selection:{rows:[i]} }, i)
        assert.equal(new Set([answer, other, plural]).size, 3)
        assert.equal(answer, prompt.startsWith('Il est') ? pair.feminine : pair.masculine)
      }
    }
  }
})

const enrichedA2 = Object.keys(require(root + '/src/fle/a2/lessons.json')).map(id => 'fle-' + id)
for (const topic of [...enrichedTopics, ...enrichedA2]) {
  const { lessonBank } = load(root + '/src/fle/enchante/bank')
  const bank = lessonBank(topic)
  test(topic + ' · les fiches courtes se renouvellent sans reprendre les lignes précédentes', () => {
    const { practiceRows, drawSelection, images } = bank
    for (const exercise of ['words', 'images', 'scenes', 'text', 'write', 'dialogue']) {
      for (const avoir of [false, true]) {
        assert.equal(new Set(practiceRows(exercise, avoir)).size, 50)
      }
      const initial = drawSelection(exercise, 1)
      const next = drawSelection(exercise, 2, {}, initial)
      assert.ok(next.rows.every(i => !initial.rows.includes(i)))
      const chosen = { rows: initial.rows.map((id, i) => i === 1 ? next.rows[0] : id) }
      assert.deepEqual(drawSelection(exercise, 99, chosen), chosen)
    }
    for (const entry of images) {
      assert.ok(fs.statSync(root + '/public' + entry.image).size > 500)
      assert.ok(fs.statSync(root + '/public' + entry.audio).size > 500)
    }
  })

  test(topic + ' · un même scénario sur quatre pages et des réponses réservées au corrigé', () => {
    const { message, supports, situation } = bank
    const readings = supports('CE')
    const situations = supports('task').map(doc => situation(doc.id))
    const { generateFle } = load(root + '/src/fle/generate')
    const { EncounterPage } = load(root + '/src/fle/enchante/EncounterPage')
    const opening = extraOpenings[Number(topic.match(/^fle-a1-l(\d+)$/)?.[1])]
    const count = topic === 'fle-a1-l01' ? 50 + people.length : opening ? 51 : 50
    assert.equal(new Set(readings.map(doc => doc.text)).size, count)
    assert.equal(new Set(readings.map(doc => message(doc.id).text)).size, count)
    if (opening) {
      assert.equal(bank.firstSituation, opening.id)
      assert.equal(situations[0].image, opening.image)
      assert.ok(fs.statSync(root + '/public' + opening.image).size > 500)
    }
    for (const doc of readings) {
      assert.equal(message(doc.id).id, doc.id)
      assert.equal(new Set(doc.questions.map(q => q[0])).size, 5)
      assert.equal(new Set(message(doc.id).questions.map(q => q[0])).size, people.some(p => p.id === doc.id) ? 5 : 4)
    }
    assert.equal(new Set(situations.map(scene => scene.image)).size, opening || topic === 'fle-a1-l01' ? 21 : 20)
    for (const scene of situations) {
      if (topic === 'fle-a1-l02') {
        assert.ok(fs.statSync(root + '/public' + scene.image).size > 500, scene.image)
        assert.ok(scene.alt.trim(), scene.id)
      }
      const selection = { id: scene.id, CE: [2, 0], CO: [0, 2] }
      const { items } = generateFle({ exerciseType: topic + '-task', fleSelection: selection }, 42)
      const draws = items.map(item => item.flePage.encounter)
      assert.deepEqual(draws.map(draw => draw.skill), ['CO', 'CE', 'PO', 'PE'])
      for (const draw of draws) {
        assert.equal(draw.topic, topic)
        assert.deepEqual(draw.selection, selection)
      }
      const render = correction => draws.map(draw => renderToStaticMarkup(React.createElement(EncounterPage, { draw, correction })))
      const student = render(false)
      assert.match(student[0], /<img.*<figcaption>.*<h3>1\./s)
      assert.doesNotMatch(student.join(''), /Message à lire deux fois|Exemple de dialogue|Exemple possible|undefined/)
      const answers = render(true)
      assert.match(answers[0], /Message à lire deux fois/)
      assert.match(answers[2], /Exemple de dialogue/)
      assert.match(answers[3], /Exemple possible/)
    }
  })
}

test('Achats · les productions isolées ont 50 sujets et gardent le contexte du support choisi', () => {
  const { lessonBank } = load(root + '/src/fle/enchante/bank')
  const bank = lessonBank('fle-a1-l10')
  for (const skill of ['PO', 'PE']) {
    const documents = bank.supports(skill)
    assert.equal(new Set(documents.map(doc => doc.id)).size, 50)
    for (const { id } of documents) {
      const scene = bank.situation(id)
      assert.equal(scene.id, id)
      assert.match(scene.writtenModel, /je voudrais|pourriez-vous/i)
      assert.deepEqual(bank.drawSelection(skill, 27, { id }), { id })
    }
  }
  const prior = bank.drawSelection('task', 8)
  const next = bank.drawSelection('task', 8, {}, prior)
  assert.notEqual(prior.id, next.id)
  assert.ok(bank.situation(next.id).image)
  assert.equal(bank.message(next.id).id, next.id)
  assert.equal(bank.reading(next.id).id, next.id)
})

test('A1 · chaque notion a ses propres phrases, sans doublons de calendrier', () => {
  const { lessonBank } = load(root + '/src/fle/enchante/bank')
  const lessons = courses.filter(course => enrichedTopics.includes('fle-' + course.id))
  assert.equal(lessons.length, 20)
  for (const course of lessons) {
    const topic = 'fle-' + course.id
    const bank = lessonBank(topic)
    assert.ok(bank, topic)
    const illustrated = bank.supports('task')
    assert.equal(illustrated.length, course.n === 1 ? 20 + people.length : extraOpenings[Number(course.id.slice(-2))] ? 21 : 20)
    for (const { id } of illustrated) {
      const scene = bank.situation(id)
      assert.ok(scene.alt.trim())
      assert.ok(fs.statSync(root + '/public' + scene.image).size > 500, scene.image)
    }
    if (['a1-l01', 'a1-l10'].includes(course.id)) continue
    const prompts = new Set()
    for (const { id } of course.sheets) {
      const source = lessonBank(topic, undefined, id)
      for (let i = 0; i < 50; i++) {
        const draw = { topic, sheetId: id, exercise: 'text', seed: i }
        const [prompt, answer, ...others] = source.questionRow(draw, i)
        const key = prompt.replace(/^\w+ · /, '')
        assert.ok(!prompts.has(key), id + ' · ' + key)
        prompts.add(key)
        assert.equal(new Set([answer,...others]).size, 3)
        assert.equal(prompt.split('…').length, 2)
        assert.deepEqual(source.questionRow({ ...draw, exercise: 'write' }, i), [prompt, answer, ...others])
      }
    }
    assert.equal(prompts.size, 50 * course.sheets.length)
    for (const { id } of bank.supports('PE')) {
      if (course.id !== 'a1-l02') {
        const message = bank.message(id)
        for (const [,answer] of message.questions) {
          assert.ok(message.text.includes(answer), id + ' · ' + answer)
        }
        const reading = bank.reading(id)
        for (const [,answer] of reading.questions) {
          assert.ok(reading.text.includes(answer.replace(/^(le |la |l’)/, '')), id + ' · ' + answer)
        }
      }
      const { writtenModel, oralModel, writing, roleA, roleB } = bank.situation(id)
      for (const text of [writtenModel, oralModel, writing, roleA, roleB, bank.message(id).text, bank.reading(id).text]) {
        assert.ok(text.trim() && !/undefined|[#@[\]]/.test(text), topic + ' · ' + text)
      }
    }
  }
})

test('A2 · les 24 leçons disposent de documents, de médias et de choix cohérents', () => {
  const { lessonBank } = load(root + '/src/fle/enchante/bank')
  const lessons = courses.filter(c => c.level === 'A2')
  const documents = new Set()
  const pictures = new Set()
  const messages = new Set()
  assert.equal(lessons.length, 24)
  for (const { id } of lessons) {
    const topic = 'fle-' + id
    const bank = lessonBank(topic)
    assert.ok(bank.firstWords.every(i => bank.images[i].group === 'illustrations'), topic)
    const opening = bank.situation(bank.firstSituation)
    for (const exercise of ['words', 'images', 'scenes']) {
      const first = bank.drawSelection(exercise, 3)
      assert.ok(first.rows.every(i => bank.images[i].group === 'illustrations'))
      const next = bank.drawSelection(exercise, 4, {}, first)
      assert.equal(new Set(next.rows.map(i => bank.images[i].group)).size, 1)
    }
    pictures.add(opening.image)
    messages.add(bank.message(opening.id).text)
    assert.equal(bank.message(opening.id).questions.length, 4)
    assert.equal(bank.reading(opening.id).questions.length, 5)
    documents.add(bank.reading(opening.id).text)
    assert.equal(new Set(bank.images.map(w => w.image)).size, 50)
    for (const { id } of bank.supports('task')) {
      const scene = bank.situation(id)
      assert.ok(scene.alt && fs.statSync(root + '/public' + scene.image).size > 500)
    }
    for (let i = 0; i < 50; i++) {
      const draw = { topic, seed: i, exercise: 'text' }
      const row = bank.questionRow(draw, i)
      assert.equal(row[0].split('…').length, 2)
      assert.equal(new Set(row.slice(1)).size, 3)
      assert.doesNotMatch(row.join(' '), /@[A-Z]|undefined/)
      assert.deepEqual(bank.questionRow({ ...draw, exercise: 'write' }, i), row)
      const options = bank.pictureOptions({ ...draw, exercise: 'scenes' }, i)
      assert.equal(new Set(options.map(o => o.image)).size, 3)
      assert.ok(options.includes(bank.images[i]))
      assert.ok(options.every(o => o.group === bank.images[i].group))
      assert.equal(new Set(bank.questionRow({ ...draw, exercise: 'dialogue' }, i).slice(1)).size, 3)
    }
  }
  assert.equal(documents.size, 24)
  assert.equal(pictures.size, 24)
  assert.equal(messages.size, 24)
})

for (const [level, directory, minimum] of [
  ['A1', '/lib/images/fle/parcours/', 46],
  ['A2', '/lib/images/grammaire/fle/parcours/a2-', 24],
]) test(level + ' · chaque dessin du parcours est distinct, transparent et référencé dans la galerie', () => {
  const { lessonBank } = load(root + '/src/fle/enchante/bank')
  const gallery = new Map(require('../src/gallery/catalog.generated.json').map(entry => [entry.src, entry]))
  const paths = new Set()
  const hashes = new Set()
  for (const { id } of courses.filter(c => c.level === level)) {
    const bank = lessonBank('fle-' + id)
    if (!bank) {
      assert.ok(dossierOnlyA1.includes(id), id)
      continue
    }
    for (const { image } of bank.images) paths.add(image)
    for (const { id } of bank.supports('task')) paths.add(bank.situation(id).image)
  }
  if (level === 'A2') {
    const { Dossier } = load(root + '/src/fle/dossier/Dossier')
    const scenes = require('../src/fle/a2/dossier-images.json')
    assert.deepEqual(Object.keys(scenes).sort(), courses.filter(c => c.level === level).map(c => c.id).sort())
    for (const [id, titles] of Object.entries(scenes)) {
      const lesson = courses.find(c => c.id === id && c.level === level)
      assert.ok(lesson, id)
      for (const [kind, part] of [['grammaire', 'grammaire'], ['oral', 'PO']]) {
        const src = `/lib/images/grammaire/fle/parcours/${id}-${kind}.webp`
        assert.ok(titles[kind], src)
        assert.equal(gallery.get(src)?.label, titles[kind], src)
        paths.add(src)
        const expected = {
          'a2-l01': 'savA2',
          'a2-l03': kind === 'grammaire' ? 'demenagementA2' : 'a2-l03',
          'a2-l04': 'sejourA2',
        }[id] ?? id
        const units = thematicUnits['fle-' + id] ?? [id]
        assert.ok(units.includes(expected), id)
        for (const unit of units) {
          const face = { unit, part, index: 0, count: 1, options: { part } }
          for (const correction of [false, true]) {
            const html = renderToStaticMarkup(React.createElement(Dossier, { lesson, face, correction }))
            assert.equal(html.includes('src="' + src + '"'), unit === expected, unit)
            assert.equal((html.match(/<img /g) || []).length, unit === expected ? 1 : 0, unit)
          }
        }
        for (const correction of [false, true]) {
          for (const page of kind === 'oral' ? ['dialogue', 'task'] : ['text', 'write']) {
            const props = { lesson, sheet: lesson.sheets[0], page, variant: 0, correction, focus: page === 'task' ? 'PO' : undefined }
            const activity = renderToStaticMarkup(React.createElement(FlePage, props))
            assert.ok(activity.includes('src="' + src + '"'), id + ' · ' + page)
          }
        }
      }
    }
    const words = Object.values(require('../src/fle/a2/words.json'))
    const images = new Set(words.map(([image]) => image))
    assert.equal(images.size, words.length)
    for (const image of images) {
      assert.ok(image.startsWith(directory + 'mot-'), image)
      assert.ok(paths.has(image), image)
    }
    for (const lesson of courses.filter(c => c.level === level)) {
      const cards = lesson.words
      assert.equal(new Set(cards.map(([, image]) => image)).size, cards.length, lesson.id)
      for (const [word, image] of cards) {
        assert.ok(image.startsWith(directory + 'mot-'), lesson.id + ' · ' + word)
        assert.ok(gallery.get(image)?.keywords.includes(word), word)
        paths.add(image)
      }
    }
  }
  for (const src of paths) {
    if (!src.startsWith(directory)) continue
    const data = fs.readFileSync(root + '/public' + src)
    assert.equal(gallery.get(src)?.bytes, data.length, src)
    assert.equal(data.toString('ascii', 8, 16), 'WEBPVP8X', src)
    assert.ok(data[20] & 0x10, src) // Canal alpha du conteneur WebP étendu.
    const hash = createHash('sha256').update(data).digest('hex')
    assert.ok(!hashes.has(hash), src)
    hashes.add(hash)
  }
  assert.ok(hashes.size >= minimum)
})

test('Chaque notion mène à une transformation et à une production distinctes du QCM', () => {
  const { ateliers } = load(root + '/src/fle/ateliers')
  const { lessonBank } = load(root + '/src/fle/enchante/bank')
  const { EncounterPage } = load(root + '/src/fle/enchante/EncounterPage')
  assert.deepEqual(Object.keys(ateliers).sort(), fleSheets.map(s => s.id).sort())
  assert.equal(new Set(Object.values(ateliers).map(a => a.action)).size, fleSheets.length)
  const answers = new Set()
  for (const sheet of fleSheets) {
    const topic = 'fle-' + sheet.course
    const bank = lessonBank(topic, undefined, sheet.id)
    if (dossierOnlyA1.includes(sheet.course)) {
      // Ces leçons proposent une fiche écrite dans FlePage, sans tirage EncounterPage.
      const lesson = courses.find(c => c.id === sheet.course)
      const render = correction => renderToStaticMarkup(React.createElement(FlePage, {
        lesson, sheet, page: 'write', correction, variant: 0,
      }))
      assert.ok(render(false).includes(sheet.production[0]), sheet.id)
      assert.doesNotMatch(render(false), /Exemple possible/)
      assert.equal((render(true).match(/Exemple possible/g) ?? []).length, 4)
      continue
    }
    for (let seed = 0; seed < 50; seed++) {
      const quiz = bank.drawSelection('text', seed).rows
      const writing = bank.drawSelection('write', seed).rows
      const all = [...quiz, ...writing]
      assert.equal(writing.length, 2)
      assert.equal(new Set(all).size, 5, sheet.id)
      const [prompt, answer] = bank.questionRow({ exercise: 'text', avoir: sheet.id === 'a1-l01-2', seed }, seed)
      const sentence = prompt.replace('…', answer)
      assert.ok(!answers.has(sentence), sheet.id + ' · ' + sentence)
      answers.add(sentence)
      if (sheet.level === 'A2') {
        // Les anciennes fiches combinaient cinq modèles et dix mots.
        // Vérifier maintenant les cinq actions réellement proposées.
        const cases = bank.casesFor('text', bank.drawSelection('text', seed))
        assert.equal(cases.length, 50, sheet.id)
        for (const key of ['full', 'source', 'production']) {
          assert.equal(new Set(all.map(i => cases[i][key])).size, 5, sheet.id)
        }
        assert.doesNotMatch(sentence, /%|je aille|\bde une? |à se reposer|stage pour demander un stage/)
      }
    }
    const old = { rows: [2, 7, 4, 17] }
    assert.deepEqual(bank.drawSelection('write', 0, old), old)
    const draw = { topic, sheetId: sheet.id, avoir: sheet.id === 'a1-l01-2', exercise: 'write',
      seed: 2, selection: bank.drawSelection('write', 2) }
    const render = correction => renderToStaticMarkup(React.createElement(EncounterPage, { draw, correction }))
    const student = render(false)
    assert.match(student, /À toi de répondre/)
    assert.doesNotMatch(student, /fle-solution|Exemple de réponse|undefined/)
    const teacher = render(true)
    assert.match(teacher, /Exemple de réponse/)
    assert.equal((teacher.match(/class="fle-solution"/g) ?? []).length, 4)
    assert.doesNotMatch(teacher, /\[|\]|undefined/)
  }
})

test('La sélection des banques évite les doublons et conserve les choix sauvegardés', () => {
  const { fleTopics, fleTypes } = load(root + '/src/fle/catalog')
  const { fleResources, generateFle } = load(root + '/src/fle/generate')
  const { lessonSupplements, supplementDefaults } = load(root + '/src/fle/grammar')
  const { applyType } = load(root + '/src/components/generator/page-helpers')
  const { defaultPage } = load(root + '/src/math/catalog')
  const { buildWorksheets } = load(root + '/src/math/generate')
  const { validGrammarRecipePages, freezeGrammarPages } = load(root + '/src/grammaire/curriculum/recipe')
  const former = require('../src/grammaire/theory/fle/anciens-entrainements.json')
  const drills = new Set()
  for (const drill of fleTypes.filter(t => t.kind === 'drill')) {
    const level = drill.lesson.level
    for (const entry of fleResources(drill)) drills.add(level + entry.key)
    for (const key of former[drill.sheet.id] ?? []) {
      assert.ok(!drills.has(level + key))
      assert.equal(fleResources(drill, key)[0].key, key)
      const result = generateFle({ ...defaultPage('fle-' + level.toLowerCase()), topic: drill.topic,
        exerciseType: drill.id, count: 6, fleResourceKey: key }, 13)
      assert.equal(result.items.length, 6)
    }
  }
  for (const topic of fleTopics) {
    const labels = new Set()
    const level = topic.domain.slice(-2).toUpperCase()
    for (const entry of lessonSupplements(topic.id)) {
      const key = [entry.category, entry.notion, entry.label].join('|')
      assert.ok(!labels.has(key), key)
      labels.add(key)
      if (entry.notion.startsWith('a')) assert.ok(fleSheets.some(s => s.id === entry.notion && topic.id === 'fle-' + s.course))
      assert.ok(!drills.has(level + entry.type.id), entry.type.id)
      const input = { ...defaultPage(topic.domain), ...applyType(entry.type), ...supplementDefaults(entry), topic: topic.id }
      const pages = buildWorksheets([input], 128)
      assert.ok(pages.length && pages.every(p => p.domain === topic.domain && p.items.length))
      if (entry.bank) {
        assert.equal(input.grammarLevel, level)
        assert.ok(pages[0].items[0].grammar, entry.type.id)
        assert.ok(validGrammarRecipePages(freezeGrammarPages([input], 128), 128))
      }
    }
  }
})

test('Les trois thèmes HarmoS se génèrent dans Soutien FR', () => {
  const { GRAMMAIRE_EXERCISE_TYPES } = load(root + '/src/grammaire/catalog')
  const { topicsForDomain, defaultPage } = load(root + '/src/math/catalog')
  const { applyType } = load(root + '/src/components/generator/page-helpers')
  const { typeChoicesForBlock } = load(root + '/src/components/generator/generator-derived')
  const { buildWorksheets } = load(root + '/src/math/generate')
  const topics = topicsForDomain('soutien-fr').filter(t => t.id.startsWith('gram-'))
  assert.equal(topics.length, 3)
  for (const type of GRAMMAIRE_EXERCISE_TYPES.filter(t => t.id.includes('harmos'))) {
    assert.ok(topics.some(t => t.id === type.topic))
    const input = { ...defaultPage('soutien-fr'), ...applyType(type) }
    assert.ok(typeChoicesForBlock('soutien-fr', input).some(t => t.id === type.id))
    const pages = buildWorksheets([input], 129)
    assert.ok(pages.length && pages.every(p => p.domain === 'soutien-fr' && p.items.length))
  }
})

test('Les quatre compétences restent accessibles dans le bon niveau, y compris les supports partagés', () => {
  const { fleTypes } = load(root + '/src/fle/catalog')
  const { generateFle } = load(root + '/src/fle/generate')
  const { communicationChoices } = load(root + '/src/grammaire/theory/fle/banks')
  const { grammarCoStatements } = load(root + '/src/grammaire/exercises/co-true-false')
  const { defaultPage } = load(root + '/src/math/catalog')
  const types = new Set()
  const pairs = new Set()
  let alternative = false
  for (const domain of ['fle-a1', 'fle-a2', 'fle-b1']) {
    const page = defaultPage(domain)
    for (const type of fleTypes.filter(t => t.topic === page.topic && t.kind === 'skill')) {
      for (const choice of communicationChoices(type.lesson, type.skill, true)) {
        const { support, source } = choice
        const key = source.type.id + ':' + support.level
        assert.ok(support.level.includes(domain.slice(-2).toUpperCase()), choice.key)
        if (pairs.has(key)) continue
        pairs.add(key)
        types.add(source.type.id)
        const config = { ...page, exerciseType: type.id, fleResourceKey: choice.key }
        const { items } = generateFle(config, 456)
        assert.ok(items.length && !items[0].prompt?.includes('indisponible'), choice.key)
        if (support.kind === 'graded') assert.equal(items[0].grammar.id, support.id)
        if (!alternative && support.kind === 'audio' && grammarCoStatements(support.entry.exercise).length) {
          const changed = generateFle({ ...config, grammarCoFormat: 'true-false' }, 456)
          assert.match(changed.instruction, /vrai/i)
          alternative = true
        }
      }
    }
  }
  assert.ok(alternative)
  assert.equal(types.size, 298)
})

test('Faire connaissance · les 20 dialogues A1 alternent 10 à 16 répliques et distinguent les versions audio', () => {
  const scenes = require('../src/fle/enchante/situations.json')
  const recordings = require('../src/fle/enchante/recordings.json')
  const { EncounterFields } = load(root + '/src/fle/enchante/EncounterFields')
  const { EncounterPage } = load(root + '/src/fle/enchante/EncounterPage')
  assert.equal(new Set(scenes.map(s => s.id)).size, 20)
  for (const [id, text] of Object.entries(recordings)) {
    assert.ok(scenes.some(s => s.id === id) && text.trim(), id)
    assert.ok(fs.statSync(root + '/public/lib/audio/fle/a1/enchante/' + id + '.mp3').size > 0)
  }
  const badges = people.map(p => registration(p).situation)
  for (const { id, oralModel } of [...scenes, ...badges]) {
    const lines = oralModel.split(' — ')
    assert.ok(lines.length >= 10 && lines.length <= 16 && lines.every(l => l.trim()), id)
    for (const exercise of ['PO', 'task']) {
      const draw = { topic: 'fle-a1-l01', exercise, skill: 'PO', selection: { id }, seed: 1 }
      const page = correction => renderToStaticMarkup(React.createElement(EncounterPage, { draw, correction }))
      const teacher = page(true)
      assert.doesNotMatch(page(false), /Exemple de dialogue|fle-turns/)
      assert.deepEqual(Array.from(teacher.matchAll(/<b>([AB])<\/b><span>/g), m => m[1]),
        lines.map((_, i) => i % 2 ? 'B' : 'A'), id)
      const controls = renderToStaticMarkup(React.createElement(EncounterFields, { compact: true, draw, onChange() {} }))
      assert.ok(controls.includes('Lire le dialogue complet'), id)
      assert.equal(controls.includes('<audio'), Boolean(recordings[id]), id)
      assert.equal(controls.includes('Version courte'), Boolean(recordings[id] && recordings[id] !== oralModel), id)
      for (const line of lines) {
        const escaped = renderToStaticMarkup(React.createElement('span', null, line))
        assert.ok(teacher.includes(escaped) && controls.includes(escaped), id + ' · ' + line)
      }
    }
  }
})

test('Faire connaissance · six inscriptions cohérentes, des activités distinctes et aucun script élève', () => {
  const { fleTypes } = load(root + '/src/fle/catalog')
  const { generateFle } = load(root + '/src/fle/generate')
  const { lessonBank } = load(root + '/src/fle/enchante/bank')
  const { EncounterPage } = load(root + '/src/fle/enchante/EncounterPage')
  const { RegistrationGuide } = load(root + '/src/fle/enchante/RegistrationPage')
  const topic = 'fle-a1-l01'
  const bank = lessonBank(topic)
  const types = fleTypes.filter(t => t.topic === topic && isPilotPage(t.page))
  assert.deepEqual(types.map(t => t.category), [
    'Vocabulaire', 'Vocabulaire', 'Vocabulaire', 'Vocabulaire',
    'Grammaire', 'Communication', 'Communication', 'Communication',
  ])
  assert.equal(new Set(people.map(p => p.id)).size, 6)
  assert.equal(bank.firstSituation, 'inscription-sara')
  assert.ok(bank.supports('task').some(s => s.id === 'badge'))
  assert.deepEqual(sequence(courses[0]).map(s => s.page).filter(p => shortCourse.includes(p)), shortCourse)
  for (const p of people) {
    const { message, reading } = registration(p)
    const guide = renderToStaticMarkup(React.createElement(RegistrationGuide, { person: p }))
    assert.ok(guide.includes(message.text))
    assert.ok(reading.text.includes(p.job) && reading.text.includes(p.last))
    const selection = { id: p.id }
    const task = generateFle({ exerciseType: topic + '-task', fleSelection: selection }, 12).items
    const draw = task[0].flePage.encounter
    assert.deepEqual(draw.selection, { ...selection, CO: [0, 1, 2, 3, 4], CE: [0, 1, 2, 3, 4] })
    assert.notEqual(bank.drawSelection('task', 1, {}, draw.selection).id, p.id)
    for (const item of [...task, ...types.map(t => generateFle({ exerciseType: t.id, fleSelection: selection }, 12).items[0])]) {
      const encounter = item.flePage.encounter
      assert.equal(encounter.selection.id, p.id)
      const render = correction => renderToStaticMarkup(React.createElement(EncounterPage, { draw: encounter, correction }))
      const page = render(false)
      const key = render(true)
      for (const [,src] of page.matchAll(/<img[^>]* src="([^"]+)"/g)) {
        assert.ok(fs.statSync(root + '/public' + src).size > 500, src)
      }
      assert.doesNotMatch(page, /Corrigé|Message à lire|✓|undefined/)
      assert.ok(!page.includes(message.text))
      assert.match(key, /Corrigé/)
      assert.doesNotMatch(key, /undefined/)
      if (encounter.skill === 'CO') {
        assert.ok(!page.includes(p.first) && !page.includes(p.country))
        assert.ok(key.includes(message.text))
      }
      if (encounter.skill === 'PE') {
        for (const field of [p.first, p.last, p.age, p.job, p.country, p.language]) assert.ok(key.includes(String(field)))
      }
    }
  }
})

function topicByMenuLabel(level, label) {
  const course = courses.find(c => c.level === level && c.n + '. ' + c.title === label)
  assert.ok(course, level + ' · ' + label)
  return 'fle-' + course.id
}

test('Santé · chaque type au programme génère une fiche dans la bonne leçon et au bon niveau', () => {
  const { fleTopics } = load(root + '/src/fle/catalog')
  const { healthActivities } = load(root + '/src/fle/health')
  const { fleTypeDefaults, lessonTopic } = load(root + '/src/fle/curriculum')
  const { defaultPage, typesForTopic } = load(root + '/src/math/catalog')
  const { applyType } = load(root + '/src/components/generator/page-helpers')
  const { buildWorksheets } = load(root + '/src/math/generate')
  const { santeSupportLevel } = load(root + '/src/sante/levels')
  const { SANTE_EXERCISE_TYPES } = load(root + '/src/sante/catalog')
  const scheduled = new Set()
  const ids = new Set()
  const originals = new Set()
  const adaptations = new Set()
  for (const { id: topic, domain } of fleTopics) {
    const rows = healthActivities(topic)
    if (!rows.length) continue
    const menu = typesForTopic(topic)
    assert.equal(new Set(menu.map(t => t.id)).size, menu.length, topic)
    assert.equal(new Set(rows.map(r => r.type.label)).size, rows.length, topic)
    for (const row of rows) {
      const { id } = row.type
      const type = menu.find(t => t.id === id)
      assert.equal(type.topic, topic, id)
      assert.ok(lessonTopic(row.level, id, row.source).startsWith('fle-'))
      const config = { ...defaultPage(domain), ...applyType(type), ...fleTypeDefaults(domain, id) }
      assert.equal(config.topic, topic)
      const pages = buildWorksheets([config], 21)
      const items = pages.flatMap(p => p.items)
      assert.ok(items.length && pages.every(p => p.domain === domain), id)
      assert.ok(!items.some(i => /indisponible|introuvable|undefined/.test(i.prompt ?? '')), id)
      const support = items.find(i => i.tcf?.exercise)?.tcf.exercise
      if (support) assert.equal(santeSupportLevel(support.niveau), row.level, id)
      if (domain === 'fle-b1') originals.add(id)
      else {
        ids.add(id)
        scheduled.add([topic, row.category, id].join('/'))
      }
      if (row.use === 'adaptation') {
        adaptations.add(id)
        if (id.includes('-co-')) {
          assert.equal(support.questions.length, 2, id)
          assert.match(support.id, /-fle-a2$/)
        }
      }
    }
  }
  assert.equal(ids.size, 179)
  assert.deepEqual(ids, new Set(SANTE_EXERCISE_TYPES.map(t => t.id)))
  assert.equal(adaptations.size, 21)
  assert.ok([...adaptations].every(id => originals.has(id)))
  const plan = fs.readFileSync(root + '/docs/grammaire/rattachements-fle.csv', 'utf8')
  const menu = plan.split(/\r?\n/).filter(line => line.includes(';Sciences et santé;') && line.includes(';Menu;'))
  assert.equal(menu.length, 179)
  for (const line of menu) {
    const [level, lesson, category] = line.split(';')
    const id = line.match(/;(sante-[a-z0-9-]+);/)[1]
    const topic = topicByMenuLabel(level, lesson)
    assert.ok(scheduled.has([topic, category, id].join('/')), id)
  }
})

test('Santé · quatre parcours illustrés avec une seule situation finale et des corrigés séparés', () => {
  const { lessonBank } = load(root + '/src/fle/enchante/bank')
  const { generateFle } = load(root + '/src/fle/generate')
  const { HealthSheet } = load(root + '/src/fle/HealthPage')
  const { healthCourse } = load(root + '/src/fle/health-units')
  assert.equal(Object.keys(healthUnits).length, 4)
  for (const [id, unit] of Object.entries(healthUnits)) {
    const lesson = courses.find(l => l.id === id)
    const topic = 'fle-' + id
    const bank = lessonBank(topic)
    assert.deepEqual(sequence(lesson).map(s => s.page).filter(p => healthCourse.includes(p)), healthCourse)
    const images = ['words', 'images', 'scenes'].flatMap(view => bank.opening(view).rows)
    assert.equal(new Set(images).size, 9)
    assert.deepEqual(images.map(i => bank.images[i].word), unit.practice.map(([word]) => word))
    assert.deepEqual(bank.opening('dialogue').rows.map(i => bank.questionRow({ exercise: 'dialogue' }, i)), unit.exchanges)
    const hasTransparency = path => {
      const file = fs.readFileSync(root + '/public' + path)
      assert.equal(file.toString('ascii', 12, 16), 'VP8X', path)
      assert.ok(file[20] & 0x10, path)
    }
    for (const [term, path] of unit.words) {
      const src = '/lib/images/' + path + '.webp'
      assert.ok(fs.existsSync(root + '/public' + src), path)
      if (term === 'la bibliothèque') assert.equal(path, 'tcf/co/bg/bibliotheque')
      else if (!['la pause', 'le point d’écoute', 'l’exposé'].includes(term)) hasTransparency(src)
    }
    for (const i of images) hasTransparency(bank.images[i].image)
    for (const exercise of ['images', 'scenes']) {
      for (const i of bank.opening(exercise).rows) {
        const options = bank.pictureOptions({ exercise, seed: 17 }, i)
        assert.equal(options.length, 3)
        for (const option of options) hasTransparency(option.image)
      }
    }
    for (const page of Object.keys(healthPages)) {
      const render = correction => renderToStaticMarkup(React.createElement(HealthSheet, { lesson, page, correction }))
      const student = render(false)
      const answer = render(true)
      assert.doesNotMatch(student, /Corrigé|undefined|Guide pédagogique/)
      assert.match(answer, /Corrigé/)
      if (page === 'healthExchange') {
        assert.ok(!student.includes(unit.trace[1]))
        assert.ok(answer.includes(unit.trace[1]))
      }
    }
    for (const skill of ['co','ce','po','pe','task']) {
      const { items } = generateFle({ exerciseType: topic + '-' + skill }, 27)
      assert.equal(items.length, skill === 'task' ? 4 : 1)
      assert.ok(items.every(item => item.flePage.encounter.selection.id === bank.firstSituation))
    }
  }
})

test('Vie scolaire · les 149 types du plan se génèrent dans leurs leçons, les banques restent complètes par niveau', () => {
  const { fleTopics } = load(root + '/src/fle/catalog')
  const { lessonTopic, lessonActivities, fleTypeAtLevel } = load(root + '/src/fle/curriculum')
  const { schoolActivities } = load(root + '/src/fle/school')
  const { validateTcfExercise } = load(root + '/src/tcf/validate')
  const { ceArtFor } = load(root + '/src/tcf/ce-art')
  const { defaultPage, typesForTopic } = load(root + '/src/math/catalog')
  const { applyType } = load(root + '/src/components/generator/page-helpers')
  const { buildWorksheets } = load(root + '/src/math/generate')
  const { SCHOOL_EXERCISE_TYPES } = load(root + '/src/vie-scolaire/catalog')
  const { schoolCommunicationBank } = load(root + '/src/vie-scolaire/communication')
  const { schoolTcfLevels, vieScolaireAudiosForType } = load(root + '/src/vie-scolaire/listening')
  const scheduled = new Set()
  const ids = new Set()
  const originals = new Set()
  const guided = new Set()
  const routed = []
  const expected = []
  const banks = (type, level) => {
    const kind = type.id.split('-').at(-1)
    if (kind === 'co') return vieScolaireAudiosForType(type.id, level)
    if (['ce', 'po', 'pe'].includes(kind)) return schoolCommunicationBank(type.topic, kind, level)
  }

  for (const source of SCHOOL_EXERCISE_TYPES) {
    for (const { exercise } of banks(source) ?? []) expected.push([source.id, exercise.niveau, exercise.id].join('/'))
  }
  for (const { id: topic, domain } of fleTopics) {
    const rows = schoolActivities(topic)
    if (!rows.length) continue
    const menu = typesForTopic(topic)
    assert.equal(new Set(menu.map(t => t.id)).size, menu.length, topic)
    const linked = lessonActivities(topic)
    assert.equal(new Set(linked.map(r => r.type.label)).size, linked.length, topic)
    for (const row of rows) {
      const { id } = row.type
      const type = menu.find(t => t.id === id)
      assert.equal(type.topic, topic, id)
      assert.ok(fleTypeAtLevel(domain, id))
      assert.equal(lessonTopic(row.level, id, row.source), topic, id)
      const config = { ...defaultPage(domain), ...applyType(type) }
      assert.equal(config.topic, topic)
      const bank = banks({ id, topic: row.source }, row.level)
      if (bank) assert.ok(bank.length, topic + '/' + id)
      for (const entry of bank ?? [null]) {
        const page = { ...config, grammarCoAudioId: entry?.id, schoolSupportId: entry?.exercise.id }
        const pages = buildWorksheets([page], 21)
        const items = pages.flatMap(p => p.items)
        assert.ok(items.length && pages.every(p => p.domain === domain), id)
        assert.ok(!items.some(i => /indisponible|introuvable|undefined/.test(i.prompt ?? '')), id)
        if (!entry) continue
        const support = items.find(i => i.tcf?.exercise)?.tcf.exercise ??
          items.find(i => i.tcf?.oralExercise)?.tcf.oralExercise
        assert.equal(support?.id, entry.exercise.id, topic + '/' + entry.exercise.id)
        assert.equal(support.niveau, schoolTcfLevels[row.level], id)
        assert.deepEqual(validateTcfExercise(entry.exercise).errors, [], support.id)
        if (support.competence === 'CE') assert.ok(ceArtFor(entry.exercise)?.src, support.id)
        if (!support.id.endsWith('-guide-a2')) routed.push([id, support.niveau, support.id].join('/'))
        else {
          assert.equal(row.level, 'A2')
          if (entry.statements) {
            assert.equal(entry.statements.length, 3)
            assert.equal(support.questions.length, 3)
            assert.ok(support.support.audio && support.support.transcription)
            const answers = buildWorksheets([{ ...page, grammarCoFormat: 'true-false' }], 21)
              .flatMap(p => p.items).flatMap(i => i.grammarCoTrueFalse ?? [])
            assert.equal(answers.length, 3)
            assert.ok(answers.every(a => a.evidence) && answers.some(a => a.correct) && answers.some(a => !a.correct))
          }
        }
      }
      if (domain === 'fle-b1') originals.add(id)
      else {
        ids.add(id)
        scheduled.add([topic, row.category, id].join('/'))
      }
      if (row.use === 'adaptation') {
        guided.add(id)
        if (bank) assert.match(bank[0].exercise.id, /-guide-a2$/)
      }
    }
  }
  assert.equal(ids.size, 149)
  assert.deepEqual(ids, new Set(SCHOOL_EXERCISE_TYPES.map(type => type.id)))
  assert.equal(guided.size, 22)
  assert.ok([...guided].every(id => originals.has(id)))
  assert.equal(expected.length, 2009)
  assert.deepEqual(routed.sort(), expected.sort())
  const plan = fs.readFileSync(root + '/docs/grammaire/rattachements-fle.csv', 'utf8')
  const menu = plan.split(/\r?\n/).filter(line => line.includes(';Vie scolaire;') && line.includes(';Menu;'))
  assert.equal(menu.length, 149)
  for (const line of menu) {
    const [level, lesson, category] = line.split(';')
    const id = line.match(/;(vie-scolaire-[a-z0-9-]+);/)[1]
    const topic = topicByMenuLabel(level, lesson)
    assert.ok(scheduled.has([topic, category, id].join('/')), id)
  }
})

test('Vie scolaire · une ancienne sélection reste lisible sans élargir la banque des nouvelles fiches', () => {
  const { schoolActivity } = load(root + '/src/fle/school')
  const { defaultPage } = load(root + '/src/math/catalog')
  const { buildWorksheets } = load(root + '/src/math/generate')
  const { applyType } = load(root + '/src/components/generator/page-helpers')
  const { vieScolaireAudiosForType } = load(root + '/src/vie-scolaire/listening')
  const { schoolCommunicationBank } = load(root + '/src/vie-scolaire/communication')
  const audio = vieScolaireAudiosForType('vie-scolaire-heure-co', 'B1')[0]
  const text = schoolCommunicationBank('vacances', 'ce', 'B1')[0]
  for (const [domain, level, id, chosen, expected] of [
    ['fle-a1', 'A1', 'vie-scolaire-heure-co', { grammarCoAudioId: audio.id }, audio.exercise.id],
    ['fle-a2', 'A2', 'vie-scolaire-vacances-ce', { schoolSupportId: text.exercise.id }, text.exercise.id],
  ]) {
    const row = schoolActivity(level, id)
    const config = { ...defaultPage(domain), ...applyType(row.type), ...chosen }
    const support = page => buildWorksheets([page], 42).flatMap(p => p.items).find(i => i.tcf?.exercise).tcf.exercise
    assert.equal(support({ ...config, topic: row.source }).id, expected)
    assert.notEqual(support(config).id, expected)
  }
})

test('Les activités complémentaires ouvrent le dossier du sous-thème correspondant', () => {
  const { dossierActivity, unitFor } = load(root + '/src/fle/dossier/parcours')
  assert.equal(unitFor(dossierActivity('fle-a1-l07', 'gram-ex-co-universite-ecole-vocab-illustre')), 'campus')
  assert.equal(unitFor(dossierActivity('fle-a1-l07', 'gram-parcours-carte-etudiant-a1')), 'inscription')
  assert.equal(unitFor(dossierActivity('fle-a1-l17', 'gram-ex-a6-prov-prep')), 'formalites')
  assert.equal(unitFor(dossierActivity('fle-a1-l18', 'gram-ex-e6-qcm-verbe')), 'chambre')
  assert.equal(unitFor(dossierActivity('fle-a1-l24', 'gram-ex-f4-curriculum-a')), 'meteo')
  assert.equal(unitFor(dossierActivity('fle-a1-l22', 'gram-ex-meteo-saisons-vocab-illustre')), 'saisons')
  assert.equal(unitFor(dossierActivity('fle-a1-l20', 'gram-ex-co-lieux-culturels-vocab-illustre')), 'lieuxCulturels')
  assert.equal(unitFor(dossierActivity('fle-a1-l06', 'gram-parcours-reglement-immeuble-a1')), 'a1-l06')
})

test('A1.10 ouvre le dossier correspondant aux exercices de fréquence, de toilette et de chronologie', () => {
  const { dossierActivity, unitFor } = load(root + '/src/fle/dossier/parcours')
  for (const [id, unit] of [
    ['gram-ex-e4-curriculum-a', 'quotidien'],
    ['gram-ex-pronominaux-vocab-illustre', 'a1-l08'],
    ['gram-ex-e5-curriculum-o', 'tempsJournee'],
  ]) {
    assert.equal(unitFor(dossierActivity('fle-a1-l08', id)), unit)
  }
})

test('A1.4 et A1.14 à A1.24 · chaque parcours propose une situation, un dialogue et quatre questions pratiques', () => {
  const { intro, subthemes } = load(root + '/src/fle/dossier/debut')
  const { tasks } = load(root + '/src/fle/dossier/pratique')
  const topics = {
    'fle-a1-l12': ['a1-l12', 'viennoiseries', 'patisseries', 'recette'],
    'fle-a1-l23': ['monCorps', 'monVisage'],
    'fle-a1-l13': ['a1-l13', 'consultation', 'symptomes', 'soignants', 'centres'],
    'fle-a1-l14': ['a1-l14', 'medicaments', 'soins', 'blessures', 'garde'],
    'fle-a1-l15': ['a1-l15', 'itineraire', 'lieuxVille'],
    'fle-a1-l16': ['a1-l16', 'billets', 'voiture', 'autocar'],
    'fle-a1-l17': ['a1-l17', 'bagages', 'formalites'],
    'fle-a1-l18': ['a1-l18', 'pension', 'chambre', 'paysages'],
    'fle-a1-l22': ['dateInvitation', 'saisons', 'heureInvitation'],
    'fle-a1-l24': ['meteo'],
    'fle-a1-l19': ['a1-l19'],
    'fle-a1-l20': ['a1-l20', 'musees', 'lieuxCulturels', 'artistes'],
  }
  const dialogues = new Set()
  for (const [topic, units] of Object.entries(topics)) {
    assert.deepEqual(subthemes[topic], units)
    for (const unit of units) {
      if (topic === 'fle-a1-l22' && unit !== 'saisons') continue // Les invitations ont leur propre activité.
      const { dialogue } = intro[unit]
      assert.ok(dialogue.length >= 10 && dialogue.length <= 16, unit)
      assert.ok(!dialogues.has(dialogue.join(' ')), unit)
      dialogues.add(dialogue.join(' '))
      const { document, questions } = tasks[unit]
      assert.ok(document.length > 1 && document.every(row => row.length === document[0].length), unit)
      assert.equal(questions.length, 4, unit)
      assert.ok(questions.every(([prompt, answer]) => prompt.trim() && answer.trim()), unit)
    }
  }
})

test('A1.15 · les écoutes du corps et du visage proposent au moins deux questions par piste', () => {
  const { listening, tracks } = load(root + '/src/fle/dossier/ecoutes')
  for (const [unit, count] of [['monCorps', 7], ['monVisage', 6]]) {
    assert.equal(tracks[unit].length, count)
    for (let i = 0; i < count; i++) {
      const entry = listening(unit, i)
      assert.ok(entry.transcription)
      assert.ok(entry.questions.length >= 2)
      for (const q of entry.questions) assert.equal(q.choix.filter(c => c.correct).length, 1)
    }
  }
})

test('A2.1 à A2.4 · les activités et les situations ouvrent leur propre dossier', () => {
  const { dossierActivity, unitFor, chapter } = load(root + '/src/fle/dossier/parcours')
  const { tasks } = load(root + '/src/fle/dossier/pratique')
  const dialogs = new Set()
  for (const [n, expected] of [[1, 5], [2, 3], [3, 3], [4, 4]]) {
    const units = thematicUnits['fle-a2-l0' + n]
    assert.equal(units.length, expected)
    for (const unit of units) {
      const content = chapter(unit)
      assert.ok(content.cue && content.material && content.roles.length === 2, unit)
      assert.equal(content.check.length, 3)
      assert.ok(content.dialogue.length >= 10 && content.dialogue.length <= 16)
      dialogs.add(content.dialogue.join(' '))
      const { document, questions } = tasks[unit]
      assert.ok(document.length >= 3 && document.every(row => row.length === document[0].length), unit)
      assert.equal(questions.length, 4)
    }
  }
  assert.equal(dialogs.size, 15)
  for (const [n, id, unit] of [
    [1, 'gram-ex-co-faire-achats-vocab-illustre', 'achatA2'],
    [1, 'gram-parcours-retour-smartphone-a2', 'savA2'],
    [2, 'gram-parcours-travaux-metro-a2', 'a2-l02'],
    [2, 'gram-ex-j1-curriculum-progressive-phases-action', 'locationAutoA2'],
    [3, 'gram-parcours-visiter-studio-a2', 'visiteA2'],
    [4, 'gram-parcours-lettre-recommandee-a2', 'sejourA2'],
    [4, 'gram-ex-a-la-poste-vocab-illustre', 'sejourA2'],
  ]) assert.equal(unitFor(dossierActivity('fle-a2-l0' + n, id)), unit)
})

test('A2 · le sélecteur propose les entraînements des 55 sous-thèmes', () => {
  const { fleTypes } = load(root + '/src/fle/catalog')
  const { unitFor, unitTitles } = load(root + '/src/fle/dossier/parcours')
  const { FleActivityFields } = load(root + '/src/components/generator/FleActivityFields')
  const checked = new Set()
  for (const lesson of courses.filter(c => c.level === 'A2')) {
    const topic = 'fle-' + lesson.id
    for (const [unit] of unitTitles(topic)) {
      const activity = fleTypes.find(t => t.topic === topic && unitFor(t) === unit)
      const render = fleDossier => renderToStaticMarkup(React.createElement(FleActivityFields, {
        activity, block: { exerciseType: activity.id, topic, fleDossier }, update: () => {},
      }))
      const fields = render()
      for (const subject of ['grammaire','vocabulaire']) {
        assert.doesNotMatch(fields,/Parcours de |Activités individuelles|Pages du dossier/)
        const {fleMenu} = load(root + '/src/fle/activity-menu')
        const menu = fleMenu(activity,{exerciseType:activity.id,topic})
        const choices = menu.items.filter(i=>i.options?.training?.subject === subject)
        assert.ok(subject === 'grammaire' ? choices.length === 17 : choices.length >= 35,unit)
        const extra = choices.find(c => !c.options.training.sequence)
        assert.ok(extra, unit)
        assert.match(render(extra.options), /Retrait progressif/)
        if (subject === 'vocabulaire') {
          const core = choices.filter(c => c.options.training.sequence === 'a2')
          assert.match(render(core[0].options), /Mots à apprendre \(15\)/)
          const hints = core.find(c => c.id === 'vocabulaire-11')
          assert.match(render(hints.options), /Sans aide/)
        }
      }
      checked.add(unit)
    }
  }
  assert.equal(checked.size, 55)
})

test('A2 · les sous-thèmes gardent leurs situations et leurs corrigés après un nouveau tirage', () => {
  const { unitTitles, chapter, plan, vocabulary, wordBank } = load(root + '/src/fle/dossier/parcours')
  const { drawContent } = load(root + '/src/fle/dossier/draw')
  const { tasks } = load(root + '/src/fle/dossier/pratique')
  const { writing } = load(root + '/src/fle/dossier/ecrits')
  const { tracks } = load(root + '/src/fle/dossier/ecoutes')
  const models = new Set(), situations = new Set(), words = new Set(), tracksUsed = new Set()
  for (const lesson of courses.filter(c => c.level === 'A2')) {
    const units = unitTitles('fle-' + lesson.id)
    assert.ok(units.length >= 2)
    assert.ok(units.some(([id]) => id === lesson.id), lesson.id)
    const cards = new Set()
    for (const [unit] of units) {
      const content = chapter(unit)
      const initial = vocabulary(lesson, unit).map(c => c.word)
      cards.add(initial.join('|'))
      wordBank(lesson, unit).forEach(c => words.add(c.word))
      assert.ok(content.cue && content.material && content.check.length === 3, unit)
      if (lesson.n > 4) assert.ok(content.practice.every(([, answer]) => initial.includes(answer)), unit)
      const completed = content.exercises.map(([prompt, answer]) => prompt.replace('…', answer))
      assert.equal(new Set(completed).size, 5, unit)
      const table = tasks[unit].document
      assert.ok(table.length >= 3 && table.every(row => row.length === table[0].length), unit)
      assert.equal(tasks[unit].questions.length, 4)
      const steps = plan(lesson, unit, { part: 'all', group: 123 })
      assert.equal(steps.length, 13, unit)
      assert.ok(steps.some(s => s.application === unit && !s.adapted), unit)
      assert.ok(steps.some(s => s.practice === 'words' && !s.adapted), unit)
      situations.add(content.situation)
      tracksUsed.add(tracks[unit][0][1])
      const face = (part, draw, advanced = false) => drawContent(lesson, {
        unit, ...steps.find(s => s.part === part), options: { part, draw, advanced },
      })
      const oral = face('PO', 1)
      assert.deepEqual(oral.roles, [...content.roles].reverse())
      assert.equal(oral.speakers, 'BA')
      assert.deepEqual(oral.dialogue, content.dialogue)
      for (const advanced of [false, true]) {
        const reading = writing(lesson, unit, advanced)
        models.add(reading.model)
        for (const draw of [0, 1, 2, 13579]) {
          const question = face('PE', draw, advanced).reading
          assert.equal(question.model, reading.model, unit)
          assert.ok(question.task.startsWith(reading.task), unit)
          assert.equal(face('CE', draw, advanced).reading.text, reading.text, unit)
          assert.equal(face('PO', draw, advanced).situation, content.situation, unit)
        }
      }
    }
    assert.equal(cards.size, units.length, lesson.id)
  }
  assert.equal(situations.size, 55)
  assert.equal(tracksUsed.size, 55)
  assert.equal(models.size, 110)
  assert.equal(words.size, 438)
})

test('Les sous-thèmes illustrés gardent leurs mots, leurs deux niveaux et leurs corrigés', () => {
  const { fleActivity } = load(root + '/src/fle/catalog')
  const { themeActivity, themeFor } = load(root + '/src/fle/vocabulaire/themes')
  const { vocabularyAudio } = load(root + '/src/fle/vocabulaire')
  const { chapter, unitFor, plan, vocabulary } = load(root + '/src/fle/dossier/parcours')
  const { writing } = load(root + '/src/fle/dossier/ecrits')
  const { Dossier } = load(root + '/src/fle/dossier/Dossier')
  for (const [topic, units] of Object.entries(thematicUnits)) {
    const lesson = courses.find(c => 'fle-' + c.id === topic)
    const pages = themeOrder[lesson.id]
    assert.equal(pages.length, units.length * 3)
    for (const unit of units) {
      const selected = pages.filter(page => themeActivity(page).unit === unit)
      assert.deepEqual(selected.map(page => themeActivity(page).section), ['Vocabulaire','Fiche','Exercice'])
      for (const page of selected) {
        const activity = fleActivity(topic + '-' + page)
        assert.equal(unitFor(activity), unit)
        assert.equal(activity.category, 'Vocabulaire')
      }
      const words = vocabulary(lesson, unit)
      const { cards, title } = themeFor(unit)
      for (const card of cards) {
        assert.match(card.image, /\.webp$/)
        assert.equal(fs.readFileSync(root + '/public' + card.image).toString('ascii',8,12), 'WEBP', card.word)
      }
      const content = chapter(unit)
      assert.equal(content.title, title)
      assert.equal(words.length, 15)
      assert.deepEqual(vocabularyAudio[selected[0]], words.slice(0,6).map(w => [libelleMot(w.word), w.image, w.audio]))
      assert.equal(new Set(cards.map(c => c.word)).size, cards.length)
      for (const c of cards) for (const src of [c.image, c.audio]) {
        assert.ok(fs.statSync(root + '/public' + src).size > 500, src)
      }
      assert.equal(content.practice.length, 4)
      assert.equal(content.exercises.length, 5)
      for (const [text, answer, wrong] of content.exercises) {
        assert.equal(text.split('…').length, 2)
        assert.notEqual(answer, wrong)
      }
      for (const advanced of [false, true]) {
        const reading = writing(lesson, unit, advanced)
        assert.equal(reading.questions.length, advanced ? 4 : 3)
        const count = reading.model.split(/[.!?]+/).filter(s => s.trim()).length
        const [min, max] = lesson.level === 'A2'
          ? advanced ? [7, 9] : [4, 5]
          : advanced ? [5, 7] : [2, 3]
        assert.ok(count >= min && count <= max, reading.model)
        const options = { part:'all', advanced }
        const steps = plan(lesson, unit, options)
        assert.equal(steps.length, 13)
        assert.deepEqual(steps.filter(s=>s.application).map(s=>s.application), [unit])
        for (const step of steps) {
          const face = { unit, options, ...step }
          const render = correction => renderToStaticMarkup(React.createElement(Dossier, { lesson, face, correction }))
          const student = render(false)
          const key = render(true)
          assert.doesNotMatch(student, /undefined|Corrigé|☑/)
          if (step.application) {
            assert.doesNotMatch(student, /fd-key/)
            assert.match(key, /fd-key/)
          }
          if (step.part === 'PE') {
            assert.ok(!student.includes(reading.model))
            assert.ok(key.includes(reading.model))
          }
        }
      }
      const extra = [...words.slice(0,6), cards[6]]
      const counts = list => plan(lesson, unit, { part:'all', words:list })
        .filter(s => s.part === 'lexique' || s.part === 'vocabulaire').map(s => s.part)
      assert.deepEqual(counts(extra), ['lexique','vocabulaire','vocabulaire','vocabulaire'])
      assert.deepEqual(counts(extra.slice(1)), counts(extra))
      const changed = plan(lesson,unit,{part:'vocabulaire',words:extra.slice(1)})
      assert.ok(changed.slice(1).every(step => step.adapted && !step.application))
    }
  }
})

test('Générer en FLE respecte le sous-thème et la progression des 48 leçons', () => {
  const { buildTopicWorksheetPages } = load(root + '/src/components/generator/usePageNavigation')
  const { defaultPage } = load(root + '/src/math/catalog')
  const { buildWorksheets } = load(root + '/src/math/generate')
  const { lessonActivities } = load(root + '/src/fle/curriculum')
  const { fleTypes } = load(root + '/src/fle/catalog')
  const { chapter, vocabulary, unitFor, unitTitles, wordBank } = load(root + '/src/fle/dossier/parcours')
  const { writing } = load(root + '/src/fle/dossier/ecrits')
  const { listening, tracks } = load(root + '/src/fle/dossier/ecoutes')
  const { Dossier } = load(root + '/src/fle/dossier/Dossier')
  const texts = new Set()
  const dialogues = new Set()
  const illustrated = new Set()
  for (const lesson of courses) {
    const domain = lesson.level === 'A1' ? 'fle-a1' : 'fle-a2'
    const topic = 'fle-' + lesson.id
    const initial = defaultPage(domain)
    const examples = lesson.n === 1 && lesson.level === 'A1' ?
      [['identite', 'fle-a1-l01-identityWords'], ['nationalites', 'fle-a1-l01-nationalites-text'], ['metiers', 'fle-a1-l01-jobQuiz']] :
      unitTitles(topic)?.map(([unit]) => {
        const activity = fleTypes.find(t => t.topic === topic && t.id === topic + '-' + unit + 'Sheet') ??
          fleTypes.find(t => t.topic === topic && t.category === 'Vocabulaire' && unitFor(t) === unit)
        assert.ok(activity, topic + ' / ' + unit)
        return [unit, activity.id]
      }) ??
      [[lesson.id, fleTypes.find(t => t.topic === topic).id]]
    for (const [unit, exerciseType] of examples) {
      const pool = wordBank(lesson,unit)
      assert.equal(new Set(pool.map(w => w.word)).size, pool.length)
      assert.ok(vocabulary(lesson,unit).every(word => pool.some(w => w.word === word.word)))
      const config = buildTopicWorksheetPages(domain, { ...initial, topic, exerciseType }, () => ({}))
      const generated = buildWorksheets(config, 11)
      const pages = generated.map(sheet => sheet.items[0].flePage.dossier).filter(face => !face.cardSide)
      const oral = generated.filter(sheet => sheet.items[0].flePage.dossier.part === 'PO')
      assert.deepEqual(oral.map(sheet => sheet.items[0].flePage.dossier.cardSide), [undefined, 'recto', 'verso'], unit)
      assert.equal(new Set(oral.map(sheet => sheet.configIndex)).size, 1)
      assert.equal(config.length, pages.length)
      assert.ok(pages.every(face => face.unit === unit))
      assert.deepEqual([...new Set(pages.map(face => face.part))], [
        'guide','objectifs','lexique','vocabulaire','theorie','grammaire','CO','CE','PO','PE','bilan',
      ])
      const lexicon = vocabulary(lesson, unit)
      for (const word of lexicon) {
        assert.ok(fs.existsSync(root + '/public' + word.image),word.image)
        if (word.audio) assert.ok(fs.existsSync(root + '/public' + word.audio),word.audio)
      }
      for (const face of pages) {
        const render = correction => renderToStaticMarkup(React.createElement(Dossier, {lesson,face,correction}))
        const sheet = render(false)
        assert.doesNotMatch(sheet,/undefined|Corrigé|☑/)
        if (face.part === 'PO') {
          const { dialogue } = chapter(unit)
          assert.ok(dialogue.length >= 10 && dialogue.length <= 16, unit)
          assert.ok(dialogue.every(line => line.trim().length > 0), unit)
          assert.ok(!dialogues.has(dialogue.join(' ')), unit)
          dialogues.add(dialogue.join(' '))
          assert.doesNotMatch(sheet, /fd-dialogue/, unit)
          const key = render(true)
          assert.match(key, /fd-dialogue/, unit)
          const speakers = Array.from(key.matchAll(/<b>([AB])\s*<\/b>/g), match => match[1])
          assert.deepEqual(speakers, dialogue.map((_, i) => 'AB'[i % 2]), unit)
        }
        if (face.part === 'CO') {
          assert.match(sheet,/data-co-id=/)
          if(sheet.includes('Audio à enregistrer')) {
            assert.doesNotMatch(sheet,/fle-listen|data-tcf-id=/)
            assert.match(render(true),/fq-write fd-key/)
          } else {
            assert.match(sheet,/data-tcf-id=/)
            assert.match(render(true),/☑/)
          }
        }
        if (face.part === 'bilan') assert.match(sheet,/Je m’évalue/)
        if (unit === 'nationalites' && face.part === 'lexique' && face.index === 1) assert.match(sheet,/identite\/suisse-voisins.webp/)
      }
      assert.ok(tracks[unit].length)
      for (const [i,[id]] of tracks[unit].entries()) {
        const entry = listening(unit, i)
        assert.equal(id,entry.id)
        assert.ok(entry.transcription && entry.questions.length >= 2, id)
        assert.ok(fs.statSync(root + '/public' + entry.src).size > 500, entry.src)
        for (const q of entry.questions) {
          if (q.illustrated) {
            illustrated.add(entry.id)
            assert.equal(new Set(q.choix.map(c => c.image)).size, 3)
            for (const c of q.choix) {
              assert.match(c.image, /\.webp$/)
              assert.equal(fs.readFileSync(root + '/public' + c.image).toString('ascii',8,12), 'WEBP')
            }
          }
          assert.equal(q.choix.filter(x=>x.correct).length,1)
          if (unit === 'nationalites') assert.doesNotMatch(q.enonce,/métier/)
        }
      }
      const simple = writing(lesson,unit,false)
      const more = writing(lesson,unit,true)
      assert.notEqual(simple.task,more.task)
      assert.ok(more.text.length > simple.text.length,unit)
      if (lesson.level === 'A1') {
        const count = simple.text.split(/[.!?]/).filter(s=>s.trim()).length
        assert.ok(count === 3 || count === 4,unit)
      }
      for (const entry of [simple,more]) {
        assert.ok(entry.model && entry.questions.length >= 2)
        assert.ok(!texts.has(entry.text),unit)
        texts.add(entry.text)
      }
    }
    const linked = lessonActivities(topic)
    for (const group of new Set(linked.map(t => t.source))) {
      const items = linked.filter(t=>t.source===group)
      const configs = buildTopicWorksheetPages(domain, { ...initial, topic, exerciseType:items[0].type.id }, () => ({}))
      assert.ok(configs.length)
      assert.ok(configs.every(page => items.some(item=>item.type.id === page.exerciseType)),group)
    }
  }
  assert.equal(illustrated.size, Object.keys(require('../src/fle/dossier/trios.json')).length)
  assert.equal(texts.size, Object.keys(tracks).length * 2)
})

test('FLE A1 · inverser les rôles garde le dialogue et change les lettres des interlocuteurs', () => {
  const { Dossier } = load(root + '/src/fle/dossier/Dossier')
  const { chapter } = load(root + '/src/fle/dossier/parcours')
  const lesson = courses.find(c => c.id === 'a1-l07')
  const face = { unit: 'campus', part: 'PO', index: 0, count: 1, options: { part: 'PO', draw: 1 } }
  const { roles, dialogue } = chapter(face.unit)
  const render = correction => renderToStaticMarkup(React.createElement(Dossier, { lesson, face, correction }))
  const sheet = render(false)
  assert.ok(sheet.includes(roles[1]) && sheet.indexOf(roles[1]) < sheet.indexOf(roles[0]))
  assert.doesNotMatch(sheet, /fd-dialogue/)
  const key = render(true)
  const turns = Array.from(key.matchAll(/<b>([AB])\s*<\/b>([^<]+)<\/p>/g), match => match.slice(1))
  assert.deepEqual(turns, dialogue.map((line, i) => ['BA'[i % 2], line]))
})

test('FLE A1 · les illustrations du lexique sont proposées avec leur mot et leur audio', () => {
  const { unitTitles, wordBank } = load(root + '/src/fle/dossier/parcours')
  const labels = require('../src/fle/dossier/illustrations.json')
  const expected = {
    vieClasse: ['tableau-blanc', 'stylo'],
    campus: ['universite', 'bibliotheque', 'gymnase'],
    materiel: ['gomme'],
    devoirs: ['devoirs'],
    rituels: ['couverture'],
    troisRepas: ['pain'],
    patisseries: ['tartelette', 'gaufre', 'macaron', 'flan'],
    viennoiseries: ['brioche', 'pain-au-chocolat', 'chocolat', 'boulanger'],
    monCorps: ['genou'],
    monVisage: ['oreille'],
    consultation: ['medecin', 'carte-dassurance', 'thermometre', 'infirmiere'],
    soignants: ['dentiste', 'stethoscope'],
    centres: ['salle-dattente', 'ambulance'],
    paysages: ['montagne', 'lac', 'foret'],
    meteo: ['pluie', 'soleil'],
    artistes: ['pianiste', 'violoniste', 'chanteur', 'danseur'],
  }
  for (const [unit, ids] of Object.entries(expected)) {
    const lesson = courses.find(l => l.level === 'A1' && unitTitles('fle-' + l.id)?.some(([id]) => id === unit))
    const pool = wordBank(lesson, unit)
    for (const id of ids) {
      const word = pool.find(card => card.word === labels[id])
      assert.ok(word, unit + ' / ' + id)
      assert.equal(word.image, '/lib/images/grammaire/fle/lexique/' + id + '.webp')
      const bytes = fs.readFileSync(root + '/public' + word.image)
      assert.equal(bytes.toString('ascii', 8, 12), 'WEBP')
      assert.ok(fs.statSync(root + '/public' + word.audio).size > 500, word.audio)
    }
  }
})

test('FLE · les pages de mots du même dossier partagent la sélection, chaque exercice garde son tirage', () => {
  const { buildTopicWorksheetPages } = load(root + '/src/components/generator/usePageNavigation')
  const { defaultPage } = load(root + '/src/math/catalog')
  const { buildWorksheets } = load(root + '/src/math/generate')
  const { fleTypes } = load(root + '/src/fle/catalog')
  const { resizeWords, wordBank, vocabulary } = load(root + '/src/fle/dossier/parcours')
  const { editDossier, redrawDossier } = load(root + '/src/fle/dossier/worksheet')
  const { Dossier } = load(root + '/src/fle/dossier/Dossier')
  for (const [unit, domain, topic, activity] of [
    ['a1-l04', 'fle-a1', 'fle-a1-l04', 'fle-a1-l04-a1-l04Words'],
    ['a2-l01', 'fle-a2', 'fle-a2-l01', 'fle-a2-l01-words'],
  ]) {
    const lesson = courses.find(l => 'fle-' + l.id === topic)
    const words = wordBank(lesson, unit)
    const exerciseType = fleTypes.find(t => t.id === activity)?.id ?? fleTypes.find(t => t.topic === topic).id
    const create = () => buildTopicWorksheetPages(domain, { ...defaultPage(domain), topic, exerciseType }, () => ({}))
    const render = (face, correction) => renderToStaticMarkup(React.createElement(Dossier, { lesson, face, correction }))
    const faces = pages => buildWorksheets(pages, 42).filter(sheet => !sheet.items[0].flePage.dossier.cardSide).map((sheet, i) => {
      assert.equal(sheet.configIndex, i)
      return sheet.items[0].flePage.dossier
    })
    const original = create()
    assert.ok(original.length >= 10)
    const other = create()
    let pages = [...original, ...other]
    const group = pages[0].fleDossier.group
    assert.notEqual(group, other[0].fleDossier.group)
    const selected = [words.at(-1), ...words.slice(1, 4)]
    const set = (i, words) => editDossier(pages, i, { ...pages[i].fleDossier, words })
    for (const n of [12, 13, words.length, 15, 4]) {
      const list = resizeWords(selected, words, n)
      assert.equal(list.length, n)
      assert.deepEqual(list.slice(0,selected.length), selected)
      const i = pages.findIndex(p => p.fleDossier.part === 'vocabulaire')
      const edited = set(i, list)
      pages = edited.pages
      assert.equal(pages[edited.index].fleDossier.part, 'vocabulaire')
      assert.ok(other.every((p,j) => p === pages[pages.length - other.length + j]))
      const generated = faces(pages.filter(p => p.fleDossier.group === group))
      for (const part of ['lexique', 'vocabulaire']) {
        const cards = generated.filter(s => s.part === part && !s.practice)
        assert.equal(cards.length, Math.ceil(n / 15))
        assert.equal(cards.map(s => render(s,false)).join('').match(/<figure/g).length, n)
      }
    }
    const target = pages.findIndex(p => p.fleDossier.part === 'vocabulaire')
    const before = faces(pages).map(s => render(s,false))
    const current = pages[target]
    pages[target] = { ...current, fleDossier: redrawDossier(current.fleDossier, 13579, 1) }
    const generated = faces(JSON.parse(JSON.stringify(pages)))
    generated.forEach((face,i) => {
      const html = render(face,false)
      if (i === target) assert.notEqual(html, before[i])
      else assert.equal(html, before[i])
      if (face.part !== 'vocabulaire' || face.options.group !== group) return
      for (const w of vocabulary(lesson,unit)) {
        if (!selected.some(s => s.word === w.word)) {
          assert.ok(!html.includes(w.image), w.word)
          assert.ok(!render(face,true).includes(libelleMot(w.word)), w.word)
        }
      }
      assert.doesNotMatch(html, /undefined|fd-key/)
      assert.match(render(face,true), /fd-key/)
    })
    assert.equal(resizeWords(selected, words, words.length + 1).length, words.length)
  }
})

test('FLE · le lexique pilote aussi les activités individuelles et le premier tirage du dossier', () => {
  const { generateFle } = load(root + '/src/fle/generate')
  const { Dossier } = load(root + '/src/fle/dossier/Dossier')
  const { wordBank, vocabulary, plan } = load(root + '/src/fle/dossier/parcours')
  const { redrawDossier } = load(root + '/src/fle/dossier/worksheet')
  const lesson = courses.find(l => l.id === 'a1-l04')
  const pool = wordBank(lesson,lesson.id)
  const render = (lesson, face, correction = false) =>
    renderToStaticMarkup(React.createElement(Dossier, { lesson, face, correction }))
  const options = { part:'vocabulaire', view:'match', words:[...pool.slice(1,15),...vocabulary(lesson,'pannes').slice(0,2)] }
  const pages = fleDossier => generateFle({ exerciseType:'fle-a1-l04-a1-l04Sheet', fleDossier }, 11)
    .items.map(item => render(lesson,item.flePage.dossier,true))
  const first = pages(options)
  assert.equal(first.length,2)
  assert.equal((first[0].match(/<figure/g) ?? []).length,15)
  assert.equal((first[1].match(/<figure/g) ?? []).length,1)
  const next = pages(redrawDossier(options, 9999, 1, 'fle:vocabulaire-0'))
  assert.notEqual(next[0],first[0])
  assert.equal(next[1],first[1])
  assert.ok(next.every(page => !page.includes(libelleMot(pool[0].word))))
  for (const [id,unit,excluded] of [['a1-l04','dateInvitation','dimanche'],['a1-l05','buffet','tartelette']]) {
    const lesson = courses.find(l => l.id === id)
    const words = vocabulary(lesson,unit).filter(w=>!w.word.includes(excluded))
    const options = {part:'vocabulaire',group:123,words}
    for (const step of plan(lesson,unit,options)) {
      const key = render(lesson, { ...step, options, unit }, true)
      assert.ok(!key.includes(excluded))
      assert.ok(words.some(w => key.includes(libelleMot(w.word))))
    }
    // Le biscuit est la septième carte du buffet. Garder le cas des anciennes fiches à six mots.
    if (unit === 'buffet') {
      assert.equal(words[6].word,'le biscuit')
      const short = {...options,words:words.slice(0,6)}
      for (const step of plan(lesson,unit,short)) {
        assert.doesNotMatch(render(lesson, { ...step, options:short, unit }, true), /biscuit/)
      }
    }
  }
})

test('FLE A1 et A2 · trois cartes à découper pour chaque situation, même après échange des rôles', () => {
  const { dossierSteps } = load(root + '/src/fle/dossier/worksheet')
  const { unitTitles, chapter } = load(root + '/src/fle/dossier/parcours')
  const { Dossier } = load(root + '/src/fle/dossier/Dossier')
  const { rolePlay } = load(root + '/src/fle/dossier/RoleCards')
  const files = new Set()
  for (const lesson of courses) {
    for (const [unit] of unitTitles('fle-' + lesson.id) ?? [[lesson.id]]) {
      const { roles, situation } = chapter(unit)
      const options = { part:'PO' }
      const steps = dossierSteps(lesson, unit, options)
      const single = dossierSteps(lesson, unit, { ...options, oralCards:false })
      assert.deepEqual(steps.map(s => s.cardSide), [undefined, 'recto', 'verso'], unit)
      assert.deepEqual(single, steps)
      const face = { ...steps[0], unit, options }
      const render = (current, correction = false) => renderToStaticMarkup(React.createElement(Dossier,
        { lesson, face:current, correction }))
      assert.equal(render(face), render({ ...face, options:{...options, oralCards:false} }))
      const initial = rolePlay(lesson, face)
      assert.equal(initial.situation, situation)
      const image = fs.readFileSync(root + '/public' + initial.src)
      assert.equal(image.toString('ascii', 8, 12), 'WEBP')
      assert.ok(image.includes(Buffer.from('ALPH')), unit)
      files.add(createHash('sha256').update(image).digest('hex'))
      for (const draw of [0, 1]) {
        const current = { ...face, options:{ ...options, draw } }
        const play = rolePlay(lesson, current)
        assert.equal(play.src, initial.src)
        assert.deepEqual(play.actors.map(a => a.task), roles)
        const letters = draw ? ['B','A'] : ['A','B']
        assert.deepEqual(play.actors.map(a => a.letter), letters)
        for (const actor of play.actors) {
          assert.ok(actor.name && actor.cue)
          assert.equal(actor.steps.length, 4, unit)
          assert.equal(new Set(actor.steps).size, 4, unit)
          assert.deepEqual(actor.steps, initial.actors.find(a => a.name === actor.name).steps, unit)
          for (const n of [actor.x, actor.y, actor.dotX, actor.dotY]) assert.ok(n > 0 && n < 100, unit)
        }
        for (const cardSide of ['recto','verso']) {
          const card = { ...current, cardSide }
          const html = render(card)
          assert.equal(html, render(card, true))
          const order = Array.from(html.matchAll(/class="rc-person"[^>]*data-letter="([AB])"|data-letter="([AB])" class="rc-person"/g), m => m[1] ?? m[2])
          assert.deepEqual(order, cardSide === 'recto' ? letters : letters.slice().reverse())
          assert.equal((html.match(/<section /g) ?? []).length, 3)
          assert.equal((html.match(/<img /g) ?? []).length, cardSide === 'recto' ? 3 : 0)
          assert.equal((html.match(/<li><strong>/g) ?? []).length, cardSide === 'recto' ? 0 : 8, unit)
          assert.equal((html.match(/class="rc-task"/g) ?? []).length, cardSide === 'recto' ? 0 : 2)
        }
      }
    }
  }
  assert.equal(files.size, Object.keys(require('../src/fle/dossier/oral-art.json')).length)
})

test('Impression FLE · conserver les questions, les corrigés et les sauts manuels sur A4', () => {
  const { defaultPage } = load(root + '/src/math/catalog')
  const { buildWorksheets } = load(root + '/src/math/generate')
  const { fleTypes } = load(root + '/src/fle/catalog')
  const { fleResources } = load(root + '/src/fle/generate')
  const { grammarPageBreakQuestionId } = load(root + '/src/grammaire/curriculum/pagination')
  const sheet = id => {
    const type = fleTypes.find(t => t.id === id)
    return { ...defaultPage(type.topic.slice(0, 6)), topic: type.topic, exerciseType: id,
      count: type.preferredCount, fleResourceKey: fleResources(type)[0].key }
  }
  const drill = sheet('fle-a2-l11-1-drill')
  const questions = pages => pages.flatMap(p => p.items.map(i => [grammarPageBreakQuestionId(i), i.answer]))
  const pages = buildWorksheets([drill], 27)
  assert.deepEqual(pages.map(p => p.items.length), [2, 2, 2])
  const expected = questions(pages)
  assert.equal(new Set(expected.map(([id]) => id)).size, 6)
  const split = buildWorksheets([{ ...drill, grammarPageBreakAfterQuestionIds: [expected[0][0]] }], 27)
  assert.equal(split[0].items.length, 1)
  assert.deepEqual(questions(split), expected)
  assert.ok(split.slice(1).every(p => p.isContinuation && !p.blocks[0].instruction))

  const reading = buildWorksheets([sheet('fle-a1-l24-ce')], 27)
  assert.equal(reading.length, 2)
  assert.ok(reading.every(p => p.items[0].grammar.readingPart.kind === 'support'))
  assert.ok(reading[1].items[0].grammar.readingPart.continued)
  assert.equal(reading[1].blocks[0].itemOffset + 1, reading[0].items.length)
  assert.deepEqual(reading.flatMap(p => p.items.slice(1).map(i => i.grammar.readingPart.number)), [1, 2, 3, 4, 5])

  const audio = buildWorksheets([sheet('fle-a2-l24-co')], 27)
  assert.equal(audio.length, 2)
  const frames = audio.flatMap(p => p.items.filter(i => i.tcf?.kind === 'audio_cadre'))
  assert.deepEqual(frames.flatMap(i => i.tcf.questions.map(q => q.formModeIndex)), [1, 2, 3, 4, 5])
  assert.equal(frames.reduce((sum, item) => sum + item.points, 0), 5)
})
