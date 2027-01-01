// Bilan par sous-thème, sans recompter la bibliothèque transversale de communication B1.
// Exécuter depuis la racine avec node scripts/bilan-competences-fle.cjs > bilan.json
const { root, load } = require('./gattegno-loader.cjs')
const { existsSync } = require('node:fs')
const { createElement } = require('react')
const { renderToStaticMarkup } = require('react-dom/server')
const { strict: assert } = require('node:assert')
const get = p => load(root + '/src/fle/' + p)
const { fleTypes } = get('catalog')
const { fleMenu } = get('activity-menu')
const { defaultPage } = load(root + '/src/math/catalog')
const { comprehensionPicks } = load(root + '/src/components/generator/fle-selection')
const { labels, writtenChoices, dedicatedReplies } = get('documents')
const { readingLevel } = get('documents/lectures/support')
const { chapter } = get('dossier/parcours')
const { lessonB1 } = get('b1/programme')
const { documentsFor, listeningOrder } = get('co/media')
const { scenarios } = get('scenarios/scenes')
const { speakingStories } = get('scenarios/speakingStories')
const { scenarioPlay } = get('dossier/RoleCards')
const { writingVersion } = get('ecriture/bank')
const { ScenarioPage } = get('scenarios/ScenarioPage')
const { scripts } = get('co/banque')
const { localDocuments, localMissions } = get('voix-provisoires')
const { ready, withoutArt, titles } = get('fide/catalogue')
const { scenarios: missionsById } = get('fide/parcours')
const { listeningScenes, priorityScenes } = get('listening-set')
const present = src => Boolean(src && existsSync(root + '/public' + src))
const genres = {
  ce: Object.values(labels),
  co: ['Dialogue', 'Annonce', 'Présentation et récit', 'Émission de radio', 'Publicité', 'Message vocal', 'Consignes'],
  pe: ['Situation de départ', 'Réponse à un courriel', 'Réponse à un message'],
}
// Le suivi inclut la bibliothèque B1 et déduplique les missions proposées dans plusieurs menus.
const status = new Map()
function mission(id) {
  if (!status.has(id)) {
    const illustrated = !withoutArt.has(id)
    if (illustrated) {
      assert.equal(missionsById[id].transfer.image, 'fle/fide/'+id+'-transfert', id)
      for (const suffix of ['1','2','3','4','a','b','c','transfert']) {
        assert.ok(present('/lib/images/fle/fide/'+id+'-'+suffix+'.webp'), id+' · '+suffix)
      }
    }
    status.set(id, { id, title: titles[id], illustrated, audio: present(localMissions.get(id)?.src) })
  }
  return status.get(id)
}
const catalogue = []
const units = new Set(), audio = new Set(), roles = new Set(), data = []
const count = (values, keys) => keys.map(key => values.filter(v => v.genre === key).length)
for (const type of fleTypes) {
  const block = { ...defaultPage(type.topic.slice(0, 6)), topic: type.topic, exerciseType: type.id }
  const menu = fleMenu(type, block)
  const unit = menu.unit || menu.topic
  if (units.has(unit)) continue
  units.add(unit)
  const level = type.lesson === 'B1' ? 'B1' : type.lesson.level
  assert.equal(readingLevel(unit), 'fle-' + level.toLowerCase(), unit)
  const picks = skill => comprehensionPicks(menu, block, skill)
  const read = writtenChoices(unit, 'CE'), write = writtenChoices(unit, 'PE')
  // Communication B1 propose aussi des activités transversales sans numéro de piste.
  // Dans le suivi, seuls les formats de la banque propre à l’accès sont ventilés.
  const library = unit === 'fle-b1-communication'
  if (!library) {
    assert.equal(read.length, picks('CE').length, unit)
    assert.equal(write.length, picks('PE').length, unit)
  }
  const documents = documentsFor(unit)
  const tracks = library ? listeningOrder(unit) : picks('CO').map(p => p.track)
  const listen = tracks.map(index => documents[index])
  const row = {
    level, unit, label: chapter(unit)?.title ?? lessonB1(unit)?.title ?? missionsById[ready[unit]?.[0]]?.theme ?? unit,
    ce: count(read, Object.keys(labels)), co: count(listen, genres.co), pe: count(write, ['situation', 'mail', 'sms']),
    missions: (ready[unit] ?? []).map(id => mission(id).id),
    missing: (scripts[unit] ?? []).filter(doc => !present(doc.src)).map(doc => doc.titre),
  }
  assert.equal(row.co.reduce((a, b) => a + b), listen.length, unit)
  catalogue.push(row)
  if (library) continue
  for (const { src } of listen) {
    assert.ok(present(src), src)
    audio.add(src)
  }
  const tasks = scenarios(unit)
  const games = tasks.map((_, scenario) => scenarioPlay({ unit, part: 'PO', options: { part: 'PO', scenario } }))
  const goals = new Set(games.map(g => g.goal))
  for (const goal of goals) roles.add(goal)
  const stories = picks('PO2').map(({ scenario }) => speakingStories(unit)[scenario])
  const poArt = stories.filter(s => s.images?.length === 4 && s.images.every(present)).length
  const peArt = write.filter((item, scenario) => {
    if (item.genre !== 'situation') return false
    const face = { unit, part: 'PE', options: { part: 'PE', scenario, ...writingVersion(unit) } }
    const html = renderToStaticMarkup(createElement(ScenarioPage, { face, level, correction: false }))
    const srcs = [...html.matchAll(/<img[^>]*?src="([^"]+)"/g)].map(m => m[1]).filter(src => src.startsWith('/lib/'))
    return srcs.some(present)
  }).length
  const priorities = new Set(priorityScenes(unit))
  data.push({
    ...row,
    replies: count(dedicatedReplies(unit), ['mail', 'sms']),
    peArt, po1: games.length, goals: goals.size, po2: stories.length, poArt,
    coScenes: listeningScenes.filter(x => priorities.has(x.code)).length,
  })
}
assert.ok(listeningScenes.every(x => present(x.src) && present(x.image)))
const missions = new Set(Object.values(ready).flat())
assert.equal(status.size, missions.size)
const allAudio = new Set(audio)
for (const doc of documentsFor('fle-b1-communication')) {
  assert.ok(present(doc.src), doc.src)
  allAudio.add(doc.src)
}
console.log(JSON.stringify({
  catalogue, media: [...status.values()], genres, audio: audio.size, withLibrary: allAudio.size, temporary: localDocuments.filter(c => audio.has(c.src)).length,
  roles: roles.size, scenes: listeningScenes.length, missions: missions.size,
  pendingArt: [...missions].filter(id => withoutArt.has(id)).length, data,
}, null, 2))
