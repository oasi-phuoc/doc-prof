import assert from 'node:assert/strict'
import { test } from 'node:test'
import { mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { ElevenLabsClient } from '@elevenlabs/elevenlabs-js'
import { execFileSync } from 'node:child_process'
import { inventory, selectProfile, record, conforms, jessica } from './elevenlabs-vocabulaire.mjs'
import loader from './gattegno-loader.cjs'

const french = { voiceId:'fr', labels:{ language:'fr', gender:'female' } }
const swiss = { voiceId:jessica.voiceId, labels:{ language:'fr', gender:'female', accent:'Swiss French' } }
const v4 = { modelId:'eleven_v4', canDoTextToSpeech:true, languages:[{languageId:'fr'}] }

test('Un seul libellé par mot, y compris les doublets homophones', () => {
  const words = inventory()
  assert.equal(words.length, new Set(words.map(w => w.word)).size)
  assert.ok(words.every(i => !i.text.includes('/')))
  assert.equal(words.find(i => i.word === 'marié / mariée').text, 'marié')
  assert.ok(words.find(i => i.word === 'les yeux').uses.length > 1)
  assert.throws(() => inventory(['a1-l99']), /inconnue/)
})

test('Le lexique impose Jessica et ElevenLabs V4 même sans index et sans voix de repli', () => {
  assert.equal(selectProfile([v4],[french,swiss]).voice.voiceId, jessica.voiceId)
  assert.throws(() => selectProfile([v4],[french]), /Jessica/)
  assert.throws(() => selectProfile([{...v4,modelId:'eleven_v3'}],[swiss]), /V4/)
  assert.ok(conforms({...jessica, text:'Le banc.'}, 'le banc'))
  assert.ok(!conforms({...jessica, text:'le banc', voiceId:'autre'}, 'le banc'))
  assert.ok(!conforms({...jessica, text:'le banc'}, 'la banque'))
  assert.ok(!conforms({text:'le banc'}, 'le banc'))
})

test('Le SDK envoie seulement le mot au format MP3 et reprend sans appeler le service deux fois', async t => {
  const folder = mkdtempSync(join(tmpdir(),'fle-voix-'))
  t.after(() => rmSync(folder,{recursive:true,force:true}))
  const manifest = join(folder,'src/fle/vocabulaire/voix.json')
  mkdirSync(join(folder,'src/fle/vocabulaire'),{recursive:true})
  const bytes = readFileSync(join(loader.root,'public/lib/audio/vocabulaire/achats/vendeuse.mp3'))
  const fetch = t.mock.method(globalThis,'fetch',async (url,init) => {
    assert.equal(new URL(url).pathname,'/v1/text-to-speech/'+jessica.voiceId)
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
  assert.ok(conforms(saved.clips.vendeuse, 'vendeuse'))
  const file = join(folder,'public',saved.clips.vendeuse.src)
  const { format } = JSON.parse(execFileSync('ffprobe',['-v','error','-show_format','-of','json',file]))
  assert.equal(format.tags.genre, 'V4 Jessica')
  assert.equal(format.tags.artist, 'Jessica')
  assert.equal(format.tags.title, 'vendeuse')
  await record({client, folder, profile, index, pending})
  assert.equal(fetch.mock.callCount(),1)
})
