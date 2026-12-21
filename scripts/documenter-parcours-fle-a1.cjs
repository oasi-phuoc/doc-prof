// node scripts/documenter-parcours-fle-a1.cjs --write actualise le tableau à partir du générateur.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const { root, load } = require('./gattegno-loader.cjs')
const { courses } = load(root + '/src/grammaire/theory/fle/course')
const { unitTitles, vocabulary, wordBank, wordsPerPage } = load(root + '/src/fle/dossier/parcours')
const { objectives, trainingPlan } = load(root + '/src/fle/entrainement/plan')
const { catalogue, presets } = load(root + '/src/fle/entrainement/catalogue')
const { situationBanks } = load(root + '/src/fle/grammaire/banks')
const { trainingCases } = load(root + '/src/fle/entrainement/Grammaire')
const docs = root + '/docs/grammaire/'
const output = docs + 'exercices-a1-par-sous-theme.md'
const guide = fs.readFileSync(docs + 'catalogue-exercices-a1.md', 'utf8').split('\n')
const lessons = courses.filter(c => c.level === 'A1')
const code = (subject, id) => (subject === 'grammaire' ? 'G' : 'V') + String(id).padStart(2, '0')

// Les exemples restent rédigés à la main. Signaler une consigne ou une séance devenue obsolète.
function checkGuide(subject) {
  const formats = catalogue(subject).flatMap(stage => stage.titles)
  const prefix = subject === 'grammaire' ? '| G' : '| V'
  const rows = guide.filter(line => line.startsWith(prefix) && /^\| [VG]\d+ \|/.test(line))
  assert.equal(rows.length, formats.length, subject)
  for (const [i, {id, title}] of formats.entries()) {
    const cells = rows[i].split('|').slice(1, -1).map(s => s.trim())
    assert.deepEqual(cells.slice(0, 2), [code(subject, id), title])
    assert.ok(cells.length === 4 && cells.every(Boolean), rows[i])
  }
  for (const [name, ids] of Object.entries(presets[subject])) {
    const label = subject === 'grammaire' ? 'Grammaire' : 'Vocabulaire'
    const row = '| ' + label + ' | ' + name + ' | ' + ids.map(id => code(subject, id)).join(' · ') + ' |'
    assert.ok(guide.includes(row), row)
  }
  return formats.map(t => t.id)
}

const vocab = checkGuide('vocabulaire')
const grammar = checkGuide('grammaire')
function available(words, subject) {
  return new Set(trainingPlan(words, {subject}).flatMap(s => s.session.tasks.map(t => t.id)))
}

function summary(words) {
  const ids = available(words, 'vocabulaire')
  const omitted = vocab.filter(id => !ids.has(id)).map(id => code('vocabulaire', id))
  return '**' + ids.size + '**' + (omitted.length ? ' · sauf ' + omitted.join(', ') : ' · tous')
}

const lines = [
  '# Exercices disponibles dans les 81 sous-thèmes A1', '',
  '[Les 67 consignes et leurs exemples corrigés](catalogue-exercices-a1.md) · [Guide de vocabulaire](vocabulaire-a1.md) · [Plan de grammaire](exercices-fle-a1.md)', '',
  '## Lire le tableau', '',
  '**Vocabulaire** · Chaque colonne indique le nombre de formats disponibles sur 50 et les seuls numéros à écarter. Ainsi, **49 · sauf V30** signifie que tous les exercices sont proposés sauf les partitifs. La première sélection contient les 15 mots de départ. La seconde inclut tous les mots de révision. Modifier les cartes peut changer les résultats.', '',
  '**Grammaire** · Les 17 formats G01 à G17 sont disponibles dans chaque sous-thème. La dernière colonne donne les deux transformations G11 et G12 avec leur corrigé dans l’ordre initial. Un nouveau tirage change les situations. Lire la phrase de départ, appliquer le changement en gras, puis comparer avec la réponse après la flèche.', '',
  '## Accès par leçon', '',
]
for (let i = 0; i < lessons.length; i += 6) {
  lines.push(lessons.slice(i, i + 6).map(l => '[A1.' + l.n + '](#a1' + l.n + ')').join(' · '), '')
}

const seen = new Set()
for (const lesson of lessons) {
  lines.push('## A1.' + lesson.n, '', '**' + lesson.title + '**', '',
    '| Sous-thème | Vocabulaire · 15 mots | Vocabulaire · banque entière | Grammaire · objectif et transformations |',
    '| --- | --- | --- | --- |')
  for (const [unit, title] of unitTitles('fle-' + lesson.id)) {
    assert.ok(!seen.has(unit), unit)
    seen.add(unit)
    const initial = vocabulary(lesson, unit)
    const bank = wordBank(lesson, unit)
    assert.equal(initial.length, wordsPerPage, title)
    assert.deepEqual(available(initial, 'grammaire'), new Set(grammar), title)
    const {goal} = objectives.get(unit)
    const situations = situationBanks.get(unit)
    assert.ok(situations?.cases.length >= 50, unit)
    const examples = [11,12].map(id => {
      const [{ source,change,full }] = trainingCases(situations,0,id)
      return 'G' + id + ' · ' + source + ' (**' + change + '**) → ' + full
    })
    const cells = [title, summary(initial), bank.length + ' mots<br>' + summary(bank), [goal+' · '+situations.cases.length+' situations', ...examples].join('<br>')]
    lines.push('| ' + cells.map(s => s.replaceAll('|', '\\|')).join(' | ') + ' |')
  }
  lines.push('')
}
assert.equal(lessons.length, 24)
assert.equal(seen.size, 81)
lines.push('<!-- Mise à jour avec node scripts/documenter-parcours-fle-a1.cjs --write -->', '')
const content = lines.join('\n')
if (process.argv.includes('--write')) fs.writeFileSync(output, content)
else assert.ok(fs.readFileSync(output, 'utf8') === content, 'Actualiser le tableau avec node scripts/documenter-parcours-fle-a1.cjs --write')
console.log(lessons.length + ' leçons, ' + seen.size + ' sous-thèmes et ' + (vocab.length + grammar.length) + ' formats vérifiés.')
