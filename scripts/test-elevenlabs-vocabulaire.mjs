import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { test } from 'node:test'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { ElevenLabsClient } from '@elevenlabs/elevenlabs-js'
import { inventory, selectProfile, record, isCurrent } from './elevenlabs-vocabulaire.mjs'
import loader from './gattegno-loader.cjs'

const { libelleMot } = loader.load(loader.root+'/src/fle/vocabulaire/articles')
const { libelleAudio } = loader.load(loader.root+'/src/fle/vocabulaire/voix')
const french = { voiceId:'fr', labels:{ language:'fr', gender:'female' } }
const caroline = { voiceId:'kwhMCf63M8O3rCfnQ3oQ', name:'Caroline' }
const v4 = { modelId:'eleven_v4', canDoTextToSpeech:true, languages:[{languageId:'fr'}] }

test('Un seul libellé par mot, y compris les doublets homophones', () => {
  const words = inventory()
  assert.equal(words.length, new Set(words.map(w => w.word)).size)
  assert.ok(words.every(i => !i.text.includes('/')))
  assert.equal(words.find(i => i.word === 'marié / mariée').text, 'marié')
  assert.equal(words.find(i => i.word === 'séparé / séparée').text, 'séparé')
  assert.equal(words.find(i => i.word === 'seul / seule').text, 'seul')
  assert.equal(words.find(i => i.word === 'veuf / veuve').text, 'veuf, veuve')
  assert.equal(words.find(i => i.word === 'un petit ami / une petite amie').text, 'un petit ami, une petite amie')
  assert.ok(words.find(i => i.word === 'des yeux').uses.length > 1)
  assert.throws(() => inventory(['a1-l99']), /inconnue/)
})

test('La voix féminine francophone reste fixe et V4 est obligatoire', () => {
  assert.equal(selectProfile([v4],[french,caroline],{}).voice.voiceId, caroline.voiceId)
  assert.throws(() => selectProfile([v4],[french],{}), /introuvable/)
  assert.throws(() => selectProfile([v4],[caroline],{voiceId:'fr'}),/introuvable/)
  assert.throws(() => selectProfile([v4],[{labels:{gender:'male',language:'fr'}}],{}), /introuvable/)
  const old = {...v4,modelId:'eleven_v3'}
  assert.throws(() => selectProfile([old],[caroline],{modelId:old.modelId}), /V4/)
  assert.equal(selectProfile([old,v4],[caroline],{modelId:old.modelId}).model,v4)
})

test('Faire connaissance · chaque carte a sa piste Caroline V4 et les QR suivent la sélection', () => {
  const { wordBank, unitTitles } = loader.load(loader.root+'/src/fle/dossier/parcours')
  const { audioGroup, audioSelection } = loader.load(loader.root+'/src/fle/vocabulaire/groupe')
  const index = JSON.parse(readFileSync(join(loader.root,'src/fle/vocabulaire/voix.json'),'utf8'))
  const words = inventory(['a1-l01'])
  assert.ok(words.length >= 118)
  for (const item of words) assert.ok(isCurrent(loader.root,index,item),item.word)
  assert.equal(libelleAudio('le matin','tempsJournee'),'un matin')
  assert.equal(libelleAudio('le soir','salutations'),'le soir')
  assert.deepEqual(audioGroup('salutations.A').labels,['bonjour'])
  for (const [unit,title] of unitTitles('fle-a1-l01')) {
    const cards = wordBank({id:'a1-l01'},unit).reverse()
    const group = audioGroup(audioSelection(unit,cards))
    assert.equal(group.title,title)
    assert.deepEqual(group.labels,cards.map(c=>c.literal ? c.word : libelleMot(c.word)))
    assert.deepEqual(group.tracks.slice(-cards.length),cards.map(c=>c.audio))
    assert.equal(new Set(cards.map(c=>c.audio)).size,cards.length)
  }
  assert.equal(audioGroup('salutations.AA'),undefined)
})

test('Le SDK envoie seulement le mot au format MP3 et reprend sans appeler le service deux fois', async t => {
  const folder = mkdtempSync(join(tmpdir(),'fle-voix-'))
  t.after(() => rmSync(folder,{recursive:true,force:true}))
  const manifest = join(folder,'src/fle/vocabulaire/voix.json')
  mkdirSync(join(folder,'src/fle/vocabulaire'),{recursive:true})
  const bytes = readFileSync(join(loader.root,'public/lib/audio/vocabulaire/achats/vendeuse.mp3'))
  const fetch = t.mock.method(globalThis,'fetch',async (url,init) => {
    assert.equal(new URL(url).pathname,'/v1/text-to-speech/'+caroline.voiceId)
    assert.equal(new URL(url).searchParams.get('output_format'),'mp3_44100_128')
    assert.equal(init.method,'POST')
    assert.deepEqual(JSON.parse(init.body),{text:'une vendeuse',model_id:'eleven_v4',language_code:'fr'})
    return new Response(bytes,{headers:{'content-type':'audio/mpeg','character-cost':'8'}})
  })
  const client = new ElevenLabsClient({apiKey:'local-test-only'})
  const profile = {voice:caroline,model:v4}
  const pending = [{word:'une vendeuse',text:'une vendeuse',uses:['a1-l01/metiers']}]
  const index = {clips:{},voiceName:'Caroline'}
  await assert.rejects(record({client, folder, profile:{voice:french,model:v4}, index, pending}), /incompatible/)
  assert.equal(fetch.mock.callCount(),0)
  await record({client, folder, profile, index, pending})
  const saved = JSON.parse(readFileSync(manifest,'utf8'))
  assert.equal(saved.clips['une vendeuse'].credits,8)
  assert.equal(saved.voiceId,caroline.voiceId)
  const clip = saved.clips['une vendeuse']
  assert.equal(clip.tag,'v4')
  assert.equal(clip.modelId,'eleven_v4')
  assert.match(clip.src,/-v4\.mp3$/)
  const path = join(folder,'public',clip.src)
  const tags = JSON.parse(execFileSync('ffprobe',['-v','error','-show_entries','format_tags','-of','json',path])).format.tags
  assert.equal(tags.version,'v4')
  assert.equal(tags.model,'eleven_v4')
  assert.equal(tags.title,'une vendeuse')
  assert.equal(tags.genre,'v4 Caroline lent')
  assert.equal(tags.artist,'Caroline')
  assert.equal(tags.speed,'0.7')
  const seconds = input => execFileSync('ffmpeg',['-v','error','-i','pipe:0','-ac','1','-ar','16000','-f','s16le','pipe:1'],{input}).length / 32000
  const duration = seconds(readFileSync(path))
  assert.ok(Math.abs(duration - (seconds(bytes)/0.7+0.5)) < 0.15)
  assert.equal(clip.speed,0.7)
  index.clips['une vendeuse'].speed=1
  assert.ok(!isCurrent(folder,index,pending[0]))
  index.clips['une vendeuse'].speed=0.7
  assert.ok(isCurrent(folder,index,pending[0]))
  await record({client, folder, profile, index, pending})
  assert.equal(fetch.mock.callCount(),1)
  delete index.clips['une vendeuse'].tag
  assert.ok(!isCurrent(folder,index,pending[0]))
  await record({client, folder, profile, index, pending})
  assert.equal(fetch.mock.callCount(),2)
  assert.ok(!isCurrent(folder,index,{...pending[0],text:'la vendeuse'}))
  writeFileSync(path,bytes)
  assert.ok(!isCurrent(folder,index,pending[0]))
})

test('Les listes de vocabulaire gardent les cartes sans piste et distinguent les articles', () => {
  const { pistesMots } = loader.load(loader.root+'/src/fle/vocabulaire/voix')
  const { clips } = JSON.parse(readFileSync(join(loader.root,'src/fle/vocabulaire/voix.json'),'utf8'))
  const words = [['carte sans piste','',''],['la profession','image','ancien.mp3'],['une profession','image','autre.mp3']]
  const result = pistesMots(words)
  assert.deepEqual(result,[words[0],...Array(2).fill(['une profession','image',clips['une profession'].src])])
  assert.equal(libelleMot("l'école"), 'une école')
  assert.equal(libelleMot('le rendez-vous'), 'un rendez-vous')
  assert.equal(libelleMot('les yeux'), 'des yeux')
  for (const word of ['la Suisse','l’eau gazeuse','le lait','lire','une heure','rouge']) assert.equal(libelleMot(word),word)
})

test('Les pistes lentes de la banque sont séparées des prises Caroline', () => {
  const read = file => JSON.parse(readFileSync(join(loader.root,file),'utf8'))
  const copies = read('src/fle/vocabulaire/ralentis.json')
  const catalog = new Map(read('src/audio-catalog/catalog.generated.json').entries.map(e => [e.src,e]))
  for (const [source,src] of Object.entries(copies)) {
    const entry=catalog.get(src)
    assert.notEqual(source,src)
    assert.equal(catalog.get(source).label,entry.label)
    assert.ok(entry.types.includes('Lent'))
    assert.ok(!entry.types.includes('v4 Caroline lent'))
    assert.equal(readFileSync(join(loader.root,'public',src)).length,entry.bytes)
  }
})

test('Toutes les prises V4 publiées sont reliées aux bonnes cartes et au catalogue', () => {
  const read = file => JSON.parse(readFileSync(join(loader.root,file),'utf8'))
  const index = read('src/fle/vocabulaire/voix.json')
  assert.equal(index.voiceId,'kwhMCf63M8O3rCfnQ3oQ')
  const catalog = read('src/audio-catalog/catalog.generated.json')
  const entries = new Map(catalog.entries.map(e=>[e.src,e]))
  const details = read('public/audio-catalog/vocabulaire.json')
  const items = new Map(inventory().map(i=>[i.word,i]))
  const { courses } = loader.load(loader.root+'/src/grammaire/theory/fle/course')
  const { unitTitles, wordBank } = loader.load(loader.root+'/src/fle/dossier/parcours')
  const seen = new Set()
  for (const lesson of courses) {
    for (const [unit] of unitTitles('fle-'+lesson.id)) {
      for (const card of wordBank(lesson,unit)) {
        const word = libelleAudio(card.word,unit)
        assert.ok(items.has(word),word)
        const clip = index.clips[word]
        if (clip?.tag !== 'v4') continue
        assert.equal(card.audio,clip.src,word)
        seen.add(word)
      }
    }
  }
  for (const [word,clip] of Object.entries(index.clips)) {
    if (clip.tag !== 'v4') continue
    // Une prise conservée hors de la sélection reste vérifiable et réutilisable.
    const item = items.get(word)
    assert.equal(seen.has(word),!!item,word)
    assert.ok(isCurrent(loader.root,index,item ?? { word, text:clip.text }),word)
    const entry = entries.get(clip.src)
    assert.equal(entry.label,word)
    assert.ok(entry.types.includes('v4'))
    assert.ok(entry.types.includes('v4 Caroline lent'))
    const tags=JSON.parse(execFileSync('ffprobe',['-v','error','-show_entries','format_tags','-of','json',join(loader.root,'public',clip.src)])).format.tags
    assert.equal(tags.genre,'v4 Caroline lent')
    assert.equal(tags.title,clip.text)
    assert.equal(tags.speed,'0.7')
    assert.ok(entry.keywords.includes('caroline'))
    assert.ok(details[clip.src].notes.some(note=>note.includes('Caroline')))
    assert.ok(!entry.types.includes('À remplacer'))
    assert.deepEqual(entry.levels,[...new Set((item?.uses ?? []).map(u=>u.split('-')[0].toUpperCase()))].sort())
    assert.ok(entry.themes.includes('Vocabulaire FLE'))
    assert.equal(details[clip.src].transcripts[0].text,clip.text)
  }
})
