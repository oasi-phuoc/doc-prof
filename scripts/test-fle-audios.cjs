const assert = require('node:assert/strict')
const { test } = require('node:test')
const { createHash } = require('node:crypto')
const { readFileSync, existsSync } = require('node:fs')
const { root, load } = require('./gattegno-loader.cjs')
const { courses } = load(root + '/src/grammaire/theory/fle/course')
const { unitTitles, wordBank } = load(root + '/src/fle/dossier/parcours')
const { listening, tracks } = load(root + '/src/fle/dossier/ecoutes')
const { libelleAudio } = load(root + '/src/fle/vocabulaire/voix')
const { scripts } = load(root + '/src/fle/co/banque')
const { scenarios,activities } = load(root + '/src/fle/fide/parcours')
const { FideSheet } = load(root + '/src/fle/fide/FideSheet')
const { createElement } = require('react')
const { renderToStaticMarkup } = require('react-dom/server')
const local = require('../src/fle/voix-provisoires.json')
const { audioSelection, groupUrl, audioGroup, comprehension } = load(root + '/src/fle/vocabulaire/groupe')
const { consignesCO, annonce } = load(root + '/src/fle/vocabulaire/annonces')
const voices = require('../src/fle/vocabulaire/voix.json')
const announcements = require('../src/fle/vocabulaire/annonces.json')
const temporary = require('../src/fle/vocabulaire/provisoires.json')
const titles = require('../src/fle/dossier/titres-ecoutes.json')
const catalog = new Map(require('../src/audio-catalog/catalog.generated.json').entries.map(e => [e.src,e]))
const current = new Set([...Object.values(voices.clips),...Object.values(announcements.clips)].map(clip => clip.src))
const publicFile = src => root + '/public' + src

// Seules ces nouvelles cartes A1 sont en attente d’une prise de voix.
// Toute autre piste manquante, y compris sur une ancienne carte, reste une erreur.
const pendingWords = new Map([
  ['portrait',['corpulent','svelte','vieux','joli','moche','négligé','lisses']],
  ['metiers', ['un vendeur','un chauffeur']],
  ['a1-l02', ['les petits-enfants']],
  ['etatCivil', ['le mari','l’épouse','le divorce','un petit ami / une petite amie',
    'veuf / veuve','seul / seule','ensemble','se marier','se séparer','divorcer','la séparation']],
  ['parente', ['le beau-frère','la belle-sœur','le beau-père','le gendre',
    'la belle-fille','la belle-mère','la belle-famille','le parrain']],
])

for (const level of ['A1','A2']) test(level+' · unicité des mots, des pistes et lecture du QR dans l’ordre de la sélection', () => {
  const recordedWords = new Map()
  for (const lesson of courses.filter(l => l.level === level)) {
    for (const [unit,title] of unitTitles('fle-'+lesson.id)) {
      const cards = wordBank(lesson,unit)
      // Les thèmes partagent volontairement des adjectifs et des repères
      // temporels. Une fiche ne peut pas proposer deux fois le même mot.
      const words = new Set(), recordings = new Set()
      for (const {word,audio} of cards) {
        const key = libelleAudio(word,unit).toLowerCase().replace(/^(?:(?:une?|des|les?|la) |l’)/u,'')
          .normalize('NFD').replace(/\p{M}/gu,'')
        assert.ok(!words.has(key),level+' · '+unit+' · '+word)
        words.add(key)
        if (!audio) {
          assert.ok(pendingWords.get(unit)?.includes(word),unit+' · '+word)
          assert.equal(audioSelection(unit,[{word}]),undefined)
          continue
        }
        const hash = createHash('sha256').update(readFileSync(publicFile(audio))).digest('hex')
        assert.ok(!recordings.has(hash),unit+' · '+audio)
        recordings.add(hash)
        const label = libelleAudio(word,unit)
        if (recordedWords.has(hash)) assert.equal(recordedWords.get(hash),label,unit)
        recordedWords.set(hash,label)
        const entry = catalog.get(audio)
        assert.ok(entry.levels.includes(level),unit+' · '+audio)
        assert.equal(entry.types.includes('À remplacer'),!current.has(audio),word)
      }
      for (const selection of [cards,cards.slice(0,15),[cards.at(-1),cards[0]]]) {
        const code = audioSelection(unit,selection)
        const group = audioGroup(new URL(groupUrl(code),'https://example.org').searchParams.get('audio-fle'))
        assert.equal(group.title,title)
        const recorded = selection.filter(c=>c.audio)
        assert.deepEqual(group.labels,recorded.map(c => libelleAudio(c.word,unit)))
        assert.deepEqual(group.tracks.slice(2),recorded.map(c => c.audio))
        assert.equal(group.tracks.length,recorded.length+2)
        assert.ok(group.tracks.every(src => existsSync(publicFile(src))))
      }
      assert.equal(audioSelection(unit,[{word:'mot personnel sans piste'}]),undefined)
      assert.equal(audioGroup(unit+'.AA'),undefined)
      assert.equal(audioGroup(unit+'.A.autre'),undefined)
    }
  }
})

test('Les prises Jessica restent identifiées et seules les prises actives sont à remplacer', () => {
  const used = new Set()
  for (const l of courses) for (const [unit] of unitTitles('fle-'+l.id)) {
    const group = audioGroup(audioSelection(unit,wordBank(l,unit)))
    for (const src of group.tracks) used.add(src)
  }
  for (const clip of [...Object.values(temporary.clips),...Object.values(temporary.annonces)]) {
    const entry = catalog.get(clip.src)
    assert.equal(clip.tag,'V4 Jessica')
    assert.equal(clip.status,'À remplacer')
    assert.ok(entry.types.includes(clip.tag))
    assert.equal(entry.types.includes(clip.status),used.has(clip.src))
    assert.equal(entry.bytes,readFileSync(publicFile(clip.src)).length)
  }
})

test('CO · les quatre consignes communes utilisent Caroline V4 à 70 % en A1 et A2', () => {
  assert.equal(announcements.voiceId,'kwhMCf63M8O3rCfnQ3oQ')
  const sources = new Set()
  for (const text of Object.values(consignesCO)) {
    const src = annonce(text)
    assert.ok(src,text)
    const hash = createHash('sha256').update(readFileSync(publicFile(src))).digest('hex')
    assert.equal(hash,announcements.clips[text].sha256,text)
    const entry = catalog.get(src)
    assert.equal(entry.label,text)
    assert.ok(entry.types.includes('Annonce') && entry.types.includes('v4 Caroline lent'),text)
    assert.ok(entry.levels.includes('A1') && entry.levels.includes('A2'),text)
    sources.add(src)
  }
  assert.equal(sources.size,4)
})

test('CO · titres et deux écoutes du support exact avec la sonnerie TCF', () => {
  const codes = new Set()
  for (const [unit,items] of Object.entries(tracks)) {
    for (let i=0;i<items.length;i++) {
      const {src} = listening(unit,i)
      const {code,title} = comprehension(src)
      const group = audioGroup(code)
      assert.equal(group.title,title)
      assert.doesNotMatch(title,/^(?:piste|audio|écoute|extrait)\s*(?:n°)?\s*\d+/iu)
      const bell = '/lib/audio/tcf/consignes/bip-d-annonce.mp3'
      assert.deepEqual(group.tracks,[
        annonce(consignesCO.intro),annonce(title),
        annonce(consignesCO.instruction),
        annonce(consignesCO.first),bell,src,
        annonce(consignesCO.second),bell,src,
      ].filter(Boolean))
      assert.ok(group.tracks.every(s => existsSync(publicFile(s))))
      codes.add(code)
    }
  }
  for (const {src} of Object.values(scripts).flat()) {
    if (!src || !titles[src]) continue
    const {code} = comprehension(src)
    assert.equal(audioGroup(code).tracks.filter(track=>track===src).length,2)
    codes.add(code)
  }
  assert.equal(codes.size,Object.keys(titles).length)
  assert.equal(audioGroup('co.000'),undefined)
  // Un QR déjà imprimé ne doit jamais lancer une autre piste après le retrait d’une écoute.
  assert.equal(audioGroup('co.007'),undefined)
})

test('Le QR suit le tirage de chaque page et omet les ajouts sans enregistrement', () => {
  const { lexiconOrder, ordered } = load(root + '/src/fle/dossier/worksheet')
  const lesson = courses.find(l => l.id === 'a1-l01')
  const words = wordBank(lesson,'identite')
  const order = lexiconOrder(words,{part:'lexique',draw:123,draws:{'lexique-1':85}})
  const displayed = [...ordered(words.slice(0,15),123),...ordered(words.slice(15),85)]
  assert.deepEqual(order,displayed)
  const code = audioSelection('identite',[...order,{word:'ajout personnel'}])
  assert.deepEqual(audioGroup(code).tracks.slice(2),displayed.map(w => w.audio))
})


test('Voix locales · piste intègre, étiquette de reprise et texte exact', () => {
  const {replacement,clips}=local
  const details=require('../public/audio-catalog/fle.json')
  assert.equal(replacement.provider,'ElevenLabs')
  assert.equal(replacement.voiceId,voices.voiceId)
  assert.equal(replacement.modelId,'eleven_v4')
  assert.equal(replacement.speed,0.7)
  const hashes = new Set()
  for (const clip of clips) {
    assert.equal(clip.status,'À remplacer')
    assert.equal(clip.speed,0.7)
    const bytes = readFileSync(publicFile(clip.src))
    assert.equal(createHash('sha256').update(bytes).digest('hex'),clip.sha256)
    assert.ok(!hashes.has(clip.sha256),clip.label)
    hashes.add(clip.sha256)
    assert.ok(bytes.includes(Buffer.from('ElevenLabs V4')))
    assert.ok(catalog.get(clip.src)?.types.includes(clip.status),clip.src)
    assert.ok(!current.has(clip.src))
    const script=clip.kind==='co' && scripts[clip.units[0]].find(s=>s.src===clip.src)
    if (clip.kind==='co') {
      assert.equal(script?.titre,clip.label)
      const entry=catalog.get(clip.src)
      assert.equal(entry.collection,'FLE')
      assert.ok(entry.types.includes(clip.genre))
      assert.equal(entry.questionCount,script.questions.length)
      const [block]=details[clip.src].blocks
      assert.equal(block.id,clip.id)
      assert.ok(entry.levels.includes(block.level))
      for(const [i,q] of block.questions.entries()){
        const [prompt,model]=script.questions[i]
        assert.equal(q.prompt,prompt)
        assert.equal(q.formats.find(f=>f.kind==='lines').model,model)
        for(const {choices} of q.formats){
          if(!choices)continue
          assert.equal(choices.filter(c=>c.correct).length,1)
          for(const c of choices)if(c.image)assert.ok(c.image.available,c.image.src)
        }
      }
      if(script.type==='Dialogue'){
        if (clip.provider==='Piper') {
          assert.equal(clip.model,'fr_FR-siwis-medium et fr_FR-tom-medium')
          assert.equal(clip.voice,'siwis et tom')
        } else {
          assert.equal(clip.provider,'Kokoro et Piper')
          assert.equal(clip.model,'kokoro-v1.0 et fr_FR-siwis-medium')
          assert.equal(clip.voice,'ff_siwis et siwis')
        }
        assert.ok(script.texte.split('\n').every(line=>line.startsWith('— ')))
      }
      assert.equal(comprehension(clip.src).code,'document.'+clip.code)
    }
    const text=clip.kind==='mission' ? scenarios[clip.id].listening.script : script?.texte??clip.label
    assert.ok(clip.src.endsWith(createHash('sha256').update(text).digest('hex').slice(0,20)+'.mp3'))
  }
})

test('Ateliers · deux écoutes, QR permanent et cinq réponses du guide', () => {
  const details=require('../public/audio-catalog/fle.json')
  const ids=new Set()
  for(const {id,src,label} of local.clips.filter(c=>c.kind==='mission')){
    assert.ok(!ids.has(id),id)
    ids.add(id)
    const key='mission.'+id
    assert.deepEqual(audioGroup(key).tracks,[src,src])
    const {listening}=scenarios[id]
    const names=new Set(listening.script.split('\n').filter(s=>s.includes(' — ')).map(s=>s.split(' — ')[0]))
    assert.equal(local.clips.find(clip=>clip.src===src).voice.split(' et ').length,names.size,id)
    const [block]=details[src].blocks
    assert.equal(block.id,id)
    assert.equal(block.title,label)
    assert.equal(block.level,scenarios[id].level??'A1')
    assert.equal(block.questions.length,5)
    assert.deepEqual(block.questions.map(q=>[q.prompt,q.formats[0].model]),listening.questions)
    assert.equal(catalog.get(src).questionCount,5)
    assert.ok(catalog.get(src).types.includes('Mise en situation'))
    const index=activities[id].indexOf('listening')
    const render=i=>renderToStaticMarkup(createElement(FideSheet,{id,index:i,correction:false}))
    assert.ok(render(index).includes('data-audio-url=') && render(index).includes(groupUrl(key)),id)
    assert.ok(!render(0).includes(groupUrl(key)),id)
  }
  assert.ok(ids.has('atelier-mois-1'))
  assert.equal(audioGroup('mission.inconnue'),undefined)
})
