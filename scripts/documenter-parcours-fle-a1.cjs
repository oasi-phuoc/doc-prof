// node scripts/documenter-parcours-fle-a1.cjs --write actualise le tableau à partir du générateur.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const { root, load } = require('./gattegno-loader.cjs')
const { courses } = load(root + '/src/grammaire/theory/fle/course')
const { unitTitles, vocabulary, wordBank, wordsPerPage } = load(root + '/src/fle/dossier/parcours')
const { objectives, trainingPlan, identityOrder } = load(root + '/src/fle/entrainement/plan')
const { greetingPages, greetingTheory, greetingUnit } = load(root + '/src/fle/salutations')
const { progression } = load(root + '/src/fle/entrainement/progression')
const menuVocabulary = new Map(progression.flatMap(([,tasks]) => tasks))
const { catalogue, presets } = load(root + '/src/fle/entrainement/catalogue')
const { situationBanks } = load(root + '/src/fle/grammaire/banks')
const { atelierA1 } = load(root + '/src/fle/grammaire/a1/ateliers')
const { grammarTarget } = load(root + '/src/fle/grammaire/cibles')
const { exerciseTitle } = load(root + '/src/fle/entrainement/titles')
const { trainingCases } = load(root + '/src/fle/entrainement/Grammaire')
const { fleTypes } = load(root + '/src/fle/catalog')
const { unitFor } = load(root + '/src/fle/dossier/parcours')
const { fleMenu } = load(root + '/src/fle/activity-menu')
const specific = {
  nationalites:['Accorder la nationalité','L’adjectif s’accorde avec la personne ou le groupe.','Il est suisse. Parlez de ses deux sœurs.<br>→ Elles sont suisses.'],
  metiers:['Présenter un métier','Accorder le nom de métier et choisir son article.','Paul est boulanger. Et Léa ?<br>→ Léa est boulangère.'],
  'a1-l02':['Déterminants possessifs','Identifier la personne, puis le genre, le nombre et le premier son du nom.','Je regarde … photos avec … amie.<br>→ Je regarde mes photos avec mon amie.'],
  etatCivil:['Parler de sa situation familiale et la situer dans le temps','Accorder le verbe et l’adjectif avec la personne décrite. Distinguer la date du mariage et la durée de la vie commune.','Elles se sont mariées … 2019. Elles sont mariées … plusieurs années.<br>→ Elles se sont mariées en 2019. Elles sont mariées depuis plusieurs années.'],
  parente:['Présenter sa famille élargie','Choisir à, de ou avec selon le lien. Employer d’ devant une voyelle.','Le frère … Ali est marié … Léa. Sa sœur est en couple … Pablo.<br>→ Le frère d’Ali est marié à Léa. Sa sœur est en couple avec Pablo.'],
}
const docs = root + '/docs/grammaire/'
const output = docs + 'exercices-a1-par-sous-theme.md'
const guide = fs.readFileSync(docs + 'catalogue-exercices-a1.md', 'utf8').split('\n')
const lessons = courses.filter(c => c.level === 'A1')
const code = (subject, id) => (subject === 'grammaire' ? 'G' : 'V') + String(id).padStart(2, '0')

// Les exemples restent rédigés à la main. Signaler une consigne ou une séance devenue obsolète.
function checkGuide(subject) {
  const formats = catalogue(subject).flatMap(stage => stage.titles)
  // Les consignes de la progression A1 priment sur les formats archivés.
  if (subject === 'vocabulaire') {
    for (const [id, title] of menuVocabulary) {
      const slot = formats.find(t => t.id === id)
      if (slot) slot.title = title
      else formats.push({id, title})
    }
    formats.sort((a,b) => a.id - b.id)
  }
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

checkGuide('vocabulaire')
const vocab = [...menuVocabulary.keys()]
const grammar = checkGuide('grammaire')
function available(words, subject, unit) {
  const options = subject === 'vocabulaire' ? { subject, sequence: 'a1' } : {subject}
  return new Set(trainingPlan(words, options, unit).flatMap(s => s.session.tasks.map(t => t.id)))
}

function summary(words, unit) {
  const ids = available(words, 'vocabulaire', unit)
  for (const id of ids) assert.ok(menuVocabulary.has(id), unit)
  const omitted = vocab.filter(id => !ids.has(id)).map(id => code('vocabulaire', id))
  return '**' + ids.size + '**' + (omitted.length ? ' · sauf ' + omitted.join(', ') : ' · tous')
}

const lines = [
  '# Exercices disponibles dans les 85 sous-thèmes A1', '',
  '[Consignes et exemples corrigés](catalogue-exercices-a1.md) · [Guide de vocabulaire](vocabulaire-a1.md) · [Plan de grammaire](exercices-fle-a1.md)', '',
  '## Lire le tableau', '',
  '**Vocabulaire** · Les deux colonnes comparent les mots de départ à la banque complète. Le nombre en gras indique combien des ' + vocab.length + ' formats de la progression sont accessibles. Les codes qui suivent « sauf » indiquent les formats absents pour ces mots.', '',
  '**Grammaire** · Les rubriques spécialisées indiquent les formats du menu actif. Les autres parcours utilisent des banques de 50 situations. Les exemples G11 et G12 donnent une transformation et son corrigé quand ces activités sont proposées. L’identité dispose d’une sélection propre. Les salutations suivent un parcours distinct.', '',
  '## Accès par leçon', '',
]
for (let i = 0; i < lessons.length; i += 6) {
  lines.push(lessons.slice(i, i + 6).map(l => '[A1.' + l.n + '](#a1' + l.n + ')').join(' · '), '')
}

// Le plan enseignant conserve une introduction rédigée à la main. Les intitulés,
// cas corrigés et critères dépendent du menu actif et de la révision de la banque.
const teacherGuide = docs + 'exercices-fle-a1.md'
const header = fs.readFileSync(teacherGuide, 'utf8').split('<!-- plan automatique -->')[0].trimEnd()
const grammarCodes = ids => ids.map(id => code('grammaire', id) + ' · ' + exerciseTitle('grammaire',id,'identite')).join(' → ')
const row = cells => '| ' + cells.map(s => s.replaceAll('|', '\\|')).join(' | ') + ' |'
const plan = [header, '', '<!-- plan automatique -->', '', '## Progression des ateliers de grammaire', '',
  '| Étape | Activités dans le menu |', '| --- | --- |']
for(const [i, stage] of catalogue('grammaire').entries()) {
  plan.push(row([(i+1)+' · '+stage.name, stage.titles.map(({id}) => code('grammaire', id)+' · '+exerciseTitle('grammaire',id)).join('<br>')]))
}
const greetings = greetingPages.filter(([id,,subject])=>subject === 'Grammaire' && !greetingTheory(id)).map(([,name])=>name)
plan.push('', '### Deux parcours particuliers', '',
  '- **Les salutations** · ' + greetings.join(' → ') + '.', '',
  '- **L’identité** · ' + grammarCodes(identityOrder) + '.', '',
  '## Choisir une activité par sous-thème', '',
  'Les liens ouvrent les exercices de la leçon et les exemples de transformation. La dernière colonne donne un exemple de transformation (G11) en A1.3 et A1.4, ou de réponse en situation (G13) pour les autres ateliers concernés. Une autre formulation est recevable si elle respecte le repère grammatical et le contexte.', '')
const seen = new Set()
for (const lesson of lessons) {
  const specialist=[]
  const ref='a1'+lesson.n
  plan.push('### [A1.'+lesson.n+' · '+lesson.title+'](exercices-a1-par-sous-theme.md#'+ref+')', '',
    '| Sous-thème | Objectif | Point à vérifier | Situation et réponse possible |', '| --- | --- | --- | --- |')
  lines.push('## A1.' + lesson.n, '', '**' + lesson.title + '**', '',
    '| Sous-thème | Vocabulaire · départ | Vocabulaire · banque entière | Grammaire · objectif et transformations |',
    '| --- | --- | --- | --- |')
  for (const [unit, title] of unitTitles('fle-' + lesson.id)) {
    assert.ok(!seen.has(unit), unit)
    seen.add(unit)
    const initial = vocabulary(lesson, unit)
    const bank = wordBank(lesson, unit)
    assert.ok(initial.length && initial.length <= wordsPerPage && initial.length <= bank.length, title)
    const examples = []
    if (unit === greetingUnit) {
      examples.push('Politesse et pronoms sujets', ...greetings)
      plan.push(row([title,'Choisir entre tu et vous','Le pronom et la formule de politesse conviennent à la personne.', 'Exemple oral · Vous arrivez en classe le matin. Saluez votre professeur.<br>→ Bonjour, Monsieur !']))
    } else if(specific[unit]) {
      const type=fleTypes.find(t=>unitFor(t)===unit)
      const menu=fleMenu(type,{topic:type.topic,exerciseType:type.id})
      const groups=new Map()
      for(const {options,section,label} of menu.items) {
        if(options?.part!=='grammaire' || options.context) continue
        const group=groups.get(section) ?? []
        group.push(label)
        groups.set(section,group)
      }
      assert.ok(groups.size,unit)
      for(const [section,labels] of groups) examples.push('**'+section+'** · '+labels.join(' · '))
      plan.push(row([title,...specific[unit]]))
    } else {
      const situations = situationBanks.get(unit)
      const active=situations?.revision===3
      const type=active && fleTypes.find(t=>unitFor(t)===unit)
      const ids = active ? new Set(fleMenu(type,{topic:type.topic,exerciseType:type.id}).items
        .filter(i=>i.options?.training?.subject==='grammaire').flatMap(i=>i.options.training.ids))
        : available(initial,'grammaire',unit)
      assert.deepEqual(ids, new Set(active ? [4,6,7,8,11,16] : unit === 'identite' ? identityOrder : grammar), title)
      assert.ok(situations?.cases.length >= 50, unit)
      for(const id of ids) {
        const atelier=atelierA1(unit,id,situations.revision)
        if(!atelier) continue
        assert.equal(atelier[0],exerciseTitle('grammaire',id,unit,situations.revision))
        specialist.push(row([title,code('grammaire',id)+' · '+atelier[0],atelier[1]]))
      }
      const {criterion} = grammarTarget(unit, situations.revision)
      assert.ok(criterion, unit)
      const example = active ? trainingCases(situations,0,11)[0] : ids.has(13) ? trainingCases(situations,0,13)[0] : null
      if(active || ids.has(13)) assert.ok(example?.cue && example?.full, unit)
      plan.push(row([title, objectives.get(unit).goal, criterion, example
        ? (active?example.source+' · '+example.change:example.cue)+'<br>→ '+example.full
        : 'Parcours spécifique · '+ids.size+' activités, voir « L’identité » en haut de page.']))
      examples.push(objectives.get(unit).goal + ' · ' + situations.cases.length + ' situations')
      if (active || unit === 'identite') examples.push([...ids].map(id => code('grammaire',id)).join(' · '))
      for (const id of [11,12].filter(n => ids.has(n))) {
        const [{ source,change,full }] = trainingCases(situations,0,id)
        assert.ok(source && change && full, unit)
        examples.push('G' + id + ' · ' + source + ' (**' + change + '**) → ' + full)
      }
    }
    const describe = words => words.length + ' mots<br>' + summary(words,unit)
    const cells = [title, describe(initial), describe(bank), examples.join('<br>')]
    lines.push('| ' + cells.map(s => s.replaceAll('|', '\\|')).join(' | ') + ' |')
  }
  if(specialist.length) plan.push('', '| Sous-thème | Activité spécifique | Consigne imprimée |', '| --- | --- | --- |', ...specialist)
  lines.push('')
  plan.push('')
}
assert.equal(lessons.length, 24)
assert.equal(seen.size, 85)
lines.push('<!-- Mise à jour avec node scripts/documenter-parcours-fle-a1.cjs --write -->', '')
plan.push('<!-- Mise à jour avec node scripts/documenter-parcours-fle-a1.cjs --write -->','')
for (const [file, rows] of [[output, lines],[teacherGuide, plan]]) {
  const content = rows.join('\n')
  if (process.argv.includes('--write')) fs.writeFileSync(file, content)
  else assert.ok(fs.readFileSync(file, 'utf8') === content, 'Actualiser '+file+' avec node scripts/documenter-parcours-fle-a1.cjs --write')
}
console.log(lessons.length + ' leçons, ' + seen.size + ' sous-thèmes et ' + (vocab.length + grammar.length) + ' formats vérifiés.')
