import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { test } from 'node:test'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { ElevenLabsClient } from '@elevenlabs/elevenlabs-js'
import { inventory, selectProfile, record, isCurrent } from './elevenlabs-vocabulaire.mjs'
import loader from './gattegno-loader.cjs'

const french = { voiceId:'fr', labels:{ language:'fr', gender:'female' } }
const swiss = { voiceId:'ch', labels:{ language:'fr', gender:'female', accent:'Swiss French' } }
const v4 = { modelId:'eleven_v4', canDoTextToSpeech:true, languages:[{languageId:'fr'}] }

test('Un seul libellé par mot, y compris les doublets homophones', () => {
  const words = inventory()
  assert.equal(words.length, new Set(words.map(w => w.word)).size)
  assert.ok(words.every(i => !i.text.includes('/')))
  assert.equal(words.find(i => i.word === 'marié / mariée').text, 'marié')
  assert.ok(words.find(i => i.word === 'les yeux').uses.length > 1)
  assert.throws(() => inventory(['a1-l99']), /inconnue/)
})

test('La voix féminine francophone reste fixe et V4 est obligatoire', () => {
  assert.equal(selectProfile([v4],[french,swiss],{}).voice.voiceId, 'ch')
  assert.equal(selectProfile([v4],[french,swiss],{voiceId:'fr'}).voice.voiceId, 'fr')
  assert.throws(() => selectProfile([v4],[swiss],{voiceId:'fr'}),/introuvable/)
  assert.throws(() => selectProfile([v4],[{labels:{gender:'male',language:'fr'}}],{}), /introuvable/)
  const old = {...v4,modelId:'eleven_v3'}
  assert.throws(() => selectProfile([old],[swiss],{modelId:old.modelId}), /V4/)
  assert.equal(selectProfile([old,v4],[swiss],{modelId:old.modelId}).model,v4)
})

test('Le SDK envoie seulement le mot au format MP3 et reprend sans appeler le service deux fois', async t => {
  const folder = mkdtempSync(join(tmpdir(),'fle-voix-'))
  t.after(() => rmSync(folder,{recursive:true,force:true}))
  const manifest = join(folder,'src/fle/vocabulaire/voix.json')
  mkdirSync(join(folder,'src/fle/vocabulaire'),{recursive:true})
  const bytes = readFileSync(join(loader.root,'public/lib/audio/vocabulaire/achats/vendeuse.mp3'))
  const fetch = t.mock.method(globalThis,'fetch',async (url,init) => {
    assert.equal(new URL(url).pathname,'/v1/text-to-speech/ch')
    assert.equal(new URL(url).searchParams.get('output_format'),'mp3_44100_128')
    assert.equal(init.method,'POST')
    assert.deepEqual(JSON.parse(init.body),{text:'vendeuse',model_id:'eleven_v4',language_code:'fr'})
    return new Response(bytes,{headers:{'content-type':'audio/mpeg','character-cost':'8'}})
  })
  const client = new ElevenLabsClient({apiKey:'local-test-only'})
  const profile = {voice:swiss,model:v4}
  const pending = inventory(['a1-l01']).filter(i => i.word === 'vendeuse')
  const index = {clips:{}}
  await record({client, folder, profile, index, pending})
  const saved = JSON.parse(readFileSync(manifest,'utf8'))
  assert.equal(saved.clips.vendeuse.credits,8)
  assert.equal(saved.voiceId,'ch')
  const clip = saved.clips.vendeuse
  assert.equal(clip.tag,'v4')
  assert.equal(clip.modelId,'eleven_v4')
  assert.match(clip.src,/-v4\.mp3$/)
  const path = join(folder,'public',clip.src)
  const tags = JSON.parse(execFileSync('ffprobe',['-v','error','-show_entries','format_tags','-of','json',path])).format.tags
  assert.equal(tags.version,'v4')
  assert.equal(tags.model,'eleven_v4')
  assert.equal(tags.title,'vendeuse')
  const frames = input => execFileSync('ffmpeg',['-v','error','-i','pipe:0','-map','0:a:0','-c:a','copy','-f','data','pipe:1'],{input})
  assert.deepEqual(frames(readFileSync(path)),frames(bytes))
  assert.ok(isCurrent(folder,index,pending[0]))
  await record({client, folder, profile, index, pending})
  assert.equal(fetch.mock.callCount(),1)
  delete index.clips.vendeuse.tag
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
  const words = [['carte sans piste','',''],["l'agenda",'image','ancien.mp3'],['un agenda','image','autre.mp3']]
  const result = pistesMots(words)
  assert.deepEqual(result,[words[0],["l'agenda",'image',clips['l’agenda'].src],words[2]])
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
        const word = card.word.trim().normalize('NFC').replaceAll("'",'’')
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
    assert.ok(seen.has(word),word)
    assert.ok(isCurrent(loader.root,index,items.get(word)),word)
    const entry = entries.get(clip.src)
    assert.equal(entry.label,word)
    assert.ok(entry.types.includes('v4'))
    assert.ok(entry.keywords.includes('caroline'))
    assert.ok(details[clip.src].notes.some(note=>note.includes('Caroline')))
    assert.deepEqual(entry.levels,[...new Set(items.get(word).uses.map(u=>u.split('-')[0].toUpperCase()))].sort())
    assert.ok(entry.themes.includes('Vocabulaire FLE'))
    assert.equal(details[clip.src].transcripts[0].text,clip.text)
  }
})
