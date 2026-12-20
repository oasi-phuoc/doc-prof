const { test } = require('node:test')
const assert = require('node:assert/strict')
const { createElement } = require('react')
const { renderToStaticMarkup } = require('react-dom/server')
const { root, load } = require('./gattegno-loader.cjs')
const get = file => load(root + '/src/fle/' + file)
const { situationBanks } = get('grammaire/banks')
const { trainingCases, Grammar } = get('entrainement/Grammaire')
const { chapter, unitFor } = get('dossier/parcours')
const { ordered, redrawDossier } = get('dossier/worksheet')
const { fleMenu } = get('activity-menu')
const { fleTypes } = get('catalog')
const { generateFle } = get('generate')
const { EncounterPage } = get('enchante/EncounterPage')
const { LessonPage } = get('b1/LessonPage')
const { Dossier } = get('dossier/Dossier')

function render(view, props, correction) {
  const html = renderToStaticMarkup(createElement(view, { ...props, correction }))
  assert.doesNotMatch(html, /undefined|NaN|\[[^\]]+\]/)
  if (!correction) assert.doesNotMatch(html, /Corrigé|✓|class="fd-key"/)
  return html
}

test('Une situation compte une fois, même avec plusieurs présentations', () => {
  const all = new Set()
  const units = Object.keys(require('../src/fle/entrainement/objectifs.json')).filter(unit => !unit.endsWith('A2') && !unit.startsWith('a2-'))
  assert.equal(units.length,81)
  for (const unit of units) assert.ok(situationBanks.has(unit),unit)
  const {shortSeries} = get('grammaire/a1/lecons')
  assert.equal(shortSeries.length,4)
  const banks = new Map(situationBanks)
  for(const bank of shortSeries) banks.set(bank.unit,bank)
  for (const [unit, bank] of banks) {
    const { cases } = bank
    assert.ok(cases.length >= 50, unit)
    assert.equal(new Set(cases.map(c => c.id)).size, cases.length)
    for (const field of ['cue','full','source','prompt']) {
      const keys = cases.map(c => c[field].toLowerCase().replace(/\d+/g,'#').replace(/[^\p{L}#]/gu,''))
      assert.equal(new Set(keys).size, cases.length, unit + ' · ' + field)
    }
    // Repère aussi les mots réordonnés ou les variantes trop proches.
    // Ce seuil signale les paires à relire, il ne juge pas le sens d'un scénario.
    const tokens = cases.map(c => c.full.toLowerCase().match(/\p{L}+/gu))
    tokens.forEach((a,i) => {
      for (let j = i+1; j < tokens.length; j++) {
        const b = tokens[j]
        const common = a.filter(w => b.includes(w))
        assert.ok(common.length < 0.72*Math.max(a.length,b.length), cases[i].id + ' et ' + cases[j].id)
      }
    })
    for (const c of cases) {
      assert.ok(!all.has(c.full), c.full)
      all.add(c.full)
      assert.equal(c.gap.split('…').length, 2)
      assert.equal(c.gap.replace('…',c.answer), c.full)
      assert.equal(new Set([c.answer,c.wrong,c.other]).size, 3)
      assert.ok(c.wrong && c.other && c.reason && c.change && c.cue.endsWith('?'), c.id)
      assert.doesNotMatch(c.full, /[[\]]| +[.,]|[Jj]e [aéiou]|[’] |n’a pas (une? |des )/)
      if (unit === 'a1-l03' || unit === 'banqueA2') assert.match(c.answer, /^n(e |’)\S+ pas$/)
      if (unit === 'a2-l12' || unit === 'poterieA2') {
        assert.match(c.answer, /^(le|la|l’|les)$/)
        assert.ok(c.source.includes(c.change.split('« ')[1].split(' »')[0]))
      }
    }
  }
})

test('Les fiches et les 17 activités ne se donnent pas les réponses', () => {
  for (const [unit, bank] of situationBanks) {
    if (unit.startsWith('b1-')) continue
    const activity = fleTypes.find(t => unitFor(t) === unit)
    const menu = fleMenu(activity,{topic:activity.topic, exerciseType:activity.id})
    const choices = menu.items.filter(t => t.options?.part === 'grammaire')
    assert.equal(choices.length,18,unit)
    assert.ok(choices.every(t => t.options.grammarRevision === 1))
    const compact = choices.find(t => !t.options.training)
    const page = { exerciseType:compact.type.id, fleDossier:compact.options }
    const face = generateFle(page, 42).items[0].flePage.dossier
    const changed = redrawDossier(face.options,57,0,undefined,unit)
    const props = {lesson:activity.lesson, face}
    const student = render(Dossier, props, false)
    const key = render(Dossier, props, true)
    assert.notEqual(student, render(Dossier, {...props,face:{...face, options:changed}}, false))
    assert.equal(student,render(Dossier, JSON.parse(JSON.stringify(props)),false))
    const picked = ordered(bank.cases,42).slice(0,5)
    for (const c of picked) {
      assert.ok(student.includes(c.id) && key.includes(c.full), c.id)
      assert.ok(!student.includes(c.full), c.id)
    }
    const used = new Set(picked.map(c => c.id))
    for (let id = 1; id <= 17; id++) {
      const task = { id, draw:42, unit, chapter:chapter(unit), hints:true, revision:1 }
      const cases = trainingCases(bank,42,id)
      assert.ok(cases.length)
      const sheet = render(Grammar,task,false)
      const answers = render(Grammar,task,true)
      for (const c of cases) {
        assert.ok(!used.has(c.id), c.id)
        used.add(c.id)
        if ([6,8,9,11,12,13,14,15,17].includes(id)) assert.ok(answers.includes(c.full),c.id)
        if ([6,8,9,11,12,13,14,16].includes(id)) assert.ok(!sheet.includes(c.full),c.id)
      }
    }
    const previous = render(Dossier,{...props,face:{...face,options:{part:'grammaire'}}},false)
    assert.ok(!previous.includes('data-case='))
  }
})

test('B1.1 · une réponse guidée, une transformation et une production avec modèle', () => {
  const points = fleTypes.filter(t => t.topic === 'fle-b1-l01' && t.part === 'point')
  assert.equal(points.length,2)
  for (const activity of points) {
    const page = { topic:activity.topic, exerciseType:activity.id }
    const options = fleMenu(activity,page).current.options
    const { dossier, variant } = generateFle({...page, fleDossier:options},11).items[0].flePage
    const bank = situationBanks.get(dossier.unit)
    const props = {activity, draw:variant}
    const student = render(LessonPage,props,false)
    const key = render(LessonPage,props,true)
    for (const i of [0,3,4]) {
      const c = ordered(bank.cases,variant)[i]
      assert.ok(student.includes(c.id) && !student.includes(c.full) && key.includes(c.full), c.id)
    }
    assert.doesNotMatch(render(LessonPage,{activity},false),/data-case=/)
  }
})

test('Les fiches courtes gardent leurs anciennes sélections et renouvellent les nouvelles', () => {
  const series = fleTypes.filter(t=>t.page === 'text' && t.topic.startsWith('fle-a1-')).map(t=>t.id.slice(4,-5))
  assert.equal(series.length,33)
  for (const id of [...series,'a2-l04-1','a2-l12-1']) {
    const taken = new Set()
    for (const exercise of ['text','write']) {
      const page = { exerciseType:'fle-'+id+'-'+exercise }
      const draw = generateFle(page,35).items[0].flePage.encounter
      assert.equal(draw.selection.grammarRevision,1)
      for (const row of draw.selection.rows) {
        assert.ok(!taken.has(row))
        taken.add(row)
      }
      const saved = generateFle({...page,fleSelection:draw.selection},99).items[0].flePage.encounter
      assert.deepEqual(saved.selection,draw.selection)
      assert.ok(render(EncounterPage,{draw},true).includes('Corrigé'))
      if (/^a1-l2[1-4]-/.test(id)) continue // ces pages n'avaient aucun tirage
      const old = {rows:exercise === 'write' ? (/nationalites|metiers/.test(id)?[0,1,2,3]:[0,1]) : [0,1,2]}
      const oldDraw = generateFle({...page,fleSelection:old},99).items[0].flePage.encounter
      assert.deepEqual(oldDraw.selection,old)
      assert.notEqual(render(EncounterPage,{draw},false),render(EncounterPage,{draw:oldDraw},false))
    }
  }
})

test('Catalogue A1 · 62 banques, avec leurs corrections et leurs anciennes révisions', () => {
  const {grammarBankFor} = load(root + '/src/grammaire/curriculum/registry')
  const {a1Lesson} = get('grammaire/a1')
  const links = require('../src/grammaire/theory/fle/entrainements.json')
  const extras = require('../src/fle/grammar-paths.json')
  const ids = new Set([
    ...Object.entries(links).filter(([sheet])=>sheet.startsWith('a1-')).flatMap(([,ids])=>ids),
    ...Object.entries(extras).filter(([topic])=>topic.startsWith('fle-a1-')).flatMap(([,paths])=>Object.values(paths.Grammaire ?? {}).flat()),
  ])
  const banks = [...ids].map(id=>grammarBankFor(id,'A1')).filter(Boolean)
  assert.equal(banks.length,62)
  let lessons = 0, contextual = 0
  for(const {activityId,revision,units} of banks) {
    const stimuli = units.map(u => {
      assert.ok(u.answers.length && u.explanation, u.id)
      const text = u.kind==='match' ? u.pairs.map(p=>p.left).sort().join(' ')
        : u.kind==='order' ? u.answers[0] : [u.cue,u.prompt].join(' ')
      return text.toLowerCase().replace(/\d+/g,'#').replace(/[^\p{L}#]/gu,'')
    })
    assert.ok(new Set(stimuli).size >= 50,activityId)
    const sheet = activityId.split('-curriculum-fle-')[1]
    if (sheet) {
      lessons++
      const {cases} = a1Lesson(sheet)
      assert.equal(units.length,cases.length)
      assert.equal(grammarBankFor(activityId,'A1','fle-'+sheet+'-1')?.revision,'fle-'+sheet+'-1')
      for(const [i,u] of units.entries()) {
        assert.equal(u.prompt.replace('___','…'),cases[i].prompt)
        assert.deepEqual(u.answers,[cases[i].answer])
        assert.equal(u.options.filter(o=>o.text===cases[i].answer).length,1)
      }
    }
    if (revision.endsWith('-situations-1')) {
      contextual++
      const old = revision.replace(/-situations-1$/,'')
      assert.equal(grammarBankFor(activityId,'A1',old)?.revision,old)
    }
  }
  assert.equal(lessons,13)
  assert.equal(contextual,6)
})

test('Les questions du catalogue choisies avant le lot 2 gardent leur texte et leur corrigé', () => {
  const {previousFlePracticeBanks} = load(root + '/src/grammaire/curriculum/fle-practice')
  for (const bank of previousFlePracticeBanks.filter(b=>b.level==='A1')) {
    const sheet = bank.activityId.split('-curriculum-fle-')[1]
    const page = {exerciseType:'fle-'+sheet+'-drill',fleResourceKey:bank.activityId,count:2}
    const ids = [bank.units[5].id,bank.units[0].id]
    const frozen = generateFle({...page,fleSelection:{drill:ids}},54).items
    assert.deepEqual(frozen.map(item=>item.grammar.id),ids,sheet)
    assert.equal(frozen[0].grammar.unit.prompt,bank.units[5].prompt,sheet)
    assert.deepEqual(frozen[1].grammar.unit.answers,bank.units[0].answers,sheet)
    const current = generateFle(page,54).items
    assert.ok(current.every(item=>item.grammar.id.startsWith('fle-'+sheet+'-2-')),sheet)
  }
})
