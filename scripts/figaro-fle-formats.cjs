// Generate on demand from the same banks used in the pilot. One line per
// unit and format, including unavailable formats. Do not count a workshop
// as a scored quiz, or a series of six questions as six documents.
const fs = require('node:fs')
const { root, load } = require('./gattegno-loader.cjs')
const { branches } = load(root + '/src/interactive/figaro/programmes')
const { labels } = load(root + '/src/interactive/figaro/policy')
const { fleActivity, genres } = load(root + '/src/interactive/figaro/fle-sheet')
const { hash } = load(root + '/src/interactive/domain/seeds')
const { writtenChoices } = load(root + '/src/fle/documents')
const { documentsFor } = load(root + '/src/fle/co/media')
const { scenarios } = load(root + '/src/fle/scenarios/scenes')
const { speakingStories } = load(root + '/src/fle/scenarios/speakingStories')
const access = { account: 'admin', domains: Object.keys(labels) }
const totals = { units:0, supports:0, quiz:0, workshops:0, unavailable:0, invalid:0, missing:0 }
const failures = []
const rows = []
const media = new Map()
const check = path => {
  if (!media.has(path)) media.set(path, /^\/lib\//.test(path) && fs.existsSync(root + '/public' + path))
  return media.get(path)
}
for (const domain of ['fle-a1','fle-a2','fle-b1']) {
  for (const { topic, units } of branches(access, domain)) {
    for (const unit of units) {
      totals.units++
      const { id, name } = unit
      const inventory = {ce:writtenChoices(id,'CE'), pe:writtenChoices(id,'PE'), co:documentsFor(id).filter(doc => doc?.src)}
      const groups = Object.entries(genres).flatMap(([skill,formats]) => Object.entries(formats).map(([genre,label]) =>
        [skill,genre,label,inventory[skill].filter(row => row.genre === genre).length]))
      groups.push(['po',undefined,'Cartes de rôles',scenarios(id).length],
        ['po-scenes',undefined,'Scènes ou indices',speakingStories(id).length],
        ['co-scenes',undefined,'Quatre dialogues · un tirage',1])
      for (const [skill,genre,label,count] of groups) {
        const row = {domain,topic,id,name,skill,label,count,quiz:0,workshops:0,invalid:0,missing:0}
        rows.push(row)
        if (!count) totals.unavailable++
        for (let i=0;i<count;i++) {
          const {questions,tasks,issues} = fleActivity(unit,skill,genre,(i^hash(id))>>>0,new Set())
          totals.supports++
          if (issues.length || !(questions.length || tasks.length) || tasks.some(t=>!t.prompt || !t.model)) {
            failures.push({id,skill,genre,i,issues})
            row.invalid++
          } else if (questions.length) row.quiz++
          else row.workshops++
          const files = new Set([...questions,...tasks].flatMap(q=>[
            ...q.images??[],...q.choiceImages??[],...q.playlist??[],...Array.isArray(q.audio) ? q.audio : [q.audio],
          ]).filter(Boolean))
          for (const path of files) {
            if (check(path)) continue
            row.missing++
            failures.push({id,skill,genre,i,path})
          }
        }
        for (const key of ['quiz','workshops','invalid','missing']) totals[key]+=row[key]
      }
    }
  }
}
if (process.argv.includes('--csv')) {
  const quote = value => '"' + String(value).replaceAll('"','""') + '"'
  console.log(['Niveau','Thème','Rubrique','Nom','Activité','Format','Supports','Quiz','Ateliers','Invalides','Médias manquants'].join(';'))
  for (const row of rows) console.log(Object.values(row).map(quote).join(';'))
}
console.error({...totals,rows:rows.length,media:media.size})
if (failures.length) {
  console.error(failures.slice(0,20))
  process.exitCode=1
}
