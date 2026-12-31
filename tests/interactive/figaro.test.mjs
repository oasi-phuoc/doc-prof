import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createServer } from 'vite'

const vite = await createServer({ server: { middlewareMode: true, hmr: false, watch: null }, appType: 'custom', optimizeDeps: { noDiscovery: true } })
try {
  const load = file => vite.ssrLoadModule('/src/interactive/figaro/' + file + '.ts')
  const { start, answer, act, threat, advance, summary, rounds, seriesRounds, mark, tally, moves, sameAudio, listen } = await load('core')
  const { labels, permitted, questionsFor, invalidQuestion, questionIssue, revealsAnswer } = await load('catalog')
  const { samples } = await load('samples')
  const questions = questionsFor(samples[0], ['salutations'])
  await test('Composition locale · références, ordre, droits, journal et aucune question de la source en clair', async () => {
    const { combine } = await load('combine')
    const { canSaveComposition, makeEdition, reopenEdition } = await load('composition')
    const { checkpoint, readCheckpoint, resumeGame } = await load('checkpoint')
    const { authors } = await load('authored')
    const allowed = authors(samples,{account:'admin',domains:Object.keys(labels)})
    const chapter = allowed.find(c => c.domain === 'fle-a1')
    const source = { id:'library',version:'v3',seed:12,redraw:true,issues:[],series:4 }
    const sheet = { chapter,origin:'saved',title:'Privé',source,tasks:[],ids:[],
      questions:questions.slice(0,2).map((q,i) => ({...q,origin:{id:'s'+i},group:'g'})) }
    const bank = { chapter,origin:'bank',title:'Cours',bank:{domain:'fle-a1',topic:'test',ids:['test'],seed:7},
      tasks:[],ids:[],questions:questions.slice(2,4).map((q,i) => ({...q,origin:{id:'b'+i}})) }
    const own = { ...questions[4],unit:'Questions ajoutées' }
    const resolve = async item => item.bank ? bank : sheet
    const draft = combine(sheet,bank)
    draft.questions = [draft.questions[3],own,...draft.questions.slice(0,2)]
    const item = await makeEdition(draft, allowed, 'Séance', resolve)
    const raw = JSON.stringify(item)
    assert.ok(raw.includes(own.prompt))
    for (const q of questions.slice(0,4)) {
      assert.ok(!raw.includes(q.prompt))
      assert.ok(!raw.includes(q.explanation))
    }
    assert.ok(!raw.includes('Privé'))
    const opened = await reopenEdition(JSON.parse(raw), allowed, resolve)
    assert.deepEqual(opened.questions,draft.questions)
    const game = start(opened.questions,'quiz','solo')
    const journal = checkpoint({compositionId:opened.compositionId},game)
    journal.events.push(0)
    const checkpointText = JSON.stringify(journal)
    assert.ok(!checkpointText.includes(own.prompt))
    assert.deepEqual(resumeGame(readCheckpoint(checkpointText),opened.questions),answer(game,0))
    assert.equal(canSaveComposition({...sheet,current:{}}),false)
    assert.equal(canSaveComposition({...bank,chapter:{...chapter,domain:'logistique-pq'}}),false)
    await assert.rejects(() => reopenEdition({...item,order:[0]}, allowed, resolve))
    await assert.rejects(() => reopenEdition({...item,order:[2,2]}, allowed, resolve))
    await assert.rejects(() => reopenEdition(item, [], resolve))
    await assert.rejects(() => reopenEdition(item, allowed, async source => {
      if (source.sheet) throw Error('Accès supprimé')
      return bank
    }))
    await assert.rejects(() => reopenEdition(item, allowed, async source => source.sheet ? sheet :
      {...bank,questions:bank.questions.map(q=>({...q,hint:'Nouvel indice'}))}))
    await assert.rejects(() => makeEdition({...sheet,questions:sheet.questions.map(q=>({...q,hint:'Édition privée'}))},allowed,'Copie',resolve))
    const personal = {chapter,origin:'create',title:'Personnel',questions:[own],ids:[]}
    const mixed = combine(personal,bank)
    const saved = await makeEdition(mixed,allowed,'Mon test',resolve)
    assert.deepEqual((await reopenEdition(saved,allowed,resolve)).questions,mixed.questions)
  })
  await test('Quantités équilibrées par rubrique, un document complet ou aucune de ses questions', async () => {
    const { distribute, sizeOf } = await load('quantity')
    const data = distribute([
      { name:'Lecture', items:questions.slice(0,3).map(item => ({...item,group:'document'})) },
      { name:'Langue', items:questions.slice(3,6) },
      { name:'Atelier', items:[] },
      { name:'Lexique', items:questions.slice(0,2) },
    ])
    assert.deepEqual(data.totals,[5,6,7,8])
    assert.deepEqual(sizeOf(data,5).sections.map(item=>item.count),[3,1,0,1])
    assert.deepEqual(sizeOf(data,7).sections.map(item=>item.count),[3,2,0,2])
    assert.deepEqual(sizeOf(data).sections.map(item=>item.count),[3,3,0,2])
    for(const n of [0,1,4,6.5,9]) assert.throws(()=>sizeOf(data,n))
  })

  await test('Un nouvel ordre conserve les documents et les décisions sans modifier le tirage', async () => {
    const { canShuffle, reorder, shuffledOrder, affectedQuestions } = await load('order')
    const series = questions.map((q, i) => ({ ...q, group: i < 3 ? 'a' : i < 5 ? 'b' : undefined }))
    assert.deepEqual(affectedQuestions(series, ['1']), [0,1,2])
    assert.deepEqual(affectedQuestions(series, ['1','5']), [0,1,2,5])
    assert.deepEqual(affectedQuestions(series, ['333']), [])
    const initial = structuredClone(series)
    const order = shuffledOrder(series, () => .99)
    assert.deepEqual(order,[3,4,5,0,1,2])
    assert.deepEqual(reorder(series, order), [...series.slice(3), ...series.slice(0,3)])
    assert.deepEqual(series, initial)
    assert.equal(canShuffle(series.slice(0,3)), false)
    assert.equal(canShuffle([...series,series[0]]), false)
    assert.throws(() => reorder(series, [0,1,2,0,1,2]))
    assert.throws(() => reorder(series, [0,1,5,2,3,4]))
    assert.throws(() => reorder(series, [5,4,3,0,1,2]))
    assert.throws(() => shuffledOrder(series.slice(0,3)))
  })

  await test('Une copie se réorganise par blocs entiers, sans modifier la fiche ni permettre le retrait d’une décision PQ', async () => {
    const { arrange, reorder } = await load('order')
    const first = { chapter: samples[0], questions: questions.map((q,i) => ({ ...q, group: i < 3 ? 'a' : i < 5 ? 'b' : undefined })) }
    const snapshot = structuredClone(first)
    const second = arrange(first, [3,4,5,0,1,2])
    const third = arrange(second, [2,0,1,3,4,5])
    assert.deepEqual(third.order, [5,3,4,0,1,2])
    assert.deepEqual(reorder(first.questions, third.order), third.questions)
    assert.equal(third.modified, undefined)
    const short = arrange(third, [3,4,5,0])
    assert.equal(short.modified, true)
    assert.equal(short.order, undefined)
    assert.deepEqual(short.questions, [...first.questions.slice(0,3),first.questions[5]])
    for (const order of [[],[1],[3,4,3,4],[5,4],[8,9]]) assert.throws(() => arrange(first,order))
    assert.throws(() => reorder(first.questions,[3,4]))
    assert.throws(() => arrange({ ...first, chapter: { domain:'logistique-pq' } },[5]))
    assert.throws(() => arrange({ ...first, chapter: { context:'Récit' } },[5]))
    assert.deepEqual(first,snapshot)
  })

  await test('Combiner les copies isole les groupes liés, évite les doublons et refuse les missions PQ', async () => {
    const { combine } = await load('combine')
    const sheet = { origin:'saved',chapter:samples[0],source:{id:'a',issues:[{source:'Page 2',reason:'À revoir'}]},
      questions:questions.slice(0,2).map(q => ({ ...q,group:'1' })),title:'Fiche' }
    const bank = { origin:'bank',chapter:samples[0], questions:questions.slice(2,4).map(q => ({...q,group:'1'})),title:'Leçon' }
    const mixed = combine(sheet, bank)
    assert.deepEqual(mixed.questions.map(q=>q.group), ['1','1','part-2/1','part-2/1'])
    assert.equal(mixed.parts[0],sheet)
    assert.equal(mixed.parts[1],bank)
    assert.equal(mixed.issues.length,1)
    assert.equal(bank.questions[0].group,'1')
    assert.equal(mixed.modified,true)
    assert.throws(()=> combine(mixed,sheet),/déjà/)
    assert.throws(()=> combine(mixed,bank),/déjà/)
    assert.throws(()=> combine(mixed,{ ...bank,chapter:{domain:'logistique-pq'} }),/séparément/)
    assert.throws(()=> combine({ ...bank,questions:[{...questions[2],audio:'a'}] },
      { ...bank,questions:[{...questions[4],audio:'a'}] }),/écoute/)
    assert.equal(combine({ ...bank,questions:[{ ...questions[0],figure:{type:'triangle'} }] },
      { ...bank,questions:[{ ...questions[0],figure:{type:'circle'} }] }).questions.length,2)
  })
  await test('Nouveau tirage · annotations conservées uniquement sur les mêmes documents', async () => {
    const { keepEdits, sameMaterial } = await load('combine')
    const q = { ...questions[1], origin:{ id:'1',source:{exerciseType:'test'} } }
    const manual = { ...questions[2], unit:'Questions ajoutées' }
    const previous = { modified:true,questions:[{...q,hint:'Mon indice',explanation:'Mon conseil'},manual] }
    const fresh = { questions:[q] }
    const updated = keepEdits(previous,fresh)
    assert.deepEqual(updated.questions,previous.questions)
    assert.deepEqual(fresh.questions,[q])
    assert.equal(sameMaterial(previous,fresh),true)
    assert.equal(sameMaterial(previous,{questions:[{...q,choices:q.choices.slice().reverse()}]}),true)
    const changed = { ...q, context:'Un autre document' }
    assert.deepEqual(keepEdits(previous,{questions:[changed]}).questions,[changed,manual])
    assert.equal(sameMaterial(previous,{questions:[changed]}),false)
    const moved = { ...q, group:'autre ordre' }
    assert.deepEqual(keepEdits(previous,{questions:[moved]}).questions[0],{...previous.questions[0],group:moved.group})
  })

  await test('Cases cochées · conserver les corrections sur les seuls supports identiques', async () => {
    const { keepEdits, editCopy } = await load('combine')
    for (const origin of [undefined, { id:'1',source:{exerciseType:'test'} }]) {
      const q = { ...questions[0], origin }
      let corrected = editCopy(q, { ...q, prompt:'Nouveau texte', choices:['Oui','Non'], correct:1 })
      corrected = editCopy(corrected, { ...corrected, hint:'Mon indice', explanation:'Mon explication' })
      const previous = { modified:true, questions:[corrected] }
      const fresh = { questions:[{...q,group:'nouvelle position'}] }
      const updated = keepEdits(previous, fresh, 'selection')
      assert.deepEqual(updated.questions,[{...corrected,group:'nouvelle position'}])
      assert.equal(updated.modified,true)
      assert.deepEqual(keepEdits(updated,fresh,'selection'),updated)
      assert.deepEqual(keepEdits(updated,fresh).questions,fresh.questions)
      for (const other of [{...q,context:'Un autre document'},{...q,correct:q.correct+1},{...q,unit:'Autre rubrique'}]) {
        assert.deepEqual(keepEdits(updated,{questions:[other]},'selection').questions,[other])
      }
    }
  })

  await test('Manches de partage · 100 questions et 16 types, sans couper de document', async () => {
    const { sharedRounds } = await load('order')
    const rows = Array.from({ length:201 },(_,i)=>({...questions[0], prompt:'Question '+i}))
    const sizes = data => sharedRounds(data).map(round=>round.questions.length)
    assert.deepEqual(sizes(rows.slice(0,100)),[100])
    assert.deepEqual(sizes(rows.slice(0,101)),[51,50])
    assert.deepEqual(sizes(rows),[67,67,67])
    const document = rows.slice(0,101).map((q,i)=>i >= 46 && i < 53 ? {...q,group:'lecture'} : q)
    assert.deepEqual(sizes(document),[53,48])
    assert.deepEqual(sharedRounds(document).flatMap(round=>round.questions),document)
    assert.deepEqual(sharedRounds(document).map(round=>round.first),[1,54])
    const distinct = rows.slice(0,17).map((q,i)=>({...q,origin:{source:{exerciseType:'type-'+i}}}))
    assert.deepEqual(sizes(distinct),[9,8])
    assert.deepEqual(sizes(distinct.map(q=>({...q,group:'un seul document'}))),[])
    assert.deepEqual(sizes(rows.map(q=>({...q,group:'un seul document'}))),[])
    assert.deepEqual(sizes([{group:'a'},{group:'b'},{group:'a'}]),[])
    assert.deepEqual(sizes([]),[])
  })

  const begin = () => start(questions, 'figaro', 'solo')
  const right = g => answer(g, g.questions[g.index].correct)
  const wrong = g => answer(g, (g.questions[g.index].correct + 1) % g.questions[g.index].choices.length)
  const success = (g, move) => advance(act(right(g), move))

  await test('Jeux personnels par compte, images autorisées et étapes PQ liées', async () => {
    const { readShelf, authors, openAuthored, shelfKey } = await load('authored')
    const access = { account: 'admin', domains: Object.keys(labels) }
    const allowed = authors(samples, access)
    const restricted = authors(samples, { ...access, account: 'full' })
    const first = { ...questions[0], unit: 'Questions ajoutées' }
    const game = { id: 'v1', domain: 'fle-a1', topic: samples[0].topic, title: 'Essai', questions: [first] }
    const raw = value => JSON.stringify({ version: 1, games: [value] })
    assert.ok(allowed.some(c => c.domain === 'tcf-b1'))
    const { readDraft, draftKey } = await load('authored')
    const { checkpoint, resumeGame } = await load('checkpoint')
    const expires = Date.now() + 86400000
    const stored = JSON.stringify({ version:1, expires, game })
    assert.notEqual(draftKey('a'), shelfKey('a'))
    assert.equal(readDraft(stored,allowed,expires), undefined)
    assert.deepEqual(readDraft(stored,allowed,expires - 1), game)
    assert.throws(() => readDraft(stored,[],expires - 1))
    const quizOnly = { ...game, questions:[{ ...first, hint:'', explanation:'' }] }
    const quiz = start(readShelf(raw(quizOnly),allowed)[0].questions,'quiz','solo')
    const journal = checkpoint({ authoredId:game.id }, quiz)
    assert.equal(JSON.stringify(journal).includes(first.prompt),false)
    assert.deepEqual(resumeGame(journal,quiz.questions),quiz)
    assert.throws(() => checkpoint({ authoredId:game.id },{ ...quiz, kind:'figaro' }))
    assert.notEqual(shelfKey('a'), shelfKey('b'))
    assert.deepEqual(readShelf(raw(game), allowed), [game])
    assert.throws(() => readShelf(raw(game), []))
    assert.throws(() => readShelf(raw({ ...game, domain: 'français' }), allowed))
    assert.throws(() => readShelf(raw({ ...game, questions: [first, first] }), allowed))
    assert.throws(() => readShelf(raw({ ...game, questions: [{ ...first, correct: -1 }] }), allowed))
    assert.throws(() => readShelf(raw({ ...game, questions: [{ ...first, images: ['https://example.org'] }] }), allowed))
    const { pictures } = await load('pictures')
    const src = '/lib/images/vocabulaire/transports/camion.webp'
    const picture = { ...game, questions: [{ ...first, images: [src] }] }
    assert.deepEqual(readShelf(raw(picture), allowed), [picture])
    const languageOnly = [...pictures('fle-a1').keys()].find(image => !pictures('logistique-pq').has(image))
    assert.ok(languageOnly)
    for (const images of [[src, src], [src + '?x=1'], ['data:image/webp;base64,AAA='], ['/lib/images/tcf/private.webp']]) {
      assert.throws(() => openAuthored({ ...game, questions:[{ ...first, images }] }, allowed))
    }
    const pq = { ...game, domain: 'logistique-pq', topic: 'sta1', context: 'Un colis est endommagé.' }
    assert.throws(() => readShelf(raw(pq), allowed))
    pq.questions = [{ ...first, group: 'mission', prompt: 'Quel geste faut-il faire en premier ?',
      choices: ['Signaler le dommage', 'Ranger le colis'], correct: 0, hint: 'Le dommage doit rester visible.',
      explanation: 'Il faut garder une trace du dommage avant le rangement.' }]
    assert.equal(openAuthored(pq, allowed).chapter.context, pq.context)
    assert.throws(() => openAuthored({ ...pq, questions: [{ ...pq.questions[0], images:[languageOnly] }] }, allowed))
    assert.throws(() => openAuthored(pq, restricted))
    assert.throws(() => openAuthored({ ...pq, context: '' }, allowed))
  })

  await test('Chrono facultatif, absences distinctes et options de reprise', async () => {
    const { timedOut } = await load('core')
    const { readCheckpoint, checkpoint, resumeGame } = await load('checkpoint')
    const first = begin()
    assert.equal(timedOut(first), first)
    const source = questions.map((q, i) => ({ ...q, origin: { id: String(i) } }))
    const quiz = start(source, 'quiz', 'solo')
    const stopped = timedOut(quiz)
    assert.equal(timedOut(stopped), stopped)
    assert.equal(summary(stopped).timedOut, 1)
    assert.equal(summary(stopped).missed, 0)
    assert.equal(summary(stopped).review.length, 1)
    assert.equal(summary(timedOut(start(source, 'quiz', 'classe'))).timedOut, 0)
    const options = { mascot: 'fox', seconds: 30, automatic: true }
    const journal = checkpoint({ bank: { domain: 'fle-a1' } }, quiz, options)
    const data = readCheckpoint(JSON.stringify({ ...journal, events: ['timeout'], milliseconds: 4200 }))
    assert.deepEqual(resumeGame(data, source), stopped)
    assert.deepEqual(data.options, options)
    assert.equal(data.milliseconds, 4200)
    for (const option of [{ seconds: -1 }, { mascot: 'dragon' }, { mascot: 'abc' }, { automatic: 1 }]) {
      assert.throws(() => readCheckpoint(JSON.stringify({ ...data, options: { ...options, ...option } })))
    }
  })

  await test('Les exemples de la V2.1 sont distincts, corrigés et limités aux domaines autorisés', () => {
    const all = samples.flatMap(c => questionsFor(c, c.units.map(u => u.id)))
    assert.equal(all.length, 93)
    assert.equal(new Set(all.map(q => q.prompt)).size, 93)
    assert.deepEqual(questions.map(q => q.correct), [0, 1, 2, 3, 1, 0])
    for (const q of all) assert.equal(invalidQuestion(q, []), '', q.prompt)
    const domains = Object.keys(labels)
    assert.equal(domains.length, 12)
    const chapter = samples[0]
    for (const d of ['logistique-afp', 'logistique-cfc', 'français', 'tpm', 'tpf', 'grammaire', 'toString']) {
      assert.equal(permitted({ ...chapter, domain: d }, 'admin', [d]), false)
    }
    for (const c of samples) {
      assert.equal(permitted(c, null, domains), false)
      assert.equal(permitted(c, 'admin', []), false)
      assert.equal(permitted(c, 'admin', domains), true)
      assert.equal(permitted(c, 'full', domains), c.topic !== 'addition' && !c.domain.startsWith('logistique'))
      if (c.domain === 'logistique-pq') {
        assert.equal(permitted(c, 'partial', domains), false)
        assert.equal(permitted(c, 'log', domains), true)
        assert.equal(permitted({ ...c, context: '' }, 'admin', domains), false)
      }
    }
  })

  await test('Sélection des modules sans mélange et formulaire de QCM', () => {
    const eva = samples.find(c => c.topic === '300')
    const selection = questionsFor(eva, ['308', '307', '307'])
    assert.equal(selection.length, 12)
    assert.equal(selection[0].unit.slice(0, 3), '307')
    assert.equal(selection[6].unit.slice(0, 3), '308')
    assert.throws(() => start([], 'quiz', 'solo'))
    const q = questions[0]
    for (const choices of [['0,5','1/2'], ['Oui', 'OUI '], ['Non'], ['A', ' ']]) {
      assert.ok(invalidQuestion({ ...q, choices }, []))
    }
    assert.ok(invalidQuestion(q, questions))
    assert.ok(invalidQuestion({ ...q, correct: -1 }, []))
    assert.equal(questionIssue({...q,choices:['A','B','a']},[],false).field,2)
    assert.equal(questionIssue({...q,correct:-1},[],false).field,'answer')
    assert.equal(questionIssue({...q,hint:''},[],true).field,'hint')
    assert.equal(questionIssue({...q,explanation:''},[],true).field,'explanation')
    assert.ok(revealsAnswer({...q,choices:['0,5','1'],correct:0,hint:'1/2'}))
    assert.ok(!revealsAnswer({...q,choices:['0,5','1'],correct:0,hint:'Compare les fractions.'}))
  })

  await test('La correction des propriétés attend la dernière question de la figure, sans ouvrir de vote en salle', async () => {
    const { waitingForGroup } = await load('core')
    const { sharedQuiz, publishedSelection } = await load('room')
    const data = questions.slice(0,3).map((q,i) => ({ ...q, group:'figure', delayed:true, origin:{ id:String(i), source:{ exerciseType:'figures-proprietes' } } }))
    assert.throws(() => start(data,'figaro','solo'))
    assert.throws(() => sharedQuiz('local','géométrie',data,'https://local.test'))
    assert.equal(publishedSelection({ domain:'géométrie', ids:['figures-proprietes'] },data),undefined)
    let game = start(data,'quiz','classe')
    for (let i = 0; i < data.length; i++) {
      assert.equal(waitingForGroup(game),i<2)
      assert.equal(sameAudio(game),false)
      game = answer(game,'reveal')
      if (i<2) {
        assert.equal(mark(game,0),game)
        game = advance(game)
      }
    }
    const final = tally(mark(game,0),0,[1,2,3,4])
    assert.ok(final.results[0].review)
    assert.deepEqual(final.results[0].counts,[1,2,3,4])
  })

  await test('Écoute indivisible, quota partagé, bilan au tableau et reprise sans nouvelle écoute', async () => {
    const { checkpoint, resumeGame } = await load('checkpoint')
    const qs = questions.slice(0, 3).map((q, i) => ({
      ...q, group: i === 2 ? 'B' : 'A', audio: i === 2 ? '/two.mp3' : '/one.mp3', maxListens: 2,
      origin: { id: String(i) }, transcript: 'Ne pas transmettre la transcription'
    }))
    assert.throws(() => start(qs, 'figaro', 'solo'))
    const initial = start(qs, 'quiz', 'classe')
    assert.ok(sameAudio(initial))
    const saved = checkpoint({ bank: { domain:'fle-a1', ids:['salutations'], seed:1 } }, initial)
    assert.doesNotMatch(JSON.stringify(saved), /transcription|\.mp3/)
    const one = answer(listen(initial), 'reveal')
    assert.equal(mark(one), one)
    assert.equal(listen(one), one)
    const two = listen(advance(one))
    assert.equal(two.listens, 2)
    assert.equal(listen(two), two)
    assert.equal(sameAudio(two), false)
    const done = mark(answer(two, 'reveal'), 0)
    assert.equal(summary(done).review[0], qs[0])
    assert.equal(mark(done, 2), done)
    const events = ['listen','reveal','next','listen','reveal',{mark:0}]
    assert.deepEqual(resumeGame({ ...saved, events }, qs), done)
    assert.equal(advance(done).listens, 0)
    const images = { ...qs[0], choices: ['', ''], correct: 1, choiceImages: ['/A.png', '/B.png'] }
    assert.equal(invalidQuestion(images, []), '')
    assert.equal(answer(start([images], 'quiz', 'solo'), 1).results[0].verdict, 'direct')
    assert.ok(invalidQuestion({ ...images, choiceImages:['/A.png','/A.png'] }, []))
  })

  await test('Quiz au tableau · comptage facultatif sans score individuel et reprise', async () => {
    const { checkpoint, resumeGame } = await load('checkpoint')
    const counts = [9,2,0,3]
    const initial = start(questions, 'quiz', 'classe')
    const saved = checkpoint({ authoredId:'quiz-local' }, initial)
    const first = answer(initial, 'reveal')
    assert.equal(tally(initial, 0, counts), initial)
    assert.equal(tally(first, 1, counts), first)
    for (const invalid of [[1], [2,3,4,-1], [0,1,2,1.5], [0,'0',0,0], [0,0,0,1000]]) {
      assert.equal(tally(first, 0, invalid), first)
      assert.throws(() => resumeGame({...saved, events:['reveal',{tally:0, counts:invalid}]},questions))
    }
    const counted = tally(first, 0, counts)
    assert.deepEqual(counted.results[0].counts, counts)
    assert.deepEqual(summary(counted), summary(first))
    assert.equal(tally(counted, 0, []).results[0].counts, undefined)
    assert.deepEqual(resumeGame({...saved, events:['reveal',{tally:0,counts}]}, questions), counted)
    const solo = answer(start(questions, 'quiz', 'solo'),0)
    assert.equal(tally(solo, 0, counts), solo)
    const second = answer(advance(counted),'reveal')
    assert.equal(tally(second, 0, counts),second)
  })

  await test('Séquence de référence du combat, blocage des actions impossibles et arrêt des effets après victoire', () => {
    let g = begin()
    assert.equal(threat(g), 10)
    const ready = right(g)
    assert.equal(act(ready, 'power'), ready)
    g = success(g, 'attack')
    g = success(g, 'shield')
    assert.deepEqual([g.player, g.dragon, g.energy, threat(g)], [90, 70, 2, 0])
    const turn3 = right(g)
    assert.equal(act(turn3, 'shield'), turn3)
    g = act(turn3, 'power')
    assert.equal(act(g, 'power'), g)
    assert.deepEqual([g.player, g.dragon, g.energy], [90, 30, 0])
    g = advance(g)
    assert.equal(threat(g, 1), 60)
    g = success(g, 'attack')
    g = success(g, 'attack')
    assert.deepEqual(g.outcomes, ['win'])
    assert.equal(threat(g), 0)
    g = advance(right(g))
    assert.deepEqual([g.phase, g.player, g.dragon, g.energy, summary(g).direct], ['summary', 70, 0, 2, 6])
  })

  await test('Après deux échecs, la protection permet encore de gagner', () => {
    let g = begin()
    for (let i = 0; i < 2; i++) {
      g = wrong(wrong(g))
      assert.equal(wrong(g), g)
      g = advance(g)
    }
    g = success(success(g, 'attack'), 'power')
    const loss = success(g, 'attack')
    assert.deepEqual(loss.outcomes, ['loss'])
    assert.equal(right(loss).phase, 'feedback')
    const win = success(success(g, 'shield'), 'power')
    assert.deepEqual(win.outcomes, ['win'])
    assert.equal(summary(win).missed, 2)
    assert.deepEqual(summary(win).review, questions.slice(0, 2))
  })

  await test('Indice, révision et arrêt partiel conservent le bilan initial', () => {
    const hint = wrong(begin())
    assert.deepEqual([hint.phase, hint.player, hint.energy, hint.results.length], ['hint', 100, 0, 0])
    const helped = act(right(hint), 'attack')
    assert.deepEqual([helped.player, helped.dragon, helped.energy], [90, 90, 0])
    const s = summary(helped)
    assert.deepEqual([s.direct, s.helped, s.missed, s.remaining], [0, 1, 0, 5])
    const revision = advance(right(start(s.review, 'figaro', 'solo', true)))
    assert.deepEqual([revision.outcomes.length, summary(revision).direct, summary(helped).helped], [0, 1, 1])
    const board = start(questions, 'quiz', 'classe')
    assert.equal(right(board), board)
    const observed = mark(answer(board, 'reveal'))
    assert.equal(summary(observed).direct, 0)
    assert.equal(summary(observed).review.length, 1)
    assert.equal(wrong(start(questions, 'quiz', 'solo')).phase, 'feedback')
  })

  await test('Chaque support forme un groupe indivisible, sans remplissage artificiel', () => {
    const series = (...groups) => groups.flatMap((length, n) =>
      Array.from({length}, () => ({ ...questions[0], group: 'lecture-' + n })))
    assert.deepEqual(seriesRounds(series(4, 5)), [4, 5])
    assert.deepEqual(seriesRounds(series(4, 2, 4)), [6, 4])
    assert.deepEqual(seriesRounds(series(2, 1, 2, 2, 3)), [5, 5])
    assert.deepEqual(seriesRounds(series(6, 1)), [])
    assert.throws(() => start(series(7), 'figaro', 'solo'))
    assert.deepEqual(start(series(7), 'quiz', 'solo').sizes, [7])
  })

  await test('Reprendre après le pouvoir restitue le tour sans rejouer la dépense ni conserver les réponses', async () => {
    const { checkpoint, readCheckpoint, resumeGame, checkpointKey } = await load('checkpoint')
    const selection = { domain: 'fle-a1', topic: 'fle-a1-l01', ids: ['salutations'], seed: 15 }
    const saved = questions.map((q, i) => ({ ...q, origin: { id: 'q-' + i } }))
    const source = checkpoint({ bank: selection }, start(saved, 'figaro', 'solo'))
    const initial = start(saved, 'figaro', 'solo')
    source.events = [0, 'attack', 'next', 1, 'power']
    const expected = act(right(advance(act(right(initial), 'attack'))), 'power')
    const text = JSON.stringify(source)
    assert.ok(!text.includes(saved[0].prompt) && !text.includes(saved[0].hint) && !text.includes(saved[0].choices[0]))
    const read = readCheckpoint(text)
    assert.deepEqual(resumeGame(read, saved), expected)
    assert.deepEqual([expected.energy, expected.player, expected.dragon, expected.phase], [0, 80, 40, 'feedback'])
    assert.throws(() => resumeGame({ ...read, events: [...read.events, 'power'] }, saved))
    assert.throws(() => resumeGame(read, saved.slice(1)))
    assert.equal(readCheckpoint(text, source.expires), null)
    assert.throws(() => readCheckpoint(JSON.stringify({ ...source, version: 2 })))
    assert.equal(read.supportVersion, undefined)
    assert.deepEqual(resumeGame(readCheckpoint(JSON.stringify({ ...source, supportVersion: 1 })), saved), expected)
    assert.throws(() => readCheckpoint(JSON.stringify({ ...source, supportVersion: 4 })))
    assert.notEqual(checkpointKey('user1'), checkpointKey('user2'))
  })

  await test('Journal local · bilan partiel et protection contre un onglet en retard', async () => {
    const { checkpoint, loadCheckpoint, replaceCheckpoint, saveCheckpoint, resumeGame, ChangedCheckpoint } = await load('checkpoint')
    const key = 'test'
    const memory = new Map()
    const previous = Object.getOwnPropertyDescriptor(globalThis, 'localStorage')
    Object.defineProperty(globalThis, 'localStorage', { configurable:true, value:{
      getItem:k => memory.get(k) ?? null, setItem:(k,v) => memory.set(k,v), removeItem:k => memory.delete(k),
    } })
    try {
      const initial = start(questions, 'quiz', 'solo')
      const a = checkpoint({ authoredId:'a' },initial)
      replaceCheckpoint(key, null, a)
      const stale = loadCheckpoint(key)
      replaceCheckpoint(key, a, { ...a, milliseconds:9876 })
      const updated = saveCheckpoint(key, a, 1)
      assert.throws(() => saveCheckpoint(key, stale, 0),ChangedCheckpoint)
      assert.throws(() => replaceCheckpoint(key, stale, null),ChangedCheckpoint)
      const finished = saveCheckpoint(key,updated,'finish')
      const restored = resumeGame(loadCheckpoint(key),questions)
      assert.equal(restored.phase,'summary')
      assert.equal(summary(restored).remaining,questions.length-1)
      assert.deepEqual(summary(restored).review,[questions[0]])
      assert.throws(() => saveCheckpoint(key,finished,0),ChangedCheckpoint)
      const restart = saveCheckpoint(key,finished,'restart')
      assert.deepEqual(resumeGame(restart,questions),initial)
      const b = checkpoint({ authoredId:'b' },initial)
      replaceCheckpoint(key,restart,b)
      assert.throws(() => saveCheckpoint(key,restart,'finish'),ChangedCheckpoint)
      replaceCheckpoint(key,b,null)
      assert.equal(loadCheckpoint(key),null)
      assert.throws(() => saveCheckpoint(key,b,1),ChangedCheckpoint)
    } finally {
      if (previous) Object.defineProperty(globalThis,'localStorage',previous)
      else delete globalThis.localStorage
    }
  })

  await test('Manches équilibrées, progression globale et conservation des questions', () => {
    assert.deepEqual(rounds(7), [4, 3])
    assert.deepEqual(rounds(13), [5, 4, 4])
    const all = questionsFor(samples[0], samples[0].units.map(u => u.id))
    let g = start(all, 'figaro', 'classe')
    assert.deepEqual(g.sizes, [5, 5, 5])
    for (let i = 0; i < all.length; i++) {
      assert.equal(g.index, i)
      if (i % 5 === 0) assert.deepEqual([g.energy, g.player, g.dragon], [0, 80, 80])
      g = success(g, 'attack')
    }
    assert.deepEqual(g.outcomes, ['win','win','win'])
    assert.deepEqual(g.results.map(r => r.question), all)
    assert.equal(summary(g).units.size, 4)
  })

  await test('Équilibrage des quatre longueurs de manche du cahier, toutes les stratégies légales', () => {
    function ways(g, shield, wins, key = '') {
      if (g.phase === 'summary') {
        if (g.outcomes[0] === 'win') wins.add(key)
        return
      }
      const possibilities = [right(g), right(wrong(g)), wrong(wrong(g))]
      possibilities.forEach((state, i) => {
        if (state.phase === 'feedback') return ways(advance(state), shield, wins, key + i)
        for (const m of moves(state)) {
          if (!m.disabled && (shield || m.id !== 'shield')) ways(advance(act(state, m.id)), shield, wins, key + i)
        }
      })
    }
    for (const [size, expected, needed] of [[3,7,4],[4,30,9],[5,61,16],[6,103,40]]) {
      const g = start(questions.slice(0, size), 'figaro', 'solo')
      const wins = new Set(), unprotected = new Set()
      ways(g, true, wins)
      ways(g, false, unprotected)
      assert.equal(wins.size, expected)
      assert.equal(wins.size - unprotected.size, needed)
    }
  })
} finally { await vite.close() }
