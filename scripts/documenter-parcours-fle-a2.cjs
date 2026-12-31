// node scripts/documenter-parcours-fle-a2.cjs --write actualise les tableaux du générateur.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const { root, load } = require('./gattegno-loader.cjs')
const { courses } = load(root+'/src/grammaire/theory/fle/course')
const { fleTypes } = load(root+'/src/fle/catalog')
const { fleMenu } = load(root+'/src/fle/activity-menu')
const { unitTitles, unitFor, vocabulary, wordBank } = load(root+'/src/fle/dossier/parcours')
const { situationBanks } = load(root+'/src/fle/grammaire/banks')
const { trainingCases } = load(root+'/src/fle/entrainement/Grammaire')
const { atelierGrammaire } = load(root+'/src/fle/grammaire/ateliers')
const { objectives } = load(root+'/src/fle/entrainement/plan')
const { catalogue } = load(root+'/src/fle/entrainement/catalogue')
const { progression } = load(root+'/src/fle/entrainement/progression')
const docs = root+'/docs/grammaire/'
const dest = docs+'exercices-a2-par-sous-theme.md'
const guide = fs.readFileSync(docs+'catalogue-exercices-a2.md','utf8')
const lessons = courses.filter(l=>l.level==='A2')
const code = (prefix,id)=>prefix+String(id).padStart(2,'0')
// Le format 51 utilise les formules des salutations A1. Les trois anciens
// accès 16, 25 et 26 ont des remplaçants dans le parcours commun.
const core = new Map(progression.flatMap(([,tasks])=>tasks).filter(([id])=>id!==51))
const all = catalogue('vocabulaire').flatMap(s=>s.titles).filter(t=>![16,25,26].includes(t.id))
const grammar = catalogue('grammaire').flatMap(s=>s.titles)
const entries = new Map(guide.split('\n').filter(s=>/^\| [VG]\d\d \|/.test(s)).map(s=>{
  const cells=s.split('|').slice(1,-1).map(c=>c.trim())
  assert.ok(cells.length===4 && cells.every(Boolean),s)
  return cells
}))
for (const {id,title} of all) assert.equal(entries.get(code('V',id)),core.get(id) ?? title,code('V',id))
for (const {id,title} of grammar) assert.equal(entries.get(code('G',id)),title,code('G',id))
assert.equal(entries.size,all.length+grammar.length)
assert.equal(all.length,46)
assert.equal(grammar.length,16)
assert.equal(core.size,21)

const lines = [
  '# Exercices et corrigés des 55 sous-thèmes A2','',
  '[Les 62 consignes avec exemples](catalogue-exercices-a2.md) · [Méthode de vocabulaire](vocabulaire-a2.md) · [Plan de grammaire](exercices-fle-a2.md)','',
  'Les nombres indiquent les formats de vocabulaire disponibles sur 46, y compris les compléments. Seuls les codes absents sont indiqués. La colonne « Parcours » compte les exercices de la progression commune sur 21, avec les quinze mots de départ. Les autres formats se trouvent dans les groupes « En plus ».','',
  'Les 16 formats G01 à G16 s’ajoutent à la fiche courte et aux exercices en contexte. Pour chaque sous-thème, lire la consigne en gras puis comparer la réponse avec le modèle. Les exemples G11, G12 et G14 viennent du tirage 0. Un nouveau tirage change les situations. En production libre, accepter les autres réponses qui respectent la situation et la règle.','',
]
for(let i=0;i<lessons.length;i+=6) lines.push(lessons.slice(i,i+6).map(l=>'[A2.'+l.n+'](#a2'+l.n+')').join(' · '),'')
const seen=new Set()
const coverage=new Set()
for(const lesson of lessons) {
  const topic='fle-'+lesson.id
  lines.push('## A2.'+lesson.n,'','**'+lesson.title+'**','',
    '| Sous-thème | Parcours | Avec 15 mots | Avec toute la banque |',
    '| --- | --- | --- | --- |')
  const examples=[]
  for(const [unit,title] of unitTitles(topic)) {
    assert.ok(!seen.has(unit),unit)
    seen.add(unit)
    const activity=fleTypes.find(t=>t.topic===topic && unitFor(t)===unit)
    const initial=vocabulary(lesson,unit), bank=wordBank(lesson,unit)
    assert.equal(initial.length,15)
    function summary(words) {
      const items=fleMenu(activity,{topic,exerciseType:activity.id,fleVocabulary:{unit,words}}).items
      const training=items.map(item=>item.options?.training).filter(Boolean)
      const ids=new Set(training.filter(t=>t.subject==='vocabulaire').map(t=>t.ids[0]))
      assert.deepEqual(training.filter(t=>t.subject==='grammaire').map(t=>t.ids[0]),grammar.map(t=>t.id),unit)
      for(const id of ids) coverage.add(id)
      const order=training.filter(t=>t.sequence==='a2').map(t=>t.ids[0])
      assert.deepEqual(order,[...core.keys()].filter(id=>ids.has(id)),unit)
      for(const item of items.filter(i=>i.options?.part==='grammaire' && i.options.training))
        assert.equal(item.options.grammarRevision,situationBanks.get(unit).revision,unit)
      const absent=all.filter(t=>!ids.has(t.id)).map(t=>code('V',t.id))
      return {count:training.filter(t=>t.sequence==='a2').length,
        label:'**'+ids.size+'**'+(absent.length?' · sauf '+absent.join(', '):' · tous')}
    }
    const start=summary(initial), full=summary(bank)
    lines.push('| '+title+' | '+start.count+'/'+core.size+' | '+start.label+' | '+bank.length+' mots · '+full.label+' |')
    const {goal}=objectives.get(unit)
    const situations=situationBanks.get(unit)
    assert.ok(situations?.cases.length >= 50,unit)
    const changes=[11,12].map(id=>trainingCases(situations,0,id)[0])
    const [{production,full:model}]=trainingCases(situations,0,14)
    assert.ok(production && model && changes.every(c=>c.source && c.change && c.full),unit)
    examples.push('### '+title,'','**15 mots** · '+initial.map(w=>w.word).join(' · '),'','**Objectif** · '+goal+' · '+situations.cases.length+' situations','',
      ...[4,7,8,16].flatMap(id=>{
        const atelier=atelierGrammaire(unit,id,situations.revision)
        return atelier?['- '+code('G',id)+' · **'+atelier[0]+'** · '+atelier[1]]:[]
      }),
      ...changes.map(({source:a,change:b,full:c},i)=>'- G'+(11+i)+' · '+a+' (**'+b+'**) → '+c),
      '- G14 · **'+production+'** → '+model,'')
  }
  lines.push('',...examples)
}
assert.equal(lessons.length,24)
assert.equal(seen.size,55)
assert.deepEqual(coverage,new Set(all.map(t=>t.id)))
lines.push('<!-- node scripts/documenter-parcours-fle-a2.cjs --write -->','')
const text=lines.join('\n')
if(process.argv.includes('--write')) fs.writeFileSync(dest,text)
else assert.ok(fs.readFileSync(dest,'utf8')===text,'Actualiser les tableaux A2 avec --write')
console.log('24 leçons, 55 sous-thèmes, 62 formats, 110 transformations et 55 productions vérifiés.')
