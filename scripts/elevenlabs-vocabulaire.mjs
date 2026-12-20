import { ElevenLabsClient } from '@elevenlabs/elevenlabs-js'
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'
import loader from './gattegno-loader.cjs'

const { root, load } = loader
const options = { timeoutInSeconds: 45, maxRetries: 0 }
const clean = word => word.trim().normalize('NFC').replaceAll("'", '’')
// Ces doublets ont la même prononciation. Ne pas dire « barre oblique ».
const homophones = new Set(['fiancé / fiancée', 'marié / mariée', 'divorcé / divorcée'])

export function inventory(lessons = []) {
  const { courses } = load(root + '/src/grammaire/theory/fle/course')
  const { vocabulary, unitTitles } = load(root + '/src/fle/dossier/parcours')
  const items = new Map()
  for (const id of lessons) {
    if (!courses.some(l => l.id === id)) throw new Error('Leçon inconnue · ' + id)
  }
  for (const lesson of courses) {
    if (lessons.length && !lessons.includes(lesson.id)) continue
    for (const [unit] of unitTitles('fle-' + lesson.id) ?? [[lesson.id]]) {
      for (const card of vocabulary(lesson, unit)) {
        const word = clean(card.word)
        const text = homophones.has(word) ? word.split(' / ')[0] : word
        const item = items.get(word) ?? { word, text, uses: [], missing: false }
        item.uses.push(lesson.id + '/' + unit)
        if (!card.audio || !existsSync(join(root, 'public', card.audio))) item.missing = true
        items.set(word, item)
      }
    }
  }
  return [...items.values()].sort((a, b) => Number(b.missing) - Number(a.missing))
}

function femaleFrench(voice) {
  const { gender, language, accent, age } = voice.labels ?? {}
  const french = /^fr(?:$|[-_])|^français$|^french$/i
  const verified = voice.verifiedLanguages?.filter(v => french.test(v.language)) ?? []
  if (gender !== 'female' || voice.isLegacy || /child|kid/i.test(age)) return -1
  if (!french.test(language) && !verified.length && !/french|français|romand/i.test(accent)) return -1
  const locales = [accent, language, ...verified.flatMap(v => [v.locale, v.accent])].join(' ')
  return (/fr[-_]ch|swiss|suisse|romand/i.test(locales) ? 10 : 0) + Number(verified.length > 0)
}

export function selectProfile(models, voices, previous) {
  const model = models.find(m => m.canDoTextToSpeech &&
    (previous.modelId ? m.modelId === previous.modelId : /^(?:eleven[ _-])?v4$/i.test(m.modelId) || /^eleven v4$/i.test(m.name)) &&
    (!m.languages?.length || m.languages.some(l => l.languageId === 'fr')))
  if (!model) throw new Error('ElevenLabs V4 en français indisponible. Vérifier npm run elevenlabs:check.')
  const voice = voices.filter(v => (!previous.voiceId || v.voiceId === previous.voiceId) && femaleFrench(v) >= 0)
    .sort((a, b) => femaleFrench(b) - femaleFrench(a) || a.voiceId.localeCompare(b.voiceId))[0]
  if (!voice) throw new Error('Voix féminine francophone introuvable. Vérifier les voix du compte.')
  return { voice, model }
}

function checkMp3(bytes) {
  const codec = execFileSync('ffprobe', ['-v','error','-select_streams','a:0','-show_entries',
    'stream=codec_name','-of','default=nw=1:nk=1','-i','pipe:0'], { input:bytes }).toString().trim()
  if (codec !== 'mp3') throw new Error('Format audio inattendu.')
  const samples = execFileSync('ffmpeg', ['-v','error','-xerror','-i','pipe:0','-ac','1','-ar','16000','-f','s16le','pipe:1'],
    { input:bytes, maxBuffer:1024*1024 })
  const duration = samples.length / 32000
  if (!samples.some(byte => byte !== 0)) throw new Error('Piste silencieuse.')
  if (duration < 0.2 || duration > 20) throw new Error('Durée MP3 incohérente.')
}

export async function record({ client, folder, profile, index, pending }) {
  const { voice, model } = profile
  const manifest = join(folder, 'src/fle/vocabulaire/voix.json')
  for (const { word, text } of pending) {
    const id = createHash('sha256').update(JSON.stringify([voice.voiceId,model.modelId,text])).digest('hex').slice(0,16)
    const src = '/lib/audio/vocabulaire/fle/' + id + '.mp3'
    const file = join(folder, 'public', src)
    mkdirSync(dirname(file), { recursive:true })
    let credits
    if (!existsSync(file)) {
      const { data, rawResponse } = await client.textToSpeech.convert(voice.voiceId, {
        modelId:model.modelId, languageCode:'fr', outputFormat:'mp3_44100_128', text,
      }, options).withRawResponse()
      const bytes = Buffer.from(await new Response(data).arrayBuffer())
      checkMp3(bytes)
      writeFileSync(file + '.part', bytes)
      renameSync(file + '.part', file)
      const cost = rawResponse.headers.get('character-cost')
      if (cost != null && Number.isFinite(Number(cost))) credits = Number(cost)
    } else {
      checkMp3(readFileSync(file))
    }
    index.voiceId = voice.voiceId
    index.modelId = model.modelId
    index.clips[word] = { text, src, credits }
    writeFileSync(manifest + '.part', JSON.stringify(index,null,2) + '\n')
    renameSync(manifest + '.part', manifest)
    console.log(word, credits == null ? '' : credits + ' crédits')
  }
}

async function run() {
  const { values:args } = parseArgs({ options:{
    lesson:{type:'string',multiple:true}, all:{type:'boolean'}, generate:{type:'boolean'}, missing:{type:'boolean'},
  } })
  if (args.all && args.lesson) throw new Error('Choisir --all ou --lesson.')
  if (args.generate && !args.all && !args.lesson) throw new Error('Préciser --lesson a1-l01 ou --all avant génération.')
  const cards = inventory(args.lesson)
  const index = JSON.parse(readFileSync(join(root,'src/fle/vocabulaire/voix.json'), 'utf8'))
  const pending = cards.filter(({ word, text, missing }) => {
    if (args.missing && !missing) return false
    const clip = index.clips[word]
    return !clip || clip.text !== text || !existsSync(join(root,'public',clip.src))
  })
  const chars = pending.reduce((n, item) => n + item.text.length, 0)
  console.log(cards.reduce((n,w) => n + w.uses.length,0), 'cartes,', cards.length, 'libellés distincts.')
  console.log(pending.length, pending.length === 1 ? 'prise à réaliser,' : 'prises à réaliser,', chars, 'caractères.')
  if (!args.generate || !pending.length) return
  if (!process.env.ELEVENLABS_API_KEY?.trim()) throw new Error('Secret ELEVENLABS_API_KEY absent de l’environnement.')
  for (const program of ['ffprobe','ffmpeg']) execFileSync(program,['-version'],{stdio:'ignore'})
  const client = new ElevenLabsClient({ apiKey:process.env.ELEVENLABS_API_KEY.trim() })
  try {
    const models = await client.models.list(options)
    const { voices } = await client.voices.getAll({ showLegacy:false },options)
    const profile = selectProfile(models, voices, index)
    const rates = profile.model.modelRates
    const rate = rates?.characterCostMultiplier ?? profile.model.tokenCostFactor
    console.log('Voix',profile.voice.name, '· modèle',profile.model.modelId)
    if (rate != null) console.log('Estimation hors remises éventuelles', Math.ceil(chars * rate), 'crédits.')
    await record({ client, folder:root, profile, index, pending })
  } catch (e) {
    if (e.statusCode) throw new Error('ElevenLabs a répondu HTTP ' + e.statusCode + '. Vérifier les droits et les crédits.')
    if (e.message?.startsWith('ElevenLabs V4') || e.message?.startsWith('Voix féminine')) throw e
    throw new Error('Lot interrompu. Vérifier la connexion, les droits et le dernier MP3. Les prises déjà indexées sont conservées.')
  }
}
if (resolve(process.argv[1] ?? '') === fileURLToPath(import.meta.url)) {
  run().catch(e => { console.error(e.message); process.exitCode = 1 })
}
