const { test } = require('node:test')
const assert = require('node:assert/strict')
const { root, load } = require('../../scripts/gattegno-loader.cjs')
const figaro = path => load(root + '/src/interactive/figaro/' + path)
const { labels, inventory } = figaro('policy')
const { items } = require('../../src/interactive/pools/catalog.generated.json')
const access = { account: 'admin', domains: [...Object.keys(labels), 'logistique-cfc', 'français'] }
const full = { ...access, account: 'full' }
const numbers = { domain: 'algèbre', topic: 'comparaison', exerciseType: 'nombres-comparer' }
const plus = { domain: 'algèbre', topic: 'addition', exerciseType: 'addition-ligne' }
function sheet(pages, options = {}) {
  return { id: 'test', name: 'Comparaison', updatedAt: 'v1', domains: [...new Set(pages.map(page => page.domain))],
    recipe: { version: 1, seed: 13, pages, libreSnapshot: null, evalMode: false, ...options } }
}

test('Inventaire de la banque directe, après droits et avant validation des formats', () => {
  const all = inventory(access, items)
  assert.equal(all.length, 86)
  assert.equal(all.filter(i => i.guided).length, 2)
  assert.equal(inventory(full, items).length, 82)
  assert.equal(inventory({ ...access, account: null }, items).length, 0)
  assert.equal(inventory({ account: 'partial', domains: ['géométrie'] }, items).length, 18)
  assert.equal(inventory({ ...access, domains: ['logistique-cfc', 'tpf', 'logisitique-eva'] }, items).length, 0)
})

test('Droits des fiches, blocs secondaires, instantanés, contenus hors périmètre et tentatives de renommage', () => {
  const { accessibleWorksheet: check } = figaro('worksheet-access')
  assert.ok(check(access, sheet([numbers, plus])))
  assert.ok(check(full, sheet([numbers])))
  const french = { ...numbers, domain: 'français' }
  assert.ok(check(access, sheet([numbers, french])))
  assert.equal(check(access, sheet([french])), false)
  assert.equal(check({ ...access, domains: ['algèbre'] }, sheet([numbers, french])), false)
  for (const source of [sheet([numbers, plus]), sheet([numbers], { libreSnapshot: [plus] }),
    sheet([{ ...numbers, extraBlocks: [plus] }]), sheet([{ ...plus, topic: 'comparaison' }]),
    sheet([{ ...numbers, domain: 'logistique-eva' }]), sheet([{ ...numbers, domain: 'logistique-pq' }]),
    sheet([{ ...numbers, extraBlocks: [{ ...numbers, domain: 'logistique-cfc' }] }]),
    { ...sheet([numbers]), domains: ['algèbre', 'logistique-pq'] }]) {
    assert.equal(check(full, source), false)
  }
  assert.equal(check(access, sheet([{ ...numbers, domain: 'logistique-pq' }])), false)
  assert.equal(check(access, sheet([{ ...numbers, domain: 'géométrie' }])), false)
  assert.equal(check(access, sheet([{ ...numbers, domain: 'logistique-cfc' }])), false)
})

test('Douze comparaisons sur plusieurs pages, une saisie libre et le même tirage que la fiche', () => {
  const { copyWorksheet } = figaro('worksheet')
  const { buildWorksheets, buildPage } = load(root + '/src/math/generate')
  const { defaultPage } = load(root + '/src/math/catalog')
  const first = { ...defaultPage('algèbre'), ...numbers, count: 6 }
  const rows = buildPage(first, 13, 1, 13).blocks[0].items
  const edited = structuredClone(rows)
  edited[0] = { layout: 'compare', left: '1/3', right: '0,3', answer: '>' }
  const worksheet = sheet([{ ...first, libreItems: edited }, { ...first }])
  const input = structuredClone(worksheet)
  const copy = copyWorksheet(access, worksheet)
  assert.deepEqual(input, worksheet)
  assert.deepEqual(copy, copyWorksheet(access, worksheet))
  assert.equal(copy.questions.length, 12, JSON.stringify(copy.source.issues))
  const print = buildWorksheets(worksheet.recipe.pages, 13).flatMap(p => p.blocks.flatMap(b => b.items))
  assert.equal(print.length, 12)
  assert.equal(new Set(copy.questions.map(q => q.origin.id)).size, 12)
  copy.questions.forEach((q, i) => {
    assert.equal(q.prompt, 'Compare : ' + print[i].left + ' □ ' + print[i].right)
    assert.equal(q.choices[q.correct], print[i].answer)
    assert.equal(q.origin.source.page, Math.floor(i / 6))
  })
  const rerolled = copyWorksheet(access, worksheet, 14)
  assert.deepEqual(copy.questions.slice(0,6), rerolled.questions.slice(0,6))
  assert.deepEqual(rerolled,copyWorksheet(access,worksheet,rerolled.source.seed))
  assert.deepEqual(copyWorksheet(access,worksheet,14,true).questions,copyWorksheet(access,sheet(worksheet.recipe.pages,{seed:14})).questions)
  assert.equal(copyWorksheet(access,sheet([{...first,libreItems:edited}])).source.redraw,false)
  const { domain: _domain, ...secondary } = first
  const dual = sheet([{...first,extraBlocks:[{...secondary,libreItems:edited}]}])
  const before = copyWorksheet(access,dual)
  const after = copyWorksheet(access,dual,66)
  assert.equal(before.questions.length,12)
  assert.notDeepEqual(before.questions.slice(0,6),after.questions.slice(0,6))
  assert.deepEqual(before.questions.slice(6),after.questions.slice(6))
  assert.notDeepEqual(copy.questions.slice(6).map(q => q.prompt), rerolled.questions.slice(6).map(q => q.prompt))
  const mixed = copyWorksheet(access, sheet([{ ...first, domain: 'français' }, first]))
  assert.deepEqual(mixed.questions, copy.questions.slice(6))
  assert.match(mixed.source.issues[0].reason, /périmètre/)
  assert.throws(() => copyWorksheet(full, sheet([plus])))
})

test('Menu léger · même périmètre, ordre et libellés que le programme pour chaque droit', () => {
  const { branches } = figaro('programmes')
  const { menuFor } = figaro('menu')
  const profiles = [access, full, {...access, account:null}, {...access, account:'partial'},
    {account:'log', domains:['logistique-pq','logistique-eva','logistique-afp','logistique-cfc']}]
  for (const rights of profiles) {
    for (const domain of Object.keys(labels)) {
      const expected = branches(rights,domain).map(({topic,name,units}) => ({
        topic,name,units:units.map(({id,name,year}) => ({id,name,...(year === undefined ? {} : {year})})),
      }))
      assert.deepEqual(menuFor(rights,domain),expected,String(rights.account)+' · '+domain)
      assert.deepEqual(menuFor({...rights, domains:rights.domains.filter(d=>d!==domain)},domain),[])
    }
    for (const other of ['logistique-afp','logistique-cfc','français','sciences']) {
      assert.deepEqual(menuFor(rights,other),[])
    }
  }
})

test('Chaque sous-thème FLE, chaque module de vérification EVA et chaque rubrique de mathématiques fournit un tirage vérifié', async () => {
  const { branches, prepareSelection, selectedUnits } = figaro('programmes')
  const decisions = new Set()
  for (const [domain, count] of Object.entries({ 'fle-a1':85, 'fle-a2':55, 'fle-b1':15, 'algèbre':30,
    'géométrie':18, 'logistique-eva':143, 'logistique-pq':13 })) {
    const topics = branches(access, domain)
    assert.equal(topics.flatMap(t => t.units).length, count, domain)
    for (const branch of topics) {
      for (const unit of branch.units) {
        const selection = { domain, topic:branch.topic, ids:[unit.id], seed:19 }
        const series = await prepareSelection(access,domain === 'logistique-eva'
          ? { ...selection, evaKinds:['verification','maths','situation'] } : selection)
        if (domain === 'algèbre' || domain === 'géométrie') {
          const legacy = await prepareSelection(access, selection, 0)
          const key = q => [q.origin?.source, q.choices[q.correct], q.correct]
          assert.deepEqual(series.questions.map(key), legacy.questions.map(key), unit.id)
          for (const q of series.questions) assert.ok(q.hint && q.explanation, unit.id + ' ' + q.prompt)
          if (unit.id === 'figures-proprietes') {
            assert.deepEqual(series.distribution.totals, [5, 10, 15, 20, 25])
            assert.ok(legacy.questions.every(q => !q.delayed))
            assert.ok(series.questions.every(q => q.group && q.delayed))
            const first = series.questions.slice(0, 5)
            assert.equal(new Set(first.map(q => q.prompt)).size, 5)
            assert.equal(new Set(first.map(q => q.group)).size, 1)
            assert.match(first[2].prompt, /paires de côtés parallèles/)
            assert.equal(first[3].figure.type, 'circle')
            assert.equal(first[3].choices[first[3].correct], 'Une infinité')
            assert.ok(first[3].choices.every(text => /^(?:\d|Une infinité)$/.test(text)))
          }
        }
        if (domain === 'logistique-eva') {
          assert.equal(series.tasks.length, 2, unit.id)
          for (const task of series.tasks) assert.ok(task.prompt && task.model, unit.id)
          for (const q of series.questions) assert.ok(q.hint && q.explanation, unit.id + ' ' + q.prompt)
          if (unit.id === 'log-afp-100-verification') {
            const previous = await prepareSelection(access, selection, 1)
            assert.equal(previous.questions[0].hint, '')
            assert.deepEqual(previous.questions.map(q => [q.prompt, q.choices, q.correct]),
              series.questions.map(q => [q.prompt, q.choices, q.correct]))
          }
        }
        if (domain.startsWith('fle-')) {
          assert.ok(series.tasks.some(t => t.skill === 'PE' && t.prompt && t.model), unit.id)
          assert.ok(series.tasks.some(t => t.skill === 'PO' && t.prompt && t.model), unit.id)
          const listening = await prepareSelection(access, { ...selection, listening: true })
          assert.ok(listening.questions.length, domain + ' ' + unit.id)
          const first = listening.questions[0]
          assert.ok(first.audio && first.group)
          assert.ok(require('node:fs').existsSync(root + '/public' + first.audio), first.audio)
          for (const q of listening.questions) {
            assert.equal(q.unit, unit.name)
            assert.equal(q.audio, first.audio)
            assert.equal(q.group, first.group)
            assert.equal(q.maxListens, 2)
          }
        }
        if (domain === 'logistique-pq') {
          assert.equal(series.questions.length,0)
          const training = await prepareSelection(access, { ...selection, decisions: true })
          assert.deepEqual(training.tasks, series.tasks)
          assert.ok(training.chapter.context)
          assert.equal(training.questions.length, 3)
          const { invalidQuestion } = figaro('catalog')
          for (const q of training.questions) {
            assert.equal(q.group, unit.id)
            assert.equal(q.origin.source.exerciseType, unit.id)
            assert.equal(invalidQuestion(q, []), '', q.prompt)
            decisions.add(q.prompt)
          }
          await assert.rejects(prepareSelection(full, { ...selection, decisions: true }))
          assert.ok(series.tasks[0].criteria.length && series.tasks[0].context && series.tasks[0].model)
          assert.ok(series.tasks[0].actions.length)
          for (const action of series.tasks[0].actions) {
            assert.ok(action.text && action.image.alt)
            assert.ok(require('node:fs').existsSync(root + '/public' + action.image.src), action.image.src)
          }
          const { copyWorksheet } = figaro('worksheet')
          const { defaultPage } = load(root + '/src/math/catalog')
          const saved = sheet([{ ...defaultPage(domain), topic:branch.topic, exerciseType:unit.id }])
          assert.deepEqual(copyWorksheet(access, saved).tasks, series.tasks)
          assert.throws(() => selectedUnits(full, selection))
        } else {
          assert.ok(series.questions.length > 0, domain + ' ' + unit.id)
          for (const q of series.questions) assert.ok(q.choices[q.correct] && q.unit === unit.name)
        }
      }
    }
  }
  assert.equal(decisions.size, 39)
  assert.equal(branches(full, 'algèbre').some(b => b.topic === 'addition'), false)
  assert.deepEqual(branches(full, 'logistique-eva'), [])
  const both = { domain:'logistique-eva', topic:'log-afp-theme-300', seed:19,
    ids:['log-afp-307-verification','log-afp-308-verification'] }
  const pair = await prepareSelection(access,both)
  assert.equal(pair.questions.length,12)
  const partial = await prepareSelection(access,{ ...both,limit:5 })
  assert.deepEqual(partial.questions,[...pair.questions.slice(0,3),...pair.questions.slice(6,8)])
  assert.deepEqual(partial.questions,(await prepareSelection(access,partial.bank)).questions)
  await assert.rejects(prepareSelection(access,{...both,limit:1}))
  await assert.rejects(prepareSelection(access,{...both,limit:13}))
  const one = await prepareSelection(access,{ ...both, ids:both.ids.slice(1) })
  assert.deepEqual(one.questions,pair.questions.slice(6))
  assert.throws(() => selectedUnits(access,{ ...both,ids:['log-cfc-307-verification'] }))
  assert.throws(() => selectedUnits(access,{ ...both,ids:[both.ids[0],both.ids[0]] }))
})


test('Les quatre compétences TCF gardent leurs supports et leurs réponses sous contrôle enseignant', async () => {
  const { branches, prepareSelection } = figaro('programmes')
  for (const domain of ['tcf-csc','tcf-cfr','tcf-b1']) {
    const topics = branches(access,domain)
    assert.equal(topics.length,4)
    for (const { topic, units } of topics) {
      let count = 0
      for (const unit of units) {
        const series = await prepareSelection(access,{ domain, topic, ids:[unit.id], seed:19 })
        const key = domain + ' ' + unit.id + ' ' + JSON.stringify(series.issues)
        assert.ok(series.tasks.length || series.questions.length,key)
        if (domain === 'tcf-cfr' && unit.id === 'tcf-pe-ex-2' && series.issues.length) {
          assert.match(series.tasks[0].unit,/Entraînement complémentaire/)
          for (const seed of [0,1,2]) {
            const task = figaro('tcf-tasks').writingWithPictures(seed)
            assert.equal(task.context.match(/_____/g).length,5)
            assert.equal(task.images.length,5)
            task.images.forEach((url,i) => {
              assert.ok(require('node:fs').existsSync(root + '/public' + url))
              assert.ok(url.endsWith('/' + task.model.split('\n')[i].slice(4) + '.webp'))
            })
          }
        }
        count++
        for (const task of series.tasks) {
          assert.ok(task.model && task.prompt,key)
          if (topic === 'tcf-co') assert.ok(task.audio.length && (task.skill === 'CO' || task.images.length),key)
        }
        if (topic === 'tcf-co') for (const q of series.questions) {
          assert.ok(q.audio && q.group && q.maxListens === 2,key)
        }
        if (topic === 'tcf-ce') for (const q of series.questions) {
          assert.ok(q.context && q.group && q.hint,key)
          assert.ok(q.delayed || q.explanation || series.questions.length === 1,key)
          assert.equal(q.choiceImages, undefined, key)
        }
      }
      assert.ok(count, domain + ' ' + topic)
    }
  }
})

test('TCF · la fiche garde sa forme active, le document, les adresses et les modèles hors score', async () => {
  const { branches, prepareSelection } = figaro('programmes')
  const { copyWorksheet } = figaro('worksheet')
  const { hash } = load(root + '/src/interactive/domain/seeds')
  const domain = 'tcf-csc'
  const topic = 'tcf-ce'
  const id = 'tcf-ce-ex-1'
  const page = branches(access,domain).find(t => t.topic === topic).units.find(u => u.id === id).page
  const options = { seed: (19 ^ hash(id)) >>> 0 }
  const selection = { domain, topic, ids: [id], seed: 19 }
  const previous = await prepareSelection(access, selection, 2)
  const reading = copyWorksheet(access,sheet([page],options))
  const images = previous.questions[0].choiceImages
  assert.equal(images.length,3)
  assert.equal(reading.questions.length,6)
  assert.equal(reading.questions[0].choiceImages,undefined)
  assert.ok(reading.questions[0].context.includes('Comment retirer votre certificat ?'))
  const image = copyWorksheet(access,sheet([{...page,tcfFormModes:[undefined,'qcm_image']}],options))
  assert.deepEqual(image.questions[0].choiceImages,images)
  const changed = copyWorksheet(access,sheet([{...page,tcfFormModes:[undefined,'qcm_image','lignes']}],{
    ...options, imageOverrides: { [images[1]]: '/lib/images/copied.png' },
  }))
  assert.equal(changed.questions.length,0)
  assert.equal(changed.tasks.length,1)
  assert.equal(changed.tasks[0].skill,'CE')
  assert.equal(changed.tasks[0].images[1],'/lib/images/copied.png')
  assert.ok(changed.tasks[0].model.includes('A5'))
  assert.ok(changed.tasks[0].prompt.includes(reading.questions[1].prompt))
  const email = await prepareSelection(access, { domain:'tcf-cfr', topic, ids:['tcf-ce-ex-3'], seed:19 })
  assert.match(email.questions[0].context,/^De · .+\nÀ · .+\nObjet · Vacances/)
  const audio = branches(access,domain).find(t => t.topic === 'tcf-co').units.find(u => u.id === 'tcf-co-ex-2').page
  const listening = copyWorksheet(access,sheet([{...audio,tcfFormModes:[undefined,'lignes']}],{
    seed: (19 ^ hash('tcf-co-ex-2')) >>> 0,
  }))
  assert.equal(listening.questions.length,0)
  assert.equal(listening.tasks[0].skill,'CO')
  assert.equal(listening.tasks[0].audio.length,3)
  assert.match(listening.tasks[0].prompt,/Piste 1[\s\S]+Piste 2[\s\S]+Piste 3/)
})

test('TCF · supports par piste, repères du corrigé et tableaux de lecture', () => {
  const { tcfSheet } = figaro('tcf-sheet')
  const forms = ['Quand part le train ?', 'Où va le train ?'].map((enonce,i) => ({
    kind:'qcm', enonce, choix:[{texte:'A',correct:true},{texte:'B',correct:false}], audioSrc:'/lib/audio/test'+i+'.mp3',
  }))
  const exercise = { id:'test', competence:'CO', type_exercice:'complet',
    support:{ audios:forms.map(f=>f.audioSrc), images:['gare.png','train.png'], transcription:['À midi.','À Berne.'] },
    questions:forms.map((f,i)=>({enonce:f.enonce,ecoute:{preuve:i===0?'midi':'Berne'}})) }
  const block = { title:'Trajet', instruction:'Il y a 3 écoutes.', exerciseType:'tcf-co-ex-3',
    items:[{tcf:{kind:'support',exercise}},...forms.map(tcf=>({tcf}))] }
  const listening = tcfSheet(block,0,0)
  assert.deepEqual(listening.questions.map(q=>q.maxListens),[3,3])
  assert.deepEqual(listening.questions.map(q=>q.explanation),['« midi »','« Berne »'])
  assert.deepEqual(listening.questions.map(q=>q.images[0]),['/lib/images/gare.png','/lib/images/train.png'])
  assert.deepEqual(listening.questions.map(q=>q.transcript),exercise.support.transcription)
  assert.notEqual(listening.questions[0].group,listening.questions[1].group)
  exercise.questions[1].correctionARevoir = true
  assert.match(tcfSheet(block,0,0).issues[0].reason,/vérifier/)
  const article = { id:'avis', competence:'CE', type_exercice:'annonce',
    support:{ titre:'Avis', texte:'Le train part de Vevey à midi.', tableau_vrai_faux:true }, questions:[] }
  const table = [{text:'Départ le matin.',correct:false,evidence:'Le train part à midi.'}]
  const ce = tcfSheet({ ...block, items:[{tcf:{kind:'support',exercise:article}},{grammarCoTrueFalse:table}] },0,0)
  assert.equal(ce.questions[0].correct,1)
  assert.deepEqual(ce.questions[0].choices,['Vrai','Faux'])
})

test('Indices EVA · 1 111 QCM vérifiés au mot près, hors copies privées modifiées', () => {
  const { currentLogistiquePublication } = load(root + '/src/logistique/approved-banks')
  const { evaSupport } = figaro('eva-support')
  const ids = new Set()
  for (const unit of currentLogistiquePublication.units) {
    if (unit.kind !== 'verification' || unit.choice || !unit.options?.includes(unit.answer)) continue
    const { module, revision, id, answer, prompt } = unit
    const logistiqueSource = { id, module, revision }
    const choices = [...unit.options].reverse()
    const item = { logistiqueSource, answer }
    const q = { prompt, choices, correct: choices.indexOf(answer) }
    for (const form of new Set([prompt,unit.wording?.falc ?? prompt])) {
      const candidate = { ...q, prompt: form }
      evaSupport(candidate, item)
      assert.ok(candidate.hint?.trim() && candidate.explanation?.trim(), id)
      assert.notEqual(candidate.hint, candidate.explanation, id)
      assert.equal(candidate.choices[candidate.correct], answer, id)
    }
    for (const changes of [{ prompt: prompt + ' ?' }, { choices: choices.map((v, i) => i === 0 ? 'Texte privé' : v) }]) {
      const candidate = { ...q, ...changes }
      evaSupport(candidate, item)
      assert.equal(candidate.hint, undefined)
    }
    evaSupport(q, { ...item, logistiqueSource: { ...logistiqueSource, revision: 'autre' } })
    evaSupport(q, { ...item, logistiqueManual: true })
    evaSupport(q, item, 'inconnue')
    assert.equal(q.explanation, undefined)
    ids.add(id)
  }
  assert.equal(ids.size, 1111)
})

test('Les deux épreuves TCM gardent leurs supports et les quatre figures de CSC 17', async () => {
  const { branches, prepareSelection } = figaro('programmes')
  for (const domain of ['tcm-csc','tcm-cfr']) {
    const topics = branches(access,domain)
    assert.equal(topics.flatMap(topic => topic.units).length,domain === 'tcm-csc' ? 13 : 9)
    for (const { topic, units } of topics) for (const { id } of units) {
      const series = await prepareSelection(access,{ domain, topic, ids:[id], seed:19 })
      assert.ok(series.questions.length,id)
      for (const q of series.questions) {
        assert.ok(q.choices[q.correct],id)
        assert.ok(q.audio || (q.hint && q.explanation), id + ' ' + q.prompt)
      }
      if (id === 'tcm-csc-ex17') {
        assert.equal(series.questions.length,4)
        assert.equal(new Set(series.questions.map(q => q.figure.type)).size,4)
        for (const q of series.questions) assert.equal(q.choices.length,4)
        assert.deepEqual(series.questions.map(q => q.choices[q.correct]).sort(),['carré','cercle','rectangle','triangle'])
      }
    }
  }
})

test('Fiches FLE · les changements de forme, l’ordre et la sélection restent attachés au support', () => {
  const { copyWorksheet } = figaro('worksheet')
  const { defaultPage } = load(root + '/src/math/catalog')
  const { scenePool } = load(root + '/src/fle/comprehension/scenarios')
  const pool = scenePool('salutations', 0, false)
  const questions = { key: pool.key, ids: [2, 0], edits: { 2: { prompt: 'Quel objet demande Inès ?' } } }
  const base = { ...defaultPage('fle-a1'), topic: 'fle-a1-l01', exerciseType: 'fle-a1-l01-salutations-lexique' }
  const page = { ...base, fleDossier: { part: 'CE', scenario: 0, questions }, tcfFormModes: ['qcm_texte', 'lignes', 'qcm_image'] }
  const original = sheet([page])
  const before = structuredClone(original)
  const copy = copyWorksheet(access, original)
  assert.deepEqual(copy.source.issues, [])
  assert.equal(copy.source.redraw,false)
  assert.deepEqual(copyWorksheet(access,original,900).questions,copy.questions)
  assert.deepEqual(copy.questions.map(q => q.prompt), [questions.edits[2].prompt, pool.questions[0].prompt])
  assert.deepEqual(copy.questions.map(q => q.origin.source.part), [2, 0])
  assert.equal(copy.questions[0].choiceImages.length, 3)
  assert.ok(copy.questions.every(q => q.context === copy.questions[0].context && q.context.includes('Inès')))
  assert.ok(copy.questions[0].group && copy.questions[0].group === copy.questions[1].group)
  const image = copy.questions[0].choiceImages[1]
  const override = copyWorksheet(access, sheet([page], { imageOverrides: { [image]: '/lib/images/nouvelle.webp' } }))
  assert.equal(override.questions[0].choiceImages[1], '/lib/images/nouvelle.webp')
  assert.deepEqual(original, before)
  const mixed = copyWorksheet(access, sheet([{ ...page, tcfFormModes: ['lignes', 'lignes', 'qcm_image'] }]))
  assert.equal(mixed.questions.length, 0)
  assert.equal(mixed.tasks.length, 1)
  assert.ok(mixed.tasks[0].prompt.includes(questions.edits[2].prompt))
  assert.ok(mixed.tasks[0].model.includes(pool.questions[0].answer))
  assert.ok(mixed.tasks[0].images.includes(image))
  const outdated = copyWorksheet(access, sheet([{ ...page, fleDossier: { ...page.fleDossier, questions: { ...questions, ids: [2, 333] } } }]))
  assert.equal(outdated.questions.length + outdated.tasks.length, 0)
  assert.equal(outdated.source.issues.length, 1)
})

test('CO2 · préserver le logement de la fiche et utiliser les nouvelles scènes du programme', () => {
  const { copyWorksheet } = figaro('worksheet')
  const { fleActivity } = figaro('fle-sheet')
  const { hash } = load(root + '/src/interactive/domain/seeds')
  const { defaultPage } = load(root + '/src/math/catalog')
  const { listeningSet, dialogueTracks } = load(root + '/src/fle/listening-set')
  const base = { ...defaultPage('fle-a1'), topic: 'fle-a1-l04', exerciseType: 'fle-a1-l04-adresseWords' }
  for (const sceneRevision of [1,2]) {
    const fleDossier = { part: 'CO', coMode: 'scenes', draw: 17, sceneRevision }
    const copy = copyWorksheet(access, sheet([{ ...base, fleDossier }]))
    const expected = listeningSet(17, 'adresse', sceneRevision)
    assert.deepEqual(copy.tasks[0].images, expected.pictures)
    assert.deepEqual(copy.tasks[0].playlist, dialogueTracks(expected.selection))
  }
  const next = fleActivity({ id:'adresse', name:'Adresse' }, 'co-scenes', undefined, 17 ^ hash('adresse'), new Set())
  assert.deepEqual(next.tasks[0].images, listeningSet(17, 'adresse', 2).pictures)
  assert.notDeepEqual(next.tasks[0].images, listeningSet(17, 'adresse', 1).pictures)
})

test('Fiches FLE · une écoute complète, six images, un seul jeu de rôles, une consigne éditée', () => {
  const { copyWorksheet } = figaro('worksheet')
  const { defaultPage } = load(root + '/src/math/catalog')
  const { documentsFor } = load(root + '/src/fle/co/media')
  const { documentPool } = load(root + '/src/fle/co/document')
  const { listeningSet } = load(root + '/src/fle/listening-set')
  const base = { ...defaultPage('fle-a1'), topic: 'fle-a1-l01', exerciseType: 'fle-a1-l01-salutations-lexique' }
  const practice = { key: 'written-salutations-0-false', ids: [0],
    edits: { 0: { values: ['Écris à ton amie pour la saluer.', 'Salut Léa !', 'Tu as retrouvé Léa.'] } } }
  const settings = [
    { part: 'CO', coMode: 'document', track: 0, draw: 15 },
    { part: 'CO', coMode: 'scenes', draw: 17, sceneRevision: 1 },
    { part: 'PO', scenario: 0, draw: 0 },
    { part: 'PO', scenario: 0, poMode: 'scenes' },
    { part: 'PE', scenario: 0, practice },
  ]
  const copy = copyWorksheet(access, sheet(settings.map(fleDossier => ({ ...base, fleDossier, tcfFormModes: Array(20).fill('qcm_texte') }))))
  assert.deepEqual(copy.source.issues, [])
  assert.deepEqual(copy.questions.map(q => q.prompt), documentPool('salutations', 0, 15).questions.map(q => q.prompt))
  assert.ok(copy.questions.every(q => q.audio === documentsFor('salutations')[0].src && q.maxListens === 2))
  assert.deepEqual(copy.tasks.map(t => t.skill), ['CO', 'PO', 'PO', 'PE'])
  const { pictures, clips } = listeningSet(17, 'salutations', 1)
  assert.deepEqual(copy.tasks[0].images, pictures)
  assert.equal(copy.tasks[0].playlist.filter(path => path === clips[2].src).length, 2)
  assert.ok(copy.tasks[1].images.length && copy.tasks[1].prompt.includes('A · ') && copy.tasks[1].prompt.includes('B · '))
  assert.equal(copy.tasks[2].images?.length, 4)
  const task = copy.tasks[3]
  assert.deepEqual([task.prompt, task.model, task.context], practice.edits[0].values)
})

test('Programme FLE · quatre compétences sur les 155 rubriques et les formats des salutations', async () => {
  const { branches, prepareSelection } = figaro('programmes')
  const { activities, genres } = figaro('fle-sheet')
  const fs = require('node:fs')
  let count = 0
  for (const domain of ['fle-a1', 'fle-a2', 'fle-b1']) {
    for (const { topic, units } of branches(access, domain)) {
      for (const { id } of units) {
        const base = { domain, topic, seed: 19, ids:[id] }
        for (const activity of [...Object.keys(activities), 'co']) {
          const formats = id === 'salutations' ? Object.keys(genres[activity] ?? {}) : []
          if (activity !== 'co') formats.unshift(undefined)
          for (const genre of formats) {
            const selection = activity === 'co' ? { ...base, genre, listening:true } : { ...base, activity, genre }
            const { questions, tasks, issues } = await prepareSelection(access, selection)
            assert.deepEqual(issues, [], id + ' ' + activity + ' ' + genre)
            assert.ok(questions.length || tasks.length, id)
            for (const q of questions) {
              assert.equal(q.origin.source.exerciseType,id)
              assert.equal(q.group,questions[0].group)
            }
            for (const task of tasks) {
              assert.ok(task.prompt && task.model)
              assert.equal(task.skill,activity.slice(0,2).toUpperCase())
              if (activity === 'co-scenes') {
                assert.equal(task.images.length,6)
                assert.ok(task.playlist.length > 8)
              }
            }
            for (const item of [...questions,...tasks]) {
              const media = [...item.images ?? [],...item.choiceImages ?? [],...item.playlist ?? []]
              for (const image of media) if (image) assert.ok(fs.existsSync(root + '/public' + image), image)
            }
          }
        }
        count++
      }
    }
  }
  assert.equal(count,155)
  const invalid = { domain:'fle-a1',topic:'fle-a1-l01',seed:19,ids:['salutations'] }
  await assert.rejects(prepareSelection(access,{...invalid,activity:'ce',genre:'__proto__'}))
  await assert.rejects(prepareSelection(access,{...invalid,activity:'po',genre:'advert'}))
  await assert.rejects(prepareSelection(access,{...invalid,activity:'po',listening:true}))
  await assert.rejects(prepareSelection(access,{domain:'logistique-eva', topic:'log-afp-theme-300',
    ids:['log-afp-307-verification'],seed:19,activity:'ce'}))
})

test('Lire l’heure · horloge de la fiche et lectures, sans envoyer une question privée de son cadran', async () => {
  const { copyWorksheet } = figaro('worksheet')
  const { formatInventory, prepareSelection } = figaro('programmes')
  const { sharedQuiz, publishedSelection } = figaro('room')
  const { hash } = load(root + '/src/interactive/domain/seeds')
  const { defaultPage } = load(root + '/src/math/catalog')
  const { fleTypes } = load(root+'/src/fle/catalog')
  const { unitFor } = load(root+'/src/fle/dossier/parcours')
  const { heureInvitation } = load(root+'/src/fle/lectures/a1/heureInvitation')
  const topic = 'fle-a1-l22'
  const exerciseType = fleTypes.find(t=>t.topic===topic && unitFor(t)==='heureInvitation').id
  const domain = 'fle-a1'
  const ids = ['heureInvitation']
  const counts = await formatInventory(access,domain,topic,'ce')
  assert.equal(counts.get('heureInvitation').get('situation'),heureInvitation.length)
  await assert.rejects(formatInventory({...access,domains:['géométrie']},domain,topic,'ce'))
  await assert.rejects(formatInventory(access,'algèbre','comparaison','co'))
  for (const [scenario, { clock,digital }] of heureInvitation.entries()) {
    const base = { ...defaultPage(domain),topic,exerciseType,fleDossier:{ part:'CE',scenario } }
    const qcm = copyWorksheet(access,sheet([{ ...base,tcfFormModes:Array(7).fill('qcm_texte') }]))
    const workshop = copyWorksheet(access,sheet([{ ...base,tcfFormModes:Array(7).fill('lignes') }]))
    const bank = { domain,topic,ids,seed:scenario }
    const mixed = await prepareSelection(access,bank)
    const ce = await prepareSelection(access,{...bank,activity:'ce',genre:'situation',seed:(scenario^hash(ids[0]))>>>0})
    assert.deepEqual(workshop.tasks[0].clock,{ clock,digital })
    for (const copy of [qcm,mixed,ce]) {
      assert.ok(copy.questions.length)
      for (const q of copy.questions) assert.deepEqual(q.clock,{ clock,digital })
      assert.throws(()=>sharedQuiz('test',domain,copy.questions,'https://example.com'))
    }
    assert.equal(publishedSelection(mixed.bank,mixed.questions),undefined)
  }
})
