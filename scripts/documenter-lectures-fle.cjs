// Reprendre l’ordre et les numéros affichés dans le générateur, y compris les leçons A1 déplacées.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const { root, load } = require('./gattegno-loader.cjs')
const { courses } = load('src/grammaire/theory/fle/course')
const { unitTitles } = load('src/fle/dossier/parcours')
const { lectures, readingBank, questionsOf } = load('src/fle/lectures/bank')
const { scenarios, sceneCount } = load('src/fle/scenarios/scenes')

const { plannedIllustrations } = load('src/fle/lectures/a1/index')
const units = new Set()
const illustrations = []
const summary = []
const details = []
for (const level of ['A1', 'A2']) {
  const lessons = courses.filter((c) => c.level === level).sort((a, b) => a.n - b.n)
  let dedicated = 0
  let shared = 0
  let situations = 0
  details.push('## ' + level, '', '| Leçon | Banque dédiée | À reprendre |', '| --- | --- | --- |')
  for (const lesson of lessons) {
    const ready = []
    const pending = []
    const subthemes = unitTitles('fle-' + lesson.id)
    assert.ok(subthemes?.length, lesson.id)
    for (const [unit, title] of subthemes) {
      assert.ok(!units.has(unit), 'Sous-thème en double · ' + unit)
      units.add(unit)
      const bank = readingBank(unit)
      if (!bank) {
        assert.equal(scenarios(unit).length, sceneCount, unit)
        pending.push(title)
        continue
      }
      assert.equal(bank.length, 25, unit)
      for (const row of bank) {
        assert.equal(questionsOf(row).length, 5, unit)
        assert.equal(questionsOf(row, true).length, 7, unit)
      }
      situations += bank.length
      const plans = plannedIllustrations(unit)
      if (plans) {
        assert.equal(plans.length, bank.length)
        illustrations.push('### ' + level + '.' + lesson.n + ' · ' + title, '', '| Situation | Description de l’image à créer |', '| --- | --- |')
        plans.forEach(({ description, lecture }, index) => {
          assert.equal(lecture, bank[index])
          illustrations.push('| ' + (index + 1) + '. ' + lecture[0] + ' | ' + description + ' |')
        })
        illustrations.push('')
      }
      ready.push(title + (plans ? ' (texte seul)' : ''))
    }
    dedicated += ready.length
    shared += pending.length
    const label = level + '.' + lesson.n + ' · ' + lesson.title
    details.push(
      '| ' + label + ' | ' + (ready.join('<br>') || '—') + ' | ' + (pending.join('<br>') || '—') + ' |',
    )
  }
  details.push('')
  summary.push(
    '| ' +
      [level, lessons.length, dedicated + shared, dedicated, shared, situations, 2 * situations].join(' | ') +
      ' |',
  )
}
for (const unit of Object.keys(lectures)) assert.ok(units.has(unit), 'Banque sans sous-thème · ' + unit)

const report = [
  '# Compréhension écrite · Suivi par sous-thème A1 et A2',
  '',
  '[Suivi de la refonte FLE](taches-refonte-fle.md) · [Choisir les questions](dossiers-fle.md#choisir-les-questions-dune-lecture-ou-dune-écoute) · [Charte des illustrations](charte-images-fle.md)',
  '',
  'Dans **Générer → Communication → Compréhension écrite**, chaque sous-thème propose des lectures. Le tableau distingue deux sources.',
  '',
  '- **Banque dédiée** · 25 situations propres au sous-thème, chacune avec deux textes de difficulté différente. Les cinq questions de la version facile sont complétées par deux questions dans la version avancée. Les deux versions comptent pour une seule situation.',
  '- **À reprendre** · Les ' +
    sceneCount +
    ' situations utilisent encore des modèles communs à plusieurs sous-thèmes. Varier le document, le besoin de la personne et la décision à prendre. Changer les noms et les chiffres ne suffit pas.',
  '',
  'Les deux dernières colonnes comptent uniquement les [banques dédiées](../../src/fle/lectures/bank.ts). Les lectures de base des dossiers et les ressources de la bibliothèque sont suivies séparément.',
  '',
  '| Niveau | Leçons | Sous-thèmes | Banques dédiées | À reprendre | Situations dédiées | Textes des deux versions |',
  '| --- | ---: | ---: | ---: | ---: | ---: | ---: |',
  ...summary,
  '',
  ...details,
  ...(illustrations.length ? [
    '## Illustrations en attente',
    '',
    'Une image individuelle par situation, commune aux deux niveaux. Les descriptions sont réservées aux paramètres de la fiche. Pour les choix illustrés, associer chaque proposition à la question et à sa scène avant de mélanger les réponses. Les fiches en texte seul proposent le QCM texte et la réponse en phrase.',
    '',
    ...illustrations,
  ] : []),
  '## Actualiser le suivi',
  '',
  'Après ajout d’une banque, lancer `node scripts/documenter-lectures-fle.cjs`. Avec `--check`, la commande vérifie que ce tableau correspond au générateur. Elle contrôle les effectifs et les rattachements. La diversité des situations et la pertinence des réponses demandent aussi une relecture.',
  '',
  'Pour contrôler les textes, le tirage, les formats de réponse disponibles et les corrigés, lancer `node --test scripts/test-fle-lectures.cjs scripts/test-fle-ce-a1.cjs scripts/test-fle-ce-visuels.cjs`.',
  '',
].join('\n')

const file = root + '/docs/grammaire/lectures-fle.md'
if (process.argv.includes('--check')) assert.equal(fs.readFileSync(file, 'utf8'), report)
else fs.writeFileSync(file, report)
console.log(summary.join('\n'))
