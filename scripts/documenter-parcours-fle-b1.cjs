// Inventaire reproductible des accès et des exemples du lot 4.
const fs = require('node:fs')
const assert = require('node:assert/strict')
const { root, load } = require('./gattegno-loader.cjs')
const { programme } = load('src/fle/b1/programme')
const { situationBanks } = load('src/fle/grammaire/banks')
const { reuse } = load('src/fle/grammaire/b1/reemploi')
const { lessonSupplements } = load('src/fle/grammar')
const { grammarBankFor } = load('src/grammaire/curriculum/registry')
const library = new Map(
  lessonSupplements('fle-b1-communication')
    .filter((e) => e.bank)
    .map((e) => [e.type.id, e.bank]),
)
const body = [],
  inventory = []
const sample = new Set()
let previous = 0,
  current = 0,
  modes = 0
for (const [topic, lesson] of Object.entries(programme)) {
  const number = Number(topic.slice(-2))
  body.push('## B1.' + number + ' · ' + lesson.title, '')
  const entries = lessonSupplements(topic)
  for (const [i, [notion]] of lesson.points.entries()) {
    const unit = topic.slice(4) + '-' + (i + 1)
    const story = situationBanks.get(unit)
    assert.equal(story.cases.length, 50)
    for (const c of story.cases) {
      assert.ok(!sample.has(c.id))
      sample.add(c.id)
    }
    const [question, transform, open] = [0, 3, 4].map((offset) => story.cases[(number * 7 + offset) % 50])
    const { support, criterion } = reuse(open)
    body.push(
      '### ' + notion + ' · `' + unit + '`',
      '',
      story.rule,
      '',
      '- **Choisir** · ' +
        question.cue +
        ' ' +
        question.prompt +
        ' (' +
        [question.other, question.answer, question.wrong].join(' / ') +
        ')',
      '- **Corrigé** · ' + question.full + ' ' + question.reason,
      '- **Transformer** · ' + transform.source + ' ' + transform.change,
      '- **Exemple** · ' + transform.full,
      '- **Écrire** · ' + support + '. ' + open.production,
      '- **Réponse possible** · ' + open.full + ' ' + criterion,
      '',
    )
    for (const { bank } of entries.filter((e) => e.bank && e.notion === notion)) {
      const id = bank.activityId
      assert.equal(library.get(id), bank)
      const old = grammarBankFor(id, 'B1', bank.revision.replace(/-situations-b1-[12]$/, ''))
      assert.notEqual(old, bank)
      previous += old.units.length
      current += bank.units.length
      modes += bank.presentations.length
      inventory.push(
        '| B1.' +
          number +
          ' | ' +
          notion +
          ' | `' +
          id +
          '` | ' +
          old.units.length +
          ' | ' +
          bank.units.length +
          ' |',
      )
    }
  }
}
assert.equal(inventory.length, library.size)
const report = [
  '# Grammaire FLE B1 · Banques et exemples corrigés',
  '',
  'Dans **FLE B1**, ouvre la leçon puis **Grammaire → La règle en situation**. La fiche propose trois situations différentes. Le bouton de régénération renouvelle les questions. Dans le corrigé, accepte aussi une autre formulation qui respecte le contexte et le critère indiqué.',
  '',
  '**' +
    Array.from(situationBanks.keys()).filter(k=>k.startsWith('b1-')).length +
    ' notions et ' +
    sample.size +
    ' situations** dans les leçons. La bibliothèque et les leçons donnent accès aux mêmes **' +
    library.size +
    ' banques** et à leurs ' +
    modes +
    ' modes de réponse cumulés. Un QCM et sa version à compléter utilisent les mêmes cas. Les nombres de la bibliothèque incluent les cas repris dans les leçons et les différentes opérations sur un même cas.',
  '',
  'Les tableaux et exemples sont produits par `node scripts/documenter-parcours-fle-b1.cjs`. Pour retrouver une situation, lire son identifiant dans `data-case` ou dans la source de la question de la bibliothèque. La dernière partie de l’identifiant indique la position dans la révision.',
  '',
  '## Inventaire par activité',
  '',
  'Le catalogue passe de ' +
    previous +
    ' à ' +
    current +
    ' entrées. Les trois banques de relatifs neutres ont été remplacées. Les autres conservent les situations précédentes et reçoivent 50 entrées. Les anciennes révisions restent disponibles pour les fiches enregistrées. Les effectifs ont été contrôlés par programme. Ces contrôles ne mesurent pas la difficulté en classe et ne recensent pas toutes les réponses acceptables.',
  '',
  '| Leçon | Notion | Activité | Avant | Maintenant |',
  '| --- | --- | --- | ---: | ---: |',
  ...inventory,
  '',
  ...body,
].join('\n')
const out = root + '/docs/grammaire/exercices-b1-par-notion.md'
if (process.argv.includes('--check')) assert.equal(fs.readFileSync(out, 'utf8'), report)
else fs.writeFileSync(out, report)
console.log(sample.size + ' situations, ' + inventory.length + ' banques, ' + current + ' entrées')
